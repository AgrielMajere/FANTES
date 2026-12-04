import test from 'node:test';import assert from 'node:assert/strict';
import {AZIMUTH,ELEVATION,DEFAULT_DISTANCE,MIN_DISTANCE,MAX_DISTANCE,clampZoom,cameraOffset,screenMovement,cameraFov} from '../src/arpg-camera.mjs';
test('constant angles at every supported zoom',()=>{for(const d of [MIN_DISTANCE,DEFAULT_DISTANCE,MAX_DISTANCE]){const [x,y,z]=cameraOffset(d);assert.ok(Math.abs(Math.atan2(x,z)-AZIMUTH)<1e-9);assert.ok(Math.abs(Math.atan2(y,Math.hypot(x,z))-ELEVATION)<1e-9);assert.ok(Math.abs(Math.hypot(x,y,z)-d)<1e-9);}});
test('zoom is finite and bounded',()=>{assert.equal(clampZoom(1),MIN_DISTANCE);assert.equal(clampZoom(1000),MAX_DISTANCE);assert.equal(clampZoom(NaN),DEFAULT_DISTANCE);});
test('screen-relative controls are orthonormal',()=>{const a=screenMovement(1,0),b=screenMovement(0,1);assert.ok(Math.abs(a[0]*b[0]+a[1]*b[1])<1e-9);assert.ok(Math.abs(Math.hypot(...a)-1)<1e-9);});
test('portrait field of view expands',()=>{assert.equal(cameraFov(16/9),35);assert.ok(cameraFov(.65)>35);assert.ok(cameraFov(.01)<=65);});
