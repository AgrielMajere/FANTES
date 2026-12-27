import sharp from 'sharp';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {NodeIO} from '@gltf-transform/core';
import {fitVikingWeapon} from './viking-weapon-fit.mjs';
import {splitVikingWeapon} from './viking-weapon-split.mjs';
import {closeSeams,meshEdges} from './hero-seam-closure.mjs';
import {auditHeroDeformation} from './audit-hero-deformation.mjs';
const dir=process.argv[2]||'viking-rig-pilot',out=process.argv[3]||'viking-weapon-staging';
await mkdir(out,{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex'),io=new NodeIO(),bytes=await readFile(join(dir,'viking-pilot.glb'));
const baseline=JSON.parse(await readFile(join(dir,'report.json'),'utf8'));
if(!baseline.qualified||baseline.outputSha256!==hash(bytes))throw Error('Unqualified Viking source');
const doc=await io.readBinary(new Uint8Array(bytes)),root=doc.getRoot(),node=root.listNodes().find(n=>n.getSkin()&&n.getMesh()),mesh=node.getMesh(),source=mesh.listPrimitives()[0];
if(mesh.listPrimitives().length!==1||source.getAttribute('POSITION').getCount()!==16605||source.getIndices().getCount()!==19854*3||source.listTargets().length!==1)throw Error('Unexpected source mesh');
const pos=source.getAttribute('POSITION').getArray(),uv=source.getAttribute('TEXCOORD_0').getArray(),idx=source.getIndices().getArray();
const {data,info}=await sharp(source.getMaterial().getBaseColorTexture().getImage()).removeAlpha().raw().toBuffer({resolveWithObject:true});
const parts=splitVikingWeapon(pos,idx,uv,data,info),closures=parts.map(p=>closeSeams(pos,p));
if(parts[0].length/3!==19543||parts[1].length/3!==311||closures.some(r=>r.report.capTriangles!==21||r.report.loops.length!==2))throw Error('Unexpected source cut');
const buffer=root.listBuffers()[0],joint=node.getSkin().listJoints().findIndex(j=>j.getName()==='RightHand');
if(joint<0)throw Error('Missing right hand');
const capMat=doc.createMaterial('Diagnostic seam closure').setBaseColorFactor([.095,.06,.038,1]).setRoughnessFactor(.85);
const weaponMat=source.getMaterial().clone().setName('Viking original weapon'),weaponCap=capMat.clone().setName('Viking weapon seam closure');
function compact(indices,rigid,cap){
 const p=doc.createPrimitive().setMaterial(rigid?(cap?weaponCap:weaponMat):(cap?capMat:source.getMaterial())).setExtras({fantesVikingPart:rigid?'weapon':'body',cap}),map=new Map(),vertices=[],remapped=[];
 for(const i of indices){let j=cap?undefined:map.get(i);if(j===undefined){j=vertices.length;vertices.push(i);if(!cap)map.set(i,j);}remapped.push(j);}
 const copy=a=>{const raw=a.getArray(),n=a.getElementSize(),values=new raw.constructor(vertices.length*n);vertices.forEach((v,i)=>values.set(raw.subarray(v*n,(v+1)*n),i*n));return values;};
 const accessor=(a,values)=>doc.createAccessor().setType(a.getType()).setArray(values).setNormalized(a.getNormalized()).setBuffer(buffer);
 for(const sem of source.listSemantics()){
  const a=source.getAttribute(sem),values=copy(a);
  if(rigid&&sem==='JOINTS_0'){values.fill(0);for(let i=0;i<vertices.length;i++)values[4*i]=joint;}
  if(rigid&&sem==='WEIGHTS_0'){values.fill(0);for(let i=0;i<vertices.length;i++)values[4*i]=1;}
  if(cap&&sem==='NORMAL')for(let i=0;i<vertices.length;i+=3){
   const [a,b,c]=vertices.slice(i,i+3).map(v=>Array.from(pos.slice(v*3,v*3+3))),u=b.map((v,k)=>v-a[k]),w=c.map((v,k)=>v-a[k]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n);if(l<1e-9)throw Error('Degenerate cap');for(let j=0;j<3;j++)values.set(n.map(v=>v/l),(i+j)*3);
  }
  p.setAttribute(sem,accessor(a,values));
 }
 for(const original of source.listTargets()){
  const target=doc.createPrimitiveTarget();
  for(const sem of original.listSemantics()){
   const a=original.getAttribute(sem),values=copy(a);if(rigid||cap&&sem==='NORMAL')values.fill(0);
   target.setAttribute(sem,accessor(a,values));
  }
  p.addTarget(target);
 }
 p.setIndices(doc.createAccessor().setType('SCALAR').setArray(Uint16Array.from(remapped)).setBuffer(buffer));
 return p;
}
for(let i=0;i<2;i++){mesh.addPrimitive(compact(parts[i],i===1,false));mesh.addPrimitive(compact(closures[i].caps,i===1,true));}
mesh.removePrimitive(source);source.dispose();
const gripFit=process.argv.includes('--fit')?fitVikingWeapon(mesh.listPrimitives()):null;
const glb=await io.writeBinary(doc),check=await io.readBinary(glb),prims=check.getRoot().listNodes().find(n=>n.getSkin()&&n.getMesh()).getMesh().listPrimitives();
if(prims.length!==4||check.getRoot().listAnimations().length!==7)throw Error('Export integrity');
for(const part of ['body','weapon']){
 const positions=[],indices=[];for(const p of prims.filter(p=>p.getExtras().fantesVikingPart===part)){const offset=positions.length/3;positions.push(...p.getAttribute('POSITION').getArray());for(const i of p.getIndices().getArray())indices.push(i+offset);
  if(part==='weapon'){const j=p.getAttribute('JOINTS_0').getArray(),w=p.getAttribute('WEIGHTS_0').getArray();for(let i=0;i<w.length;i++){if(w[i]!== (i%4===0?1:0)||i%4===0&&j[i]!==joint)throw Error('Not rigid');}for(const t of p.listTargets())for(const sem of t.listSemantics())if(t.getAttribute(sem).getArray().some(v=>v!==0))throw Error('Weapon morph');}
 }
 if(meshEdges(positions,indices).some(e=>e.length!==2||e[0].ka===e[1].ka))throw Error('Reopened component '+part);
}
const region=prims.map(p=>p.getExtras().fantesVikingPart==='weapon'?Array.from({length:p.getAttribute('POSITION').getCount()},(_,i)=>i):[]);
const deformation=auditHeroDeformation(check,121,{recordRegion:region,recordEdges:true});
const report={stage:gripFit?'grip-fitted-preview-not-playable':'rigid-weapon-staging-not-playable',gripFit,sourceSha256:hash(bytes),outputSha256:hash(glb),originalTriangles:idx.length/3,components:closures.map(r=>r.report),weaponJoint:'RightHand',weaponMorphsZero:true,deformation,warning:'Independent Blender clearance and grip contact audit required before gallery publication. Gameplay qualification remains outstanding.'};
await writeFile(join(out,'viking-weapon-staging.glb'),glb);await writeFile(join(out,'report.json'),JSON.stringify(report,null,2));
console.log('VIKING WEAPON STAGING',JSON.stringify({...report,deformation:{restMaxDrift:deformation.restMaxDrift,clips:deformation.clips.map(({worstEdges,...c})=>c)}}));
if(deformation.restMaxDrift>1e-5||deformation.clips.length!==7||deformation.clips.some(c=>c.maxOverDouble||c.maxUnderHalf))throw Error('Rigid weapon deformation');
