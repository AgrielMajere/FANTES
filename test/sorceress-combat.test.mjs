import test from 'node:test';
import assert from 'node:assert/strict';
import {SORCERESS_PREVIEW,SORCERESS_ENGINE_BODY,SORCERESS_ENGINE_CLIPS,SORCERESS_IMPACT,sorceressStaffQualified,sorceressPreviewQualified} from '../src/sorceress-preview.mjs';
import {SORCERESS_QUALIFIED_MOTION} from '../scripts/sorceress-qualified-motion.mjs';
import {HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('sorceress uses the single qualified clip set and authored impact keyframes, privately',()=>{
 assert(HERO_CANDIDATE_IDS.has(SORCERESS_PREVIEW.body));assert(!MODELS.some(m=>m.id===SORCERESS_PREVIEW.body||m.id===SORCERESS_ENGINE_BODY));
 assert.deepEqual(new Set(Object.values(SORCERESS_ENGINE_CLIPS)),new Set(SORCERESS_PREVIEW.clips));
 for(const anim of ['Cast','CastLong'])assert.equal(SORCERESS_QUALIFIED_MOTION.find(x=>x.name===SORCERESS_ENGINE_CLIPS[anim]).selectedProfile.times[2],SORCERESS_IMPACT[anim]);
});
test('sorceress emission belongs to the measured 98-vertex cap and wrist',()=>{
 const s={count:98,point:[-.473894909,.907298148,.346670300],offset:[-.0272185875,.587298148,.0337433756]};
 assert(sorceressStaffQualified(s));assert(!sorceressStaffQualified({...s,count:97}));assert(!sorceressStaffQualified({...s,offset:[0,0,0]}));assert(!sorceressStaffQualified({...s,point:[NaN,0,0]}));assert(!sorceressPreviewQualified({qualified:true}));
});
