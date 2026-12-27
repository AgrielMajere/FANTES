// Source-calibrated lower cape correction. No base geometry or skin weights
// are changed. The animated shape bends a connected cloth surface only.
export function vikingLowerCape(positions,indices){
 const n=positions.length/3,parent=Array.from({length:n},(_,i)=>i),get=i=>parent[i]===i?i:parent[i]=get(parent[i]),union=(a,b)=>{parent[get(a)]=get(b);},low=i=>positions[3*i+1]<-.20,seen=new Map();
 for(let i=0;i<n;i++)if(low(i)){
  const key=[0,1,2].map(k=>Math.round(positions[i*3+k]/1e-5)).join(',');
  if(seen.has(key))union(i,seen.get(key));else seen.set(key,i);
 }
 for(let i=0;i<indices.length;i+=3)for(const [a,b] of [[indices[i],indices[i+1]],[indices[i],indices[i+2]],[indices[i+1],indices[i+2]]])if(low(a)&&low(b))union(a,b);
 const components=new Map();
 for(let i=0;i<n;i++)if(low(i)){
  const r=get(i);if(!components.has(r))components.set(r,[]);components.get(r).push(i);
 }
 const parts=[...components.values()].sort((a,b)=>a.length-b.length);
 if(parts.length!==2||parts[0].length!==970||parts[1].length!==3293)throw Error('Unexpected Viking lower topology');
 return parts[0];
}
export function vikingCapeBend(y,z){
 const s=Math.max(0,-.2-y),k=4,theta=Math.min(.85,k*s),t=theta/k,tail=s-t,d=z+.27;
 const Y=-.2-Math.sin(theta)/k-tail*Math.cos(theta)-d*Math.sin(theta);
 const Z=-.27-(1-Math.cos(theta))/k-tail*Math.sin(theta)+d*Math.cos(theta);
 return {dy:Y-y,dz:Z-z,theta};
}
export function vikingCapeWeight(name,t){
 const amplitude=name==='VikingWalk'?.65:name==='VikingRun'?.85:0;
 return amplitude*Math.pow(Math.sin(2*Math.PI*t),2);
}
export function addVikingCapeCorrection(doc,node){
 const root=doc.getRoot(),buffer=root.listBuffers()[0],mesh=node.getMesh();
 const regionSizes=[];
 for(const prim of mesh.listPrimitives()){
  if(prim.listTargets().length)throw Error('Unexpected existing Viking morph targets');
  const p=prim.getAttribute('POSITION').getArray(),normal=prim.getAttribute('NORMAL')?.getArray(),indices=prim.getIndices().getArray();
  const ids=vikingLowerCape(p,indices),delta=new Float32Array(p.length),normDelta=normal?new Float32Array(normal.length):null;
  for(const i of ids){
   const {dy,dz,theta}=vikingCapeBend(p[i*3+1],p[i*3+2]);
   delta[i*3+1]=dy;delta[i*3+2]=dz;
   if(normDelta){const ny=normal[i*3+1],nz=normal[i*3+2],c=Math.cos(theta),s=Math.sin(theta);normDelta[i*3+1]=ny*c-nz*s-ny;normDelta[i*3+2]=ny*s+nz*c-nz;}
  }
  const target=doc.createPrimitiveTarget().setAttribute('POSITION',doc.createAccessor('cape-corrective').setType('VEC3').setArray(delta).setBuffer(buffer));
  if(normDelta)target.setAttribute('NORMAL',doc.createAccessor('cape-corrective-normal').setType('VEC3').setArray(normDelta).setBuffer(buffer));
  prim.addTarget(target);regionSizes.push(ids.length);
 }
 mesh.setWeights([0]);node.setWeights([0]);
 for(const name of ['VikingWalk','VikingRun']){
  const clip=root.listAnimations().find(a=>a.getName()===name),duration=Math.max(...clip.listSamplers().map(s=>s.getInput().getArray().at(-1)));
  const times=Array.from({length:61},(_,i)=>i/60),input=doc.createAccessor(name+'-cape-time').setType('SCALAR').setArray(Float32Array.from(times,t=>t*duration)).setBuffer(buffer);
  const output=doc.createAccessor(name+'-cape-weight').setType('SCALAR').setArray(Float32Array.from(times,t=>vikingCapeWeight(name,t))).setBuffer(buffer);
  const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
  clip.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath('weights').setSampler(sampler));
 }
 return {regionSizes,walkAmplitude:.65,runAmplitude:.85,keys:61};
}
