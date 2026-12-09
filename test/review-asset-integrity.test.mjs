import test from 'node:test';
import assert from 'node:assert/strict';
import {TOYS} from '../src/review-toys.mjs';
import {REVIEW_STATUES} from '../src/review-statues.mjs';
import {REVIEW_NPCS} from '../src/review-npcs.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {gitBlobSha,verifyReviewAsset} from '../scripts/verify-review-asset.mjs';
test('all reviewed assets pin actual archive blobs instead of unoptimized original SHA256',()=>{const all=[...TOYS,...REVIEW_STATUES,...REVIEW_NPCS,...REVIEW_CREATURES];assert.equal(all.length,61);for(const t of all){assert.match(t.gitBlobSha,/^[a-f0-9]{40}$/);assert.match(t.sourceCommit,/^[a-f0-9]{40}$/);assert.match(t.sha256,/^[a-f0-9]{64}$/);}});
test('valid GLB accepts pinned archive bytes and rejects corruption even at equal size',()=>{const b=Buffer.alloc(24);b.write('glTF');b.writeUInt32LE(2,4);b.writeUInt32LE(b.length,8);const meta={bytes:b.length,gitBlobSha:gitBlobSha(b),sha256:'0'.repeat(64)};assert.ok(verifyReviewAsset(b,meta));const bad=Buffer.from(b);bad[23]=1;assert.ok(!verifyReviewAsset(bad,meta));assert.ok(!verifyReviewAsset(b,{...meta,gitBlobSha:'0'.repeat(40)}));});
