import test from 'node:test';
import assert from 'node:assert/strict';
import {vikingShieldAnchor,vikingStrikeHand,vikingCloakWeights,VIKING_PROFILES} from '../scripts/viking-rig.mjs';
test('measured shield faces rigidly anchored to left wrist, not elsewhere',()=>{
 for(const x of [.328,.348,.368,.398])for(const [y,z] of [[.135,.043],[-.165,.043],[.435,.043],[.135,-.27],[.135,.36]])assert.equal(vikingShieldAnchor([x,y,z])?.amount,1);
 assert.equal(vikingShieldAnchor([.2,.135,.043]),null);assert.equal(vikingShieldAnchor([.36,.9,.043]),null);
 assert(vikingStrikeHand([-.33,-.055,.045]));assert(!vikingStrikeHand([-.33,-.055,-.28]));
});
test('rear cloak reduces arm influence without changing normalized weight sum',()=>{
 const w=vikingCloakWeights([-.16,.1,-.29],[10,2,0,0],[.7,.3,0,0]);assert(w[0]<.01);assert(Math.abs(w.reduce((a,b)=>a+b,0)-1)<1e-8);
 assert.equal(vikingCloakWeights([.36,.135,-.24],[9,2,0,0],[.7,.3,0,0]),null);
});
test('each animation has unique joint channels and closes to rest',()=>{
 assert.equal(VIKING_PROFILES.length,6);
 for(const p of VIKING_PROFILES){assert.equal(new Set(p.tracks.map(t=>t.joint)).size,p.tracks.length);for(const t of p.tracks){assert.equal(t.angles[0],0);assert.equal(t.angles.at(-1),0);}}
});
