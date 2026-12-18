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
import {samuraiLandmarks,samuraiBladeAnchor,samuraiGarmentWeights,SAMURAI_PROFILES} from './samurai-rig.mjs';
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
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],bladeRegion=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>samuraiBladeAnchor(Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0;const pinned=[];
 for(let i=0;i<pos.getCount();i++){
  if(anchor(i)?.amount===1){rigidCount++;pinned.push(i);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=samuraiGarmentWeights(Array.from(xyz.subarray(i*3,i*3+3)),fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c){fit.weights.set(c,i*4);garmentCorrected++;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 bladeRegion.push(pinned);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,finalWeightError});
}
const selection=[],acceptedProfiles=new Map();
if(process.argv.includes('--qualified')){
 for(const record of SAMURAI_QUALIFIED_MOTION){
  addAsteriusAnimations(doc,result.bones,{profiles:[record.selectedProfile]});selection.push(record);
 }
}else for(const profile of SAMURAI_PROFILES){
 let scale=null,scales=null,best=null;
 const asProfile=ss=>({...profile,tracks:profile.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*ss[i])}))});
 const installProfile=p=>{doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[p]});};
 const install=ss=>installProfile(asProfile(ss));
 const check=samples=>auditHeroDeformation(doc,samples,{only:[profile.name],recordRegion:bladeRegion}).clips[0];
 const passes=d=>!d.maxOverDouble&&!d.maxUnderHalf;
 const motion=d=>d.regionMotion?.peakDisplacement||0;
 for(const s of [1,.8,.65,.5,.35,.25,.125,.0625]){
  const ss=profile.tracks.map(()=>s);install(ss);
  const d=check(121);
  if(passes(d)){scale=s;scales=ss;best=d;break;}
 }
 const strikes=['SamuraiSlash','SamuraiHeavy'].includes(profile.name);
 if(scales&&strikes){
  // Whole-body turn plus local shoulder/elbow/wrist articulation, independently
  // optimized; retain only a motion that passes all 121 pose checks.
  for(const joint of ['RightHand','RightArm','RightForeArm','Spine1','Hips','LeftArm','RightHand','RightArm']){
   const i=profile.tracks.findIndex(t=>t.joint===joint);if(i<0)continue;
   for(const s of [1,.875,.75,.65,.5,.35,.25,.125]){
    if(s<=scales[i])continue;
    const trial=scales.map((old,k)=>k===i?s:old);install(trial);
    const coarse=check(31);if(!passes(coarse)||motion(coarse)<motion(best)*.98)continue;
    const full=check(121);
    if(passes(full)&&motion(full)>=motion(best)-1e-7){scales=trial;best=full;break;}
   }
   install(scales);
  }
 }
 let chosen=scales?asProfile(scales):null,variant=null;
 if(profile.name==='SamuraiHeavy'&&best&&motion(best)/bounds.size[1]<.10&&acceptedProfiles.has('SamuraiSlash')){
  const slash=acceptedProfiles.get('SamuraiSlash');
  // A committed heavier diagonal cut: retain the validated coordinated turn,
  // use a longer wind-up, add forward body/arm load and vary the blade plane.
  // No duplicate rotation channels; select only the highest viable distinct
  // profile. The slower timing alone is not enough to pass this branch.
  const viable=[];
  for(const pitch of [.12,.08,.045,.025])for(const tilt of [.20,.10,0])for(const gain of [.80,.90,1]){
   const tracks=slash.tracks.map(t=>({...t,axis:t.joint==='RightHand'?[Math.sin(tilt),0,Math.cos(tilt)]:t.axis,angles:t.angles.map(a=>a*gain)}));
   tracks.push({joint:'Spine2',axis:[1,0,0],angles:[0,-pitch*.55,pitch,pitch*.30,0]});
   const candidate={...profile,tracks};
   installProfile(candidate);const coarse=check(31);
   if(passes(coarse)&&motion(coarse)/bounds.size[1]>=.10)viable.push({candidate,pitch,tilt,gain,m:motion(coarse)});
  }
  for(const v of viable.sort((a,b)=>b.pitch-a.pitch||b.m-a.m)){
   installProfile(v.candidate);const d=check(121);
   if(passes(d)&&motion(d)/bounds.size[1]>=.10){chosen=v.candidate;best=d;variant={forwardPitch:v.pitch,bladePlaneTilt:v.tilt,baseGain:v.gain};break;}
  }
 }
 if(chosen){installProfile(chosen);acceptedProfiles.set(profile.name,chosen);}else doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
 selection.push({name:profile.name,scale,tracks:scales?Object.fromEntries(profile.tracks.map((t,i)=>[t.joint,scales[i]])):null,variant,selectedProfile:chosen});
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
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Samurai rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:bladeRegion});
const weaponMotion=deformation.clips.filter(c=>['SamuraiSlash','SamuraiHeavy'].includes(c.name)).map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1]}));
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>=16&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5)&&weaponMotion.length===2&&weaponMotion.every(c=>c.ratio>=.10)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,selection,weaponMotion,deformation,qualified,warning:'Source-preserving experimental rig; fused grip, estimated landmarks, visual approval and gameplay integration outstanding.'};
await writeFile(join(out,'samurai-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('SAMURAI RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Samurai deformation or weapon motion gate failed; not for gallery publication');
