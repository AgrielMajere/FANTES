import {Vector3} from 'three';
// Measure the existing skinned hand, rather than inventing a fingertip or
// assuming that the local bone axis is aligned to the actual palm.
// The gate rejects weak/ambiguous clouds, weapons and long wrist cuffs.
export function estimatePalm(points,wrist,elbow,{proximalOnly=false}={}){
 const arm=wrist.clone().sub(elbow),length=arm.length();if(length<1e-6)return null;arm.normalize();
 const unique=new Map();
 for(const p of points){const d=p.clone().sub(wrist),r=d.length();if(r<length*.09||r>length*(proximalOnly?.58:.85)||d.dot(arm)<length*.045)continue;unique.set(p.toArray().map(x=>Math.round(x/length*1e5)).join(','),d);}
 if(unique.size<12)return null;
 const values=[...unique.values()],distance=values.map(d=>d.length()).sort((a,b)=>a-b),median=distance[Math.floor(distance.length*.5)];
 // Use the proximal-to-middle hand region, not the fingertips or weapon tips.
 const proximal=values.filter(d=>d.length()>=median*.50&&d.length()<=median*1.20);
 if(proximal.length<8)return null;
 const center=proximal.reduce((s,d)=>s.add(d),new Vector3()).divideScalar(proximal.length),extent=center.length();
 if(extent<length*.10||extent>length*.60||center.clone().normalize().dot(arm)<.5)return null;
 const spread=Math.sqrt(proximal.reduce((s,d)=>s+d.distanceToSquared(center),0)/proximal.length);
 if(spread>extent*.85)return null;
 return {center:center.add(wrist),samples:unique.size,proximal:proximal.length,relativeExtent:extent/length,relativeSpread:spread/length};
}
const cache=new WeakMap();
export function measureHeroPalms(root,findBone){
 if(cache.has(root))return cache.get(root);
 root.updateMatrixWorld(true);
 const result={},targets={};
 for(const side of ['Left','Right']){
  const hand=findBone(root,side+'Hand'),elbow=findBone(root,side+'ForeArm');
  if(!hand?.isBone||!elbow?.isBone)continue;
  const bones=new Set();hand.traverse(b=>{if(b.isBone)bones.add(b);});
  targets[side]={hand,elbow,bones,points:[]};
 }
 const v=new Vector3();
 root.traverse(m=>{
  if(!m.isSkinnedMesh||!m.skeleton)return;
  const p=m.geometry?.attributes.position,j=m.geometry?.attributes.skinIndex,w=m.geometry?.attributes.skinWeight;
  if(!p||!j||!w||p.count!==j.count||p.count!==w.count)return;
  const masks=Object.fromEntries(Object.entries(targets).map(([side,t])=>[side,m.skeleton.bones.map(b=>t.bones.has(b))]));
  for(let i=0;i<p.count;i++){
   const ids=[j.getX(i),j.getY(i),j.getZ(i),j.getW(i)],weights=[w.getX(i),w.getY(i),w.getZ(i),w.getW(i)];
   let owner=null;
   for(const [side,mask] of Object.entries(masks))if(ids.reduce((s,id,k)=>s+(mask[id]?weights[k]:0),0)>=.80){owner=side;break;}
   if(!owner)continue;
   m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);if(v.toArray().every(Number.isFinite))targets[owner].points.push(v.clone());
  }
 });
 for(const [side,t] of Object.entries(targets)){
  const wrist=t.hand.getWorldPosition(new Vector3()),elbow=t.elbow.getWorldPosition(new Vector3());
  const primary=estimatePalm(t.points,wrist,elbow),fit=primary||estimatePalm(t.points,wrist,elbow,{proximalOnly:true});
  if(fit)result[side]={localCenter:t.hand.worldToLocal(fit.center.clone()).toArray(),method:primary?'standard':'proximal-only',samples:fit.samples,proximal:fit.proximal,relativeExtent:fit.relativeExtent,relativeSpread:fit.relativeSpread};
  else result[side]={localCenter:null,samples:t.points.length,reason:'insufficient or ambiguous hand surface'};
 }
 cache.set(root,result);return result;
}
