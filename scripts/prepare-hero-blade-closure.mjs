import {PILOT_HERO} from '../src/review-heroes.mjs';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import {closeSeams,meshEdges} from './hero-seam-closure.mjs';
const dir=process.argv[2]||'hero-blade-split',out=process.argv[3]||'hero-blade-closure';
await mkdir(out,{recursive:true});
const io=new NodeIO().registerExtensions([KHRMeshQuantization]),bytes=await readFile(join(dir,'dark-elf-blade-split.glb')),doc=await io.readBinary(new Uint8Array(bytes));
const root=doc.getRoot(),nodes=root.listNodes().filter(n=>n.getMesh()&&n.getSkin());
if(nodes.length!==3||root.listSkins().length!==1||root.listAnimations().length!==PILOT_HERO.clips.length)throw Error('Unexpected split layout');
const expected={BodyWithGripsAndOpenSeams:[18445,27],RightBladeOuter:[408,14],LeftBladeOuter:[385,13]},regions=[];
for(const n of nodes){
 const name=n.getName(),e=expected[name];if(!e)throw Error('Unexpected part '+name);
 const prim=n.getMesh().listPrimitives()[0],pos=prim.getAttribute('POSITION').getArray(),idx=prim.getIndices().getArray(),r=closeSeams(pos,idx);
 if(r.report.originalTriangles!==e[0]||r.report.capTriangles!==e[1])throw Error('Unexpected seam closure '+JSON.stringify(r.report));
 prim.getIndices().setArray(r.indices);
 // Deliberately reuse exact seam vertex attributes, including four skin weights.
 // Cap UVs/normals are provisional and the fused grips are not reconstructed.
 regions.push({name,...r.report});if(name==='BodyWithGripsAndOpenSeams')n.setName('BodyWithGripsAndDiagnosticCaps');
}
const glb=await io.writeBinary(doc),check=await io.readBinary(glb);
const meshes=check.getRoot().listNodes().filter(n=>n.getMesh()&&n.getSkin());
if(meshes.length!==3||check.getRoot().listAnimations().length!==PILOT_HERO.clips.length||check.getRoot().listSkins()[0].listJoints().length!==22)throw Error('Export integrity');
for(const n of meshes){const p=n.getMesh().listPrimitives()[0];if(meshEdges(p.getAttribute('POSITION').getArray(),p.getIndices().getArray()).some(e=>e.length!==2||e[0].ka===e[1].ka))throw Error('Export reopened seam');}
const triangles=meshes.reduce((s,n)=>s+n.getMesh().listPrimitives()[0].getIndices().getCount()/3,0);
if(triangles!==19292)throw Error('Unexpected triangle count '+triangles);
const report={stage:'diagnostic-closed-not-playable',sourceSha256:createHash('sha256').update(bytes).digest('hex'),outputSha256:createHash('sha256').update(glb).digest('hex'),originalTriangles:19238,addedTriangles:54,triangles,regions,warning:'Watertight by exact-position edge incidence. Not a self-intersection, texture, anatomical or grip-removal certification.'};
await writeFile(join(out,'dark-elf-blade-closure.glb'),glb);await writeFile(join(out,'manifest.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
