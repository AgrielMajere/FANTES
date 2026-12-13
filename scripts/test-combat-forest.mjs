import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='combat-forest',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1100,height:760}}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
page.on('console',m=>{if(m.type()==='warning'&&m.text().includes('FANTES WebRTC'))console.log(m.text());});
try{
 await page.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('#hero-name').fill('Combat test');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.locator('.gm-load').waitFor({state:'detached',timeout:60000});
 const hud=await page.evaluate(async()=>{const g=window.__gm,c=g.combat(),root=document.querySelector('.fantes-hud');if(!root)throw Error('New HUD missing');const assets=['hp-frame.png','hp-fill.webp','mp-frame.png','mp-fill.webp','xp-frame.png','xp-fill.webp','divider.png','hero.png','bag.png','quests.png','card.png'];await Promise.all(assets.map(async file=>{const img=new Image();img.src='./hud/'+file;await img.decode();if(!img.naturalWidth)throw Error('HUD asset empty '+file);}));const old=c.H.hp;c.H.hp=c.D.maxHp/2;g.ui.hud();const hp=root.querySelector('.fh-hp'),pct=hp.style.getPropertyValue('--fill'),label=hp.querySelector('.fh-value').textContent;c.H.hp=old;g.ui.hud();return {pct,label,buttons:[...root.querySelectorAll('button')].map(b=>b.dataset.gm),width:root.getBoundingClientRect().width,oldBar:!!document.querySelector('.gm-bottom .gm-bar')};});
 if(hud.pct!=='50%'||hud.buttons.join(',')!=='hero,bag,quests,card'||hud.oldBar||hud.width<=0)throw Error('HUD state/layout failed: '+JSON.stringify(hud));
 console.log('PASS new HUD original assets and live HP',hud);
 // Verify the newly published entrance before the long creature/equipment checks.
 {const r=await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(q=>q.id==='dwarfgate');if(!b)throw Error('Dwarf gate missing');g.pause(true);g.teleport(b.door.x,b.door.z+2);g.sim(2,1/30);return {free:!g.town.blocked(b.door.x,b.door.z,.4),proxies:g.town.pickables.filter(p=>p.userData.interact===b).length,x:b.door.x,z:b.door.z};});if(!r.free||r.proxies<2)throw Error('Dwarf entrance blocked or lacks door click target '+JSON.stringify(r));
 await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:dwarfgate');const enter=page.locator('.nv-pop.on [data-p=enter]');await enter.waitFor({state:'visible'});await enter.click({timeout:30000});await page.evaluate(()=>window.__gm.sim(180,1/30));await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='dwarfkingdom',{},{timeout:20000});const it=await page.evaluate(()=>{const g=window.__gm;g.sim(2,1/30);return g.life.interiorDetails();});if(it.kingdom?.width!==100||it.kingdom?.depth!==90||it.kingdom?.districts.length!==6||it.kingdom?.residents.length!==6)throw Error('Dwarf kingdom incorrect '+JSON.stringify(it));console.log('PASS dwarf kingdom real map entrance and district layout',JSON.stringify(it.kingdom));
 await page.evaluate(()=>window.__gm.sim(2,1/30));const descend=page.locator('.lf-kingdom [data-kingdom=lift]');await descend.click({timeout:30000});await page.evaluate(()=>window.__gm.sim(500,1/30));await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='dwarfmines',{},{timeout:20000});const originalRegistration=await page.evaluate(()=>window.__gm.P.reg);const mines=await page.evaluate(()=>{const g=window.__gm;g.P.reg=true;g.sim(2,1/30);return g.life.interiorDetails();});if(mines.kingdom?.width!==80||mines.kingdom?.depth!==70||mines.kingdom.ore.length!==8)throw Error('Mine level incorrect '+JSON.stringify(mines));const ore=page.locator('.lf-kingdom [data-kingdom=ore]');if(await ore.getAttribute('data-node')!=='iron-01')throw Error('Nearest ore selection incorrect');const before=await page.evaluate(()=>window.__gm.P.inv.filter(i=>i.id==='ore').reduce((a,i)=>a+(i.q||1),0));await ore.click({timeout:30000});await page.evaluate(()=>window.__gm.sim(240,1/30));const after=await page.evaluate(()=>{const g=window.__gm;return {count:g.P.inv.filter(i=>i.id==='ore').reduce((a,i)=>a+(i.q||1),0),ready:g.life.interiorDetails().kingdom.ore.find(n=>n.id==='iron-01').ready};});if(after.count!==before+1||after.ready)throw Error('Mine ore not gathered '+JSON.stringify(after));await page.locator('.lf-kingdom [data-kingdom=lift]').click({timeout:30000});await page.evaluate(()=>window.__gm.sim(500,1/30));await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='dwarfkingdom',{},{timeout:20000});await page.evaluate(reg=>{window.__gm.P.reg=reg;},originalRegistration);console.log('PASS dwarf mine real lift, ore collection, cooldown and return');await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:20000});await page.evaluate(()=>{const g=window.__gm;g.teleport(0,0);g.sim(2,1/30);});}

 const motion=await page.evaluate(()=>{const g=window.__gm;g.pause(true);const n=g.npcs.find(n=>n.inst&&!n.def.adv&&Math.hypot(n.a.x-g.agent.x,n.a.z-g.agent.z)<40);if(!n)return {missing:true};let frames=0,dtSum=0;const old=n.inst.update;n.inst.update=function(dt,moving){frames++;dtSum+=dt;return old.call(this,dt,moving);};g.teleport(n.a.x+4,n.a.z+4);for(let i=0;i<60;i++)g.sim(1,1/120);n.inst.update=old;g.pause(false);return {frames,dtSum};});if(motion.missing||motion.frames!==60||Math.abs(motion.dtSum-.5)>1e-5)throw Error('Visible NPC animation is not updated each frame '+JSON.stringify(motion));console.log('PASS visible NPC animation cadence 120Hz',motion);
 const cursorAsset=await page.evaluate(async()=>{const img=new Image();img.src='./cursors/fantes-sprite.webp';await img.decode();return [img.naturalWidth,img.naturalHeight];});
 if(cursorAsset.join('x')!=='288x96')throw Error('Invalid cursor sprite '+cursorAsset);
 const canvas=page.locator('.gm-root > canvas').first(),bounds=await canvas.boundingBox();
 await page.mouse.move(bounds.x+bounds.width*.48,bounds.y+bounds.height*.40);
 await page.locator('.fantes-cursor.on').waitFor({state:'visible',timeout:15000});
 await page.mouse.move(5,5);
 console.log('PASS RPG cursor sprite and live overlay');


 const stats=await page.evaluate(()=>{const g=window.__gm;g.setQuality('low');g.pause(true);g.step(2);const low=g.forestStats();g.setQuality('medium');g.step(2);const medium=g.forestStats();g.setQuality('low');g.pause(false);return {low,medium};});
 for(const s of Object.values(stats)){if(!s||s.full>s.maxFull||s.triangles>s.maxTriangles||s.full+s.impostors===0)throw Error('Forest budget failed: '+JSON.stringify(stats));}
 console.log('PASS real tree geometry and count budgets',stats);
 const pair=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>!m.dead&&!m.def.boss&&m.x<2500&&g.town.where(m.x,m.z)!=='town');for(const a of ms){const b=ms.find(b=>b!==a&&Math.hypot(a.x-b.x,a.z-b.z)<10&&Math.hypot(a.x-b.x,a.z-b.z)>2);if(b){g.teleport((a.x+b.x)/2,(a.z+b.z)/2+7);return [a.i,b.i];}}return null;});
 if(!pair)throw Error('No combat test pair');
 await page.waitForFunction(ids=>ids.every(i=>{const m=window.__gm.combat().monsters.find(m=>m.i===i);return m?.fig?.obj.visible&&!m.dead;}),pair,{timeout:120000});
 const combat=await page.evaluate(()=>{const g=window.__gm,c=g.combat();g.pause(true);c.setTarget(null);c.cycleTarget();const first=c.H.target;if(!first)return {first:null};c.cycleTarget();const second=c.H.target;const r=g.renderer.domElement.getBoundingClientRect(),v=new g.T3.Vector3(second.x,second.fig.obj.position.y+second.fig.height*.5,second.z).project(g.camera);const picked=g.pickTarget(r.left+(v.x*.5+.5)*r.width,r.top+(.5-v.y*.5)*r.height);g.kd({code:'KeyW',preventDefault(){}});g.sim(1,1/60);g.ku({code:'KeyW'});const retained=c.H.target===second;const result={first:first.i,second:second.i,picked:picked?.i??null,retained};c.setTarget(null);g.pause(false);return result;});
 if(combat.first==null||combat.second==null||combat.first===combat.second||!combat.retained)throw Error('Combat target cycle/lock failed: '+JSON.stringify(combat));
 if(combat.picked==null)throw Error('Combat screen selection failed: '+JSON.stringify(combat));
 console.log('PASS combat target switching, screen picking and movement retention',combat);
 await page.evaluate(()=>window.__gm.pause(true));await page.locator('.fantes-hud [data-gm=hero]').click({timeout:60000});await page.locator('.gm-sheet.on').waitFor({state:'visible',timeout:10000});console.log('PASS new HUD hero button opens existing menu');
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
}catch(e){console.error('FAIL',String(e));console.log('DIAGNOSTICS',await page.evaluate(()=>({ready:window.__gm?.isReady(),forest:window.__gm?.forestStats(),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}
finally{await browser.close();server.close();}
