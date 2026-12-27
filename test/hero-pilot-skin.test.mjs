import test from 'node:test';import assert from 'node:assert/strict';
import {Document,NodeIO} from '@gltf-transform/core';
import {darkElfLandmarks,darkElfBladeBlend,vertexWeights,skinPilot,addPilotAnimations,PILOT_MOTION_PROFILES,PILOT_WARRIOR_PROFILES} from '../scripts/hero-pilot-skin.mjs';
import {PILOT_SOCKETS,socketFrame} from '../src/pilot-equipment.mjs';
import {auditHeroDeformation} from '../scripts/audit-hero-deformation.mjs';
import {REQUIRED_JOINTS} from '../scripts/hero-rig-geometry.mjs';
const b={min:[-.66,-.958,-.293],max:[.646,.949,.292],center:[-.007,-.0045,-.0005],size:[1.306,1.907,.585]};
test('pilot uses 22 distinct anatomical landmarks and normalized weights',()=>{
 const joints=darkElfLandmarks(b);assert.equal(Object.keys(joints).length,22);assert.ok(joints.LeftHand[0]>joints.RightHand[0]);assert.ok(joints.Head[1]>joints.Hips[1]);
 for(const p of Object.values(joints)){const w=vertexWeights(p,joints);assert.equal(w.indices.length,4);assert.equal(new Set(w.indices).size,4);assert.ok(Math.abs(w.weights.reduce((a,b)=>a+b,0)-1)<1e-8);}
 const w=vertexWeights([-.5,0,0],joints,'RightHand');assert.equal(w.indices[0],REQUIRED_JOINTS.indexOf('RightHand'));assert.equal(w.weights[0],1);
});
test('pilot skin exports real joints weights and nine skeletal clips preserving mesh positions',async()=>{
 const d=new Document(),buf=d.createBuffer(),p=d.createAccessor().setType('VEC3').setArray(new Float32Array([-.3,0,0,.3,0,0,0,.8,0])).setBuffer(buf);
 const m=d.createMesh().addPrimitive(d.createPrimitive().setAttribute('POSITION',p)),n=d.createNode().setMesh(m),s=d.createScene().addChild(n);d.getRoot().setDefaultScene(s);
 const res=skinPilot(d,darkElfLandmarks(b));addPilotAnimations(d,res.bones);assert.equal(res.vertices,3);assert.ok(res.maxWeightError<1e-5);
 const io=new NodeIO(),out=await io.readBinary(await io.writeBinary(d)),root=out.getRoot();
 assert.equal(root.listSkins()[0].listJoints().length,22);assert.equal(root.listAnimations().length,9);
 assert.deepEqual([...root.listMeshes()[0].listPrimitives()[0].getAttribute('POSITION').getArray()],[...p.getArray()]);
 assert.equal(root.listMeshes()[0].listPrimitives()[0].getAttribute('WEIGHTS_0').getCount(),3);
 for(const s of PILOT_SOCKETS){const bone=root.listSkins()[0].listJoints().find(n=>n.getName()===s.bone);const socket=bone.listChildren().find(n=>n.getName()===s.name);assert.ok(socket);assert.equal(socket.getMesh(),null);assert.ok(Math.abs(Math.hypot(...socket.getRotation())-1)<1e-6);const before=socket.getWorldMatrix().slice();bone.setTranslation(bone.getTranslation().map((x,i)=>x+(i===0?.1:0)));assert.ok(Math.abs(socket.getWorldMatrix()[12]-before[12]-.1)<1e-6);bone.setTranslation(bone.getTranslation().map((x,i)=>x-(i===0?.1:0)));}
 const death=root.listAnimations().find(a=>a.getName()==='PilotDeath');assert.ok(death);assert.equal(death.listChannels().length,7);
 const tr=death.listChannels().find(c=>c.getTargetPath()==='translation');assert.equal(tr.getTargetNode().getName(),'Hips');assert.equal(tr.getSampler().getInput().getCount(),61);
 const audit=auditHeroDeformation(out,41).clips.find(c=>c.name==='PilotDeath');assert.equal(audit.samples,121);assert.ok(Math.abs(audit.minFloorError)<.005&&Math.abs(audit.maxFloorError)<.005);
});

