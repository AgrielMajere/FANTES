// Real qualified GLB through the production figure controller (not a mocked rig).
import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {SAMURAI_PREVIEW} from '../src/samurai-preview.mjs';
const model=await readFile(process.argv.slice(2).find(x=>!x.startsWith('--'))||resolve('dist/models',SAMURAI_PREVIEW.asset));
const entry=`
import * as THREE from 'three';
import {make,BODIES} from './src/figures.js';
import './src/newmodels.js';
import {SAMURAI_PREVIEW,SAMURAI_ENGINE_BODY,SAMURAI_ENGINE_CLIPS,SAMURAI_IMPACT} from './src/samurai-preview.mjs';
import {HERO_CANDIDATE_IDS} from './src/review-heroes.mjs';
import {MODELS} from './src/model-catalog.mjs';
window.RITM_GAME_BASE=window.__auditBase||'/';window.RITM_GAME_MODEL_EXT='.glb';
window.audit=async()=>{
 if(!HERO_CANDIDATE_IDS.has(SAMURAI_PREVIEW.body)||MODELS.some(x=>[SAMURAI_PREVIEW.body,SAMURAI_ENGINE_BODY].includes(x.id)))throw Error('Private hero leaked into selection');
 if(!BODIES[SAMURAI_ENGINE_BODY]?.previewOnly)throw Error('Private rig registration');
 const h=await make({body:SAMURAI_ENGINE_BODY,gear:{right:{type:'sword'},left:{type:'shield'},cape:'#aaa'}});
 const parts=[];h.obj.traverse(o=>{if(o.isSkinnedMesh)parts.push(o)});
 const bones=new Set(parts.flatMap(o=>o.skeleton.bones));
 const vertices=parts.reduce((n,o)=>n+o.geometry.attributes.position.count,0);
 if(bones.size!==22||vertices!==19207||Object.keys(h.attached).some(k=>h.attached[k]))throw Error('Original geometry/equipment not preserved: '+JSON.stringify({bones:bones.size,vertices,attached:Object.keys(h.attached)}));
 const pinned=[];
 for(const o of parts){const j=o.skeleton.bones.findIndex(b=>b.name==='RightHand'),w=o.geometry.attributes.skinWeight,si=o.geometry.attributes.skinIndex;
  for(let i=0;i<w.count;i++){if(w.getX(i)>.999999&&si.getX(i)===j)pinned.push([o,i]);}
 }
 if(pinned.length<1560)throw Error('Original rigid pole vertices missing: '+pinned.length);
 const clips=Object.entries(SAMURAI_ENGINE_CLIPS).map(([a,n])=>[a,h.reviewPlay('game:'+a)?.getClip().name,n]);
 if(clips.some(([a,x,n])=>x!==n))throw Error('Native clip mapping '+JSON.stringify(clips));
 function center(){h.obj.updateMatrixWorld(true);for(const o of parts)o.skeleton.update();
  const c=new THREE.Vector3(),v=new THREE.Vector3();
  for(const [o,i] of pinned){o.getVertexPosition(i,v);c.add(v.applyMatrix4(o.matrixWorld));}
  return c.multiplyScalar(1/pinned.length);
 }
 const attacks=[];
 for(const [name,phase] of Object.entries(SAMURAI_IMPACT)){
  h.resetPilotMotion();const start=center(),hand=h.obj.getObjectByName('LeftHand'),handStart=hand.getWorldPosition(new THREE.Vector3());let hits=0,done=0,impactTravel=0,handTravel=0;
  const duration=h.oneShot(name,{speed:1.15,fade:0,hitAt:.05,onHit:()=>{hits++;impactTravel=center().distanceTo(start)/h.height;handTravel=hand.getWorldPosition(new THREE.Vector3()).distanceTo(handStart)/h.height;},onDone:()=>done++});
  if(!(duration>0))throw Error('Missing strike '+name);
  h.update(duration*(phase-.01),false);if(hits||done||!h.busy())throw Error('Early impact '+name);
  h.update(duration*.02,false);if(hits!==1||done||!h.busy())throw Error('Wrong impact phase '+name);
  h.update(duration,false);h.update(.3,false);if(hits!==1||done!==1||h.busy()||h.current()!=='Idle')throw Error('Wrong recovery '+name);
  if(name==='Cheer'?handTravel<.035:impactTravel<(name==='Spin'?.25:.1))throw Error('Insufficient authored motion at impact '+name+' '+JSON.stringify({impactTravel,handTravel}));
  attacks.push({name,duration,phase,hits,done,impactTravel,handTravel});
 }
 for(const name of ['Cast','Block']){
  h.resetPilotMotion();let fired=0;if(h.supportsAction(name)||h.oneShot(name,{onHit:()=>fired++,onDone:()=>fired++})!==0||fired||h.busy()||h.current()!=='Idle')throw Error('Unsupported action fired '+name);
 }
 const death=h.oneShot('Death',{keep:true,fade:0});h.update(death+.1,false);if(h.current()!=='Death'||h.busy())throw Error('Death state');
 h.resetPilotMotion();if(h.current()!=='Idle')throw Error('Reset');
 return {bones:bones.size,vertices,pinned:pinned.length,mapped:clips.length,attacks,unsupported:['Cast','Block'],death};
};`;
const bundle=(await build({stdin:{contents:entry,resolveDir:process.cwd(),sourcefile:'samurai-native-audit.js'},bundle:true,write:false,format:'iife',define:{__FANTES_TEST_WORLD__:'"samurai-native-audit"'}})).outputFiles[0].contents;
const server=createServer((req,res)=>{if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end('<script src="/audit.js"></script>');}else if(req.url==='/audit.js'){res.setHeader('Content-Type','text/javascript');res.end(bundle);}else if(req.url==='/models/'+SAMURAI_PREVIEW.asset){res.setHeader('Content-Type','model/gltf-binary');res.end(model);}else{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
if(process.argv.includes('--node')){
 // Local fallback: same GLTFLoader and animation mixer, no browser rendering.
 globalThis.window=globalThis;globalThis.self=globalThis;globalThis.__auditBase='http://127.0.0.1:'+server.address().port+'/';
 globalThis.ProgressEvent=class extends Event{constructor(type,init){super(type);Object.assign(this,init);}};
 const {default:sharp}=await import('sharp');
 globalThis.createImageBitmap=async blob=>{const {width,height}=await sharp(Buffer.from(await blob.arrayBuffer())).metadata();return {width,height,close(){}};};
 try{new Function(Buffer.from(bundle).toString('utf8'))();console.log('PASS Node native Samurai GLB/controller (no browser rendering)',JSON.stringify(await globalThis.audit()));}finally{server.close();}
}else{
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');
 const result=await page.evaluate(()=>window.audit());if(errors.length)throw Error(errors.join('; '));
 console.log('PASS native Samurai real GLB/controller',JSON.stringify(result));
}finally{await browser?.close();server.close();}
}
