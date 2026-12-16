import test from 'node:test';import assert from 'node:assert/strict';
import {Group,Bone,Quaternion,QuaternionKeyframeTrack,AnimationClip,Vector3} from 'three';
import {handDigitBones} from '../src/retarget.js';
import {coherentNativeHandPose,fillHeroFingerTracks} from '../src/hero-finger-clips.mjs';
const axis=new Vector3(1,0,0);
function fixture(){
 const root=new Group(),w=new Bone();w.name='LeftHand';root.add(w);const tracks=[];
 for(const [index,digit] of ['Thumb','Index','Middle','Ring','Pinky'].entries()){
  let parent=w;
  for(let j=1;j<=3;j++){
   const b=new Bone();b.name='LeftHand'+digit+j;b.position.y=.02;parent.add(b);parent=b;
   // Alternating fingers move oppositely, so independent per-joint
   // percentile selection would produce a pose absent from the native clip.
   const q=(a)=>new Quaternion().setFromAxisAngle(axis,a).toArray();
   tracks.push(new QuaternionKeyframeTrack(b.name+'.quaternion',[0,1],[...q(index%2?.9:0),...q(index%2?0:.9)]));
  }
 }
 return {root,native:new AnimationClip('walk',1,tracks)};
}
test('all 15 finger rotations come from the same actual native sample',()=>{
 const {root,native}=fixture(),digits=handDigitBones(root,'Left');
 const p=coherentNativeHandPose(digits,native,'Attack1H');assert.ok(p);assert.equal(p.values.size,15);
 for(const t of native.tracks){const q=new Quaternion(...t.createInterpolant().evaluate(p.time)).normalize();assert.ok(q.angleTo(p.values.get(t.name))<.001);}
});
test('existing authored tracks remain intact and no missing joint is invented',()=>{
 const {root,native}=fixture(),existing=native.tracks[0],base=new AnimationClip('Attack',1,[existing]);
 const out=fillHeroFingerTracks(base,root,[native],'Attack1H');
 assert.equal(out.tracks.length,15);assert.equal(out.tracks[0],existing);assert.equal(out.userData.fantesNativeFingerTracks,14);
 const incomplete=new AnimationClip('walk',1,native.tracks.slice(1));
 assert.equal(fillHeroFingerTracks(base,root,[incomplete],'Attack1H'),base);
 assert.equal(fillHeroFingerTracks(base,new Group(),[native],'Attack1H'),base);
});
