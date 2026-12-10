// Strip only the known presentation platform from this pinned GLB.
import * as THREE from 'three';
export function fitBuildingExterior(obj,asset,plot){
  const removed=[];
  for(const rule of asset.removeNodes||[]){
    const nodes=[];obj.traverse(n=>{if(n.name===rule)nodes.push(n);});
    if(nodes.length!==1||!nodes[0].parent)throw Error('Expected exactly one exterior node: '+rule);
    let meshes=0;nodes[0].traverse(n=>{if(n.isMesh)meshes++;});
    if(!meshes)throw Error('Exterior platform has no geometry: '+rule);
    nodes[0].removeFromParent();removed.push(rule);
  }
  const holder=new THREE.Group();holder.add(obj);holder.updateMatrixWorld(true);
  const bb=new THREE.Box3().setFromObject(holder,true),size=bb.getSize(new THREE.Vector3()),center=bb.getCenter(new THREE.Vector3());
  if(bb.isEmpty()||![size.x,size.y,size.z].every(v=>Number.isFinite(v)&&v>.01))throw Error('Invalid exterior bounds');
  const scale=Math.min((plot.w-.6)/size.x,(plot.d-.6)/size.z,(plot.h+plot.roofH)/size.y);
  if(!Number.isFinite(scale)||scale<=0)throw Error('Invalid building scale');
  holder.scale.setScalar(scale);holder.position.set(-center.x*scale,-bb.min.y*scale,-center.z*scale);
  holder.updateMatrixWorld(true);
  const fitted=new THREE.Box3().setFromObject(holder,true),dims=fitted.getSize(new THREE.Vector3());
  let meshes=0;holder.traverse(o=>{if(o.isMesh){meshes++;o.castShadow=true;o.receiveShadow=true;}});
  if(!meshes||Math.abs(fitted.min.y)>.001)throw Error('Exterior not grounded');
  if(removed.some(name=>holder.getObjectByName(name)))throw Error('Presentation platform survived');
  return {holder,removed,meshes,size:[dims.x,dims.y,dims.z],baseY:fitted.min.y};
}
