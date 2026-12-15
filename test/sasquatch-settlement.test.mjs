import test from 'node:test';import assert from 'node:assert/strict';import {SASQUATCH_ZONE as z,SASQUATCH_LAND as land,SASQUATCH_PASS as pass,SASQUATCH_ROAD as road,SASQUATCH_BUILDINGS as buildings,SASQUATCH_RESIDENTS as residents} from '../src/sasquatch-settlement.mjs';import {REVIEW_NPC_BY_ID} from '../src/review-npcs.mjs';import {readFileSync} from 'node:fs';const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');test('northern peaceful settlement has independent land, road, large structures and unique dialogue identities',()=>{assert.ok(z.safe&&land.r>z.r);assert.deepEqual(road.at(-1),[z.x,z.z]);assert.ok(pass[0][1]<-400);assert.equal(buildings.length,11);assert.equal(residents.length,6);assert.equal(new Set(residents.map(r=>r[0])).size,6);assert.equal(REVIEW_NPC_BY_ID.r_sasquatch_elder.static,true);for(const r of residents){assert.ok(Math.hypot(r[2],r[3])<z.r);assert.ok(read('src/life_data.js').includes('"'+r[0]+'":'));}for(const b of buildings){assert.ok(Math.hypot(b.dx,b.dz)<z.r);for(const r of residents)assert.ok(Math.hypot(b.dx-r[2],b.dz-r[3])>6);}assert.match(read('src/roster.js'),/SASQUATCH_RESIDENTS.map/);assert.match(read('src/wild.js'),/SASQUATCH_BUILDINGS/);});

import {SASQUATCH_TONES,sasquatchToneRGB} from '../src/sasquatch-settlement.mjs';
test('all six residents have distinct stable color variants without altering shared source',()=>{assert.deepEqual(Object.keys(SASQUATCH_TONES).sort(),residents.map(r=>r[0]).sort());assert.equal(new Set(Object.values(SASQUATCH_TONES).map(v=>v.join(','))).size,6);for(const tone of Object.values(SASQUATCH_TONES)){assert.ok(tone.every(v=>v>=.60&&v<=1));const source=[.8,.5,.3];const result=sasquatchToneRGB(source,tone);assert.deepEqual(source,[.8,.5,.3]);assert.ok(result.every((v,i)=>v<=source[i]&&v>=source[i]*.60));}assert.match(read('src/roster.js'),/sasquatchTone:SASQUATCH_TONES\[id\]/);assert.match(read('src/figures.js'),/body==='nm_review_sasquatch'&&look.sasquatchTone/);});

import {SHOPS,DIALOGS} from '../src/life_data.js';
test('peaceful northern settlement has a working caravan shop and distinct communal buildings',()=>{const shop=SHOPS.sasquatch;assert.equal(shop.goods.length,6);assert.ok(shop.goods.every(g=>g.price>0&&(g.mat||g.use)));assert.ok(DIALOGS.r_sasquatch_trader.s.a.some(a=>a.fx?.shop==='sasquatch'));assert.equal(buildings.filter(b=>b.kind==='home').length,8);for(const kind of ['hall','workshop','store'])assert.equal(buildings.filter(b=>b.kind===kind).length,1);});

import {SASQUATCH_INTERIORS,sasquatchDoor} from '../src/sasquatch-settlement.mjs';
test('all three communal rooms have distinct interiors and approach points outside the building collision',()=>{
 assert.deepEqual(Object.keys(SASQUATCH_INTERIORS).sort(),['hall','store','workshop']);
 for(const b of buildings.filter(b=>b.kind!=='home')){
  const room=SASQUATCH_INTERIORS[b.kind],depth=b.kind==='hall'?9:7;
  const x=z.x+b.dx,zz=z.z+b.dz,yaw=Math.atan2(z.x-x,z.z-zz);
  const p=sasquatchDoor(x,zz,yaw,depth);
  assert.ok(Math.abs(Math.hypot(p.x-x,p.z-zz)-(depth/2+1.7))<1e-9);
  assert.ok(Math.hypot(p.x-z.x,p.z-z.z)<z.r);
  assert.equal(room.fixtures.length,3);assert.ok(room.d<depth);
 }
 assert.equal(new Set(Object.values(SASQUATCH_INTERIORS).flatMap(s=>s.fixtures)).size,9);
 assert.match(read('src/wild.js'),/interactives.push\(\{id:interior.id/);
 assert.match(read('src/life.js'),/SASQUATCH_INTERIORS\).some/);
});
