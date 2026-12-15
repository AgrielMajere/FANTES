import test from 'node:test';import assert from 'node:assert/strict';
import {Group,SkinnedMesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial} from 'three';
import {InterleavedBuffer,InterleavedBufferAttribute} from 'three';
import {bladeFrame,reshapeBlade,createPilotBladeController,readBladeAttribute,writeBladeAttribute} from '../src/pilot-blade-variants.mjs';
test('blade length variants preserve all seam vertices and original input',()=>{
 const p=new Float32Array([0,0,0,0,.1,0,0,0,.1,.5,0,0,1,0,0]),n=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]);
 const f=bladeFrame(p,p.slice(0,9),[1,0,0]);assert.equal(f.length,1);
 for(const factor of [.8,1,1.2]){const r=reshapeBlade(p,n,f,factor);assert.deepEqual([...r.positions.slice(0,9)],[...p.slice(0,9)]);assert.ok(Math.abs(r.positions[12]-factor)<1e-6);assert.ok(Math.abs(r.length-factor)<1e-6);assert.ok(r.normals.every(Number.isFinite));}
 assert.equal(p[12],1);assert.throws(()=>reshapeBlade(p,n,f,0));
});
test('tagged blade groups ignore renamed objects and isolate cloned weapon geometry',()=>{
 const root=new Group(),originals=[];
 for(const [side,n,capN,seam,sign] of [['right',399,45,17,-1],['left',458,51,19,1]]){
  const group=new Group();group.name='loader_renamed_'+side;group.userData.fantesPilotPart=side;root.add(group);
  const make=(count,cap)=>{const g=new BufferGeometry(),p=[],normals=[];for(let i=0;i<count;i++){const a=(i%seam)*2*Math.PI/seam;p.push(cap?0:sign*(i>=seam?.7:0),cap?Math.cos(a)*.02:0,cap?Math.sin(a)*.02:0);normals.push(0,1,0);}g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('normal',new Float32BufferAttribute(normals,3));const mat=new MeshStandardMaterial();mat.userData.fantesPilotCap=cap;const m=new SkinnedMesh(g,mat);group.add(m);return m;};
  const surface=make(n,false);make(capN,true);originals.push([surface,surface.geometry,surface.geometry.attributes.position.array.slice()]);
 }
 const ctl=createPilotBladeController(root,{cloneGeometry:true});assert.ok(ctl.select('right','long'));assert.ok(ctl.select('left','short'));assert.equal(ctl.state.right.mode,'long');assert.equal(ctl.state.left.mode,'short');for(const [m,g,p] of originals){assert.notEqual(m.geometry,g);assert.deepEqual(g.attributes.position.array,p);}assert.equal(ctl.select('right','toString'),false);ctl.dispose();
});

test('interleaved blade attributes read only position and preserve neighboring attributes',()=>{const b=new InterleavedBuffer(new Float32Array([1,2,3,99,4,5,6,88]),4),a=new InterleavedBufferAttribute(b,3,0);assert.deepEqual([...readBladeAttribute(a)],[1,2,3,4,5,6]);writeBladeAttribute(a,new Float32Array([7,8,9,10,11,12]));assert.deepEqual([...b.array],[7,8,9,99,10,11,12,88]);});
