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
export function sorceressCastingHand([x,y]){return x>.38&&y>.40;}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const SORCERESS_PROFILES=[
 {name:'SorceressIdle',duration:2.8,tracks:[t('Spine1',X,[0,.025,0,-.025,0]),t('Head',Y,[0,.04,0,-.04,0]),t('LeftForeArm',X,[0,.025,0,-.025,0])]},
 {name:'SorceressWalk',duration:1.25,tracks:[t('LeftUpLeg',X,[0,.20,0,-.20,0]),t('RightUpLeg',X,[0,-.20,0,.20,0]),t('LeftLeg',X,[0,.08,0,.02,0]),t('RightLeg',X,[0,.02,0,.08,0]),t('LeftArm',X,[0,-.035,0,.035,0]),t('Spine1',Y,[0,-.025,0,.025,0])]},
 {name:'SorceressRun',duration:.86,tracks:[t('LeftUpLeg',X,[0,.31,0,-.31,0]),t('RightUpLeg',X,[0,-.31,0,.31,0]),t('LeftLeg',X,[0,.12,0,.025,0]),t('RightLeg',X,[0,.025,0,.12,0]),t('LeftArm',X,[0,-.06,0,.06,0]),t('Spine1',Y,[0,-.035,0,.035,0])]},
 {name:'SorceressCast',duration:1.22,times:[0,.24,.56,.82,1],tracks:[t('Hips',Y,[0,-.10,.21,.055,0]),t('Spine1',Y,[0,-.07,.12,.03,0]),t('LeftArm',Z,[0,.16,.36,.09,0]),t('LeftForeArm',X,[0,-.20,-.35,-.09,0]),t('LeftHand',Y,[0,.08,.18,.04,0]),t('RightArm',X,[0,-.04,.08,.02,0]),t('Head',X,[0,-.03,.04,.01,0])]},
 {name:'SorceressCastLong',duration:2.15,times:[0,.30,.65,.87,1],tracks:[t('Hips',Y,[0,.10,-.19,-.045,0]),t('Spine1',X,[0,-.06,.13,.025,0]),t('LeftArm',X,[0,-.16,-.37,-.10,0]),t('LeftForeArm',Z,[0,.16,.29,.08,0]),t('LeftHand',Y,[0,-.07,-.20,-.03,0]),t('RightArm',X,[0,-.07,-.12,.03,0]),t('Head',Y,[0,.04,-.05,-.02,0])]},
 {name:'SorceressHit',duration:.54,tracks:[t('Spine1',X,[0,-.13,.04,0,0]),t('Head',X,[0,-.07,.03,0,0]),t('LeftArm',Z,[0,.065,.02,0,0])]}
];
