import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REVIEW_HEROES,REVIEW_HERO_CANDIDATES,HERO_CANDIDATE_IDS} from '../src/review-heroes.mjs';
import {ELF_MAGE_PLAYABLE,elfMageClassCompatible} from '../src/elf-mage-preview.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('all nine original hero assets remain pinned; eight unqualified candidates stay preview-only',()=>{
 assert.equal(REVIEW_HERO_CANDIDATES.length,9);
 assert.equal(HERO_CANDIDATE_IDS.size,8);
 for(const h of REVIEW_HERO_CANDIDATES){
  assert.equal(h.previewOnly,true); // original source record, not generated asset
  assert.equal(h.license,'CC0-1.0');
  assert.ok(!REVIEW_HEROES.some(x=>x.id===h.id));
  if(h.id===ELF_MAGE_PLAYABLE.id){
   assert.equal(HERO_CANDIDATE_IDS.has(h.id),false);
   assert.equal(MODELS.filter(x=>x.id===h.id).length,1);
   assert.equal(elfMageClassCompatible(h.id,'thinker'),true);
   assert.equal(elfMageClassCompatible(h.id,'strongman'),false);
  }else{
   assert.equal(HERO_CANDIDATE_IDS.has(h.id),true);
   assert.ok(!MODELS.some(x=>x.id===h.id));
  }
 }
 const s=readFileSync(new URL('../src/client/main.ts',import.meta.url),'utf8');
 assert.match(s,/storageError\|\|isHeroCandidate\(\)\|\|incompatibleModel\(\)\)return/);
 assert.match(s,/submit\.disabled=.*isHeroCandidate\(\)\|\|incompatibleModel\(\)/);
});
