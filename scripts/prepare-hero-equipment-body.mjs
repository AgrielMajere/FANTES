import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import {PILOT_HERO} from '../src/review-heroes.mjs';
import {splitAtGrips} from './hero-blade-grip-cut.mjs';
import {closeSeams,meshEdges} from './hero-seam-closure.mjs';
const dir=process.argv[2]||'hero-rig-pilot',out=process.argv[3]||'hero-equipment-body';
await mkdir(out,{recursive:true});
const io=new NodeIO().registerExtensions([KHRMeshQuantization]),bytes=await readFile(join(dir,'dark-elf-warrior-pilot.glb')),doc=await io.readBinary(new Uint8Array(bytes));
const root=doc.getRoot(),scene=root.getDefaultScene()||root.listScenes()[0],node=root.listNodes().find(n=>n.getMesh()&&n.getSkin());
if(!node||!scene.listChildren().includes(node)||node.getMesh().listPrimitives().length!==1)throw Error('Unexpected source layout');
const mesh=node.getMesh(),source=mesh.listPrimitives()[0],pos=source.getAttribute('POSITION').getArray(),idx=source.getIndices().getArray();
const {parts,report}=splitAtGrips(pos,idx),expected=[18172,503,563],seams=[36,17,19];
if(report.some((r,i)=>r.triangles!==expected[i]||r.seamEdges!==seams[i]))throw Error('Unexpected exact cut '+JSON.stringify(report));
const buffer=root.listBuffers()[0],skin=node.getSkin(),results=[],capMaterial=doc.createMaterial('Diagnostic dark grip closure').setBaseColorFactor([.045,.055,.065,1]).setMetallicFactor(.15).setRoughnessFactor(.82).setExtras({fantesPilotCap:true});
function compact(indices,material,cap=false){
 const p=doc.createPrimitive().setMaterial(material).setMode(4),map=new Map(),vertices=[],remapped=[];
 for(const i of indices){let j=cap?undefined:map.get(i);if(j===undefined){j=vertices.length;vertices.push(i);if(!cap)map.set(i,j);}remapped.push(j);}
 for(const semantic of source.listSemantics()){
  const a=source.getAttribute(semantic),raw=a.getArray(),n=a.getElementSize(),values=new raw.constructor(vertices.length*n);
  vertices.forEach((v,i)=>values.set(raw.subarray(v*n,(v+1)*n),i*n));
  if(cap&&semantic==='NORMAL'){for(let i=0;i<vertices.length;i+=3){const [a,b,c]=vertices.slice(i,i+3).map(v=>Array.from(pos.slice(v*3,v*3+3))),u=b.map((v,k)=>v-a[k]),w=c.map((v,k)=>v-a[k]),normal=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...normal);if(l<1e-9)throw Error('Cap normal');for(let j=0;j<3;j++)values.set(normal.map(v=>v/l),(i+j)*3);}}
  p.setAttribute(semantic,doc.createAccessor(semantic).setType(a.getType()).setArray(values).setNormalized(a.getNormalized()).setBuffer(buffer));
 }
 p.setIndices(doc.createAccessor('compact-indices').setType('SCALAR').setArray(new Uint16Array(remapped)).setBuffer(buffer));
 return p;
}
for(let i=0;i<parts.length;i++){
 const r=closeSeams(pos,parts[i]),m=doc.createMesh(report[i].name).addPrimitive(compact(parts[i],source.getMaterial())).addPrimitive(compact(r.caps,capMaterial,true));
 const n=i===0?node:doc.createNode(report[i].name).setSkin(skin).setTranslation(node.getTranslation()).setRotation(node.getRotation()).setScale(node.getScale());
 n.setName(report[i].name).setMesh(m).setExtras({...n.getExtras(),fantesPilotPart:['body','right','left'][i]});if(i>0)scene.addChild(n);
 results.push({...report[i],capTriangles:r.report.capTriangles,loops:r.loops,renderVertices:m.listPrimitives().reduce((s,p)=>s+p.getAttribute('POSITION').getCount(),0)});
}
mesh.dispose();source.dispose();
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),nodes=check.getRoot().listNodes().filter(n=>n.getMesh()&&n.getSkin());
if(nodes.length!==3||check.getRoot().listSkins()[0].listJoints().length!==22||check.getRoot().listAnimations().length!==PILOT_HERO.clips.length)throw Error('Export integrity');
for(const n of nodes){
 if(!['body','right','left'].includes(n.getExtras().fantesPilotPart)||n.getMesh().listPrimitives().filter(p=>p.getMaterial()?.getExtras().fantesPilotCap===true).length!==1)throw Error('Missing component metadata');
 const positions=[],indices=[];for(const p of n.getMesh().listPrimitives()){const offset=positions.length/3;positions.push(...p.getAttribute('POSITION').getArray());for(const v of p.getIndices().getArray())indices.push(v+offset);}
 if(meshEdges(positions,indices).some(e=>e.length!==2||e[0].ka===e[1].ka))throw Error('Export reopened seam '+n.getName());
}
const manifest={stage:'grip-adjacent-diagnostic-not-playable',sourceSha256:createHash('sha256').update(bytes).digest('hex'),outputSha256:createHash('sha256').update(glb).digest('hex'),regions:results,originalTriangles:19238,removedFromBody:1066,addedTriangles:results.reduce((s,r)=>s+r.capTriangles,0),warning:'Compact skinned surfaces with separately shaded caps. Fused grips remain; no claim of reconstructed fingers, final weapon fit or collision clearance.'};
await writeFile(join(out,'dark-elf-equipment-body.glb'),glb);await writeFile(join(out,'manifest.json'),JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest));
