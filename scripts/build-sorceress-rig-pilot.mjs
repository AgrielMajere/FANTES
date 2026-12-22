import {SORCERESS_STAFF_SOCKET,sorceressStaffQualified} from '../src/sorceress-preview.mjs';
import {SORCERESS_QUALIFIED_MOTION} from './sorceress-qualified-motion.mjs';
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
import {sorceressStaffCalibration,sorceressLandmarks,sorceressStaffAnchor,sorceressRobeWeights,sorceressCastingHand,SORCERESS_PROFILES} from './sorceress-rig.mjs';
import {staffEmissionPoint} from './elf-mage-staff-emission.mjs';
const out=process.argv[2]||'sorceress-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_female_sorceress');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Sorceress HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Sorceress source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),staff=sorceressStaffCalibration(before.points),joints=sorceressLandmarks(staff);
if(before.points.length!==15713||before.meshes.length!==1||before.meshes[0].triangles!==19942||before.skins!==0)throw Error('Sorceress topology mismatch');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=sorceressStaffAnchor(staff,p);return a?{hand:'RightHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],staffRegion=[],castRegion=[],feetRegion=[],staffPoints=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),xyz=new Float64Array(pos.getArray().length);
 for(let i=0;i<xyz.length;i+=3)v.fromArray(pos.getArray(),i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>sorceressStaffAnchor(staff,Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:360,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0,garmentCorrected=0,garmentArmBefore=0,garmentArmAfter=0;const pinned=[],hand=[],foot=[];
 for(let i=0;i<pos.getCount();i++){
  const point=Array.from(xyz.subarray(i*3,i*3+3));if(sorceressCastingHand(point))hand.push(i);if(point[0]>.06&&point[1]<-.86)foot.push(i);
  if(anchor(i)?.amount===1){rigidCount++;pinned.push(i);staffPoints.push(point);let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));continue;}
  const c=sorceressRobeWeights(staff,point,fit.joints.subarray(i*4,i*4+4),fit.weights.subarray(i*4,i*4+4));if(c.changed){fit.joints.set(c.indices,i*4);fit.weights.set(c.weights,i*4);garmentCorrected++;garmentArmBefore+=c.armBefore;garmentArmAfter+=c.armAfter;}
 }
 let finalWeightError=0;for(let i=0;i<pos.getCount();i++)finalWeightError=Math.max(finalWeightError,Math.abs(fit.weights.subarray(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 staffRegion.push(pinned);castRegion.push(hand);feetRegion.push(foot);ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError,garmentCorrected,garmentArmBefore,garmentArmAfter,finalWeightError});
}
console.log('SORCERESS CALIBRATION',JSON.stringify({staff,joints,diffusion,castingVertices:castRegion.reduce((a,x)=>a+x.length,0)}));
if(staffPoints.length<32||castRegion.reduce((a,x)=>a+x.length,0)<16)throw Error('Insufficient staff or casting hand surface');
const staffEmission=staffEmissionPoint(staffPoints,joints.RightHand);
if(!sorceressStaffQualified(staffEmission))throw Error('Sorceress staff source mismatch '+JSON.stringify(staffEmission));
const socket=doc.createNode(SORCERESS_STAFF_SOCKET).setTranslation(staffEmission.offset);
result.bones.get('RightHand').addChild(socket);
const selection=[];
if(process.argv.includes('--qualified')){
 for(const record of SORCERESS_QUALIFIED_MOTION){addAsteriusAnimations(doc,result.bones,{profiles:[record.selectedProfile]});selection.push(record);}
}else for(const profile of SORCERESS_PROFILES){
 let scales=null,best=null;
 const cast=profile.name.includes('Cast'),gait=/Walk|Run/.test(profile.name);
 const install=ss=>{const p={...profile,tracks:profile.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*ss[i])}))};doc.getRoot().listAnimations().find(a=>a.getName()===p.name)?.dispose();addAsteriusAnimations(doc,result.bones,{profiles:[p]});return p;};
 const check=n=>auditHeroDeformation(doc,n,{only:[profile.name],recordRegion:gait?feetRegion:castRegion,recordEdges:true}).clips[0];
 const pass=d=>!d.maxOverDouble&&!d.maxUnderHalf;
 const motion=d=>d.regionMotion?.peakDisplacement||0;
 for(const s of [1,.85,.7,.55,.4,.3,.2,.125,.0625]){
  const trial=profile.tracks.map(()=>s);install(trial);const d=check(121);
  if(pass(d)){scales=trial;best=d;break;}
 }
 if(scales&&cast&&motion(best)/bounds.size[1]<.05){
  for(const joint of ['LeftHand','LeftForeArm','LeftArm','Spine1','Hips','LeftHand','LeftForeArm','LeftArm']){
   const i=profile.tracks.findIndex(t=>t.joint===joint);if(i<0)continue;
   for(const s of [1,.85,.7,.55,.4,.3,.2,.125]){
    if(s<=scales[i])continue;const trial=scales.map((v,k)=>i===k?s:v);install(trial);
    const quick=check(31);if(!pass(quick)||motion(quick)<motion(best)*.98)continue;
    const full=check(121);if(pass(full)&&motion(full)>=motion(best)-1e-7){scales=trial;best=full;break;}
   }
  }
 }
 if(scales&&gait){
  // Restore matched left/right gait amplitude independently of the sleeves,
  // lower legs and spine. Never change one leg without the other.
  for(const group of [['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['LeftArm'],['Spine1'],['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg']]){
   const ids=profile.tracks.flatMap((t,i)=>group.includes(t.joint)?[i]:[]);
   for(const s of [1,.85,.7,.55,.4,.3,.2,.125]){
    if(ids.every(i=>s<=scales[i]))continue;
    const trial=scales.map((v,k)=>ids.includes(k)?Math.max(v,s):v);install(trial);
    const quick=check(31);if(!pass(quick)||motion(quick)<motion(best)*.98)continue;
    const full=check(121);if(pass(full)&&motion(full)>=motion(best)-1e-7){scales=trial;best=full;break;}
   }
  }
 }
 if(!scales)doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
 selection.push({name:profile.name,scale:scales?Math.max(...scales):null,selectedProfile:scales?install(scales):null,castRatio:cast&&best?motion(best)/bounds.size[1]:null,gaitRatio:gait&&best?motion(best)/bounds.size[1]:null,trackScales:scales});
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
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Sorceress rest geometry changed');
const deformation=auditHeroDeformation(check,121,{recordEdges:true,recordRegion:castRegion});
const gaitMotion=auditHeroDeformation(check,121,{only:['SorceressWalk','SorceressRun'],recordRegion:feetRegion}).clips.map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1]}));
const castMotion=deformation.clips.filter(c=>c.name.includes('Cast')).map(c=>({name:c.name,ratio:(c.regionMotion?.peakDisplacement||0)/bounds.size[1]}));
const verifiedStaff=check.getRoot().listNodes().find(n=>n.getName()===SORCERESS_STAFF_SOCKET),verifiedWrist=check.getRoot().listSkins()[0]?.listJoints().find(n=>n.getName()==='RightHand');
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>=32&&d.rigidError<1e-6&&d.maxWeightError<1e-5&&d.finalWeightError<1e-5&&d.garmentCorrected>1000)&&staffEmission.count>=10&&staffEmission.point[1]>=bounds.max[1]-.14&&!!verifiedStaff&&verifiedWrist?.listChildren().includes(verifiedStaff)&&verifiedStaff.getTranslation().every((v,i)=>Math.abs(v-staffEmission.offset[i])<=1e-6)&&castMotion.length===2&&castMotion.every(c=>c.ratio>=.05)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>c.name!=='PilotDeath').every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,staff,staffEmission,diffusion,selection,castMotion,gaitMotion,deformation,qualified,warning:'Estimated covered anatomy, fused staff and robe; visual and gameplay approval outstanding.'};
await writeFile(join(out,'sorceress-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('SORCERESS RIG PILOT',JSON.stringify(report));
if(!qualified)throw Error('Sorceress deformation, staff or cast motion gate failed; not for publication');
