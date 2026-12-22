// Mint vampire hunter: exact original crossbow/long coat, sourced and visually
// inspected from four orthographic views. Anatomical centres under clothing are estimated.
export const HUNTER_LANDMARKS=Object.freeze({
 Hips:[.13,.055,-.17],Spine:[.13,.19,-.17],Spine1:[.14,.33,-.17],Spine2:[.14,.48,-.18],Neck:[.14,.64,-.16],Head:[.14,.77,-.15],
 LeftShoulder:[.24,.58,-.18],LeftArm:[.36,.52,-.17],LeftForeArm:[.471,.27,-.15],LeftHand:[.527,.045,-.135],
 RightShoulder:[.025,.58,-.18],RightArm:[-.075,.52,-.17],RightForeArm:[-.174,.27,-.19],RightHand:[-.244,.02,-.115],
 LeftUpLeg:[.255,.01,-.16],LeftLeg:[.335,-.46,-.16],LeftFoot:[.380,-.83,-.18],LeftToeBase:[.395,-.925,-.045],
 RightUpLeg:[.01,.01,-.16],RightLeg:[-.035,-.46,-.16],RightFoot:[-.065,-.83,-.18],RightToeBase:[-.075,-.925,-.045]
});
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export const hunterCrossbowCore=([x,y,z])=>y>-.39&&y<.19&&(z>.12||z<-.465||(x<-.31&&z>.035));
const key=p=>p.map(x=>Math.round(x*1e5)).join(',');
export function hunterCrossbowPins(points,components){
 // Core occupies an empty part of the body silhouette. Include only indexed
 // surface islands reaching that core and within the measured vertical stock
 // and bow bounds; extend exact coincident UV seam duplicates.
 const pins=new Set(points.flatMap((p,i)=>hunterCrossbowCore(p)?[i]:[]));
 for(const c of components){
  const b=c.bounds;
  if(b.min[1]>-.40&&b.max[1]<.19&&c.vertices.some(i=>pins.has(i)))for(const i of c.vertices)pins.add(i);
 }
 const same=new Set([...pins].map(i=>key(points[i])));
 points.forEach((p,i)=>{if(same.has(key(p)))pins.add(i);});
 return pins;
}
// At the forward stock/bow junction, select only the upper central rail,
// never the wide limbs, dangling fitting or bowstring.
export function hunterBoltEmission(points,wrist){
 const rail=points.filter(([x,y,z])=>x>-.40&&x<-.33&&z>.32&&z<.39&&y>-.23&&y<-.14);
 if(!rail.length)throw Error('Hunter rail surface missing');
 const point=[0,1,2].map(i=>rail.reduce((sum,p)=>sum+p[i],0)/rail.length);
 return {point,count:rail.length,offset:point.map((x,i)=>x-wrist[i])};
}
export function hunterCoatWeights([x,y,z],indices,weights){
 // Only the coat below the hand, blending to the waist and the outer edge.
 const amount=smooth((-.065-y)/.15)*smooth((y+.77)/.12)*smooth((.10-z)/.09)*smooth((x+.255)/.10)*smooth((.555-x)/.11);
 const arm=j=>j>=6&&j<=13;
 let a=0,n=0;for(let k=0;k<4;k++){if(arm(indices[k]))a+=weights[k];else n+=weights[k];}if(!amount||!a||n<.05)return null;
 return Array.from(weights,(w,k)=>w*(arm(indices[k])?1-amount:1+a*amount/n));
}
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],t=(joint,axis,angles)=>({joint,axis,angles});
export const HUNTER_PROFILES=[
 {name:'HunterIdle',duration:2.5,tracks:[t('Spine1',X,[0,.024,0,-.024,0]),t('Head',Y,[0,.035,0,-.035,0]),t('LeftForeArm',X,[0,.025,0,-.025,0])]},
 {name:'HunterWalk',duration:1.14,tracks:[t('LeftUpLeg',X,[0,.26,0,-.26,0]),t('RightUpLeg',X,[0,-.26,0,.26,0]),t('LeftLeg',X,[0,.095,0,.035,0]),t('RightLeg',X,[0,.035,0,.095,0]),t('LeftArm',X,[0,-.08,0,.08,0]),t('Spine1',Y,[0,.025,0,-.025,0])]},
 {name:'HunterRun',duration:.78,tracks:[t('LeftUpLeg',X,[0,.40,0,-.40,0]),t('RightUpLeg',X,[0,-.40,0,.40,0]),t('LeftLeg',X,[0,.15,0,.035,0]),t('RightLeg',X,[0,.035,0,.15,0]),t('LeftArm',X,[0,-.13,0,.13,0]),t('Spine1',X,[0,.035,0,.035,0])]},
 {name:'HunterAim',duration:1.65,times:[0,.27,.60,.79,1],tracks:[t('Hips',Y,[0,-.05,-.18,-.10,0]),t('Spine1',Y,[0,-.07,-.16,-.08,0]),t('RightArm',X,[0,-.21,-.53,-.31,0]),t('RightForeArm',X,[0,-.25,-.48,-.26,0]),t('RightHand',X,[0,-.17,-.37,-.2,0]),t('LeftArm',X,[0,-.08,-.19,-.08,0])]},
 {name:'HunterShot',duration:1.15,times:[0,.39,.48,.74,1],tracks:[t('Hips',Y,[0,-.22,-.16,-.08,0]),t('Spine1',X,[0,.08,-.13,-.04,0]),t('RightArm',X,[0,-.53,-.42,-.24,0]),t('RightForeArm',X,[0,-.43,-.32,-.23,0]),t('RightHand',X,[0,-.33,-.20,-.13,0]),t('LeftArm',X,[0,-.18,-.12,-.06,0])]},
 {name:'HunterHit',duration:.57,tracks:[t('Spine1',X,[0,-.13,.04,0,0]),t('Head',X,[0,-.08,.025,0,0]),t('LeftArm',Z,[0,.06,.02,0,0])]}
];
