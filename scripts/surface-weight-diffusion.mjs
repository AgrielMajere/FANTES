function surfaceGraph(positions,indices,seam=.00015,minEdge=.002){
 const n=positions.length/3;
 const links=Array.from({length:n},()=>new Map());
 const dist=(i,j)=>Math.hypot(positions[3*i]-positions[3*j],positions[3*i+1]-positions[3*j+1],positions[3*i+2]-positions[3*j+2]);
 const link=(i,j)=>{if(i===j)return;if(i<0||j<0||i>=n||j>=n)throw Error('Invalid surface index');const w=1/Math.max(minEdge,dist(i,j));links[i].set(j,w);links[j].set(i,w);};
 for(let k=0;k<indices.length;k+=3){const i=indices[k],j=indices[k+1],h=indices[k+2];link(i,j);link(j,h);link(h,i);}
 const cells=new Map(),cellKey=(x,y,z)=>x+','+y+','+z;let seamPairs=0;
 for(let i=0;i<n;i++){
  const x=Math.floor(positions[i*3]/seam),y=Math.floor(positions[i*3+1]/seam),z=Math.floor(positions[i*3+2]/seam);
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)for(const j of cells.get(cellKey(x+dx,y+dy,z+dz))||[])if(dist(i,j)<=seam){link(i,j);seamPairs++;}
  const key=cellKey(x,y,z);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i);
 }
 const neighbors=links.map(m=>{const total=[...m.values()].reduce((s,v)=>s+v,0);return [...m].map(([j,w])=>[j,w/total]);});
 return {links,neighbors,seamPairs,dist};
}
// Scalar harmonic field on the same indexed surface, with measured hard anchors.
export function diffuseSurfaceScalar(positions,indices,initial,fixed,iterations=400){
 const n=positions.length/3;
 if(initial.length!==n||fixed.length!==n)throw Error('Invalid scalar field');
 const {neighbors}=surfaceGraph(positions,indices);let field=Float64Array.from(initial),next=new Float64Array(n);
 for(let step=0;step<iterations;step++){
  for(let i=0;i<n;i++){
   if(fixed[i]||!neighbors[i].length){next[i]=field[i];continue;}
   let v=.5*field[i];for(const [j,w] of neighbors[i])v+=.5*w*field[j];next[i]=v;
  }
  [field,next]=[next,field];
 }
 return field;
}
// Surface-connected skin weight diffusion, including near-coincident UV seams.
// No vertex positions, bone transforms or animation amplitudes are changed.
export function smoothSurfaceWeights(positions,indices,joints,weights,jointCount,{iterations=240,seam=.00015,minEdge=.002,anchors=null,patches=[],rankFactor=null}={}){
 const n=positions.length/3;
 if(!Number.isInteger(n)||!n||joints.length!==n*4||weights.length!==n*4||jointCount<5)throw Error('Invalid surface weights');
 const {links,neighbors,seamPairs,dist}=surfaceGraph(positions,indices,seam,minEdge);
 let field=new Float64Array(n*jointCount),next=new Float64Array(field.length);
 for(let i=0;i<n;i++)for(let k=0;k<4;k++){const j=joints[i*4+k],w=weights[i*4+k];if(j>=jointCount||!Number.isFinite(w)||w<0)throw Error('Invalid initial influence');field[i*jointCount+j]+=w;}
 const original=field.slice();
 const pins=anchors?Array.from({length:n},(_,i)=>anchors(i)):null;
 if(pins?.some(p=>p&&(!Number.isFinite(p.amount)||p.amount<0||p.amount>1||!Number.isInteger(p.joint)||p.joint<0||p.joint>=jointCount)))throw Error('Invalid rigid anchor');
 for(let step=0;step<iterations;step++){
  for(let i=0;i<n;i++){
   const off=i*jointCount,ns=neighbors[i];
   if(!ns.length){next.set(field.subarray(off,off+jointCount),off);continue;}
   for(let k=0;k<jointCount;k++)next[off+k]=.5*field[off+k];
   for(const [j,w] of ns){const from=j*jointCount,f=.5*w;for(let k=0;k<jointCount;k++)next[off+k]+=f*field[from+k];}
   const pin=pins?.[i];if(pin?.amount){for(let k=0;k<jointCount;k++)next[off+k]*=1-pin.amount;next[off+pin.joint]+=pin.amount;}
   let sum=0;for(let k=0;k<jointCount;k++)sum+=next[off+k];
   if(!(sum>0))throw Error('Empty diffused weight field');
   for(let k=0;k<jointCount;k++)next[off+k]/=sum;
  }
  [field,next]=[next,field];
 }
 // Local geodesic corrections: only nearby connected vertices share the
 // mean field of a measured failing edge. Never bridge unrelated islands.
 const reference=field.slice();
 for(const {vertices:seeds,radius} of patches){
  if(!(radius>0)||!seeds.length||seeds.some(i=>!Number.isInteger(i)||i<0||i>=n))throw Error('Invalid local patch');
  const target=new Float64Array(jointCount),d=new Float64Array(n).fill(Infinity),queue=new Set(seeds);
  for(const i of seeds){d[i]=0;for(let k=0;k<jointCount;k++)target[k]+=reference[i*jointCount+k]/seeds.length;}
  while(queue.size){let i=-1,best=Infinity;for(const j of queue)if(d[j]<best){i=j;best=d[j];}queue.delete(i);if(best>radius)break;
   for(const j of links[i].keys()){const nd=best+Math.max(1e-6,dist(i,j));if(nd<d[j]&&nd<=radius){d[j]=nd;queue.add(j);}}
  }
  for(let i=0;i<n;i++)if(d[i]<radius){const t=1-d[i]/radius,u=t*t*(3-2*t);for(let k=0;k<jointCount;k++)field[i*jointCount+k]=(1-u)*field[i*jointCount+k]+u*target[k];}
 }
 const outJ=new Uint16Array(n*4),outW=new Float32Array(n*4),changes=new Float64Array(n);let maxWeightError=0,dominantChanged=0;
 for(let i=0;i<n;i++){
  const off=i*jointCount,order=Array.from({length:jointCount},(_,k)=>k).sort((a,b)=>field[off+b]-field[off+a]||a-b),threshold=field[off+order[4]]*(rankFactor?rankFactor(i):1);
  let top=order.slice(0,4).map(j=>Math.max(0,field[off+j]-threshold)),sum=top.reduce((s,w)=>s+w,0);
  if(sum<1e-12){top=order.slice(0,4).map(j=>field[off+j]);sum=top.reduce((s,w)=>s+w,0);}
  if(!(sum>0))throw Error('Empty sparse weights');
  const delta=original.slice(off,off+jointCount);
  let oldDominant=0;for(let k=1;k<jointCount;k++)if(delta[k]>delta[oldDominant])oldDominant=k;
  if(oldDominant!==order[0])dominantChanged++;
  for(let k=0;k<4;k++){outJ[i*4+k]=order[k];outW[i*4+k]=top[k]/sum;delta[order[k]]-=outW[i*4+k];}
  changes[i]=delta.reduce((s,w)=>s+Math.abs(w),0);
  maxWeightError=Math.max(maxWeightError,Math.abs(outW.slice(i*4,i*4+4).reduce((s,w)=>s+w,0)-1));
 }
 return {joints:outJ,weights:outW,report:{iterations,seamPairs,vertices:n,anchorVertices:pins?.filter(p=>p?.amount>0).length||0,fullyPinned:pins?.filter(p=>p?.amount>=.999999).length||0,patches:patches.length,maxWeightError,dominantChanged,meanWeightL1:changes.reduce((s,w)=>s+w,0)/n,maxWeightL1:changes.reduce((s,w)=>Math.max(s,w),0)}};
}
