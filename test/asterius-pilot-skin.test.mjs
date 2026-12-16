import test from 'node:test';import assert from 'node:assert/strict';
import {asteriusLandmarks,asteriusAxeMask,ASTERIUS_PROFILES} from '../scripts/asterius-pilot-skin.mjs';
const b={center:[0,0,0],size:[1.3627673,1.9176344,1.6599922]};
test('Asterius calibrated landmarks and axe mask stay on correct anatomical side',()=>{
 const j=asteriusLandmarks(b);assert.equal(Object.keys(j).length,22);assert.ok(Object.values(j).flat().every(Number.isFinite));assert.ok(j.RightHand[0]<0&&j.LeftHand[0]>0);assert.ok(j.Head[1]>j.Hips[1]&&j.Hips[1]>j.RightFoot[1]);
 const s=300/b.size[1],p=[(94-180)/s,(238-265)/s,(540-450)/s];
 assert.equal(asteriusAxeMask(b,p).hand,'RightHand');assert.ok(asteriusAxeMask(b,p).amount>.95);assert.equal(asteriusAxeMask(b,[0,0,0]),null);
});
test('boss locomotion loops and heavy strike impact time are explicit',()=>{
 for(const p of ASTERIUS_PROFILES.slice(0,3))for(const t of p.tracks)assert.equal(t.angles[0],t.angles.at(-1));
 const slam=ASTERIUS_PROFILES.find(p=>p.name==='AsteriusSlam');assert.ok(Math.abs(slam.times[2]*slam.duration-1.25)<1e-8);
});
