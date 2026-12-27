import {chromium} from 'playwright-core';
import {stageCombatFixture} from './combat-fixture.mjs';
import {VIKING_ENGINE_BODY,VIKING_IMPACT} from '../src/viking-preview.mjs';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='viking-combat',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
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
 await page.locator('[data-action=model][data-model="nm_review_armored_knight"]').click({timeout:60000});
 await page.locator('#hero-name').fill('Viking combat audit');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.waitForFunction(()=>{const el=document.querySelector('.gm-load');return !el||(el.getAttribute('aria-hidden')==='true'&&getComputedStyle(el).pointerEvents==='none');},{},{timeout:120000,polling:250});
 await page.evaluate(()=>{const g=window.__gm;g.disconnect();g.pause(true);if(!g.combat().isHost()||g.P.cls!=='warrior')throw Error('Expected isolated warrior world');});
 const body=await page.evaluate(()=>window.__gm.testVikingAppearance(true));
 if(body!==VIKING_ENGINE_BODY)throw Error('Viking pilot not loaded');
 try{
  const fixture=await page.evaluate(stageCombatFixture,{count:1,origin:[0,118]});
  const result=await page.evaluate(async id=>{
   const g=window.__gm,c=g.combat(),h=g.heroModel(),m=c.monsters.find(m=>m.i===id);
   if(!m||m.dead||!m.fig?.obj.visible)throw Error('Viking live target unavailable');
   let spot;for(let i=0;i<16;i++){const a=i*Math.PI/8,x=m.x+1.45*Math.cos(a),z=m.z+1.45*Math.sin(a);if(!g.town.blocked(x,z,.45)){spot={x,z};break;}}
   if(!spot)throw Error('No melee position');
   g.teleport(spot.x,spot.z);g.sim(2,1/30);h.resetPilotMotion();c.H.atkCd=0;c.setTarget(m);
   const shots=[],original=h.oneShot,dt=1/30;let elapsed=0,early=false,unlockedEarly=false;
   h.oneShot=(name,o={})=>{if(!['Attack1H','Slash','SlashH'].includes(name))return original(name,o);
    const r={name,start:elapsed,duration:0,hitCount:0,doneCount:0,hitAt:null,damage:0};shots.push(r);
    r.duration=original(name,{...o,onHit:()=>{r.hitCount++;r.hitAt=elapsed-r.start;const hp=m.hp;o.onHit?.();r.damage=hp-m.hp;},onDone:()=>{r.doneCount++;o.onDone?.();}});return r.duration;};
   const hp0=m.hp;
   try{
    for(let i=0;i<45&&!shots.length;i++){elapsed+=dt;g.sim(1,dt);}
    const shot=shots[0];if(!shot||shot.duration<=0)throw Error('No actual Viking basic attack');
    c.H.atkCd=30;c.setTarget(null);
    for(let i=0;i<90;i++){elapsed+=dt;g.sim(1,dt);if(!shot.hitCount&&m.hp<hp0)early=true;
     if(!shot.doneCount&&elapsed-shot.start<shot.duration&&!h.busy())unlockedEarly=true;
     if(shot.doneCount)break;}
    // The unauthored whirlwind must not spend mana, start cooldown or apply damage.
    g.teleport(0,118);g.sim(2,dt);c.setTarget(null);h.resetPilotMotion();c.H.mp=c.D.maxMp;c.H.cd.whirl=0;
    const mp=c.H.mp;c.useSkill(2);const spin={spent:mp-c.H.mp,cooldown:c.H.cd.whirl,action:h.current()};
    return {body:h.body,shots:shots.length,shot,early,unlockedEarly,dead:c.H.dead,spin};
   }finally{h.oneShot=original;c.setTarget(null);}
  },fixture.ids[0]);
  const s=result.shot;if(result.body!==VIKING_ENGINE_BODY||result.shots!==1||result.early||result.unlockedEarly||result.dead||s.hitCount!==1||s.doneCount!==1||s.damage<=0||Math.abs(s.hitAt/s.duration-VIKING_IMPACT[s.name])>.08||result.spin.spent!==0||result.spin.cooldown!==0||result.spin.action!=='Idle')throw Error('Viking actual combat '+JSON.stringify(result));
  console.log('PASS Viking live monster damage and unsupported whirlwind gate',JSON.stringify(result));
 }finally{await page.evaluate(async()=>{const g=window.__gm,c=g.combat();c.setTarget(null);g.teleport(0,118);if(!c.H.dead)await g.testVikingAppearance(false);});}
 if(await page.evaluate(()=>window.__gm.heroModel().body)!=='nm_review_armored_knight')throw Error('Original hero not restored');
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 console.log('PASS focused real world Viking combat');
}catch(e){console.error('FAIL',String(e));console.log('WORLD DIAGNOSTICS',await page.evaluate(()=>({ready:window.__gm?.isReady(),hero:window.__gm?.P?.cls,host:window.__gm?.combat()?.isHost(),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}
finally{await browser.close();server.close();}
