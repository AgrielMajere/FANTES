import test from 'node:test';import assert from 'node:assert/strict';
import {pilotEngineController} from '../src/pilot-combat.mjs';
test('native preview revisions isolate stale callbacks and repeated spell selections',()=>{
 const calls=[];const inst={resetPilotMotion(){},play(){return true},oneShot(name,o){calls.push(o);return 1;},update(){}};
 const ctl=pilotEngineController(inst,{actions:['Idle','Cast','CastLong'],shots:['Cast','CastLong'],impacts:['Cast','CastLong'],fractions:{Cast:.55,CastLong:.65}});
 assert.ok(ctl.select('Cast'));assert.equal(ctl.state.revision,1);assert.equal(calls[0].hitAt,.55);
 calls[0].onHit();calls[0].onDone();assert.equal(ctl.state.hits,1);
 assert.ok(ctl.select('CastLong'));assert.equal(ctl.state.revision,2);assert.equal(ctl.state.hits,0);assert.equal(ctl.state.completed,0);
 calls[0].onHit();calls[0].onDone();assert.equal(ctl.state.hits,0);assert.equal(ctl.state.completed,0);
 calls[1].onHit();calls[1].onHit();calls[1].onDone();calls[1].onDone();assert.equal(ctl.state.hits,1);assert.equal(ctl.state.completed,1);
 assert.ok(ctl.select('CastLong'));assert.equal(ctl.state.revision,3);assert.equal(ctl.state.hits,0);calls[1].onDone();assert.equal(ctl.state.completed,0);
});
