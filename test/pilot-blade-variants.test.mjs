import test from 'node:test';import assert from 'node:assert/strict';
import {bladeFrame,reshapeBlade} from '../src/pilot-blade-variants.mjs';
test('blade length variants preserve all seam vertices and original input',()=>{
 const p=new Float32Array([0,0,0,0,.1,0,0,0,.1,.5,0,0,1,0,0]),n=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]);
 const f=bladeFrame(p,p.slice(0,9),[1,0,0]);assert.equal(f.length,1);
 for(const factor of [.8,1,1.2]){const r=reshapeBlade(p,n,f,factor);assert.deepEqual([...r.positions.slice(0,9)],[...p.slice(0,9)]);assert.ok(Math.abs(r.positions[12]-factor)<1e-6);assert.ok(Math.abs(r.length-factor)<1e-6);assert.ok(r.normals.every(Number.isFinite));}
 assert.equal(p[12],1);assert.throws(()=>reshapeBlade(p,n,f,0));
});