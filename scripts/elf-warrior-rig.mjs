// Provisional anatomical landmarks on the exact 36x48 occupancy projections
// from job 154604296389. Covered joints and depth remain estimates.
const grid={
 Hips:[21.5,25,18.5],Spine:[21.5,21,18.4],Spine1:[21.5,17,18.3],Spine2:[21.5,12,18.1],Neck:[21.5,7,18],Head:[21.5,3.5,18.5],
 LeftShoulder:[25.5,9,18],LeftArm:[26.5,13,18],LeftForeArm:[27,19,17.5],LeftHand:[28,24,17],
 RightShoulder:[17,9,18],RightArm:[16,14,17],RightForeArm:[14.5,20,15],RightHand:[12.5,25,13],
 LeftUpLeg:[24.5,28,19],LeftLeg:[25,37,19.5],LeftFoot:[25.5,45,19],LeftToeBase:[26,47,22],
 RightUpLeg:[18.5,28,18],RightLeg:[18,37,17],RightFoot:[17,45,18],RightToeBase:[16.5,47,21]
};
export function elfWarriorLandmarks(b){
 const s=b.size[1]/47;
 return Object.fromEntries(Object.entries(grid).map(([n,[x,y,z]])=>[n,[b.center[0]+(x-17.5)*s,b.max[1]-y*s,b.center[2]+(z-17.5)*s]]));
}
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// Only the exposed diagonal narrow strip below the inferred grip. It is
// a provisional weapon mask, not an independently separated sword mesh.
export function elfWarriorBladeAnchor(b,p){
 const s=47/b.size[1],x=17.5+(p[0]-b.center[0])*s,y=(b.max[1]-p[1])*s,z=17.5+(p[2]-b.center[2])*s;
 const center=12.5-(y-25)*.62;
 // Actual failed-edge coordinates 132/135 from job 154607130916
 // place the exposed blade at positive Z, not the negative-Z silhouette.
 const amount=smooth((2.3-Math.abs(x-center))/.8)*smooth((y-27)/4)*smooth((41-y)/2)*smooth((25.5-z)/1.2)*smooth((z-19.5)/1.6);
 return amount>0?{joint:13,amount}:null;
}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const ELF_WARRIOR_PROFILES=[
 {name:'ElfWarriorIdle',duration:2.7,tracks:[t('Spine1',X,[0,.025,0,-.025,0]),t('Head',Y,[0,.04,0,-.04,0])]},
 {name:'ElfWarriorWalk',duration:1.2,tracks:[t('LeftUpLeg',X,[0,.21,0,-.21,0]),t('RightUpLeg',X,[0,-.21,0,.21,0]),t('LeftLeg',X,[0,.08,0,.02,0]),t('RightLeg',X,[0,.02,0,.08,0]),t('LeftArm',X,[0,-.05,0,.05,0])]},
 {name:'ElfWarriorRun',duration:.82,tracks:[t('LeftUpLeg',X,[0,.31,0,-.31,0]),t('RightUpLeg',X,[0,-.31,0,.31,0]),t('LeftLeg',X,[0,.12,0,.03,0]),t('RightLeg',X,[0,.03,0,.12,0]),t('LeftArm',X,[0,-.09,0,.09,0])]},
 {name:'ElfWarriorSlash',duration:1.05,times:[0,.26,.54,.8,1],tracks:[t('Spine1',Y,[0,-.13,.22,.08,0]),t('RightArm',Y,[0,-.22,.37,.12,0]),t('RightForeArm',X,[0,-.10,.16,.05,0]),t('RightHand',Z,[0,-.05,.10,.03,0]),t('LeftArm',Y,[0,.07,-.09,0,0])]},
 {name:'ElfWarriorHeavy',duration:1.55,times:[0,.35,.65,.86,1],tracks:[t('Spine1',X,[0,-.11,.20,.06,0]),t('RightArm',X,[0,-.35,.48,.12,0]),t('RightForeArm',X,[0,-.15,.20,.05,0]),t('LeftArm',X,[0,-.09,.12,0,0])]},
 {name:'ElfWarriorHit',duration:.55,tracks:[t('Spine1',X,[0,-.12,.04,0,0]),t('Head',X,[0,-.08,.03,0,0]),t('LeftArm',Z,[0,.06,.02,0,0])]}
];
export function scaledElfWarriorProfile(p,s){if(!Number.isFinite(s)||s<=0||s>1)throw Error('Invalid scale');return {...p,tracks:p.tracks.map(t=>({...t,angles:t.angles.map(a=>a*s)}))};}

