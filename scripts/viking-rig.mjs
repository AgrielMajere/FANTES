import {smoothSurfaceWeights} from './surface-weight-diffusion.mjs';
import {gaitAngle} from './asterius-pilot-skin.mjs';
// Calibrated from the exact Mint Viking surface and orthographic geometry.
// Shield faces: x=0.328..0.398, y=-0.171..0.442, z=-0.274..0.360.
// Covered anatomical landmarks are estimates, not a visual approval.
export const vikingLandmarks=()=>({
 Hips:[.005,.04,-.025],Spine:[.005,.17,-.025],Spine1:[.005,.30,-.025],Spine2:[.005,.45,-.025],Neck:[.005,.60,-.04],Head:[.005,.76,-.065],
 LeftShoulder:[.105,.49,-.025],LeftArm:[.19,.43,-.02],LeftForeArm:[.28,.25,.015],LeftHand:[.315,.085,.045],
 RightShoulder:[-.105,.49,-.025],RightArm:[-.20,.42,-.015],RightForeArm:[-.307,.19,.005],RightHand:[-.337,-.055,.045],
 LeftUpLeg:[.105,-.025,-.025],LeftLeg:[.145,-.45,-.035],LeftFoot:[.20,-.825,-.06],LeftToeBase:[.216,-.925,.055],
 RightUpLeg:[-.10,-.025,-.025],RightLeg:[-.16,-.44,-.035],RightFoot:[-.20,-.825,-.06],RightToeBase:[-.216,-.925,.055]
});
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function vikingShieldAnchor([x,y,z]){
 const r=Math.hypot((y-.135)/.319,(z-.043)/.331);
 const amount=smooth((x-.22)/.108)*smooth((1.18-r)/.18);
 return amount>0?{joint:9,amount}:null;
}
export function vikingCloakWeights(point,indices,weights){
 const [x,y,z]=point;
 const amount=smooth((-.135-z)/.09)*smooth((.60-y)/.18)*smooth((.28-x)/.09)*(1-(vikingShieldAnchor(point)?.amount||0));
 const arm=j=>j>=6&&j<=13;
 let a=0,n=0;for(let k=0;k<4;k++){if(arm(indices[k]))a+=weights[k];else n+=weights[k];}
 if(!amount||!a||n<.05)return null;
 return Array.from(weights,(w,k)=>w*(arm(indices[k])?1-amount:1+a*amount/n));
}
export const vikingStrikeHand=([x,y,z])=>x<-.27&&y<.09&&y>-.34&&z>-.15;
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const VIKING_PROFILES=[
 {name:'VikingIdle',duration:2.65,tracks:[t('Spine1',X,[0,.022,0,-.022,0]),t('Head',Y,[0,.04,0,-.04,0]),t('LeftForeArm',X,[0,.025,0,-.025,0])]},
 {name:'VikingWalk',duration:1.18,tracks:[t('LeftUpLeg',X,[0,.26,0,-.26,0]),t('RightUpLeg',X,[0,-.26,0,.26,0]),t('LeftLeg',X,[0,.10,0,.03,0]),t('RightLeg',X,[0,.03,0,.10,0]),t('RightArm',X,[0,.08,0,-.08,0]),t('Spine1',Y,[0,.025,0,-.025,0])]},
 {name:'VikingRun',duration:.77,tracks:[t('LeftUpLeg',X,[0,.40,0,-.40,0]),t('RightUpLeg',X,[0,-.40,0,.40,0]),t('LeftLeg',X,[0,.16,0,.035,0]),t('RightLeg',X,[0,.035,0,.16,0]),t('RightArm',X,[0,.15,0,-.15,0]),t('Spine1',X,[0,.035,0,.035,0])]},
 {name:'VikingStrike',duration:1.03,times:[0,.28,.53,.80,1],tracks:[t('Hips',Y,[0,-.18,.30,.10,0]),t('Spine1',Y,[0,-.12,.20,.05,0]),t('RightArm',X,[0,.33,-.62,-.12,0]),t('RightForeArm',X,[0,.22,-.36,-.08,0]),t('RightHand',Z,[0,-.10,.16,.03,0]),t('LeftArm',X,[0,.04,-.06,0,0])]},
 {name:'VikingGuard',duration:1.10,times:[0,.23,.46,.75,1],tracks:[t('Hips',Y,[0,-.18,.34,.11,0]),t('Spine1',Y,[0,-.12,.24,.07,0]),t('LeftArm',X,[0,-.26,-.42,-.16,0]),t('LeftForeArm',X,[0,-.24,-.42,-.16,0]),t('LeftHand',Y,[0,-.20,-.38,-.15,0])]},
 {name:'VikingSpin',duration:1.30,times:[0,.14,.26,.39,.52,.66,.82,.94,1],tracks:[t('Hips',Y,[0,-.20,.28,1.50,Math.PI,4.65,5.83,6.25,2*Math.PI]),t('Spine1',Y,[0,-.04,.03,.05,.06,.04,-.02,0,0]),t('RightArm',X,[0,.06,-.04,-.08,-.12,-.08,-.03,0,0]),t('RightForeArm',X,[0,.04,-.03,-.06,-.07,-.04,0,0,0]),t('RightHand',Z,[0,-.08,.04,.12,.16,.12,.04,0,0]),t('LeftUpLeg',X,[0,.06,.08,0,-.07,0,.06,0,0]),t('RightUpLeg',X,[0,-.06,-.08,0,.07,0,-.06,0,0])]},
 {name:'VikingHit',duration:.55,tracks:[t('Spine1',X,[0,-.12,.035,0,0]),t('Head',X,[0,-.08,.025,0,0]),t('RightArm',Z,[0,-.06,-.02,0,0])]}
];

