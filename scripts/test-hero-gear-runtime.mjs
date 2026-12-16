import {chromium} from 'playwright-core';
import {TOYS} from '../src/review-toys.mjs';
import {REVIEW_STATUES} from '../src/review-statues.mjs';
import {REVIEW_NPCS} from '../src/review-npcs.mjs';
import {tradeDay,tradeRep} from '../src/nfoodia.mjs';
import {APPROVED_WORLD_NPCS,APPROVED_SETTLEMENT_NPCS} from '../src/approved-world-npcs.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {REVIEW_EQUIPMENT} from '../src/review-equipment.mjs';
import {REPLACEMENT_AUDIT} from '../src/review-replacement-audit.mjs';
import {REVIEW_RELICS} from '../src/review-relics.mjs';
import {REVIEW_HEROES,REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {REVIEW_SUMMONS} from '../src/review-summons.mjs';
import {REVIEW_INTERIOR_DECOR} from '../src/review-interior-decor.mjs';
import {REVIEW_EVENTS} from '../src/review-events.mjs';
import {createServer} from 'node:http';
import {createReadStream,statSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='hero-gear-audit',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1100,height:760}}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
page.on('console',m=>{if(m.type()==='warning'&&/FANTES WebRTC|Goblin pauldrons fit/.test(m.text()))console.log(m.text());});
try{
 await page.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('#hero-name').fill('Combat test');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.locator('.gm-load').waitFor({state:'detached',timeout:60000});


 await page.evaluate(()=>window.__gm.pause(true));
 let failed=[];mkdirSync('hero-hand-surfaces',{recursive:true});
 for(const hero of REVIEW_HEROES){
  try{
   const result=await page.evaluate(id=>window.__gm.auditHeroGear(id,false,undefined,true),hero.id);
   const surfaces=result.handSurfaces;delete result.handSurfaces;
   if(!surfaces?.Left?.parts.length||!surfaces?.Right?.parts.length)failed.push(hero.id+':hand-surface');
   writeFileSync('hero-hand-surfaces/'+hero.id+'.json',JSON.stringify({id:hero.id,sourceSha:hero.gitBlobSha,height:hero.h,surfaces}));
   console.log('HERO GEAR AUDIT',JSON.stringify(result));
   for(const c of result.clips){const w=c.wristCorrection;if(!w||!w.Left||!w.Right||Object.values(w).some(x=>!Number.isFinite(x.after)||x.after>x.limit+.05||x.keys<1))failed.push(hero.id+':wrist:'+c.name);}
   if(result.handAudit.every(h=>h.digitBones===15)&&result.handClips.some(c=>c.digitTracks!==30))failed.push(hero.id+':digit-tracks');
   if(result.entries.some(x=>!x.attached||!x.finite||x.offset>hero.h*.25)||result.clips.some(x=>!x.clip||!x.tracks)||result.moved.some(x=>!x)||result.handAudit?.some(h=>!h.wrist||!h.finite||h.palmFit?.localCenter?.some(v=>!Number.isFinite(v)))||result.handClips?.some(h=>!h.finite))failed.push(hero.id);
   if(hero.id.includes('ukrainian')){
    const f=result.flag;console.log('UKRAINE FLAG AUDIT',hero.id,JSON.stringify(f));
    if(!f||!f.attached||!/LeftArm/i.test(f.bone)||!f.finite||!f.moved||!f.surfaceFit||f.colors.join(',')!=='0057b7,ffd700'||f.width<.065||f.width>.10||f.height<.04||f.height>.06||f.offset>hero.h*.2)failed.push(hero.id+':flag');
   }else if(result.flag)failed.push(hero.id+':unexpected flag');
  }catch(e){failed.push(hero.id);console.log('HERO GEAR ERROR',hero.id,String(e));}
 }
 const pilot=await page.evaluate(()=>window.__gm.auditKnightHandPilot());
 writeFileSync('hero-hand-surfaces/knight-pilot-report.json',JSON.stringify(pilot,null,2));
 console.log('KNIGHT HAND PILOT',JSON.stringify(pilot));
 if(pilot.bones!==30||!pilot.changed||Object.values(pilot.counts).some(n=>n<5)||pilot.restDrift>.001||pilot.maxWeightError>1e-5)failed.push('knight-pilot-integrity');
 if(!pilot.qualified)failed.push('knight-pilot-deformation');
 const motion=await page.evaluate(()=>window.__gm.auditKnightHandMotion());
 writeFileSync('hero-hand-surfaces/knight-motion-report.json',JSON.stringify(motion,null,2));
 console.log('KNIGHT HAND MOTION',JSON.stringify(motion));
 const grip=motion.grip;
 if(!grip||!grip.baseline.samples||grip.baseline.digits.some(d=>d.gap===null)||!Number.isFinite(grip.fitted.score)||grip.fitted.score>grip.baseline.score+1e-8||grip.fitted.penetrating>grip.baseline.penetrating)failed.push('knight-grip-contact-integrity');
 if(!motion.staticQualified||motion.clips.length!==9||motion.clips.some(c=>!c.edges||c.nonFinite)||motion.attachments.some(a=>!a.attached))failed.push('knight-pilot-motion-integrity');
 // Motion qualification is reported separately; contact and visual acceptance are still required.
 for(const id of ['nm_review_armored_knight','nm_review_female_knight']){
 const result=await page.evaluate(id=>window.__gm.auditHeroGear(id,true),id);
 console.log('EXACT IRON SWORD AUDIT',JSON.stringify(result));
 if(!result.sword||result.swordError||result.sword.vertices<12||result.sword.meshes<1||!result.entries[0].attached||!result.moved[0])failed.push(id+':iron-sword');
 }
 for(const body of ['nm_review_armored_knight','nm_review_female_knight'])for(const id of ['review_elf_hat','review_spartan_helmet']){
 const result=await page.evaluate(([body,id])=>window.__gm.auditHeroGear(body,false,id),[body,id]);console.log('EXACT HEADWEAR AUDIT',JSON.stringify(result));
 const h=result.helm;if(!h||result.helmError||h.id!==id||!h.attached||!/Head/i.test(h.bone)||!h.moved||h.vertices<12||!Number.isFinite(h.height))failed.push(body+':'+id);
 }
 if(errors.length||failed.length)throw Error('Hero gear failures: '+JSON.stringify({failed,errors}));
 console.log('PASS all reviewed hero weapons, shield attachment and combat motion');
}catch(e){console.error('FAIL',String(e));throw e;}finally{await browser.close();server.close();}
