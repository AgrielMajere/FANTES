import test from 'node:test';import assert from 'node:assert/strict';import {Vector3,Quaternion} from 'three';
import {clampWristSwing,wristSwingLimit} from '../src/hero-wrist-correction.mjs';
const axis=new Vector3(0,1,0),rad=Math.PI/180;
test('mirrored inward wrist bend is reduced to the anatomical limit on either side',()=>{
 for(const sign of [-1,1]){
  const q=new Quaternion().setFromAxisAngle(new Vector3(0,0,1),sign*70*rad);
  const out=clampWristSwing(q,axis,axis,12);
  assert.ok(Math.abs(axis.clone().applyQuaternion(out).angleTo(axis)/rad-12)<1e-5);
  assert.ok(Math.abs(out.length()-1)<1e-7);
 }
});
test('preserves valid rotation and forearm-axis twist without changing bone length',()=>{
 const q=new Quaternion().setFromAxisAngle(axis,1.3);
 assert.ok(clampWristSwing(q,axis,axis,12).angleTo(q)<1e-6);
 const mild=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),8*rad);
 assert.ok(clampWristSwing(mild,axis,axis,12).angleTo(mild)<1e-6);
 assert.equal(wristSwingLimit('Idle'),12);assert.equal(wristSwingLimit('Run'),18);assert.equal(wristSwingLimit('Attack1H'),35);
});