import test from 'node:test';import assert from 'node:assert/strict';
import {Vector2} from 'three';
import {closeSeams,meshEdges,constrainedCapTriangles} from '../scripts/hero-seam-closure.mjs';
test('close tetrahedron missing one face without changing original triangles',()=>{
 const p=new Float32Array([0,0,0,1,0,0,0,1,0,0,0,1]),f=new Uint32Array([0,2,1,0,1,3,0,3,2]),r=closeSeams(p,f);
 assert.equal(r.report.capTriangles,1);assert.equal(r.loops[0].edges,3);assert.deepEqual([...r.indices.slice(0,f.length)],[...f]);
 assert.ok(meshEdges(p,r.indices).every(e=>e.length===2&&e[0].ka!==e[1].ka));
});
test('concave boundary closes with n minus two faces',()=>{
 const p=new Float32Array([0,0,0,2,0,0,2,2,0,1,1,0,0,2,0,1,1,1]);
 const f=new Uint32Array([0,1,5,1,2,5,2,3,5,3,4,5,4,0,5]),r=closeSeams(p,f);
 assert.equal(r.report.capTriangles,3);assert.equal(r.report.boundaryEdges,0);
});
test('rejects inconsistent face winding and branched boundaries',()=>{
 const p=new Float32Array([0,0,0,1,0,0,0,1,0,0,0,1]);
 assert.throws(()=>closeSeams(p,new Uint32Array([0,1,2,0,1,3])),/winding/);
});

test('a warped concave seam is closed without duplicate mesh edges',()=>{
 const p=new Float32Array([0,0,0,2,0,.1,2,2,-.1,1,1,.4,0,2,.2,1,1,2]);
 const f=new Uint32Array([0,1,5,1,2,5,2,3,5,3,4,5,4,0,5]),r=closeSeams(p,f);
 assert.equal(r.report.capTriangles,3);assert.ok(meshEdges(p,r.indices).every(e=>e.length===2&&e[0].ka!==e[1].ka));
 assert.ok(r.loops[0].normal.every(Number.isFinite));
});

test('constrained triangulation avoids an occupied diagonal and rejects impossible quadrilateral',()=>{
 const p=[[0,0],[2,0],[2,1],[0,1]].map(q=>new Vector2(...q)),r=constrainedCapTriangles(p,(a,b)=>a===0&&b===2);
 assert.equal(r.length,2);assert.ok(r.every(t=>!(t.includes(0)&&t.includes(2))));
 assert.equal(constrainedCapTriangles(p,()=>true),null);
});
