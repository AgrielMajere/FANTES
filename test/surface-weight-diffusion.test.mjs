import test from 'node:test';import assert from 'node:assert/strict';
import {smoothSurfaceWeights} from '../scripts/surface-weight-diffusion.mjs';
test('surface diffusion preserves normalized four-influence weights and does not connect distant islands',()=>{
 const p=[0,0,0,1,0,0,0,1,0,0,0,0,5,0,0,6,0,0,5,1,0],idx=[0,1,2,3,1,2,4,5,6],j=new Uint16Array(28),w=new Float32Array(28);
 for(let i=0;i<7;i++){j[i*4]=i<4?i%2:4;w[i*4]=1;}
 const r=smoothSurfaceWeights(p,idx,j,w,5,{iterations:20});assert.equal(r.report.seamPairs,1);
 for(let i=0;i<7;i++){assert.ok(Math.abs(r.weights.slice(i*4,i*4+4).reduce((s,v)=>s+v,0)-1)<1e-6);if(i>=4){assert.equal(r.joints[i*4],4);assert.equal(r.weights[i*4],1);}}
 assert.ok(r.report.meanWeightL1>0);
});

test('explicit rigid anchor survives diffusion and local geodesic patches preserve distant islands',()=>{
 const p=[0,0,0,.01,0,0,0,.01,0,2,0,0,2.01,0,0,2,.01,0],idx=[0,1,2,3,4,5],j=new Uint16Array(24),w=new Float32Array(24);
 for(let i=0;i<6;i++){j[i*4]=i<3?i:4;w[i*4]=1;}
 const r=smoothSurfaceWeights(p,idx,j,w,5,{iterations:20,anchors:i=>i===0?{joint:3,amount:1}:null,patches:[{vertices:[1,2],radius:.005}],rankFactor:()=>.65});
 assert.equal(r.report.fullyPinned,1);assert.equal(r.joints[0],3);assert.equal(r.weights[0],1);
 for(let i=3;i<6;i++){assert.equal(r.joints[i*4],4);assert.equal(r.weights[i*4],1);}
});
