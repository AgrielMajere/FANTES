import test from 'node:test';
import assert from 'node:assert/strict';
import {minotaurPose as pose} from '../src/minotaur-boss-motion.mjs';
test('boss anticipates, strikes at the damage frame and recovers',()=>{
 for(const hit of [.3,.42,.65]){
  const p=progress=>pose(3.3,0,0,false,'Attack1H',{name:'Attack1H',progress,hitFraction:hit});
  assert.ok(p(hit*.55).rx<0);assert.equal(p(hit).rx,.19);assert.ok(p(hit).z>0);
  assert.equal(p(1).rx,0);assert.equal(p(1).z,0);
 }
});
test('boss poses remain bounded, grounded and finite',()=>{
 for(let i=0;i<=100;i++)for(const name of ['Attack1H','Hit','Death']){
  const p=pose(3.3,2,.25,false,name,{name,progress:i/100,hitFraction:.42});
  assert.ok(Object.values(p).every(Number.isFinite));assert.equal(p.y,0);
  assert.ok(Math.abs(p.z)<=.15);assert.ok(p.opacity>=0&&p.opacity<=1);
 }
 assert.equal(pose(3.3,0,0,false,'Death',{name:'Death',progress:1,hitFraction:.42}).opacity,0);
 assert.notDeepEqual(pose(3.3,0,.3,true,'Walk'),pose(3.3,0,.3,true,'Run'));
});
