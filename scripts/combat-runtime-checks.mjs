import {stageCombatFixture} from './combat-fixture.mjs';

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
