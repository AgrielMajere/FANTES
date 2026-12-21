// Exact Mint wizard apprentice: landmarks estimated from orthographic inspection of the original GLB.
// Indexed staff/grip islands were verified with a separate color-mask render.
export const APPRENTICE_LANDMARKS=Object.freeze({
 Hips:[0,-.11,-.06],Spine:[0,.025,-.06],Spine1:[0,.17,-.055],Spine2:[0,.33,-.06],Neck:[0,.475,-.045],Head:[.005,.585,-.025],
 LeftShoulder:[.13,.38,-.055],LeftArm:[.205,.33,-.055],LeftForeArm:[.30,.13,.015],LeftHand:[.39,-.045,.05],
 RightShoulder:[-.13,.38,-.055],RightArm:[-.205,.33,-.055],RightForeArm:[-.29,.17,.035],RightHand:[-.354,.145,.252],
 LeftUpLeg:[.13,-.16,-.06],LeftLeg:[.16,-.52,-.05],LeftFoot:[.165,-.835,-.055],LeftToeBase:[.17,-.919,.082],
 RightUpLeg:[-.13,-.16,-.06],RightLeg:[-.16,-.52,-.05],RightFoot:[-.165,-.835,-.055],RightToeBase:[-.17,-.919,.082]
});
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const key=p=>p.map(x=>Math.round(x*1e5)).join(',');
export function apprenticeStaffPins(points,components){
 const pins=new Set();
 for(const c of components)if(c.bounds.max[0]<-.30&&c.bounds.min[2]>.18)for(const i of c.vertices)pins.add(i);
 const same=new Set([...pins].map(i=>key(points[i])));
 points.forEach((p,i)=>{if(same.has(key(p)))pins.add(i);});
 return pins;
}
export const apprenticeCastHand=([x,y])=>x>.34&&y<-.07;
export function apprenticeRobeWeights(p,indices,weights){
 const [x,y,z]=p,field=new Float64Array(22);
 for(let k=0;k<4;k++)field[indices[k]]+=weights[k];
 // Continuous robe field below the satchel and sleeves; preserve the feet.
 const amount=smooth((-.15-y)/.25)*smooth((y+.86)/.09),left=smooth((x+.29)/.58),knee=smooth((-.22-y)/.36);
 for(let k=0;k<22;k++)field[k]*=1-amount;
 field[14]+=amount*left*(1-knee);field[15]+=amount*left*knee;
 field[18]+=amount*(1-left)*(1-knee);field[19]+=amount*(1-left)*knee;
 // Suppress arm leakage into the torso and satchel, without touching either sleeve.
 const central=smooth((.21-Math.abs(x))/.10)*smooth((.32-y)/.18);
 const bag=smooth((x-.135)/.08)*smooth((.32-x)/.06)*smooth((z-.11)/.09)*smooth((.10-y)/.13);
 const leak=Math.max(central,bag);
 let arm=0,non=0;for(let j=0;j<22;j++)if(j>=6&&j<=13)arm+=field[j];else non+=field[j];
 if(non>1e-7&&leak>0)for(let j=0;j<22;j++)field[j]*=j>=6&&j<=13?1-leak:1+arm*leak/non;
 const top=Array.from({length:22},(_,i)=>i).sort((a,b)=>field[b]-field[a]||a-b).slice(0,4),sum=top.reduce((a,j)=>a+field[j],0);
 return {indices:top,weights:top.map(j=>field[j]/sum),changed:amount>0||leak>0};
}
// A robe can bridge both legs, but its satchel must stay attached to the pelvis.
// Use a continuous longitudinal field below the waist; progressively narrow
// the lateral transition at the actual boot height. Staff pins are excluded
// by the caller. This corrects top-four influence discontinuities in the
// original torso and robe without editing the rest mesh.
export function apprenticeLocomotionWeights([x,y],indices,weights){
 const field=new Float64Array(22);for(let k=0;k<4;k++)field[indices[k]]+=weights[k];
 const leak=smooth((y+.18+.27)/.27),amount=smooth((-.17-y)/.25);
 let moved=0;for(let j=14;j<22;j++){const d=field[j]*leak;field[j]-=d;field[0]+=d;moved+=d;}
 if(amount>0){
  const spread=.32+(.07-.32)*smooth((-.70-y)/.20),left=smooth((x+spread)/(2*spread));
  const knee=smooth((-.26-y)/.36),ankle=smooth((-.72-y)/.14);
  for(let j=0;j<22;j++)field[j]*=1-amount;
  for(const [side,th,kn,ft] of [[left,14,15,16],[1-left,18,19,20]]){
   field[th]+=amount*side*(1-knee);field[kn]+=amount*side*knee*(1-ankle);field[ft]+=amount*side*knee*ankle;
  }
 }
 if(!moved&&!amount)return {indices:Array.from(indices),weights:Array.from(weights),changed:false};
 const top=Array.from({length:22},(_,i)=>i).sort((a,b)=>field[b]-field[a]||a-b).slice(0,4),sum=top.reduce((a,j)=>a+field[j],0);
 if(!(sum>0))throw Error('Invalid Apprentice locomotion weights');
 return {indices:top,weights:top.map(j=>field[j]/sum),changed:true};
}
export const apprenticeHeadAnchor=([,y])=>{const amount=smooth((y-.49)/.095);return amount>0?{joint:5,amount}:null;};
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const APPRENTICE_PROFILES=[
 {name:'ApprenticeIdle',duration:2.7,tracks:[t('Spine1',X,[0,.022,0,-.022,0]),t('Head',Y,[0,.035,0,-.035,0]),t('LeftForeArm',X,[0,.025,0,-.025,0])]},
 {name:'ApprenticeWalk',duration:1.2,tracks:[t('LeftUpLeg',X,[0,.22,0,-.22,0]),t('RightUpLeg',X,[0,-.22,0,.22,0]),t('LeftLeg',X,[0,.08,0,.02,0]),t('RightLeg',X,[0,.02,0,.08,0]),t('LeftArm',X,[0,-.055,0,.055,0]),t('Spine1',Y,[0,.02,0,-.02,0])]},
 {name:'ApprenticeRun',duration:.84,tracks:[t('LeftUpLeg',X,[0,.34,0,-.34,0]),t('RightUpLeg',X,[0,-.34,0,.34,0]),t('LeftLeg',X,[0,.13,0,.025,0]),t('RightLeg',X,[0,.025,0,.13,0]),t('LeftArm',X,[0,-.09,0,.09,0]),t('Spine1',X,[0,.025,0,.025,0])]},
 {name:'ApprenticeCast',duration:1.24,times:[0,.24,.56,.82,1],tracks:[t('Hips',Y,[0,-.10,.20,.055,0]),t('Spine1',Y,[0,-.06,.12,.03,0]),t('LeftArm',Z,[0,.16,.40,.10,0]),t('LeftForeArm',X,[0,-.20,-.50,-.10,0]),t('LeftHand',Y,[0,.08,.18,.04,0]),t('RightArm',X,[0,-.03,.045,.02,0]),t('Head',X,[0,-.03,.04,.01,0])]},
 {name:'ApprenticeCastLong',duration:2.15,times:[0,.30,.65,.87,1],tracks:[t('Hips',Y,[0,.095,-.19,-.04,0]),t('Spine1',X,[0,-.05,.11,.025,0]),t('LeftArm',X,[0,-.16,-.47,-.11,0]),t('LeftForeArm',Z,[0,.17,.34,.085,0]),t('LeftHand',Y,[0,-.07,-.18,-.03,0]),t('RightArm',X,[0,-.04,-.08,.025,0]),t('Head',Y,[0,.04,-.05,-.02,0])]},
 {name:'ApprenticeHit',duration:.54,tracks:[t('Spine1',X,[0,-.12,.04,0,0]),t('Head',X,[0,-.07,.03,0,0]),t('LeftArm',Z,[0,.06,.02,0,0])]}
];
