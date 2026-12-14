import * as THREE from 'three';
import {clone as cloneSkeleton} from 'three/examples/jsm/utils/SkeletonUtils.js';

const v=()=>new THREE.Vector3();
const at=b=>b.getWorldPosition(v());
const key=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const sourceNames={Left:['upperarml07','lowerarml08'],Right:['upperarmr00','lowerarmr019']};
const sides=['Left','Right'];
const sourceNodes=['Object_17','Object_21'];
function frame(arm,elbow,forward){
 const p=at(arm),y=at(elbow).sub(p).normalize(),z=forward.clone().addScaledVector(y,-forward.dot(y));
 if(z.lengthSq()<1e-6)throw Error('Degenerate shoulder frame');
 z.normalize();const x=v().crossVectors(y,z).normalize();
 return {p,y,z,x,rotation:new THREE.Matrix4().makeBasis(x,y,z)};
}
function facing(arms,head,hips){
 const across=at(arms.Left[0]).sub(at(arms.Right[0])).normalize();
 const up=at(head).sub(at(hips)).normalize();
 return v().crossVectors(across,up).normalize();
}
function bake(mesh){
 const g=mesh.geometry.clone(),p=g.attributes.position,q=v();
 if(p.count!==560)throw Error('Unexpected shoulder mesh geometry');
 mesh.skeleton?.update();
 for(let i=0;i<p.count;i++){mesh.getVertexPosition(i,q);q.applyMatrix4(mesh.matrixWorld);p.setXYZ(i,q.x,q.y,q.z);}
 for(const a of ['skinIndex','skinWeight','tangent'])g.deleteAttribute(a);
 g.morphAttributes={};p.needsUpdate=true;g.computeBoundingBox();
 return g;
}
// Rigid armor follows upper-arm bones, without altering the original avatar or archive.
export function fitGoblinPauldrons(archive,target,findBone,height){
 const src=cloneSkeleton(archive),named=new Map();src.traverse(o=>{if(o.isBone)named.set(key(o.name),o);});
 const source=Object.fromEntries(sides.map(s=>[s,sourceNames[s].map(n=>named.get(n))]));
 const dest=Object.fromEntries(sides.map(s=>[s,[findBone(target,s+'Arm'),findBone(target,s+'ForeArm')]]));
 const sh=[...named.entries()].find(([k])=>k==='head05')?.[1];
 const sn=[...named.entries()].find(([k])=>k==='neck04')?.[1];
 const dh=findBone(target,'Head'),dn=findBone(target,'Hips');
 if(sides.some(s=>[...source[s],...dest[s]].some(b=>!b?.isBone))||!sh||!sn||!dh||!dn)throw Error('Missing shoulder skeleton: '+JSON.stringify({source:sides.map(s=>source[s].map(b=>b?.name)),target:sides.map(s=>dest[s].map(b=>b?.name)),head:sh?.name,neck:sn?.name,targetHead:dh?.name,targetHips:dn?.name}));
 src.updateMatrixWorld(true);target.updateMatrixWorld(true);
 // The source is an A/T-pose; use its actual shoulder line and neck-to-head axis, not mesh-local axes.
 const sf=facing(source,sh,sn),df=facing(dest,dh,dn);
 if(sf.lengthSq()<.5||df.lengthSq()<.5)throw Error('Degenerate shoulder axes');
 const sourceSpan=at(source.Left[0]).distanceTo(at(source.Right[0]));
 const targetSpan=at(dest.Left[0]).distanceTo(at(dest.Right[0]));
 if(sourceSpan<1e-5||targetSpan<1e-5)throw Error('Degenerate shoulder span');
 const pieces=[],holders=[];
 try{
  for(const id of sourceNodes){
   const mesh=src.getObjectByName(id);if(!mesh?.isSkinnedMesh)throw Error('Missing original shoulder armor '+id);
   const g=bake(mesh);pieces.push({id,mesh,g,center:g.boundingBox.getCenter(v()),size:g.boundingBox.getSize(v())});
  }
  const cost=(a,b)=>a.center.distanceTo(at(source.Left[0]))+b.center.distanceTo(at(source.Right[0]));
  if(cost(pieces[1],pieces[0])<cost(pieces[0],pieces[1]))pieces.reverse();
  for(let i=0;i<2;i++){
   const side=sides[i],part=pieces[i],a=frame(...source[side],sf),b=frame(...dest[side],df);
   const spanScale=targetSpan/sourceSpan,extent=Math.max(part.size.x,part.size.y,part.size.z);
   if(!Number.isFinite(extent)||extent<1e-6)throw Error('Invalid original shoulder dimensions '+side);
   // Some imported armor meshes carry independent authoring units; cap their fitted extent
   // to the physical shoulder width, never their uncorrected authoring-space offset.
   const scale=Math.min(spanScale,height*.21/extent,targetSpan*.66/extent);
   if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid original shoulder scale '+side);
   const offset=part.center.clone().sub(a.p);
   const localOffset=offset.clone().applyMatrix4(a.rotation.clone().invert()).multiplyScalar(scale);
   const reasonable=offset.length()<=sourceSpan*.65&&localOffset.length()<=targetSpan*.24;
   const desired=reasonable?b.p.clone().add(localOffset.applyMatrix4(b.rotation)):
     b.p.clone().addScaledVector(b.y,height*.025).addScaledVector(b.z,0);
   const worldTransform=new THREE.Matrix4().makeTranslation(desired.x,desired.y,desired.z)
     .multiply(b.rotation).multiply(new THREE.Matrix4().makeScale(scale,scale,scale))
     .multiply(a.rotation.clone().invert()).multiply(new THREE.Matrix4().makeTranslation(-part.center.x,-part.center.y,-part.center.z));
   const bone=dest[side][0],toLocal=bone.matrixWorld.clone().invert();
   part.g.applyMatrix4(toLocal.multiply(worldTransform));part.g.computeVertexNormals();part.g.computeBoundingBox();part.g.computeBoundingSphere();
   const material=Array.isArray(part.mesh.material)?part.mesh.material.map(m=>m.clone()):part.mesh.material.clone();
   const armor=new THREE.Mesh(part.g,material);armor.name='review-goblin-pauldron-'+side.toLowerCase();armor.userData.ownedGeometry=true;armor.userData.reviewComponent=part.id;armor.userData.fitMode=reasonable?'source-offset':'shoulder-center';armor.castShadow=true;armor.receiveShadow=true;armor.frustumCulled=false;
   bone.add(armor);holders.push(armor);
  }
  target.updateMatrixWorld(true);return holders;
 }catch(e){for(const p of pieces)p.g.dispose();for(const h of holders){h.removeFromParent();for(const m of Array.isArray(h.material)?h.material:[h.material])m.dispose();}throw e;}
}
export function disposeGoblinPauldrons(inst){
 for(const m of inst?.attached?.reviewPauldrons||[]){m.removeFromParent();m.geometry.dispose();for(const t of Array.isArray(m.material)?m.material:[m.material])t.dispose();}
}
