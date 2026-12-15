import {Quaternion,QuaternionKeyframeTrack,AnimationClip,Vector3} from 'three';
import {handDigitBones} from './retarget.js';
// Only complete native digit chains are adapted. Use measured native poses,
// never make up a new skeleton or alter the original hand geometry.
export function fillHeroFingerTracks(clip,root,nativeClips,action){
 if(!clip||!(clip.duration>0))return clip;
 const native=nativeClips.find(c=>/^walk$/i.test(c.name))||nativeClips.find(c=>/^run$/i.test(c.name));
 if(!native)return clip;
 const tracks=clip.tracks.slice(),names=new Set(tracks.map(t=>t.name)),added=[];
 for(const side of ['Left','Right']){
  const digits=handDigitBones(root,side);if(digits.size!==15)continue;
  for(const [key,b] of digits){
   const name=b.name+'.quaternion';if(names.has(name))continue;
   const t=native.tracks.find(t=>t.name===name);if(!t||t.getValueSize()!==4)continue;
   const rest=b.quaternion.clone().normalize(),it=t.createInterpolant(),poses=[];
   for(let i=0;i<17;i++){const a=Array.from(it.evaluate(native.duration*i/16));if(!a.every(Number.isFinite)||Math.hypot(...a)<1e-6)continue;const q=new Quaternion(...a).normalize();if(rest.angleTo(q)<1.9)poses.push(q);}
   if(!poses.length)continue;
   // Select an observed relaxed/curled native pose by magnitude of the
   // original local rotation. Keep the terminal pose stable for Death/Hit.
   poses.sort((a,b)=>rest.angleTo(a)-rest.angleTo(b));
   const relaxed=poses[Math.floor((poses.length-1)*.25)],held=poses[Math.floor((poses.length-1)*.75)];
   const combat=/Attack|Slash|Slice|Stab|Spin|Dual|Punch|Block|Shoot|Bow|Throw|Aim/.test(action);
   const open=/Cast|Raise|Interact|Cheer/.test(action);
   const hold=combat?held:open?relaxed:poses[Math.floor((poses.length-1)*.5)];
   const q0=hold.clone(),q1=hold.clone(),q2=hold.clone();
   if(combat&&rest.angleTo(held)<1.6)q1.copy(held);
   tracks.push(new QuaternionKeyframeTrack(name,[0,clip.duration*.5,clip.duration],[...q0.toArray(),...q1.toArray(),...q2.toArray()]));added.push(name);
  }
 }
 if(!added.length)return clip;
 const out=new AnimationClip(clip.name,clip.duration,tracks,clip.blendMode);out.userData={...clip.userData,fantesNativeFingerTracks:added.length};return out;
}
