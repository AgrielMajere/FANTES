import {Vector2,Vector3,ShapeUtils} from 'three';
// Topological closure only; no attempt to invent missing anatomical surfaces.
export function meshEdges(positions,indices){
 const key=i=>Array.from(positions.slice(i*3,i*3+3)).join(',');
 const edges=new Map();
 for(let i=0;i<indices.length;i+=3){
  const f=Array.from(indices.slice(i,i+3));if(f.some(v=>!Number.isInteger(v)||v<0||3*v+2>=positions.length))throw Error('Invalid triangle');
  for(let j=0;j<3;j++){
   const a=f[j],b=f[(j+1)%3],ka=key(a),kb=key(b);
   if(ka===kb)throw Error('Degenerate edge');
   const k=ka<kb?ka+'|'+kb:kb+'|'+ka;
   if(!edges.has(k))edges.set(k,[]);
   edges.get(k).push({a,b,ka,kb});
  }
 }
 return [...edges.values()];
}
export function closeSeams(positions,indices){
 const edges=meshEdges(positions,indices),border=edges.filter(e=>e.length===1).map(e=>e[0]);
 if(edges.some(e=>e.length>2||e.length===2&&e[0].ka===e[1].ka))throw Error('Non-manifold or inconsistent winding');
 const next=new Map(),incoming=new Set();
 for(const e of border){if(next.has(e.ka)||incoming.has(e.kb))throw Error('Branched seam');next.set(e.ka,e);incoming.add(e.kb);}
 const caps=[],loops=[];
 const p=i=>new Vector3().fromArray(positions,i*3);
 while(next.size){
  const start=next.keys().next().value,loop=[];let k=start;
  do{const e=next.get(k);if(!e)throw Error('Open chain');loop.push(e.a);next.delete(k);k=e.kb;}while(k!==start);
  if(loop.length<3)throw Error('Short seam');
  // Reverse existing boundary to close with opposite winding.
  loop.reverse();
  const xyz=loop.map(p),center=xyz.reduce((s,v)=>s.add(v),new Vector3()).multiplyScalar(1/xyz.length);
  const normal=new Vector3();for(let i=0;i<xyz.length;i++)normal.add(xyz[i].clone().sub(center).cross(xyz[(i+1)%xyz.length].clone().sub(center)));
  if(normal.lengthSq()<1e-16)throw Error('Zero seam area');normal.normalize();
  const u=xyz[0].clone().sub(center);u.addScaledVector(normal,-u.dot(normal)).normalize();
  if(u.lengthSq()<.5)throw Error('Degenerate seam frame');
  const v=normal.clone().cross(u);
  const contour=xyz.map(q=>{const d=q.clone().sub(center);return new Vector2(d.dot(u),d.dot(v));});
  const tris=ShapeUtils.triangulateShape(contour,[]);
  if(tris.length!==loop.length-2)throw Error('Incomplete triangulation');
  let area=0;
  for(let [a,b,c] of tris){
   let cross=xyz[b].clone().sub(xyz[a]).cross(xyz[c].clone().sub(xyz[a]));
   if(cross.lengthSq()<1e-18)throw Error('Degenerate cap triangle');
   if(cross.dot(normal)<0)[b,c]=[c,b];
   area+=cross.length()/2;caps.push(loop[a],loop[b],loop[c]);
  }
  loops.push({edges:loop.length,triangles:tris.length,area,maxPlaneDeviation:Math.max(...xyz.map(q=>Math.abs(q.clone().sub(center).dot(normal))))});
 }
 const out=new Uint32Array(indices.length+caps.length);out.set(indices);out.set(caps,indices.length);
 const check=meshEdges(positions,out),bad=check.filter(e=>e.length!==2||e[0].ka===e[1].ka).length;
 if(bad)throw Error('Closure left '+bad+' invalid edges');
 return {indices:out,caps,loops,report:{originalTriangles:indices.length/3,capTriangles:caps.length/3,boundaryEdges:0,nonManifoldEdges:0,loops}};
}
