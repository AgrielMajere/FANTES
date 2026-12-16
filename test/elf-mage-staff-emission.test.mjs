import test from 'node:test';import assert from 'node:assert/strict';
import {staffEmissionPoint} from '../scripts/elf-mage-staff-emission.mjs';
test('staff source derives from actual top cap and is expressed in wrist-local coordinates',()=>{
 const r=staffEmissionPoint([[1,2,3],[2,1.95,5],[9,1.8,9]],[1,1,3]);
 assert.equal(r.count,2);assert.deepEqual(r.point,[1.5,1.975,4]);assert.ok(r.offset.every((v,i)=>Math.abs(v-[.5,.975,1][i])<1e-12));
 assert.throws(()=>staffEmissionPoint([], [0,0,0]));
 assert.throws(()=>staffEmissionPoint([[0,NaN,0]], [0,0,0]));
});
