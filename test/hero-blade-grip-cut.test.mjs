import test from 'node:test';import assert from 'node:assert/strict';
import {splitAtGrips,GRIP_CUTS} from '../scripts/hero-blade-grip-cut.mjs';
test('grip cut refuses open source and degenerate direction',()=>{
 assert.throws(()=>splitAtGrips([0,0,0,1,0,0,0,1,0],[0,1,2]),/manifold/);
 assert.equal(GRIP_CUTS.length,2);assert.equal(GRIP_CUTS[0].side,-1);assert.equal(GRIP_CUTS[1].side,1);
});
