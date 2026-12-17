import test from 'node:test';import assert from 'node:assert/strict';
import {surfaceComponents,summarizeComponents,surfaceOccupancy} from '../scripts/hero-surface-components.mjs';
test('separate indexed islands, weld duplicate UV seams, preserve distinct equipment',()=>{
 const points=[[0,0,0],[1,0,0],[0,1,0],[1,0,0],[1,1,0],[0,1,0],[3,0,0],[4,0,0],[3,1,0]];
 const indices=[0,1,2,3,4,5,6,7,8];
 const raw=surfaceComponents(points,indices),welded=surfaceComponents(points,indices,{weld:.0001});
 assert.equal(raw.components.length,3);assert.equal(welded.components.length,2);
 assert.equal(welded.components[0].vertices.length,6);assert.equal(welded.components[0].triangles,2);
 assert.equal(welded.components[0].area,1);assert.equal(welded.components[1].vertices.length,3);
 assert.equal(summarizeComponents(welded).vertices,9);assert.equal(summarizeComponents(welded).triangles,3);
 assert.throws(()=>surfaceComponents(points,[0,1,99]));
});
test('occupancy dimensions and valid surface points',()=>{
 const result=surfaceOccupancy([[0,0,0],[0,1,0]],{center:[0,.5,0],size:[0,1,0],max:[0,1,0]},0,7,5).split('\n');
 assert.equal(result.length,5);assert.ok(result.every(row=>row.length===7));assert.equal(result[0][3],'.');assert.equal(result[4][3],'.');
});
