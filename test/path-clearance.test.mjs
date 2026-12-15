import test from 'node:test';import assert from 'node:assert/strict';
import {routeSegmentClear} from '../src/path-clearance.mjs';
test('rejects water between walkable endpoints and accepts an actual detour',()=>{
 const land=(x,z)=>!(x>2&&x<4&&Math.abs(z)<1);
 assert.equal(routeSegmentClear(0,0,6,0,land),false);
 assert.equal(routeSegmentClear(0,0,0,2,land),true);
 assert.equal(routeSegmentClear(0,2,6,2,land),true);
 assert.equal(routeSegmentClear(6,2,6,0,land),true);
});
test('checks start and end, and rejects invalid coordinates',()=>{
 assert.equal(routeSegmentClear(0,0,4,0,x=>x>0),false);
 assert.equal(routeSegmentClear(0,0,4,0,x=>x<4),false);
 assert.equal(routeSegmentClear(NaN,0,4,0,()=>true),false);
});
