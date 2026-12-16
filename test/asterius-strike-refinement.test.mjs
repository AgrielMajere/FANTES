import test from 'node:test';import assert from 'node:assert/strict';
import {strikeAngle,strikeCandidate,ASTERIUS_PROFILES} from '../scripts/asterius-pilot-skin.mjs';
test('nonuniform strike sampling retains exact impact, anticipation and recovery without overshoot',()=>{
 for(const p of ASTERIUS_PROFILES.filter(p=>/Asterius(Attack|Slam|Hit)/.test(p.name))){
  const c=strikeCandidate(p,1.35),times=p.times||[0,.25,.5,.75,1];
  assert.ok(c.times.length>=61);assert.ok(c.times.every((x,i)=>!i||x>c.times[i-1]));
  assert.equal(new Set(c.tracks.map(t=>t.joint)).size,c.tracks.length);
  for(const t of p.tracks){
   const out=c.tracks.find(x=>x.joint===t.joint);
   for(let i=0;i<times.length;i++){const k=c.times.indexOf(times[i]);assert.ok(k>=0);assert.ok(Math.abs(out.angles[k]-1.35*t.angles[i])<1e-9);}
   assert.ok(out.angles.every(x=>x>=Math.min(...t.angles)*1.35-1e-9&&x<=Math.max(...t.angles)*1.35+1e-9));
  }
  assert.ok(c.tracks.every(t=>t.angles.every(Number.isFinite)&&t.angles[0]===0&&t.angles.at(-1)===0));
 }
});
test('impact is preserved in the heavy slam at exactly 1.25 seconds',()=>{
 const p=ASTERIUS_PROFILES.find(p=>p.name==='AsteriusSlam'),c=strikeCandidate(p,1.6);
 const i=c.times.indexOf(1.25/1.63);assert.ok(i>=0);
 assert.ok(Math.abs(c.times[i]*c.duration-1.25)<1e-9);
 assert.ok(Math.abs(c.tracks.find(t=>t.joint==='RightArm').angles[i]-.4)<1e-9);
});
