import test from 'node:test';import assert from 'node:assert/strict';
import {fitClubHead,clubHeadQualified,sweptClubContact,createClubTrial,applyClubTrial,summarizeClubTrial} from '../src/giant-club-contact.mjs';
test('rigid vertex head fitting and validation',()=>{const points=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])points.push([x+2,y,z]);const f=fitClubHead(points,[1,0,0]);assert.deepEqual(f.center,[2,0,0]);assert.deepEqual(f.offset,[1,0,0]);assert.equal(f.radius,Math.sqrt(3));assert.ok(clubHeadQualified(f));assert.throws(()=>fitClubHead(points.slice(0,2),[0,0,0]));});
test('swept contact includes intermediate positions, excludes distant or invalid targets',()=>{const a={center:[0,0,0],radius:.2},b={center:[2,0,0],radius:.2};assert.equal(sweptClubContact(a,b,{center:[1,.25,0],radius:.1}),true);assert.equal(sweptClubContact(a,b,{center:[1,.5,0],radius:.1}),false);assert.equal(sweptClubContact(a,a,{center:[0,0,0],radius:0}),true);assert.equal(sweptClubContact(a,b,{center:[NaN,0,0],radius:1}),false);});

test('fixed target damage occurs once per swing, misses remain intact and invalid samples do no damage',()=>{
 const trial=createClubTrial(),a={center:[0,2,0],radius:.25},b={center:[1,2,0],radius:.25};
 assert.equal(trial.targets.length,892);
 assert.equal(applyClubTrial(trial,a,b,NaN),0);
 assert.ok(applyClubTrial(trial,a,b,25)>0);
 const result=summarizeClubTrial(trial);assert.equal(result.damage,25*result.contacts);assert.equal(result.farHp,100);assert.equal(result.duplicateDamage,false);
 assert.equal(applyClubTrial(trial,a,b,25),0);
 assert.equal(summarizeClubTrial(trial).damage,result.damage);
 const newSwing=createClubTrial();assert.equal(applyClubTrial(newSwing,a,b,25),result.damage);
});
