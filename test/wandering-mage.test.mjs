import test from 'node:test';
import assert from 'node:assert/strict';
import {MAGE_STOPS,MAGE_TRAVEL_INTERVAL,MAGE_HELP_CHANCE,createMageState,mageTravel,mageHelp,mageDamage,dispatchMageHelp,MAGE_ENCOUNTER_GRACE} from '../src/wandering-mage.mjs';
test('mage follows continuous routes without teleporting and pauses for interaction',()=>{
 const s=createMageState(),from={...MAGE_STOPS[0],heading:0},hero={x:900,z:900},goal=MAGE_STOPS[1];
 const route=(a,b)=>[[b.x,b.z]];
 assert.equal(mageTravel(s,240,from,from,()=>true,route),null);assert.equal(s.journey,null);
 assert.equal(mageTravel(s,0,from,hero,()=>true,route),null);assert.equal(s.journey.goal,goal);
 const initial={...from};mageTravel(s,1,from,hero,()=>true,route,true);assert.equal(from.x,initial.x);assert.equal(from.z,initial.z);
 mageTravel(s,.1,from,hero,()=>true,route);assert.ok(from.moving);assert.ok(Math.abs(Math.hypot(from.x-initial.x,from.z-initial.z)-.145)<1e-7);
 let arrival=null;
 for(let i=0;i<10000&&!arrival;i++)arrival=mageTravel(s,.25,from,hero,()=>true,route);
 assert.equal(arrival,goal);assert.equal(s.visits,1);assert.equal(s.travel,0);assert.ok(Math.hypot(from.x-goal.x,from.z-goal.z)<.05);
});
test('mage rejects routes that cross blocked terrain and retries instead of jumping',()=>{
 const s=createMageState(),from={...MAGE_STOPS[0]},hero={x:900,z:900},start={...from};
 const route=(a,b)=>[[b.x,b.z]];
 assert.equal(mageTravel(s,240,from,hero,p=>Math.hypot(p.x-start.x,p.z-start.z)<1||Math.hypot(p.x-start.x,p.z-start.z)>4,route),null);
 assert.equal(s.journey,null);assert.equal(s.retry,20);assert.equal(from.x,start.x);assert.equal(from.z,start.z);
 mageTravel(s,20,from,hero,()=>true,()=>[[1,2]]);assert.equal(s.journey,null);
});
test('mage only attempts help once per encounter, with four-percent threshold and five-minute cooldown',()=>{const s=createMageState();assert.equal(MAGE_HELP_CHANCE,.04);assert.equal(mageHelp(s,0,true,{},()=>.04),false);assert.equal(mageHelp(s,0,true,{},()=>0),false);mageHelp(s,3,false,null);assert.equal(mageHelp(s,0,true,{},()=>0),true);mageHelp(s,3,false,null);assert.equal(mageHelp(s,296,true,{},()=>0),false);mageHelp(s,3,false,null);assert.equal(mageHelp(s,0,true,{},()=>0),true);assert.equal(s.helps,2);});
test('mage assistance never finishes enemy or exceeds damage cap',()=>{assert.equal(mageDamage(1,100),0);assert.equal(mageDamage(2,100),1);assert.equal(mageDamage(100,100),18);assert.equal(mageDamage(1000,1000),120);});

import {mageWardQuest} from '../src/wandering-mage.mjs';
test('second mage commission requires the first and all materials, then cannot repeat',()=>{const full=id=>({ecto:2,moonstone:1}[id]||0);assert.equal(mageWardQuest({},full).status,'locked');assert.equal(mageWardQuest({mageHerbsDone:true},id=>id==='ecto'?2:0).status,'missing');assert.deepEqual(mageWardQuest({mageHerbsDone:true},full),{status:'ready',items:[['ecto',2],['moonstone',1]],gold:240});assert.equal(mageWardQuest({mageHerbsDone:true,mageWardDone:true},full).status,'done');});

test('target flicker does not reroll the four-percent chance',()=>{
 const s=createMageState();let rolls=0;const roll=()=>{rolls++;return .5;};
 mageHelp(s,0,true,{},roll);
 for(let i=0;i<20;i++){mageHelp(s,.1,false,null,roll);mageHelp(s,.1,true,{},roll);}
 assert.equal(rolls,1);
 mageHelp(s,MAGE_ENCOUNTER_GRACE,false,null,roll);mageHelp(s,0,true,{},roll);
 assert.equal(rolls,2);
});
test('dispatch uses the same nonlethal production damage callback once per encounter',()=>{
 const s=createMageState(),enemy={hp:9,maxHp:100};let casts=0;
 const deliver=(target,amount)=>{casts++;target.hp-=amount;};
 assert.equal(dispatchMageHelp(s,0,false,enemy,deliver,()=>0),0);
 assert.equal(dispatchMageHelp(s,0,true,enemy,deliver,()=>0),8);
 assert.equal(enemy.hp,1);assert.equal(casts,1);
 assert.equal(dispatchMageHelp(s,1,true,enemy,deliver,()=>0),0);
 assert.equal(casts,1);
});
