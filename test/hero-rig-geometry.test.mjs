import test from 'node:test';
import assert from 'node:assert/strict';
import {Document} from '@gltf-transform/core';
import {analyzeRigGeometry,boundsOf,rigLandmarkTemplate,rigReferenceSVG,REQUIRED_JOINTS} from '../scripts/hero-rig-geometry.mjs';
test('rig preparation uses world-space geometry with parent transforms and exact mesh counts',()=>{
 const d=new Document(),buf=d.createBuffer(),pos=d.createAccessor().setType('VEC3').setArray(new Float32Array([0,0,0,1,0,0,0,2,0])).setBuffer(buf);
 const prim=d.createPrimitive().setAttribute('POSITION',pos),mesh=d.createMesh('body').addPrimitive(prim);
 const n=d.createNode('body').setMesh(mesh).setTranslation([1,0,0]),parent=d.createNode('root').setTranslation([0,3,0]).addChild(n);
 const scene=d.createScene().addChild(parent);d.getRoot().setDefaultScene(scene);
 const g=analyzeRigGeometry(d),b=boundsOf(g.points);
 assert.equal(g.points.length,3);assert.equal(g.meshes[0].triangles,1);assert.deepEqual(b.min,[1,3,0]);assert.deepEqual(b.max,[2,5,0]);
 const t=rigLandmarkTemplate('hero',b,1.8);assert.equal(t.scale,.9);assert.deepEqual(t.origin,[1.5,3,0]);assert.equal(t.approved,false);assert.equal(Object.keys(t.joints).length,REQUIRED_JOINTS.length);assert.ok(Object.values(t.joints).every(x=>x===null));
 const svg=rigReferenceSVG(g.points,'A & B');assert.match(svg,/A &amp; B/);assert.match(svg,/Front \(\+Z\)/);assert.match(svg,/Side \(\+X\)/);assert.match(svg,/Top \(\+Y\)/);
});
test('reject empty and non-finite geometry rather than fabricate landmarks',()=>{
 assert.throws(()=>boundsOf([]));assert.throws(()=>boundsOf([[0,NaN,1]]));assert.throws(()=>rigLandmarkTemplate('x',boundsOf([[0,0,0],[1,0,1]]),1.8));
});
