import test from 'node:test';import assert from 'node:assert/strict';
import {giantLandmarks,giantClubAnchor,GIANT_PROFILES} from '../scripts/giant-rig.mjs';
const bounds={center:[.0010901093482971191,.0008171200752258301,.0016224980354309082],size:[1.3743785619735718,1.9249215126037598,1.08659827709198]};
const p=(x,y,z)=>[bounds.center[0]+(x-180)*bounds.size[1]/300,bounds.center[1]+(238-y)*bounds.size[1]/300,bounds.center[2]+(540-z)*bounds.size[1]/300];
test('giant anatomy is calibrated and rigid masks exclude torso and opposite hand',()=>{
 const j=giantLandmarks(bounds);assert.equal(Object.keys(j).length,22);assert.ok(j.LeftHand[0]>j.RightHand[0]);assert.ok(j.Head[1]>j.Hips[1]&&j.Hips[1]>j.LeftFoot[1]);
 assert.equal(giantClubAnchor(bounds,p(82,295,461)).amount,1);assert.equal(giantClubAnchor(bounds,p(173,100,611)).joint,13);assert.equal(giantClubAnchor(bounds,p(190,200,565)),null);assert.equal(giantClubAnchor(bounds,p(267,263,557)),null);
 assert.equal(GIANT_PROFILES.length,6);assert.ok(GIANT_PROFILES.every(p=>p.tracks.every(t=>t.angles.length===5)));
});
