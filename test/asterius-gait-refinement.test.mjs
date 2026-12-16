import test from 'node:test';import assert from 'node:assert/strict';
import {gaitAngle,gaitCandidate,ASTERIUS_PROFILES} from '../scripts/asterius-pilot-skin.mjs';
test('periodic cubic gait respects original angular envelope and continuous cycle seam',()=>{
 const a=[0,.28,0,-.28,0],h=1e-5;
 for(let i=0;i<=1000;i++){const t=i/1000,v=gaitAngle(a,t);assert.ok(v>=-.28-1e-9&&v<=.28+1e-9);}
 assert.equal(gaitAngle(a,0),gaitAngle(a,1));
 assert.ok(Math.abs((gaitAngle(a,h)-gaitAngle(a,0))/h-(gaitAngle(a,1)-gaitAngle(a,1-h))/h)<.001);
 for(let k=0;k<5;k++)assert.ok(Math.abs(gaitAngle(a,k/4)-a[k])<1e-9);
});
test('secondary gait articulates additional joints and retains the original limb amplitudes',()=>{
 const p=ASTERIUS_PROFILES.find(p=>p.name==='AsteriusRun'),c=gaitCandidate(p,1);
 assert.equal(c.times.length,61);assert.equal(c.tracks.length,p.tracks.length+8);
 assert.equal(new Set(c.tracks.map(t=>t.joint)).size,c.tracks.length);
 for(const t of c.tracks){assert.equal(t.angles.length,61);assert.ok(Math.abs(t.angles[0]-t.angles.at(-1))<1e-9);}
 assert.equal(Math.max(...c.tracks.find(t=>t.joint==='LeftUpLeg').angles),.28);
 assert.ok(c.tracks.find(t=>t.joint==='LeftFoot').angles.some(v=>Math.abs(v)>.01));
});
