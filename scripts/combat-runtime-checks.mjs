import {stageCombatFixture} from './combat-fixture.mjs';
import {SORCERESS_PREVIEW,SORCERESS_ENGINE_BODY,SORCERESS_ENGINE_CLIPS,SORCERESS_IMPACT,SORCERESS_STAFF_SOCKET} from '../src/sorceress-preview.mjs';
import {APPRENTICE_STAFF_SOCKET,APPRENTICE_PREVIEW,APPRENTICE_ENGINE_BODY,APPRENTICE_ENGINE_CLIPS,APPRENTICE_IMPACT} from '../src/apprentice-preview.mjs';

// Actual keyboard skill and model lifecycle, isolated from unrelated NPC
// attacks and all other runtime scenarios.
export async function checkPuppet(page){
 const setup=await page.evaluate(async()=>{
  const g=window.__gm,c=g.combat();g.pause(true);
  const old=g.P.cls,reg=g.P.reg,oldAtkCd=c.H.atkCd;
  g.P.cls='mage';g.P.reg=true;c.recalc();c.fullHeal();g.ui.buildActions();await g.spawnHero();
  return {old,reg,oldAtkCd};
 });
 const fixture=await page.evaluate(stageCombatFixture,{count:1,origin:[0,118]});
 const summonCheck=await page.evaluate(({ids})=>{
  const g=window.__gm,c=g.combat(),m=c.monsters.find(m=>m.i===ids[0]);c.setTarget(null);c.H.queued=null;c.H.atkCd=30;
  const hp=m.hp,mp=c.H.mp;g.kd({code:'Digit4',preventDefault(){}});g.ku({code:'Digit4'});
  let spent=mp-c.H.mp;for(let k=0;k<160;k++){const before=c.H.mp;g.sim(1,1/30);spent=Math.max(spent,before-c.H.mp);if(spent>0&&c.summonedAllies().some(a=>a.kind==='puppet'))break;}
  return {targetId:m.i,hp,mpSpent:spent,cd:c.H.cd.puppet};
 },fixture);if(!(summonCheck.mpSpent>0&&summonCheck.cd>0))throw Error('Puppet skill did not consume mana/cooldown '+JSON.stringify(summonCheck));
 await page.waitForFunction(()=>window.__gm.combat().summonedAllies().some(a=>a.body==='nm_review_puppet'),{},{timeout:120000});
 const puppet=await page.evaluate(()=>{const g=window.__gm,c=g.combat(),a=c.summonedAllies().find(a=>a.kind==='puppet');let meshes=0;a.obj.traverse(o=>{if(o.isMesh)meshes++;});return {body:a.body,meshes,remaining:a.t,attached:a.obj.parent===g.scene,count:c.summonedAllies().length};});if(puppet.body!=='nm_review_puppet'||!puppet.meshes||!puppet.attached||puppet.count!==1||puppet.remaining<=0||puppet.remaining>25)throw Error('Puppet summon '+JSON.stringify(puppet));console.log('PASS puppet skill creates actual allied model',JSON.stringify(puppet));

 const active=await page.evaluate(({targetId,hp})=>{
  const g=window.__gm,c=g.combat(),p=c.summonedAllies().find(a=>a.kind==='puppet'),m=c.monsters.find(m=>m.i===targetId);
  const diagnostic=()=>({id:m?.i,type:m?.type,hp:m?.hp,dead:m?.dead,dormant:m?.dormant,visible:m?.fig?.obj.visible,owner:[g.agent.x,g.agent.z],puppet:p&&[p.x,p.z],monster:m&&[m.x,m.z],host:c.isHost(),heroDead:c.H.dead,npcs:g.npcs.filter(n=>n.def.adv).map(n=>[n.def.id,m?Math.hypot(n.a.x-m.x,n.a.z-m.z):null])});
  if(!m||!p||m.dead||m.dormant||!m.fig||m.fig.obj.visible===false||Math.hypot(m.x-g.agent.x,m.z-g.agent.z)>16||m.hp<hp||p.hits||!c.isHost())throw Error('Puppet fixture changed before isolated impact '+JSON.stringify(diagnostic()));
  c.H.atkCd=30;c.setTarget(m);const before=m.hp,hitsBefore=p.hits;
  if(c.H.target!==m)throw Error('Puppet fixture target rejected '+JSON.stringify(diagnostic()));
  try{for(let k=0;k<240;k++){g.sim(1,1/30);if((c.summonedAllies()[0]?.hits||0)>hitsBefore)break;}}
  finally{c.setTarget(null);}
  return {...diagnostic(),hits:(c.summonedAllies()[0]?.hits||0)-hitsBefore,hpBefore:before,hpAfter:m.hp};
 },summonCheck);if(active.heroDead||!active.hits||active.hpAfter>=active.hpBefore)throw Error('Puppet combat '+JSON.stringify(active));console.log('PASS puppet deals independent real monster damage',JSON.stringify(active));
 const gone=await page.evaluate(async setup=>{
  const g=window.__gm,c=g.combat();c.setTarget(null);g.teleport(0,0);g.sim(2,1/30);
  let remaining=c.summonedAllies().find(a=>a.kind==='puppet')?.t;
  if(c.H.dead||!(remaining>0))throw Error('Puppet removed before lifetime check');
  for(let k=0;k<300&&remaining>.12;k++){c.update(.1,k*.1);remaining=c.summonedAllies().find(a=>a.kind==='puppet')?.t;if(c.H.dead||!(remaining>0))throw Error('Puppet disappeared before expiration');}
  if(remaining>.12)throw Error('Puppet lifetime did not advance');
  c.update(remaining+.01,30);
  const gone=!c.H.dead&&c.summonedAllies().length===0&&!g.scene.getObjectByName('summon:puppet');
  g.P.cls=setup.old;g.P.reg=setup.reg;c.recalc();c.fullHeal();c.H.atkCd=setup.oldAtkCd;g.ui.buildActions();await g.spawnHero();g.pause(false);return gone;
 },setup);if(!gone)throw Error('Expired puppet remains');console.log('PASS puppet expiry removes world model');
}

