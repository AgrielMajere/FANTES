import test from 'node:test';import assert from 'node:assert/strict';
import {analyzeBladeTopology} from '../scripts/hero-blade-topology.mjs';
test('face partition excludes feet and preserves every triangle exactly once',()=>{
 const p=new Float32Array([-.6,-.2,0,-.5,-.2,0,-.5,-.3,0,.5,-.1,0,.6,-.1,0,.5,-.2,0,-.5,-.9,0,-.6,-.9,0,-.5,-.8,0,0,0,0,.1,0,0,0,.1,0]);
 const f=new Uint32Array([0,1,2,3,4,5,6,7,8,9,10,11]),r=analyzeBladeTopology(p,f);
 assert.deepEqual(r.report.regions.map(x=>x.triangles),[2,1,1]);assert.equal(r.report.components,4);
 const restored=r.parts.flat().sort((a,b)=>a-b);assert.deepEqual(restored,[...f]);assert.equal(r.report.nonManifoldEdges,12);
});
test('welded UV duplicates count as one connected component and shared edge',()=>{
 const r=analyzeBladeTopology(new Float32Array([0,0,0,1,0,0,0,1,0,1,0,0,0,1,0,1,1,0]),new Uint32Array([0,1,2,3,4,5]));
 assert.equal(r.report.weldedVertices,4);assert.equal(r.report.components,1);assert.equal(r.report.triangles,2);assert.equal(r.report.nonManifoldEdges,4);
});
