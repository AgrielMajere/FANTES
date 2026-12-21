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
import {REVIEW_HEROES,REVIEW_HERO_CANDIDATES,HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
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
page.on('console',m=>{if(m.type()==='warning'&&/FANTES WebRTC|Goblin pauldrons fit/.test(m.text()))console.log(m.text());});
try{
 await page.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=play]').click({timeout:60000});
 for(const h of REVIEW_HEROES)if(await page.locator('[data-action=model][data-model="'+h.id+'"]').count()!==1)throw Error('New hero missing from creation catalog '+h.id);
 for(const h of REVIEW_HERO_CANDIDATES.filter(h=>HERO_CANDIDATE_IDS.has(h.id))){if(await page.locator('[data-action=hero-candidate][data-model="'+h.id+'"]').count()!==1||await page.locator('[data-action=model][data-model="'+h.id+'"]').count())throw Error('Candidate catalog '+h.id);}
 await page.locator('[data-action=hero-candidate][data-model="'+REVIEW_HERO_CANDIDATES[0].id+'"]').click({timeout:60000});await page.locator('#hero-name').fill('Preview only');await page.waitForFunction(()=>document.querySelector('.viewer-status')?.textContent?.includes('Пробні анімації')&&document.querySelector('.hero-viewer')?.dataset.pilotBones==='22',{},{timeout:120000});if(!await page.locator('#create-submit').isDisabled())throw Error('Unrigged hero enabled');console.log('PASS preview-only hero candidates');
 await page.locator('[data-action=model][data-model="nm_review_mint_elf_mage_character"]').click({timeout:60000});
 await page.waitForFunction(()=>document.querySelector('.hero-viewer')?.dataset.pilotEngine==='ready',{},{timeout:120000});
 const mageSelect=page.getByLabel('Пробна анімація ельфа-мага');
 await mageSelect.locator('option[value="CastLong"]').waitFor({state:'attached'});
 if(await page.locator('#create-submit').isDisabled()||await page.locator('#combat-class').inputValue()!=='thinker'||await page.getByRole('button',{name:'Тест бойового контролера',exact:true}).count())throw Error('Elf mage native creation preview');
 for(const name of ['Cast','CastLong','CastLong']){
  const old=Number(await page.locator('.hero-viewer').getAttribute('data-pilot-engine-revision'));
  if(await mageSelect.inputValue()===name)await page.getByRole('button',{name:'Повторити рух',exact:true}).click();
  else await mageSelect.selectOption(name);
  await page.waitForFunction(({name,old})=>{const d=document.querySelector('.hero-viewer')?.dataset;return d?.pilotEngineAction===name&&Number(d?.pilotEngineRevision)>old&&d?.pilotEngineCompleted==='1'&&d?.pilotEngineHits==='1';},{name,old},{timeout:15000});
 }
 await page.locator('#combat-class').selectOption('strongman');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Elf mage must reject nonmagic class');
 console.log('PASS elf mage creation preview and two native spell controller callbacks');
 await page.locator('[data-action=model][data-model="nm_review_armored_knight"]').click({timeout:60000});
 await page.locator('#hero-name').fill('Combat test');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await page.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 await page.locator('.gm-load').waitFor({state:'detached',timeout:60000});
 const locomotion=await page.evaluate(()=>{const g=window.__gm;const bars=document.querySelectorAll('.fh-xp[aria-label="Витривалість"][role=progressbar]');const entrances=g.town.pickables.filter(p=>p.userData.entranceProxy);return {stamina:g.stamina(),bars:bars.length,entrances:entrances.length,valid:entrances.every(p=>p.geometry.parameters.width<=2.1&&p.geometry.parameters.height<=2.8)};});if(locomotion.stamina.value!==100||locomotion.bars!==1||!locomotion.entrances||!locomotion.valid)throw Error('Locomotion HUD / building entrance proxies '+JSON.stringify(locomotion));console.log('PASS locomotion HUD and precise entrance proxies',JSON.stringify(locomotion));
 const hero=await page.evaluate(()=>{const g=window.__gm,h=g.heroModel();g.pause(true);const clips=['Idle','Walk','Run','Attack1H','Slash','Hit','Death'];const available=clips.map(name=>[name,!!h.reviewPlay('game:'+name)]);h.reviewPlay('game:Idle');let meshes=0;h.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:h.body,meshes,available};});if(hero.body!=='nm_review_armored_knight'||!hero.meshes||hero.available.some(x=>!x[1]))throw Error('Playable warrior runtime '+JSON.stringify(hero));console.log('PASS selected playable armored knight',JSON.stringify(hero));
 const mageRoute=await page.evaluate(()=>window.__gm.life.auditMageRoute());console.log('MAGE STRICT WORLD ROUTE',JSON.stringify(mageRoute));if(!mageRoute?.arrival||mageRoute.visits!==1||mageRoute.maxStep>.363||mageRoute.remaining>.05||mageRoute.traveled<=0)throw Error('Mage world route '+JSON.stringify(mageRoute));
 console.log('PASS mage continuous route with actual world collision and water checks');
 const bossMotion=await page.evaluate(()=>window.__gm.auditAsteriusMotion());console.log('ASTERIUS GROUND CONTACT',JSON.stringify(bossMotion));if(bossMotion.body!=='nm_review_mint_minotaur_creature'||bossMotion.actions.length!==7||!bossMotion.vertices||bossMotion.bones!==22||bossMotion.actions.some(a=>!a.finite||a.min<-.004||a.max>.04)||bossMotion.actions.filter(a=>['Walk','Run'].includes(a.name)).some(a=>a.legMotion<.15)||bossMotion.slam.hits!==1||bossMotion.slam.done!==1||Math.abs(bossMotion.slam.at-1.25)>.021)throw Error('Asterius ground support '+JSON.stringify(bossMotion));console.log('PASS Asterius seven grounded motion previews');
 const circuit=await page.evaluate(()=>window.__gm.life.auditMageCircuit());console.log('MAGE FOUR STOP CIRCUIT',JSON.stringify(circuit));
 // Record the full circuit independently: an inaccessible stop must be diagnosed
 // without obscuring the already verified single-leg regression.
 if(!circuit||circuit.legs.some(l=>l.arrival&&(l.maxStep>.363||l.remaining>.05)))throw Error('Mage circuit motion '+JSON.stringify(circuit));
 if(circuit.visited.length!==4||circuit.legs.length!==4||!circuit.legs.every(l=>l.arrival&&l.remaining<=.05&&l.maxStep<=.363))throw Error('Mage four-stop route regression '+JSON.stringify(circuit));
 console.log('PASS mage all four stops');
 // Test the exact audited pilot in the actual outdoor world. No persistent
 // appearance change and no injection of damage: combat.update selects a basic attack.
 const pilotWorld=await page.evaluate(async()=>{
  const g=window.__gm,c=g.combat(),start={x:g.agent.x,z:g.agent.z},oldCd=c.H.atkCd;
  if(!c.isHost())throw Error('Pilot combat requires host in isolated test world');
  g.pause(true);c.setTarget(null);
  let target=null,spot=null;
  try{
   const body=await g.testPilotAppearance(true),h=g.heroModel();let bones=0;h.obj.traverse(o=>{if(o.isSkinnedMesh)bones=Math.max(bones,o.skeleton.bones.length);});
   if(body!=='nm_review_mint_dark_elf_engine_pilot'||bones!==22)throw Error('Pilot figure missing');
   for(const m of c.monsters.filter(m=>!m.dead&&!m.dormant&&!m.def.passive&&!m.passive&&!m.def.aquatic&&!m.def.boss&&!m.horde&&Math.hypot(m.x,m.z)>130&&m.x<2500&&m.hp>c.D.atk*2).sort((a,b)=>Math.hypot(a.x-start.x,a.z-start.z)-Math.hypot(b.x-start.x,b.z-start.z))){
    for(let i=0;i<8;i++){const a=i*Math.PI/4,x=m.x+Math.cos(a)*1.45,z=m.z+Math.sin(a)*1.45;if(!g.town.blocked(x,z,.45)){target=m;spot={x,z};break;}}
    if(target)break;
   }
   if(!target)throw Error('No safe pilot combat target');
   await c.ensureFigure(target.i);
   g.teleport(spot.x,spot.z);g.sim(2,1/30);
   c.H.atkCd=0;c.setTarget(target);const before=target.hp;
   const clips=['Idle','Walk','Run','Attack1H','Slash','SlashH','Hit','Death','Attack2H','Cheer','Spin'].map(name=>{const a=h.reviewPlay('game:'+name);return [name,a?.getClip?.().name||null];});
   h.resetPilotMotion();
   let attackStarted=false,damageBeforeImpact=false,hitFrame=-1;
   for(let i=0;i<35;i++){
    g.sim(1,1/30);
    if(['Attack1H','Slash','SlashH'].includes(h.current()))attackStarted=true;
    if(target.hp<before){hitFrame=i;damageBeforeImpact=i<5;break;}
   }
   const after=target.hp;c.setTarget(null);c.H.atkCd=30;
   // Move out of attack range before checking the recovery pose. Monster Hit
   // reactions are valid gameplay, not failed Idle transitions.
   g.teleport(start.x,start.z);for(let i=0;i<120;i++){g.sim(1,1/30);if(!h.busy()&&h.current()==='Idle')break;}
   const returned=h.current()==='Idle',oldMp=c.H.mp,oldBuffs=c.H.buffs.slice(),oldSkillCd={...c.H.cd},skills=[];
   try{
    // Exercise the actual combat skill path, including mana, cooldown and buff.
    for(const [idx,action,id] of [[1,'Cheer','cry'],[0,'Attack2H','power'],[2,'Spin','whirl']]){
     if(action!=='Cheer'){
      if(target.dead||Math.hypot(target.x-g.agent.x,target.z-g.agent.z)>2.4){
       let found=false;
       for(const m of c.monsters.filter(m=>!m.dead&&!m.dormant&&!m.def.passive&&!m.passive&&!m.def.aquatic&&!m.def.boss&&!m.horde&&Math.hypot(m.x,m.z)>130&&m.x<2500&&m.hp>c.D.atk*2)){
        for(let i=0;i<8;i++){const a=i*Math.PI/4,x=m.x+Math.cos(a)*1.45,z=m.z+Math.sin(a)*1.45;if(!g.town.blocked(x,z,.45)){target=m;spot={x,z};found=true;break;}}if(found)break;
       }
       if(!found)throw Error('No skill target');await c.ensureFigure(target.i);g.teleport(spot.x,spot.z);g.sim(2,1/30);
      }
      c.setTarget(target);
     }else c.setTarget(null);
     c.H.atkCd=30;c.H.mp=c.D.maxMp;c.H.cd[id]=0;
     for(let i=0;i<90&&h.busy();i++)g.sim(1,1/30);
     if(h.busy())throw Error('Pilot still busy before '+id);
     const hp0=target.hp,mp0=c.H.mp;
     c.useSkill(idx);const started=h.current()===action,spent=mp0-c.H.mp,cd=c.H.cd[id];
     c.setTarget(null);g.sim(40,1/30);
     skills.push({id,action,started,spent,cd,damage:hp0-target.hp,buff:c.H.buffs.some(b=>b.id===id)});
    }
   }finally{c.setTarget(null);c.H.mp=oldMp;c.H.buffs=oldBuffs;c.H.cd=oldSkillCd;}
   return {body,bones,clips,before,after,attackStarted,hitFrame,damageBeforeImpact,target:target.type,returned,skills};
  }finally{c.setTarget(null);c.H.atkCd=oldCd;g.teleport(start.x,start.z);await g.testPilotAppearance(false);g.sim(2,1/30);}
 });
 if(pilotWorld.bones!==22||pilotWorld.clips.some(x=>!x[1])||!pilotWorld.attackStarted||pilotWorld.after>=pilotWorld.before||pilotWorld.damageBeforeImpact||!pilotWorld.returned||pilotWorld.skills.length!==3||pilotWorld.skills.some(s=>!s.started||s.spent<=0||s.cd<=0||(s.id==='cry'?!s.buff:s.damage<=0)))throw Error('Pilot actual combat '+JSON.stringify(pilotWorld));
 console.log('PASS pilot real world monster damage with native attack and return to idle',JSON.stringify(pilotWorld));
 const roles=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters;const vets=ms.filter(m=>m.type==='veteran_bandit').map(m=>({body:m.def.fig.body,aggro:m.def.aggro,x:m.sx,z:m.sz}));const mutants=ms.filter(m=>m.type==='ghoul').map(m=>({body:m.def.fig.body,name:m.def.n}));const humans=['merchant','receptionist'].map(id=>{const n=g.npcs.find(n=>n.def.id===id);return {id,body:n?.def.body,loaded:n?.inst?.body,service:n?.def.service};});return {vets,mutants,humans,peacefulVet:g.npcs.some(n=>n.def.body==='nm_mx_ch05')};});if(roles.vets.length!==2||roles.vets.some(m=>m.body!=='nm_mx_ch05'||m.aggro<=0||Math.hypot(m.x-205,m.z+50)>58)||roles.peacefulVet||!roles.mutants.length||roles.mutants.some(m=>m.body!=='nm_mx_ch30'||m.name!=='Мутант')||roles.humans[0].loaded!=='man'||roles.humans[0].service!=='shop'||roles.humans[1].loaded!=='woman'||roles.humans[1].service!=='guild')throw Error('Reviewed human roles '+JSON.stringify(roles));console.log('PASS reviewed human roles and mutant',JSON.stringify(roles));

 await page.evaluate(()=>window.__gm.pause(true));
 await page.keyboard.press('m');
 await page.locator('.nv-map.on').waitFor({state:'visible'});
 for(const id of ["r_lapland_reindeer","r_beast_llama","r_farm_donkey","r_fishing_shepherd","r_dwarf_husky","r_fishing_kitten","r_elf_bicolor_sphynx","r_elf_sphynx","r_farm_bull","r_farm_bay_horse","r_farm_goat","r_farm_dog","r_farm_bernese","r_farm_shorthair",'r_farm_chicken','r_farm_cow','r_farm_pig','r_farm_sheep','r_pharaoh','r_veteran_king','r_dwarf_king_visitor','r_boxer','r_cyborg_pyke','r_cyborg_beni','r_dragonkin','r_chimney_sweep','r_envoy','r_nurse','r_dwarf_worker','r_lapland_elf_girl','r_lapland_elf','r_mrs_claus','r_santa_claus','beast3','dwarfking','merchant','receptionist','r_north_king','r_desert_queen']){await page.locator('[data-n=npc]').selectOption(id);const name=await page.evaluate(id=>window.__gm.npcs.find(n=>n.def.id===id).def.name,id);if(!(await page.locator('.nv-pop.on').innerText()).includes(name))throw Error('NPC map search '+id);}
 const selectMapTarget=async(id,name)=>{
  const select=page.locator('[data-n=npc]');
  await select.selectOption(id);
  try{const popup=page.locator('.nv-pop.on[data-target="'+id+'"]');await popup.waitFor({state:'visible',timeout:15000});if(!(await popup.innerText()).includes(name))throw Error('Wrong target label');}
  catch(e){const info=await page.evaluate(id=>{const s=document.querySelector('[data-n=npc]'),p=document.querySelector('.nv-pop'),n=window.__gm.npcs.find(n=>n.def.id===id);return {value:s?.value,optionDisabled:s?.selectedOptions[0]?.disabled,popup:p?.className,popupTarget:p?.dataset.target,popupText:p?.textContent,npc:n&&{id:n.def.id,event:n.def.event,active:n.eventActive,x:n.a.x,z:n.a.z}};},id);throw Error('NPC map search '+id+' '+JSON.stringify(info),{cause:e});}
 };
 for(const n of REVIEW_NPCS.filter(n=>['r_forest_lure','r_wandering_mage','r_sasquatch_elder','r_anomaly_resident','r_elf_warrior_cc','r_elf_night_blade','r_ice_skater'].includes(n.npcId)||n.modelId.startsWith('mint-creatures:medieval-'))){await selectMapTarget(n.npcId,n.name);console.log('PASS reviewed NPC map search',n.npcId);}
 // Test consecutive far-away selections as well as user dismissal; no test-only game hooks.
 await selectMapTarget('r_ice_skater','Фігуристка Мілена');
 await page.locator('.nv-pop.on [data-p=x]').click();
 await page.locator('.nv-pop').waitFor({state:'hidden'});
 await selectMapTarget('r_elf_night_blade','Ельфійський нічний клинок Ліріан');
 await page.locator('[data-n=npc]').selectOption('landmark:nfoodia');if(!(await page.locator('.nv-pop.on').innerText()).includes('Торгова гільдія NFoodia'))throw Error('NFoodia map landmark');
 await page.locator('[data-n=npc]').selectOption('landmark:lapland');if(!(await page.locator('.nv-pop.on').innerText()).includes('Делегація Лапландії'))throw Error('Lapland map landmark');
 await page.locator('[data-n=npc]').selectOption('');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});await page.locator('.nv-map').waitFor({state:'hidden'});await page.evaluate(()=>window.__gm.pause(false));
 const boxer=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_boxer'),gate=g.town.interactives.find(b=>b.id==='arena');return {name:gate?.name,distance:Math.hypot(n.a.x-gate.door.x,n.a.z-gate.door.z),x:n.a.x,z:n.a.z,blocked:g.town.blocked(n.a.x,n.a.z,.3)};});
 if(boxer.name!=='Брама Випробувань'||boxer.distance>8||boxer.blocked)throw Error('Boxer must stand at the actual southern gate, not an arena: '+JSON.stringify(boxer));
 console.log('PASS boxer actual southern gate location',JSON.stringify(boxer));
 console.log('PASS reviewed NPCs and Lapland delegation discoverable on world map');
 // Verify the reported missing cats first, before the long general catalogue test.
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.teleport(-455,-135);g.sim(2,1/30);});
 {const deadline=Date.now()+120000;let ready=false;while(Date.now()<deadline){ready=await page.evaluate(()=>{const g=window.__gm;g.sim(1,1/30);return ['r_elf_bicolor_sphynx','r_elf_sphynx'].every(id=>g.npcs.find(n=>n.def.id===id)?.inst);});if(ready)break;await new Promise(r=>setTimeout(r,250));}if(!ready)throw Error('Elf sphynx models failed to load near open clearing');}
 const cats=await page.evaluate(()=>{const g=window.__gm;return ['r_elf_bicolor_sphynx','r_elf_sphynx'].map(id=>{const n=g.npcs.find(q=>q.def.id===id),b=new g.T3.Box3().setFromObject(n.inst.obj,true),size=b.getSize(new g.T3.Vector3());return {id,body:n.inst.body,x:n.a.x,z:n.a.z,visible:n.obj.visible,free:!g.town.blocked(n.a.x,n.a.z,.3),height:size.y,groundOffset:b.min.y-n.obj.position.y};});});
 if(cats.some((c,i)=>c.body!==['nm_review_elf_bicolor_sphynx','nm_review_elf_sphynx'][i]||!c.visible||!c.free||Math.hypot(c.x+455,c.z+150)<10||Math.abs(c.groundOffset)>.05||Math.abs(c.height-[.68,.70][i])>.03))throw Error('Elf sphynx placement '+JSON.stringify(cats));
 console.log('PASS both elf sphynx cats on visible open ground',JSON.stringify(cats));
 // Actual render and DOM visibility at normal and maximum zoom; no forced visibility flags.
 for(const zoom of [30,58]){
  await page.evaluate(zoom=>{const g=window.__gm;g.cam.dist=zoom;g.cam.tDist=zoom;g.teleport(-455,-135);g.sim(4,1/30);g.step(1,1/30);},zoom);
  await page.waitForFunction(()=>['r_elf_bicolor_sphynx','r_elf_sphynx'].every(id=>{const e=document.querySelector('.gm-label[data-npc-id="'+id+'"]');if(!e)return false;const r=e.getBoundingClientRect();return Number(getComputedStyle(e).opacity)>.9&&r.width>0&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight;}),{},{timeout:8000});
  const visible=await page.evaluate(()=>['r_elf_bicolor_sphynx','r_elf_sphynx'].map(id=>{const e=document.querySelector('.gm-label[data-npc-id="'+id+'"]'),r=e.getBoundingClientRect();return {id,name:e.textContent,opacity:getComputedStyle(e).opacity,x:r.x,y:r.y};}));
  console.log('PASS elf cats rendered with visible on-screen labels at zoom '+zoom,JSON.stringify(visible));
 }
 await page.evaluate(()=>{const g=window.__gm;g.cam.tDist=30;g.cam.dist=30;g.pause(false);});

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
  {const deadline=Date.now()+180000;let loaded=false;while(Date.now()<deadline){loaded=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(n?.inst||n?.reviewLoadError)return true;g.sim(1,1/30);return !!(n?.inst||n?.reviewLoadError);},n.npcId);if(loaded)break;await new Promise(r=>setTimeout(r,250));}if(!loaded)loaded=await page.evaluate(id=>{const n=window.__gm.npcs.find(n=>n.def.id===id);return !!(n?.inst||n?.reviewLoadError);},n.npcId);if(!loaded)throw Error('NPC loading timeout '+n.npcId);}
  const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id),inst=n.inst;let meshes=0;inst?.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:inst?.body,clips:inst?.reviewAnimations().map(c=>c.name)||[],meshes,error:n.reviewLoadError};},n.npcId);
  if(result.body!==n.id||result.error||!result.meshes||(n.static?result.clips.length!==0:n.nativeClips?!Object.values(n.nativeClips).every(clip=>result.clips.includes(clip)):!result.clips.some(c=>c.toLowerCase()==='walk')||!result.clips.some(c=>c.toLowerCase()==='run')))throw Error('NPC runtime '+n.npcId+': '+JSON.stringify(result));
  if(n.modelId.startsWith('mint-animals:')){const st=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);return {free:!g.town.blocked(n.a.x,n.a.z,.35),stay:n.def.stayPut,exact:n.def.exactAssetOnly,x:n.a.x,z:n.a.z};},n.npcId);if(!st.free||!st.stay||!st.exact||st.x<190||st.x>245||st.z<55||st.z>100)throw Error('Mint farm placement '+n.npcId+JSON.stringify(st));}
  if(n.modelId.startsWith('mint-creatures:medieval-')){const st=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);return {free:!g.town.blocked(n.a.x,n.a.z,.35),stay:n.def.stayPut,exact:n.def.exactAssetOnly};},n.npcId);if(!st.free||!st.stay||!st.exact)throw Error('Mint medieval placement '+n.npcId+JSON.stringify(st));}
  console.log('PASS exact NPC model',n.npcId,JSON.stringify(result));
 }
 for(const n of REVIEW_NPCS.filter(n=>['r_forest_lure','r_wandering_mage','r_sasquatch_elder','r_anomaly_resident','r_elf_warrior_cc'].includes(n.npcId)||n.npcId==='r_elf_night_blade'||n.npcId==='r_ice_skater'||n.modelId.startsWith('mint-creatures:medieval-'))){
  const actual=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,visible:n.obj.visible,free:!g.town.blocked(n.a.x,n.a.z,.35),talk:g.life.talk(n)};},n.npcId);
  if(actual.body!==n.id||!actual.visible||!actual.free||!actual.talk)throw Error('Mint medieval NPC interaction '+n.npcId+' '+JSON.stringify(actual));
  const sheet=page.locator('.gm-sheet.on');
  const before=await sheet.innerText();
  await sheet.getByRole('button',{name:'Розкажи більше.',exact:true}).click({timeout:60000});
  const after=await sheet.innerText();
  if(before===after||await sheet.getByRole('button',{name:'Розкажи більше.',exact:true}).count())throw Error('Mint medieval NPC dialogue did not advance '+n.npcId);
  await sheet.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});
  await page.locator('.gm-sheet.on').waitFor({state:'hidden',timeout:60000});
  console.log('PASS Mint medieval NPC visible and dialogue',n.npcId);
 }
 {const initial=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_wandering_mage');g.teleport(n.a.x+2,n.a.z+2);g.P.inv=g.P.inv.filter(i=>i.id!=='herb');g.P.inv.push({k:'mat',id:'herb',q:3});return {gold:g.P.gold,talk:g.life.talk(n)};});if(!initial.talk)throw Error('Mage quest dialogue');await page.getByRole('button',{name:'Здати три болотяні трави.',exact:true}).click({timeout:60000});const done=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,herbs:g.P.inv.filter(i=>i.id==='herb').reduce((a,i)=>a+(i.q||1),0),done:g.life.state().L.mageHerbsDone};});if(!done.done||done.gold!==initial.gold+120||done.herbs!==0)throw Error('Mage quest reward '+JSON.stringify(done));await page.evaluate(()=>{window.__gm.P.inv.push({k:'mat',id:'herb',q:3});});await page.getByRole('button',{name:'Здати три болотяні трави.',exact:true}).click({timeout:60000});const repeated=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,herbs:g.P.inv.filter(i=>i.id==='herb').reduce((a,i)=>a+(i.q||1),0)};});if(repeated.gold!==done.gold||repeated.herbs!==3)throw Error('Mage quest duplicate reward');await page.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});console.log('PASS mage quest reward and duplicate protection');}
 // Second commission: reject incomplete stock, consume exact amounts, prevent repeat payout.
 {
  const before=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_wandering_mage');g.P.inv=g.P.inv.filter(i=>!['ecto','moonstone'].includes(i.id));g.P.inv.push({k:'mat',id:'ecto',q:2});g.life.talk(n);return g.P.gold;});
  await page.getByRole('button',{name:'Печатка захисту.',exact:true}).click();
  await page.getByRole('button',{name:'Здати матеріали для печатки.',exact:true}).click();
  const incomplete=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,done:!!g.life.state().L.mageWardDone,ecto:g.P.inv.filter(i=>i.id==='ecto').reduce((s,i)=>s+(i.q||1),0)};});
  if(incomplete.gold!==before||incomplete.done||incomplete.ecto!==2)throw Error('Incomplete mage ward consumed items');
  await page.evaluate(()=>window.__gm.P.inv.push({k:'mat',id:'moonstone',q:1}));
  await page.getByRole('button',{name:'Здати матеріали для печатки.',exact:true}).click();
  const done=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,done:!!g.life.state().L.mageWardDone,stock:g.P.inv.filter(i=>['ecto','moonstone'].includes(i.id)).length};});
  if(done.gold!==before+240||!done.done||done.stock)throw Error('Mage ward payout '+JSON.stringify(done));
  await page.getByRole('button',{name:'Бувай.',exact:true}).click();
  await page.evaluate(()=>{const g=window.__gm;g.P.inv.push({k:'mat',id:'ecto',q:2},{k:'mat',id:'moonstone',q:1});g.life.talk(g.npcs.find(n=>n.def.id==='r_wandering_mage'));});
  await page.getByRole('button',{name:'Печатка захисту.',exact:true}).click();
  await page.getByRole('button',{name:'Здати матеріали для печатки.',exact:true}).click();
  const repeat=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,stock:g.P.inv.filter(i=>['ecto','moonstone'].includes(i.id)).reduce((s,i)=>s+(i.q||1),0)};});
  if(repeat.gold!==done.gold||repeat.stock!==3)throw Error('Duplicate ward commission payout');
  await page.getByRole('button',{name:'Бувай.',exact:true}).click();
  console.log('PASS second mage commission and atomic material checks');
 }
 // Independently validate the actual cult boss before unrelated settlement and maze checks.
 {
  const cult=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type==='cult_ganfaul');return ms.map(m=>({i:m.i,body:m.def.fig.body,boss:!!m.def.boss,x:m.sx,z:m.sz,name:m.def.n,lvl:m.lvl,hp:m.maxHp,ranged:!!m.def.ranged,range:m.def.range,passive:m.passive}));});
  if(cult.length!==1||cult[0].body!=='nm_mx_ganfaul'||!cult[0].boss||cult[0].lvl!==22||!cult[0].ranged||cult[0].range!==12||cult[0].passive||cult[0].hp<=0||Math.hypot(cult[0].x,cult[0].z-262)>40)throw Error('Ganfaul cult boss '+JSON.stringify(cult));
  if(!await page.evaluate(i=>window.__gm.combat().ensureFigure(i),cult[0].i))throw Error('Ganfaul model load '+await page.evaluate(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.figureError,cult[0].i));
  const actual=await page.evaluate(i=>{const g=window.__gm,m=g.combat().monsters.find(m=>m.i===i),f=m.fig;let meshes=0,bones=0;f.obj.traverse(o=>{if(o.isMesh)meshes++;if(o.isBone)bones++;});const clips=['Idle','Walk','Run',...m.def.atk_anim,'Hit','Death'].map(name=>{const clip=f.reviewPlay('game:'+name)?.getClip?.();return {name,tracks:clip?.tracks.length||0,duration:clip?.duration||0};});f.reviewPlay('game:Idle');return {body:f.body,meshes,bones,clips};},cult[0].i);
  if(actual.body!=='nm_mx_ganfaul'||!actual.meshes||!actual.bones||actual.clips.some(c=>!c.tracks||c.duration<=0))throw Error('Ganfaul animated model '+JSON.stringify(actual));
  console.log('PASS Ganfaul cult boss identity, location and animated model',JSON.stringify({cult,actual}));
 }
 // Verify the full northern settlement, not just the elder's catalogue card.
 {
  const residents=['r_sasquatch_elder','r_sasquatch_guard','r_sasquatch_builder','r_sasquatch_healer','r_sasquatch_hunter','r_sasquatch_trader'];
  const place=await page.evaluate(ids=>{const g=window.__gm;const n=g.npcs.find(n=>n.def.id===ids[0]);g.teleport(n.a.x+2,n.a.z+2);return ids.map(id=>{const n=g.npcs.find(n=>n.def.id===id);return n?{id,x:n.a.x,z:n.a.z,free:!g.town.blocked(n.a.x,n.a.z,.35),name:n.def.name}:null;});},residents);
  if(place.some(n=>!n||!n.free||Math.hypot(n.x+108,n.z+493)>48)||new Set(place.map(n=>n.name)).size!==6)throw Error('Sasquatch settlement layout '+JSON.stringify(place));
  for(const id of residents){
   await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.pause(true);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);},id);
   // NPC loading is driven by the simulation, which is paused by the preceding checks.
   // Advance deterministic frames and allow asynchronous asset requests to settle.
   const deadline=Date.now()+120000;
   let loading;
   do{
    loading=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);if(!n.inst&&!n.reviewLoadError)g.sim(1,1/30);return {loaded:!!n.inst,error:n.reviewLoadError?String(n.reviewLoadError):null};},id);
    if(loading.loaded||loading.error)break;
    await new Promise(r=>setTimeout(r,250));
   }while(Date.now()<deadline);
   if(!loading.loaded||loading.error)throw Error('Sasquatch resident loading '+id+' '+JSON.stringify(loading));
   const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.sim(2,1/30);return {body:n.inst.body,visible:n.obj.visible,talk:g.life.talk(n)};},id);
   if(result.body!=='nm_review_sasquatch'||!result.visible||!result.talk)throw Error('Sasquatch resident '+id+' '+JSON.stringify(result));
   await page.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});
  }
  console.log('PASS six original peaceful sasquatch residents',JSON.stringify(place));
  const structures=await page.evaluate(()=>window.__gm.town.colliders.filter(c=>c.sasquatchKind).map(c=>({kind:c.sasquatchKind,x:c.x,z:c.z,height:c.h})));
  if(structures.length!==11||structures.filter(c=>c.kind==='home').length!==8||['hall','store','workshop'].some(kind=>structures.filter(c=>c.kind===kind).length!==1))throw Error('Sasquatch buildings '+JSON.stringify(structures));
  const purchase=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_sasquatch_trader');g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);const old=g.P.gold;g.P.gold=10000;return {old,count:g.P.inv.filter(i=>i.id==='chamomile').reduce((a,i)=>a+(i.q||1),0),talk:g.life.talk(n)};});
  if(!purchase.talk)throw Error('Sasquatch caravan dialogue');
  await page.getByRole('button',{name:'Покажи товари каравану.',exact:true}).click();
  const buy=page.locator('[data-b][data-item-id="chamomile"]');await buy.waitFor({state:'visible'});const cost=Number((await buy.innerText()).match(/\d+/)?.[0]);await buy.click();
  const purchased=await page.evaluate(()=>{const g=window.__gm;return {gold:g.P.gold,count:g.P.inv.filter(i=>i.id==='chamomile').reduce((a,i)=>a+(i.q||1),0)};});
  if(!cost||purchased.gold!==10000-cost||purchased.count!==purchase.count+5)throw Error('Sasquatch caravan purchase '+JSON.stringify(purchased));
  await page.getByRole('button',{name:'Закрити',exact:true}).click();
  await page.evaluate(({old,cost})=>{const g=window.__gm;g.P.gold=old;}, {old:purchase.old,cost});
  console.log('PASS eleven Sasquatch structures and caravan purchase',JSON.stringify(structures));
  for(const [id,expected] of [['sasquatch_hall',['council-table','hearth','benches']],['sasquatch_workshop',['workbench','tool-rack','timber']],['sasquatch_store',['crates','shelves','barrels']]]){
   const entrance=await page.evaluate(id=>{const g=window.__gm,b=g.town.interactives.find(v=>v.id===id);if(!b||g.town.blocked(b.door.x,b.door.z,.35))throw Error('Blocked Sasquatch door '+id);g.teleport(b.door.x,b.door.z);if(!g.life.building(b))throw Error('Sasquatch building interaction '+id);return {x:b.door.x,z:b.door.z};},id);
   await page.waitForFunction(id=>window.__gm.life.interiorDetails()?.id===id,id,{timeout:30000});
   const room=await page.evaluate(()=>window.__gm.life.interiorDetails().publicRoom);
   if(!room?.entranceClear||JSON.stringify(room.fixtures.map(f=>f.name))!==JSON.stringify(expected))throw Error('Sasquatch interior '+JSON.stringify(room));
   await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:30000});
   console.log('PASS Sasquatch public interior',id,JSON.stringify({entrance,room}));
  }
 }

 {const lure=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_forest_lure');return {x:n.a.x,z:n.a.z,hostiles:g.combat().monsters.filter(m=>['bandit','bandit_ar'].includes(m.type)&&m.sx>n.a.x&&Math.hypot(m.sx-199,m.sz+46)<28).length};});if(lure.hostiles<4)throw Error('Forest lure does not lead toward hostile camp '+JSON.stringify(lure));console.log('PASS forest lure points toward hostile camp',JSON.stringify(lure));}
 {const r=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_forest_lure');g.teleport(n.a.x-22,n.a.z);g.sim(1,1/30);const before=g.life.state().forestLureCalls;g.teleport(n.a.x-8,n.a.z);g.sim(60,1/30);const after=g.life.state().forestLureCalls;g.sim(60,1/30);return {before,after,repeat:g.life.state().forestLureCalls,bubble:document.querySelector('.gm-bubble.on')?.textContent||''};});if(r.repeat!==r.after||r.after<1||r.after>r.before+1)throw Error('Forest lure auto-call '+JSON.stringify(r));console.log('PASS forest lure calls once on approach',JSON.stringify(r));}


 for(const [id,body,button] of [["r_lapland_reindeer","nm_review_lapland_reindeer","Відійти."],["r_beast_llama","nm_review_beast_llama","Відійти."],["r_farm_donkey","nm_review_farm_donkey","Відійти."],["r_fishing_shepherd","nm_review_fishing_shepherd","Відійти."],["r_dwarf_husky","nm_review_dwarf_husky","Відійти."],["r_fishing_kitten","nm_review_fishing_kitten","Відійти."],["r_elf_bicolor_sphynx","nm_review_elf_bicolor_sphynx","Відійти."],["r_elf_sphynx","nm_review_elf_sphynx","Відійти."],["r_farm_bull","nm_review_farm_bull","Відійти."],["r_farm_bay_horse","nm_review_farm_bay_horse","Відійти."],["r_farm_goat","nm_review_farm_goat","Відійти."],["r_farm_dog","nm_review_farm_dog","Відійти."],["r_farm_bernese","nm_review_farm_bernese","Відійти."],["r_farm_shorthair","nm_review_farm_shorthair","Відійти."],['r_roman_envoy','nm_review_roman_envoy','Бувай.'],['r_baby_dragon','nm_review_baby_dragon','Відійти.'],["r_farm_chicken","nm_review_farm_chicken","Відійти."],["r_farm_cow","nm_review_farm_cow","Відійти."],["r_farm_pig","nm_review_farm_pig","Відійти."],["r_farm_sheep","nm_review_farm_sheep","Відійти."],["r_pharaoh","nm_review_pharaoh","Бувай."],["r_veteran_king","nm_review_veteran_king","Бувай."],["r_dwarf_king_visitor","nm_review_dwarf_king_visitor","Бувай."]]){const r=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,visible:n.obj.visible,free:!g.town.blocked(n.a.x,n.a.z,.35),talk:g.life.talk(n)};},id);if(r.body!==body||!r.visible||!r.free||!r.talk)throw Error('New NPC '+id+' '+JSON.stringify(r));await page.getByRole('button',{name:button,exact:true}).click({timeout:60000});}
 await page.evaluate(()=>window.__gm.pause(true));
 for(const id of ['r_cragle','r_prowler_dragon','r_water_elemental','r_fire_elemental']){const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,visible:n.obj.visible,stationary:!!n.def.stayPut,free:!g.town.blocked(n.a.x,n.a.z,.35),idle:!!n.inst?.reviewPlay('game:Idle'),walk:id==='r_prowler_dragon'?!!n.inst?.reviewPlay('game:Walk'):true,talk:g.life.talk(n)};},id);if(!result.body||!result.visible||!result.free||!result.idle||!result.walk||!result.talk||(id==='r_cragle'&&!result.stationary))throw Error('Ambient animal '+id+' '+JSON.stringify(result));await page.getByRole('button',{name:'Відійти.',exact:true}).click({timeout:60000});console.log('PASS ambient animal',id,JSON.stringify(result));}
 for(const [id,keep,remove] of [['r_water_elemental','Skull','Skull001'],['r_fire_elemental','Skull001','Skull']]){const x=await page.evaluate(({id,keep,remove})=>{const n=window.__gm.npcs.find(n=>n.def.id===id),i=n.inst;let count=0;i.obj.traverse(o=>{if(o.isMesh)count++;});const a=i.reviewPlay('game:Idle');return {count,selected:!!i.obj.getObjectByName(keep),other:!!i.obj.getObjectByName(remove),tracks:a?.getClip().tracks.map(t=>t.name)||[]};},{id,keep,remove});if(x.count!==1||!x.selected||x.other||!x.tracks.length||x.tracks.some(t=>!t.startsWith(keep+'.')))throw Error('Elemental separation '+id+' '+JSON.stringify(x));console.log('PASS elemental separation',id,JSON.stringify(x));}
 for(const id of ['r_ancient_sentinel','r_rock_sentinel']){const result=await page.evaluate(id=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id===id);g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);return {body:n.inst?.body,visible:n.obj.visible,stationary:n.def.stayPut,free:!g.town.blocked(n.a.x,n.a.z,.35),talk:g.life.talk(n)};},id);if(!result.body||!result.visible||!result.stationary||!result.free||!result.talk)throw Error('Dormant sentinel '+id+' '+JSON.stringify(result));await page.getByRole('button',{name:'Дослідити вартового.',exact:true}).click({timeout:60000});if(!await page.evaluate(id=>window.__gm.life.state().L.sentinelDiscoveries?.[id]===true,id))throw Error('Sentinel discovery not recorded '+id);await page.getByRole('button',{name:'Відійти.',exact:true}).click({timeout:60000});console.log('PASS dormant sentinel discovery',id,JSON.stringify(result));}
 {const result=await page.evaluate(()=>{const g=window.__gm,n=g.npcs.find(n=>n.def.id==='r_orc_spear_guard');g.teleport(n.a.x+2,n.a.z+2);g.sim(2,1/30);const f=n.inst,a=f.reviewPlay('game:Idle');let skinned=0;f.obj.traverse(o=>{if(o.isSkinnedMesh)skinned++;});return {body:f.body,visible:n.obj.visible,stationary:n.def.stayPut,free:!g.town.blocked(n.a.x,n.a.z,.35),clip:a?.getClip().name,skinned,talk:g.life.talk(n)};});if(result.body!=='nm_review_orc_spear_guard'||!result.visible||!result.stationary||!result.free||result.clip!=='Take 001'||!result.skinned||!result.talk)throw Error('Orc guard '+JSON.stringify(result));await page.getByRole('button',{name:'Чому ти тут служиш?',exact:true}).click({timeout:60000});await page.getByRole('button',{name:'Бувай.',exact:true}).click({timeout:60000});console.log('PASS original orc guard and dialogue',JSON.stringify(result));}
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
 await page.locator('.gm-sheet.on .rp-tile[data-item-id="review_goblin_pauldrons"]').click({timeout:45000});
 await page.locator('[data-a=equip]').click({timeout:45000});
 await page.waitForFunction(()=>{const g=window.__gm,h=g.heroModel();return g.P.eq.shoulders?.reviewAsset==='review_goblin_pauldrons'&&(h?.attached?.reviewPauldrons?.length===2||!!h?.attached?.reviewPauldronsError);},{},{timeout:120000});
 const fit=await page.evaluate(()=>{const h=window.__gm.heroModel();if(h.attached.reviewPauldronsError)throw Error(h.attached.reviewPauldronsError);return h.attached.reviewPauldrons.map(m=>({name:m.name,bone:m.parent?.isBone,vertices:m.geometry.attributes.position.count,source:m.userData.reviewComponent}));});
 if(fit.some(x=>!x.bone||x.vertices!==560)||new Set(fit.map(x=>x.source)).size!==2)throw Error('Pauldron fit '+JSON.stringify(fit));
 console.log('PASS original shoulder equipment attached to both hero arms',JSON.stringify(fit));
 await page.locator('.gm-sheet.on [data-slot=shoulders]').click({timeout:45000});await page.locator('[data-a=unequip]').click({timeout:45000});
 await page.waitForFunction(()=>!window.__gm.P.eq.shoulders&&!window.__gm.heroModel()?.attached?.reviewPauldrons?.length,{},{timeout:120000});
 for(const item of REVIEW_EQUIPMENT){
   const actual=await page.evaluate(id=>window.__gm.P.inv.find(it=>it.reviewAsset===id),item.id);
   if(!actual||actual.k!==(item.kind==='sword'?'weapon':item.kind))throw Error('Equipment purchase failed '+item.id);
   await page.locator('.gm-sheet.on .rp-tile[data-item-id="'+item.id+'"]').click({timeout:45000});
   await page.locator('[data-toy-preview]').click();
   await page.waitForFunction(()=>{const h=document.querySelector('[data-toy-host]');return h?.dataset.modelReady==='true'||!!h?.dataset.modelError;},{},{timeout:90000});
   if(await page.locator('[data-toy-host]').getAttribute('data-model-ready')!=='true')throw Error('Equipment preview failed '+item.id);
   if(item.components&&Number(await page.locator('[data-toy-host]').getAttribute('data-component-count'))!==item.components.length)throw Error('Incorrect extracted equipment parts '+item.id);
   const sameCanvas=await page.evaluate(()=>{const canvas=document.querySelector('[data-toy-host] canvas');const same=!window.__equipmentPreviewCanvas||window.__equipmentPreviewCanvas===canvas;window.__equipmentPreviewCanvas=canvas;return same;});if(!sameCanvas)throw Error('Inventory did not reuse WebGL preview canvas '+item.id);
   console.log('PASS reviewed equipment purchased and previewed',item.id);
   await page.locator('[data-toy-preview]').click({timeout:45000});
   await page.waitForFunction(()=>!document.querySelector('[data-toy-host] canvas'),{},{timeout:10000});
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
 const witch=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.def?.fig?.body==='nm_mx_nightshade');if(ms.length!==1||ms[0].type!=='witch')throw Error('Nightshade duplicate or missing');return ms[0].i;});
 const witchLoaded=await page.evaluate(i=>window.__gm.combat().ensureFigure(i),witch);
 if(!witchLoaded)throw Error('Nightshade load '+await page.evaluate(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.figureError,witch));
 const witchBody=await page.evaluate(i=>window.__gm.combat().monsters.find(m=>m.i===i)?.fig?.body,witch);
 if(witchBody!=='nm_mx_nightshade')throw Error('Nightshade body '+witchBody);
 console.log('PASS unique replacement swamp boss Nightshade');
 // All reviewed creature bodies are audited independently in four shards.
 const replaced=[{"type":"minotaur_w","body":"nm_review_minotaur_warrior"},{"type":"vodyanyk","body":"nm_lizardman"},{"type":"dark_knight","body":"nm_dark_orc"},{"type":"cultist","body":"nm_orc_shaman"},{"type":"raven","body":"nm_mx_akai"}];
 for(const x of replaced){
   const idx=await page.evaluate(x=>{const g=window.__gm,ms=g.combat().monsters.filter(m=>m.type===x.type&&!m.dead);if(!ms.length||ms.some(m=>m.def.fig.body!==x.body))throw Error('Replacement missing '+x.type);const m=ms[0];return m.i;},x);
   if(!await page.evaluate(i=>window.__gm.combat().ensureFigure(i),idx))throw Error('Replacement load failed '+x.type);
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
 await page.waitForFunction(()=>window.__gm.life.buildingStatus().some(b=>b.id==='drunk_troll'&&b.status!=='loading'),{},{timeout:120000});const tavern=await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='drunk_troll'),r=g.life.buildingStatus().find(x=>x.id==='drunk_troll'),o=g.scene.getObjectByName(r.name);return {...r,visible:!!o?.visible,platform:!!o?.getObjectByName('ground')||!!o?.getObjectByName('ground_ground_0'),doorFree:!g.town.blocked(b.door.x,b.door.z,.35),centerBlocked:g.town.blocked(b.pos.x,b.pos.z,.35),plot:[g.town.city2.drunk_troll.w,g.town.city2.drunk_troll.d],southeast:b.pos.x>515&&b.pos.z>40,roadRadius:Math.hypot(b.door.x-515,b.door.z-40),approach:!!g.town.city2.drunk_troll.approach,facadeClickable:g.town.pickables.some(p=>p.parent===b.group&&p.userData.interact===b)};});if(tavern.status!=='ready'||!tavern.meshes||!tavern.visible||tavern.platform||!tavern.removed?.includes('ground')||Math.abs(tavern.baseY)>.001||!tavern.doorFree||!tavern.centerBlocked||!tavern.southeast||!tavern.approach||!tavern.facadeClickable||tavern.plot[0]!==22||tavern.plot[1]!==17||Math.max(tavern.size[0],tavern.size[2])<14||tavern.roadRadius<56||tavern.roadRadius>59)throw Error('Tavern exterior '+JSON.stringify(tavern));console.log('PASS original Drunk Troll exterior',JSON.stringify(tavern));
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='drunk_troll');g.teleport(b.door.x,b.door.z);g.pause(true);if(!g.life.building(b))throw Error('Drunk Troll entrance unavailable');});await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='drunk_troll',{},{timeout:20000});await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:15000});console.log('PASS Drunk Troll separate interior and exit');
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='dreyar_home');if(!b)throw Error('Dreyar residence absent');if(g.town.blocked(b.door.x,b.door.z,.35))throw Error('Residence entrance blocked');g.teleport(b.door.x,b.door.z);g.pause(true);});await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:dreyar_home');if(!(await page.locator('.nv-pop.on').innerText()).includes('Оселя лицаря Дреяра'))throw Error('Residence map search failed');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='dreyar_home');if(!g.life.building(b))throw Error('Residence entrance unavailable');});await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.decor?.[0]?.status==='ready',{},{timeout:120000,polling:300});const trophy=await page.evaluate(()=>window.__gm.life.interiorDetails());if(trophy.id!=='dreyar_home'||!trophy.standBlocked||trophy.decor[0].body!=='nm_review_dragon_trophy'||!trophy.decor[0].meshes||!trophy.decor[0].onStand)throw Error('Trophy interior '+JSON.stringify(trophy));console.log('PASS real dragon trophy in accessible knight residence',JSON.stringify(trophy));await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:15000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='medusa_palace');if(!b||g.town.blocked(b.door.x,b.door.z,.35))throw Error('Gorgon palace entrance unavailable');g.teleport(b.door.x,b.door.z);g.pause(true);});await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:medusa_palace');if(!(await page.locator('.nv-pop.on').innerText()).includes('Палац Медузи-Горгони'))throw Error('Gorgon palace map');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='medusa_palace');if(!g.life.building(b))throw Error('Gorgon palace interaction');});await page.waitForFunction(()=>{const i=window.__gm.life.interiorDetails();return i?.id==='medusa_palace'&&i.decor.length===2&&i.decor.every(x=>x.status==='ready');},{},{timeout:120000});const palace=await page.evaluate(()=>window.__gm.life.interiorDetails());if(!palace.decor.every(x=>x.id===x.body&&x.meshes)||!palace.decor.find(x=>x.id==='nm_review_medusa_minotaur_statue')?.onStand)throw Error('Gorgon palace assets '+JSON.stringify(palace));console.log('PASS Gorgon palace and original statue/resident',JSON.stringify(palace));await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:15000});
 const summonCheck=await page.evaluate(async()=>{
  const g=window.__gm,c=g.combat();g.pause(true);const old=g.P.cls,oldAtkCd=c.H.atkCd;
  g.P.cls='mage';c.recalc();c.fullHeal();g.ui.buildActions();await g.spawnHero();c.setTarget(null);
  // Use an existing live monster with a walkable approach instead of relying
  // on a patrol happening to stand near the fixed teleport coordinate.
  const candidates=c.monsters.filter(m=>!m.dead&&!m.dormant&&!m.passive&&!m.def.passive&&!m.def.aquatic&&!m.def.boss&&!m.horde&&!m.eventId&&m.x<2500&&Math.hypot(m.x,m.z)>75&&m.hp>0)
    .sort((a,b)=>Math.hypot(a.x,a.z-118)-Math.hypot(b.x,b.z-118)||a.i-b.i);
  let target=null,spot=null;
  for(const m of candidates){
   for(let i=0;i<16;i++){
    const a=i*Math.PI/8,dx=Math.cos(a),dz=Math.sin(a),x=m.x+dx*4.5,z=m.z+dz*4.5;
    if(Math.hypot(x,z)<=70||g.town.blocked(x,z,.45))continue;
    let clear=true;for(let r=.75;r<=4.5;r+=.25)if(g.town.blocked(m.x+dx*r,m.z+dz*r,.35)){clear=false;break;}
    if(clear){spot={x,z};break;}
   }
   if(spot&&await c.ensureFigure(m.i)){target=m;break;}
   spot=null;
  }
  if(!target)throw Error('No loaded live monster with a clear puppet approach');
  c.H.atkCd=30;g.teleport(spot.x,spot.z);g.sim(2,1/30);
  if(target.dead||target.fig.obj.visible===false||Math.hypot(target.x-g.agent.x,target.z-g.agent.z)>16)throw Error('Puppet fixture target not active '+target.i);
  const mp=c.H.mp;g.kd({code:'Digit4',preventDefault(){}});g.ku({code:'Digit4'});
  let spent=mp-c.H.mp;for(let k=0;k<160;k++){const before=c.H.mp;g.sim(1,1/30);spent=Math.max(spent,before-c.H.mp);if(spent>0&&c.summonedAllies().some(a=>a.kind==='puppet'))break;}
  return {old,oldAtkCd,targetId:target.i,mpSpent:spent,cd:c.H.cd.puppet};
 });if(!(summonCheck.mpSpent>0&&summonCheck.cd>0))throw Error('Puppet skill did not consume mana/cooldown '+JSON.stringify(summonCheck));
 await page.waitForFunction(()=>window.__gm.combat().summonedAllies().some(a=>a.body==='nm_review_puppet'),{},{timeout:120000});
 const puppet=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),a=c.summonedAllies().find(a=>a.kind==='puppet');let meshes=0;a.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:a.body,meshes,remaining:a.t,attached:a.obj.parent===g.scene,count:c.summonedAllies().length};});if(puppet.body!=='nm_review_puppet'||!puppet.meshes||!puppet.attached||puppet.count!==1||puppet.remaining<=0||puppet.remaining>25)throw Error('Puppet summon '+JSON.stringify(puppet));console.log('PASS puppet skill creates actual allied model',JSON.stringify(puppet));
 const active=await page.evaluate(({targetId,oldAtkCd})=>{
  const g=window.__gm,c=g.combat(),p=c.summonedAllies().find(a=>a.kind==='puppet'),m=c.monsters.find(m=>m.i===targetId);
  try{
   if(!m||!p||m.dead||m.dormant||!m.fig||m.fig.obj.visible===false||Math.hypot(m.x-g.agent.x,m.z-g.agent.z)>16)return {target:false,targetId,owner:[g.agent.x,g.agent.z],puppet:p&&[p.x,p.z],monster:m&&[m.x,m.z]};
   c.H.atkCd=30;c.setTarget(m);const hp=m.hp,hitsBefore=p.hits;
   if(c.H.target!==m)throw Error('Puppet fixture target rejected '+targetId);
   for(let k=0;k<240;k++){g.sim(1,1/30);if((c.summonedAllies()[0]?.hits||0)>hitsBefore)break;}
   return {target:true,targetId,hits:(c.summonedAllies()[0]?.hits||0)-hitsBefore,hpBefore:hp,hpAfter:m.hp,owner:[g.agent.x,g.agent.z],puppet:[c.summonedAllies()[0]?.x,c.summonedAllies()[0]?.z],monster:[m.x,m.z],visible:m.fig?.obj.visible,dead:m.dead};
  }finally{c.H.atkCd=oldAtkCd;c.setTarget(null);}
 },summonCheck);if(!active.target||!active.hits||active.hpAfter>=active.hpBefore)throw Error('Puppet combat '+JSON.stringify(active));console.log('PASS puppet deals real monster damage',JSON.stringify(active));
 const gone=await page.evaluate(async old=>{
  const g=window.__gm,c=g.combat();c.setTarget(null);g.teleport(0,0);g.sim(2,1/30);
  let remaining=c.summonedAllies().find(a=>a.kind==='puppet')?.t;
  if(c.H.dead||!(remaining>0))throw Error('Puppet removed before lifetime check');
  // Advance until just before expiry in the safe town, so hero death, a
  // class switch or a dungeon transition cannot masquerade as expiry.
  for(let k=0;k<300&&remaining>.12;k++){c.update(.1,k*.1);remaining=c.summonedAllies().find(a=>a.kind==='puppet')?.t;if(c.H.dead||!(remaining>0))throw Error('Puppet disappeared before expiration');}
  if(remaining>.12)throw Error('Puppet lifetime did not advance');
  c.update(remaining+.01,30);
  const gone=!c.H.dead&&c.summonedAllies().length===0&&!g.scene.getObjectByName('summon:puppet');
  g.P.cls=old;c.recalc();c.fullHeal();g.ui.buildActions();await g.spawnHero();g.pause(false);return gone;
 },summonCheck.old);if(!gone)throw Error('Expired puppet remains');console.log('PASS puppet expiry removes world model');
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.life.force({event:null});const d=g.life.demonStatus();if(d.monsters.length!==5||d.monsters.some(m=>!m.dead||!m.dormant)||d.glowing)throw Error('Dormant invasion '+JSON.stringify(d));g.teleport(d.marker[0]+3,d.marker[1]+3);g.life.force({event:'demon'});g.sim(18,1/30);});
 await page.waitForFunction(()=>window.__gm.life.demonStatus().status==='ready'&&window.__gm.combat().monsters.filter(m=>m.eventId==='demon').every(m=>m.fig),{},{timeout:180000,polling:300});
 const invasion=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),d=g.life.demonStatus();return {...d,actualMask:!!g.scene.getObjectByName('hannya:original-model'),maskBlocked:g.town.blocked(d.marker[0],d.marker[1],.3),figs:c.monsters.filter(m=>m.eventId==='demon').map(m=>({body:m.fig.body,visible:m.fig.obj.visible}))};});if(!invasion.active||!invasion.glowing||!invasion.actualMask||!invasion.maskBlocked||!invasion.meshes||invasion.monsters.some(m=>m.dead||m.dormant||m.hp<=0||Math.hypot(m.x,m.z-262)>34)||invasion.figs.some(m=>m.body!=='nm_mx_demon'||!m.visible))throw Error('Active demon invasion '+JSON.stringify(invasion));console.log('PASS demon invasion actual mask and five combatants',JSON.stringify(invasion));
 await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:hannya');if(!(await page.locator('.nv-pop.on').innerText()).includes('Маска Хання'))throw Error('Hannya map search');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 const stopped=await page.evaluate(()=>{const g=window.__gm,c=g.combat();g.life.force({event:null});g.sim(2,1/30);const d=g.life.demonStatus();const invisible=c.monsters.filter(m=>m.eventId==='demon').every(m=>!m.fig.obj.visible);g.life.force({event:undefined});g.pause(false);return !d.active&&!d.glowing&&d.monsters.every(m=>m.dead&&m.dormant)&&invisible;});if(!stopped)throw Error('Demon event not removed');console.log('PASS demon event closure, mask warning off and map discoverability');
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='minotaur_labyrinth');if(!b||g.town.blocked(b.door.x,b.door.z,.4))throw Error('Labyrinth entrance blocked');g.pause(true);g.teleport(b.door.x,b.door.z);g.sim(1,1/30);});
 await page.keyboard.press('m');await page.locator('.nv-map.on').waitFor({state:'visible'});await page.locator('[data-n=npc]').selectOption('landmark:minotaur_labyrinth');if(!(await page.locator('.nv-pop.on').innerText()).includes('Лабіринт мінотавра'))throw Error('Labyrinth map search');await page.locator('.nv-map.on [data-n=close]').click({timeout:60000});
 await page.evaluate(()=>{const g=window.__gm,b=g.town.interactives.find(b=>b.id==='minotaur_labyrinth');if(!g.life.building(b))throw Error('Labyrinth not enterable');});await page.waitForFunction(()=>window.__gm.life.interiorDetails()?.id==='minotaur_labyrinth',{},{timeout:20000});const labyrinth=await page.evaluate(()=>{const g=window.__gm;g.life.zoomInterior(3);g.sim(20,1/30);return g.life.interiorDetails();});if(!labyrinth.maze.blocked||labyrinth.maze.width!==200||labyrinth.maze.depth!==200||labyrinth.maze.cells!==625||labyrinth.maze.walls!==576||labyrinth.maze.route.length!==labyrinth.maze.distance+1||labyrinth.zoomTarget<=1||labyrinth.zoom<=1||labyrinth.encounters.length!==49||labyrinth.treasures.length!==12||!labyrinth.encounters.some(m=>m.type==='minotaur'&&m.maxHp===15000))throw Error('Labyrinth interior '+JSON.stringify(labyrinth));console.log('PASS real labyrinth entrance, collision, route and map',JSON.stringify(labyrinth));
 const mini=page.locator('.rp-mini');await mini.click({timeout:90000});await page.locator('.rp-mini.maze-expanded').waitFor({state:'visible'});await page.getByRole('button',{name:'Згорнути карту лабіринту'}).click({timeout:90000});if(await mini.evaluate(e=>e.classList.contains('maze-expanded')||e.width!==236))throw Error('Maze map close button failed');await mini.click({timeout:90000});await page.keyboard.press('m');if(await mini.evaluate(e=>e.classList.contains('maze-expanded')))throw Error('Maze map M close failed');await mini.click({timeout:90000});await mini.click({position:{x:120,y:120},timeout:90000});if(await mini.evaluate(e=>e.classList.contains('maze-expanded')))throw Error('Maze map destination did not collapse');console.log('PASS maze minimap expand, close button, M and route collapse');
 await page.evaluate(()=>{const g=window.__gm;g.P.reg=true;g.life.zoomInterior(1/3);g.life.mazeMapWalk(1,95);g.sim(50,1/30);});const moved=await page.evaluate(()=>window.__gm.life.interiorDetails().hero);if(Math.hypot(moved.x-1,moved.z-95)>.15||moved.moving)throw Error('Maze direct click stalled or reversed '+JSON.stringify(moved));console.log('PASS actual labyrinth direct destination and idle reset',JSON.stringify(moved));
 await page.waitForFunction(()=>{const g=window.__gm;g.sim(1,1/30);return g.life.interiorDetails().encounters.some(m=>m.loaded&&m.id==='guard-0');},{},{timeout:120000});
 const guard=await page.evaluate(()=>{const g=window.__gm,m=g.life.interiorDetails().encounters.find(m=>m.id==='guard-0');g.combat().H.hp=g.combat().D.maxHp;return m;});await page.evaluate(m=>{const g=window.__gm;g.life.mazeMapWalk(m.x,m.z);for(let i=0;i<600;i++){g.sim(1,1/30);if(Math.hypot(g.life.interiorDetails().hero.x-m.x,g.life.interiorDetails().hero.z-m.z)<5)break;}},guard);const mouseTarget=await page.evaluate(()=>window.__gm.life.mazeScreenPoint('guard-0'));if(!mouseTarget||mouseTarget.z<-1||mouseTarget.z>1)throw Error('Guard not in view');const hitElement=await page.evaluate(p=>document.elementFromPoint(p.x,p.y)?.tagName,mouseTarget);if(hitElement!=='CANVAS')throw Error('Maze attack click obstructed by '+hitElement);await page.mouse.click(mouseTarget.x,mouseTarget.y);const attackResult=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),before=g.life.interiorDetails(),guard=before.encounters.find(m=>m.id==='guard-0'),hp=c.H.hp,maxHp=c.D.maxHp,atk=c.D.atk;try{if(before.targetEnemy!==guard.id)throw Error('Real mouse click did not select enemy '+JSON.stringify(before.targetEnemy));c.D.maxHp=100000;c.H.hp=100000;c.D.atk=Math.max(atk,1000);g.sim(150,1/30);const after=g.life.interiorDetails();return {hpBefore:guard.hp,hpAfter:after.encounters.find(m=>m.id===guard.id).hp,hero:after.hero};}finally{c.D.maxHp=maxHp;c.H.hp=Math.min(hp,maxHp);c.D.atk=atk;}});if(attackResult.hpAfter>=attackResult.hpBefore)throw Error('Maze mouse autoattack failed '+JSON.stringify(attackResult));console.log('PASS real mouse attack after arrival',JSON.stringify(attackResult));const mapOpen=await page.locator('.maze-expanded').count();await page.keyboard.press('Escape');if(mapOpen)await page.keyboard.press('Escape');await page.waitForFunction(()=>!window.__gm.life.inInterior(),{},{timeout:60000,polling:100}).catch(async e=>{console.log('MAZE EXIT DIAGNOSTICS',await page.evaluate(()=>({inside:window.__gm.life.inInterior(),interior:window.__gm.life.interiorDetails()?.id,leaving:window.__gm.life.interiorDetails()?.leaving,focus:document.activeElement?.tagName})));throw e;});console.log('PASS actual labyrinth exit');await page.evaluate(()=>window.__gm.pause(false));
 const earlier=await page.evaluate(()=>{const g=window.__gm,ms=g.combat().monsters;return {monsters:['nm_lich','nm_dwarf_adv','nm_mx_uriel','nm_priest','nm_mx_prisoner','nm_mx_survivor','nm_mx_skelzombie'].map(id=>[id,ms.some(m=>m.def?.fig?.body===id)]),pirate:!!g.npcs.find(n=>n.def.id==='r_pirate'),fenrir:ms.some(m=>m.def?.fig?.body==='nm_alpha_wolf'&&m.def?.calamity)};});
 if(!earlier.pirate||!earlier.fenrir||earlier.monsters.some(m=>!m[1]))throw Error('Earlier roster missing '+JSON.stringify(earlier));console.log('PASS earlier roster presence',JSON.stringify(earlier));
 const parasite=await page.evaluate(()=>{const g=window.__gm,m=g.combat().monsters.find(m=>m.type==='parasite');return {name:m?.def?.n,body:m?.def?.fig?.body,undead:m?.def?.undead};});if(parasite.name!=='Зомбі-паразит'||parasite.body!=='nm_mx_parasite'||!parasite.undead)throw Error('Zombie parasite review '+JSON.stringify(parasite));console.log('PASS zombie parasite identity',JSON.stringify(parasite));
 if(errors.length)throw Error('Game errors: '+errors.join('; '));
 console.log('PASS actual game reviewed models '+(TOYS.length+REVIEW_STATUES.length+REVIEW_NPCS.length+REVIEW_CREATURES.length+REVIEW_EQUIPMENT.length+REVIEW_RELICS.length+REVIEW_HEROES.length+REVIEW_SUMMONS.length+REVIEW_INTERIOR_DECOR.length+REVIEW_EVENTS.length));
}catch(e){console.error('FAIL',String(e));console.log('DIAGNOSTICS',await page.evaluate(()=>({ready:window.__gm?.isReady(),event:window.__gm?.life.state().EV,npcs:window.__gm?.npcs.filter(n=>n.reviewLoadAttempted||n.def.event).map(n=>({id:n.def.id,loaded:!!n.inst,eventActive:n.eventActive,error:n.reviewLoadError})),statues:window.__gm?.life.statueStatus(),error:document.querySelector('#error')?.textContent})).catch(()=>null));throw e;}finally{await browser.close();server.close();}
