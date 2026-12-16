import {exportHeroHandSurfaces} from './hero-hand-surface.mjs';
import {Bone,Skeleton,Matrix4,Vector3,Uint16BufferAttribute,Float32BufferAttribute} from 'three';
// Armored Knight, exact source blob 98664154354c470330097e8c9bb5bd30b6727dae.
// Wrist-local anatomical landmarks fitted to the actual 5,541 exported vertices
// (three orthographic projections and cross-section depth). Four points per digit:
// MCP, PIP, DIP, fingertip; the thumb uses its corresponding three articulations.
// Experimental only. No default runtime model or source GLB is modified.
export const KNIGHT_HANDS={
 Left:{Thumb:[[2,4.1,-2.39],[3.7,6.2,-3.74],[4.3,7.6,-6.23],[5.1,8.5,-7.16]],Index:[[2.5,11.7,-.39],[2.9,15,-1.03],[2.6,17.5,-1.48],[2.7,19.8,-1.62]],Middle:[[-1.1,11.5,1.43],[-.7,16,.01],[-1.2,18.8,-.69],[-1.5,21,-.86]],Ring:[[-4,11.4,2.56],[-4,15.6,1.66],[-4.2,18.1,1.31],[-4.4,20,.93]],Pinky:[[-6.2,11.1,3.35],[-6.8,14,2.94],[-7.3,15.6,3.12],[-7.5,17,2.91]]},
 Right:{Thumb:[[-2,4,-1.34],[-3.9,6.2,-3.82],[-4.7,7.7,-5.95],[-5.1,9,-7.13]],Index:[[-3.1,11.7,-.35],[-3.1,15.3,-.83],[-3.2,17.8,-1.12],[-3,19.7,-1.32]],Middle:[[.7,11.5,1.34],[1,16,.21],[1.1,18.7,-.1],[1.1,21,-.62]],Ring:[[3.8,11.4,3.23],[4,15.8,2.14],[4.3,18.2,1.73],[4.4,20.1,1.57]],Pinky:[[5.9,11.2,3.73],[6.4,14,3.73],[6.7,15.7,3.68],[7.1,16.9,3.62]]}
};
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const vec=p=>new Vector3(...p);
function project(p,a,b){const v=b.clone().sub(a),t=p.clone().sub(a).dot(v)/v.lengthSq();return {t,d:p.distanceTo(a.clone().addScaledVector(v,clamp(t)))};}
function chains(side){return Object.entries(KNIGHT_HANDS[side]).map(([name,points])=>({name,points:points.map(vec)}));}
// Nearest *digit chain*, then smooth local joint blending. No cross-finger
// interpolation; at the palm border, retain the wrist instead.
export function knightFingerWeights(side,point){
 const p=vec(point),candidates=[];
 for(const {name,points:q} of chains(side)){
  const seg=q.slice(0,3).map((a,i)=>project(p,a,q[i+1]));
  let i=0;for(let j=1;j<3;j++)if(seg[j].d<seg[i].d)i=j;
  const base=seg[0].t;
  if(base<-.65||seg[i].d>(name==='Thumb'?3.3:3.6))continue;
  candidates.push({name,i,t:seg[i].t,d:seg[i].d,base});
 }
 candidates.sort((a,b)=>a.d-b.d);
 const c=candidates[0];if(!c)return [];
 const margin=candidates[1]?candidates[1].d-c.d:3;
 const radius=c.name==='Thumb'?3.3:3.6;
 const coverage=smooth((c.base+.5)/.8)*smooth((margin+.12)/.85)*smooth((radius-c.d)/1.6);
 if(coverage<.01)return [];
 const t=clamp(c.t),next=c.i<2?smooth((t-.65)/.35):0,prev=c.i>0?smooth((.35-t)/.35):0;
 // Neighbouring segment contributions agree exactly at a joint: 50/50.
 const mixNext=next*.5,mixPrev=prev*.5;
 return [[c.name+(c.i+1),coverage*(1-mixNext-mixPrev)],...(mixPrev?[[c.name+c.i,coverage*mixPrev]]:[]),...(mixNext?[[c.name+(c.i+2),coverage*mixNext]]:[])];
}

