import {fitClubHead,GIANT_CLUB_SOCKET} from '../src/giant-club-contact.mjs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {dequantize} from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import {MeshoptDecoder} from 'meshoptimizer';
import {Matrix4,Vector3,Quaternion} from 'three';
import {REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {verifyReviewAsset} from './verify-review-asset.mjs';
import {analyzeRigGeometry,boundsOf} from './hero-rig-geometry.mjs';
import {skinPilot,addPilotDeath} from './hero-pilot-skin.mjs';
import {smoothSurfaceWeights} from './surface-weight-diffusion.mjs';
import {auditHeroDeformation} from './audit-hero-deformation.mjs';
import {addAsteriusAnimations} from './asterius-pilot-skin.mjs';
import {giantLandmarks,giantClubAnchor,giantClubRegions,GIANT_PROFILES,scaledGiantProfile,GIANT_RECOVERY_GROUPS,giantTrackProfile,giantRecoveryCandidates,giantStrikeCandidates,giantReachScore} from './giant-rig.mjs';
const out=process.argv[2]||'giant-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_HERO_CANDIDATES.find(h=>h.id==='nm_review_mint_fantasy_giant_with_club');
const bytes=process.argv[3]?await readFile(process.argv[3]):await(async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Giant source HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Giant source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=giantLandmarks(bounds);
if(before.points.length!==17801||before.meshes.length!==1||before.meshes[0].triangles!==18924||before.skins!==0)throw Error('Giant topology changed');
const result=skinPilot(doc,joints,{rigidFor:p=>{const a=giantClubAnchor(bounds,p);return a?{hand:'RightHand',amount:a.amount}:null;}});
const node=doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()),world=new Matrix4().fromArray(node.getWorldMatrix()),v=new Vector3(),diffusion=[],clubHeadPoints=[],weightSurfaces=[];
for(const prim of node.getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0'),p=pos.getArray(),xyz=new Float64Array(p.length);
 for(let i=0;i<p.length;i+=3)v.fromArray(p,i).applyMatrix4(world).toArray(xyz,i);
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const anchor=i=>giantClubAnchor(bounds,Array.from(xyz.subarray(i*3,i*3+3)));
 const fit=smoothSurfaceWeights(xyz,indices,ja.getArray(),wa.getArray(),22,{iterations:300,anchors:anchor,rankFactor:()=>.65});
 let rigidCount=0,rigidError=0;
 for(let i=0;i<pos.getCount();i++){if(anchor(i)?.amount!==1)continue;rigidCount++;let w=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)w+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-w));if(w>=.999999&&giantClubRegions(bounds,Array.from(xyz.subarray(i*3,i*3+3))).upper===1)clubHeadPoints.push(Array.from(xyz.subarray(i*3,i*3+3)));}
 ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push({...fit.report,rigidCount,rigidError});weightSurfaces.push({ja,wa,xyz,indices,anchor});
}
const clubHead=fitClubHead(clubHeadPoints,joints.RightHand);
const clubSocket=doc.createNode(GIANT_CLUB_SOCKET).setTranslation(clubHead.offset).setScale([clubHead.radius,clubHead.radius,clubHead.radius]);
result.bones.get('RightHand').addChild(clubSocket);
const selection=[];
for(const profile of GIANT_PROFILES){
 const attempts=[],recovery=[];let selected=null,trackScales=null;
 const evaluate=candidate=>{
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[candidate]});
  const d=auditHeroDeformation(doc,121,{only:[profile.name]}).clips[0];
  return {maxStretch:d.maxStretch,minRatio:d.minRatio,pass:d.maxOverDouble===0&&d.maxUnderHalf===0};
 };
 for(const scale of [1,.75,.5,.25]){
  const audit=evaluate(scaledGiantProfile(profile,scale));attempts.push({scale,...audit});
  if(audit.pass){selected=scale;trackScales=profile.tracks.map(()=>scale);break;}
 }
 if(selected!==null&&selected<1){
  for(const group of GIANT_RECOVERY_GROUPS[profile.name]||[]){
   for(const candidate of giantRecoveryCandidates(profile,trackScales,group)){
    const audit=evaluate(giantTrackProfile(profile,candidate));recovery.push({group,trackScales:candidate,...audit});
    if(audit.pass){trackScales=candidate;break;}
   }
  }
  // Reinstall the selected clip, never the last rejected trial.
  if(!evaluate(giantTrackProfile(profile,trackScales)).pass)throw Error('Giant selected motion failed repeat audit: '+profile.name);
 }
 selection.push({name:profile.name,scale:selected,trackScales,recovery,attempts});
}
// Evaluate the actual skeleton socket at the authored contact peak. Rank
// cheaply first, screen the whole amplitude range, then certify on all 121 poses.
const reach=[];
function peakSocket(profile){
 const previous=profile.tracks.map(t=>[result.bones.get(t.joint),result.bones.get(t.joint).getRotation().slice()]);
 try{
  for(const t of profile.tracks)result.bones.get(t.joint).setRotation(new Quaternion().setFromAxisAngle(new Vector3(...t.axis),t.angles[2]).toArray());
  const p=new Vector3().setFromMatrixPosition(new Matrix4().fromArray(clubSocket.getWorldMatrix())).toArray();
  return [p[0],p[1]-bounds.min[1],p[2]];
 }finally{for(const [n,q] of previous)n.setRotation(q);}
}
function install(profile){
 doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
 addAsteriusAnimations(doc,result.bones,{profiles:[profile]});
}
for(const profile of GIANT_PROFILES.filter(p=>['GiantSwing','GiantSlam'].includes(p.name))){
 const accepted=selection.find(s=>s.name===profile.name);
 if(!accepted?.trackScales)throw Error('Missing baseline strike');
 const baseline=giantTrackProfile(profile,accepted.trackScales),point=peakSocket(baseline),score=giantReachScore(point,bounds.size[1]);
 let best=baseline,bestPoint=point,bestScore=score;
 const candidates=giantStrikeCandidates(baseline,{fine:true}).map(p=>{const q=peakSocket(p);return {p,point:q,score:giantReachScore(q,bounds.size[1])};}).filter(c=>c.score>score+.005).sort((a,b)=>b.score-a.score);
 const attempts=[],screened=[];
 // Coarse screening is a reject-only gate. Every selected clip still has
 // to pass the complete 121-pose audit; weaker variants are not skipped.
 for(const c of candidates){
  install(c.p);
  const audit=auditHeroDeformation(doc,31,{only:[profile.name]}).clips[0];
  const pass=audit.maxOverDouble===0&&audit.maxUnderHalf===0;
  screened.push({strength:c.p.reachStrength,wristShare:c.p.wristShare,score:c.score,pass,maxStretch:audit.maxStretch,minRatio:audit.minRatio});
  if(!pass)continue;
  const full=auditHeroDeformation(doc,121,{only:[profile.name],recordEdges:true}).clips[0];
  const ok=full.maxOverDouble===0&&full.maxUnderHalf===0;
  attempts.push({strength:c.p.reachStrength,wristShare:c.p.wristShare,point:c.point,score:c.score,pass:ok,maxStretch:full.maxStretch,minRatio:full.minRatio,worstEdges:full.worstEdges});
  if(ok){best=c.p;bestPoint=c.point;bestScore=c.score;break;}
 }
 // One bounded local weight experiment on the closest rejected improvement
 // above the selected score. Never alter the pinned weapon vertices.
 let weightRepair=null;
 const probe=candidates.find(c=>c.score>bestScore+.005&&c.p.reachStrength<=.5&&screened.some(s=>s.strength===c.p.reachStrength&&s.wristShare===c.p.wristShare&&!s.pass));
 if(probe){
  install(probe.p);
  const failed=auditHeroDeformation(doc,121,{only:[profile.name],recordEdges:true}).clips[0];
  const snapshots=weightSurfaces.map(s=>({j:s.ja.getArray().slice(),w:s.wa.getArray().slice()}));
  const radius=bounds.size[1]*.035;
  let patched=0;
  for(let i=0;i<weightSurfaces.length;i++){
   const s=weightSurfaces[i],old=snapshots[i],edges=failed.worstEdges.filter(e=>e.primitive===i).slice(0,6);
   if(!edges.length)continue;
   const fitted=smoothSurfaceWeights(s.xyz,s.indices,old.j,old.w,22,{iterations:0,anchors:s.anchor,rankFactor:()=>0,patches:edges.map(e=>({vertices:e.vertices,radius}))});
   for(let k=0;k<s.xyz.length/3;k++){
    // Fully rigid weapon points must retain their exact original weights.
    if(s.anchor(k)?.amount===1){fitted.joints.set(old.j.subarray(k*4,k*4+4),k*4);fitted.weights.set(old.w.subarray(k*4,k*4+4),k*4);}
    if(Array.from(fitted.weights.subarray(k*4,k*4+4)).some((w,j)=>Math.abs(w-old.w[k*4+j])>1e-5)||Array.from(fitted.joints.subarray(k*4,k*4+4)).some((j,u)=>j!==old.j[k*4+u]&&fitted.weights[k*4+u]>1e-5))patched++;
   }
   s.ja.setArray(fitted.joints);s.wa.setArray(fitted.weights);
  }
  // Audit every existing motion, including a previously improved strike.
  const revised=auditHeroDeformation(doc,121);
  const pass=patched>0&&revised.restMaxDrift<1e-5&&revised.clips.length===6&&revised.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0);
  weightRepair={strength:probe.p.reachStrength,wristShare:probe.p.wristShare,radius,patched,pass,before:{maxStretch:failed.maxStretch,minRatio:failed.minRatio,badEdgeCount:failed.badEdgeCount,worstEdges:failed.worstEdges},after:revised.clips.map(c=>({name:c.name,maxStretch:c.maxStretch,minRatio:c.minRatio}))};
  if(pass){best=probe.p;bestPoint=probe.point;bestScore=probe.score;}
  else weightSurfaces.forEach((s,i)=>{s.ja.setArray(snapshots[i].j);s.wa.setArray(snapshots[i].w);});
 }
 install(best);
 const repeat=auditHeroDeformation(doc,121,{only:[profile.name]}).clips[0];
 if(repeat.maxOverDouble||repeat.maxUnderHalf)throw Error('Selected giant reach clip failed repeat audit');
 reach.push({name:profile.name,baselinePoint:point,baselineScore:score,selectedPoint:bestPoint,selectedScore:bestScore,improved:best!==baseline,screened,attempts,weightRepair});
}
addPilotDeath(doc,result.bones);
const groundedNames=GIANT_PROFILES.map(p=>p.name),grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:groundedNames});
const hip=result.bones.get('Hips'),rest=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const {name,floorCurve:curve} of grounding.clips){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer),output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[rest[0],rest[1]-p[1],rest[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Giant rest geometry changed');
const socket=check.getRoot().listNodes().find(n=>n.getName()===GIANT_CLUB_SOCKET),wrist=check.getRoot().listSkins()[0]?.listJoints().find(n=>n.getName()==='RightHand');
if(!socket||!wrist?.listChildren().includes(socket)||socket.getTranslation().some((x,i)=>Math.abs(x-clubHead.offset[i])>1e-6)||socket.getScale().some(x=>Math.abs(x-clubHead.radius)>1e-6))throw Error('Giant club socket export mismatch');
const deformation=auditHeroDeformation(check,121);
const qualified=check.getRoot().listSkins()[0]?.listJoints().length===22&&after.animations.length===7&&selection.every(s=>s.scale!==null)&&diffusion.every(d=>d.rigidCount>0&&d.rigidError<1e-6&&d.maxWeightError<1e-5)&&deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>groundedNames.includes(c.name)).every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'experimental-not-playable',source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),vertices:result.vertices,joints,animations:after.animations,diffusion,clubHead,selection,reach,deformation,qualified,warning:'Occluded landmarks and fused club boundary are estimates. Failed candidates remain diagnostic only. Visual weapon deformation, grip, locomotion and game integration not certified.'};
await writeFile(join(out,'giant-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('GIANT RIG PILOT',JSON.stringify(report));
