import test from 'node:test';
import assert from 'node:assert/strict';
import {SORCERESS_PLAYABLE,sorceressClassCompatible,sorceressEngineClassCompatible,SORCERESS_PREVIEW,SORCERESS_ENGINE_BODY,SORCERESS_ENGINE_CLIPS,SORCERESS_IMPACT,sorceressStaffQualified,sorceressPreviewQualified,sorceressGaitQualified} from '../src/sorceress-preview.mjs';
import {SORCERESS_QUALIFIED_MOTION} from '../scripts/sorceress-qualified-motion.mjs';
import {HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('sorceress uses the single qualified clip set and authored impact keyframes, with mage-only persistent identity',()=>{
 assert(!HERO_CANDIDATE_IDS.has(SORCERESS_PREVIEW.body));assert.equal(MODELS.filter(m=>m.id===SORCERESS_PLAYABLE.id).length,1);assert(!MODELS.some(m=>m.id===SORCERESS_ENGINE_BODY));
 assert(sorceressClassCompatible(SORCERESS_PREVIEW.body,'thinker'));assert(!sorceressClassCompatible(SORCERESS_PREVIEW.body,'strongman'));assert(!sorceressClassCompatible(SORCERESS_ENGINE_BODY,'thinker'));
 assert(sorceressEngineClassCompatible(SORCERESS_PREVIEW.body,'mage'));assert(!sorceressEngineClassCompatible(SORCERESS_PREVIEW.body,'warrior'));assert(!sorceressEngineClassCompatible(SORCERESS_ENGINE_BODY,'archer'));
 assert.deepEqual(new Set(Object.values(SORCERESS_ENGINE_CLIPS)),new Set(SORCERESS_PREVIEW.clips));
 for(const anim of ['Cast','CastLong'])assert.equal(SORCERESS_QUALIFIED_MOTION.find(x=>x.name===SORCERESS_ENGINE_CLIPS[anim]).selectedProfile.times[2],SORCERESS_IMPACT[anim]);
});
test('sorceress emission belongs to the measured 98-vertex cap and wrist',()=>{
 const s={count:98,point:[-.473894909,.907298148,.346670300],offset:[-.0272185875,.587298148,.0337433756]};
 assert(sorceressStaffQualified(s));assert(!sorceressStaffQualified({...s,count:97}));assert(!sorceressStaffQualified({...s,offset:[0,0,0]}));assert(!sorceressStaffQualified({...s,point:[NaN,0,0]}));assert(!sorceressPreviewQualified({qualified:true}));
});

import {sorceressStaffPins,sorceressRepairLocomotion} from '../scripts/sorceress-rig.mjs';
import {diffuseSurfaceScalar} from '../scripts/surface-weight-diffusion.mjs';
test('sorceress gait gate rejects either frozen boot or an insufficient run',()=>{
 const gait=[{name:'SorceressWalk',leftRatio:.08,rightRatio:.083},{name:'SorceressRun',leftRatio:.105,rightRatio:.11}];
 assert(sorceressGaitQualified(gait));assert(!sorceressGaitQualified([gait[0],{...gait[1],rightRatio:.04}]));
 assert(!sorceressGaitQualified([{...gait[0],leftRatio:NaN},gait[1]]));assert(!sorceressGaitQualified([gait[0]]));
});
test('scalar skin field follows indexed surface, preserves boot anchors and excludes separate islands',()=>{
 const xyz=[0,0,0,1,0,0,2,0,0,0,5,0],tri=[0,1,2],fixed=[1,0,1,0];
 const field=diffuseSurfaceScalar(xyz,tri,[0,.1,1,.7],fixed,100);
 assert.equal(field[0],0);assert.equal(field[2],1);assert(Math.abs(field[1]-.5)<1e-8);assert.equal(field[3],.7);
});
test('staff island expansion and exact seam pins preserve full hand binding',()=>{
 const staff={upper:[-.47,.58,.34],lower:[-.35,-.90,.20]};
 const p=[[-.47,.65,.34],[-.47,.66,.35],[-.65,.67,.35],[-.65,.67,.35],[.1,-.91,0],[-.1,-.91,0],[0,-.7,0],[.45,.47,.22]];
 const tri=[0,1,2,4,5,6],{pinned}=sorceressStaffPins(staff,p,tri);
 assert.deepEqual([...pinned].sort((a,b)=>a-b),[0,1,2,3]);
 const ids=Uint16Array.from({length:32},(_,i)=>[13,15,19,9][i%4]),weights=Float32Array.from({length:32},(_,i)=>[.25,.25,.25,.25][i%4]);
 const corrected=sorceressRepairLocomotion(p,Float64Array.from(p.flat()),tri,ids,weights,pinned);
 assert(corrected>0);
 for(let i=0;i<p.length;i++){assert(Math.abs(weights.slice(i*4,i*4+4).reduce((a,b)=>a+b,0)-1)<1e-6);if(pinned.has(i)){assert.equal(ids[i*4],13);assert.equal(weights[i*4],1);}}
 assert.equal(weights[7*4],.25);
});
