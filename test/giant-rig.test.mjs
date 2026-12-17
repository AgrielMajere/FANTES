import test from 'node:test';import assert from 'node:assert/strict';
import {giantLandmarks,giantClubAnchor,GIANT_PROFILES,GIANT_RECOVERY_GROUPS,giantTrackProfile,giantRecoveryCandidates} from '../scripts/giant-rig.mjs';
const bounds={center:[.0010901093482971191,.0008171200752258301,.0016224980354309082],size:[1.3743785619735718,1.9249215126037598,1.08659827709198]};
const p=(x,y,z)=>[bounds.center[0]+(x-180)*bounds.size[1]/300,bounds.center[1]+(238-y)*bounds.size[1]/300,bounds.center[2]+(540-z)*bounds.size[1]/300];
test('giant anatomy is calibrated and rigid masks exclude torso and opposite hand',()=>{
 const j=giantLandmarks(bounds);assert.equal(Object.keys(j).length,22);assert.ok(j.LeftHand[0]>j.RightHand[0]);assert.ok(j.Head[1]>j.Hips[1]&&j.Hips[1]>j.LeftFoot[1]);
 assert.equal(giantClubAnchor(bounds,p(82,295,461)).amount,1);assert.equal(giantClubAnchor(bounds,p(173,100,611)).joint,13);assert.equal(giantClubAnchor(bounds,p(190,200,565)),null);assert.equal(giantClubAnchor(bounds,p(267,263,557)),null);
 assert.equal(GIANT_PROFILES.length,6);assert.ok(GIANT_PROFILES.every(p=>p.tracks.every(t=>t.angles.length===5)));
});

test('giant recovery preserves symmetric gait and never lowers or overshoots accepted joint scales',()=>{
 for(const [name,groups] of Object.entries(GIANT_RECOVERY_GROUPS)){
  const profile=GIANT_PROFILES.find(p=>p.name===name),base=profile.tracks.map(()=>.25),original=JSON.stringify(profile);
  assert.ok(profile);assert.deepEqual(groups.flat().sort(),profile.tracks.map(t=>t.joint).sort());
  for(const group of groups){
   const variants=giantRecoveryCandidates(profile,base,group);assert.ok(variants.length);
   for(const scales of variants){
    scales.forEach((v,i)=>{assert.ok(v>=base[i]&&v<=1);if(!group.includes(profile.tracks[i].joint))assert.equal(v,base[i]);});
    const motion=giantTrackProfile(profile,scales);
    assert.equal(motion.duration,profile.duration);
    motion.tracks.forEach((t,i)=>assert.deepEqual(t.angles,profile.tracks[i].angles.map(a=>a*scales[i])));
   }
  }
  assert.equal(JSON.stringify(profile),original);
  assert.throws(()=>giantTrackProfile(profile,base.map(()=>1.1)));
 }
 const run=GIANT_PROFILES.find(p=>p.name==='GiantRun');
 const group=GIANT_RECOVERY_GROUPS.GiantRun[0],variants=giantRecoveryCandidates(run,run.tracks.map(()=>.5),group);
 assert.ok(variants.every(v=>v[0]===v[1]));
});

import {giantStrikeCandidates,giantReachScore} from '../scripts/giant-rig.mjs';
test('reach variants preserve duration, timing and baseline tracks; score prefers forward lower strikes',()=>{
 for(const p of GIANT_PROFILES.filter(p=>['GiantSwing','GiantSlam'].includes(p.name))){const original=JSON.stringify(p),variants=giantStrikeCandidates(p);assert.equal(variants.length,8);for(const c of variants){assert.equal(c.duration,p.duration);assert.deepEqual(c.times,p.times);assert.deepEqual(c.tracks.slice(0,p.tracks.length),p.tracks);assert.equal(new Set(c.tracks.map(t=>t.joint)).size,c.tracks.length);assert.ok(c.tracks.every(t=>t.angles[0]===0&&t.angles.at(-1)===0));}assert.equal(JSON.stringify(p),original);}
 assert.ok(giantReachScore([0,1,1],3)>giantReachScore([0,2,-1],3));assert.throws(()=>giantReachScore([0,NaN,1],3));
});

test('fine reach candidates include zero-wrist and very small whole-motion amplitudes',()=>{
 const p=GIANT_PROFILES.find(p=>p.name==='GiantSlam'),cs=giantStrikeCandidates(p,{fine:true});
 assert.equal(cs.length,32);assert.ok(cs.some(c=>c.reachStrength===.0625&&c.wristShare===0));
 for(const c of cs.filter(c=>c.wristShare===0))assert.ok(c.tracks.find(t=>t.joint==='RightHand').angles.every(a=>a===0));
 const low=cs.find(c=>c.reachStrength===.0625&&c.wristShare===.35),high=cs.find(c=>c.reachStrength===1&&c.wristShare===.35);
 for(const n of ['Spine2','RightShoulder','RightHand'])assert.ok(low.tracks.find(t=>t.joint===n).angles.every((a,i)=>Math.abs(a)<=Math.abs(high.tracks.find(t=>t.joint===n).angles[i])));
});