// Reduce arm-weight leakage into the central lower garment, without
// introducing a fifth influence or modifying the distant blade strip.
export function elfWarriorGarmentWeights(b,p,indices,weights){
 const x=(p[0]-b.center[0])/b.size[1],y=(p[1]-b.center[1])/b.size[1];
 const amount=smooth((.16-Math.abs(x))/.065)*smooth((-.08-y)/.09)*(1-(elfWarriorBladeAnchor(b,p)?.amount||0));
 const arm=j=>j>=6&&j<=13;
 let a=0,n=0;for(let k=0;k<4;k++){if(arm(indices[k]))a+=weights[k];else n+=weights[k];}
 if(amount<=0||a<=0||n<.05)return {weights:Array.from(weights),changed:false};
 return {weights:Array.from(weights,(w,k)=>w*(arm(indices[k])?1-amount:1+a*amount/n)),changed:true};
}
export function elfWarriorWeaponMotionQualified(c,height){
 return Number.isFinite(height)&&height>0&&!!c?.regionMotion&&Number.isFinite(c.regionMotion.peakDisplacement)&&c.regionMotion.peakDisplacement/height>=.10;
}

// Recover individual joint groups rather than suppressing an entire clip.
// Bilateral locomotion tracks must keep identical scale.
export const ELF_WARRIOR_RECOVERY_GROUPS=Object.freeze({
 ElfWarriorWalk:[['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['LeftArm']],
 ElfWarriorRun:[['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['LeftArm']],
 ElfWarriorSlash:[['RightArm'],['RightForeArm'],['RightHand'],['Spine1'],['LeftArm']],
 ElfWarriorHeavy:[['RightArm'],['RightForeArm'],['Spine1'],['LeftArm']]
});
export function elfWarriorTrackProfile(p,scales){
 if(scales.length!==p.tracks.length||scales.some(s=>!Number.isFinite(s)||s<=0||s>1))throw Error('Invalid track scale');
 return {...p,tracks:p.tracks.map((t,i)=>({...t,angles:t.angles.map(a=>a*scales[i])}))};
}
export function elfWarriorRecoveryCandidates(p,scales,group){
 const ids=p.tracks.flatMap((t,i)=>group.includes(t.joint)?[i]:[]);
 if(!ids.length)return [];
 return [1,.875,.75,.625,.5,.375,.25,.1875].filter(s=>ids.every(i=>s>=scales[i])&&ids.some(i=>s>scales[i])).map(s=>scales.map((v,i)=>ids.includes(i)?s:v));
}

// Small coordinated variations after the group recovery. Keep the original
// timing and avoid an artificial change in blade collision radius.
export function elfWarriorStrikeRefinements(p,scales){
 if(!['ElfWarriorSlash','ElfWarriorHeavy'].includes(p.name))return [];
 const base=elfWarriorTrackProfile(p,scales),out=[];
 const moving=new Set(['RightArm','RightForeArm','RightHand','Spine1']);
 for(const left of [1,.65]){
  for(const gain of [1.04,1.08,1.16]){
   out.push({...base,refinement:{left,gain},tracks:base.tracks.map(t=>({...t,angles:t.angles.map(a=>a*(moving.has(t.joint)?gain:t.joint==='LeftArm'?left:1))}))});
  }
 }
 // Isolate wrist rotation from other joints to avoid unnecessary body strain.
 for(const angle of [.035,.07,.12]){
  const tracks=base.tracks.map(t=>({...t,angles:[...t.angles]}));
  const wrist=tracks.find(t=>t.joint==='RightHand'),delta=[0,-angle*.5,angle,angle*.3,0];
  if(wrist)wrist.angles=wrist.angles.map((a,i)=>a+delta[i]);
  else tracks.push(t('RightHand',X,delta));
  out.push({...base,refinement:{wrist:angle},tracks});
 }
 if(p.name==='ElfWarriorSlash')for(const left of [.25,.45])for(const wristGain of [.035,.07,.10]){
  const tracks=base.tracks.map(t=>({...t,angles:t.angles.map((a,i)=>t.joint==='LeftArm'?a*left:t.joint==='RightHand'?a+[0,-wristGain*.5,wristGain,wristGain*.3,0][i]:a)}));
  out.push({...base,refinement:{left,wristGain},tracks});
 }
 return out;
}
