import test from 'node:test';import assert from 'node:assert/strict';
import {ELF_MAGE_PLAYABLE,elfMageClassCompatible,elfMageEngineClassCompatible} from '../src/elf-mage-preview.mjs';
import {HERO_CANDIDATE_IDS,REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('persistent elf mage uses canonical source ID, only magic class, and is no longer a creation candidate',()=>{
 const body=ELF_MAGE_PLAYABLE.id;
 assert.equal(MODELS.filter(m=>m.id===body).length,1);
 assert.equal(HERO_CANDIDATE_IDS.has(body),false);
 assert.ok(REVIEW_HERO_CANDIDATES.some(m=>m.id===body&&m.gitBlobSha));
 assert.equal(elfMageClassCompatible(body,'thinker'),true);
 for(const cls of ['strongman','longlived','ascetic',undefined])assert.equal(elfMageClassCompatible(body,cls),false);
 assert.equal(elfMageEngineClassCompatible(body,'mage'),true);
 assert.equal(elfMageEngineClassCompatible(body,'warrior'),false);
 assert.equal(elfMageClassCompatible('soldier','strongman'),true);
});
