import test from 'node:test';
import assert from 'node:assert/strict';
import {APPRENTICE_ENGINE_BODY,APPRENTICE_PLAYABLE,apprenticeClassCompatible,apprenticeEngineClassCompatible,APPRENTICE_ENGINE_CLIPS,APPRENTICE_IMPACT,APPRENTICE_PREVIEW,apprenticeStaffQualified,apprenticePreviewQualified} from '../src/apprentice-preview.mjs';
import {MODELS} from '../src/model-catalog.mjs';
import {HERO_CANDIDATE_IDS,REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
test('public apprentice appears exactly once and only accepts the magic class',()=>{
 assert.equal(APPRENTICE_PLAYABLE.id,APPRENTICE_PREVIEW.body);
 assert.equal(MODELS.filter(m=>m.id===APPRENTICE_PLAYABLE.id).length,1);
 assert(!MODELS.some(m=>m.id===APPRENTICE_ENGINE_BODY));assert(!HERO_CANDIDATE_IDS.has(APPRENTICE_PLAYABLE.id));assert(REVIEW_HERO_CANDIDATES.some(m=>m.id===APPRENTICE_PLAYABLE.id));
 assert(apprenticeClassCompatible(APPRENTICE_PLAYABLE.id,'thinker'));assert(!apprenticeClassCompatible(APPRENTICE_PLAYABLE.id,'strongman'));
 assert(apprenticeEngineClassCompatible(APPRENTICE_PLAYABLE.id,'mage'));assert(!apprenticeEngineClassCompatible(APPRENTICE_PLAYABLE.id,'warrior'));assert(!apprenticeEngineClassCompatible(APPRENTICE_ENGINE_BODY,'archer'));assert(apprenticeEngineClassCompatible('soldier','warrior'));
});
test('apprentice native controller covers every qualified clip and uses authored magic impact phases',()=>{
 assert.notEqual(APPRENTICE_ENGINE_BODY,APPRENTICE_PREVIEW.body);
 assert.deepEqual(new Set(Object.values(APPRENTICE_ENGINE_CLIPS)),new Set(APPRENTICE_PREVIEW.clips));
 assert.deepEqual(APPRENTICE_IMPACT,{Cast:.56,CastLong:.65,Raise:.65});
});
test('staff emission is accepted only on the measured rigid cap and wrist offset',()=>{
 const cap={count:113,point:[-.40950888,.7592566,.29391825],offset:[-.05550888,.6142566,.04191825]};
 assert(apprenticeStaffQualified(cap));assert(!apprenticeStaffQualified({...cap,count:112}));assert(!apprenticeStaffQualified({...cap,point:[0,.7592566,.29391825]}));assert(!apprenticeStaffQualified({...cap,offset:[0,.01,0]}));assert(!apprenticeStaffQualified({...cap,point:[NaN,0,0]}));assert(!apprenticePreviewQualified({qualified:true}));
});