export async function checkCursor(page){
 const cursorAsset=await page.evaluate(async()=>{const img=new Image();img.src='./cursors/fantes-sprite.webp';await img.decode();return [img.naturalWidth,img.naturalHeight];});
 if(cursorAsset.join('x')!=='288x96')throw Error('Invalid cursor sprite '+cursorAsset);
 // Choose a real uncovered canvas point; the preceding UI transitions may
 // leave interactive panels elsewhere on this same viewport.
 const point=await page.evaluate(()=>{const canvas=window.__gm.renderer.domElement,r=canvas.getBoundingClientRect();for(const fy of [.4,.5,.3,.6,.25,.7])for(const fx of [.48,.55,.4,.65,.3,.75,.2,.8]){const x=Math.round(r.left+r.width*fx),y=Math.round(r.top+r.height*fy);if(document.elementFromPoint(x,y)===canvas)return {x,y};}return null;});
 if(!point)throw Error('No exposed world canvas for cursor test');
 const active=async expected=>page.waitForFunction(expected=>{const g=window.__gm,c=g.renderer.domElement,e=g.cursor.element;return e.classList.contains('on')===expected&&c.classList.contains('fantes-cursor-active')===expected;},expected,{timeout:20000,polling:100});
 await page.mouse.move(point.x,point.y);await active(true);
 // A HUD/modal can cover a stationary pointer. It must regain a world cursor
 // after the cover closes, without requiring a second artificial mouse move.
 await page.evaluate(({x,y})=>{const e=document.createElement('div');e.id='cursor-test-cover';e.style.cssText='position:fixed;z-index:2147483646;pointer-events:auto;width:60px;height:60px;left:'+(x-30)+'px;top:'+(y-30)+'px';document.body.append(e);},point);
 await active(false);await page.evaluate(()=>document.querySelector('#cursor-test-cover').remove());await active(true);
 const hudButton=page.locator('.fantes-hud [data-gm=hero]');await hudButton.hover({timeout:30000});await active(false);
 await page.mouse.move(point.x,point.y);await active(true);
 console.log('PASS RPG cursor sprite, native HUD behavior and recovery after stationary overlay');
}

