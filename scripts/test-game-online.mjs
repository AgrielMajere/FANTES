import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label=process.argv[2];if(!['A','B'].includes(label))throw Error('Use A or B');
const other=label==='A'?'B':'A',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:900,height:650}}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
page.on('console',m=>{if(m.type()==='warning'&&m.text().includes('FANTES WebRTC'))console.log(m.text());});
try{
 await page.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('#hero-name').fill('FANTES test '+label);
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>!!window.__gm?.net,{},{timeout:120000});
 await page.evaluate(()=>window.__gm.setQuality('low'));
 console.log('WORLD START',await page.evaluate(()=>window.__gm.net.diagnostics()));
 // Wait for the loading overlay to be removed before testing an actual user click.
 await page.waitForFunction(()=>window.__gm.isReady(),{},{timeout:240000});
 await page.locator('.gm-load').waitFor({state:'detached',timeout:60000});
 console.log('WORLD READY');
 const forest=await page.evaluate(()=>window.__gm.forestStats());if(!forest||forest.full>forest.maxFull||forest.triangles>forest.maxTriangles||forest.full+forest.impostors===0)throw Error('Forest budget failed: '+JSON.stringify(forest));console.log('PASS real forest geometry budget',forest);
 await page.waitForFunction(other=>window.__gm.net.others().some(r=>r.presence.n==='FANTES test '+other),other,{timeout:180000});
 await page.waitForFunction(()=>Number(document.querySelector('[data-gm=players] span')?.textContent)>=2,{},{timeout:30000});
 console.log('PASS automatic world membership and online count before opening any menu');
 await page.evaluate(()=>window.__gm.pause(true));await page.locator('[data-gm=players]').click({timeout:60000});await page.evaluate(()=>window.__gm.pause(false));
 await page.locator('.gm-sheet.on [data-online-list]').waitFor({state:'visible',timeout:30000});
 console.log('PASS online roster opened by real click');
 await page.waitForFunction(other=>window.__gm.net.others().some(r=>r.presence.n==='FANTES test '+other),other,{timeout:180000});
 await page.waitForFunction(other=>window.__gm.remotePlayers().some(r=>r.name==='FANTES test '+other),other,{timeout:90000});
 await page.waitForFunction(other=>document.querySelector('[data-online-list]')?.textContent.includes('FANTES test '+other),other,{timeout:15000});
 console.log('PASS online roster automatically updated without reopening');
 console.log('PASS full game sees remote peer',await page.evaluate(()=>({net:window.__gm.net.diagnostics(),remotes:window.__gm.remotePlayers()})));
 await page.waitForFunction(other=>window.__gm.remotePlayers().some(r=>r.name==='FANTES test '+other&&r.modelReady&&r.visible),other,{timeout:120000});
 console.log('PASS remote 3D model is visible');
 // Both peers must see the exact two attached shoulder parts, and their removal.
 if(label==='A'){
  await page.evaluate(async()=>{const g=window.__gm;g.P.reg=true;g.P.cls=g.P.cls||'warrior';g.P.eq.shoulders={k:'shoulders',tier:1,rar:1,reviewAsset:'review_goblin_pauldrons',bonus:{vit:2}};await g.spawnHero();});
  await page.waitForFunction(()=>window.__gm.heroModel()?.attached?.reviewPauldrons?.length===2,{},{timeout:120000});
  await page.waitForFunction(()=>window.__gm.net.others().some(r=>r.presence?.pa===1),{},{timeout:120000});
 }else{
  await page.waitForFunction(()=>window.__gm.remotePlayers().some(r=>r.name==='FANTES test A'&&r.pauldrons===2),{},{timeout:120000});
  await page.evaluate(async()=>{const g=window.__gm;g.P.reg=true;g.P.cls=g.P.cls||'warrior';g.P.eq.shoulders={k:'shoulders',tier:1,rar:1,reviewAsset:'review_goblin_pauldrons',bonus:{vit:2}};await g.spawnHero();});
  await page.waitForFunction(()=>window.__gm.heroModel()?.attached?.reviewPauldrons?.length===2,{},{timeout:120000});
 }
 if(label==='A')await page.waitForFunction(other=>window.__gm.remotePlayers().some(r=>r.name==='FANTES test '+other&&r.pauldrons===2),other,{timeout:120000});
 console.log('PASS remote original shoulder equipment',label);
 // Keep A's equipped state until B's visible fit is confirmed; B removes after A does.
 if(label==='A'){
  await page.evaluate(async()=>{const g=window.__gm;g.P.eq.shoulders=null;await g.spawnHero();});
 }else{
  await page.waitForFunction(()=>window.__gm.net.others().some(r=>r.presence?.n==='FANTES test A'&&r.presence.pa===0)&&window.__gm.remotePlayers().some(r=>r.name==='FANTES test A'&&r.pauldrons===0),{},{timeout:120000});
  await page.evaluate(async()=>{const g=window.__gm;g.P.eq.shoulders=null;await g.spawnHero();});
 }
 await page.waitForFunction(other=>window.__gm.net.others().some(r=>r.presence?.n==='FANTES test '+other&&r.presence.pa===0)&&window.__gm.remotePlayers().some(r=>r.name==='FANTES test '+other&&r.pauldrons===0),other,{timeout:120000});
 console.log('PASS remote shoulder equipment removal',label);
 await page.waitForFunction(()=>window.__gm.isReady(),{},{timeout:120000});
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 // Hold both sessions long enough for the independent runner to finish checking.
 await page.waitForTimeout(90000);
}catch(e){console.error('FAIL',String(e));console.log('DIAGNOSTICS',await page.evaluate(()=>({url:location.href,net:window.__gm?.net.diagnostics(),remote:window.__gm?.remotePlayers(),ready:window.__gm?.isReady(),loadingOverlay:!!document.querySelector('.gm-load'),rosterOpen:!!document.querySelector('.gm-sheet.on [data-online-list]'),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}
finally{await browser.close();server.close();}
