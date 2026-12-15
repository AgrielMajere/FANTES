import {Vector3,Matrix4} from 'three';
// Compact exact source surface for individual hand reconstruction. All
// coordinates are in the source wrist-local frame, not guessed joint points.
// Preserve original triangle membership, vertex identity, and skin weights.
export function exportHeroHandSurfaces(root,findBone){
 root.updateMatrixWorld(true);const result={},p=new Vector3();
 for(const side of ['Left','Right']){
  const wrist=findBone(root,side+'Hand'),elbow=findBone(root,side+'ForeArm');if(!wrist?.isBone||!elbow?.isBone)continue;
  const local=new Matrix4().copy(wrist.matrixWorld).invert(),bones=new Set();wrist.traverse(b=>{if(b.isBone)bones.add(b);});
  const arm=elbow.getWorldPosition(new Vector3()).applyMatrix4(local).toArray(),parts=[];
  root.traverse(m=>{
   if(!m.isSkinnedMesh)return;const g=m.geometry,pos=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,uv=g.attributes.uv;if(!pos||!si||!sw)return;
   const mask=m.skeleton.bones.map(b=>bones.has(b)),weights=new Float32Array(pos.count);
   for(let i=0;i<pos.count;i++){const j=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],w=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)];weights[i]=j.reduce((s,id,k)=>s+(mask[id]?w[k]:0),0);}
   const map=new Map(),vertices=[],indices=[],sourceVertices=[],texcoords=[],handWeights=[],skinIndices=[],skinWeights=[];
   const append=i=>{if(map.has(i))return map.get(i);const id=vertices.length/3;map.set(i,id);m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld).applyMatrix4(local);vertices.push(...p.toArray());sourceVertices.push(i);handWeights.push(weights[i]);skinIndices.push(si.getX(i),si.getY(i),si.getZ(i),si.getW(i));skinWeights.push(sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i));if(uv)texcoords.push(uv.getX(i),uv.getY(i));return id;};
   const ix=g.index,count=ix?.count||pos.count;for(let i=0;i+2<count;i+=3){const f=[0,1,2].map(k=>ix?ix.getX(i+k):i+k);if(f.some(v=>weights[v]>=.80)&&f.every(v=>weights[v]>=.05))indices.push(...f.map(append));}
   if(indices.length)parts.push({mesh:m.name,vertices,indices,sourceVertices,texcoords,handWeights,skinIndices,skinWeights,joints:m.skeleton.bones.map(b=>b.name)});
  });
  result[side]={wrist:wrist.name,forearm:arm,worldMatrix:wrist.matrixWorld.toArray(),digits:[...bones].filter(b=>b!==wrist).map(b=>({name:b.name,point:b.getWorldPosition(new Vector3()).applyMatrix4(local).toArray()})),parts};
 }
 return result;
}
