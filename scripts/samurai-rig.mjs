// Source-calibrated 22-joint rig for the exact Mint samurai. The long fused
// weapon is visible in both 36x48 orthographic projections (job 154706258427).
// Hidden joints are estimates; no visual approval is implied.
export const samuraiLandmarks=()=>({
 Hips:[-.035,.065,-.055],Spine:[-.025,.17,-.055],Spine1:[-.015,.30,-.055],Spine2:[-.015,.43,-.055],Neck:[-.025,.57,-.065],Head:[-.025,.72,-.065],
 LeftShoulder:[.10,.49,-.055],LeftArm:[.17,.43,-.055],LeftForeArm:[.255,.245,-.045],LeftHand:[.26,.075,.075],
 RightShoulder:[-.14,.49,-.055],RightArm:[-.21,.43,-.055],RightForeArm:[-.345,.30,.045],RightHand:[-.345,.315,.30],
 LeftUpLeg:[.095,.005,-.055],LeftLeg:[.14,-.43,-.045],LeftFoot:[.195,-.825,-.09],LeftToeBase:[.218,-.925,.045],
 RightUpLeg:[-.145,.005,-.055],RightLeg:[-.217,-.43,-.045],RightFoot:[-.294,-.825,-.09],RightToeBase:[-.307,-.925,.045]
});
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// Isolate the long blade/shaft from the body using both front and side
// coordinates. The grip is fused, so blend at the actual grip boundary.
export function samuraiBladeAnchor([x,y,z]){
 const cx=-.351+.008*y,cz=.342+.044*y;
 const cross=smooth((.060-Math.abs(x-cx))/.032)*smooth((.082-Math.abs(z-cz))/.044);
 const amount=cross;
 return amount>0?{joint:13,amount}:null;
}
export function samuraiGarmentWeights([x,y,z],indices,weights){
 const amount=smooth((.23-Math.abs(x))/.10)*smooth((.055-y)/.17)*(1-(samuraiBladeAnchor([x,y,z])?.amount||0));
 const arm=j=>j>=6&&j<=13;
 let a=0,n=0;for(let k=0;k<4;k++){if(arm(indices[k]))a+=weights[k];else n+=weights[k];}
 if(!amount||!a||n<.05)return null;
 return Array.from(weights,(w,k)=>w*(arm(indices[k])?1-amount:1+a*amount/n));
}
// Preserve the fused pole while keeping the central armor skirt attached
// to the pelvis and upper legs instead of pulling it from both knees.
export function samuraiSkirtWeights([x,y,z],indices,weights){
 const a=.75*smooth((.24-Math.abs(x+.035))/.14)*smooth((y+.38)/.18)*smooth((.08-y)/.18)*(1-(samuraiBladeAnchor([x,y,z])?.amount||0));
 if(!a)return null;
 const f=new Float64Array(22);
 for(let k=0;k<4;k++)f[indices[k]]+=weights[k];
 f[14]+=f[15]*a;f[18]+=f[19]*a;f[15]*=1-a;f[19]*=1-a;
 for(let k=14;k<22;k++){const v=f[k]*a*.65;f[k]-=v;f[0]+=v;}
 const top=Array.from({length:22},(_,i)=>i).sort((a,b)=>f[b]-f[a]||a-b).slice(0,4),sum=top.reduce((s,i)=>s+f[i],0);
 if(!(sum>0))throw Error('Empty samurai armor weights');
 return {indices:top,weights:top.map(i=>f[i]/sum)};
}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const SAMURAI_PROFILES=[
 {name:'SamuraiIdle',duration:2.6,tracks:[t('Spine1',X,[0,.025,0,-.025,0]),t('Head',Y,[0,.035,0,-.035,0])]},
 {name:'SamuraiWalk',duration:1.15,tracks:[t('LeftUpLeg',X,[0,.25,0,-.25,0]),t('RightUpLeg',X,[0,-.25,0,.25,0]),t('LeftLeg',X,[0,.09,0,.025,0]),t('RightLeg',X,[0,.025,0,.09,0]),t('LeftArm',X,[0,-.07,0,.07,0]),t('Spine1',Y,[0,.025,0,-.025,0])]},
 {name:'SamuraiRun',duration:.79,tracks:[t('LeftUpLeg',X,[0,.37,0,-.37,0]),t('RightUpLeg',X,[0,-.37,0,.37,0]),t('LeftLeg',X,[0,.15,0,.03,0]),t('RightLeg',X,[0,.03,0,.15,0]),t('LeftArm',X,[0,-.12,0,.12,0]),t('Spine1',X,[0,.035,0,.035,0])]},
 {name:'SamuraiSlash',duration:1.05,times:[0,.28,.53,.80,1],tracks:[t('Hips',Y,[0,-.23,.42,.10,0]),t('Spine1',Y,[0,-.12,.24,.07,0]),t('RightArm',Y,[0,-.20,.40,.1,0]),t('RightForeArm',X,[0,-.12,.20,.05,0]),t('RightHand',Z,[0,-.18,.32,.07,0]),t('LeftArm',Y,[0,.06,-.12,0,0])]},
 {name:'SamuraiHeavy',duration:1.5,times:[0,.34,.62,.85,1],tracks:[t('Hips',Y,[0,-.14,.28,.07,0]),t('Spine1',X,[0,-.10,.20,.06,0]),t('RightArm',X,[0,-.34,.48,.1,0]),t('RightForeArm',X,[0,-.15,.22,.04,0]),t('RightHand',X,[0,-.10,.36,.09,0]),t('LeftArm',X,[0,-.06,.09,0,0])]},
 {name:'SamuraiHit',duration:.55,tracks:[t('Spine1',X,[0,-.13,.04,0,0]),t('Head',X,[0,-.08,.03,0,0]),t('LeftArm',Z,[0,.06,.02,0,0])]}
];
export function scaledSamuraiProfile(profile,scale){return {...profile,tracks:profile.tracks.map(t=>({...t,angles:t.angles.map(a=>a*scale)}))};}
