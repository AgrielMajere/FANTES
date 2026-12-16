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
import {asteriusLandmarks,asteriusAxeMask,addAsteriusAnimations} from './asterius-pilot-skin.mjs';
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
 const fit=smoothSurfaceWeights(pos.getArray(),indices,ja.getArray(),wa.getArray(),22);
 ja.setArray(fit.joints);wa.setArray(fit.weights);diffusion.push(fit.report);
}
// Recompute grounded collapse after modifying the weight field.
const oldDeath=doc.getRoot().listAnimations().find(a=>a.getName()==='PilotDeath');
oldDeath.dispose();addPilotDeath(doc,result.bones);
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),after=analyzeRigGeometry(check),b=boundsOf(after.points);
if(after.points.length!==before.points.length||b.min.some((x,i)=>Math.abs(x-bounds.min[i])>1e-5)||b.max.some((x,i)=>Math.abs(x-bounds.max[i])>1e-5))throw Error('Asterius rest geometry changed');
if(check.getRoot().listSkins().length!==1||check.getRoot().listSkins()[0].listJoints().length!==22||result.maxWeightError>1e-5||after.animations.length!==7)throw Error('Asterius integrity failed');
const deformation=auditHeroDeformation(check,41);
const qualified=deformation.restMaxDrift<1e-5&&deformation.clips.length===7&&deformation.clips.every(c=>c.maxOverDouble===0&&c.maxUnderHalf===0);
const report={stage:'experimental-not-deployed',baseline,diffusion,source:h.gitBlobSha,outputSha256:createHash('sha256').update(glb).digest('hex'),joints,vertices:result.vertices,influencedJoints:result.influenced,axeMaskVertices:result.rigid,maxWeightError:Math.max(result.maxWeightError,...diffusion.map(d=>d.maxWeightError)),animations:after.animations,deformation,qualified,warning:'Experimental rig; axe fused with hand, collision and visual approval outstanding. Failed deformation gate must not be bypassed.'};
await writeFile(join(out,'asterius-pilot.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));console.log('ASTERIUS RIG PILOT',JSON.stringify(report));