test('blade transition and centerline weights remain continuous and normalized',()=>{
 const j=darkElfLandmarks(b);const dense=p=>{const r=vertexWeights(p,j,darkElfBladeBlend(p));const d=Array(22).fill(0);r.indices.forEach((i,k)=>d[i]+=r.weights[k]);return d;};
 for(const x of [-.045,.045,.28,.42,-.28,-.42]){
  const a=dense([x-1e-6,.06,.12]),b=dense([x+1e-6,.06,.12]);assert.ok(a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)<.01);
 }
 assert.equal(darkElfBladeBlend([.55,-.15,0]).amount,1);assert.equal(darkElfBladeBlend([.1,-.15,0]),null);
});

test('new pilot motion profiles are distinct, finite and return to their initial pose',()=>{
 assert.deepEqual(PILOT_MOTION_PROFILES.map(p=>p.name),['PilotHit','PilotAttack','PilotRun']);
 for(const p of PILOT_MOTION_PROFILES){assert.ok(p.duration>0);assert.ok(p.tracks.length>=6);
  for(const [n,axis,v] of p.tracks){assert.ok(REQUIRED_JOINTS.includes(n));assert.equal(v.length,5);assert.ok(v.every(Number.isFinite));assert.equal(v[0],v[4]);assert.equal(Math.hypot(...axis),1);}
  assert.ok(p.tracks.some(([,a,v])=>Math.max(...v)-Math.min(...v)>.05));
 }
 assert.ok(PILOT_MOTION_PROFILES.find(p=>p.name==='PilotAttack').tracks.some(([n])=>n==='Hips'));
});

test('provisional socket frames follow forearms and reject invalid landmarks',()=>{const joints=darkElfLandmarks(b);for(const s of PILOT_SOCKETS){const f=socketFrame(s.name,joints);assert.ok(f.offset.every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...f.direction)-1)<1e-8);}assert.throws(()=>socketFrame('missing',joints));assert.throws(()=>socketFrame(PILOT_SOCKETS[0].name,{LeftHand:[0,0,0],LeftForeArm:[0,0,0]}));});

test('warrior skills use distinct profiles and a complete spin rather than aliasing basic attack',()=>{
 assert.deepEqual(PILOT_WARRIOR_PROFILES.map(p=>p.name),['PilotPower','PilotCry','PilotSpin']);
 const spin=PILOT_WARRIOR_PROFILES.find(p=>p.name==='PilotSpin').tracks.find(([n])=>n==='Hips');assert.deepEqual(spin[2],[0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI]);
 for(const p of PILOT_WARRIOR_PROFILES){assert.ok(p.duration>0&&p.tracks.length>=6);for(const [n,a,v] of p.tracks){assert.ok(REQUIRED_JOINTS.includes(n));assert.equal(v.length,5);assert.ok(v.every(Number.isFinite));assert.equal(Math.hypot(...a),1);}}
});
test('deformation audit includes morph channels before skeletal skinning',()=>{
 const d=new Document(),buf=d.createBuffer(),access=(type,a)=>d.createAccessor().setType(type).setArray(new Float32Array(a)).setBuffer(buf);
 const prim=d.createPrimitive().setAttribute('POSITION',access('VEC3',[0,0,0,1,0,0,0,1,0]));
 prim.addTarget(d.createPrimitiveTarget().setAttribute('POSITION',access('VEC3',[0,0,0,2,0,0,0,0,0])));
 const mesh=d.createMesh().addPrimitive(prim),node=d.createNode().setMesh(mesh),scene=d.createScene().addChild(node);d.getRoot().setDefaultScene(scene);
 skinPilot(d,darkElfLandmarks(b));const anim=d.createAnimation('morph-only');
 const sampler=d.createAnimationSampler().setInput(access('SCALAR',[0,1])).setOutput(access('SCALAR',[0,1])).setInterpolation('LINEAR');
 anim.addSampler(sampler).addChannel(d.createAnimationChannel().setTargetNode(node).setTargetPath('weights').setSampler(sampler));
 const r=auditHeroDeformation(d,5);assert.equal(r.clips.length,1);assert(r.clips[0].maxStretch>2.9);assert(r.clips[0].maxOverDouble>0);assert.equal(node.getWeights().length,0);
});
