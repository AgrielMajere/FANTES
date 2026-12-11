import test from 'node:test';
import assert from 'node:assert/strict';
import {REVIEW_NPCS,REVIEW_NPC_BY_ID,REVIEW_NPC_BODIES,REVIEW_NPC_OUTFITS} from '../src/review-npcs.mjs';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('fifty NPCs preserve unique world identities and pinned assets',()=>{assert.equal(REVIEW_NPCS.length,50);assert.equal(REVIEW_NPC_BODIES.size,50);for(const n of REVIEW_NPCS){assert.equal(REVIEW_NPC_BY_ID[n.npcId],n);assert.match(n.sha256,/^[a-f0-9]{64}$/);assert.match(n.sourceCommit,/^[a-f0-9]{40}$/);if((n.nativeClips||n.static)&&n.license!=='CC0-1.0'){assert.equal(n.license,'http://creativecommons.org/licenses/by/4.0/');assert.ok(JSON.parse(read('src/credits.json')).some(c=>c.id===n.id&&c.a===n.author&&c.l==='CC-BY-4.0'));}else assert.equal(n.license,'CC0-1.0');}});
test('reviewed NPCs have lazy bounded loading and native locomotion',()=>{assert.match(read('src/main.js'),/if\(reviewedNpcLoadBusy\|\|n.inst/);assert.match(read('src/main.js'),/if\(REVIEW_NPC_BODIES.has\(n.def.body\)\)continue/);assert.match(read('src/roster.js'),/REVIEW_NPC_BY_ID\[d.id\]/);assert.match(read('src/figures.js'),/def.npcNative && \(name==='Walk'\|\|name==='Run'\)/);assert.match(read('scripts/sync-review-toys.mjs'),/\.\.\.REVIEW_NPCS/);});

test('rift visitors are event gated and have exact dialogue identities',()=>{assert.equal(REVIEW_NPCS.filter(n=>n.event==='rift').length,2);assert.match(read('src/main.js'),/if\(n.def.event&&!n.eventActive\)/);assert.match(read('src/life.js'),/h < 51 \? 'rift'/);assert.match(read('src/life.js'),/syncRift\(cur==='rift',slot\)/);});

test('rift picks deterministic safe points and cleans up on expiry',()=>{const l=read('src/life.js');assert.match(l,/hash\('rift-position:'\+slot\)/);assert.match(l,/pts.every\(\(\[x,z\]\)=>free\(x,z,.65\)\)/);assert.match(l,/riftGate.visible=false;riftSlot=null/);assert.match(read('src/worldmap.js'),/function refreshNpcOptions/);});

test('Lapland delegation preserves unique roles and exact archived NPCs',()=>{const r=read('src/roster.js'),d=read('src/life_data.js');const group=REVIEW_NPCS.filter(n=>n.place.includes('делегація Лапландії'));assert.equal(group.length,4);assert.equal(new Set(group.map(n=>n.npcId)).size,4);for(const n of group){assert.ok(r.includes('T("'+n.npcId+'"'));assert.ok(d.includes('"'+n.npcId+'":'));assert.equal(n.license,'CC0-1.0');}assert.equal(group.filter(n=>n.npcId==='r_santa_claus').length,1);});

test('royal visitors retain separate homeland roles, pinned assets, and dialogues',()=>{const r=read('src/roster.js'),d=read('src/life_data.js');for(const id of ['r_north_king','r_desert_queen']){const n=REVIEW_NPC_BY_ID[id];assert.ok(n&&n.place.includes('Пантеону'));assert.ok(r.includes('T("'+id+'"'));assert.ok(d.includes('"'+id+'":'));}assert.doesNotMatch(r,/Аурелія Вельмонт, благословенна/);assert.doesNotMatch(d,/Аурелія Вельмонт, благословенна/);});

test('Santa shirt is an outfit for one NPC, not a duplicate',()=>{const a=REVIEW_NPC_OUTFITS[0];assert.equal(a.npcId,'r_santa_claus');assert.equal(REVIEW_NPCS.filter(n=>n.npcId===a.npcId).length,1);assert.match(a.gitBlobSha,/^[a-f0-9]{40}$/);assert.match(read('src/life.js'),/n\.obj\.remove\(n\.inst\.obj\);n\.obj\.add\(next\.obj\)/);assert.match(read('src/life_data.js'),/Покажи робочу сорочку/);});

test('ambient creatures use exact native clips with no humanoid combat retarget',()=>{const a=REVIEW_NPCS.filter(n=>n.nativeClips);assert.equal(a.length,5);assert.ok(a.every(n=>n.nativeClips.Idle));assert.equal(a.find(n=>n.npcId==='r_cragle').nativeClips.Walk,undefined);assert.equal(a.find(n=>n.npcId==='r_prowler_dragon').nativeClips.Walk,'Walk');assert.match(read('src/figures.js'),/if\(def\.nativeClips\)/);});

test('orc guard uses original spear-bearing idle, no fabricated walking or combat',()=>{const n=REVIEW_NPC_BY_ID.r_orc_spear_guard;assert.equal(n.nativeClips.Idle,'Take 001');assert.deepEqual(Object.keys(n.nativeClips),['Idle']);assert.match(read('src/roster.js'),/T\("r_orc_spear_guard"[^\n]*stayPut:true/);assert.match(read('src/life_data.js'),/Що відомо про місцевість/);});

test('two new exact CC0 models use stationary noncombat roles until rigging is available',()=>{for(const id of ['r_roman_envoy','r_baby_dragon']){const n=REVIEW_NPC_BY_ID[id];assert.equal(n.license,'CC0-1.0');assert.equal(n.static,true);assert.match(n.gitBlobSha,/^[a-f0-9]{40}$/);assert.ok(read('src/roster.js').includes('T("'+id+'"'));assert.ok(read('src/life_data.js').includes('"'+id+'":'));}});
