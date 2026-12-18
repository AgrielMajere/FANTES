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
import {vikingLandmarks,vikingShieldAnchor,vikingCloakWeights,vikingStrikeHand,VIKING_PROFILES} from './viking-rig.mjs';
const out=process.argv[2]||'viking-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_female_viking_warrior');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Viking HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Viking source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=vikingLandmarks();
if(before.points.length!==16605||before.meshes.length!==1||before.meshes[0].triangles!==19854||before.skins!==0)throw Error('Viking topology mismatch');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=vikingShieldAnchor(p);return a?{hand:'LeftHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],shieldRegion=[],strikeRegion=[],feetRegion=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 // Full rigid hardware pins are exact; weak boundary pins diffuse across the actual connected surface.
 const anchor=i=>{const a=vikingShieldAnchor(Array.from(xyz.subarray(i*3,i*3+3)));return a?{...a,amount:a.amount===1?1:a.amount*.012}:null;};
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0;const pinned=[],fist=[],feet=[];
 for(let i=0;i<pos.getCount();i++){
  const p=Array.from(xyz.subarray(i*3,i*3+3));if(vikingStrikeHand(p))fist.push(i);if(p[1]<-.86&&p[0]>.06)feet.push(i);
  if(anchor(i)?.amount===1){rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===9)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=vikingCloakWeights(Array.from(xyz.subarray(i*3,i*3+3)),fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c){fit.weights.set(c,i*4);garmentCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 shieldRegion.push(pinned);strikeRegion.push(fist);feetRegion.push(feet);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,finalWeightError});
}
const selection=[];
const height=bounds.size[1];
if(shieldRegion.flat().length<500||strikeRegion.flat().length<16||feetRegion.flat().length<16)throw Error('Missing Viking surface landmarks');
for(const profile of VIKING_PROFILES){
 let scales=null,best=null;
 const gait=/Walk|Run/.test(profile.name),strike=profile.name==='VikingStrike',guard=profile.name==='VikingGuard';
 const region=gait?feetRegion:strike?strikeRegion:shieldRegion;
 const install=ss=>{const p={...profile,tracks:profile.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*ss[i])}))};doc.getRoot().listAnimations().find(a=>a.getName()===p.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[p]});return p;};
 const check=n=>auditHeroDeformation(doc,n,{only:[profile.name],recordRegion:region}).clips[0];
 const pass=d=>!d.maxOverDouble&&!d.maxUnderHalf;
 const motion=d=>d.regionMotion?.peakDisplacement||0;
 for(const s of [1,.85,.7,.55,.4,.3,.2,.125,.0625]){
  const trial=profile.tracks.map(()=>s);install(trial);const d=check(121);
  if(pass(d)){scales=trial;best=d;break;}
 }
 if(!scales&&guard){scales=profile.tracks.map(()=>0);install(scales);best=check(121);if(!pass(best))throw Error('Viking rest deformation failed');}
 if(scales&&(gait||strike||guard)){
  const groups=gait?[['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['RightArm'],['Spine1'],['LeftUpLeg','RightUpLeg']]:strike?[['RightArm'],['RightForeArm'],['Hips'],['Spine1'],['RightHand'],['RightArm']]:[['LeftArm'],['LeftForeArm'],['Hips'],['Spine1'],['LeftHand'],['LeftArm']];
  for(const group of groups){
   const ids=profile.tracks.flatMap((t,i)=>group.includes(t.joint)?[i]:[]);
   for(const s of [1,.85,.7,.55,.4,.3,.2,.125]){
    if(ids.every(i=>s<=scales[i]))continue;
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
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Viking rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:shieldRegion});
const strikeMotion=auditHeroDeformation(check,121,{only:['VikingStrike'],recordRegion:strikeRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const guardMotion=deformation.clips.filter(c=>c.name==='VikingGuard').map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const gaitMotion=auditHeroDeformation(check,121,{only:['VikingWalk','VikingRun'],recordRegion:feetRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/height}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>=500&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5&&d.garmentCorrected>100)&&strikeMotion.length===1&&strikeMotion[0].ratio>=.05&&guardMotion.length===1&&guardMotion[0].ratio>=.05&&gaitMotion.length===2&&gaitMotion.every(c=>c.ratio>=.02)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,selection,strikeMotion,guardMotion,gaitMotion,deformation,qualified,warning:'Anatomical landmarks estimated; fused shield and cloak. Visual and gameplay approval outstanding.'};
await writeFile(join(out,'viking-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('VIKING RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Viking deformation, shield or meaningful motion gate failed; not for publication');
