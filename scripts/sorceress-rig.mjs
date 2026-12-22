import {surfaceComponents} from './hero-surface-components.mjs';
import {diffuseSurfaceScalar} from './surface-weight-diffusion.mjs';
// Calibrated to the exact Mint sorceress front/side occupancy, audit
// 50243943133 / 154962916320. Hidden joints and fused material boundaries
// are estimated, so this remains a non-playable preview pending visual QA.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const median=a=>{const s=a.slice().sort((a,b)=>a-b);return s[Math.floor(s.length/2)];};
const center=ps=>[0,1,2].map(i=>median(ps.map(p=>p[i])));
export function sorceressStaffCalibration(points){
 // Above the shoulders and below the robe hem, the pole is spatially
 // separate from the silhouette. Fit the shaft between exposed samples.
 const upper=points.filter(([x,y])=>x<-.32&&y>.48&&y<.64),lower=points.filter(([x,y])=>x<-.29&&y<-.84);
 if(upper.length<10||lower.length<10)throw Error('Insufficient exposed sorceress shaft landmarks '+upper.length+'/'+lower.length);
 const a=center(upper),b=center(lower);
 if(a[1]-b[1]<1)throw Error('Invalid staff axis');
 return {upper:a,lower:b,upperCount:upper.length,lowerCount:lower.length};
}
function shaftCenter(staff,y){
 const t=(y-staff.lower[1])/(staff.upper[1]-staff.lower[1]);
 return [staff.lower[0]+(staff.upper[0]-staff.lower[0])*t,staff.lower[2]+(staff.upper[2]-staff.lower[2])*t];
}
export function sorceressLandmarks(staff){
 const gripY=.32,[gripX,gripZ]=shaftCenter(staff,gripY);
 return {
 Hips:[-.01,.015,.015],Spine:[-.01,.14,.025],Spine1:[-.01,.26,.04],Spine2:[-.01,.42,.04],Neck:[-.005,.61,.085],Head:[.015,.75,.125],
 LeftShoulder:[.14,.53,.045],LeftArm:[.205,.47,.055],LeftForeArm:[.38,.25,.10],LeftHand:[.47,.47,.22],
 RightShoulder:[-.16,.53,.045],RightArm:[-.23,.45,.055],RightForeArm:[-.37,.29,.12],RightHand:[gripX,gripY,gripZ],
 LeftUpLeg:[.10,-.06,.015],LeftLeg:[.12,-.44,.01],LeftFoot:[.12,-.84,.045],LeftToeBase:[.12,-.93,.18],
 RightUpLeg:[-.12,-.06,.015],RightLeg:[-.14,-.44,.01],RightFoot:[-.13,-.84,.045],RightToeBase:[-.13,-.93,.18]
 };
}
export function sorceressStaffAnchor(staff,[x,y,z]){
 const [cx,cz]=shaftCenter(staff,y),wide=smooth((y-.60)/.11),rx=.075+.085*wide,rz=.075+.072*wide;
 const core=smooth((rx-Math.abs(x-cx))/(.03+.025*wide))*smooth((rz-Math.abs(z-cz))/(.035+.023*wide));
 // The fused hand transition remains blended; rigid areas are confined
 // to the pole, cap and exposed tip away from the grip.
 const grip=.35+.65*smooth((Math.abs(y-.32)-.045)/.10);
 const amount=core*grip*smooth((-.285-x)/.075);
 return amount>0?{joint:13,amount}:null;
}
export function sorceressRobeWeights(staff,p,indices,weights){
 const [x,y]=p,anchor=sorceressStaffAnchor(staff,p)?.amount||0;
 if(anchor>=.999999)return {indices:Array.from(indices),weights:Array.from(weights),changed:false,armBefore:0,armAfter:0};
 const field=new Float64Array(22);for(let k=0;k<4;k++)field[indices[k]]+=weights[k];
 // The robe bridges both legs. Blend a continuous field through its train.
 const amount=smooth((-y-.12)/.38)*(1-anchor),left=smooth((x+.37)/.74),knee=smooth((-y-.22)/.37);
 for(let k=0;k<22;k++)field[k]*=1-amount;
 field[14]+=amount*left*(1-knee);field[15]+=amount*left*knee;field[18]+=amount*(1-left)*(1-knee);field[19]+=amount*(1-left)*knee;
 // Prevent sleeves from pulling the central dress. Do not alter free hand,
 // wide outer sleeves or any rigid staff vertex.
 const edge=.17+.20*smooth((.35-y)/.75);
 const leak=smooth((edge-Math.abs(x))/.09)*smooth((.47-y)/.15)*(1-anchor);
 let arm=0,non=0;for(let j=0;j<22;j++)if(j>=6&&j<=13)arm+=field[j];else non+=field[j];
 if(non>1e-7&&leak>0)for(let j=0;j<22;j++)field[j]*=j>=6&&j<=13?1-leak:1+arm*leak/non;
 const top=Array.from({length:22},(_,i)=>i).sort((a,b)=>field[b]-field[a]||a-b).slice(0,4),sum=top.reduce((a,j)=>a+field[j],0);
 if(!(sum>0))throw Error('Sorceress empty garment weights');
 const w=top.map(j=>field[j]/sum);
 return {indices:top,weights:w,changed:amount>0||leak>0,armBefore:arm,armAfter:w.reduce((a,v,k)=>a+(top[k]>=6&&top[k]<=13?v:0),0)};
}

