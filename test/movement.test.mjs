import test from 'node:test';import assert from 'node:assert/strict';import {advancePath,advanceDirection,smoothFactor} from '../src/movement.mjs';
const agent=path=>({x:0,z:0,path:path.map(p=>p.slice()),moving:false,heading:0});
test('intermediate waypoint does not lose movement budget or switch to idle',()=>{const a=agent([[.1,0],[.2,0],[1,0]]);advancePath(a,.35);assert.ok(Math.abs(a.x-.35)<1e-8);assert.equal(a.moving,true);assert.equal(a.path.length,1);});
test('same movement distance across variable frame times',()=>{const a=agent([[.11,0],[.23,0],[5,0]]),b=agent([[.11,0],[.23,0],[5,0]]);for(let i=0;i<60;i++)advancePath(a,4.4/60);for(const dt of [.10,.07,.03,.10,.10,.10,.10,.10,.10,.10,.10])advancePath(b,4.4*dt);assert.ok(Math.abs(a.x-b.x)<1e-7);});
test('arrival callback runs only once',()=>{let n=0;const a=agent([[.1,0]]);a.onArrive=()=>n++;advancePath(a,1);advancePath(a,1);assert.equal(n,1);assert.equal(a.x,.1);});
test('collision stops movement safely without false arrival',()=>{const a=agent([[1,0]]);advancePath(a,.5,()=>[0,0]);assert.equal(a.moving,false);assert.equal(a.path.length,1);});
test('keyboard movement is substepped for collision',()=>{const a=agent([]);let steps=0;advanceDirection(a,1,0,.45,(x,z)=>{steps++;return [x,z]});assert.equal(steps,3);assert.ok(Math.abs(a.x-.45)<1e-8);});
test('rotation damping independent of frame split',()=>{assert.ok(Math.abs((1-smoothFactor(.1,14))-(1-smoothFactor(.05,14))**2)<1e-9);});
