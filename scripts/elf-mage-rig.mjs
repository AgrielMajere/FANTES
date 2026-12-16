// Anatomical estimates on the verified three-view projection of the elf mage
// (artifact 17020251656). Legs underneath the robe are inferred, not observed.
const PIXELS={
 Hips:[182,225,545],Spine:[183,205,544],Spine1:[184,185,543],Spine2:[185,162,543],Neck:[184,141,541],Head:[184,118,539],
 LeftShoulder:[199,149,545],LeftArm:[207,157,546],LeftForeArm:[217,199,548],LeftHand:[231,243,544],
 RightShoulder:[166,149,541],RightArm:[156,158,540],RightForeArm:[147,186,524],RightHand:[135,193,501],
 LeftUpLeg:[194,238,546],LeftLeg:[197,304,550],LeftFoot:[201,368,547],LeftToeBase:[203,380,530],
 RightUpLeg:[170,238,546],RightLeg:[165,304,550],RightFoot:[164,368,547],RightToeBase:[162,380,530]
};
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function elfMageLandmarks(bounds){
 const s=300/Math.max(...bounds.size);
 return Object.fromEntries(Object.entries(PIXELS).map(([n,[x,y,z]])=>[n,[bounds.center[0]+(x-180)/s,bounds.center[1]+(238-y)/s,bounds.center[2]+(540-z)/s]]));
}
export function elfMageStaffAnchor(bounds,p){
 const s=300/Math.max(...bounds.size),x=180+(p[0]-bounds.center[0])*s,y=238-(p[1]-bounds.center[1])*s,z=540-(p[2]-bounds.center[2])*s;
 // Ornament is wider than the shaft. Exclude the uncertain fused grip
 // and garment boundary instead of declaring the entire region rigid.
 const width=y<150?15:6,front=smooth((width-Math.abs(x-131))/2.5),side=smooth((9-Math.abs(z-497))/3);
 const grip=smooth((Math.abs(y-192)-12)/12);
 const amount=front*side*grip;
 return amount>0?{joint:13,amount}:null;
}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const ELF_MAGE_PROFILES=[
 {name:'MageIdle',duration:2.8,tracks:[t('Spine1',X,[0,.025,0,-.025,0]),t('Head',Y,[0,.045,0,-.045,0]),t('LeftForeArm',X,[0,.025,0,-.025,0])]},
 {name:'MageWalk',duration:1.2,tracks:[t('LeftUpLeg',X,[0,.16,0,-.16,0]),t('RightUpLeg',X,[0,-.16,0,.16,0]),t('LeftLeg',X,[0,.07,0,.015,0]),t('RightLeg',X,[0,.015,0,.07,0]),t('LeftArm',X,[0,-.04,0,.04,0]),t('Spine1',Y,[0,-.025,0,.025,0])]},
 {name:'MageRun',duration:.78,tracks:[t('LeftUpLeg',X,[0,.25,0,-.25,0]),t('RightUpLeg',X,[0,-.25,0,.25,0]),t('LeftLeg',X,[0,.10,0,.025,0]),t('RightLeg',X,[0,.025,0,.10,0]),t('LeftArm',X,[0,-.07,0,.07,0]),t('Spine1',Y,[0,-.035,0,.035,0])]},
 {name:'MageCast',duration:1.25,times:[0,.25,.55,.8,1],tracks:[t('LeftArm',Z,[0,.12,.20,.09,0]),t('LeftForeArm',X,[0,-.12,-.25,-.10,0]),t('Spine1',Y,[0,-.035,.09,.04,0]),t('RightArm',X,[0,-.035,.065,.02,0]),t('Head',X,[0,-.035,.04,.01,0])]},
 {name:'MageCastLong',duration:2.1,times:[0,.25,.65,.85,1],tracks:[t('LeftArm',Z,[0,.16,.22,.10,0]),t('LeftForeArm',X,[0,-.15,-.24,-.10,0]),t('RightArm',X,[0,-.06,-.10,.04,0]),t('Spine1',X,[0,-.04,.07,.025,0]),t('Head',Y,[0,.04,-.05,-.02,0])]},
 {name:'MageHit',duration:.54,tracks:[t('Spine1',X,[0,-.10,.035,0,0]),t('Head',X,[0,-.07,.025,0,0]),t('LeftArm',Z,[0,.06,.02,0,0])]}
];
export function scaledMageProfile(p,scale){return {...p,tracks:p.tracks.map(t=>({...t,angles:t.angles.map(v=>v*scale)}))};}

// The closed robe is a continuous garment, not two exposed trouser legs.
// Replace abrupt changes of the four strongest influences with a broad,
// continuous field across both thigh/shin chains. Calibrated and audited on
// actual exported mesh artifact 17033976366; preserve the staff anchors.
export function fitElfMageRobe(bounds,point,indices,weights){
 const [x,y]=point,anchor=elfMageStaffAnchor(bounds,point)?.amount||0;
 const amount=smooth((-y-.04)/.25)*(1-anchor);
 if(amount<=0)return {indices:Array.from(indices),weights:Array.from(weights)};
 const left=smooth((x-.012+.36)/.72),knee=smooth((-y-.22)/.34);
 const field=new Float64Array(22);
 for(let i=0;i<4;i++)field[indices[i]]+=weights[i]*(1-amount);
 field[14]+=amount*left*(1-knee);field[15]+=amount*left*knee;
 field[18]+=amount*(1-left)*(1-knee);field[19]+=amount*(1-left)*knee;
 const top=Array.from({length:22},(_,i)=>i).sort((a,b)=>field[b]-field[a]||a-b).slice(0,4);
 const sum=top.reduce((s,i)=>s+field[i],0);if(!(sum>0))throw Error('Empty robe skin field');
 return {indices:top,weights:top.map(i=>field[i]/sum)};
}

// Correct arm bleed into the dress while retaining the actual sleeve and hand.
// Calibrated against exported v2 GLB (artifact 17036601158). Reuse only
// existing influences: introducing a fifth bone and re-pruning makes UV
// seam duplicates and short edges unstable.
export function elfMageGarmentCorrection(point,indices,weights){
 const [x,y]=point;
 let arm=0,non=0;
 const isArm=j=>j>=7&&j<=9;
 for(let k=0;k<4;k++){if(isArm(indices[k]))arm+=weights[k];else non+=weights[k];}
 const boundary=.18+Math.max(0,.3-y)*.23;
 const amount=smooth((boundary-x)/.09)*smooth((.54-y)/.16)*smooth((y+.36)/.18)*smooth((x+.05)/.1)*smooth(non/.20);
 if(amount<=0||arm<=0||non<=1e-7)return {indices:Array.from(indices),weights:Array.from(weights),amount:0,before:arm,after:arm};
 const out=Array.from(weights,(w,k)=>w*(isArm(indices[k])?1-amount:1+arm*amount/non));
 const total=out.reduce((s,w)=>s+w,0);for(let k=0;k<4;k++)out[k]/=total;
 return {indices:Array.from(indices),weights:out,amount,before:arm,after:out.reduce((s,w,k)=>s+(isArm(indices[k])?w:0),0)};
}
