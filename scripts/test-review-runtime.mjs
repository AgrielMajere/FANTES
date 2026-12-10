import {chromium} from 'playwright-core';
import {TOYS} from '../src/review-toys.mjs';
import {REVIEW_STATUES} from '../src/review-statues.mjs';
import {REVIEW_NPCS} from '../src/review-npcs.mjs';
import {tradeDay,tradeRep} from '../src/nfoodia.mjs';
import {APPROVED_WORLD_NPCS,APPROVED_SETTLEMENT_NPCS} from '../src/approved-world-npcs.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {REVIEW_EQUIPMENT} from '../src/review-equipment.mjs';
import {REVIEW_RELICS} from '../src/review-relics.mjs';
import {REVIEW_HEROES} from '../src/review-heroes.mjs';
import {REVIEW_SUMMONS} from '../src/review-summons.mjs';
import {REVIEW_INTERIOR_DECOR} from '../src/review-interior-decor.mjs';
import {REVIEW_EVENTS} from '../src/review-events.mjs';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='review-runtime',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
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
 for(const h of REVIEW_HEROES)if(await page.locator('[data-action=model][data-model="'+h.id+'"]').count()!==1)throw Error('New hero missing from creation catalog '+h.id);
 await page.locator('[data-action=model][data-model="nm_review_armored_knight"]').click({timeout:60000});
 await page.locator('#hero-name').fill('Combat test');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.locator('.gm-load').waitFor({state:'detached',timeout:60000});
 const locomotion=await page.evaluate(()=>{const g=window.__gm;const bars=document.querySelectorAll('.gm-stamina[role=progressbar]');const entrances=g.town.pickables.filter(p=>p.userData.entranceProxy);return {stamina:g.stamina(),bars:bars.length,entrances:entrances.length,valid:entrances.every(p=>p.geometry.parameters.width<=2.1&&p.geometry.parameters.height<=2.8)};});if(locomotion.stamina.value!==100||locomotion.bars!==1||!locomotion.entrances||!locomotion.valid)throw Error('Locomotion HUD / building entrance proxies '+JSON.stringify(locomotion));console.log('PASS locomotion HUD and precise entrance proxies',JSON.stringify(locomotion));
 const hero=await page.evaluate(()=>{const g=window.__gm,h=g.heroModel();g.pause(true);const clips=['Idle','Walk','Run','Attack1H','Slash','Hit','Death'];const available=clips.map(name=>[name,!!h.reviewPlay('game:'+name)]);h.reviewPlay('game:Idle');let meshes=0;h.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:h.body,meshes,available};});if(hero.body!=='nm_review_armored_knight'||!hero.meshes||hero.available.some(x=>!x[1]))throw Error('Playable warrior runtime '+JSON.stringify(hero));console.log('PASS selected playable armored knight',JSON.stringify(hero));
 const roles=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters;const vets=ms.filter(m=>m.type==='veteran_bandit').map(m=>({body:m.def.fig.body,aggro:m.def.aggro,x:m.sx,z:m.sz}));const mutants=ms.filter(m=>m.type==='ghoul').map(m=>({body:m.def.fig.body,name:m.def.n}));const humans=['merchant','receptionist'].map(id=>{const n=g.npcs.find(n=>n.def.id===id);return {id,body:n?.def.body,loaded:n?.inst?.body,service:n?.def.service};});return {vets,mutants,humans,peacefulVet:g.npcs.some(n=>n.def.body==='nm_mx_ch05')};});if(roles.vets.length!==2||roles.vets.some(m=>m.body!=='nm_mx_ch05'||m.aggro<=0||Math.hypot(m.x-205,m.z+50)>58)||roles.peacefulVet||!roles.mutants.length||roles.mutants.some(m=>m.body!=='nm_mx_ch30'||m.name!=='Мутант')||roles.humans[0].loaded!=='man'||roles.humans[0].service!=='shop'||roles.humans[1].loaded!=='woman'||roles.humans[1].service!=='guild')throw Error('Reviewed human roles '+JSON.stringify(roles));console.log('PASS reviewed human roles and mutant',JSON.stringify(roles));

 await page.evaluate(()=>window.__gm.pause(true));
 await page.keyboard.press('m');
 await page.locator('.nv-map.on').waitFor({state:'visible'});
 for(const id of ['r_boxer','r_cyborg_pyke','r_cyborg_beni','r_dragonkin','r_chimney_sweep','r_envoy','r_nurse','r_dwarf_worker','r_lapland_elf_girl','r_lapland_elf','r_mrs_claus','r_santa_claus','beast3','dwarfking','merchant','receptionist','r_north_king','r_desert_queen']){await page.locator('[data-n=npc]').selectOption(id);const name=await page.evaluate(id=>window.__gm.npcs.find(n=>n.def.id===id).def.name,id);if(!(await page.locator('.nv-pop.on').innerText()).includes(name))throw Error('NPC map search '+id);}
 await page.locator('[data-n=npc]').selectOption('landmark:nfoodia');if(!(await page.locator('.nv-pop.on').innerText()).includes('Торгова гільдія NFoodia'))throw Error('NFoodia map landmark');
 await page.locator('[data-n=npc]').selectOption('landmark:lapland');if(!(await page.locator('.nv-pop.on').innerText()).includes('Делегація Лапландії'))throw Error('Lapland map landmark');
 await page.locator('[data-n=npc]').selectOption('');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});await page.locator('.nv-map').waitFor({state:'hidden'});await page.evaluate(()=>window.__gm.pause(false));
 const boxer=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_boxer'),gate=g.town.interactives.find(b=>b.id==='arena');return {name:gate?.name,distance:Math.hypot(n.a.x-gate.door.x,n.a.z-gate.door.z),x:n.a.x,z:n.a.z,blocked:g.town.blocked(n.a.x,n.a.z,.3)};});
 if(boxer.name!=='Брама Випробувань'||boxer.distance>8||boxer.blocked)throw Error('Boxer must stand at the actual southern gate, not an arena: '+JSON.stringify(boxer));
 console.log('PASS boxer actual southern gate location',JSON.stringify(boxer));
 console.log('PASS reviewed NPCs and Lapland delegation discoverable on world map');
 await page.waitForFunction(()=>window.__gm.life.statueStatus().filter(s=>s.body==='nm_bishop'&&s.status==='ready').length===2,{},{timeout:180000});const bishops=await page.evaluate(()=>{const g=window.__gm;return g.life.statueStatus().filter(s=>s.body==='nm_bishop').map(s=>{const b=g.town.interactives.find(x=>x.id===s.building),o=g.scene.getObjectByName(s.objectName);return {building:s.building,name:s.name,meshes:s.meshes,visible:!!o?.visible,distance:Math.hypot(s.x-b.door.x,s.z-b.door.z),doorFree:!g.town.blocked(b.door.x,b.door.z,.3)};});});if(bishops.length!==2||bishops.some(s=>s.name!=='Бог Люмінас'||!s.meshes||!s.visible||!s.doorFree||s.distance>12))throw Error('Luminas church statues '+JSON.stringify(bishops));console.log('PASS both Luminas church statues',JSON.stringify(bishops));
 for(const st of REVIEW_STATUES){
  await page.waitForFunction(id=>window.__gm.life.statueStatus().some(s=>s.body===id&&s.status!=='loading'),st.id,{timeout:180000});
  const result=await page.evaluate(id=>{const g=window.__gm,s=g.life.statueStatus().find(s=>s.body===id);if(s.status!=='ready')return s;const o=g.scene.getObjectByName(s.objectName);if(!o)return {...s,status:'not-in-scene'};const box=new g.T3.Box3().setFromObject(o,true),size=box.getSize(new g.T3.Vector3()),center=box.getCenter(new g.T3.Vector3());return {...s,size:[size.x,size.y,size.z],center:[center.x,center.z],blocked:g.town.blocked(s.x,s.z,.3),visible:o.visible};},st.id);
  if(result.status!=='ready'||!result.visible||result.blocked!==!!st.solid||result.meshes<1||!result.size.every(Number.isFinite)||Math.max(...result.size)<.5||Math.hypot(result.center[0]-result.x,result.center[1]-result.z)>.4)throw Error('Statue runtime '+JSON.stringify(result));
  if(st.prop){const placement=await page.evaluate(s=>{const g=window.__gm,b=g.town.interactives.find(q=>q.id===s.building),r=g.life.statueStatus().find(x=>x.body===s.id);return {anchor:b?.name,distance:Math.hypot(r.x-b.door.x,r.z-b.door.z),doorFree:!g.town.blocked(b.door.x,b.door.z,.42),solid:r.solid};},st);if(!placement.anchor||placement.distance>15||!placement.doorFree||placement.solid!==!!st.solid)throw Error('Decor placement '+JSON.stringify(placement));console.log('PASS decor actual anchor and collision',st.id,JSON.stringify(placement));}
  console.log('PASS statue in scene',JSON.stringify(result));
 }
 for(const n of REVIEW_NPCS){
  if(n.event==='rift')await page.evaluate(()=>window.__gm.life.force({event:'rift'}));
  console.log('CHECK exact NPC model',n.npcId);
  await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(!n)throw Error('Missing NPC '+id);g.pause(true);g.teleport(n.a.x+3,n.a.z+3);g.sim(2,1/30);},n.npcId);
  {const deadline=Date.now()+180000;let loaded=false;while(Date.now()<deadline){loaded=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(n?.inst||n?.reviewLoadError)return true;if(!n.reviewLoadAttempted)g.sim(1,1/30);return !!(n?.inst||n?.reviewLoadError);},n.npcId);if(loaded)break;await new Promise(r=>setTimeout(r,250));}if(!loaded)loaded=await page.evaluate(id=>{const n=window.__gm.npcs.find(n=>n.def.id===id);return !!(n?.inst||n?.reviewLoadError);},n.npcId);if(!loaded)throw Error('NPC loading timeout '+n.npcId);}
  const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id),inst=n.inst;let meshes=0;inst?.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:inst?.body,clips:inst?.reviewAnimations().map(c=>c.name)||[],meshes,error:n.reviewLoadError};},n.npcId);
  if(result.body!==n.id||result.error||!result.meshes||(n.nativeClips?!Object.values(n.nativeClips).every(clip=>result.clips.includes(clip)):!result.clips.some(c=>c.toLowerCase()==='walk')||!result.clips.some(c=>c.toLowerCase()==='run')))throw Error('NPC runtime '+n.npcId+': '+JSON.stringify(result));
  console.log('PASS exact NPC model',n.npcId,JSON.stringify(result));
 }
 await page.evaluate(()=>window.__gm.pause(true));
 for(const id of ['r_cragle','r_prowler_dragon']){const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,visible:n.obj.visible,stationary:!!n.def.stayPut,free:!g.town.blocked(n.a.x,n.a.z,.35),idle:!!n.inst?.reviewPlay('game:Idle'),walk:id==='r_prowler_dragon'?!!n.inst?.reviewPlay('game:Walk'):true,talk:g.life.talk(n)};},id);if(!result.body||!result.visible||!result.free||!result.idle||!result.walk||!result.talk||(id==='r_cragle'&&!result.stationary))throw Error('Ambient animal '+id+' '+JSON.stringify(result));await page.getByRole('button',{name:'Відійти.',exact:true}).click({timeout:60000});console.log('PASS ambient animal',id,JSON.stringify(result));}
 for(const id of ['r_north_king','r_desert_queen']){const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id),b=g.town.interactives.find(b=>b.id==='pantheon');g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,name:n.def.name,visible:n.obj.visible,free:!g.town.blocked(n.a.x,n.a.z,.35),distance:Math.hypot(n.a.x-b.door.x,n.a.z-b.door.z),talk:g.life.talk(n)};},id);if(!result.body||!result.visible||!result.free||result.distance>12||!result.talk)throw Error('Royal guest '+id+' '+JSON.stringify(result));await page.getByRole('button',{name:'Розкажи про свої землі.',exact:true}).click({timeout:60000});await page.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});console.log('PASS royal diplomatic guest',id,JSON.stringify(result));}
 const delegation=await page.evaluate(()=>{const g=window.__gm,ids=['r_lapland_elf_girl','r_lapland_elf','r_mrs_claus','r_santa_claus'];return ids.map(id=>{const n=g.npcs.find(n=>n.def.id===id);return {id,loaded:!!n?.inst,body:n?.inst?.body,x:n?.a.x,z:n?.a.z,free:n&&!g.town.blocked(n.a.x,n.a.z,.3)};});});if(delegation.some(n=>!n.loaded||!n.free||Math.hypot(n.x-62,n.z+472)>55))throw Error('Lapland delegation '+JSON.stringify(delegation));console.log('PASS Lapland delegation in northern settlement',JSON.stringify(delegation));
 for(const id of ['r_lapland_elf_girl','r_lapland_elf','r_mrs_claus','r_santa_claus']){const actual=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+3,n.a.z+3);g.sim(2,1/30);return {visible:n.obj.visible&&n.inst.obj.visible,attached:n.inst.obj.parent===n.obj,talk:g.life.talk(n)};},id);if(!actual.visible||!actual.attached||!actual.talk)throw Error('Lapland NPC visible/dialogue '+id+' '+JSON.stringify(actual));await page.locator('.gm-sheet.on').getByRole('button',{name:'Розкажи про Лапландію.',exact:true}).click({timeout:60000});await page.locator('.gm-sheet.on').getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});console.log('PASS Lapland NPC visible and dialogue',id);}
 await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_santa_claus');g.teleport(n.a.x+2,n.a.z+2);g.life.talk(n);});
 await page.getByRole('button',{name:'Покажи робочу сорочку.',exact:true}).click({timeout:60000});
 await page.waitForFunction(()=>window.__gm.npcs.find(n=>n.def.id==='r_santa_claus').inst?.body==='nm_review_santa_workshop',{},{timeout:180000});
 const shirt=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_santa_claus');return {count:g.npcs.filter(n=>n.def.id==='r_santa_claus').length,attached:n.inst.obj.parent===n.obj,meshes:n.inst.obj.children.length};});if(shirt.count!==1||!shirt.attached||!shirt.meshes)throw Error('Santa shirt identity '+JSON.stringify(shirt));
 await page.getByRole('button',{name:'Одягни святковий костюм.',exact:true}).click({timeout:60000});
 await page.waitForFunction(()=>window.__gm.npcs.find(n=>n.def.id==='r_santa_claus').inst?.body==='nm_review_santa_claus',{},{timeout:180000});
 await page.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});console.log('PASS Santa outfit switch without duplicate NPC');
 await page.evaluate(()=>window.__gm.pause(false));
 const rift=await page.evaluate(()=>{const g=window.__gm,ns=g.npcs.filter(n=>n.def.event==='rift');return {active:ns.every(n=>n.eventActive&&n.inst),count:ns.length,portal:g.scene.getObjectByName('event:rift')?.visible,free:ns.every(n=>!g.town.blocked(n.a.x,n.a.z,.3)),locations:ns.map(n=>[n.a.x,n.a.z]),withinShrine:ns.every(n=>Math.hypot(n.a.x-125,n.a.z+215)<24),portalFree:!g.town.blocked(g.scene.getObjectByName('event:rift').position.x,g.scene.getObjectByName('event:rift').position.z,.6)};});if(!rift.active||rift.count!==2||!rift.portal||!rift.free||!rift.withinShrine||!rift.portalFree)throw Error('Rift event '+JSON.stringify(rift));console.log('PASS temporary rift visitors and portal',JSON.stringify(rift));
 await page.evaluate(()=>window.__gm.pause(true));await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('r_rift_astronaut');if(!(await page.locator('.nv-pop.on').innerText()).includes('Космонавт Оріон'))throw Error('Rift visitor not discoverable');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 for(const id of ['r_rift_astronaut','r_rift_marine']){const open=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);return g.life.talk(n);},id);if(!open)throw Error('Rift dialogue '+id);await page.locator('.gm-sheet.on').getByRole('button',{name:'Бувай.',exact:true}).click();}
 const ended=await page.evaluate(()=>{const g=window.__gm;g.life.force({event:null});return g.npcs.filter(n=>n.def.event==='rift').every(n=>!n.eventActive&&!n.obj.visible&&!g.life.talk(n))&&!g.scene.getObjectByName('event:rift').visible;});if(!ended)throw Error('Rift visitors must disappear and refuse interaction');await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});if(!await page.locator('[data-n=npc] option[value=r_rift_astronaut]').isDisabled())throw Error('Closed rift visitor still selectable');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});await page.evaluate(()=>{window.__gm.life.force({event:undefined});window.__gm.pause(false);});console.log('PASS rift event closure and map gating');
 const academy=await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(x=>x.id==='academy'),n=g.npcs.find(x=>x.def.id==='r_archmage');return {building:!!b,teacher:n?.inst?.body,doorFree:b&&!g.town.blocked(b.door.x,b.door.z,.25)};});
 if(!academy.building||academy.teacher!=='nm_review_wizard'||!academy.doorFree)throw Error('Academy placement '+JSON.stringify(academy));
 console.log('PASS academy building and headmaster');
 await page.evaluate(()=>window.__gm.pause(true));
 for(const id of ["r_mechanic","r_explorer","r_medieval_traveler","r_inventor","r_professor","r_rescuer","r_archmage","r_child","r_chimney_sweep","r_envoy","r_nurse","r_dwarf_worker","r_boxer","r_cyborg_pyke","r_cyborg_beni","r_dragonkin"]){
  const opened=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(!n)throw Error('NPC missing '+id);g.teleport(n.a.x+2,n.a.z+2);return g.life.talk(n);},id);
  if(!opened)throw Error('Dialogue unavailable '+id);
  await page.locator('.gm-sheet.on').getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});
  console.log('PASS reviewed NPC dialogue',id);
 }
 for(const id of ["r_townsman","r_citizen","r_youth","r_young_girl","r_jason_huyang"]){
  const opened=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(!n)throw Error('NPC missing '+id);g.teleport(n.a.x+2,n.a.z+2);return g.life.talk(n);},id);
  if(!opened)throw Error('Dialogue unavailable '+id);
  await page.locator('.gm-sheet.on').getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});
  console.log('PASS reviewed NPC dialogue',id);
 }
 await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_jason_huyang');g.P.gold=10000;g.life.talk(n);});
 await page.getByRole('button',{name:'Покажи товари NFoodia.',exact:true}).click();
 const beforeN=await page.evaluate(()=>window.__gm.P.inv.filter(i=>i.id==='roach').reduce((s,i)=>s+(i.q||1),0));
 await page.locator('.gm-sheet.on button[data-item-id="roach"]').click();
 const afterN=await page.evaluate(()=>window.__gm.P.inv.filter(i=>i.id==='roach').reduce((s,i)=>s+(i.q||1),0));
 if(afterN!==beforeN+3)throw Error('NFoodia sale failed');
 await page.getByRole('button',{name:'Закрити',exact:true}).click();
 console.log('PASS NFoodia purchase');
 const hall=await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(x=>x.id==='nfoodia_hall'),n=g.npcs.find(n=>n.def.id==='r_jason_huyang');return {name:n.def.name,body:n.inst?.body,building:b?.name,distance:b&&Math.hypot(n.a.x-b.door.x,n.a.z-b.door.z),doorFree:b&&!g.town.blocked(b.door.x,b.door.z,.35),npcFree:!g.town.blocked(n.a.x,n.a.z,.35),interactive:b&&g.life.building(b)};});if(hall.name!=='Аурелія Вельмонт'||hall.body!=='nm_review_female_pilot'||hall.building!=='Торгова гільдія NFoodia'||hall.distance>6||!hall.doorFree||!hall.npcFree||!hall.interactive)throw Error('NFoodia headquarters '+JSON.stringify(hall));await page.getByRole('button',{name:'Закрити',exact:true}).click();console.log('PASS NFoodia headquarters and owner',JSON.stringify(hall));
 const day=tradeDay(new Date().toISOString().slice(0,10));
 const guildBefore=await page.evaluate(({order})=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_jason_huyang'),L=g.life.state().L;g.P.inv.push({k:'mat',id:order.item,q:order.q});return {rep:L.rep.nfoodia,gold:g.P.gold,deliveries:L.nfoodia.deliveries,charisma:n.def.charisma,luck:n.def.luck,talk:g.life.talk(n)};},day);
 if(!guildBefore.talk||guildBefore.charisma!==95||guildBefore.luck!==98||guildBefore.rep<=0)throw Error('NFoodia guild stats '+JSON.stringify(guildBefore));
 await page.getByRole('button',{name:'Торгові справи гільдії NFoodia.',exact:true}).click();
 await page.getByRole('button',{name:'Здати замовлення',exact:true}).click();
 const claimed=await page.evaluate(()=>{const g=window.__gm,L=g.life.state().L;return {rep:L.rep.nfoodia,gold:g.P.gold,deliveries:L.nfoodia.deliveries,claimed:L.nfoodia.claimed};});
 if(claimed.claimed!==day.date||claimed.rep!==guildBefore.rep+tradeRep(day.order.rep)||claimed.gold!==guildBefore.gold+day.order.gold||claimed.deliveries!==guildBefore.deliveries+1)throw Error('NFoodia delivery '+JSON.stringify(claimed));
 await page.getByRole('button',{name:'Здати замовлення',exact:true}).click();
 const repeated=await page.evaluate(()=>{const g=window.__gm,L=g.life.state().L;return {rep:L.rep.nfoodia,gold:g.P.gold,deliveries:L.nfoodia.deliveries,claimed:L.nfoodia.claimed};});
 if(JSON.stringify(repeated)!==JSON.stringify(claimed))throw Error('NFoodia duplicate reward');
 await page.getByRole('button',{name:'Закрити',exact:true}).click();console.log('PASS NFoodia guild reputation, delivery and duplicate protection',JSON.stringify(claimed));
 await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='smith');g.teleport(n.a.x+2,n.a.z+2);g.P.gold=10000;if(!g.life.talk(n))throw Error('Smith unavailable');});
 await page.getByRole('button',{name:'Покажи спорядження.',exact:true}).click();
 for(const item of REVIEW_EQUIPMENT)await page.locator('.gm-sheet.on button[data-item-id="'+item.id+'"]').click();
 await page.getByRole('button',{name:'Закрити',exact:true}).click();
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.ui.inventory();});
 for(const item of REVIEW_EQUIPMENT){
   const actual=await page.evaluate(id=>window.__gm.P.inv.find(it=>it.reviewAsset===id),item.id);
   if(!actual||actual.k!==(item.kind==='sword'?'weapon':item.kind))throw Error('Equipment purchase failed '+item.id);
   await page.locator('.gm-sheet.on .rp-tile[data-item-id="'+item.id+'"]').click({timeout:45000});
   await page.locator('[data-toy-preview]').click();
   await page.waitForFunction(()=>{const h=document.querySelector('[data-toy-host]');return h?.dataset.modelReady==='true'||!!h?.dataset.modelError;},{},{timeout:90000});
   if(await page.locator('[data-toy-host]').getAttribute('data-model-ready')!=='true')throw Error('Equipment preview failed '+item.id);
   console.log('PASS reviewed equipment purchased and previewed',item.id);
 }
 await page.getByRole('button',{name:'Закрити',exact:true}).click();
 const potionMerchant=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_potion_merchant');if(!n)throw Error('Potion merchant absent');g.teleport(n.a.x+2,n.a.z+2);g.P.gold=10000;return g.life.talk(n);});
 if(!potionMerchant)throw Error('Potion merchant dialogue unavailable');
 await page.getByRole('button',{name:'Покажи зілля.',exact:true}).click();
 const potionBefore=await page.evaluate(()=>window.__gm.P.inv.filter(i=>i.id==='hp1').reduce((s,i)=>s+(i.q||1),0));
 await page.locator('.gm-sheet.on button[data-item-id="hp1"]').click();
 const potionAfter=await page.evaluate(()=>window.__gm.P.inv.filter(i=>i.id==='hp1').reduce((s,i)=>s+(i.q||1),0));
 if(potionAfter!==potionBefore+1)throw Error('Potion sale failed');
 await page.getByRole('button',{name:'Закрити',exact:true}).click();
 console.log('PASS potion merchant purchase');
 await page.evaluate(()=>window.__gm.pause(false));
 for(const n of [...APPROVED_WORLD_NPCS,...APPROVED_SETTLEMENT_NPCS]){
  await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(!n)throw Error('Missing approved NPC '+id);g.teleport(n.a.x+3,n.a.z+3);},n.id);
  await page.waitForFunction(id=>{const n=window.__gm.npcs.find(n=>n.def.id===id);return !!(n?.inst||n?.reviewLoadError);},n.id,{timeout:150000});
  const actual=await page.evaluate(id=>{const n=window.__gm.npcs.find(n=>n.def.id===id);return {body:n.inst?.body,error:n.reviewLoadError,name:n.def.name};},n.id);
  if(actual.body!==n.body||actual.error||(n.zone&&actual.name!==n.name))throw Error('Approved NPC '+n.id+': '+JSON.stringify(actual));
  console.log('PASS approved NPC at low quality',n.id,actual.body);
 }
 const witch=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.def?.fig?.body==='nm_mx_nightshade');if(ms.length!==1||ms[0].type!=='witch')throw Error('Nightshade duplicate or missing');const m=ms[0];g.teleport(m.sx+6,m.sz+6);return m.i;});
 await page.waitForFunction(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.fig?.body==='nm_mx_nightshade',witch,{timeout:120000});
 console.log('PASS unique replacement swamp boss Nightshade');
 for(const x of REVIEW_CREATURES){
  const ids=await page.evaluate(x=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type===x.type);if(!ms.length||ms.some(m=>m.def.fig.body!==x.id))throw Error('Missing exact creature '+x.type);const m=ms[0];g.teleport(m.sx+8,m.sz+8);return ms.map(m=>m.i);},x);
  await page.waitForFunction(i=>!!window.__gm.combat().monsters.find(m=>m.i===i)?.fig,ids[0],{timeout:150000});
  const actual=await page.evaluate(i=>{const g=window.__gm,m=g.combat().monsters.find(m=>m.i===i),f=m.fig;let meshes=0;f.obj.traverse(o=>{if(o.isMesh)meshes++;});const names=f.reviewAnimations().map(c=>c.name);const walk=!!f.play('Walk'),run=!!f.play('Run'),attack=!!f.reviewPlay('game:'+m.def.atk_anim[0]);f.play('Idle');return {body:f.body,meshes,names,walk,run,attack};},ids[0]);
  if(actual.body!==x.id||!actual.meshes||!actual.walk||!actual.run||!actual.attack)throw Error('Creature runtime '+x.type+': '+JSON.stringify(actual));
  if(x.type==='review_skeleton_warrior'||x.type==='review_forest_troll'){const spawns=await page.evaluate(type=>window.__gm.combat().monsters.filter(m=>m.type===type).map(m=>({x:m.sx,z:m.sz})),x.type);const [cx,cz,rad,count]=x.zone==='ruins'?[0,262,34,3]:[205,-50,58,2];if(spawns.length!==count||spawns.some(p=>Math.hypot(p.x-cx,p.z-cz)>rad))throw Error('Incorrect creature world placement '+x.type+JSON.stringify(spawns));console.log('PASS reviewed creature actual world locations',x.type,JSON.stringify(spawns));}
  console.log('PASS reviewed creature actual rig and combat clip',x.type,JSON.stringify(actual));
 }
 const replaced=[{"type":"minotaur_w","body":"nm_review_minotaur_warrior"},{"type":"vodyanyk","body":"nm_lizardman"},{"type":"dark_knight","body":"nm_dark_orc"},{"type":"cultist","body":"nm_orc_shaman"},{"type":"raven","body":"nm_mx_akai"}];
 for(const x of replaced){
   const idx=await page.evaluate(x=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type===x.type&&!m.dead);if(!ms.length||ms.some(m=>m.def.fig.body!==x.body))throw Error('Replacement missing '+x.type);const m=ms[0];g.teleport(m.sx+3,m.sz+3);return m.i;},x);
   await page.waitForFunction(i=>!!window.__gm.combat().monsters.find(m=>m.i===i)?.fig,idx,{timeout:150000});
   const result=await page.evaluate(i=>{const m=window.__gm.combat().monsters.find(m=>m.i===i),f=m.fig;let meshes=0;f.obj.traverse(o=>{if(o.isMesh)meshes++;});const names=f.reviewAnimations().map(c=>c.name);const attack=!!f.reviewPlay('game:'+m.def.atk_anim[0]);if(m.type==='minotaur_w'){for(const clip of ['Idle','Walk','Run','Attack2H','Slice2H','Hit','Death'])if(!f.reviewPlay('game:'+clip))throw Error('Missing minotaur clip '+clip);const bones=new Set();f.obj.traverse(o=>{if(o.isBone)bones.add(o.name)});for(const key of ['LeftHand','RightHand','Hips','LeftFoot','RightFoot'])if(!bones.has('mixamorig'+key))throw Error('Missing minotaur bone '+key);f.reviewPlay('game:Idle');}return {body:f.body,meshes,attack,names};},idx);
   if(result.body!==x.body||!result.meshes||!result.attack)throw Error('Replacement failed '+x.type+' '+JSON.stringify(result));
   console.log('PASS replacement monster actual model',x.type,JSON.stringify(result));
 }
 const mermaids=await page.evaluate(()=>{const g=window.__gm;return g.combat().monsters.filter(m=>m.type==='rusalka').map(m=>({i:m.i,x:m.sx,z:m.sz,body:m.def.fig.body,aquatic:m.def.aquatic}));});
 if(mermaids.length!==6||mermaids.some(m=>!m.aquatic||m.body!=='nm_mermaid'))throw Error('Mermaid roster '+JSON.stringify(mermaids));
 await page.evaluate(m=>window.__gm.teleport(m.x,m.z),mermaids[0]);
 await page.waitForFunction(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.fig?.body==='nm_mermaid',mermaids[0].i,{timeout:120000});
 console.log('PASS aquatic mermaid model',JSON.stringify(mermaids));
 await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='beastshop');if(!n)throw Error('Toy merchant absent');g.teleport(n.a.x+2,n.a.z+2);g.pause(true);g.P.inv=[];g.P.gold=10000;if(!g.life.talk(n))throw Error('Merchant dialogue unavailable');});
 await page.getByRole('button',{name:'Покажи.',exact:true}).click();
 for(const t of [...TOYS,...REVIEW_RELICS]){const btn=page.locator('.gm-sheet.on button[data-item-id="'+t.id+'"]');await btn.scrollIntoViewIfNeeded({timeout:60000});await btn.click({timeout:60000});await page.waitForFunction(id=>window.__gm.P.inv.some(i=>i.id===id),t.id,{timeout:15000});}
 const purchased=await page.evaluate(()=>window.__gm.P.inv.map(i=>i.id));if(![...TOYS,...REVIEW_RELICS].every(t=>purchased.includes(t.id)))throw Error('Toy purchase missing '+JSON.stringify(purchased));
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.ui.inventory();});
 for(const t of [...TOYS,...REVIEW_RELICS]){await page.locator('.gm-sheet.on .rp-tile[data-item-id="'+t.id+'"]').click({timeout:45000});await page.locator('[data-toy-preview]').click();await page.waitForFunction(()=>{const h=document.querySelector('[data-toy-host]');return h?.dataset.modelReady==='true'||!!h?.dataset.modelError;},{},{timeout:90000});const result=await page.evaluate(()=>{const h=document.querySelector('[data-toy-host]');return {ready:h.dataset.modelReady,error:h.dataset.modelError,clips:Number(h.dataset.clipCount),canvas:!!h.querySelector('canvas')};});if(result.ready!=='true'||result.error||!result.canvas||(t.id==='toy_griffin'&&result.clips<1))throw Error('Toy preview '+t.id+': '+JSON.stringify(result));console.log('PASS purchase and real 3D preview',t.id);}
 await page.getByRole('button',{name:'Закрити',exact:true}).click();await page.evaluate(()=>window.__gm.pause(false));
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='dreyar_home');if(!b)throw Error('Dreyar residence absent');if(g.town.blocked(b.door.x,b.door.z,.35))throw Error('Residence entrance blocked');g.teleport(b.door.x,b.door.z);g.pause(true);});await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:dreyar_home');if(!(await page.locator('.nv-pop.on').innerText()).includes('Оселя лицаря Дреяра'))throw Error('Residence map search failed');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='dreyar_home');if(!g.life.building(b))throw Error('Residence entrance unavailable');});await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.decor?.[0]?.status==='ready',{},{timeout:120000,polling:300});const trophy=await page.evaluate(()=>window.__gm.life.interiorDetails());if(trophy.id!=='dreyar_home'||!trophy.standBlocked||trophy.decor[0].body!=='nm_review_dragon_trophy'||!trophy.decor[0].meshes||!trophy.decor[0].onStand)throw Error('Trophy interior '+JSON.stringify(trophy));console.log('PASS real dragon trophy in accessible knight residence',JSON.stringify(trophy));await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:15000});
 const summonCheck=await page.evaluate(async()=>{const g=window.__gm,c=g.combat();g.pause(true);const old=g.P.cls;g.P.cls='mage';c.recalc();c.fullHeal();g.ui.buildActions();await g.spawnHero();g.teleport(0,118);g.sim(2,1/30);const mp=c.H.mp;g.kd({code:'Digit4',preventDefault(){}});g.ku({code:'Digit4'});for(let k=0;k<160;k++)g.sim(1,1/30);return {old,mpSpent:mp-c.H.mp,cd:c.H.cd.puppet};});if(!(summonCheck.mpSpent>0&&summonCheck.cd>0))throw Error('Puppet skill did not consume mana/cooldown '+JSON.stringify(summonCheck));
 await page.waitForFunction(()=>window.__gm.combat().summonedAllies().some(a=>a.body==='nm_review_puppet'),{},{timeout:120000});
 const puppet=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),a=c.summonedAllies().find(a=>a.kind==='puppet');let meshes=0;a.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:a.body,meshes,remaining:a.t,attached:a.obj.parent===g.scene,count:c.summonedAllies().length};});if(puppet.body!=='nm_review_puppet'||!puppet.meshes||!puppet.attached||puppet.count!==1||puppet.remaining<=0||puppet.remaining>25)throw Error('Puppet summon '+JSON.stringify(puppet));console.log('PASS puppet skill creates actual allied model',JSON.stringify(puppet));
 const active=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),p=c.summonedAllies()[0],m=c.monsters.find(m=>m.fig&&!m.dead&&!m.passive&&!m.def.passive&&Math.hypot(m.x-p.x,m.z-p.z)<15);if(!m)return {target:false};c.setTarget(m);const hp=m.hp;for(let k=0;k<240;k++){g.sim(1,1/30);if(c.summonedAllies()[0]?.hits>0)break;}return {target:true,hits:c.summonedAllies()[0]?.hits||0,hpBefore:hp,hpAfter:m.hp};});if(!active.target||!active.hits||active.hpAfter>=active.hpBefore)throw Error('Puppet combat '+JSON.stringify(active));console.log('PASS puppet deals real monster damage',JSON.stringify(active));
 const gone=await page.evaluate(async old=>{const g=window.__gm,c=g.combat();for(let k=0;k<300;k++){if(!c.summonedAllies().length)break;c.update(.1,k*.1);}const gone=c.summonedAllies().length===0&&!g.scene.getObjectByName('summon:puppet');g.P.cls=old;c.recalc();c.fullHeal();g.ui.buildActions();await g.spawnHero();g.pause(false);return gone;},summonCheck.old);if(!gone)throw Error('Expired puppet remains');console.log('PASS puppet expiry removes world model');
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.life.force({event:null});const d=g.life.demonStatus();if(d.monsters.length!==5||d.monsters.some(m=>!m.dead||!m.dormant)||d.glowing)throw Error('Dormant invasion '+JSON.stringify(d));g.teleport(d.marker[0]+3,d.marker[1]+3);g.life.force({event:'demon'});g.sim(18,1/30);});
 await page.waitForFunction(()=>window.__gm.life.demonStatus().status==='ready'&&window.__gm.combat().monsters.filter(m=>m.eventId==='demon').every(m=>m.fig),{},{timeout:180000,polling:300});
 const invasion=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),d=g.life.demonStatus();return {...d,actualMask:!!g.scene.getObjectByName('hannya:original-model'),maskBlocked:g.town.blocked(d.marker[0],d.marker[1],.3),figs:c.monsters.filter(m=>m.eventId==='demon').map(m=>({body:m.fig.body,visible:m.fig.obj.visible}))};});if(!invasion.active||!invasion.glowing||!invasion.actualMask||!invasion.maskBlocked||!invasion.meshes||invasion.monsters.some(m=>m.dead||m.dormant||m.hp<=0||Math.hypot(m.x,m.z-262)>34)||invasion.figs.some(m=>m.body!=='nm_mx_demon'||!m.visible))throw Error('Active demon invasion '+JSON.stringify(invasion));console.log('PASS demon invasion actual mask and five combatants',JSON.stringify(invasion));
 await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:hannya');if(!(await page.locator('.nv-pop.on').innerText()).includes('Маска Хання'))throw Error('Hannya map search');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 const stopped=await page.evaluate(()=>{const g=window.__gm,c=g.combat();g.life.force({event:null});g.sim(2,1/30);const d=g.life.demonStatus();const invisible=c.monsters.filter(m=>m.eventId==='demon').every(m=>!m.fig.obj.visible);g.life.force({event:undefined});g.pause(false);return !d.active&&!d.glowing&&d.monsters.every(m=>m.dead&&m.dormant)&&invisible;});if(!stopped)throw Error('Demon event not removed');console.log('PASS demon event closure, mask warning off and map discoverability');
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='minotaur_labyrinth');if(!b||g.town.blocked(b.door.x,b.door.z,.4))throw Error('Labyrinth entrance blocked');g.pause(true);g.teleport(b.door.x,b.door.z);g.sim(1,1/30);});
 await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:minotaur_labyrinth');if(!(await page.locator('.nv-pop.on').innerText()).includes('Лабіринт мінотавра'))throw Error('Labyrinth map search');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='minotaur_labyrinth');if(!g.life.building(b))throw Error('Labyrinth not enterable');});await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='minotaur_labyrinth',{},{timeout:20000});const labyrinth=await page.evaluate(()=>window.__gm.life.interiorDetails());if(!labyrinth.maze.blocked||labyrinth.maze.width!==200||labyrinth.maze.depth!==200||labyrinth.maze.cells!==625||labyrinth.maze.walls!==576||labyrinth.maze.route.length!==labyrinth.maze.distance+1)throw Error('Labyrinth interior '+JSON.stringify(labyrinth));console.log('PASS real labyrinth entrance, collision, route and map',JSON.stringify(labyrinth));await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:15000});await page.evaluate(()=>window.__gm.pause(false));
 const earlier=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters;return {monsters:['nm_lich','nm_dwarf_adv','nm_mx_uriel','nm_priest','nm_mx_prisoner','nm_mx_survivor','nm_mx_skelzombie'].map(id=>[id,ms.some(m=>m.def?.fig?.body===id)]),pirate:!!g.npcs.find(n=>n.def.id==='r_pirate'),fenrir:ms.some(m=>m.def?.fig?.body==='nm_alpha_wolf'&&m.def?.calamity)};});
 if(!earlier.pirate||!earlier.fenrir||earlier.monsters.some(m=>!m[1]))throw Error('Earlier roster missing '+JSON.stringify(earlier));console.log('PASS earlier roster presence',JSON.stringify(earlier));
 const cult=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type==='cult_ganfaul');return ms.map(m=>({body:m.def.fig.body,boss:!!m.def.boss,x:m.sx,z:m.sz,name:m.def.n}));});if(cult.length!==1||cult[0].body!=='nm_mx_ganfaul'||!cult[0].boss||Math.hypot(cult[0].x,cult[0].z-262)>40)throw Error('Ganfaul cult boss '+JSON.stringify(cult));console.log('PASS Ganfaul cult boss identity and location',JSON.stringify(cult));
 const parasite=await page.evaluate(()=>{const g=window.__gm,m=g.combat().monsters.find(m=>m.type==='parasite');return {name:m?.def?.n,body:m?.def?.fig?.body,undead:m?.def?.undead};});if(parasite.name!=='Зомбі-паразит'||parasite.body!=='nm_mx_parasite'||!parasite.undead)throw Error('Zombie parasite review '+JSON.stringify(parasite));console.log('PASS zombie parasite identity',JSON.stringify(parasite));
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 console.log('PASS actual game reviewed models '+(TOYS.length+REVIEW_STATUES.length+REVIEW_NPCS.length+REVIEW_CREATURES.length+REVIEW_EQUIPMENT.length+REVIEW_RELICS.length+REVIEW_HEROES.length+REVIEW_SUMMONS.length+REVIEW_INTERIOR_DECOR.length+REVIEW_EVENTS.length));
}catch(e){console.error('FAIL',String(e));console.log('DIAGNOSTICS',await page.evaluate(()=>({ready:window.__gm?.isReady(),event:window.__gm?.life.state().EV,npcs:window.__gm?.npcs.filter(n=>n.reviewLoadAttempted||n.def.event).map(n=>({id:n.def.id,loaded:!!n.inst,eventActive:n.eventActive,error:n.reviewLoadError})),statues:window.__gm?.life.statueStatus(),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}finally{await browser.close();server.close();}
