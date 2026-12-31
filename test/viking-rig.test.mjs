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
 assert.equal(VIKING_PROFILES.length,7);
 for(const p of VIKING_PROFILES){assert.equal(new Set(p.tracks.map(t=>t.joint)).size,p.tracks.length);for(const t of p.tracks){assert.equal(t.angles[0],0);assert(Math.abs(Math.sin(t.angles.at(-1)/2))<1e-8);}}
});
test('qualified Viking gait uses dense periodic tracks with stronger articulation',async()=>{
 const {vikingQualifiedMotion}=await import('../scripts/viking-rig.mjs');
 for(const name of ['VikingWalk','VikingRun']){
  const p=vikingQualifiedMotion(VIKING_PROFILES.find(p=>p.name===name));
  assert.equal(p.times.length,61);
  for(const t of p.tracks){assert.equal(t.angles.length,61);assert.equal(t.angles[0],t.angles.at(-1));assert(t.angles.every(Number.isFinite));}
  assert(Math.max(...p.tracks[0].angles)>=.25);
 }
});
test('cape smoothing retains exactly rigid shield and normalizes all influences',async()=>{
 const {refineVikingWeights}=await import('../scripts/viking-rig.mjs');
 const xyz=new Float64Array([.36,.135,.043,.36,.15,.045,.36,.14,.06,-.1,-.4,-.31,-.12,-.42,-.31,-.1,-.42,-.29]);
 const ids=new Uint16Array([9,0,0,0,9,0,0,0,9,0,0,0,18,0,0,0,18,0,0,0,18,0,0,0]);
 const weights=new Float32Array([1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]);
 const r=refineVikingWeights(xyz,new Uint16Array([0,1,2,3,4,5]),ids,weights);
 for(let i=0;i<6;i++)assert(Math.abs(r.weights.slice(i*4,i*4+4).reduce((s,x)=>s+x,0)-1)<1e-6);
 for(let i=0;i<3;i++){assert.equal(r.joints[i*4],9);assert.equal(r.weights[i*4],1);}
 assert.equal(r.joints[12],0);assert(r.weights[12]>.95);
});
test('cape bend is anchored at the hem cut and gait correction loops to rest',async()=>{
 const {vikingCapeBend,vikingCapeWeight}=await import('../scripts/viking-cape.mjs');
 for(const z of [-.22,-.27,-.35])assert.deepEqual(vikingCapeBend(-.2,z),{dy:0,dz:0,theta:0});
 const b=vikingCapeBend(-.65,-.27);assert(b.dz<-.2);assert(b.dy>0);
 for(const name of ['VikingWalk','VikingRun']){
  assert.equal(vikingCapeWeight(name,0),0);assert(vikingCapeWeight(name,1)<1e-12);
  assert(vikingCapeWeight(name,.25)>.6);assert(vikingCapeWeight(name,.5)<1e-12);
 }
 assert.equal(vikingCapeWeight('VikingStrike',.25),0);
});
test('outward weapon fit rotates rigidly around the proximal grip and is reversible',async()=>{
 const {VIKING_GRIP_FIT:{pivot},vikingGripTransform:f}=await import('../scripts/viking-weapon-fit.mjs');
 assert.deepEqual(f(pivot),[...pivot]);
 const a=[-.37,-.34,-.31],b=[-.35,-.18,-.17],distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i])),r=f(a);
 assert(r[0]<a[0]-.08);assert(Math.abs(distance(f(a),f(b))-distance(a,b))<1e-9);
 assert(distance(f(r,{inverse:true}),a)<1e-9);
 assert(Math.abs(Math.hypot(...f([1,0,0],{normal:true}))-1)<1e-9);
});
test('Viking private native controller maps only authored actions and stays outside creation',async()=>{
 const {VIKING_ENGINE_BODY,VIKING_ENGINE_CLIPS,VIKING_IMPACT,VIKING_PREVIEW,vikingEngineSupports}=await import('../src/viking-preview.mjs');
 const {HERO_CANDIDATE_IDS,REVIEW_HERO_CANDIDATES}=await import('../src/review-heroes.mjs');
 assert(HERO_CANDIDATE_IDS.has(VIKING_PREVIEW.body));assert(!REVIEW_HERO_CANDIDATES.some(h=>h.id===VIKING_ENGINE_BODY));
 assert(Object.values(VIKING_ENGINE_CLIPS).every(n=>VIKING_PREVIEW.clips.includes(n)));assert(vikingEngineSupports('Spin'));assert.equal(VIKING_IMPACT.Spin,.52);assert(!vikingEngineSupports('Cast'));
 for(const name of ['Attack1H','Slash','SlashH','Attack2H'])assert.equal(VIKING_IMPACT[name],.53);
});

test('release builds do not register the private Viking combat body',async()=>{
 const {VIKING_ENGINE_BODY,VIKING_PREVIEW}=await import('../src/viking-preview.mjs');
 const old=globalThis.window;globalThis.window={};
 try{const {BODIES}=await import('../src/figures.js');await import('../src/newmodels.js');
 assert(!BODIES[VIKING_ENGINE_BODY]);assert.equal(BODIES[VIKING_PREVIEW.body].previewOnly,true);}
 finally{if(old===undefined)delete globalThis.window;else globalThis.window=old;}
});
test('whirlwind rotates a full turn before returning to rest',()=>{
 const p=VIKING_PROFILES.find(p=>p.name==='VikingSpin'),a=p.tracks.find(t=>t.joint==='Hips').angles;
 assert.equal(a.at(-1),2*Math.PI);
 assert.equal(a[p.times.indexOf(.52)],Math.PI);
 assert(a.slice(2).every((v,i)=>v>a[i+1]));
});