export async function checkTargeting(page){
 const pair=await page.evaluate(stageCombatFixture,{count:2,origin:[0,118]});console.log('PASS isolated real combat pair',JSON.stringify(pair.state));
 const combat=await page.evaluate(()=>{const g=window.__gm,c=g.combat();g.pause(true);c.setTarget(null);c.cycleTarget();const first=c.H.target;if(!first)return {first:null};c.cycleTarget();const second=c.H.target;g.camera.updateMatrixWorld(true);const r=g.renderer.domElement.getBoundingClientRect(),v=new g.T3.Vector3(second.x,second.fig.obj.position.y+second.fig.height*.5,second.z).project(g.camera);const px=r.left+(v.x*.5+.5)*r.width,py=r.top+(.5-v.y*.5)*r.height,picked=g.pickTarget(px,py),priorReg=g.P.reg;let combatCursor,guestCursor;try{g.P.reg=true;combatCursor=g.cursorAt(px,py);g.P.reg=false;guestCursor=g.cursorAt(px,py);}finally{g.P.reg=priorReg;}g.kd({code:'KeyW',preventDefault(){}});g.sim(1,1/60);g.ku({code:'KeyW'});const retained=c.H.target===second;const result={first:first.i,second:second.i,picked:picked?.i??null,retained,combatCursor,guestCursor,cls:g.P.cls,dead:c.H.dead};c.setTarget(null);g.pause(false);return result;});
 if(combat.first==null||combat.second==null||combat.first===combat.second||!combat.retained)throw Error('Combat target cycle/lock failed: '+JSON.stringify(combat));
 if(combat.picked==null)throw Error('Combat screen selection failed: '+JSON.stringify(combat));
 if(combat.cls!=='warrior'||combat.dead||combat.combatCursor!=='melee'||combat.guestCursor!=='blocked')throw Error('Combat cursor target feedback failed: '+JSON.stringify(combat));
 console.log('PASS combat target switching, screen picking and movement retention',combat);
}