// Continuous multi-digit field, then seam-aware smoothing on the actual
// indexed hand surface. Unlike a winner-takes-all digit label, the field
// varies continuously near the knuckles and neighboring fingers.
// Temperature/iterations selected against the two exported knight surfaces.
export function knightSurfaceField(side,part){
 const n=part.vertices.length/3,qs=chains(side),weights=Array.from({length:n},()=>new Float64Array(16)),points=Array.from({length:n},(_,i)=>vec(part.vertices.slice(i*3,i*3+3)));
 const temp=side==='Left'?1:.5;
 for(let i=0;i<n;i++){
  const p=points[i],data=qs.map(({points:q})=>{const segments=q.slice(0,3).map((a,j)=>project(p,a,q[j+1]));let j=0;for(let k=1;k<3;k++)if(segments[k].d<segments[j].d)j=k;return {j,d:segments[j].d,t:clamp(segments[j].t),base:segments[0].t};});
  const minimum=Math.min(...data.map(s=>s.d));
  const probabilities=data.map(s=>Math.exp(-(s.d-minimum)/temp)*smooth((s.base+.5)/.8)*smooth((3.6-s.d)/1.6));
  const denom=Math.max(1,probabilities.reduce((a,b)=>a+b,0));
  let sum=0;
  for(let k=0;k<5;k++){
   const s=data[k],j=s.j,w=probabilities[k]/denom,prev=j>0?smooth((.35-s.t)/.35)*.5:0,next=j<2?smooth((s.t-.65)/.35)*.5:0;
   weights[i][1+k*3+j]+=w*(1-prev-next);if(prev)weights[i][k*3+j]+=w*prev;if(next)weights[i][2+k*3+j]+=w*next;sum+=w;
  }
  weights[i][0]=1-sum;
 }
 const edges=new Set(),adj=Array.from({length:n},()=>[]);
 function link(a,b,near=false){
  if(a===b)return;const lo=Math.min(a,b),hi=Math.max(a,b),key=lo*n+hi;
  if(edges.has(key))return;const d=points[a].distanceTo(points[b]);if(!near&&d<=.01)return;edges.add(key);
  const w=1/Math.max(d,.04);adj[a].push([b,w]);adj[b].push([a,w]);
 }
 for(let i=0;i+2<part.indices.length;i+=3){const [a,b,c]=part.indices.slice(i,i+3);link(a,b);link(b,c);link(c,a);}
 // Add coincident UV seam neighbors, without merging unrelated nearby fingers.
 const bins=new Map(),size=.035;
 for(let i=0;i<n;i++){
  const p=points[i],x=Math.floor(p.x/size),y=Math.floor(p.y/size),z=Math.floor(p.z/size);
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)for(const j of bins.get([x+dx,y+dy,z+dz].join(','))||[])if(p.distanceToSquared(points[j])<=size*size)link(i,j,true);
  const key=[x,y,z].join(',');if(!bins.has(key))bins.set(key,[]);bins.get(key).push(i);
 }
 let current=weights;
 const totals=adj.map(a=>a.reduce((s,x)=>s+x[1],0));
 for(let iter=0;iter<20;iter++){
  const next=current.map((a,i)=>{
   if(!totals[i])return a.slice();
   const out=Float64Array.from(a,v=>v*.5);
   for(const [j,w] of adj[i])for(let k=0;k<16;k++)out[k]+=.5*w/totals[i]*current[j][k];
   return out;
  });
  current=next;
 }
 return new Map(part.sourceVertices.map((id,i)=>[id,current[i]]));
}

