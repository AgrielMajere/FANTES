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
