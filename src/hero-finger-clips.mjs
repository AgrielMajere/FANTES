import {Quaternion,QuaternionKeyframeTrack,AnimationClip} from 'three';
import {handDigitBones} from './retarget.js';

// Sample a complete observed hand pose at one time. Independent per-joint
// percentiles can combine incompatible finger/thumb poses from different frames.
export function coherentNativeHandPose(digits,native,action){
 if(digits.size!==15||!native||!(native.duration>0))return null;
 const channels=[...digits].map(([key,b])=>{
  const name=b.name+'.quaternion',t=native.tracks.find(t=>t.name===name);
  return {key,name,rest:b.quaternion.clone().normalize(),it:t?.getValueSize()===4?t.createInterpolant():null};
 });
 if(channels.some(c=>!c.it))return null;
 const poses=[];
 for(let i=0;i<=32;i++){
  const time=native.duration*i/32,values=new Map();let score=0,valid=true;
  for(const c of channels){
   const a=Array.from(c.it.evaluate(time));
   if(!a.every(Number.isFinite)||Math.hypot(...a)<1e-6){valid=false;break;}
   const q=new Quaternion(...a).normalize(),angle=c.rest.angleTo(q);
   if(angle>=1.9){valid=false;break;}
   values.set(c.name,q);
   // Thumb and fingertip rotation alone must not dictate the entire grip.
   const weight=c.key.startsWith('Thumb')?.5:c.key.endsWith('1')?1:c.key.endsWith('2')?1:.6;
   score+=weight*angle;
  }
  if(valid)poses.push({time,score,values});
 }
 if(!poses.length)return null;
 poses.sort((a,b)=>a.score-b.score||a.time-b.time);
 const combat=/Attack|Slash|Slice|Stab|Spin|Dual|Punch|Block|Shoot|Bow|Throw|Aim/.test(action);
 const open=/Cast|Raise|Interact|Cheer/.test(action);
 return poses[Math.floor((poses.length-1)*(combat?.75:open?.25:.5))];
}
// Preserve existing animated tracks; fill missing tracks only from a complete
// native hand frame. Never create fake finger bones for unrigged meshes.
export function fillHeroFingerTracks(clip,root,nativeClips,action){
 if(!clip||!(clip.duration>0))return clip;
 const natives=nativeClips.filter(c=>/^(walk|run)$/i.test(c.name)).sort((a,b)=>Number(/^run$/i.test(a.name))-Number(/^run$/i.test(b.name)));
 const tracks=clip.tracks.slice(),names=new Set(tracks.map(t=>t.name)),added=[],sampled={};
 for(const side of ['Left','Right']){
  const digits=handDigitBones(root,side);
  if(digits.size!==15)continue;
  const pose=natives.map(n=>coherentNativeHandPose(digits,n,action)).find(Boolean);
  if(!pose)continue;
  sampled[side]=pose.time;
  for(const [name,q] of pose.values){
   if(names.has(name))continue;
   const value=q.toArray();
   tracks.push(new QuaternionKeyframeTrack(name,[0,clip.duration*.5,clip.duration],[...value,...value,...value]));
   added.push(name);
  }
 }
 if(!added.length)return clip;
 const out=new AnimationClip(clip.name,clip.duration,tracks,clip.blendMode);
 out.userData={...clip.userData,fantesNativeFingerTracks:added.length,fantesCoherentHandFrames:sampled};
 return out;
}
