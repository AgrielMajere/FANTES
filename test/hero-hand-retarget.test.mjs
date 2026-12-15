import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from 'three';
import {palmFrame,handDigitBones,bakeRetarget} from '../src/retarget.js';
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
test('palm frame uses knuckle span and direction, preserves handed orthogonal basis',()=>{
 const q=palmFrame(v(0,0,0),v(.03,.08,0),v(0,.09,0),v(-.03,.07,0));assert.ok(q);assert.ok(Math.abs(q.length()-1)<1e-7);assert.ok(v(0,1,0).applyQuaternion(q).distanceTo(v(0,1,0))<1e-7);
 assert.equal(palmFrame(v(0,0,0),v(0,0,0),v(0,0,0),v(0,0,0)),null);
});
function rig(){const root=new THREE.Group(),hips=new THREE.Bone();hips.name='Hips';hips.position.y=1;root.add(hips);const hand=new THREE.Bone();hand.name='LeftHand';hips.add(hand);for(const [name,x] of [['Index',.03],['Middle',0],['Pinky',-.03]]){const a=new THREE.Bone();a.name='mixamorigLeftHand'+name+'1';a.position.set(x,.08,0);hand.add(a);const b=new THREE.Bone();b.name='mixamorigLeftHand'+name+'2';b.position.y=.04;a.add(b);}root.updateMatrixWorld(true);return root;}
test('only real digit bones map and finger rotations are carried into target without editing lengths',()=>{
 const s=rig(),t=rig(),digits=handDigitBones(s,'Left');assert.equal(digits.size,6);assert.equal(handDigitBones(s,'Right').size,0);
 const b=digits.get('Index1'),q=new THREE.Quaternion().setFromAxisAngle(v(1,0,0),.5),clip=new THREE.AnimationClip('finger',1,[new THREE.QuaternionKeyframeTrack(b.name+'.quaternion',[0,1],[0,0,0,1,...q.toArray()])]);
 const out=bakeRetarget(clip,s,t,{hands:true,fps:10}),track=out.tracks.find(x=>x.name===b.name+'.quaternion');assert.ok(track);assert.ok(Math.abs(track.values.at(-4))>.1);assert.equal(handDigitBones(t,'Left').get('Index2').position.y,.04);
});
