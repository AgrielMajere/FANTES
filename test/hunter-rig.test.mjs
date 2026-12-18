import test from 'node:test';
import assert from 'node:assert/strict';
import {hunterCrossbowCore,hunterCrossbowPins,hunterCoatWeights,HUNTER_PROFILES} from '../scripts/hunter-rig.mjs';
test('crossbow core and index island selection preserve the full stock, bow and seam',()=>{
 const pts=[[-.41,-.24,.35],[-.24,.01,-.1],[-.24,.01,-.1],[.15,.21,-.20],[.28,-.09,.57],[.12,-.60,-.4]];
 const comps=[{vertices:[0,1],bounds:{min:[-.41,-.24,-.1],max:[-.24,.01,.35]}},{vertices:[2],bounds:{min:pts[2],max:pts[2]}},{vertices:[3,5],bounds:{min:[.12,-.6,-.4],max:[.15,.21,-.20]}},{vertices:[4],bounds:{min:pts[4],max:pts[4]}}];
 assert(hunterCrossbowCore(pts[0]));assert(!hunterCrossbowCore(pts[1]));assert.deepEqual([...hunterCrossbowPins(pts,comps)].sort(),[0,1,2,4]);
});
test('long coat reduces arm influence without losing normalized weights',()=>{
 const w=hunterCoatWeights([.15,-.42,-.28],[10,2,0,0],[.6,.4,0,0]);assert(Math.abs(w.reduce((a,b)=>a+b,0)-1)<1e-8);assert(w[0]<.01);assert.equal(hunterCoatWeights([-.40,-.25,.35],[13,2,0,0],[.7,.3,0,0]),null);
});
test('six profiles have one rotation channel per joint, and close to rest',()=>{
 assert.equal(HUNTER_PROFILES.length,6);for(const p of HUNTER_PROFILES){assert.equal(new Set(p.tracks.map(t=>t.joint)).size,p.tracks.length);for(const t of p.tracks){assert.equal(t.angles[0],0);assert.equal(t.angles.at(-1),0);}}
});
