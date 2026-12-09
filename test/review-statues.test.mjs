import test from 'node:test';
import assert from 'node:assert/strict';
import {REVIEW_STATUES} from '../src/review-statues.mjs';
import {TOYS} from '../src/review-toys.mjs';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('reviewed Sketchfab decor has pinned licensed assets and visible credits',()=>{const credits=JSON.parse(read('src/credits.json'));assert.equal(REVIEW_STATUES.length,2);for(const s of [...REVIEW_STATUES,TOYS.find(t=>t.id==='toy_griffin')]){assert.match(s.sha256,/^[a-f0-9]{64}$/);assert.ok(s.author);assert.ok(credits.some(c=>c.id===s.id&&c.a===s.author&&c.l==='CC-BY-4.0'&&c.u===s.origin));}assert.match(read('src/roster.js'),/\.\.\.REVIEW_STATUES\.map/);assert.match(read('src/newmodels.js'),/static:true,fit:s.fit/);assert.match(read('scripts/sync-review-toys.mjs'),/\.\.\.REVIEW_STATUES/);});
