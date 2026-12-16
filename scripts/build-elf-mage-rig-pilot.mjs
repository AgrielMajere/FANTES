import {refineMageFaceTexture} from './elf-mage-face-texture.mjs';
import {staffEmissionPoint} from './elf-mage-staff-emission.mjs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {dequantize} from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import {MeshoptDecoder} from 'meshoptimizer';
import {Matrix4,Vector3} from 'three';
import {REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {verifyReviewAsset} from './verify-review-asset.mjs';
import {analyzeRigGeometry,boundsOf} from './hero-rig-geometry.mjs';
import {skinPilot,addPilotDeath} from './hero-pilot-skin.mjs';
import {smoothSurfaceWeights} from './surface-weight-diffusion.mjs';
import {auditHeroDeformation} from './audit-hero-deformation.mjs';
import {addAsteriusAnimations,gaitCandidate} from './asterius-pilot-skin.mjs';
import {elfMageLandmarks,elfMageStaffAnchor,ELF_MAGE_PROFILES,scaledMageProfile,fitElfMageRobe,elfMageGarmentCorrection} from './elf-mage-rig.mjs';
const out=process.argv[2]||'elf-mage-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_elf_mage_character');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Elf mage source HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Elf mage source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=elfMageLandmarks(bounds);
if(before.points.length!==14468||before.meshes.length!==1||before.skins!==0)throw Error('Elf mage source topology changed');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=elfMageStaffAnchor(bounds,p);return a?{hand:'RightHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),p=pos.getArray(),xyz=new Float64Array(p.length);
 for(let i=0;i<p.length;i+=3)v.fromArray(p,i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>elfMageStaffAnchor(bounds,Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:240,anchors:anchor,rankFactor:()=>.65});
 // Refit the fused garment after surface diffusion. This is a body-specific
 // calibration, not a generic skin or a substitute for future cloth collision.
 let robeChanged=0,robeWeightError=0;
 for(let i=0;i<pos.getCount();i++){
  const off=i*4,ids=fit.joints.subarray(off,off+4),ws=fit.weights.subarray(off,off+4);
  const old=new Float64Array(22);for(let k=0;k<4;k++)old[ids[k]]+=ws[k];
  const r=fitElfMageRobe(bounds,Array.from(xyz.subarray(i*3,i*3+3)),ids,ws);
  ids.set(r.indices);ws.set(r.weights);
  for(let k=0;k<4;k++)old[ids[k]]-=ws[k];
  if(old.reduce((s,v)=>s+Math.abs(v),0)>1e-6)robeChanged++;
  robeWeightError=Math.max(robeWeightError,Math.abs(ws.reduce((s,w)=>s+w,0)-1));
 }
 let garmentChanged=0,garmentCore=0,garmentBefore=0,garmentAfter=0,garmentMax=0;
 for(let i=0;i<pos.getCount();i++){
  const off=i*4,ids=fit.joints.subarray(off,off+4),ws=fit.weights.subarray(off,off+4),point=Array.from(xyz.subarray(i*3,i*3+3));
  const r=elfMageGarmentCorrection(point,ids,ws);
  if(r.amount>0&&r.before-r.after>1e-6)garmentChanged++;
  if(r.amount>.95){garmentCore++;garmentBefore+=r.before;garmentAfter+=r.after;garmentMax=Math.max(garmentMax,r.after);}
  ws.set(r.weights);
 }
 let rigidCount=0,rigidError=0;
 for(let i=0;i<pos.getCount();i++){if(anchor(i)?.amount!==1)continue;rigidCount++;let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));}
 ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,robeChanged,robeWeightError,rigidCount,rigidError,garmentChanged,garmentCore,garmentBefore:garmentBefore/Math.max(1,garmentCore),garmentAfter:garmentAfter/Math.max(1,garmentCore),garmentMax});
}
// The source is fused, so use only vertices with a verified full wrist
// influence to determine a position rigidly attached to the staff ornament.
const staffPoints=[];
for(const prim of node.getMesh().listPrimitives()){
 const p=prim.getAttribute('POSITION').getArray(),j=prim.getAttribute('JOINTS_0').getArray(),w=prim.getAttribute('WEIGHTS_0').getArray();
 for(let i=0;i<p.length/3;i++){
  let hand=0;for(let k=0;k<4;k++)if(j[i*4+k]===13)hand+=w[i*4+k];
  if(hand<.999999)continue;
  const point=v.fromArray(p,i*3).applyMatrix4(world).toArray();
  if(elfMageStaffAnchor(bounds,point)?.amount===1&&point[1]>.7)staffPoints.push(point);
 }
}
const staffEmission=staffEmissionPoint(staffPoints,joints.RightHand);
if(staffEmission.count<20||staffEmission.point[1]<bounds.max[1]-.12||staffEmission.offset[1]<.4)throw Error('Unexpected staff emission cap');
const staffSocket=doc.createNode('FANTES_MageStaffEmission').setTranslation(staffEmission.offset);
result.bones.get('RightHand').addChild(staffSocket);
const selection=[];
for(const profile of ELF_MAGE_PROFILES){
 const attempts=[];let accepted=false;
 for(const scale of [1,.75,.5,.25]){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[scaledMageProfile(profile,scale)]});
  const d=auditHeroDeformation(doc,61,{only:[profile.name]}).clips[0],pass=d.maxOverDouble===0&&d.maxUnderHalf===0;
  attempts.push({scale,maxStretch:d.maxStretch,minRatio:d.minRatio,pass});
  if(pass){selection.push({name:profile.name,scale,attempts});accepted=true;break;}
 }
 if(!accepted)selection.push({name:profile.name,scale:null,attempts});
}
addPilotDeath(doc,result.bones);
const groundedNames=ELF_MAGE_PROFILES.map(p=>p.name);
const grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:groundedNames});
const hip=result.bones.get('Hips'),rest=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const {name,floorCurve:curve} of grounding.clips){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer),output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[rest[0],rest[1]-p[1],rest[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const faceTexture=await refineMageFaceTexture(doc,node);
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Elf mage rest geometry changed');
const verifiedStaff=check.getRoot().listNodes().find(n=>n.getName()==='FANTES_MageStaffEmission');
const verifiedWrist=check.getRoot().listSkins()[0].listJoints().find(n=>n.getName()==='RightHand');
if(!verifiedStaff||!verifiedWrist?.listChildren().includes(verifiedStaff)||verifiedStaff.getTranslation().some((x,i)=>Math.abs(x-staffEmission.offset[i])>1e-6))throw Error('Staff emission socket export mismatch');
const deformation=auditHeroDeformation(check,121);
const verifiedMaterial=check.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()).getMesh().listPrimitives()[0].getMaterial();
if(verifiedMaterial.getBaseColorTexture().getSize()?.join('x')!=='4096x4096'||createHash('sha256').update(verifiedMaterial.getBaseColorTexture().getImage()).digest('hex')!==faceTexture.outputHash)throw Error('Face texture export mismatch');
for(const [tex,repair] of [[verifiedMaterial.getNormalTexture(),faceTexture.normalRepair],[verifiedMaterial.getMetallicRoughnessTexture(),faceTexture.ormRepair]]){
 if(!tex||tex.getSize()?.join('x')!==repair.size.join('x')||createHash('sha256').update(tex.getImage()).digest('hex')!==repair.outputHash)throw Error('Mage material repair export mismatch');
}
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&after.animations.length===7&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>0&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.robeWeightError<1e-5&&d.garmentChanged>1000&&d.garmentCore>0&&d.garmentAfter<.002&&d.garmentMax<.03)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>groundedNames.includes(c.name)).every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const activeJoints=new Set();for(const prim of check.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()).getMesh().listPrimitives()){const j=prim.getAttribute('JOINTS_0').getArray(),w=prim.getAttribute('WEIGHTS_0').getArray();for(let k=0;k<j.length;k++)if(w[k]>.001)activeJoints.add(j[k]);}
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,influencedJoints:activeJoints.size,initialInfluencedJoints:result.influenced,animations:after.animations,diffusion,staffEmission,faceTexture,selection,deformation,qualified,warning:'Leg landmarks under robe inferred; staff is fused. Separate garment and equipment collision, visual quality and gameplay not certified. Do not deploy from this report alone.'};
await writeFile(join(out,'elf-mage-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('ELF MAGE RIG PILOT',JSON.stringify(report));
