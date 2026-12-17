import test from 'node:test';import assert from 'node:assert/strict';
import {GIANT_PREVIEW,giantPreviewModel,giantPreviewQualified,GIANT_ENGINE_BODY,GIANT_ENGINE_CLIPS,GIANT_ENGINE_OPTIONS,GIANT_IMPACT} from '../src/giant-preview.mjs';
import {HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
test('giant library preview never unlocks the candidate',()=>{
 assert.ok(HERO_CANDIDATE_IDS.has(GIANT_PREVIEW.body));
 const m=giantPreviewModel({id:'game:'+GIANT_PREVIEW.body,aliases:[GIANT_PREVIEW.modelId]});
 assert.equal(m.giantRig,true);assert.equal(m.aliases.length,1);assert.equal(m.animations.length,7);assert.match(m.worldLocation,/не доступний/);
});
const valid=()=>({qualified:true,vertices:17801,joints:Object.fromEntries(Array.from({length:22},(_,i)=>[i,[0,0,0]])),animations:[...GIANT_PREVIEW.clips],diffusion:[{rigidCount:586,rigidError:0,maxWeightError:1e-8}],deformation:{restMaxDrift:1e-8,clips:GIANT_PREVIEW.clips.map(name=>({name,samples:121,maxOverDouble:0,maxUnderHalf:0,maxStretch:1.8,minRatio:.6}))},selection:GIANT_PREVIEW.clips.slice(0,6).map(name=>({name,scale:.5,trackScales:[.5,1]}))});
test('giant publication gate rejects damaged or incomplete audit',()=>{
 assert.equal(giantPreviewQualified(valid()),true);
 for(const mutate of [r=>r.qualified=false,r=>r.animations.pop(),r=>r.diffusion[0].rigidError=.01,r=>r.deformation.clips[0].minRatio=.49,r=>r.selection[0].trackScales=[.2],r=>r.selection.pop(),r=>r.deformation.clips[0].samples=61]){const r=valid();mutate(r);assert.equal(giantPreviewQualified(r),false);}
});

test('giant internal controller maps native motions without unlocking hero',()=>{
 assert.notEqual(GIANT_ENGINE_BODY,GIANT_PREVIEW.body);
 assert.ok(HERO_CANDIDATE_IDS.has(GIANT_PREVIEW.body));
 assert.deepEqual(Object.values(GIANT_ENGINE_CLIPS).sort(),[...GIANT_PREVIEW.clips].sort());
 assert.deepEqual(GIANT_ENGINE_OPTIONS.impacts,['Attack1H','Attack2H']);
 assert.deepEqual(GIANT_IMPACT,{Attack1H:.53,Attack2H:.68});
});
