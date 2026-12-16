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
 let active=null,key=null,shot=null,rate=1;
 const fading=new Map(),gait=n=>n==='AsteriusWalk'||n==='AsteriusRun';
 function clear(){mixer.stopAllAction();fading.clear();active=null;key=null;shot=null;rate=1;}
 function loop(name,dt,moving,{speed=1,fade=.18}={}){
  dt=Number.isFinite(dt)?Math.max(0,dt):0;
  // Explicit Idle is important during the boss's charge warning, even
  // when the combat scheduler calls update(dt,true).
  const selected=asteriusClipName(moving&&['Walk','Run'].includes(name)?name:'Idle');
  const requested=gait(selected)&&Number.isFinite(speed)?Math.max(.15,Math.min(3,speed)):1;
  if(key!==selected||shot){
   const previous=active,previousKey=key,wasShot=!!shot;
   const phase=previous&&gait(previousKey)&&gait(selected)?(previous.time/previous.getClip().duration)%1:0;
   if(wasShot)clear();
   shot=null;key=selected;
   active=mixer.clipAction(byName.get(selected)).reset().setLoop(LoopRepeat,Infinity);
   fading.delete(active);active.clampWhenFinished=false;active.paused=false;active.setEffectiveWeight(1).setEffectiveTimeScale(1).play();
   active.time=phase*active.getClip().duration;
   const blend=Number.isFinite(fade)?Math.max(0,Math.min(.5,fade)):.18;
   if(previous&&previous!==active&&!wasShot){
    if(blend>0){previous.fadeOut(blend);active.fadeIn(blend);fading.set(previous,mixer.time+blend);}
    else previous.stop();
   }
   if(!previous||wasShot)rate=requested;
  }
  rate+=(requested-rate)*(1-Math.exp(-dt*14));
  active.setEffectiveTimeScale(rate);
  mixer.update(dt);
  for(const [action,until] of fading)if(mixer.time>=until){if(action!==active)action.stop();fading.delete(action);}
 }
 function sampleShot(a){
  const selected=asteriusClipName(a.name);
  if(shot!==a){clear();shot=a;key=selected;active=mixer.clipAction(byName.get(selected)).reset().setLoop(LoopOnce,1);active.clampWhenFinished=true;active.setEffectiveWeight(1).setEffectiveTimeScale(1).play();active.paused=true;}
  active.time=asteriusShotTime(a.t/a.dur,a.hitAt/a.dur,selected,active.getClip().duration);mixer.update(0);
 }
 return {mixer,loop,sampleShot,reset:clear,current:()=>key,phase:()=>active?active.time/active.getClip().duration:0,rate:()=>rate};
}
