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
import {elfWarriorLandmarks,elfWarriorBladeAnchor,ELF_WARRIOR_PROFILES,scaledElfWarriorProfile,elfWarriorGarmentWeights,elfWarriorWeaponMotionQualified,ELF_WARRIOR_RECOVERY_GROUPS,elfWarriorTrackProfile,elfWarriorRecoveryCandidates,elfWarriorStrikeRefinements} from './elf-warrior-rig.mjs';
const out=process.argv[2]||'elf-warrior-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_female_elf_warrior');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Elf warrior HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Elf warrior source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=elfWarriorLandmarks(bounds);
if(before.points.length!==16357||before.meshes.length!==1||before.meshes[0].triangles!==19738||before.skins!==0)throw Error('Elf warrior topology mismatch');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=elfWarriorBladeAnchor(bounds,p);return a?{hand:'RightHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],bladeRegion=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>elfWarriorBladeAnchor(bounds,Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:300,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0;const pinned=[];
 for(let i=0;i<pos.getCount();i++){
  if(anchor(i)?.amount===1){rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=elfWarriorGarmentWeights(bounds,Array.from(xyz.subarray(i*3,i*3+3)),fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c.changed){fit.weights.set(c.weights,i*4);garmentCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 bladeRegion.push(pinned);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,finalWeightError});
}
const selection=[];
for(const profile of ELF_WARRIOR_PROFILES){
 const attempts=[],recovery=[],refinements=[];let scale=null,trackScales=null,best=null,refined=null;
 for(const s of [1,.75,.5,.25,.125]){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[scaledElfWarriorProfile(profile,s)]});
  const d=auditHeroDeformation(doc,121,{only:[profile.name],recordEdges:true,recordRegion:bladeRegion}).clips[0];
  const pass=d.maxOverDouble===0&&d.maxUnderHalf===0;
  attempts.push({scale:s,maxStretch:d.maxStretch,minRatio:d.minRatio,pass,regionMotion:d.regionMotion,badEdgeCount:d.badEdgeCount,worstEdges:pass?[]:d.worstEdges.slice(0,3)});
  if(pass){scale=s;trackScales=profile.tracks.map(()=>s);best=d;break;}
 }
 if(scale!==null&&scale<1){
  const strike=['ElfWarriorSlash','ElfWarriorHeavy'].includes(profile.name);
  const install=scales=>{doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[elfWarriorTrackProfile(profile,scales)]});};
  const displacement=d=>d.regionMotion?.peakDisplacement||0;
  for(const group of ELF_WARRIOR_RECOVERY_GROUPS[profile.name]||[]){
   for(const candidate of elfWarriorRecoveryCandidates(profile,trackScales,group)){
    install(candidate);
    const coarse=auditHeroDeformation(doc,31,{only:[profile.name],recordRegion:bladeRegion}).clips[0];
    if(coarse.maxOverDouble||coarse.maxUnderHalf){recovery.push({group,scales:candidate,stage:'coarse',pass:false,maxStretch:coarse.maxStretch,minRatio:coarse.minRatio});continue;}
    const full=auditHeroDeformation(doc,121,{only:[profile.name],recordEdges:true,recordRegion:bladeRegion}).clips[0];
    const pass=full.maxOverDouble===0&&full.maxUnderHalf===0&&(!strike||displacement(full)>=displacement(best)-1e-7);
    recovery.push({group,scales:candidate,stage:'full',pass,maxStretch:full.maxStretch,minRatio:full.minRatio,regionMotion:full.regionMotion,badEdgeCount:full.badEdgeCount});
    if(pass){trackScales=candidate;best=full;break;}
   }
   install(trackScales);
  }
  if(strike){
   const installProfile=p=>{doc.getRoot().listAnimations().find(a=>a.getName()===p.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[p]});};
   // Rank using actual skinned blade geometry, then recheck 121 poses.
   const valid=[];
   for(const candidate of elfWarriorStrikeRefinements(profile,trackScales)){
    installProfile(candidate);const d=auditHeroDeformation(doc,31,{only:[profile.name],recordRegion:bladeRegion}).clips[0];
    const pass=!d.maxOverDouble&&!d.maxUnderHalf&&displacement(d)>displacement(best)+1e-5;
    refinements.push({variation:candidate.refinement,stage:'coarse',pass,displacement:displacement(d),maxStretch:d.maxStretch,minRatio:d.minRatio});
    if(pass)valid.push({candidate,displacement:displacement(d)});
   }
   for(const {candidate} of valid.sort((a,b)=>b.displacement-a.displacement)){
    installProfile(candidate);const d=auditHeroDeformation(doc,121,{only:[profile.name],recordRegion:bladeRegion}).clips[0];
    const pass=!d.maxOverDouble&&!d.maxUnderHalf&&displacement(d)>displacement(best)+1e-5;
    refinements.push({variation:candidate.refinement,stage:'full',pass,displacement:displacement(d),maxStretch:d.maxStretch,minRatio:d.minRatio});
    if(pass){best=d;refined=candidate;break;}
   }
   installProfile(refined||elfWarriorTrackProfile(profile,trackScales));
  }
  const repeat=auditHeroDeformation(doc,121,{only:[profile.name],recordRegion:bladeRegion}).clips[0];
  if(repeat.maxOverDouble||repeat.maxUnderHalf)throw Error('Elf warrior selected profile failed repeat audit');
 }
 if(scale===null)doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
 selection.push({name:profile.name,scale,trackScales,recovery,attempts,refinements,selectedRefinement:refined?.refinement||null});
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
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Elf warrior rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:bladeRegion});
const weaponMotion=deformation.clips.filter(c=>['ElfWarriorSlash','ElfWarriorHeavy'].includes(c.name)).map(c=>({name:c.name,motion:c.regionMotion,ratio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1],pass:elfWarriorWeaponMotionQualified(c,bounds.size[1])}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>=16&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5)&&weaponMotion.length===2&&weaponMotion.every(c=>c.pass)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,selection,weaponMotion,deformation,qualified,warning:'Estimated joints, fused blade mask not separated. No visual approval or gameplay certification.'};
await writeFile(join(out,'elf-warrior-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('ELF WARRIOR RIG PILOT',JSON.stringify(report));
