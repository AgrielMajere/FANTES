import {Vector3,Quaternion,Matrix4} from 'three';
import {ConvexHull} from 'three/addons/math/ConvexHull.js';

// A rigid unrigged model's lowest point is always on its convex hull.
// Compute the support surface once, then evaluate only extreme vertices
// per frame. Coordinates are local to the motion pivot, not the world.
export function createGroundSupport(points){
 if(!points.length||points.some(p=>!p.toArray().every(Number.isFinite)))throw Error('Invalid ground support');
 let support=points;
 if(points.length>=4){
  try{
   const hull=new ConvexHull().setFromPoints(points),unique=new Set();
   for(const face of hull.faces){let edge=face.edge;do{unique.add(edge.head().point);edge=edge.next;}while(edge!==face.edge);}
   if(unique.size>=4)support=[...unique];
  }catch{/* Degenerate source: retain all actual vertices. */}
 }
 const rest=Math.min(...support.map(p=>p.y)),v=new Vector3();
 function minimum(q){let y=Infinity;for(const p of support)y=Math.min(y,v.copy(p).applyQuaternion(q).y);return y;}
 return {vertices:points.length,supportVertices:support.length,rest,minimum,offset(q){return rest-minimum(q);}};
}
export function modelGroundSupport(model,pivot){
 pivot.updateWorldMatrix(true,true);
 const inv=pivot.matrixWorld.clone().invert(),points=[],matrix=new Matrix4();
 model.traverse(m=>{
  if(!m.isMesh)return;
  if(m.isSkinnedMesh)throw Error('Rigid ground support requires static model');
  const p=m.geometry?.attributes.position;if(!p)return;
  matrix.multiplyMatrices(inv,m.matrixWorld);
  for(let i=0;i<p.count;i++)points.push(new Vector3().fromBufferAttribute(p,i).applyMatrix4(matrix));
 });
 return createGroundSupport(points);
}
