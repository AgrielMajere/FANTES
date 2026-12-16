import {Vector3,Quaternion,AnimationClip,PropertyBinding} from 'three';
import {measureHeroPalms} from './hero-palm-fit.mjs';
import {findBone} from './retarget.js';
// Shared anatomical wrist guard for the reviewed humanoids. The wrist
// rotation is local to the forearm, not a world-space absolute rotation.
// Preserve axial twist and clamp only swing of the measured palm direction.
export function wristSwingLimit(action){
 if(/^(Idle|CombatIdle|Walk|Run|Nod|Shake|Sad|Sneak|Sit|Lie)$/i.test(action))return /Walk|Run|Sneak/i.test(action)?18:12;
 return 35;
}
export function clampWristSwing(q,palm,forearm,limit){
 const out=q.clone().normalize(),a=forearm.clone().normalize(),b=palm.clone().normalize().applyQuaternion(out);
 if(a.lengthSq()<1e-12||b.lengthSq()<1e-12)return out;
 const angle=a.angleTo(b),max=limit*Math.PI/180;
 if(angle<=max+1e-7)return out;
 // Rotate the palm back along the shortest arc; leave all twist around
 // that direction intact. No changes to forearm or finger rotations.
 const swing=new Quaternion().setFromUnitVectors(b,a);
 const fix=new Quaternion().slerp(swing,(angle-max)/angle);
 return fix.multiply(out).normalize();
}
export function wristAxes(root){
 const fit=measureHeroPalms(root,findBone),result={};
 for(const side of ['Left','Right']){
  const wrist=findBone(root,side+'Hand'),elbow=findBone(root,side+'ForeArm');
  if(!wrist?.isBone||!elbow?.isBone||wrist.parent!==elbow||!fit[side]?.localCenter)continue;
  const palm=new Vector3(...fit[side].localCenter),forearm=wrist.position.clone();
  if(palm.lengthSq()<1e-12||forearm.lengthSq()<1e-12)continue;
  result[side]={name:wrist.name,bone:wrist,palm,forearm};
 }
 return result;
}
// Only game clips are copied. Raw imported animations remain untouched.
export function correctHeroWristClip(clip,root,action){
 if(!clip)return clip;
 const axes=wristAxes(root),limit=wristSwingLimit(action),report={};
 const tracks=clip.tracks.map(track=>{
  let side=Object.keys(axes).find(s=>track.name===axes[s].name+'.quaternion');
  if(!side){try{const binding=PropertyBinding.parseTrackName(track.name);if(binding.propertyName==='quaternion'){const node=PropertyBinding.findNode(root,binding.nodeName);side=Object.keys(axes).find(s=>axes[s].bone===node);}}catch{}}
  if(!side||track.getValueSize()!==4)return track;
  const {palm,forearm}=axes[side],copy=track.clone();
  let before=0,after=0,changed=0;
  for(let i=0;i<copy.values.length;i+=4){
   const q=new Quaternion().fromArray(copy.values,i).normalize();
   const a=palm.clone().normalize().applyQuaternion(q).angleTo(forearm)*180/Math.PI;
   const fixed=clampWristSwing(q,palm,forearm,limit);
   const b=palm.clone().normalize().applyQuaternion(fixed).angleTo(forearm)*180/Math.PI;
   before=Math.max(before,a);after=Math.max(after,b);if(a>limit+1e-4)changed++;
   fixed.toArray(copy.values,i);
  }
  report[side]={before,after,changed,keys:copy.times.length,limit};return copy;
 });
 const out=new AnimationClip(clip.name,clip.duration,tracks,clip.blendMode);
 out.userData={...clip.userData,wristCorrection:report};return out;
}
