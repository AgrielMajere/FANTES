import {chromium} from 'playwright-core';
import {checkApprenticeCombat} from './combat-runtime-checks.mjs';
import {APPRENTICE_PREVIEW} from '../src/apprentice-preview.mjs';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='apprentice-combat',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const context=await browser.newContext({viewport:{width:1100,height:760}}),errors=[];
await context.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
let page;
async function openPage(){
 const p=await context.newPage();
 p.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
 p.on('console',m=>{if(m.type()==='warning'&&/FANTES WebRTC|Goblin pauldrons fit/.test(m.text()))console.log(m.text());});
 return p;
}
async function readyWorld(p){
 await p.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 // Validate the actual interaction gate instead of waiting for a cosmetic fade
 // to finish on overloaded software-rendered CI runners.
 await p.waitForFunction(()=>{const el=document.querySelector('.gm-load');return !el||(el.getAttribute('aria-hidden')==='true'&&getComputedStyle(el).pointerEvents==='none');},{},{timeout:120000,polling:250});
}
async function savedIdentity(p){
 return p.evaluate(async()=>{
  const id=new URLSearchParams(location.search).get('hero');
  const record=await new Promise((resolve,reject)=>{
   const req=indexedDB.open('fantes-saves',1);req.onerror=()=>reject(req.error);
   req.onsuccess=()=>{const db=req.result,tx=db.transaction('heroes','readonly'),q=tx.objectStore('heroes').get(id);
    q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);tx.oncomplete=()=>db.close();tx.onabort=()=>db.close();};
  });
  const local=JSON.parse(localStorage.getItem('fantes-world-v1:hero:'+encodeURIComponent(id))||'null');
  return {id,recordId:record?.id,body:record?.appearance?.preset,cls:record?.classId,localBody:local?.look3d?.kind,localClass:local?.rpg?.cls,checkpoint:local?.checkpoint};
 });
}
try{
 page=await openPage();
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('[data-action=model][data-model="nm_review_mint_wizard_apprentice_character"]').click({timeout:60000});
 if(await page.locator('#combat-class').inputValue()!=='thinker')throw Error('Apprentice class selection');
 await page.locator('#hero-name').fill('Apprentice combat audit');
 if(await page.locator('[data-action=hero-candidate][data-model="'+APPRENTICE_PREVIEW.body+'"]').count()||await page.locator('#create-submit').isDisabled())throw Error('Apprentice not publicly selectable');
 await page.locator('#combat-class').selectOption('strongman');if(!await page.locator('#create-submit').isDisabled())throw Error('Apprentice accepted incompatible warrior class');
 await page.locator('#combat-class').selectOption('thinker');if(await page.locator('#create-submit').isDisabled())throw Error('Apprentice mage selection not restored');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await readyWorld(page);
 const initial=await page.evaluate(()=>({body:window.__gm.heroModel().body,cls:window.__gm.P.cls}));
 if(initial.body!=='nm_review_mint_wizard_apprentice_character'||initial.cls!=='mage')throw Error('Persistent apprentice creation '+JSON.stringify(initial));
 console.log('PASS persistent apprentice initial creation',JSON.stringify(initial));
 // Persist through the real save path, then destroy the old document and
 // its WebGL/animation state. A new page in the same browser context must
 // reconstruct the same hero from IndexedDB and localStorage. The actual
 // world-ready condition is stricter than the unrelated window load event.
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.persist();g.disconnect();});
 const before=await savedIdentity(page),worldUrl=page.url();
 if(!before.id||before.recordId!==before.id||before.body!=='nm_review_mint_wizard_apprentice_character'||before.cls!=='thinker'||before.localBody!==before.body||before.localClass!=='mage'||!Number.isFinite(before.checkpoint?.x)||!Number.isFinite(before.checkpoint?.z))throw Error('Invalid persistent mage record '+JSON.stringify(before));
 console.log('PASS persistent apprentice saved identity',JSON.stringify(before));
 await page.close({runBeforeUnload:false});
 page=await openPage();
 await page.goto(worldUrl,{waitUntil:'commit',timeout:120000});
 await readyWorld(page);
 const after=await savedIdentity(page);
 if(after.id!==before.id||after.recordId!==before.recordId||after.body!==before.body||after.cls!==before.cls||after.localBody!==before.localBody||after.localClass!==before.localClass)throw Error('Mage identity changed across world entry '+JSON.stringify({before,after}));
 console.log('PASS persistent apprentice new-document reentry',JSON.stringify(after));
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.disconnect();if(!g.combat().isHost()||g.heroModel().body!=='nm_review_mint_wizard_apprentice_character'||g.P.cls!=='mage')throw Error('Actual apprentice body not loaded after reentry');});
 await checkApprenticeCombat(page,{playable:true});
 const final=await page.evaluate(()=>({body:window.__gm.heroModel().body,cls:window.__gm.P.cls}));if(final.body!==APPRENTICE_PREVIEW.body||final.cls!=='mage')throw Error('Public apprentice appearance lost during combat '+JSON.stringify(final));
 if(errors.length)throw Error(errors.join('; '));
 console.log('PASS public apprentice creation, save, fresh document, actual spell combat and correct class');
}catch(e){console.error('FAIL',String(e));if(page&&!page.isClosed()){console.error('WORLD DIAGNOSTICS',await page.evaluate(()=>({url:location.href,ready:window.__gm?.isReady?.(),loading:document.querySelector('.gm-load')?.textContent?.slice(0,300),error:document.getElementById('error')?.textContent?.slice(0,300)})).catch(()=>null));}throw e;}finally{await browser.close();server.close();}
