import test from 'node:test';import assert from 'node:assert/strict';
import {elfMageGarmentCorrection} from '../scripts/elf-mage-rig.mjs';
import {paintMageFace,lowerFaceMask,repairMageMaterialPixel} from '../scripts/elf-mage-face-texture.mjs';
test('garment correction removes left-arm bleed, preserves sleeve and existing bone slots',()=>{
 const j=[8,2,0,7],w=[.35,.4,.15,.1],r=elfMageGarmentCorrection([.08,.08,0],j,w);
 assert.deepEqual(r.indices,j);assert.ok(r.after<.01);assert.ok(Math.abs(r.weights.reduce((s,v)=>s+v,0)-1)<1e-12);
 assert.deepEqual(elfMageGarmentCorrection([.35,0,0],j,w).weights,w);
 assert.deepEqual(elfMageGarmentCorrection([-.31,.9,.27],[13,0,1,2],[1,0,0,0]).weights,[1,0,0,0]);
});
test('face repaint adds bounded eye detail and preserves unrelated texture',()=>{
 const source=[190,145,125];assert.deepEqual(paintMageFace(source,0,0),source);
 const pupil=paintMageFace(source,244,282),sclera=paintMageFace(source,259,282);
 assert.ok(pupil[0]<100&&sclera[0]>175);assert.ok([...pupil,...sclera].every(v=>v>=0&&v<=255));
});

import {applyElfMageTextureQuality} from '../src/elf-mage-preview.mjs';
test('mage filtering respects GPU and updates shared textures once',()=>{
 let updates=0;const shared={anisotropy:1,set needsUpdate(v){if(v)updates++;}};
 const obj={traverse(fn){fn({isMesh:true,material:[{map:shared,roughnessMap:shared},{normalMap:shared}]});}};
 assert.deepEqual(applyElfMageTextureQuality(obj,16),{textures:1,anisotropy:8});
 assert.equal(updates,1);
 applyElfMageTextureQuality(obj,16);assert.equal(updates,1);
 assert.deepEqual(applyElfMageTextureQuality(obj,4),{textures:1,anisotropy:4});
 assert.equal(updates,2);
});

test('face restoration suppresses old smeared lip and nose marks and keeps contours',()=>{
 const source=[132,61,53],lip=paintMageFace(source,335,405),nostril=paintMageFace(source,290,368),skin=paintMageFace(source,300,377);
 assert.ok(lip[0]>170&&lip[1]>115);assert.ok(nostril[0]<skin[0]);
});

test('lower face replacement suppresses baked stains; material repair is local',()=>{
 assert.equal(lowerFaceMask(100,100),0);assert.equal(lowerFaceMask(300,382),1);
 const clean=paintMageFace([201,157,140],300,378),stained=paintMageFace([55,25,20],300,378);
 assert.ok(clean.every((v,i)=>Math.abs(v-stained[i])<=2));
 assert.deepEqual(repairMageMaterialPixel([13,45,67],0,'normal'),[13,45,67]);
 const n=repairMageMaterialPixel([70,190,160],1,'normal');
 assert.ok(Math.abs(n[0]-128)<6&&Math.abs(n[1]-128)<6&&n[2]>249);
 const orm=repairMageMaterialPixel([50,20,180],1,'orm');
 assert.ok(orm[0]>210&&orm[1]>140&&orm[2]<15);
 assert.deepEqual(repairMageMaterialPixel([50,20,180],0,'orm'),[50,20,180]);
});
