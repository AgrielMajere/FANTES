import {SAMURAI_PREVIEW,samuraiGaitQualified} from '../src/samurai-preview.mjs';
import {SAMURAI_QUALIFIED_MOTION} from './samurai-qualified-motion.mjs';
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
import {samuraiLandmarks,samuraiBladeAnchor,samuraiGarmentWeights,samuraiSkirtWeights} from './samurai-rig.mjs';
const out=process.argv[2]||'samurai-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_female_samurai_warrior');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Samurai HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Samurai source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=samuraiLandmarks();
if(before.points.length!==19207||before.meshes.length!==1||before.meshes[0].triangles!==19718||before.skins!==0)throw Error('Samurai topology mismatch');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=samuraiBladeAnchor(p);return a?{hand:'RightHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],bladeRegion=[],leftFeet=[],rightFeet=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>samuraiBladeAnchor(Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0,skirtCorrected=0;const pinned=[],left=[],right=[];
 for(let i=0;i<pos.getCount();i++){
  if(anchor(i)?.amount===1){rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const p=Array.from(xyz.subarray(i*3,i*3+3));if(p[1]<-.86){if(p[0]>.06)left.push(i);if(p[0]<-.06)right.push(i);}
  const c=samuraiGarmentWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c){fit.weights.set(c,i*4);garmentCorrected++;}
  const skirt=samuraiSkirtWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(skirt){fit.joints.set(skirt.indices,i*4);fit.weights.set(skirt.weights,i*4);skirtCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 bladeRegion.push(pinned);leftFeet.push(left);rightFeet.push(right);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,skirtCorrected,finalWeightError});
}
const selection=SAMURAI_QUALIFIED_MOTION;
for(const record of selection)addAsteriusAnimations(doc,result.bones,{profiles:[record.selectedProfile]});
addPilotDeath(doc,result.bones);
const grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:selection.filter(s=>s.scale!==null).map(s=>s.name)});
const hip=result.bones.get('Hips'),rest=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const {name,floorCurve:curve} of grounding.clips){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer),output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[rest[0],rest[1]-p[1],rest[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Samurai rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:bladeRegion});
const weaponMotion=deformation.clips.filter(c=>['SamuraiSlash','SamuraiHeavy','SamuraiSpin'].includes(c.name)).map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1]}));
const feetAudit=region=>auditHeroDeformation(check,121,{only:['SamuraiWalk','SamuraiRun'],recordRegion:region}).clips;
const rightGait=feetAudit(rightFeet);
const gaitMotion=feetAudit(leftFeet).map(c=>({name:c.name,leftRatio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1],rightRatio:(rightGait.find(r=>r.name===c.name)?.regionMotion?.peakDisplacement||0)/bounds.size[1]}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount===1560&&d.skirtCorrected>100&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5)&&samuraiGaitQualified(gaitMotion)&&weaponMotion.length===3&&weaponMotion.every(c=>c.ratio>=(c.name==='SamuraiSpin'?.25:.10))&&deformation.restMaxDrift<1e-5&&deformation.clips.length===SAMURAI_PREVIEW.clips.length&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,selection,weaponMotion,gaitMotion,deformation,qualified,warning:'Source-preserving experimental rig; fused grip, estimated landmarks, visual approval and gameplay integration outstanding.'};
await writeFile(join(out,'samurai-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('SAMURAI RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Samurai deformation or weapon motion gate failed; not for gallery publication');
