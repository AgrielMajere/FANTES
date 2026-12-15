import test from 'node:test';import assert from 'node:assert/strict';import {awilPose,AWIL_JOINTS,advanceAwilGait,AWIL_GAIT_REST} from '../src/awil-motion.mjs';
test('AWIL uses independent bounded limb and jaw poses',()=>{assert.equal(Object.keys(AWIL_JOINTS).length,15);const p=awilPose(0,.4,true,'Run');assert.equal(p.values.leftThigh,-p.values.rightThigh);assert.notEqual(p.values.rightShoulder,0);for(let i=0;i<=100;i++)for(const name of ['Attack1H','Hit','Death']){const q=awilPose(0,0,false,name,{name,progress:i/100,hitFraction:.42});assert.ok(Object.values(q.values).every(v=>Number.isFinite(v)&&Math.abs(v)<=.7));assert.ok(q.opacity>=0&&q.opacity<=1);}assert.equal(awilPose(0,0,false,'Death',{name:'Death',progress:1,hitFraction:.42}).opacity,0);});


test('AWIL gait preserves phase when changing from walk to run and fades into idle',()=>{
 let g=AWIL_GAIT_REST;
 for(let i=0;i<60;i++)g=advanceAwilGait(g,1/60,true,false);
 const before=awilPose(1,0,true,'Walk',null,g);
 const next=advanceAwilGait(g,1/60,true,true);
 const after=awilPose(1+1/60,0,true,'Run',null,next);
 assert.ok(Math.abs(after.values.leftThigh-before.values.leftThigh)<.08);
 assert.ok(next.run>0&&next.run<.2);
 const still=advanceAwilGait(next,0,false,false);
 assert.deepEqual(still,next);
 for(let i=0;i<60;i++)g=advanceAwilGait(g,1/60,false,false);
 assert.ok(g.weight<.001);
 const idle=awilPose(2,0,false,'Idle',null,g);
 assert.ok(Math.abs(idle.values.leftThigh)<.001);
});
test('AWIL gait cadence is frame-rate independent and bad hit timing remains finite',()=>{
 const evolve=(n)=>{let g=AWIL_GAIT_REST;for(let i=0;i<n;i++)g=advanceAwilGait(g,1/n,true,true);return g;};
 const a=evolve(30),b=evolve(120);
 for(const k of ['phase','weight','run'])assert.ok(Math.abs(a[k]-b[k])<1e-9,k);
 assert.ok(Object.values(awilPose(1,0,false,'Attack1H',{name:'Attack1H',progress:.42}).values).every(Number.isFinite));
});
