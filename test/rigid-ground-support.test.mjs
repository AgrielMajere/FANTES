import test from 'node:test';import assert from 'node:assert/strict';
import {Vector3,Quaternion} from 'three';
import {createGroundSupport} from '../src/rigid-ground-support.mjs';
test('asymmetric rigid boss remains grounded through attack and death tilts',()=>{
 const points=[new Vector3(-.5,0,-.3),new Vector3(.5,0,-.3),new Vector3(.4,0,.6),new Vector3(-.4,0,.6),new Vector3(-.8,3,0),new Vector3(.8,2.5,.2),new Vector3(0,1,0)];
 const support=createGroundSupport(points);
 for(const axis of [new Vector3(1,0,0),new Vector3(0,0,1)])for(let i=-20;i<=20;i++){
  const q=new Quaternion().setFromAxisAngle(axis,i*.06),y=support.offset(q),actual=Math.min(...points.map(p=>p.clone().applyQuaternion(q).y+y));
  assert.ok(Math.abs(actual-support.rest)<1e-8);
 }
});
