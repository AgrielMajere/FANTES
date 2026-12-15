import {Vector3} from 'three';
// The grip-adjacent GLB contains separate outer blade geometry. Do not
// advertise these as complete unarmed hands or generic equipment sockets.
const frames=Object.freeze({
 right:{node:'RightBlade',axis:[-.5618514894212714,-.6071620934068579,-.5618514894212714]},
 left:{node:'LeftBlade',axis:[.6829148845213596,-.4668025792930812,-.5618919935935237]}
});
export const PILOT_BLADE_MODES=Object.freeze({original:1,short:.8,long:1.2,hidden:0});
export function bladeFrame(surface,cap,axis){
 const unique=new Map();for(let i=0;i<cap.length;i+=3){const p=Array.from(cap.slice(i,i+3));unique.set(p.join(','),p);}
 if(unique.size<3)throw Error('Missing blade seam');
 const center=[0,0,0];for(const p of unique.values())for(let i=0;i<3;i++)center[i]+=p[i]/unique.size;
 const norm=Math.hypot(...axis);if(!Number.isFinite(norm)||norm<1e-8)throw Error('Invalid blade axis');const d=axis.map(x=>x/norm);
 const project=(p)=>p.reduce((s,x,i)=>s+(x-center[i])*d[i],0);
 const start=Math.max(...[...unique.values()].map(project));let end=-Infinity;
 for(let i=0;i<surface.length;i+=3)end=Math.max(end,project(Array.from(surface.slice(i,i+3))));
 if(!(end>start+.1))throw Error('Invalid blade length');
 return {center,axis:d,start,length:end-start,seamVertices:unique.size};
}
export function reshapeBlade(positions,normals,frame,factor){
 if(![.8,1,1.2].includes(factor)||positions.length!==normals.length)throw Error('Invalid blade variant');
 const p=new Float32Array(positions),n=new Float32Array(normals),{center,axis,start,length}=frame;
 for(let i=0;i<p.length;i+=3){
  let d=0;for(let k=0;k<3;k++)d+=(positions[i+k]-center[k])*axis[k];
  const t=Math.max(0,Math.min(1,(d-start)/length));if(t===0||factor===1)continue;
  const delta=(factor-1)*length*t*t,stretch=1+2*(factor-1)*t;
  let nd=0;for(let k=0;k<3;k++)nd+=normals[i+k]*axis[k];
  for(let k=0;k<3;k++){p[i+k]+=axis[k]*delta;n[i+k]+=axis[k]*nd*(1/stretch-1);}
  const l=Math.hypot(n[i],n[i+1],n[i+2]);if(l>1e-8)for(let k=0;k<3;k++)n[i+k]/=l;
 }
 return {positions:p,normals:n,length:length*factor};
}
// InterleavedBufferAttribute.array contains other vertex attributes too.
export function readBladeAttribute(a){const out=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){out[3*i]=a.getX(i);out[3*i+1]=a.getY(i);out[3*i+2]=a.getZ(i);}return out;}
export function writeBladeAttribute(a,values){if(values.length!==a.count*3)throw Error('Invalid blade attribute size');for(let i=0;i<a.count;i++)a.setXYZ(i,values[3*i],values[3*i+1],values[3*i+2]);a.needsUpdate=true;}
export function createPilotBladeController(root,{cloneGeometry=false}={}){
 const state={},sides={};
 for(const [side,spec] of Object.entries(frames)){
  const groups=[];root.traverse(o=>{if(o.userData?.fantesPilotPart===side)groups.push(o);});
  if(groups.length!==1)throw Error('Expected one tagged '+side+' blade, got '+groups.length);const group=groups[0];
  const meshes=[];group.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o);});
  const capCount=side==='right'?45:51,surfaceCount=side==='right'?399:458;
  const cap=meshes.find(m=>m.geometry?.attributes.position?.count===capCount&&m.material?.userData?.fantesPilotCap===true),surface=meshes.find(m=>m.geometry?.attributes.position?.count===surfaceCount);
  // Use the exported node/material extras and exact counts, not loader-generated names.
  if(meshes.length!==2||!surface||!cap)throw Error('Invalid blade surfaces '+spec.node+' '+JSON.stringify(meshes.map(m=>({name:m.name,vertices:m.geometry?.attributes.position?.count,cap:m.material?.userData?.fantesPilotCap}))));
  if(cloneGeometry){surface.geometry=surface.geometry.clone();surface.userData.ownedGeometry=true;}
  const p=surface.geometry.attributes.position,n=surface.geometry.attributes.normal,cp=cap.geometry.attributes.position;
  const positions=readBladeAttribute(p),normals=readBladeAttribute(n),frame=bladeFrame(positions,readBladeAttribute(cp),spec.axis);
  if(frame.seamVertices!==(side==='right'?17:19))throw Error('Unexpected '+side+' seam: '+frame.seamVertices);
  // Cap positions are deliberately unchanged. Shared boundary vertices
  // retain the exact original skin indices and weights in every variant.
  sides[side]={group,surface,p,n,positions,normals,frame};
  state[side]={mode:'original',length:frame.length};
 }
 return {state,dispose(){if(cloneGeometry)for(const s of Object.values(sides))s.surface.geometry.dispose();},select(side,mode){
  const s=sides[side],factor=PILOT_BLADE_MODES[mode];if(!s||!Object.hasOwn(PILOT_BLADE_MODES,mode))return false;
  if(mode==='hidden'){s.group.visible=false;state[side]={mode,length:0};return true;}
  const r=reshapeBlade(s.positions,s.normals,s.frame,factor);writeBladeAttribute(s.p,r.positions);writeBladeAttribute(s.n,r.normals);
  s.surface.geometry.computeBoundingBox();s.surface.geometry.computeBoundingSphere();s.surface.frustumCulled=false;
  s.group.visible=true;state[side]={mode,length:r.length};return true;
 }};
}