// Spatially continuous pelvis/cape and lower-limb weights, followed by
// surface-connected diffusion across UV seams. Preserve rigid shield pins.
export function refineVikingWeights(positions,indices,joints,weights){
 const j=Uint16Array.from(joints),w=Float32Array.from(weights);
 for(let i=0;i<positions.length/3;i++){
  const [x,y,z]=positions.subarray(i*3,i*3+3);
  if(vikingShieldAnchor([x,y,z])?.amount===1)continue;
  const rear=smooth((-.12-z-.045*smooth((-.25-y)/.32))/.12)*smooth((.68-y)/.22);
  const skirt=smooth((y+.43)/.18)*smooth((.14-y)/.12)*smooth((.30-Math.abs(x))/.06);
  const a=Math.max(rear,skirt),spine=smooth((y-.04)/.47),leg=smooth((-.14-y)/.28);
  const m=new Map(),add=(k,v)=>m.set(k,(m.get(k)||0)+v);
  for(let k=0;k<4;k++)add(j[i*4+k],w[i*4+k]*(1-a)*(1-leg));
  add(0,a*(1-spine));add(2,a*spine);
  const left=smooth((x+.06)/.12),knee=smooth((-.32-y)/.24),ankle=smooth((-.73-y)/.21);
  for(const [side,off] of [[left,14],[1-left,18]]){
   const f=leg*(1-a)*side;add(off,f*(1-knee));add(off+1,f*knee*(1-ankle));add(off+2,f*knee*ankle);
  }
  const top=[...m].sort((a,b)=>b[1]-a[1]).slice(0,4),sum=top.reduce((a,b)=>a+b[1],0);
  for(let k=0;k<4;k++){j[i*4+k]=top[k]?.[0]||0;w[i*4+k]=(top[k]?.[1]||0)/sum;}
 }
 return smoothSurfaceWeights(positions,indices,j,w,22,{iterations:60,anchors:i=>{
  const a=vikingShieldAnchor(Array.from(positions.subarray(i*3,i*3+3)));return a?.amount===1?a:null;
 },rankFactor:()=>1});
}
export function vikingQualifiedMotion(profile){
 const gait=/Walk|Run/.test(profile.name);
 const scales=profile.name==='VikingWalk'?[1,1,1,1,1,1]:profile.name==='VikingRun'?[.85,.85,.85,.85,.85,.85]:profile.name==='VikingStrike'?[1,.25,.2,.2,1,.0625]:profile.name==='VikingGuard'?[.55,.55,.55,.55,.55]:null;
 if(!scales)return profile;
 const tracks=profile.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*scales[i])}));
 return gait?{...profile,times:Array.from({length:61},(_,i)=>i/60),tracks:tracks.map(t=>({...t,angles:Array.from({length:61},(_,i)=>gaitAngle(t.angles,i/60))}))}:{...profile,tracks};
}