function read4(a,i){return [a.getX(i),a.getY(i),a.getZ(i),a.getW(i)];}
// Isolated clone only. Preserve every existing non-wrist influence; skip a
// vertex if there are insufficient free slots, rather than truncating weights.
export function reconstructKnightHands(root,findBone,{preview=false}={}){
 root.updateMatrixWorld(true);const surfaces=exportHeroHandSurfaces(root,findBone),fields={};
 for(const side of ['Left','Right'])fields[side]=new Map(surfaces[side].parts.map(part=>[part.mesh,knightSurfaceField(side,part)]));
 const hands={},created=[],counts={},meshes=[];
 for(const side of ['Left','Right']){
  const wrist=findBone(root,side+'Hand');if(!wrist?.isBone||wrist.children.some(b=>b.isBone))throw Error('Unexpected pilot wrist '+side);
  const inv=wrist.matrixWorld.clone().invert(),byName={};
  for(const {name,points:q} of chains(side)){
   let parent=wrist,prev=new Vector3();
   for(let j=0;j<3;j++){
    const b=new Bone();b.name=side+'Hand'+name+(j+1);b.position.copy(q[j]).sub(prev);parent.add(b);parent=b;prev=q[j];
    const axis=new Vector3().crossVectors(q[j+1].clone().sub(q[j]),new Vector3(0,0,-1)).normalize();
    created.push({b,axis,side,digit:name});byName[name+(j+1)]=b;counts[b.name]=0;
   }
  }
  hands[side]={wrist,inv,byName};
 }
 root.updateMatrixWorld(true);
 root.traverse(m=>{if(m.isSkinnedMesh)meshes.push(m);});
 let changed=0,skipped=0,maxWeightError=0,restDrift=0,originalVertices=0;
 const affected=[];
 for(const m of meshes){
  const g=m.geometry,pos=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight;
  if(!pos||!si||!sw)continue;
  originalVertices+=pos.count;const old=m.skeleton,bones=old.bones.slice(),inverses=old.boneInverses.map(x=>x.clone()),maps={};
  for(const [side,h] of Object.entries(hands)){
   const wristIndex=bones.indexOf(h.wrist);if(wristIndex<0)continue;
   const indices={};
   for(const [name,b] of Object.entries(h.byName)){indices[name]=bones.length;bones.push(b);inverses.push(b.matrixWorld.clone().invert().multiply(h.wrist.matrixWorld).multiply(old.boneInverses[wristIndex]));}
   maps[side]={...h,wristIndex,indices,field:fields[side].get(m.name),keys:Object.keys(h.byName)};
  }
  if(!Object.keys(maps).length)continue;
  const joints=new Uint16Array(pos.count*4),weights=new Float32Array(pos.count*4),before=new Map(),p=new Vector3();
  for(let i=0;i<pos.count;i++){
   const ids=read4(si,i),ws=read4(sw,i);joints.set(ids,i*4);weights.set(ws,i*4);
   for(const [side,h] of Object.entries(maps)){
    const field=h.field?.get(i);if(!field)continue;
    const slot=ids.findIndex((id,k)=>id===h.wristIndex&&ws[k]>.05);if(slot<0)continue;
    m.getVertexPosition(i,p);
    const original=ws[slot],out=new Map();
    for(let k=0;k<4;k++)if(k!==slot&&ws[k]>0)out.set(ids[k],(out.get(ids[k])||0)+ws[k]);
    // Match the four-influence GPU budget without dropping pre-existing
    // non-wrist weights; normalize the retained hand influences only.
    const room=4-out.size;if(room<1){skipped++;continue;}
    const order=Array.from(field, (weight,k)=>({k,weight})).filter(x=>x.weight>1e-9).sort((a,b)=>b.weight-a.weight||a.k-b.k).slice(0,room);
    const sum=order.reduce((s,x)=>s+x.weight,0);
    if(!sum||!order.some(x=>x.k))continue;
    const proposal=order.filter(x=>x.k).map(x=>[h.keys[x.k-1],x.weight/sum]);
    for(const x of order){const id=x.k?h.indices[h.keys[x.k-1]]:h.wristIndex;out.set(id,(out.get(id)||0)+original*x.weight/sum);}
    const entries=[...out];joints.fill(0,i*4,i*4+4);weights.fill(0,i*4,i*4+4);
    for(let k=0;k<entries.length;k++){joints[i*4+k]=entries[k][0];weights[i*4+k]=entries[k][1];}
    const error=Math.abs(ws.reduce((s,x)=>s+x,0)-read4({getX:k=>weights[k*4],getY:k=>weights[k*4+1],getZ:k=>weights[k*4+2],getW:k=>weights[k*4+3]},i).reduce((s,x)=>s+x,0));maxWeightError=Math.max(maxWeightError,error);
    before.set(i,p.clone());changed++;for(const [key,w] of proposal)if(w>.01)counts[side+'Hand'+key]++;break;
   }
  }
  if(!before.size)continue;
  m.geometry=g.clone();m.userData.ownedGeometry=true;m.geometry.setAttribute('skinIndex',new Uint16BufferAttribute(joints,4));m.geometry.setAttribute('skinWeight',new Float32BufferAttribute(weights,4));
  m.bind(new Skeleton(bones,inverses),m.bindMatrix.clone());
  m.updateMatrixWorld(true);for(const [i,b] of before){m.getVertexPosition(i,p);restDrift=Math.max(restDrift,p.distanceTo(b));}
  const edges=new Map(),ix=g.index,n=ix?.count||pos.count;
  for(let i=0;i+2<n;i+=3){const tri=[0,1,2].map(k=>ix?ix.getX(i+k):i+k);for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3];if(!before.has(a)&&!before.has(b))continue;const key=Math.min(a,b)+':'+Math.max(a,b);if(edges.has(key))continue;const pa=m.getVertexPosition(a,new Vector3()),pb=m.getVertexPosition(b,new Vector3()),len=pa.distanceTo(pb);if(len>.01)edges.set(key,[a,b,len]);}}
  affected.push({m,before,edges:[...edges.values()]});
 }
 const report={method:'seam-aware-surface-field-v2',bones:created.length,changed,skipped,counts,maxWeightError,restDrift,originalVertices};
 // Sample actual skinned mesh edges under a conservative closed-hand motion.
 let maxStretch=1,minRatio=1,overDouble=0,underHalf=0;
 for(let frame=0;frame<=12;frame++){
  const curl=frame/12*.55;
  for(const {b,axis,digit} of created)b.quaternion.setFromAxisAngle(axis,curl*(digit==='Thumb'?.55:1));
  root.updateMatrixWorld(true);
  for(const {m,edges} of affected)for(const [a,b,len] of edges){const ratio=m.getVertexPosition(a,new Vector3()).distanceTo(m.getVertexPosition(b,new Vector3()))/len;maxStretch=Math.max(maxStretch,ratio);minRatio=Math.min(minRatio,ratio);if(ratio>2)overDouble++;if(ratio<.5)underHalf++;}
 }
 for(const {b} of created)b.quaternion.identity();root.updateMatrixWorld(true);
 const deformation={maxStretch,minRatio,overDouble,underHalf,samples:13};
 const result={...report,deformation,qualified:created.length===30&&changed>0&&Object.values(counts).every(n=>n>5)&&maxWeightError<1e-5&&restDrift<1e-3&&overDouble===0&&underHalf===0};
 if(!preview)return result;
 return {report:result,setCurl(angle,right=angle){for(const {b,axis,digit,side} of created){const curl=Math.max(0,Math.min(.55,Number(side==='Left'?angle:right)||0));b.quaternion.setFromAxisAngle(axis,curl*(digit==='Thumb'?.55:1));}root.updateMatrixWorld(true);},wrist(side){return hands[side]?.wrist;},
 contactSamples(side,frame){
 root.updateMatrixWorld(true);frame.updateWorldMatrix(true,false);
 const inverse=frame.matrixWorld.clone().invert(),p=new Vector3(),samples=[];
 for(const {m,before} of affected){
  const si=m.geometry.attributes.skinIndex,sw=m.geometry.attributes.skinWeight;
  for(const i of before.keys()){
   const ids=read4(si,i),ws=read4(sw,i),byDigit=new Map();
   for(let k=0;k<4;k++){const n=m.skeleton.bones[ids[k]]?.name||'',match=n.match(new RegExp('^'+side+'Hand(Thumb|Index|Middle|Ring|Pinky)[123]let minRatio=1,maxStretch=1,overDouble=0,underHalf=0,nonFinite=0,edges=0;const a=new Vector3(),b=new Vector3();for(const {m,edges:ee} of affected)for(const [i,j,len] of ee){const r=m.getVertexPosition(i,a).distanceTo(m.getVertexPosition(j,b))/len;edges++;if(!Number.isFinite(r)){nonFinite++;continue;}minRatio=Math.min(minRatio,r);maxStretch=Math.max(maxStretch,r);if(r>2)overDouble++;if(r<.5)underHalf++;}return {edges,minRatio,maxStretch,overDouble,underHalf,nonFinite};}};
}
));if(match)byDigit.set(match[1],(byDigit.get(match[1])||0)+ws[k]);}
   const ranked=[...byDigit].sort((a,b)=>b[1]-a[1]);if(!ranked.length||ranked[0][1]<.45)continue;
   m.getVertexPosition(i,p);p.applyMatrix4(m.matrixWorld).applyMatrix4(inverse);if(p.toArray().every(Number.isFinite))samples.push({digit:ranked[0][0],point:p.toArray()});
  }
 }
 return samples;
 },
 auditPose(){root.updateMatrixWorld(true);let minRatio=1,maxStretch=1,overDouble=0,underHalf=0,nonFinite=0,edges=0;const a=new Vector3(),b=new Vector3();for(const {m,edges:ee} of affected)for(const [i,j,len] of ee){const r=m.getVertexPosition(i,a).distanceTo(m.getVertexPosition(j,b))/len;edges++;if(!Number.isFinite(r)){nonFinite++;continue;}minRatio=Math.min(minRatio,r);maxStretch=Math.max(maxStretch,r);if(r>2)overDouble++;if(r<.5)underHalf++;}return {edges,minRatio,maxStretch,overDouble,underHalf,nonFinite};}};
}
