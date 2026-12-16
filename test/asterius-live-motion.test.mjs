import test from 'node:test';import assert from 'node:assert/strict';
import {asteriusShotTime,asteriusClipName,createAsteriusMotion,ASTERIUS_NATIVE} from '../src/asterius-live-motion.mjs';
import {Group,Bone,AnimationClip,QuaternionKeyframeTrack,Quaternion,Vector3} from 'three';
test('native impact remains synchronized for different attack timings',()=>{
 for(const h of [.3,.42,.65,.85]){
  assert.ok(Math.abs(asteriusShotTime(h,h,'AsteriusAttack',.85)-.85*.42)<1e-8);
  assert.ok(Math.abs(asteriusShotTime(h,h,'AsteriusSlam',1.63)-1.25)<1e-8);
 }
 assert.equal(asteriusClipName('DeathB'),'PilotDeath');assert.equal(asteriusClipName('Attack2H'),'AsteriusAttack');
});
test('native skeletal loop and sampled one-shot move a real bone independently of actor root',()=>{
 const g=new Group(),b=new Bone();b.name='Joint';g.add(b);
 const q=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),.4);
 const clips=Object.values(ASTERIUS_NATIVE).map(name=>new AnimationClip(name,1,[new QuaternionKeyframeTrack('Joint.quaternion',[0,.5,1],[0,0,0,1,...q.toArray(),0,0,0,1])]));
 const ctl=createAsteriusMotion(g,clips);ctl.loop('Walk',.5,true);assert.ok(b.quaternion.angleTo(new Quaternion())>.3);
 const shot={name:'Slam',t:.5,dur:1,hitAt:.5};ctl.sampleShot(shot);assert.ok(b.quaternion.angleTo(new Quaternion())>.1);assert.equal(g.position.length(),0);
 ctl.reset();ctl.loop('Idle',0,false);assert.ok(b.quaternion.angleTo(new Quaternion())<1e-6);
});

test('charge warning holds Idle, charge speed is honored, and walk/run preserve stride phase',()=>{
 const g=new Group(),b=new Bone();b.name='Joint';g.add(b);
 const q=new Quaternion().setFromAxisAngle(new Vector3(1,0,0),.4);
 const clips=Object.values(ASTERIUS_NATIVE).map(name=>new AnimationClip(name,1,[new QuaternionKeyframeTrack('Joint.quaternion',[0,.5,1],[0,0,0,1,...q.toArray(),0,0,0,1])]));
 const ctl=createAsteriusMotion(g,clips);
 ctl.loop('Idle',.2,true);assert.equal(ctl.current(),'AsteriusIdle');
 ctl.loop('Walk',.23,true,{fade:0});const phase=ctl.phase();
 ctl.loop('Run',0,true,{speed:2.4,fade:0});assert.ok(Math.abs(ctl.phase()-phase)<1e-6);
 ctl.loop('Run',.35,true,{speed:2.4});assert.ok(ctl.rate()>2.35);
 ctl.loop('Idle',.2,true);assert.equal(ctl.current(),'AsteriusIdle');
 ctl.reset();assert.equal(ctl.current(),null);
});
