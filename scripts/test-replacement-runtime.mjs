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
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='replacement-audit',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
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
 const replacementRoster=await page.evaluate(entries=>{const g=window.__gm;return entries.map(([type,body])=>{const ms=g.combat().monsters.filter(m=>m.type===type);return {type,body,count:ms.length,wrong:ms.filter(m=>m.def.fig.body!==body).length};});},Object.entries(REPLACEMENT_AUDIT));if(replacementRoster.some(x=>x.wrong||!x.count))throw Error('Reviewed replacement roster '+JSON.stringify(replacementRoster));console.log('PASS reviewed replacement model identities',JSON.stringify(replacementRoster));
 // Observe real clips for loaded world replacements. No pass is claimed for missing or repeated clips.
 for(const x of replacementRoster.filter(x=>x.count)){
   const idx=await page.evaluate(type=>{const g=window.__gm,m=g.combat().monsters.find(m=>m.type===type);return m?.i??null;},x.type);
   if(idx===null)throw Error('Missing replacement '+x.type);
   const loaded=await page.evaluate(i=>window.__gm.combat().ensureFigure(i),idx);
   if(!loaded){const error=await page.evaluate(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.figureError,idx);throw Error('Failed exact model '+x.type+': '+error);}
   const evidence=await page.evaluate(i=>{const m=window.__gm.combat().monsters.find(m=>m.i===i),f=m.fig,clips=[];for(const name of [...new Set(['Idle','Walk','Run',...m.def.atk_anim,'Hit','Death'])]){const a=f.reviewPlay('game:'+name),c=a?.getClip?.();clips.push({name,available:!!a,clip:c?.name||null,tracks:c?.tracks?.length||0,procedural:!!a?.procedural,derived:!!c?.name?.startsWith('Derived wolf')});}f.reviewPlay('game:Idle');return {type:m.type,body:f.body,clips,original:f.reviewAnimations().filter(x=>x.id.startsWith('raw:')).map(x=>x.name),bones:(()=>{const names=[];f.obj.traverse(o=>{if(o.isBone)names.push(o.name);});return names;})()};},idx);
   console.log('REPLACEMENT CLIP AUDIT',JSON.stringify(evidence));
   if(x.type==='cult_ganfaul'||x.type==='lich'){
     const boss=await page.evaluate(type=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type===type);return ms.map(m=>({boss:!!m.def.boss,body:m.fig?.body,x:m.sx,z:m.sz,meshes:(()=>{let n=0;m.fig?.obj.traverse(o=>{if(o.isMesh)n++;});return n;})(),summons:!!m.def.summons,ranged:!!m.def.ranged}));},x.type);
     if(boss.length!==1||!boss[0].boss||boss[0].body!==x.body||!boss[0].meshes||evidence.clips.some(c=>!c.available)||(x.type==='lich'&&(!boss[0].summons||!boss[0].ranged))||(x.type==='cult_ganfaul'&&Math.hypot(boss[0].x,boss[0].z-262)>40))throw Error('Reviewed boss '+JSON.stringify(boss));
     console.log('PASS exact reviewed boss',x.type,JSON.stringify(boss));
   }
   // Previously verified fixes must not regress into a shared idle/dance or absent action.
   if(['kobold','kobold_chief','kobold_sl','titan_guard'].includes(x.type)){
     if(evidence.clips.some(c=>!c.available||!c.tracks||c.procedural||/dance/i.test(c.clip))||new Set(evidence.clips.map(c=>c.clip)).size!==evidence.clips.length)throw Error('Replacement animation regression '+x.type);
   }
 }

 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 console.log('PASS independent replacement audit completed');
}catch(e){console.error('FAIL',String(e));throw e;}finally{await browser.close();server.close();}
