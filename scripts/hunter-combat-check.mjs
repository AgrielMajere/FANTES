import {stageCombatFixture} from './combat-fixture.mjs';
import {HUNTER_ENGINE_BODY,HUNTER_ENGINE_CLIPS,HUNTER_IMPACT,HUNTER_BOLT_SOCKET} from '../src/hunter-preview.mjs';

// Real world combat, no manufactured target or damage. The public candidate
// stays locked because archer is not currently a public base-class option.
export async function checkHunterCombat(page){
 const setup=await page.evaluate(async socketName=>{
  const g=window.__gm,c=g.combat();g.pause(true);
  const old={cls:g.P.cls,reg:g.P.reg,cd:c.H.atkCd};
  g.P.cls='archer';g.P.reg=true;c.recalc();c.fullHeal();g.ui.buildActions();await g.testHunterAppearance(true);
  const h=g.heroModel(),bones=new Set();h.obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});
  const clips=['Idle','Walk','Run','Bow','Aim','Hit','Death','Cheer'].map(n=>[n,h.reviewPlay('game:'+n)?.getClip?.().name||null]);h.resetPilotMotion();
  const source=h.obj.getObjectByName(socketName);
  return {old,body:h.body,bones:bones.size,clips,source:source?.parent?.name,duplicate:!!h.attached.right||!!h.attached.left,arrow:typeof h.arrowOrigin==='function'};
 },HUNTER_BOLT_SOCKET);
 if(setup.body!==HUNTER_ENGINE_BODY||setup.bones!==22||setup.source!=='RightHand'||setup.duplicate||!setup.arrow||setup.clips.some(([k,v])=>v!==HUNTER_ENGINE_CLIPS[k]))throw Error('Hunter native controller '+JSON.stringify(setup));
 console.log('PASS hunter native controller',JSON.stringify(setup));
 try{
  for(const spec of [{id:'basic',idx:-1,anim:'Bow',cost:0,cd:0,count:1},{id:'aimed',idx:0,anim:'Bow',cost:8,cd:5,count:1},{id:'volley',idx:1,anim:'Bow',cost:16,cd:10,count:2},{id:'hawk',idx:2,anim:'Cheer',cost:14,cd:22,count:0}]){
   const fixture=await page.evaluate(stageCombatFixture,{count:Math.max(1,spec.count),origin:[0,118]});
   const evidence=await page.evaluate(async ({ids,spec})=>{
    const g=window.__gm,c=g.combat(),h=g.heroModel(),m=c.monsters.find(m=>m.i===ids[0]);
    h.resetPilotMotion();c.H.atkCd=30;c.H.cd[spec.id]=0;c.setTarget(spec.count?m:null);
    if(spec.count&&(c.H.target!==m||m.dead||!m.fig?.obj.visible))throw Error('Hunter target invalid');
    const mp=c.H.mp,dt=1/30,shots=[],emissions=[],bolts=[],before=new Map();let elapsed=0,early=false,unlockedEarly=false,expected=[];
    const oneShot=h.oneShot,origin=h.arrowOrigin,add=g.scene.add;
    const p={x:g.agent.x,z:g.agent.z};
    h.arrowOrigin=()=>{const point=origin(),root=h.obj.getWorldPosition(new g.T3.Vector3());emissions.push({point:point.toArray(),relative:point.clone().sub(root).toArray(),at:elapsed,distance:point.distanceTo(root)});return point;};
    g.scene.add=function(...objects){for(const o of objects)if(o.name==='fantes-crossbow-bolt')bolts.push({point:o.position.toArray(),at:elapsed,length:o.children[0]?.geometry?.parameters?.height,hit:shots[0]?.hitCount});return add.apply(this,objects);};
    h.oneShot=(name,o={})=>{if(name!==spec.anim)return oneShot(name,o);const r={name,start:elapsed,hitCount:0,doneCount:0,hitAt:null,duration:0};shots.push(r);
     r.duration=oneShot(name,{...o,onHit:()=>{r.hitCount++;r.hitAt=elapsed-r.start;
      const targets=spec.id==='volley'?c.monsters.filter(mm=>!mm.dead&&mm.fig&&Math.hypot(mm.x-p.x,mm.z-p.z)<18).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z)).slice(0,4):spec.count?[m]:[];
      expected=targets.map(t=>t.i);targets.forEach(t=>before.set(t.i,t.hp));o.onHit?.();},onDone:()=>{r.doneCount++;o.onDone?.();}});return r.duration;};
    try{
     const hp=m.hp;
     if(spec.idx===-1){c.H.atkCd=0;for(let i=0;i<30&&!shots.length;i++){elapsed+=dt;g.sim(1,dt);}}
     else{const code='Digit'+(spec.idx+1);g.kd({code,preventDefault(){}});g.ku({code});}
     const spent=mp-c.H.mp,cooldown=c.H.cd[spec.id]||0,shot=shots[0];c.setTarget(null);c.H.atkCd=30;
     if(!shot||!(shot.duration>0))throw Error('No actual hunter shot '+spec.id);
     for(let i=0;i<210;i++){
      elapsed+=dt;g.sim(1,dt);
      if(spec.id==='volley')await new Promise(r=>setTimeout(r,20));
      if(spec.count&&m.hp<hp&&!shot.hitCount)early=true;
      if(shot.doneCount===0&&elapsed-shot.start<shot.duration&&!h.busy()&&!c.H.dead)unlockedEarly=true;
      if(shot.doneCount===1&&(spec.count===0||expected.length&&bolts.length===expected.length&&expected.every(id=>c.monsters.find(t=>t.i===id)?.hp<before.get(id))))break;
     }
     return {id:spec.id,spent,cooldown,early,unlockedEarly,dead:c.H.dead,expected,damage:expected.map(id=>before.get(id)-c.monsters.find(t=>t.i===id)?.hp),shots:shots.length,shot,emissions,bolts,buff:c.H.buffs.some(b=>b.id==='hawk')};
    }finally{h.oneShot=oneShot;h.arrowOrigin=origin;g.scene.add=add;c.setTarget(null);}
   },{ids:fixture.ids,spec});
   const e=evidence,r=e.shot,expectedCount=spec.count?e.expected.length:0;
   if(e.dead||e.early||e.unlockedEarly||e.shots!==1||r.hitCount!==1||r.doneCount!==1||Math.abs(r.hitAt/r.duration-HUNTER_IMPACT[spec.anim])>.07||Math.abs(e.spent-spec.cost)>.01||e.cooldown<spec.cd-.01||e.emissions.length!==(spec.count?1:0)||e.bolts.length!==expectedCount||expectedCount<spec.count||e.damage.some(n=>!(n>0))||e.emissions.some(x=>!x.point.every(Number.isFinite)||x.distance>2||x.relative[1]<.2||x.relative[1]>1.4)||e.bolts.some(x=>x.hit!==1||Math.abs(x.length-.44)>.001||x.point.some((v,i)=>Math.abs(v-e.emissions[0].point[i])>1e-5))||(spec.id==='hawk'&&!e.buff))throw Error('Hunter live combat '+JSON.stringify(e));
   console.log('PASS hunter native combat',JSON.stringify(e));
  }
 }finally{
  await page.evaluate(async old=>{const g=window.__gm,c=g.combat();g.pause(true);c.setTarget(null);g.teleport(0,0);g.sim(2,1/30);g.P.cls=old.cls;g.P.reg=old.reg;c.recalc();c.fullHeal();c.H.atkCd=old.cd;g.ui.buildActions();await g.spawnHero();g.pause(false);},setup.old);
 }
}
