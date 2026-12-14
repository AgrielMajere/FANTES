import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REVIEW_MARINE_RESERVE} from '../src/review-marine-reserve.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {REVIEW_DECISIONS} from '../src/review-decisions.mjs';
import {MARINE_SPAWNS,SEA,seaContains,seaTerrain} from '../src/marine-zone.mjs';

test('all seven archived marine assets are activated exactly once in the western sea, with original provenance and safe depth',()=>{
  assert.equal(REVIEW_MARINE_RESERVE.length,7);
  assert.equal(MARINE_SPAWNS.length,7);
  const wild=readFileSync(new URL('../src/wild.js',import.meta.url),'utf8');
  const sync=readFileSync(new URL('../scripts/sync-review-toys.mjs',import.meta.url),'utf8');
  assert.ok(!sync.includes('REVIEW_MARINE_RESERVE'));
  assert.ok(sync.includes('...REVIEW_CREATURES'));
  assert.ok(wild.includes('MARINE_SPAWNS'));
  for(const m of REVIEW_MARINE_RESERVE){
    const matches=REVIEW_CREATURES.filter(x=>x.modelId===m.modelId);
    assert.equal(matches.length,1,m.modelId);
    const c=matches[0];
    for(const key of ['asset','sourcePath','bytes','sha256','gitBlobSha','license','origin','draftId','sourceCommit'])assert.equal(c[key],m[key],m.modelId+' '+key);
    assert.equal(c.license,'CC0-1.0');
    assert.match(c.gitBlobSha,/^[a-f0-9]{40}$/);
    assert.match(c.sha256,/^[a-f0-9]{64}$/);
    assert.equal(c.zone,'western_sea');
    assert.equal(c.length,m.targetLengthMeters);
    assert.ok(['partial','applied'].includes(REVIEW_DECISIONS[m.modelId].state));
    assert.equal(REVIEW_DECISIONS[m.modelId].draftId,m.draftId);
    const spawns=MARINE_SPAWNS.filter(s=>s.type===c.type);
    assert.equal(spawns.length,1,c.type);
    const s=spawns[0];
    assert.equal(s.length,c.length);
    assert.ok(seaContains(s.x,s.z));
    assert.ok(SEA.level-seaTerrain(s.x,s.z,30)>s.draft+1);
    assert.ok(!wild.includes("spawnReviewed('"+c.type+"'"),'Marine creature must not use land/lake spawning');
  }
});
