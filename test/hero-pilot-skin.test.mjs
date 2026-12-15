import test from 'node:test';import assert from 'node:assert/strict';
import {Document,NodeIO} from '@gltf-transform/core';
import {darkElfLandmarks,darkElfBladeBlend,vertexWeights,skinPilot,addPilotAnimations} from '../scripts/hero-pilot-skin.mjs';
import {REQUIRED_JOINTS} from '../scripts/hero-rig-geometry.mjs';
const b={min:[-.66,-.958,-.293],max:[.646,.949,.292],center:[-.007,-.0045,-.0005],size:[1.306,1.907,.585]};
test('pilot uses 22 distinct anatomical landmarks and normalized weights',()=>{
 const joints=darkElfLandmarks(b);assert.equal(Object.keys(joints).length,22);assert.ok(joints.LeftHand[0]>joints.RightHand[0]);assert.ok(joints.Head[1]>joints.Hips[1]);
 for(const p of Object.values(joints)){const w=vertexWeights(p,joints);assert.equal(w.indices.length,4);assert.equal(new Set(w.indices).size,4);assert.ok(Math.abs(w.weights.reduce((a,b)=>a+b,0)-1)<1e-8);}
 const w=vertexWeights([-.5,0,0],joints,'RightHand');assert.equal(w.indices[0],REQUIRED_JOINTS.indexOf('RightHand'));assert.equal(w.weights[0],1);
});
test('pilot skin exports real joints weights and two skeletal clips preserving mesh positions',async()=>{
 const d=new Document(),buf=d.createBuffer(),p=d.createAccessor().setType('VEC3').setArray(new Float32Array([-.3,0,0,.3,0,0,0,.8,0])).setBuffer(buf);
 const m=d.createMesh().addPrimitive(d.createPrimitive().setAttribute('POSITION',p)),n=d.createNode().setMesh(m),s=d.createScene().addChild(n);d.getRoot().setDefaultScene(s);
 const res=skinPilot(d,darkElfLandmarks(b));addPilotAnimations(d,res.bones);assert.equal(res.vertices,3);assert.ok(res.maxWeightError<1e-5);
 const io=new NodeIO(),out=await io.readBinary(await io.writeBinary(d)),root=out.getRoot();
 assert.equal(root.listSkins()[0].listJoints().length,22);assert.equal(root.listAnimations().length,2);
 assert.deepEqual([...root.listMeshes()[0].listPrimitives()[0].getAttribute('POSITION').getArray()],[...p.getArray()]);
 assert.equal(root.listMeshes()[0].listPrimitives()[0].getAttribute('WEIGHTS_0').getCount(),3);
});

test('blade transition and centerline weights remain continuous and normalized',()=>{
 const j=darkElfLandmarks(b);const dense=p=>{const r=vertexWeights(p,j,darkElfBladeBlend(p));const d=Array(22).fill(0);r.indices.forEach((i,k)=>d[i]+=r.weights[k]);return d;};
 for(const x of [-.045,.045,.28,.42,-.28,-.42]){
  const a=dense([x-1e-6,.06,.12]),b=dense([x+1e-6,.06,.12]);assert.ok(a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)<.01);
 }
 assert.equal(darkElfBladeBlend([.55,-.15,0]).amount,1);assert.equal(darkElfBladeBlend([.1,-.15,0]),null);
});
