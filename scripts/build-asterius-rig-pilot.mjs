import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import {dequantize} from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import {MeshoptDecoder} from 'meshoptimizer';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {verifyReviewAsset} from './verify-review-asset.mjs';
import {analyzeRigGeometry,boundsOf} from './hero-rig-geometry.mjs';
import {skinPilot,addPilotDeath} from './hero-pilot-skin.mjs';
import {auditHeroDeformation} from './audit-hero-deformation.mjs';
import {asteriusLandmarks,asteriusAxeMask,addAsteriusAnimations,asteriusRigidAnchor,asteriusRankFactor,ASTERIUS_PROFILES,gaitCandidate,strikeCandidate} from './asterius-pilot-skin.mjs';
import {smoothSurfaceWeights} from './surface-weight-diffusion.mjs';
const out=process.argv[2]||'asterius-rig-pilot';
await mkdir(out,{recursive:true});await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const h=REVIEW_CREATURES.find(h=>h.id==='nm_review_mint_minotaur_creature');
const bytes=process.argv[3]?await readFile(process.argv[3]):await (async()=>{
 const r=await fetch('https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('Asterius source HTTP '+r.status);return Buffer.from(await r.arrayBuffer());
})();
if(!verifyReviewAsset(bytes,h))throw Error('Asterius source mismatch');
const doc=await io.readBinary(new Uint8Array(bytes));await doc.transform(dequantize());
for(const e of doc.getRoot().listExtensionsUsed())if(['KHR_draco_mesh_compression','EXT_meshopt_compression'].includes(e.extensionName))e.dispose();
const before=analyzeRigGeometry(doc),bounds=boundsOf(before.points),joints=asteriusLandmarks(bounds);
const result=skinPilot(doc,joints,{rigidFor:p=>asteriusAxeMask(bounds,p)});
// Keep the original skin as a baseline. Optimize the exact same mesh and
// clip amplitudes; any excessive diffusion remains visible in the report.
addAsteriusAnimations(doc,result.bones);
addPilotDeath(doc,result.bones);
const baselineGLB=await io.writeBinary(doc);
await writeFile(join(out,'asterius-baseline.glb'),baselineGLB);
const baseline=auditHeroDeformation(await io.readBinary(baselineGLB),41);
const diffusion=[];
for(const prim of doc.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()).getMesh().listPrimitives()){
 const pos=prim.getAttribute('POSITION'),ja=prim.getAttribute('JOINTS_0'),wa=prim.getAttribute('WEIGHTS_0');
 const indices=prim.getIndices()?.getArray()||Uint32Array.from({length:pos.getCount()},(_,i)=>i);
 const positions=pos.getArray();
 // Source vertex order and original hash are verified; these are the two
 // failing run edges measured on baseline artifact 17023075713.
 if(pos.getCount()!==14628)throw Error('Asterius calibrated topology changed');
 const point=i=>Array.from(positions.subarray(i*3,i*3+3));
 const patches=[{vertices:[216,310],radius:.015},{vertices:[3705,3944],radius:.015}];
 const fit=smoothSurfaceWeights(positions,indices,ja.getArray(),wa.getArray(),22,{
  iterations:360,patches,anchors:i=>asteriusRigidAnchor(bounds,point(i)),rankFactor:i=>asteriusRankFactor(bounds,point(i))
 });
 let rigidCount=0,rigidError=0;
 for(let i=0;i<pos.getCount();i++){if(asteriusRigidAnchor(bounds,point(i))?.amount!==1)continue;rigidCount++;let handWeight=0;for(let k=0;k<4;k++)if(fit.joints[i*4+k]===13)handWeight+=fit.weights[i*4+k];rigidError=Math.max(rigidError,Math.abs(1-handWeight));}
 if(!rigidCount||rigidError>1e-6)throw Error('Asterius rigid axe anchors lost');
 fit.report.rigidCount=rigidCount;fit.report.rigidError=rigidError;
 ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push(fit.report);
}
// Recompute grounded collapse after modifying the weight field.
const oldDeath=doc.getRoot().listAnimations().find(a=>a.getName()==='PilotDeath');
oldDeath.dispose();addPilotDeath(doc,result.bones);
// Sample the actual skinned sole positions, then bake only a common vertical
// translation into each gait. No joint-angle or mesh-edge changes.
// Compare authored secondary movement at full, half and zero amplitude.
// Keep the strongest candidate passing the same edge limits. A rejected
// candidate is never published and its measurements are retained.
const gaitSelection=[];
for(const profile of ASTERIUS_PROFILES.filter(p=>/Asterius(Walk|Run)/.test(p.name))){
 const attempts=[];let accepted=false;
 for(const strength of [1,.5,.25,0]){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[gaitCandidate(profile,strength)]});
  const d=auditHeroDeformation(doc,121,{only:[profile.name]}).clips[0];
  const pass=!!d&&d.maxOverDouble===0&&d.maxUnderHalf===0;
  attempts.push({strength,maxStretch:d?.maxStretch,minRatio:d?.minRatio,pass});
  if(pass){accepted=true;gaitSelection.push({name:profile.name,strength,attempts});break;}
 }
 if(!accepted){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[profile]});
  gaitSelection.push({name:profile.name,strength:null,attempts,legacyInterpolation:true});
 }
}
// Strengthen the attack chain without relaxing the deformation gate. A
// rejected candidate cannot replace an already qualified animation.
const strikeSelection=[];
for(const profile of ASTERIUS_PROFILES.filter(p=>/Asterius(Attack|Slam|Hit)/.test(p.name))){
 const attempts=[];let accepted=false;
 for(const strength of [1.6,1.35,1.15,1]){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[strikeCandidate(profile,strength)]});
  const d=auditHeroDeformation(doc,121,{only:[profile.name]}).clips[0];
  const pass=!!d&&d.maxOverDouble===0&&d.maxUnderHalf===0;
  attempts.push({strength,maxStretch:d?.maxStretch,minRatio:d?.minRatio,pass});
  if(pass){accepted=true;strikeSelection.push({name:profile.name,strength,attempts});break;}
 }
 if(!accepted){
  doc.getRoot().listAnimations().find(a=>a.getName()===profile.name)?.dispose();
  addAsteriusAnimations(doc,result.bones,{profiles:[profile]});
  strikeSelection.push({name:profile.name,strength:null,attempts,legacyInterpolation:true});
 }
}
const groundedNames=['AsteriusWalk','AsteriusRun','AsteriusAttack','AsteriusSlam','AsteriusHit'];
const grounding=auditHeroDeformation(doc,121,{recordFloor:true,only:groundedNames});
const hip=result.bones.get('Hips'),restHip=hip.getTranslation(),buffer=doc.getRoot().listBuffers()[0];
for(const name of groundedNames){
 const clip=doc.getRoot().listAnimations().find(a=>a.getName()===name),curve=grounding.clips.find(a=>a.name===name).floorCurve;
 const input=doc.createAccessor(name+'-ground-time').setType('SCALAR').setArray(new Float32Array(curve.map(p=>p[0]))).setBuffer(buffer);
 const output=doc.createAccessor(name+'-ground-hips').setType('VEC3').setArray(new Float32Array(curve.flatMap(p=>[restHip[0],restHip[1]-p[1],restHip[2]]))).setBuffer(buffer);
 const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
 clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(hip).setTargetPath('translation').setSampler(sampler));
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Asterius rest geometry changed');
if(check.getRoot().listSkins().length!==1||check.getRoot().listSkins()[0].listJoints().length!==22||result.maxWeightError>1e-5||after.animations.length!==7)throw Error('Asterius integrity failed');
const deformation=auditHeroDeformation(check,121);
const qualified=deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0)&&deformation.clips.filter(c=>groundedNames.includes(c.name)).every(c=>Math.abs(c.minFloorError)<.002&&Math.abs(c.maxFloorError)<.002);
const report={stage:'numerically-gated-live-boss',baseline,diffusion,gaitSelection,strikeSelection,source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),joints,vertices:result.vertices,influencedJoints:result.influenced,axeMaskVertices:result.rigid,maxWeightError:Math.max(result.maxWeightError,...diffusion.map(d=>d.maxWeightError)),animations:after.animations,deformation,qualified,warning:'Experimental rig; axe fused with hand, collision and visual approval outstanding. Failed deformation gate must not be bypassed.'};
await writeFile(join(out,'asterius-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('ASTERIUS RIG PILOT',JSON.stringify(report));
