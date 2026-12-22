import test from 'node:test';
import assert from 'node:assert/strict';
import {APPRENTICE_ENGINE_BODY,APPRENTICE_ENGINE_CLIPS,APPRENTICE_IMPACT,APPRENTICE_PREVIEW,apprenticeStaffQualified,apprenticePreviewQualified} from '../src/apprentice-preview.mjs';
test('apprentice native controller covers every qualified clip and uses authored magic impact phases',()=>{
 assert.notEqual(APPRENTICE_ENGINE_BODY,APPRENTICE_PREVIEW.body);
 assert.deepEqual(new Set(Object.values(APPRENTICE_ENGINE_CLIPS)),new Set(APPRENTICE_PREVIEW.clips));
 assert.deepEqual(APPRENTICE_IMPACT,{Cast:.56,CastLong:.65,Raise:.65});
});
test('staff emission is accepted only on the measured rigid cap and wrist offset',()=>{
 const cap={count:113,point:[-.40950888,.7592566,.29391825],offset:[-.05550888,.6142566,.04191825]};
 assert(apprenticeStaffQualified(cap));assert(!apprenticeStaffQualified({...cap,count:112}));assert(!apprenticeStaffQualified({...cap,point:[0,.7592566,.29391825]}));assert(!apprenticeStaffQualified({...cap,offset:[0,.01,0]}));assert(!apprenticeStaffQualified({...cap,point:[NaN,0,0]}));assert(!apprenticePreviewQualified({qualified:true}));
});
