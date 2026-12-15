import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {PUPPET_SKILL,REVIEW_SUMMONS,PUPPET_ATTACK_INTERVAL,MOON_FORM,MOON_SKILL,moonRemaining} from '../src/review-summons.mjs';import {effectiveSkill} from '../src/progression.mjs';import {MODELS} from '../src/model-catalog.mjs';const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('mage puppet preserves necromancer skeleton and existing three mage spells',()=>{assert.equal(REVIEW_SUMMONS.length,1);assert.ok(!MODELS.some(m=>m.id===REVIEW_SUMMONS[0].id));assert.equal(PUPPET_SKILL.dur,25);assert.equal(PUPPET_SKILL.cd,40);assert.equal(PUPPET_SKILL.mp,26);assert.equal(PUPPET_ATTACK_INTERVAL,1.55);assert.equal(effectiveSkill({},PUPPET_SKILL).mult,.55);const r=read('src/rpg.js');assert.match(r,/anim: 'CastLong' }, PUPPET_SKILL/);assert.match(r,/id: 'raise'[\s\S]*?kind: 'summon'/);assert.match(read('src/main.js'),/Digit4'\) combat.useSkill\(3\)/);assert.match(read('src/ui.js'),/\[78, 134\]/);});

test('full moon is a separate fifth mage spell and expires after exactly 120 game seconds',()=>{assert.equal(MOON_SKILL.dur,120);assert.equal(moonRemaining(120,119),1);assert.equal(moonRemaining(1,1),0);assert.equal(moonRemaining(120,0,false),0);assert.ok(!MODELS.some(m=>m.id===MOON_FORM.id));assert.match(read('src/rpg.js'),/PUPPET_SKILL, MOON_SKILL/);assert.match(read('src/main.js'),/Digit5'\) combat.useSkill\(4\)/);});

import {companionLineClear,moveCompanion} from '../src/review-summons.mjs';
test('companion follows a detour instead of crossing an obstacle',()=>{
 const a={x:0,z:0,heading:0},goal={x:4,z:0},free=(x,z)=>!(x>=1.5&&x<=2.5&&Math.abs(z)<1);
 assert.equal(companionLineClear(a,goal,free),false);
 let plans=0;const path=()=>{plans++;return [[1,1.5],[3,1.5],[4,0]]};
 for(let i=0;i<100;i++){moveCompanion(a,goal,.05,3.2,free,path);assert.ok(free(a.x,a.z));}
 assert.ok(Math.hypot(a.x-goal.x,a.z-goal.z)<.05);assert.ok(plans<5);
});
test('companion cannot move through a blocked route or attack through a wall',()=>{
 const a={x:0,z:0},goal={x:3,z:0},free=(x,z)=>x<1;
 for(let i=0;i<30;i++)moveCompanion(a,goal,.1,3,free,()=>[[3,0]]);
 assert.ok(a.x<1);assert.equal(companionLineClear(a,goal,free),false);
});

test('an established detour is retained even when a direct shortcut appears clear',()=>{
 const a={x:0,z:0,heading:0},goal={x:4,z:0};
 const free=(x,z)=>!(x>=1.5&&x<=2.5&&Math.abs(z)<1);
 let plans=0;const path=()=>{plans++;return [[1,1.5],[3,1.5],[4,0]];};
 for(let i=0;i<100;i++)moveCompanion(a,goal,.05,3.2,free,path);
 assert.equal(plans,1);assert.ok(Math.hypot(a.x-4,a.z)<1e-5);assert.equal(a.routeGoal,null);
 assert.equal(moveCompanion(a,goal,.05,3.2,free,path),false);assert.equal(plans,1);
});
test('invalid or blocked route segments cannot replace a safe detour with an unsafe shortcut',()=>{
 const a={x:0,z:0,heading:0},goal={x:4,z:0};
 const free=(x,z)=>x<1||z>1;
 moveCompanion(a,goal,.1,3.2,free,()=>[[.5,0],[4,0]]);
 assert.ok(a.x<=.5);assert.ok(a.path.every(([x,z])=>free(x,z)));
 for(let i=0;i<40;i++)moveCompanion(a,goal,.05,3.2,free,()=>[[NaN,1],[4,0]]);
 assert.ok(a.x<=.5);assert.ok(Number.isFinite(a.x)&&Number.isFinite(a.z));
});
