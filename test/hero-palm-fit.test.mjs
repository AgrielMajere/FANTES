import test from 'node:test';import assert from 'node:assert/strict';
import {Vector3,Group,Bone,SkinnedMesh,Skeleton,BufferGeometry,Float32BufferAttribute,Uint16BufferAttribute,MeshBasicMaterial} from 'three';
import {estimatePalm,measureHeroPalms} from '../src/hero-palm-fit.mjs';
const v=(...a)=>new Vector3(...a);
function cloud(){const p=[];for(let i=0;i<8;i++)for(let j=0;j<5;j++)p.push(v(.035+i*.006,(j-2)*.009,Math.sin(i)*.003));return p;}
test('palm estimator uses unique proximal points and rejects far weapon vertices',()=>{const pts=cloud(),fit=estimatePalm([...pts,...pts,v(1,0,0)],v(0,0,0),v(-.20,0,0));assert.ok(fit);assert.equal(fit.samples,40);assert.ok(fit.center.x>.035&&fit.center.x<.08);assert.equal(estimatePalm([v(.05,0,0)],v(0,0,0),v(-.20,0,0)),null);});
test('weighted surface measurement uses the actual hand vertices and caches local frame',()=>{
 const root=new Group(),elbow=new Bone(),hand=new Bone();elbow.name='LeftForeArm';hand.name='LeftHand';hand.position.x=.20;elbow.add(hand);root.add(elbow);
 const g=new BufferGeometry(),p=cloud().map(x=>x.add(v(.20,0,0)));g.setAttribute('position',new Float32BufferAttribute(p.flatMap(x=>x.toArray()),3));g.setAttribute('skinIndex',new Uint16BufferAttribute(p.flatMap(()=>[1,0,0,0]),4));g.setAttribute('skinWeight',new Float32BufferAttribute(p.flatMap(()=>[1,0,0,0]),4));
 const mesh=new SkinnedMesh(g,new MeshBasicMaterial());root.add(mesh);root.updateMatrixWorld(true);mesh.bind(new Skeleton([elbow,hand]));
 const f=measureHeroPalms(root,(r,k)=>r.getObjectByName(k));assert.ok(f.Left.localCenter);assert.ok(f.Left.localCenter[0]>.035&&f.Left.localCenter[0]<.08);assert.equal(measureHeroPalms(root,()=>null),f);
});
