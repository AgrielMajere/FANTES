// Check the native Samurai in the actual outdoor world and actual monster combat.
import {chromium} from 'playwright-core';
import {stageCombatFixture} from './combat-fixture.mjs';
import {SAMURAI_PREVIEW,SAMURAI_ENGINE_BODY,SAMURAI_IMPACT} from '../src/samurai-preview.mjs';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser,page;
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 page=await browser.newPage({viewport:{width:1100,height:760}});const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
 await page.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('[data-action=hero-candidate][data-model="'+SAMURAI_PREVIEW.body+'"]').click({timeout:60000});
 await page.locator('#hero-name').fill('Samurai combat audit');
 if(!await page.locator('#create-submit').isDisabled()||await page.locator('[data-action=model][data-model="'+SAMURAI_PREVIEW.body+'"]').count())throw Error('Samurai exposed before qualification');
 await page.locator('[data-action=model][data-model="nm_review_armored_knight"]').click({timeout:60000});
 await page.locator('#hero-name').fill('Samurai combat audit');
 await page.locator('#combat-class').selectOption('strongman');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.waitForFunction(()=>{const el=document.querySelector('.gm-load');return !el||(el.getAttribute('aria-hidden')==='true'&&getComputedStyle(el).pointerEvents==='none');},{},{timeout:120000,polling:250});
 await page.evaluate(()=>{const g=window.__gm;g.disconnect();g.pause(true);if(!g.combat().isHost()||g.P.cls!=='warrior')throw Error('Expected isolated warrior world');});
 if(await page.evaluate(()=>window.__gm.testSamuraiAppearance(true))!==SAMURAI_ENGINE_BODY)throw Error('Samurai pilot not loaded');
 try{
  for(const skill of ['basic','heavy','spin']){
   const fixture=await page.evaluate(stageCombatFixture,{count:1,origin:[0,118]});
   const result=await page.evaluate(({id,skill})=>{
    const g=window.__gm,c=g.combat(),h=g.heroModel(),m=c.monsters.find(m=>m.i===id);
    if(!m||m.dead||!m.fig?.obj.visible)throw Error('Samurai live target unavailable');
    let spot;for(let i=0;i<16;i++){const a=i*Math.PI/8,x=m.x+1.45*Math.cos(a),z=m.z+1.45*Math.sin(a);if(!g.town.blocked(x,z,.45)){spot={x,z};break;}}
    if(!spot)throw Error('No melee position');
    g.teleport(spot.x,spot.z);g.sim(2,1/30);h.resetPilotMotion();c.H.queued=null;c.H.atkCd=30;c.setTarget(m);
    const shots=[],original=h.oneShot,dt=1/30;let elapsed=0,early=false,unlockedEarly=false,spent=0,cooldown=0;
    h.oneShot=(name,o={})=>{if(!['Attack1H','Slash','SlashH','Attack2H','Spin'].includes(name))return original(name,o);
     const r={name,start:elapsed,duration:0,hitCount:0,doneCount:0,hitAt:null,damage:0};shots.push(r);
     r.duration=original(name,{...o,onHit:()=>{r.hitCount++;r.hitAt=elapsed-r.start;const hp=m.hp;o.onHit?.();r.damage=hp-m.hp;},onDone:()=>{r.doneCount++;o.onDone?.();}});return r.duration;};
    const hp0=m.hp;
    try{
     if(skill!=='basic'){
      const key=skill==='heavy'?'power':'whirl';c.H.mp=c.D.maxMp;c.H.cd[key]=0;const mana=c.H.mp;c.useSkill(skill==='heavy'?0:2);spent=mana-c.H.mp;cooldown=c.H.cd[key];
     }else{c.H.atkCd=0;for(let i=0;i<45&&!shots.length;i++){elapsed+=dt;g.sim(1,dt);}}
     const shot=shots[0];if(!shot||shot.duration<=0)throw Error('No actual Samurai '+skill+' attack');
     c.H.atkCd=30;c.setTarget(null);
     for(let i=0;i<120;i++){elapsed+=dt;g.sim(1,dt);if(!shot.hitCount&&m.hp<hp0)early=true;
      if(!shot.doneCount&&elapsed-shot.start<shot.duration&&!h.busy())unlockedEarly=true;
      if(shot.doneCount)break;}
     g.sim(10,dt);
     return {body:h.body,shots:shots.length,shot,early,unlockedEarly,dead:c.H.dead,spent,cooldown};
    }finally{h.oneShot=original;c.setTarget(null);}
   },{id:fixture.ids[0],skill});
   const s=result.shot;
   if(result.body!==SAMURAI_ENGINE_BODY||result.shots!==1||result.early||result.unlockedEarly||result.dead||s.hitCount!==1||s.doneCount!==1||s.damage<=0||Math.abs(s.hitAt/s.duration-SAMURAI_IMPACT[s.name])>.08||(skill==='heavy'&&(s.name!=='Attack2H'||result.spent!==8||result.cooldown<=0))||(skill==='spin'&&(s.name!=='Spin'||result.spent!==20||result.cooldown<=0))||(skill==='basic'&&!['Attack1H','Slash','SlashH'].includes(s.name)))throw Error('Samurai actual combat '+JSON.stringify(result));
   console.log('PASS Samurai '+skill+' live monster damage',JSON.stringify(result));
  }
  const cry=await page.evaluate(()=>{
   const g=window.__gm,c=g.combat(),h=g.heroModel();g.teleport(0,118);g.sim(2,1/30);c.setTarget(null);h.resetPilotMotion();c.H.queued=null;c.H.mp=c.D.maxMp;c.H.cd.cry=0;c.H.buffs=c.H.buffs.filter(b=>b.id!=='cry');
   const mp=c.H.mp,dt=1/30,original=h.oneShot;let elapsed=0,duration=0,hitAt=null,hits=0,done=0,earlyBuff=false,unlockedEarly=false;
   h.oneShot=(name,o={})=>{if(name!=='Cheer')return original(name,o);duration=original(name,{...o,onHit:()=>{hits++;hitAt=elapsed;o.onHit?.();},onDone:()=>{done++;o.onDone?.();}});return duration;};
   try{
    c.useSkill(1);const spent=mp-c.H.mp,cooldown=c.H.cd.cry;
    for(let i=0;i<120&&!done;i++){elapsed+=dt;g.sim(1,dt);if(!hits&&c.H.buffs.some(b=>b.id==='cry'))earlyBuff=true;if(!done&&elapsed<duration&&!h.busy())unlockedEarly=true;}
    g.sim(5,dt);const buffs=c.H.buffs.filter(b=>b.id==='cry');
    return {spent,cooldown,duration,hits,done,hitAt,earlyBuff,unlockedEarly,buffs};
   }finally{h.oneShot=original;}
  });
  if(cry.spent!==14||cry.cooldown<=0||cry.hits!==1||cry.done!==1||cry.earlyBuff||cry.unlockedEarly||cry.buffs.length!==1||Math.abs(cry.hitAt/cry.duration-SAMURAI_IMPACT.Cheer)>.08||cry.buffs[0].buff?.atk!==.35)throw Error('Samurai cheer actual buff '+JSON.stringify(cry));
  console.log('PASS Samurai cheer actual buff',JSON.stringify(cry));
 }finally{
  await page.evaluate(async()=>{const g=window.__gm,c=g.combat();c.setTarget(null);g.teleport(0,118);if(!c.H.dead)await g.testSamuraiAppearance(false);});
 }
 if(await page.evaluate(()=>window.__gm.heroModel().body)!=='nm_review_armored_knight')throw Error('Original hero not restored');
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 console.log('PASS focused real world Samurai combat');
}catch(e){console.error('FAIL',String(e));if(page&&!page.isClosed())console.log('WORLD DIAGNOSTICS',await page.evaluate(()=>({ready:window.__gm?.isReady(),hero:window.__gm?.P?.cls,host:window.__gm?.combat()?.isHost(),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}
finally{await browser?.close();server.close();}
