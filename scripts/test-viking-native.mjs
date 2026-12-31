// Focused real-browser check of the production figure controller, using the
// assembled Viking GLB and no other world assets.
import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {VIKING_PREVIEW} from '../src/viking-preview.mjs';
const model=await readFile(process.argv.slice(2).find(x=>!x.startsWith('--'))||resolve('dist/models',VIKING_PREVIEW.asset));
const entry=`
import {make} from './src/figures.js';
import './src/newmodels.js';
import {VIKING_ENGINE_BODY,VIKING_ENGINE_CLIPS,VIKING_IMPACT} from './src/viking-preview.mjs';
window.RITM_GAME_BASE=window.__auditBase||'/';window.RITM_GAME_MODEL_EXT='.glb';
window.audit=async()=>{
 const h=await make({body:VIKING_ENGINE_BODY,gear:{right:{type:'sword'},left:{type:'shield'},cape:'#aaa'}});
 const parts=[];h.obj.traverse(o=>{if(o.isSkinnedMesh)parts.push(o)});
 const bones=new Set(parts.flatMap(o=>o.skeleton.bones));
 const weapon=parts.filter(o=>o.geometry.userData.fantesVikingPart==='weapon'),body=parts.find(o=>o.geometry.userData.fantesVikingPart==='body'&&!o.geometry.userData.cap);
 if(parts.length!==4||weapon.length!==2||bones.size!==22||!body||h.attached.right||h.attached.left||h.attached.cape)throw Error('Original equipment not preserved');
 for(const o of weapon){const j=o.skeleton.bones.findIndex(b=>b.name==='RightHand'),w=o.geometry.attributes.skinWeight,si=o.geometry.attributes.skinIndex;
  for(let i=0;i<w.count;i++)if(w.getX(i)!==1||w.getY(i)||w.getZ(i)||w.getW(i)||si.getX(i)!==j)throw Error('Wrong weapon skin');
 }
 const clips=Object.entries(VIKING_ENGINE_CLIPS).map(([a,n])=>[a,h.reviewPlay('game:'+a)?.getClip().name,n]);
 if(clips.some(([a,x,n])=>x!==n))throw Error('Native mapping '+JSON.stringify(clips));
 const motion=[];for(const [name,w] of [['Walk',.65],['Run',.85]]){h.resetPilotMotion();const a=h.play(name,{fade:0,restart:true});h.update(a.getClip().duration/4,true);const v=body.morphTargetInfluences[0];if(Math.abs(w-v)>.001)throw Error('Cape morph not driven by '+name);motion.push([name,v]);}
 const attacks=[];for(const name of ['Attack1H','Slash','SlashH','Attack2H','Cheer','Spin']){
  h.resetPilotMotion();let hits=0,done=0;const duration=h.oneShot(name,{speed:1.15,fade:0,hitAt:.05,onHit:()=>hits++,onDone:()=>done++});
  h.update(duration*(VIKING_IMPACT[name]-.01),false);if(hits||!h.busy())throw Error('Early damage '+name);
  h.update(duration*.02,false);if(hits!==1||!h.busy())throw Error('Wrong damage phase '+name);
  h.update(duration,false);h.update(.3,false);if(hits!==1||done!==1||h.busy()||h.current()!=='Idle')throw Error('Wrong recovery '+name);
  attacks.push({name,duration,hitFraction:VIKING_IMPACT[name],hits,done});
 }
 h.resetPilotMotion();let unsupported=0;if(h.oneShot('Cast',{onHit:()=>unsupported++})!==0||unsupported||h.supportsAction('Cast'))throw Error('Unsupported cast caused damage');
 const death=h.oneShot('Death',{keep:true,fade:0});h.update(death+.1,false);if(h.current()!=='Death'||h.busy())throw Error('Death state');
 h.resetPilotMotion();if(h.current()!=='Idle')throw Error('Reset');
 return {parts:parts.length,bones:bones.size,weaponParts:weapon.length,motion,attacks,death,unsupportedCastHits:unsupported};
};`;
const bundle=(await build({stdin:{contents:entry,resolveDir:process.cwd(),sourcefile:'viking-native-audit.js'},bundle:true,write:false,format:'iife',define:{__FANTES_TEST_WORLD__:'"viking-native-audit"'}})).outputFiles[0].contents;
const server=createServer((req,res)=>{if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end('<script src="/audit.js"></script>');}else if(req.url==='/audit.js'){res.setHeader('Content-Type','text/javascript');res.end(bundle);}else if(req.url==='/models/'+VIKING_PREVIEW.asset){res.setHeader('Content-Type','model/gltf-binary');res.end(model);}else{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
if(process.argv.includes('--node')){
 // Local environments may lack a Chromium executable. Decode image metadata
 // without a GPU; exercise the same GLTFLoader, figure and animation mixer.
 globalThis.window=globalThis;globalThis.self=globalThis;globalThis.__auditBase='http://127.0.0.1:'+server.address().port+'/';
 globalThis.ProgressEvent=class extends Event{constructor(type,init){super(type);Object.assign(this,init);}};
 const {default:sharp}=await import('sharp');
 globalThis.createImageBitmap=async blob=>{const {width,height}=await sharp(Buffer.from(await blob.arrayBuffer())).metadata();return {width,height,close(){}};};
 try{new Function(Buffer.from(bundle).toString('utf8'))();const result=await globalThis.audit();console.log('PASS Node native Viking GLB/controller (no browser rendering)',JSON.stringify(result));}finally{server.close();}
}else{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/');const result=await page.evaluate(()=>window.audit());if(errors.length)throw Error(errors.join('; '));console.log('PASS native Viking real GLB/controller',JSON.stringify(result));}finally{await browser.close();server.close();}
}
