// CPU reference skinning audit of the actual exported GLB. Measures unique
// indexed mesh edges in rest coordinates and interpolated skeletal poses.
import {Matrix4,Quaternion,Vector3} from 'three';
export function auditHeroDeformation(doc,samples=41,{recordFloor=false,only=null,recordEdges=false,recordRegion=null}={}){
 const root=doc.getRoot(),node=root.listNodes().find(n=>n.getSkin()&&n.getMesh());
 if(!node)throw Error('No skinned mesh');
 const skin=node.getSkin(),joints=skin.listJoints(),jointSet=new Set(joints),ib=skin.getInverseBindMatrices().getArray(),meshWorld=new Matrix4().fromArray(node.getWorldMatrix()),inverseMesh=meshWorld.clone().invert();
 const bind=joints.map((_,i)=>new Matrix4().fromArray(ib,i*16));
 const prims=node.getMesh().listPrimitives().map(p=>{
  const pos=p.getAttribute('POSITION').getArray(),ids=p.getAttribute('JOINTS_0').getArray(),weights=p.getAttribute('WEIGHTS_0').getArray(),indices=p.getIndices()?.getArray()||Uint32Array.from({length:pos.length/3},(_,i)=>i),edges=new Map();
  for(let i=0;i<indices.length;i+=3)for(const [a,b] of [[indices[i],indices[i+1]],[indices[i+1],indices[i+2]],[indices[i+2],indices[i]]]){
   const lo=Math.min(a,b),hi=Math.max(a,b),key=lo+':'+hi;if(edges.has(key))continue;
   const d=Math.hypot(pos[lo*3]-pos[hi*3],pos[lo*3+1]-pos[hi*3+1],pos[lo*3+2]-pos[hi*3+2]);if(d>.001)edges.set(key,[lo,hi,d]);
  }
  const targets=p.listTargets().map(t=>t.getAttribute('POSITION')?.getArray());
  return {pos,ids,weights,targets,edges:[...edges.values()]};
 });
 const rest=joints.map(n=>({n,t:n.getTranslation(),r:n.getRotation(),s:n.getScale()}));
 const targetCount=prims[0].targets.length,originalMorph=node.getWeights().slice(),meshMorph=node.getMesh().getWeights();
 const restMorph=originalMorph.length?originalMorph:meshMorph.length?meshMorph.slice():Array(targetCount).fill(0);
 const restore=()=>{rest.forEach(({n,t,r,s})=>n.setTranslation(t).setRotation(r).setScale(s));if(restMorph.length)node.setWeights(restMorph);};
 const frame=()=>{
  const transforms=joints.map((n,i)=>inverseMesh.clone().multiply(new Matrix4().fromArray(n.getWorldMatrix())).multiply(bind[i]));
  return prims.map(({pos,ids,weights,targets})=>{
   const morph=node.getWeights().length?node.getWeights():restMorph,source=new Vector3();
   const out=new Float64Array(pos.length),v=new Vector3(),sum=new Vector3();
   for(let i=0;i<pos.length/3;i++){
    source.fromArray(pos,i*3);for(let k=0;k<targets.length;k++)if(targets[k]&&morph[k])source.addScaledVector(v.fromArray(targets[k],i*3),morph[k]);
    sum.set(0,0,0);for(let k=0;k<4;k++){const w=weights[i*4+k];if(!w)continue;v.copy(source).applyMatrix4(transforms[ids[i*4+k]]);sum.addScaledVector(v,w);}
    sum.toArray(out,i*3);
   }return out;
  });
 };
 let restMaxDrift=0;const clips=[];
 const regionCenter=poses=>{if(!recordRegion)return null;const sum=new Vector3(),v=new Vector3();let count=0;for(let p=0;p<poses.length;p++)for(const i of recordRegion[p]||[]){if(!Number.isInteger(i)||i<0||i>=poses[p].length/3)throw Error('Invalid region vertex');sum.add(v.fromArray(poses[p],i*3).applyMatrix4(meshWorld));count++;}return count?sum.multiplyScalar(1/count):null;};
 const bounds=poses=>{let min=Infinity,max=-Infinity;const v=new Vector3();for(const a of poses)for(let i=0;i<a.length;i+=3){v.fromArray(a,i).applyMatrix4(meshWorld);min=Math.min(min,v.y);max=Math.max(max,v.y);}return {min,max,height:max-min};};
 try{
  const base=frame(),restBounds=bounds(base),regionRest=regionCenter(base);for(let p=0;p<prims.length;p++){const a=prims[p].pos,b=base[p];for(let i=0;i<a.length;i+=3)restMaxDrift=Math.max(restMaxDrift,Math.hypot(a[i]-b[i],a[i+1]-b[i+1],a[i+2]-b[i+2]));}
  for(const animation of root.listAnimations()){
   if(only&&!only.includes(animation.getName()))continue;
   const tracks=animation.listChannels().filter(c=>jointSet.has(c.getTargetNode())||(c.getTargetNode()===node&&c.getTargetPath()==='weights')).map(c=>{
    if(!['rotation','translation','weights'].includes(c.getTargetPath())||c.getSampler().getInterpolation()!=='LINEAR')throw Error('Unsupported audit animation channel');
    return {node:c.getTargetNode(),path:c.getTargetPath(),times:c.getSampler().getInput().getArray(),values:c.getSampler().getOutput().getArray()};
   });
   if(!tracks.length)continue;
   const duration=Math.max(...tracks.map(t=>t.times.at(-1))),q0=new Quaternion(),q1=new Quaternion();
   let maxStretch=1,minRatio=1,maxOverDouble=0,maxUnderHalf=0,minFloorError=Infinity,maxFloorError=-Infinity,finalHeight=restBounds.height;const floorCurve=[],badEdges=new Map();let regionPeak=0,regionPeakTime=0,regionPeakCenter=null;
   const frameCount=animation.getName()==='PilotDeath'?Math.max(samples,121):samples;
   for(let sample=0;sample<frameCount;sample++){
    restore();const time=duration*sample/(frameCount-1);
    for(const t of tracks){let i=0;while(i<t.times.length-2&&t.times[i+1]<time)i++;const f=Math.max(0,Math.min(1,(time-t.times[i])/(t.times[i+1]-t.times[i])));if(t.path==='rotation'){q0.fromArray(t.values,i*4);q1.fromArray(t.values,(i+1)*4);t.node.setRotation(q0.slerp(q1,f).toArray());}else if(t.path==='weights'){const n=restMorph.length;if(!n||t.values.length!==t.times.length*n)throw Error('Invalid morph channel');t.node.setWeights(Array.from({length:n},(_,k)=>t.values[i*n+k]*(1-f)+t.values[(i+1)*n+k]*f));}else t.node.setTranslation([0,1,2].map(k=>t.values[i*3+k]*(1-f)+t.values[(i+1)*3+k]*f));}
    const poses=frame(),b=bounds(poses),floorError=b.min-restBounds.min;
    if(regionRest){const c=regionCenter(poses),d=c.distanceTo(regionRest);if(d>=regionPeak){regionPeak=d;regionPeakTime=time;regionPeakCenter=c.toArray();}}if(recordFloor)floorCurve.push([time,floorError]);minFloorError=Math.min(minFloorError,floorError);maxFloorError=Math.max(maxFloorError,floorError);finalHeight=b.height;let over=0,under=0;
    for(let p=0;p<prims.length;p++){const a=poses[p];for(const [i,j,d] of prims[p].edges){const ratio=Math.hypot(a[i*3]-a[j*3],a[i*3+1]-a[j*3+1],a[i*3+2]-a[j*3+2])/d;if(!Number.isFinite(ratio))throw Error('Non-finite skin deformation');maxStretch=Math.max(maxStretch,ratio);minRatio=Math.min(minRatio,ratio);if(ratio>2)over++;if(ratio<.5)under++;if(recordEdges&&(ratio>2||ratio<.5)){
     const key=p+':'+i+':'+j,severity=Math.max(ratio,1/Math.max(ratio,1e-12)),old=badEdges.get(key);
     if(!old||severity>old.severity){const prim=prims[p],influences=k=>Array.from({length:4},(_,u)=>({joint:joints[prim.ids[k*4+u]].getName(),weight:prim.weights[k*4+u]})).filter(v=>v.weight>0);badEdges.set(key,{primitive:p,vertices:[i,j],ratio,severity,time,restLength:d,positions:[i,j].map(k=>Array.from(prim.pos.subarray(k*3,k*3+3))),influences:[influences(i),influences(j)]});}
    }}}
    maxOverDouble=Math.max(maxOverDouble,over);maxUnderHalf=Math.max(maxUnderHalf,under);
   }
   clips.push({name:animation.getName(),samples:frameCount,maxStretch,minRatio,maxOverDouble,maxUnderHalf,minFloorError,maxFloorError,finalHeight,restHeight:restBounds.height,...(recordFloor?{floorCurve}:{}),...(regionRest?{regionMotion:{restCenter:regionRest.toArray(),peakDisplacement:regionPeak,peakTime:regionPeakTime,peakCenter:regionPeakCenter}}:{}),...(recordEdges?{badEdgeCount:badEdges.size,worstEdges:[...badEdges.values()].sort((a,b)=>b.severity-a.severity).slice(0,16)}:{})});
  }
 }finally{restore();if(targetCount)node.setWeights(originalMorph);}
 return {restMaxDrift,clips};
}
