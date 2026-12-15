import {PILOT_HERO} from '../src/review-heroes.mjs';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {NodeIO} from '@gltf-transform/core';
import {KHRMeshQuantization} from '@gltf-transform/extensions';
import {analyzeBladeTopology} from './hero-blade-topology.mjs';
const dir=process.argv[2]||'hero-rig-pilot',out=process.argv[3]||'hero-blade-split';
await mkdir(out,{recursive:true});
const io=new NodeIO().registerExtensions([KHRMeshQuantization]),doc=await io.readBinary(new Uint8Array(await readFile(join(dir,'dark-elf-warrior-pilot.glb'))));
const root=doc.getRoot(),scene=root.getDefaultScene()||root.listScenes()[0],node=root.listNodes().find(n=>n.getSkin()&&n.getMesh());
if(!node||!scene.listChildren().includes(node)||node.getMesh().listPrimitives().length!==1)throw Error('Unexpected pilot mesh layout');
const primitive=node.getMesh().listPrimitives()[0],original=primitive.getIndices().getArray(),positions=primitive.getAttribute('POSITION').getArray(),{parts,report}=analyzeBladeTopology(positions,original);
const expected=[18445,408,385],seams=[31,16,15];
if(report.vertices!==15411||report.weldedVertices!==9619||report.triangles!==19238||report.components!==1||report.nonManifoldEdges!==0||report.regions.some((r,i)=>r.triangles!==expected[i]||r.seamEdges!==seams[i]||r.components!==1))throw Error('Unexpected source topology '+JSON.stringify(report));
// Preserve all attributes and original triangle indices. Only index lists differ.
// Shared skin keeps each detached candidate in the exact original pose/motion.
const skin=node.getSkin(),buffer=root.listBuffers()[0],makeIndices=(i)=>doc.createAccessor('split-'+i).setType('SCALAR').setArray(new Uint32Array(parts[i])).setBuffer(buffer);
for(let i=1;i<3;i++){
 const p=doc.createPrimitive().setMaterial(primitive.getMaterial()).setMode(primitive.getMode()).setIndices(makeIndices(i));
 for(const semantic of primitive.listSemantics())p.setAttribute(semantic,primitive.getAttribute(semantic));
 const mesh=doc.createMesh(report.regions[i].name).addPrimitive(p),n=doc.createNode(report.regions[i].name).setMesh(mesh).setSkin(skin).setTranslation(node.getTranslation()).setRotation(node.getRotation()).setScale(node.getScale());scene.addChild(n);
}
node.setName('BodyWithGripsAndOpenSeams');primitive.setIndices(makeIndices(0));
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),meshes=check.getRoot().listNodes().filter(n=>n.getMesh()&&n.getSkin());
if(meshes.length!==3||check.getRoot().listSkins().length!==1||check.getRoot().listAnimations().length!==PILOT_HERO.clips.length)throw Error('Split export integrity');
const count=meshes.reduce((s,n)=>s+n.getMesh().listPrimitives()[0].getIndices().getCount()/3,0);
if(count!==report.triangles)throw Error('Lost triangles');
const reportOut={...report,stage:'diagnostic-not-playable',originalFacesPreserved:true,warning:'Outer blades only. Grips remain fused; open seams need reconstruction. Do not use as an unarmed model.'};
await writeFile(join(out,'dark-elf-blade-split.glb'),glb);await writeFile(join(out,'manifest.json'),JSON.stringify(reportOut,null,2));console.log(JSON.stringify(reportOut));
