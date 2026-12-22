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
import {HUNTER_LANDMARKS,hunterCrossbowPins,hunterCoatWeights,hunterBoltEmission} from './hunter-rig.mjs';
import {HUNTER_BOLT_SOCKET,hunterBoltQualified} from '../src/hunter-preview.mjs';
import {surfaceComponents} from './hero-surface-components.mjs';
const out=process.argv[2]||'hunter-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_vampire_hunter');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Hunter HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Hunter source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=HUNTER_LANDMARKS;
if(before.points.length!==16057||before.meshes.length!==1||before.meshes[0].triangles!==19028||before.skins!==0)throw Error('Hunter topology mismatch');
const result=skinPilot(doc,joints);
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],weaponRegion=[],tipRegion=[],feetRegion=[],weaponPoints=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const points=Array.from({length:pos.getCount()},(_,i)=>Array.from(xyz.subarray(i*3,i*3+3)));
 const topology=surfaceComponents(points,Array.from(indices));
 const weapon=hunterCrossbowPins(points,topology.components);
 if(topology.components.length!==1032||weapon.size!==2426)throw Error('Hunter weapon island mismatch');
 const anchor=i=>weapon.has(i)?{joint:13,amount:1}:null;
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0;const pinned=[],tip=[],feet=[];
 for(let i=0;i<pos.getCount();i++){
  const p=points[i];if(p[1]<-.86&&p[0]>.25)feet.push(i);
  if(weapon.has(i)){weaponPoints.push(p);rigidCount++;pinned.push(i);if(p[2]>.28)tip.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=hunterCoatWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c){fit.weights.set(c,i*4);garmentCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 weaponRegion.push(pinned);tipRegion.push(tip);feetRegion.push(feet);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,finalWeightError});
}
const boltEmission=hunterBoltEmission(weaponPoints,joints.RightHand);
if(!hunterBoltQualified(boltEmission))throw Error('Unexpected original hunter rail '+JSON.stringify(boltEmission));
result.bones.get('RightHand').addChild(doc.createNode(HUNTER_BOLT_SOCKET).setTranslation(boltEmission.offset));
// Single motion set qualified in CI 50373568785 / 155406506144.
const selection=[{"name":"HunterIdle","scale":1,"selectedProfile":{"name":"HunterIdle","duration":2.5,"tracks":[{"joint":"Spine1","axis":[1,0,0],"angles":[0,0.024,0,-0.024,0]},{"joint":"Head","axis":[0,1,0],"angles":[0,0.035,0,-0.035,0]},{"joint":"LeftForeArm","axis":[1,0,0],"angles":[0,0.025,0,-0.025,0]}]},"regionRatio":0.00986789317462235,"trackScales":[1,1,1]},{"name":"HunterWalk","scale":1,"selectedProfile":{"name":"HunterWalk","duration":1.14,"tracks":[{"joint":"LeftUpLeg","axis":[1,0,0],"angles":[0,0.10400000000000001,0,-0.10400000000000001,0]},{"joint":"RightUpLeg","axis":[1,0,0],"angles":[0,-0.10400000000000001,0,0.10400000000000001,0]},{"joint":"LeftLeg","axis":[1,0,0],"angles":[0,0.095,0,0.035,0]},{"joint":"RightLeg","axis":[1,0,0],"angles":[0,0.035,0,0.095,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.032,0,0.032,0]},{"joint":"Spine1","axis":[0,1,0],"angles":[0,0.010000000000000002,0,-0.010000000000000002,0]}]},"regionRatio":0.07361494205189924,"trackScales":[0.4,0.4,1,1,0.4,0.4]},{"name":"HunterRun","scale":1,"selectedProfile":{"name":"HunterRun","duration":0.78,"tracks":[{"joint":"LeftUpLeg","axis":[1,0,0],"angles":[0,0.12,0,-0.12,0]},{"joint":"RightUpLeg","axis":[1,0,0],"angles":[0,-0.12,0,0.12,0]},{"joint":"LeftLeg","axis":[1,0,0],"angles":[0,0.15,0,0.035,0]},{"joint":"RightLeg","axis":[1,0,0],"angles":[0,0.035,0,0.15,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.026000000000000002,0,0.026000000000000002,0]},{"joint":"Spine1","axis":[1,0,0],"angles":[0,0.007000000000000001,0,0.007000000000000001,0]}]},"regionRatio":0.09452069248196682,"trackScales":[0.3,0.3,1,1,0.2,0.2]},{"name":"HunterAim","scale":1,"selectedProfile":{"name":"HunterAim","duration":1.65,"times":[0,0.27,0.6,0.79,1],"tracks":[{"joint":"Hips","axis":[0,1,0],"angles":[0,-0.05,-0.18,-0.1,0]},{"joint":"Spine1","axis":[0,1,0],"angles":[0,-0.059500000000000004,-0.136,-0.068,0]},{"joint":"RightArm","axis":[1,0,0],"angles":[0,-0.063,-0.159,-0.093,0]},{"joint":"RightForeArm","axis":[1,0,0],"angles":[0,-0.05,-0.096,-0.052000000000000005,0]},{"joint":"RightHand","axis":[1,0,0],"angles":[0,-0.034,-0.074,-0.04000000000000001,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.016,-0.038000000000000006,-0.016,0]}]},"regionRatio":0.15385562933717578,"trackScales":[1,0.85,0.3,0.2,0.2,0.2]},{"name":"HunterShot","scale":1,"selectedProfile":{"name":"HunterShot","duration":1.15,"times":[0,0.39,0.48,0.74,1],"tracks":[{"joint":"Hips","axis":[0,1,0],"angles":[0,-0.22,-0.16,-0.08,0]},{"joint":"Spine1","axis":[1,0,0],"angles":[0,0.016,-0.026000000000000002,-0.008,0]},{"joint":"RightArm","axis":[1,0,0],"angles":[0,-0.10600000000000001,-0.084,-0.048,0]},{"joint":"RightForeArm","axis":[1,0,0],"angles":[0,-0.08600000000000001,-0.064,-0.046000000000000006,0]},{"joint":"RightHand","axis":[1,0,0],"angles":[0,-0.099,-0.06,-0.039,0]},{"joint":"LeftArm","axis":[1,0,0],"angles":[0,-0.18,-0.12,-0.06,0]}]},"regionRatio":0.11472417409023049,"trackScales":[1,0.2,0.2,0.2,0.3,1]},{"name":"HunterHit","scale":1,"selectedProfile":{"name":"HunterHit","duration":0.57,"tracks":[{"joint":"Spine1","axis":[1,0,0],"angles":[0,-0.13,0.04,0,0]},{"joint":"Head","axis":[1,0,0],"angles":[0,-0.08,0.025,0,0]},{"joint":"LeftArm","axis":[0,0,1],"angles":[0,0.06,0.02,0,0]}]},"regionRatio":0.0534147372122993,"trackScales":[1,1,1]}];
const height=bounds.size[1];
if(weaponRegion.flat().length<2000||tipRegion.flat().length<300||feetRegion.flat().length<16)throw Error('Missing Hunter surface landmarks');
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
const exportedSocket=check.getRoot().listNodes().find(n=>n.getName()===HUNTER_BOLT_SOCKET),exportedWrist=check.getRoot().listNodes().find(n=>n.getName()==='RightHand');
if(!exportedSocket||!exportedWrist?.listChildren().includes(exportedSocket)||exportedSocket.getTranslation().some((x,i)=>Math.abs(x-boltEmission.offset[i])>1e-6))throw Error('Hunter bolt socket export mismatch');
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Hunter rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:weaponRegion});
const weaponMotion=auditHeroDeformation(check,121,{only:['HunterAim','HunterShot'],recordRegion:tipRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const gaitMotion=auditHeroDeformation(check,121,{only:['HunterWalk','HunterRun'],recordRegion:feetRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount===2426&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5&&d.garmentCorrected>100)&&weaponMotion.length===2&&weaponMotion.every(c=>c.ratio>=.08)&&gaitMotion.length===2&&gaitMotion.every(c=>c.ratio>=.02)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,boltEmission,selection,weaponMotion,gaitMotion,deformation,qualified,warning:'Covered anatomy estimates; fused crossbow and coat; test-only native crossbow controller, pending live game audit. Visual and gameplay acceptance outstanding.'};
await writeFile(join(out,'hunter-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('HUNTER RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Hunter deformation, crossbow or meaningful motion gate failed; not for publication');
