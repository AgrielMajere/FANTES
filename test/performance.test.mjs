import test from 'node:test';import assert from 'node:assert/strict';import {frameDelta,fpsFromWindow,nextQuality,pixelRatio} from '../src/performance.mjs';
test('slow frames are measured honestly',()=>{assert.equal(frameDelta(.2),.10);assert.equal(fpsFromWindow(5,1),5);});
test('quality downshift after consecutive slow windows',()=>{assert.equal(nextQuality('high',15,2),'medium');assert.equal(nextQuality('medium',15,2),'low');assert.equal(nextQuality('medium',15,1),'medium');assert.equal(nextQuality('low',15,8),'low');});
test('pixel budget on high resolution displays',()=>{assert.equal(pixelRatio(2,1920,1080,1.25),1);assert.equal(pixelRatio(2,3840,2160,1.25),.5);assert.equal(pixelRatio(1,1280,720,1),1);});
