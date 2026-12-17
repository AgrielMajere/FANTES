// Indexed and spatially welded surface connectivity. Diagnostic only:
 // disconnected islands are not automatically classified as body or equipment.
import {boundsOf} from './hero-rig-geometry.mjs';
export function surfaceComponents(points,indices,{weld=0}={}){
 const n=points.length;
 if(!n||indices.length%3||!Number.isFinite(weld)||weld<0||points.some(p=>p.length!==3||!p.every(Number.isFinite))||indices.some(i=>!Number.isInteger(i)||i<0||i>=n))throw Error('Invalid surface topology');
 const parent=Int32Array.from({length:n},(_,i)=>i),rank=new Uint8Array(n);
 const find=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
 const union=(i,j)=>{i=find(i);j=find(j);if(i===j)return;if(rank[i]<rank[j])[i,j]=[j,i];parent[j]=i;if(rank[i]===rank[j])rank[i]++;};
 for(let k=0;k<indices.length;k+=3){union(indices[k],indices[k+1]);union(indices[k],indices[k+2]);}
 let seamPairs=0;
 if(weld>0){
  const cells=new Map();
  for(let i=0;i<n;i++){
   const p=points[i],c=p.map(v=>Math.floor(v/weld));
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++){
    for(const j of cells.get([c[0]+dx,c[1]+dy,c[2]+dz].join(','))||[]){
     const q=points[j];if(Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<=weld){union(i,j);seamPairs++;}
    }
   }
   const key=c.join(',');if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i);
  }
 }
 const groups=new Map();
 for(let i=0;i<n;i++){const r=find(i);if(!groups.has(r))groups.set(r,{vertices:[],triangles:0,area:0});groups.get(r).vertices.push(i);}
 for(let k=0;k<indices.length;k+=3){
  const a=points[indices[k]],b=points[indices[k+1]],c=points[indices[k+2]],u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),g=groups.get(find(indices[k]));
  g.triangles++;g.area+=.5*Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
 }
 const components=[...groups.values()].sort((a,b)=>b.area-a.area||b.vertices.length-a.vertices.length||a.vertices[0]-b.vertices[0]).map((g,id)=>({id,vertices:g.vertices,triangles:g.triangles,area:g.area,bounds:boundsOf(g.vertices.map(i=>points[i]))}));
 return {seamPairs,components};
}
export function summarizeComponents(report){
 return {seamPairs:report.seamPairs,count:report.components.length,vertices:report.components.reduce((n,c)=>n+c.vertices.length,0),triangles:report.components.reduce((n,c)=>n+c.triangles,0),largest:report.components.slice(0,12).map(({id,vertices,triangles,area,bounds})=>({id,vertices:vertices.length,triangles,area,bounds}))};
}
// Compact orthographic occupancy, for landmark review in CI without guessing
// hidden anatomy. X=front horizontal, Z=side horizontal, Y vertical.
export function surfaceOccupancy(points,bounds,axis,columns=36,rows=48){
 if(![0,2].includes(axis)||columns<2||rows<2)throw Error('Invalid projection');
 const grid=Array.from({length:rows},()=>new Uint16Array(columns)),span=bounds.size[1];
 for(const p of points){const x=Math.round((p[axis]-bounds.center[axis])/span*(rows-1)+(columns-1)/2),y=Math.round((bounds.max[1]-p[1])/span*(rows-1));if(x>=0&&x<columns&&y>=0&&y<rows)grid[y][x]++;}
 return grid.map(row=>Array.from(row,v=>v===0?' ':v<3?'.':v<9?'+':'#').join('')).join('\n');
}
