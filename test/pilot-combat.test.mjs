import test from 'node:test';import assert from 'node:assert/strict';
import {PILOT_ENGINE_BODY,PILOT_NATIVE_CLIPS,PILOT_ENGINE_ACTIONS,pilotEngineController} from '../src/pilot-combat.mjs';
import {MODELS} from '../src/model-catalog.mjs';
test('native clips map supported engine actions, not unverified spells or ranged attacks',()=>{assert.ok(PILOT_ENGINE_ACTIONS.every(a=>PILOT_NATIVE_CLIPS[a]));assert.equal(PILOT_NATIVE_CLIPS.DeathB,'PilotDeath');assert.equal(PILOT_NATIVE_CLIPS.Attack2H,'PilotPower');assert.equal(PILOT_NATIVE_CLIPS.Cheer,'PilotCry');assert.equal(PILOT_NATIVE_CLIPS.Spin,'PilotSpin');assert.equal(PILOT_NATIVE_CLIPS.Cast,undefined);assert.ok(!MODELS.some(m=>m.id===PILOT_ENGINE_BODY));});
test('engine controller attack callback once, final death, reset to walk',()=>{
 let pending=null,time=0,moves=0;const inst={resetPilotMotion(){pending=null;time=0;},play(){return {};},oneShot(n,o){pending=o;time=0;return 1;},update(dt,moving){if(moving)moves++;if(pending){const prev=time;time+=dt;if(prev<.5&&time>=.5)pending.onHit?.();if(time>=1){const p=pending;pending=null;p.onDone();}}}};
 const c=pilotEngineController(inst);assert.ok(c.select('Attack1H'));for(let i=0;i<30;i++)c.tick(.05);assert.equal(c.state.hits,1);assert.equal(c.state.completed,1);
 assert.ok(c.select('Death'));for(let i=0;i<30;i++)c.tick(.05);assert.equal(c.state.dead,true);assert.equal(c.state.hits,0);
 assert.ok(c.select('Walk'));c.tick(.1);assert.equal(c.state.dead,false);assert.equal(c.state.completed,0);assert.equal(moves,1);assert.equal(c.select('Cast'),false);
});