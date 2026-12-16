import test from 'node:test';import assert from 'node:assert/strict';
import {gripSignedGap,measureGripContact,optimizeGripContact} from '../src/knight-grip-contact.mjs';
const h={length:.2,top:.018,bottom:.02,segments:8};
test('octagonal handle gap distinguishes inside, surface, and outside caps',()=>{
 assert.ok(gripSignedGap([0,0,0],h)<0);
 assert.ok(Math.abs(gripSignedGap([0,0,.019],h))<1e-10);
 assert.ok(gripSignedGap([0,.12,0],h)>.019);
 assert.ok(gripSignedGap([0,0,.04],h)>.018);
});
test('bounded contact fit improves an offset synthetic five-digit sample without increasing penetration',()=>{
 const samples=['Thumb','Index','Middle','Ring','Pinky'].map((digit,i)=>({digit,point:[.016,(i-2)*.025,.019]}));
 const r=optimizeGripContact(samples,h);
 assert.ok(r.best.score<=r.baseline.score);assert.ok(r.best.penetrating<=r.baseline.penetrating);
 assert.ok(r.best.offset.every(x=>Math.abs(x)<=.024));
 assert.equal(measureGripContact([],h).contactDigits,0);
});