import test from 'node:test';import assert from 'node:assert/strict';
import {elfMageLandmarks,elfMageStaffAnchor,ELF_MAGE_PROFILES,scaledMageProfile} from '../scripts/elf-mage-rig.mjs';
const bounds={center:[.004156291484832764,-.0036666393280029297,.005015820264816284],size:[.7758005857467651,1.8977165222167969,.6390295624732971]};
test('elf mage landmarks retain anatomy and isolate observed staff from robe center',()=>{
 const j=elfMageLandmarks(bounds),s=300/Math.max(...bounds.size),p=(x,y,z)=>[bounds.center[0]+(x-180)/s,bounds.center[1]+(238-y)/s,bounds.center[2]+(540-z)/s];
 assert.equal(Object.keys(j).length,22);assert.ok(j.RightHand[0]<j.Hips[0]&&j.LeftHand[0]>j.Hips[0]);assert.ok(j.Head[1]>j.Hips[1]&&j.RightFoot[1]<j.Hips[1]);
 assert.equal(elfMageStaffAnchor(bounds,p(131,300,497))?.amount,1);assert.equal(elfMageStaffAnchor(bounds,p(131,192,497)),null);assert.equal(elfMageStaffAnchor(bounds,p(180,300,540)),null);
});
test('mage profiles retain spell timing and loop endpoints',()=>{
 assert.equal(ELF_MAGE_PROFILES.length,6);
 for(const p of ELF_MAGE_PROFILES){const c=scaledMageProfile(p,.5);assert.equal(c.duration,p.duration);assert.deepEqual(c.times,p.times);for(const t of c.tracks){assert.equal(t.angles.length,5);assert.equal(t.angles[0],0);assert.equal(t.angles.at(-1),0);}}
});
