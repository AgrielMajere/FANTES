import {surfaceComponents,summarizeComponents,surfaceOccupancy} from './hero-surface-components.mjs';
import {Matrix4,Vector3} from 'three';
// Prepare the exact nine approved hero assets for manual landmark placement.
// Run: GH_TOKEN=... node scripts/prepare-hero-rigging.mjs [output-dir]
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {NodeIO} from '@gltf-transform/core';
import {KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';
import draco3d from 'draco3dgltf';
import {MeshoptDecoder} from 'meshoptimizer';
import {REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {verifyReviewAsset} from './verify-review-asset.mjs';
import {analyzeRigGeometry,boundsOf,rigLandmarkTemplate,rigReferenceSVG} from './hero-rig-geometry.mjs';
const out=process.argv[2]||'hero-rigging';
await mkdir(out,{recursive:true});
await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions([KHRDracoMeshCompression,EXTMeshoptCompression,KHRMeshQuantization]).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'meshopt.decoder':MeshoptDecoder});
const reports=[];
const boss=REVIEW_CREATURES.find(h=>h.id==='nm_review_mint_minotaur_creature');
const candidates=process.argv[3]==='asterius'?[{...boss,h:boss.height}]:REVIEW_HERO_CANDIDATES;
for(const h of candidates){
 const url='https://api.github.com/repos/AgrielMajere/FANTES/contents/'+h.sourcePath+'?ref='+h.sourceCommit;
 const response=await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(60000)});
 if(!response.ok)throw Error(h.id+' HTTP '+response.status);
 const bytes=Buffer.from(await response.arrayBuffer());
 if(!verifyReviewAsset(bytes,h))throw Error(h.id+' source integrity mismatch');
 const doc=await io.readBinary(new Uint8Array(bytes)),g=analyzeRigGeometry(doc),bounds=boundsOf(g.points),template=rigLandmarkTemplate(h.id,bounds,h.h);
 const refs=h.id+'.svg',landmarks=h.id+'.landmarks.json';
 await writeFile(join(out,refs),rigReferenceSVG(g.points,h.name));
 await writeFile(join(out,landmarks),JSON.stringify(template,null,2));
 const topology=[];
 for(const node of doc.getRoot().listNodes().filter(n=>n.getMesh())){
  const matrix=new Matrix4().fromArray(node.getWorldMatrix());
  for(const [primitive,p] of node.getMesh().listPrimitives().entries()){
   if(p.getMode()!==4)continue;
   const pos=p.getAttribute('POSITION'),raw=pos.getArray(),points=Array.from({length:pos.getCount()},(_,i)=>new Vector3().fromArray(raw,i*3).applyMatrix4(matrix).toArray()),indices=p.getIndices()?.getArray()||Uint32Array.from({length:points.length},(_,i)=>i);
   const indexed=surfaceComponents(points,indices),welded=surfaceComponents(points,indices,{weld:Math.max(...bounds.size)*.00008});
   const item={node:node.getName(),primitive,indexed:summarizeComponents(indexed),welded:summarizeComponents(welded)};
   topology.push(item);
   await writeFile(join(out,h.id+'-surface-'+topology.length+'.json'),JSON.stringify({summary:item,components:welded.components},null,2));
  }
 }
 if(h.id.startsWith('nm_review_mint_')){
  console.log('HERO SURFACE '+h.id+' '+JSON.stringify(topology));
  console.log('HERO FRONT '+h.id+'\n'+surfaceOccupancy(g.points,bounds,0));
  console.log('HERO SIDE '+h.id+'\n'+surfaceOccupancy(g.points,bounds,2));
  if(h.id==='nm_review_mint_female_samurai_warrior'){
   const slices=[];for(let i=0;i<24;i++){const a=bounds.max[1]-bounds.size[1]*(i+1)/24,b=bounds.max[1]-bounds.size[1]*i/24,points=g.points.filter(p=>p[1]>=a&&(i===0?p[1]<=b:p[1]<b));if(!points.length)continue;const sides=[points.filter(p=>p[0]<bounds.center[0]),points.filter(p=>p[0]>=bounds.center[0])];const describe=ps=>ps.length?{n:ps.length,bounds:boundsOf(ps),median:[0,1,2].map(k=>ps.map(p=>p[k]).sort((a,b)=>a-b)[Math.floor(ps.length/2)])}:null;slices.push({i,all:describe(points),right:describe(sides[0]),left:describe(sides[1])});}
   await writeFile(join(out,h.id+'-anatomical-slices.json'),JSON.stringify(slices,null,2));console.log('SAMURAI SLICES '+JSON.stringify(slices));
  }
 }
 const report={id:h.id,modelId:h.modelId,name:h.name,sourceSha:h.gitBlobSha,license:h.license,sourceVerified:true,vertices:g.points.length,triangles:g.meshes.reduce((n,m)=>n+m.triangles,0),meshes:g.meshes,skins:g.skins,animations:g.animations,bounds,refs,landmarks,topology:topology.map(t=>({node:t.node,primitive:t.primitive,indexed:t.indexed.count,welded:t.welded.count,largest:t.welded.largest[0]?.vertices})),playable:false};
 reports.push(report);console.log(JSON.stringify(report));
}
await writeFile(join(out,'manifest.json'),JSON.stringify({stage:'landmark-preparation',warning:'No rig, weights, or playable animation created. Inspect projections and fill landmarks before rigging.',models:reports},null,2));
console.log('Prepared '+reports.length+' exact source models for landmark placement.');
