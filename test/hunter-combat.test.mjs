import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNTER_PREVIEW,HUNTER_ENGINE_BODY,HUNTER_ENGINE_CLIPS,HUNTER_IMPACT,hunterBoltQualified,hunterPreviewQualified} from '../src/hunter-preview.mjs';
import {HUNTER_LANDMARKS,hunterBoltEmission} from '../scripts/hunter-rig.mjs';
import {HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('hunter pilot preserves a single candidate and requires the native firing phase',()=>{
 assert(HERO_CANDIDATE_IDS.has(HUNTER_PREVIEW.body));assert(!MODELS.some(m=>m.id===HUNTER_PREVIEW.body||m.id===HUNTER_ENGINE_BODY));
 assert.deepEqual(new Set(Object.values(HUNTER_ENGINE_CLIPS)),new Set(HUNTER_PREVIEW.clips));assert.deepEqual(HUNTER_IMPACT,{Bow:.39,Cheer:.60});
});
test('calibrated stock rail excludes limbs, string, bottom fitting and wrong socket',()=>{
 const point=[-.36165184,-.20943898,.36529216];
 const points=Array.from({length:39},()=>point);
 const result=hunterBoltEmission([...points,[-.58,-.02,.2],[.28,-.09,.57],[-.38,-.35,.32],[-.37,-.09,.37]],HUNTER_LANDMARKS.RightHand);
 assert(hunterBoltQualified(result));assert(!hunterBoltQualified({...result,count:38}));assert(!hunterBoltQualified({...result,offset:[0,0,0]}));assert(!hunterBoltQualified({...result,point:[NaN,0,0]}));assert(!hunterPreviewQualified({qualified:true}));
});
