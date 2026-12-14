import * as THREE from 'three';
import {inPlaceLocomotion,closeLocomotionLoop} from './animation-motion.mjs';

const native={Idle:/idle|stand|breath/i,Walk:/walk/i,Run:/run|gallop|sprint|trot/i,Attack1H:/attack|bite|lunge|claw|strike/i,Hit:/hit|hurt|damage|recoil/i,Death:/death|die|dead/i,Cheer:/howl|roar/i};
const valid=c=>c.duration>.2&&!/t-?pose|bind|startpose/i.test(c.name);
function neutralTracks(clip){
 return (clip?.tracks||[]).filter(t=>!/^\.(position|quaternion|scale)$/.test(t.name)).map(t=>{const k=t.clone();k.times=new Float32Array([0]);k.values=new Float32Array(t.createInterpolant().evaluate(0));return k;});
}
// Preserve original skin and exact wolf mesh. Never silently substitute a howl for combat.
// Only missing native actions use explicitly labeled derived motion.
export function wolfAction(clips,root,hips,height,name){
 const pool=clips.filter(valid);
 if(!pool.length||!native[name])return null;
 const walk=pool.find(c=>native.Walk.test(c.name));
 const found=pool.find(c=>native[name].test(c.name));
 if(found)return ['Walk','Run'].includes(name)?closeLocomotionLoop(inPlaceLocomotion(found,root,hips)):found;
 if(name==='Idle'||name==='Run'){
  if(!walk)return null;
  if(name==='Idle')return new THREE.AnimationClip('Derived wolf idle pose',1,neutralTracks(walk));
  const c=closeLocomotionLoop(inPlaceLocomotion(walk,root,hips));c.name='Derived wolf fast gait';for(const t of c.tracks)t.times=t.times.map(v=>v*.65);c.duration*=.65;return c;
 }
 if(!walk||!['Attack1H','Hit','Death'].includes(name))return null;
 const sequences={
  Attack1H:{times:[0,.22,.38,.72],pitch:[0,-.13,.23,0],roll:[0,0,0,0],z:[0,-.035,.12,0],y:[0,-.025,.015,0]},
  Hit:{times:[0,.13,.42],pitch:[0,-.18,0],roll:[0,.12,0],z:[0,-.065,0],y:[0,0,0]},
  Death:{times:[0,.24,.62,.95],pitch:[0,.08,.10,.12],roll:[0,.26,1.22,1.52],z:[0,0,0,0],y:[0,-.07,-.22,-.29]}
 };
 const q=sequences[name],p0=root.position.clone(),r0=root.quaternion.clone(),positions=[],quats=[],h=Math.max(.01,height);
 for(let i=0;i<q.times.length;i++){positions.push(p0.x,p0.y+h*q.y[i],p0.z+h*q.z[i]);const delta=new THREE.Quaternion().setFromEuler(new THREE.Euler(q.pitch[i],0,q.roll[i]));quats.push(...delta.multiply(r0).toArray());}
 return new THREE.AnimationClip('Derived wolf '+name,q.times.at(-1),[...neutralTracks(walk),new THREE.VectorKeyframeTrack('.position',q.times,positions),new THREE.QuaternionKeyframeTrack('.quaternion',q.times,quats)]);
}