// Pilot exercises the actual game keyboard, native mixer, combat calculation,
// mana/cooldown, staff source and completion, including the persistent public hero.
export function checkApprenticeCombat(page,{playable=false}={}){
 return checkNativeMageCombat(page,{label:'apprentice',body:playable?APPRENTICE_PREVIEW.body:APPRENTICE_ENGINE_BODY,switcher:'testApprenticeAppearance',clips:APPRENTICE_ENGINE_CLIPS,impact:APPRENTICE_IMPACT,socket:APPRENTICE_STAFF_SOCKET,playable});
}
export function checkSorceressCombat(page,{playable=false}={}){
 return checkNativeMageCombat(page,{label:'sorceress',body:playable?SORCERESS_PREVIEW.body:SORCERESS_ENGINE_BODY,switcher:'testSorceressAppearance',clips:SORCERESS_ENGINE_CLIPS,impact:SORCERESS_IMPACT,socket:SORCERESS_STAFF_SOCKET,playable});
}
async function checkNativeMageCombat(page,{label,body,switcher,clips,impact,socket,playable}){
 const setup=await page.evaluate(async ({playable,switcher,socket})=>{
  const g=window.__gm,c=g.combat();g.pause(true);const old={cls:g.P.cls,reg:g.P.reg,atkCd:c.H.atkCd};
  if(playable){if(g.P.cls!=='mage'||!g.P.reg)throw Error('Persistent hero did not enter as a registered mage');}
  else{g.P.cls='mage';g.P.reg=true;c.recalc();c.fullHeal();g.ui.buildActions();await g[switcher](true);}
  const h=g.heroModel(),bones=new Set();h.obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});
  const clips=['Idle','Walk','Run','Cast','CastLong','Hit','Death'].map(n=>[n,h.reviewPlay('game:'+n)?.getClip?.().name||null]);h.resetPilotMotion();
  return {old,body:h.body,bones:bones.size,duplicateStaff:!!h.attached.right||!!h.attached.left,source:typeof h.spellOrigin==='function',parent:h.obj.getObjectByName(socket)?.parent?.name,clips};
 },{playable,switcher,socket});
 if(setup.body!==body||setup.bones!==22||setup.duplicateStaff||!setup.source||setup.parent!=='RightHand'||setup.clips.some(([name,clip])=>clip!==clips[name]))throw Error(label+' native controller '+JSON.stringify(setup));
 console.log('PASS '+label+' actual native skeleton and seven mapped clips',JSON.stringify(setup));
 try{
  for(const spec of [{idx:-1,id:'basic',anim:'Cast',cost:0,cd:0,emissions:1},{idx:0,id:'fireball',anim:'Cast',cost:12,cd:4,emissions:1},{idx:1,id:'frost',anim:'Cast',cost:10,cd:6,emissions:1},{idx:2,id:'meteor',anim:'CastLong',cost:30,cd:16,emissions:0}]){
   const fixture=await page.evaluate(stageCombatFixture,{count:1,origin:[0,118]});
   const evidence=await page.evaluate(({ids,spec})=>{
    const g=window.__gm,c=g.combat(),h=g.heroModel(),m=c.monsters.find(m=>m.i===ids[0]);h.resetPilotMotion();c.H.atkCd=30;c.H.cd[spec.id]=0;c.setTarget(m);
    if(c.H.target!==m||m.dead||!m.fig?.obj.visible)throw Error('Native spell target invalid '+m?.i);
    const hp=m.hp,mp=c.H.mp,dt=1/30,shots=[],emissions=[],projectiles=[];let elapsed=0,firstDamage=null,early=false,unlockedEarly=false;
    const oneShot=h.oneShot,origin=h.spellOrigin,add=g.scene.add;
    h.spellOrigin=()=>{const point=origin(),root=h.obj.getWorldPosition(new g.T3.Vector3());emissions.push({point:point.toArray(),relative:point.clone().sub(root).toArray(),distance:point.distanceTo(root)});return point;};
    g.scene.add=function(...objects){for(const o of objects){const emission=emissions.at(-1);if(emission&&o.isGroup&&o.children.some(x=>x.isSprite)&&o.children.some(x=>x.geometry?.type==='SphereGeometry')&&o.position.toArray().every((v,i)=>Math.abs(v-emission.point[i])<=1e-5))projectiles.push(o.position.toArray());}return add.apply(this,objects);};
    h.oneShot=(name,o={})=>{if(name!==spec.anim)return oneShot(name,o);const r={name,start:elapsed,hitCount:0,doneCount:0,hitAt:null,duration:0};shots.push(r);r.duration=oneShot(name,{...o,onHit:()=>{r.hitCount++;r.hitAt=elapsed-r.start;o.onHit?.();},onDone:()=>{r.doneCount++;o.onDone?.();}});return r.duration;};
    try{
     if(spec.idx===-1){c.H.atkCd=0;for(let i=0;i<30&&!shots.length;i++){elapsed+=dt;g.sim(1,dt);}}
     else{const code='Digit'+(spec.idx+1);g.kd({code,preventDefault(){}});g.ku({code});}
     const spent=mp-c.H.mp,cooldown=c.H.cd[spec.id]||0,shot=shots[0];c.setTarget(null);c.H.atkCd=30;
     if(!shot||!(shot.duration>0))throw Error('No actual native spell animation '+spec.id);
     for(let i=0;i<180;i++){elapsed+=dt;g.sim(1,dt);if(shot.doneCount===0&&elapsed-shot.start<shot.duration&&!h.busy()&&!c.H.dead)unlockedEarly=true;if(m.hp<hp&&firstDamage===null){firstDamage=elapsed-shot.start;early=shot.hitCount===0;}if(firstDamage!==null&&shot.doneCount===1)break;}
     return {id:spec.id,target:m.i,spent,cooldown,damage:hp-m.hp,firstDamage,early,unlockedEarly,dead:c.H.dead,shots:shots.length,shot,emissions,projectiles};
    }finally{h.oneShot=oneShot;h.spellOrigin=origin;g.scene.add=add;c.setTarget(null);}
   },{ids:fixture.ids,spec});
   const r=evidence.shot;
   if(evidence.dead||evidence.shots!==1||r.hitCount!==1||r.doneCount!==1||evidence.early||evidence.unlockedEarly||evidence.damage<=0||evidence.firstDamage===null||Math.abs(r.hitAt/r.duration-impact[spec.anim])>.06||Math.abs(evidence.spent-spec.cost)>.01||evidence.cooldown<spec.cd-.01||evidence.emissions.length!==spec.emissions||evidence.projectiles.length!==spec.emissions||evidence.emissions.some(e=>!e.point.every(Number.isFinite)||e.distance>2.2||e.relative[1]<1||e.relative[1]>2.2))throw Error(label+' live spell audit '+JSON.stringify(evidence));
   console.log('PASS '+label+' native spell',JSON.stringify(evidence));
  }
 }finally{
  await page.evaluate(async old=>{const g=window.__gm,c=g.combat();g.pause(true);c.setTarget(null);g.teleport(0,0);g.sim(2,1/30);g.P.cls=old.cls;g.P.reg=old.reg;c.recalc();c.fullHeal();c.H.atkCd=old.atkCd;g.ui.buildActions();await g.spawnHero();g.pause(false);},setup.old);
 }
 console.log('PASS '+label+' native basic attack, fireball, frost, meteor and staff emission',playable?'persistent public hero':'test appearance');
}
