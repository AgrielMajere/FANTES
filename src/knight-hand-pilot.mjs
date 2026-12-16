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
function read4(a,i){return [a.getX(i),a.getY(i),a.getZ(i),a.getW(i)];}
// Isolated clone only. Preserve every existing non-wrist influence; skip a
// vertex if there are insufficient free slots, rather than truncating weights.
export function reconstructKnightHands(root,findBone,{preview=false}={}){
 root.updateMatrixWorld(true);const hands={},created=[],counts={},meshes=[];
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
   maps[side]={...h,wristIndex,indices};
  }
  if(!Object.keys(maps).length)continue;
  const joints=new Uint16Array(pos.count*4),weights=new Float32Array(pos.count*4),before=new Map(),p=new Vector3();
  for(let i=0;i<pos.count;i++){
   const ids=read4(si,i),ws=read4(sw,i);joints.set(ids,i*4);weights.set(ws,i*4);
   for(const [side,h] of Object.entries(maps)){
    const slot=ids.findIndex((id,k)=>id===h.wristIndex&&ws[k]>=.80);if(slot<0)continue;
    m.getVertexPosition(i,p);const local=p.clone().applyMatrix4(m.matrixWorld).applyMatrix4(h.inv);
    const proposal=knightFingerWeights(side,local.toArray());if(!proposal.length)break;
    const original=ws[slot],out=new Map();
    for(let k=0;k<4;k++)if(k!==slot&&ws[k]>0)out.set(ids[k],(out.get(ids[k])||0)+ws[k]);
    const distributed=proposal.reduce((s,x)=>s+x[1],0);
    if(1-distributed>1e-6)out.set(h.wristIndex,(out.get(h.wristIndex)||0)+original*(1-distributed));
    for(const [key,w] of proposal)if(w>1e-6)out.set(h.indices[key],original*w);
    if(out.size>4){skipped++;break;}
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
 const report={bones:created.length,changed,skipped,counts,maxWeightError,restDrift,originalVertices};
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
 return {report:result,setCurl(angle){const curl=Math.max(0,Math.min(.55,Number(angle)||0));for(const {b,axis,digit} of created)b.quaternion.setFromAxisAngle(axis,curl*(digit==='Thumb'?.55:1));root.updateMatrixWorld(true);},wrist(side){return hands[side]?.wrist;}};
}
