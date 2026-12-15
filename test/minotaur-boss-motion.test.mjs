import test from 'node:test';
import assert from 'node:assert/strict';
import {minotaurPose as pose,minotaurSlamTiming,minotaurShotDuration,proceduralShotName} from '../src/minotaur-boss-motion.mjs';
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


test('Asterius slam reaches impact exactly when the telegraph expires, including enrage',()=>{
 for(const tele of [1.25,1.25*.85,.2]){
  const opts=minotaurSlamTiming(tele),dur=minotaurShotDuration('Slam',opts);
  assert.ok(Math.abs(dur*opts.hitAt-tele)<1e-9);
  const sample=t=>pose(3.3,0,0,false,'Slam',{name:'Slam',progress:t/dur,hitFraction:opts.hitAt});
  assert.ok(sample(tele*.72).rx<-.2);
  assert.ok(Math.abs(sample(tele).rx-.29)<1e-9);
  assert.equal(sample(dur).rx,0);
  assert.equal(sample(dur).z,0);
 }
 assert.ok(minotaurShotDuration('Attack1H',{speed:.5})>minotaurShotDuration('Attack1H',{speed:1}));
});
test('alternate death is a death, not an attack; undefined hit timing stays finite',()=>{
 assert.equal(proceduralShotName('DeathB'),'Death');
 assert.equal(proceduralShotName('Attack1H'),'Attack1H');
 assert.deepEqual(pose(3.3,0,0,false,'Death',{name:'Death',progress:1}),pose(3.3,0,0,false,'DeathB',{name:'DeathB',progress:1}));
 assert.equal(pose(3.3,0,0,false,'DeathB',{name:'DeathB',progress:1}).opacity,0);
 assert.ok(Object.values(pose(3.3,0,0,false,'Slam',{name:'Slam',progress:.5})).every(Number.isFinite));
});
