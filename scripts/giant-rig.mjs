// Measured from the exact 17,801-point three-view source projection
// (artifact 17041032260). Depth and occluded joints remain anatomical estimates.
const PIXELS={
 Hips:[191,258,570],Spine:[190,234,568],Spine1:[187,210,566],Spine2:[187,181,565],Neck:[188,151,550],Head:[190,135,546],
 LeftShoulder:[221,160,567],LeftArm:[238,173,573],LeftForeArm:[257,218,576],LeftHand:[267,263,557],
 RightShoulder:[155,161,565],RightArm:[143,170,558],RightForeArm:[132,192,550],RightHand:[121,216,512],
 LeftUpLeg:[211,281,572],LeftLeg:[226,326,578],LeftFoot:[230,368,573],LeftToeBase:[236,381,546],
 RightUpLeg:[166,281,572],RightLeg:[160,326,578],RightFoot:[155,368,573],RightToeBase:[150,381,546]
};
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function giantLandmarks(bounds){
 const s=300/Math.max(...bounds.size);
 return Object.fromEntries(Object.entries(PIXELS).map(([n,[x,y,z]])=>[n,[bounds.center[0]+(x-180)/s,bounds.center[1]+(238-y)/s,bounds.center[2]+(540-z)/s]]));
}
// Two measured exposed weapon regions. The grip and shaft/body intersection
// are intentionally not declared fully rigid until a topology audit.
export function giantClubRegions(bounds,p){
 const s=300/Math.max(...bounds.size),x=180+(p[0]-bounds.center[0])*s,y=238-(p[1]-bounds.center[1])*s,z=540-(p[2]-bounds.center[2])*s;
 const shaftX=82+(295-y)*.51,shaftZ=461+(295-y)*.61;
 const lower=smooth((14-Math.hypot(x-shaftX,z-shaftZ))/4)*smooth((y-235)/12);
 const upper=smooth((133-y)/11)*smooth((z-575)/8)*smooth((192-x)/8)*smooth((x-139)/8);
 return {lower,upper};
}
export function giantClubAnchor(bounds,p){
 const {lower,upper}=giantClubRegions(bounds,p),amount=Math.max(lower,upper);
 return amount>0?{joint:13,amount}:null;
}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const GIANT_PROFILES=[
 {name:'GiantIdle',duration:3.1,tracks:[t('Spine1',X,[0,.025,0,-.025,0]),t('Head',Y,[0,.035,0,-.035,0])]},
 {name:'GiantWalk',duration:1.45,tracks:[t('LeftUpLeg',X,[0,.19,0,-.19,0]),t('RightUpLeg',X,[0,-.19,0,.19,0]),t('LeftLeg',X,[0,.06,0,.02,0]),t('RightLeg',X,[0,.02,0,.06,0]),t('LeftArm',X,[0,-.06,0,.06,0]),t('Spine1',Y,[0,-.025,0,.025,0])]},
 {name:'GiantRun',duration:.95,tracks:[t('LeftUpLeg',X,[0,.29,0,-.29,0]),t('RightUpLeg',X,[0,-.29,0,.29,0]),t('LeftLeg',X,[0,.11,0,.03,0]),t('RightLeg',X,[0,.03,0,.11,0]),t('LeftArm',X,[0,-.10,0,.10,0]),t('Spine1',Y,[0,-.04,0,.04,0])]},
 {name:'GiantSwing',duration:1.18,times:[0,.27,.53,.79,1],tracks:[t('Spine1',Y,[0,-.12,.17,.07,0]),t('RightArm',Y,[0,-.18,.27,.09,0]),t('RightForeArm',X,[0,-.09,.12,.04,0]),t('LeftArm',Y,[0,.06,-.08,0,0])]},
 {name:'GiantSlam',duration:1.85,times:[0,.37,.68,.87,1],tracks:[t('Spine1',X,[0,-.12,.19,.05,0]),t('RightArm',X,[0,-.20,.29,.08,0]),t('RightForeArm',X,[0,-.12,.16,.04,0]),t('Head',X,[0,-.05,.07,0,0]),t('LeftArm',X,[0,-.06,.09,0,0])]},
 {name:'GiantHit',duration:.64,tracks:[t('Spine1',X,[0,-.12,.04,0,0]),t('Head',X,[0,-.07,.02,0,0]),t('LeftArm',Z,[0,.05,.01,0,0])]}
];
export const scaledGiantProfile=(p,scale)=>({...p,tracks:p.tracks.map(t=>({...t,angles:t.angles.map(v=>v*scale)}))});


 // Recover useful motion without increasing every joint simultaneously.
 // A group is accepted only if the entire mesh passes the sampled audit.
export const GIANT_RECOVERY_GROUPS=Object.freeze({
 GiantRun:[['LeftUpLeg','RightUpLeg'],['LeftLeg','RightLeg'],['Spine1'],['LeftArm']],
 GiantSwing:[['RightArm'],['RightForeArm'],['Spine1'],['LeftArm']],
 GiantSlam:[['RightArm'],['RightForeArm'],['Spine1'],['Head'],['LeftArm']]
});
export function giantTrackProfile(profile,scales){
 if(scales.length!==profile.tracks.length||scales.some(s=>!Number.isFinite(s)||s<0||s>1))throw Error('Invalid giant track scales');
 return {...profile,tracks:profile.tracks.map((track,i)=>({...track,angles:track.angles.map(a=>a*scales[i])}))};
}
export function giantRecoveryCandidates(profile,scales,group){
 const indices=profile.tracks.flatMap((t,i)=>group.includes(t.joint)?[i]:[]);
 if(!indices.length)return [];
 return [1,.875,.75,.625,.5,.375].filter(s=>indices.every(i=>s>=scales[i])&&indices.some(i=>s>scales[i])).map(s=>scales.map((v,i)=>indices.includes(i)?s:v));
}

// Candidate reach refinement, not an increase in collision radius. Forward is
// +Z, inferred from the measured toe/head landmarks and engine convention.
export function giantStrikeCandidates(profile,{fine=false}={}){
 if(!['GiantSwing','GiantSlam'].includes(profile.name))return [];
 const slam=profile.name==='GiantSlam',out=[];
 for(const strength of (fine?[.0625,.125,.1875,.25,.375,.5,.75,1]:[.25,.5,.75,1]))for(const wristShare of (fine?[0,.175,.35,.7]:[.35,.7])){
  const extra=[
   t('Spine2',X,[0,-.035*strength,.22*strength,.045*strength,0]),
   t('RightShoulder',X,[0,-.08*strength,.38*strength,.07*strength,0]),
   t('RightHand',X,[0,-.06*strength*wristShare,(slam?.85:.65)*strength*wristShare,.08*strength*wristShare,0])
  ];
  out.push({...profile,tracks:[...profile.tracks.map(track=>({...track,angles:[...track.angles]})),...extra],reachStrength:strength,wristShare});
 }
 return out;
}
export function giantReachScore(point,height){
 if(!Array.isArray(point)||point.length!==3||!point.every(Number.isFinite)||!Number.isFinite(height)||height<=0)throw Error('Invalid reach sample');
 // Dimensionless score: prefer forward reach and lower strike height.
 // Never reward contact behind the character simply for radial distance.
 const [x,y,z]=point.map(v=>v/height);
 return z-.65*Math.max(0,y-.48)-.15*Math.abs(x);
}
