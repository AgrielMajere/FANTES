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
import {APPRENTICE_LANDMARKS,apprenticeStaffPins,apprenticeRobeWeights,apprenticeHeadAnchor,apprenticeCastHand,APPRENTICE_PROFILES} from './apprentice-rig.mjs';
import {surfaceComponents} from './hero-surface-components.mjs';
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
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],weaponRegion=[],tipRegion=[],feetRegion=[];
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
 let rigidCount=0,rigidError=0,garmentCorrected=0;const pinned=[],tip=[],feet=[];
 for(let i=0;i<pos.getCount();i++){
  const p=points[i];if(p[1]<-.86&&p[0]>.07)feet.push(i);
  if(apprenticeCastHand(p))tip.push(i);
  if(weapon.has(i)){rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=apprenticeRobeWeights(p,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c.changed){fit.joints.set(c.indices,i*4);fit.weights.set(c.weights,i*4);garmentCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 weaponRegion.push(pinned);tipRegion.push(tip);feetRegion.push(feet);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,finalWeightError});
}
console.log('APPRENTICE CALIBRATION',JSON.stringify({diffusion,staffVertices:weaponRegion.flat().length,castVertices:tipRegion.flat().length}));
const selection=[],height=bounds.size[1];
if(weaponRegion.flat().length<1500||tipRegion.flat().length<100||feetRegion.flat().length<16)throw Error('Missing Apprentice surface landmarks');
for(const profile of APPRENTICE_PROFILES){
 let scales=null,best=null;
 const gait=/Walk|Run/.test(profile.name),combat=/Cast/.test(profile.name);
 const region=gait?feetRegion:tipRegion;
 const install=ss=>{const p={...profile,tracks:profile.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*ss[i])}))};doc.getRoot().listAnimations().find(a=>a.getName()===p.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[p]});return p;};
 const check=n=>auditHeroDeformation(doc,n,{only:[profile.name],recordRegion:region}).clips[0];
 const pass=d=>!d.maxOverDouble&&!d.maxUnderHalf;
 const motion=d=>d.regionMotion?.peakDisplacement||0;
 for(const s of [1,.85,.7,.55,.4,.3,.2,.125,.0625]){
  const trial=profile.tracks.map(()=>s);install(trial);const d=check(121);
  if(pass(d)){scales=trial;best=d;break;}
 }
 if(!scales&&(gait||combat)){scales=profile.tracks.map(()=>0);install(scales);best=check(121);if(!pass(best))throw Error('Apprentice rest deformation failed');}
 if(scales&&(gait||combat)){
  const groups=gait?[['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['LeftArm'],['Spine1'],['LeftUpLeg','RightUpLeg']]:[['LeftForeArm'],['LeftArm'],['LeftHand'],['Spine1'],['Hips'],['RightArm'],['LeftArm']];
  for(const group of groups){
   const ids=profile.tracks.flatMap((t,i)=>group.includes(t.joint)?[i]:[]);
   for(const s of [1,.85,.7,.55,.4,.3,.2,.125]){
    if(!ids.length||ids.every(i=>s<=scales[i]))continue;
    const trial=scales.map((v,k)=>ids.includes(k)?Math.max(v,s):v);install(trial);
    const coarse=check(31);if(!pass(coarse)||motion(coarse)<motion(best)*.98)continue;
    const full=check(121);if(pass(full)&&motion(full)>=motion(best)-1e-7){scales=trial;best=full;break;}
   }
  }
 }
 if(!scales)doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
 selection.push({name:profile.name,scale:scales?Math.max(...scales):null,selectedProfile:scales?install(scales):null,regionRatio:best?motion(best)/height:null,trackScales:scales});
}
addPilotDeath(doc,result.bones);
const grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:selection.filter(s=>s.scale!==null).map(s=>s.name)});
const hip=result.bones.get('Hips'),rest=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const {name,floorCurve:curve} of grounding.clips){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer),output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[rest[0],rest[1]-p[1],rest[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Apprentice rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:weaponRegion});
const castMotion=auditHeroDeformation(check,121,{only:['ApprenticeCast','ApprenticeCastLong'],recordRegion:tipRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const gaitMotion=auditHeroDeformation(check,121,{only:['ApprenticeWalk','ApprenticeRun'],recordRegion:feetRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount===1500&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5&&d.garmentCorrected>100)&&castMotion.length===2&&castMotion.every(c=>c.ratio>=.05)&&gaitMotion.length===2&&gaitMotion.every(c=>c.ratio>=.02)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,selection,castMotion,gaitMotion,deformation,qualified,warning:'Covered anatomy estimates; fused staff and robe; no live spell or gameplay logic. Visual and gameplay acceptance outstanding.'};
await writeFile(join(out,'apprentice-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('APPRENTICE RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Apprentice deformation, staff or meaningful motion gate failed; not for publication');
