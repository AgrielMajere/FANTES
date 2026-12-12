import test from 'node:test';
import assert from 'node:assert/strict';
import {createForestLure,tickForestLure} from '../src/forest-lure.mjs';
test('forest spirit calls only when visible and within range, not while dialogue is open',()=>{const s=createForestLure();assert.equal(tickForestLure(s,1,13,true),false);assert.equal(tickForestLure(s,1,10,false),false);assert.equal(tickForestLure(s,1,12,true),true);assert.equal(tickForestLure(s,60,10,true),false);assert.equal(s.calls,1);assert.equal(tickForestLure(s,1,17,true),false);assert.equal(tickForestLure(s,1,18,true),false);assert.equal(tickForestLure(s,1,10,true),true);assert.equal(s.calls,2);});
test('rapid exit and reentry does not spam the lure',()=>{const s=createForestLure();assert.ok(tickForestLure(s,0,8,true));assert.equal(tickForestLure(s,1,20,true),false);assert.equal(tickForestLure(s,1,8,true),false);assert.equal(tickForestLure(s,43,8,true),true);});
