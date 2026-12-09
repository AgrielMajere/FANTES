import test from 'node:test';
import assert from 'node:assert/strict';
import {TOYS,TOY_GOODS,TOY_MATERIALS,TOY_SOURCE} from '../src/review-toys.mjs';
import {readFileSync} from 'node:fs';
test('35 distinct reviewed toys have immutable source, integrity and safe item economy',()=>{assert.equal(TOYS.length,35);assert.equal(new Set(TOYS.map(t=>t.id)).size,35);assert.match(TOY_SOURCE,/^https:\/\/raw\.githubusercontent\.com\//);for(const t of TOYS){assert.match(t.sourceCommit,/^[a-f0-9]{40}$/);assert.match(t.sha256,/^[a-f0-9]{64}$/);assert.ok(t.asset.endsWith('.glb'));assert.equal(TOY_MATERIALS[t.id].model,t.asset);assert.ok(TOY_GOODS.find(g=>g.mat===t.id).price>t.price);}});
test('toys use real GLB inventory preview and settlement shop',()=>{const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');assert.match(read('src/rpg.js'),/\.\.\.TOY_MATERIALS/);assert.match(read('src/life_data.js'),/\.\.\.TOY_GOODS/);assert.match(read('src/ui.js'),/mountReviewViewer\(host,\{kind:'archive'/);assert.match(read('scripts/build.mjs'),/await syncReviewToys\(\)/);});