// Exact source islands of the exposed pole/cap, plus matching UV seam vertices.
// The fused grip remains blended except for the original calibrated hard anchors.
export function sorceressStaffPins(staff,points,indices){
 const anchors=points.map(p=>sorceressStaffAnchor(staff,p)?.amount||0);
 const {components}=surfaceComponents(points,indices);
 const pinned=new Set(anchors.flatMap((a,i)=>a===1?[i]:[]));
 for(const c of components)if(c.bounds.max[0]<-.29&&c.bounds.min[2]>.175&&c.vertices.some(i=>anchors[i]>0))for(const i of c.vertices)pinned.add(i);
 const key=p=>p.map(v=>Math.round(v*1e5)).join(',');
 const keys=new Set([...pinned].map(i=>key(points[i])));
 points.forEach((p,i)=>{if(keys.has(key(p)))pinned.add(i);});
 return {pinned,anchors,componentCount:components.length};
}
function dense(joints,weights,i){
 const a=new Float64Array(22);for(let k=0;k<4;k++)a[joints[i*4+k]]+=weights[i*4+k];return a;
}
function sparse(field,joints,weights,i){
 const top=Array.from({length:22},(_,j)=>j).sort((a,b)=>field[b]-field[a]||a-b).slice(0,4),sum=top.reduce((s,j)=>s+field[j],0);
 if(!(sum>0))throw Error('Empty sorceress weight field');
 for(let k=0;k<4;k++){joints[i*4+k]=top[k];weights[i*4+k]=field[top[k]]/sum;}
}
// Separate the staff from the garment, then carry boot identity through
// the connected hem instead of classifying the overlapping feet by X alone.
export function sorceressRepairLocomotion(points,xyz,indices,joints,weights,pinned){
 const n=points.length,initial=new Float64Array(n),fixed=new Uint8Array(n);
 let corrected=0;
 for(let i=0;i<n;i++){
  const [x,y]=points[i],f=dense(joints,weights,i);
  if(pinned.has(i)){f.fill(0);f[13]=1;}
  else {
   const remove=smooth((-.38-y)/.25),arm=f.slice(6,14).reduce((a,b)=>a+b,0),non=f.reduce((a,b)=>a+b,0)-arm;
   if(remove>0){for(let j=0;j<22;j++)f[j]*=j>=6&&j<=13?1-remove:1+(non>1e-9?arm*remove/non:0);corrected++;}
  }
  sparse(f,joints,weights,i);
  const w=dense(joints,weights,i),left=w.slice(14,18).reduce((a,b)=>a+b,0),right=w.slice(18,22).reduce((a,b)=>a+b,0);
  initial[i]=left+right>1e-8?left/(left+right):smooth((x+.37)/.74);
  if(pinned.has(i)||y>=-.58)fixed[i]=1;
  else if(y<-.87){fixed[i]=1;initial[i]=x>.005?1:0;}
 }
 const side=diffuseSurfaceScalar(xyz,indices,initial,fixed);
 for(let i=0;i<n;i++){
  if(pinned.has(i))continue;
  const y=points[i][1],amount=.75*smooth((-.55-y)/.24);
  if(!amount)continue;
  const f=dense(joints,weights,i),knee=smooth((-.20-y)/.36),ankle=.3*smooth((-.68-y)/.20);
  for(let j=0;j<22;j++)f[j]*=1-amount;
  for(const [portion,th,kn,ft] of [[side[i],14,15,16],[1-side[i],18,19,20]]){
   f[th]+=amount*portion*(1-knee);f[kn]+=amount*portion*knee*(1-ankle);f[ft]+=amount*portion*knee*ankle;
  }
  sparse(f,joints,weights,i);
 }
 return corrected;
}
export function sorceressCastingHand([x,y]){return x>.38&&y>.40;}
// Motion is defined once in sorceress-qualified-motion.mjs.
import {SORCERESS_QUALIFIED_MOTION} from './sorceress-qualified-motion.mjs';
export const SORCERESS_PROFILES=SORCERESS_QUALIFIED_MOTION.map(r=>r.selectedProfile);
