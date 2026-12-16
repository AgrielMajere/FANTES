import {AnimationMixer,LoopRepeat,LoopOnce} from 'three';
export const ASTERIUS_NATIVE={Idle:'AsteriusIdle',Walk:'AsteriusWalk',Run:'AsteriusRun',Attack1H:'AsteriusAttack',Slam:'AsteriusSlam',Hit:'AsteriusHit',Death:'PilotDeath'};
export function asteriusClipName(name){return ASTERIUS_NATIVE[name]||(/Death/i.test(name)?ASTERIUS_NATIVE.Death:/Hit/i.test(name)?ASTERIUS_NATIVE.Hit:/Attack|Slash|Slice|Stab|Spin|Punch/i.test(name)?ASTERIUS_NATIVE.Attack1H:ASTERIUS_NATIVE.Idle);}
export function asteriusShotTime(progress,hitFraction,clipName,duration){
 const p=Math.max(0,Math.min(1,progress));
 if(clipName!=='AsteriusAttack'&&clipName!=='AsteriusSlam')return p*duration;
 const h=Math.max(.08,Math.min(.99,hitFraction)),target=clipName==='AsteriusSlam'?1.25/1.63:.42;
 return duration*(p<=h?target*p/h:target+(1-target)*(p-h)/(1-h));
}
// Each instance has its own cloned skeleton, mixer, action and clock.
// Shots sample the original keyframes at the gameplay impact fraction;
// no root motion may move the authoritative actor or duplicate damage.
export function createAsteriusMotion(model,clips){
 const mixer=new AnimationMixer(model),byName=new Map(clips.map(c=>[c.name,c]));
 if(Object.values(ASTERIUS_NATIVE).some(n=>!byName.has(n)))throw Error('Missing Asterius native animation');
 let active=null,key=null,shot=null;
 function loop(name,dt,moving){
  const selected=asteriusClipName(moving?(name==='Run'?'Run':'Walk'):'Idle');
  if(key!==selected||shot){
   const previous=active,wasShot=!!shot;shot=null;key=selected;
   if(wasShot)mixer.stopAllAction();
   active=mixer.clipAction(byName.get(selected)).reset().setLoop(LoopRepeat,Infinity);active.clampWhenFinished=false;active.paused=false;active.setEffectiveWeight(1).setEffectiveTimeScale(1).play();
   if(previous&&previous!==active&&!wasShot){previous.fadeOut(.18);active.fadeIn(.18);}
  }
  mixer.update(Math.max(0,dt));
 }
 function sampleShot(a){
  const selected=asteriusClipName(a.name);
  if(shot!==a){mixer.stopAllAction();shot=a;key=selected;active=mixer.clipAction(byName.get(selected)).reset().setLoop(LoopOnce,1);active.clampWhenFinished=true;active.setEffectiveWeight(1).setEffectiveTimeScale(1).play();active.paused=true;}
  active.time=asteriusShotTime(a.t/a.dur,a.hitAt/a.dur,selected,active.getClip().duration);mixer.update(0);
 }
 return {mixer,loop,sampleShot,reset(){mixer.stopAllAction();active=null;key=null;shot=null;},current:()=>key};
}
