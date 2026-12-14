import test from 'node:test';
import assert from 'node:assert/strict';
import {BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial,Group} from 'three';
import {furTone,recolorTiltWerewolf,isTiltWerewolf,TILT_WEREWOLF_ID} from '../src/review-werewolf-color.mjs';
test('only exact reviewed model receives optional natural brush palette',()=>{assert.ok(isTiltWerewolf({id:TILT_WEREWOLF_ID}));assert.ok(isTiltWerewolf({aliases:[TILT_WEREWOLF_ID]}));assert.ok(!isTiltWerewolf({id:'other-werewolf'}));});
test('brush recolor preserves opacity, geometry, UV, textures and luminance detail',()=>{
 const geo=new BufferGeometry();const pos=new Float32BufferAttribute([0,0,0,1,0,0,0,1,0],3),uv=new Float32BufferAttribute([0,0,1,0,0,1],2);
 geo.setAttribute('position',pos);geo.setAttribute('uv',uv);geo.setIndex([0,1,2]);geo.setAttribute('color',new Float32BufferAttribute([.1,.1,.1,.3,.9,.9,.9,.7,.3,.2,.1,1],4));
 const mat=new MeshBasicMaterial({vertexColors:true});const root=new Group();root.add(new Mesh(geo,mat));
 const idx=geo.index,result=recolorTiltWerewolf(root),color=geo.attributes.color;
 assert.deepEqual(result,{meshes:1,vertices:3});assert.equal(geo.attributes.position,pos);assert.equal(geo.attributes.uv,uv);assert.equal(geo.index,idx);
 assert.ok(Math.abs(color.getW(0)-.3)<1e-6);assert.ok(Math.abs(color.getW(1)-.7)<1e-6);assert.equal(color.getW(2),1);
 assert.ok(color.getX(1)>color.getX(0));assert.ok(color.getX(1)>color.getZ(1));assert.ok(furTone(1,1,1).every(x=>x<.5));
});
