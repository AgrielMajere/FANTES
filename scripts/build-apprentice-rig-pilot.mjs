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
import {addAsteriusAnimations} from './asterius-pilot-skin.mjs';
import {APPRENTICE_LANDMARKS,apprenticeStaffPins,apprenticeRobeWeights,apprenticeLocomotionWeights,apprenticeHeadAnchor,apprenticeCastHand} from './apprentice-rig.mjs';
import {surfaceComponents} from './hero-surface-components.mjs';
import {staffEmissionPoint} from './elf-mage-staff-emission.mjs';
import {APPRENTICE_STAFF_SOCKET,apprenticeStaffQualified} from '../src/apprentice-preview.mjs';
const out=process.argv[2]||'apprentice-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_wizard_apprentice_character');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Apprentice HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Apprentice source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=APPRENTICE_LANDMARKS;
if(before.points.length!==13746||before.meshes.length!==1||before.meshes[0].triangles!==19192||before.skins!==0)throw Error('Apprentice topology mismatch');
const result=skinPilot(doc,joints);
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],weaponRegion=[],tipRegion=[],feetRegion=[],rightFeetRegion=[],staffPoints=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const points=Array.from({length:pos.getCount()},(_,i)=>Array.from(xyz.subarray(i*3,i*3+3)));
 const topology=surfaceComponents(points,Array.from(indices));
 const weapon=apprenticeStaffPins(points,topology.components);
 if(topology.components.length!==463||weapon.size!==1500)throw Error('Apprentice weapon island mismatch');
 const anchor=i=>weapon.has(i)?{joint:13,amount:1}:apprenticeHeadAnchor(points[i]);
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0,locomotionCorrected=0;const pinned=[],tip=[],feet=[],rightFeet=[];
 for(let i=0;i<pos.getCount();i++){
  const p=points[i];if(p[1]<-.86&&p[0]>.07)feet.push(i);if(p[1]<-.86&&p[0]<-.07&&!weapon.has(i))rightFeet.push(i);
  if(apprenticeCastHand(p))tip.push(i);
  if(weapon.has(i)){staffPoints.push(p);rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=apprenticeRobeWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c.changed){fit.joints.set(c.indices,i*4);fit.weights.set(c.weights,i*4);garmentCorrected++;}
  const g=apprenticeLocomotionWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(g.changed){fit.joints.set(g.indices,i*4);fit.weights.set(g.weights,i*4);locomotionCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 weaponRegion.push(pinned);tipRegion.push(tip);feetRegion.push(feet);rightFeetRegion.push(rightFeet);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,locomotionCorrected,finalWeightError});
}
// Derive the source from the original rigid top of the staff, not the
// character's hand or a generic point in front of the hero.
const staffEmission=staffEmissionPoint(staffPoints,joints.RightHand);
if(!apprenticeStaffQualified(staffEmission))throw Error('Unexpected apprentice staff cap '+JSON.stringify(staffEmission));
result.bones.get('RightHand').addChild(doc.createNode(APPRENTICE_STAFF_SOCKET).setTranslation(staffEmission.offset));
console.log('APPRENTICE CALIBRATION',JSON.stringify({diffusion,staffVertices:weaponRegion.flat().length,castVertices:tipRegion.flat().length}));
// Single motion set: gait weight repair, with previously qualified cast/idle/hit profiles retained.
const selection=[{"name":"ApprenticeIdle","scale":1,"selectedProfile":{"name":"ApprenticeIdle","duration":2.7,"tracks":[{"joint":"Spine1","axis":[1,0,0],"angles":[0,0.022,0,-0.022,0]},{"joint":"Head","axis":[0,1,0],"angles":[0,0.035,0,-0.035,0]},{"joint":"LeftForeArm","axis":[1,0,0],"angles":[0,0.025,0,-0.025,0]}]},"regionRatio":0.007161448643470125,"trackScales":[1,1,1]},{"name":"ApprenticeWalk","scale":1,"selectedProfile":{"name":"ApprenticeWalk","duration":1.2,"tracks":[{"joint":"LeftUpLeg","axis":[1,0,0],"angles":[0,0.2,0,-0.2,0]},{"joint":"RightUpLeg","axis":[1,0,0],"angles":[0,-0.2,0,0.2,0]},{"joint":"LeftLeg","axis":[1,0,0],"angles":[0,0.075,0,0.015,0]},{"joint":"RightLeg","axis":[1,0,0],"angles":[0,0.015,0,0.075,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.035,0,0.035,0]},{"joint":"Spine1","axis":[0,1,0],"angles":[0,0.018,0,-0.018,0]}]}},{"name":"ApprenticeRun","scale":1,"selectedProfile":{"name":"ApprenticeRun","duration":0.84,"tracks":[{"joint":"LeftUpLeg","axis":[1,0,0],"angles":[0,0.23,0,-0.23,0]},{"joint":"RightUpLeg","axis":[1,0,0],"angles":[0,-0.23,0,0.23,0]},{"joint":"LeftLeg","axis":[1,0,0],"angles":[0,0.105,0,0.021,0]},{"joint":"RightLeg","axis":[1,0,0],"angles":[0,0.021,0,0.105,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.05,0,0.05,0]},{"joint":"Spine1","axis":[1,0,0],"angles":[0,0.02,0,0.02,0]}]}},{"name":"ApprenticeCast","scale":1,"selectedProfile":{"name":"ApprenticeCast","duration":1.24,"times":[0,0.24,0.56,0.82,1],"tracks":[{"joint":"Hips","axis":[0,1,0],"angles":[0,-0.1,0.2,0.055,0]},{"joint":"Spine1","axis":[0,1,0],"angles":[0,-0.012,0.024,0.006,0]},{"joint":"LeftArm","axis":[0,0,1],"angles":[0,0.032,0.08000000000000002,0.020000000000000004,0]},{"joint":"LeftForeArm","axis":[1,0,0],"angles":[0,-0.04000000000000001,-0.1,-0.020000000000000004,0]},{"joint":"LeftHand","axis":[0,1,0],"angles":[0,0.024,0.054,0.012,0]},{"joint":"RightArm","axis":[1,0,0],"angles":[0,-0.03,0.045,0.02,0]},{"joint":"Head","axis":[1,0,0],"angles":[0,-0.006,0.008,0.002,0]}]},"regionRatio":0.055288833991773596,"trackScales":[1,0.2,0.2,0.2,0.3,1,0.2]},{"name":"ApprenticeCastLong","scale":1,"selectedProfile":{"name":"ApprenticeCastLong","duration":2.15,"times":[0,0.3,0.65,0.87,1],"tracks":[{"joint":"Hips","axis":[0,1,0],"angles":[0,0.095,-0.19,-0.04,0]},{"joint":"Spine1","axis":[1,0,0],"angles":[0,-0.010000000000000002,0.022000000000000002,0.005000000000000001,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.032,-0.094,-0.022000000000000002,0]},{"joint":"LeftForeArm","axis":[0,0,1],"angles":[0,0.068,0.136,0.034,0]},{"joint":"LeftHand","axis":[0,1,0],"angles":[0,-0.014000000000000002,-0.036,-0.006,0]},{"joint":"RightArm","axis":[1,0,0],"angles":[0,-0.008,-0.016,0.005000000000000001,0]},{"joint":"Head","axis":[0,1,0],"angles":[0,0.008,-0.010000000000000002,-0.004,0]}]},"regionRatio":0.0641264027899818,"trackScales":[1,0.2,0.2,0.4,0.2,0.2,0.2]},{"name":"ApprenticeHit","scale":1,"selectedProfile":{"name":"ApprenticeHit","duration":0.54,"tracks":[{"joint":"Spine1","axis":[1,0,0],"angles":[0,-0.12,0.04,0,0]},{"joint":"Head","axis":[1,0,0],"angles":[0,-0.07,0.03,0,0]},{"joint":"LeftArm","axis":[0,0,1],"angles":[0,0.06,0.02,0,0]}]},"regionRatio":0.027929746813543477,"trackScales":[1,1,1]}],height=bounds.size[1];
if(weaponRegion.flat().length<1500||tipRegion.flat().length<100||feetRegion.flat().length<16||rightFeetRegion.flat().length<16)throw Error('Missing Apprentice surface landmarks');
for(const {selectedProfile} of selection)addAsteriusAnimations(doc,result.bones,{profiles:[selectedProfile]});
addPilotDeath(doc,result.bones);
const grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:selection.filter(s=>s.scale!==null).map(s=>s.name)});
const hip=result.bones.get('Hips'),rest=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const {name,floorCurve:curve} of grounding.clips){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer),output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[rest[0],rest[1]-p[1],rest[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
const exportedSocket=check.getRoot().listNodes().find(n=>n.getName()===APPRENTICE_STAFF_SOCKET),exportedWrist=check.getRoot().listNodes().find(n=>n.getName()==='RightHand');
if(!exportedSocket||!exportedWrist?.listChildren().includes(exportedSocket)||exportedSocket.getTranslation().some((x,i)=>Math.abs(x-staffEmission.offset[i])>1e-6))throw Error('Apprentice staff socket export mismatch');
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Apprentice rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:weaponRegion});
const castMotion=auditHeroDeformation(check,121,{only:['ApprenticeCast','ApprenticeCastLong'],recordRegion:tipRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const gaitNames=['ApprenticeWalk','ApprenticeRun'];
const rightGait=auditHeroDeformation(check,121,{only:gaitNames,recordRegion:rightFeetRegion}).clips;
const gaitMotion=auditHeroDeformation(check,121,{only:gaitNames,recordRegion:feetRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height,rightRatio:(rightGait.find(r=>r.name===c.name)?.regionMotion?.peakDisplacement||0)/height}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount===1500&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5&&d.garmentCorrected>100&&d.locomotionCorrected>100)&&castMotion.length===2&&castMotion.every(c=>c.ratio>=.05)&&gaitMotion.length===2&&gaitMotion.every(c=>c.ratio>=(c.name==='ApprenticeWalk'?.085:.10)&&c.rightRatio>=(c.name==='ApprenticeWalk'?.07:.085))&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,staffEmission,selection,castMotion,gaitMotion,deformation,qualified,warning:'Covered anatomy estimates; fused staff and robe; test-only live spell controller not yet certified. Visual and gameplay acceptance outstanding.'};
await writeFile(join(out,'apprentice-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('APPRENTICE RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Apprentice deformation, staff or meaningful motion gate failed; not for publication');
