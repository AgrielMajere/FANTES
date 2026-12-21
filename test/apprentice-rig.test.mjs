import test from 'node:test';import assert from 'node:assert/strict';
import {apprenticeStaffPins,apprenticeHeadAnchor,apprenticeCastHand,apprenticeRobeWeights,apprenticeLocomotionWeights,APPRENTICE_PROFILES} from '../scripts/apprentice-rig.mjs';
test('staff islands and coincident seams pinned while robe and sleeve excluded',()=>{
 const p=[[-.35,-.9,.25],[-.35,.7,.3],[-.35,.7,.3],[-.31,.12,.16],[.1,-.7,.1]];
 const c=[{vertices:[0,1],bounds:{min:[-.35,-.9,.25],max:[-.35,.7,.3]}},{vertices:[2,3],bounds:{min:[-.35,.12,.16],max:[-.31,.7,.3]}},{vertices:[4],bounds:{min:p[4],max:p[4]}}];assert.deepEqual([...apprenticeStaffPins(p,c)].sort(),[0,1,2]);
});
test('head anchor and robe normalized independently of cast hand',()=>{
 assert.deepEqual(apprenticeHeadAnchor([0,.72,0]),{joint:5,amount:1});assert.equal(apprenticeHeadAnchor([0,.32,0]),null);assert(apprenticeCastHand([.4,-.11,0]));
 const w=apprenticeRobeWeights([0,-.5,0],[9,13,15,19],[.35,.35,.15,.15]);assert(Math.abs(w.weights.reduce((a,b)=>a+b,0)-1)<1e-8);assert(w.indices.every((j,k)=>j<6||j>13||w.weights[k]<.01));
});
test('six closed motion profiles, one rotation per joint',()=>{assert.equal(APPRENTICE_PROFILES.length,6);for(const p of APPRENTICE_PROFILES){assert.equal(new Set(p.tracks.map(t=>t.joint)).size,p.tracks.length);for(const t of p.tracks){assert.equal(t.angles[0],0);assert.equal(t.angles.at(-1),0);}}});

test('satchel cannot inherit thigh rotation and lower robe uses continuous normalized weights',()=>{
 const waist=apprenticeLocomotionWeights([.14,.07,.25],[14,7,8,9],[.8,.08,.09,.03]);
 assert(waist.indices.every((j,k)=>j<14||waist.weights[k]===0));assert(waist.weights[waist.indices.indexOf(0)]>.79);
 const f=(x,y)=>{const a=apprenticeLocomotionWeights([x,y,0],[14,15,18,19],[.25,.25,.25,.25]);assert(Math.abs(a.weights.reduce((s,w)=>s+w,0)-1)<1e-8);assert(a.weights.every(w=>w>=0));return a};
 const l=f(.18,-.92),r=f(-.18,-.92);assert(l.indices.every((j,k)=>j<18||l.weights[k]===0));assert(r.indices.every((j,k)=>j>=18||r.weights[k]===0));
 const a=f(-.001,-.79),b=f(.001,-.79),get=(q,j)=>q.weights[q.indices.indexOf(j)]||0;
 assert(Array.from({length:22},(_,j)=>Math.abs(get(a,j)-get(b,j))).reduce((s,v)=>s+v,0)<.04);
});
