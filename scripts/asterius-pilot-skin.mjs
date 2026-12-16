import {Quaternion,Vector3} from 'three';
// Calibrated from actual three-view vertex projection, artifact 17020637487.
// Front/side orthographic pixels: scale=300 / longest model dimension.
const PIXELS={
 Hips:[180,249,566],Spine:[180,225,566],Spine1:[180,200,566],Spine2:[180,174,560],Neck:[180,143,541],Head:[180,132,512],
 LeftShoulder:[218,158,566],LeftArm:[240,170,572],LeftForeArm:[259,217,568],LeftHand:[268,265,549],
 RightShoulder:[142,158,566],RightArm:[120,170,572],RightForeArm:[101,217,568],RightHand:[94,265,548],
 LeftUpLeg:[204,265,568],LeftLeg:[215,325,589],LeftFoot:[224,366,571],LeftToeBase:[226,382,553],
 RightUpLeg:[156,265,568],RightLeg:[145,325,589],RightFoot:[136,366,571],RightToeBase:[134,382,553]
};
export function asteriusLandmarks(bounds){
 const scale=300/Math.max(...bounds.size);
 return Object.fromEntries(Object.entries(PIXELS).map(([n,[x,y,s]])=>[n,[bounds.center[0]+(x-180)/scale,bounds.center[1]+(238-y)/scale,bounds.center[2]+(540-s)/scale]]));
}
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
// The right-hand axe is fused with the source surface. Protect the blade and
// shaft along their observed depth extent; smoothly blend at the grip.
// This is an experimental spatial mask, not a claim of separated equipment.
export function asteriusAxeMask(bounds,point){
 const scale=300/Math.max(...bounds.size),x=180+(point[0]-bounds.center[0])*scale,y=238-(point[1]-bounds.center[1])*scale,s=540-(point[2]-bounds.center[2])*scale;
 const band=smooth((20-Math.abs(x-94))/9)*smooth((y-230)/10)*smooth((325-y)/7);
 const away=smooth((Math.abs(s-548)-12)/20);
 const hand=smooth((y-244)/10)*smooth((284-y)/10);
 const amount=band*Math.max(away,hand);
 return amount>0?{hand:'RightHand',amount}:null;
}
const track=(joint,axis,angles)=>({joint,axis,angles});
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
// Independent boss profiles, not reused human animations. Conservative pilot
// amplitudes; never silently activate until audited and visually reviewed.
export const ASTERIUS_PROFILES=[
 {name:'AsteriusIdle',duration:2.4,tracks:[track('Spine1',X,[0,.025,0,-.025,0]),track('Head',Y,[0,.05,0,-.05,0])]},
 {name:'AsteriusWalk',duration:1.2,tracks:[track('LeftUpLeg',X,[0,.20,0,-.20,0]),track('RightUpLeg',X,[0,-.20,0,.20,0]),track('LeftLeg',X,[.04,.10,.04,0,.04]),track('RightLeg',X,[.04,0,.04,.10,.04]),track('LeftArm',X,[0,-.07,0,.07,0]),track('RightArm',X,[0,.07,0,-.07,0])]},
 {name:'AsteriusRun',duration:.78,tracks:[track('LeftUpLeg',X,[0,.28,0,-.28,0]),track('RightUpLeg',X,[0,-.28,0,.28,0]),track('LeftLeg',X,[.05,.12,.05,0,.05]),track('RightLeg',X,[.05,0,.05,.12,.05]),track('LeftArm',X,[0,-.10,0,.10,0]),track('RightArm',X,[0,.10,0,-.10,0])]},
 {name:'AsteriusAttack',duration:.85,times:[0,.23,.42,.7,1],tracks:[track('Spine1',Y,[0,-.10,.16,.05,0]),track('RightArm',Y,[0,-.16,.25,.08,0]),track('RightForeArm',X,[0,-.10,.14,.03,0]),track('LeftArm',Y,[0,.06,-.09,0,0])]},
 {name:'AsteriusSlam',duration:1.63,times:[0,.55,1.25/1.63,.9,1],tracks:[track('Spine1',X,[0,-.13,.18,.05,0]),track('RightArm',X,[0,-.22,.25,.07,0]),track('RightForeArm',X,[0,-.10,.15,.04,0]),track('Head',X,[0,-.05,.06,0,0]),track('LeftArm',X,[0,-.08,.10,0,0])]},
 {name:'AsteriusHit',duration:.54,tracks:[track('Spine1',X,[0,-.13,.04,0,0]),track('Head',X,[0,-.08,.03,0,0]),track('LeftArm',Z,[0,-.06,.02,0,0]),track('RightArm',Z,[0,.06,-.02,0,0])]}
];
export function addAsteriusAnimations(doc,bones,{profiles=ASTERIUS_PROFILES}={}){
 const buffer=doc.getRoot().listBuffers()[0];
 for(const p of profiles){
  const animation=doc.createAnimation(p.name);
  const input=doc.createAccessor(p.name+'-time').setType('SCALAR').setArray(new Float32Array((p.times||[0,.25,.5,.75,1]).map(x=>x*p.duration))).setBuffer(buffer);
  for(const t of p.tracks){
   const values=t.angles.flatMap(angle=>new Quaternion().setFromAxisAngle(new Vector3(...t.axis),angle).toArray());
   const output=doc.createAccessor(p.name+'-'+t.joint).setType('VEC4').setArray(new Float32Array(values)).setBuffer(buffer);
   const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
   animation.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(bones.get(t.joint)).setTargetPath('rotation').setSampler(sampler));
  }
 }
}

// Explicit source-calibrated axe-only anchors, away from the fused grip.
// Reference projection 17020637487; this does not certify the grip boundary.
export function asteriusRigidAnchor(bounds,point){
 const scale=300/Math.max(...bounds.size),x=180+(point[0]-bounds.center[0])*scale,y=238-(point[1]-bounds.center[1])*scale,s=540-(point[2]-bounds.center[2])*scale;
 const amount=smooth((12-Math.abs(x-94))/5)*smooth((y-225)/10)*smooth((326-y)/8)*Math.max(smooth((520-s)/12),smooth((s-580)/12));
 return amount>0?{joint:13,amount}:null;
}
export function asteriusRankFactor(bounds,point){const y=238-(point[1]-bounds.center[1])*300/Math.max(...bounds.size);return 1-.35*smooth((y-280)/20);}

// Periodic, monotone cubic interpolation of authored angles. Each interval
// stays inside the original angular envelope; tangents match at loop seam.
export function gaitAngle(values,t){
 const n=values.length-1,x=((t%1+1)%1)*n,i=Math.min(n-1,Math.floor(x)),u=x-i;
 const at=k=>values[(k%n+n)%n];
 const tangent=k=>{const a=at(k)-at(k-1),b=at(k+1)-at(k);return a*b<=0?0:2*a*b/(a+b);};
 const a=at(i),b=at(i+1),m0=tangent(i),m1=tangent(i+1);
 return (2*u**3-3*u*u+1)*a+(u**3-2*u*u+u)*m0+(-2*u**3+3*u*u)*b+(u**3-u*u)*m1;
}
export function gaitCandidate(profile,strength){
 const n=60,run=profile.name==='AsteriusRun',amp=run?1.2:1;
 const secondary=[
  {joint:'Hips',axis:[0,0,1],angles:[0,.018,0,-.018,0]},
  {joint:'Spine1',axis:[0,1,0],angles:[0,-.04,0,.04,0]},
  {joint:'Spine2',axis:[0,0,1],angles:[0,-.015,0,.015,0]},
  {joint:'Head',axis:[0,1,0],angles:[0,.018,0,-.018,0]},
  {joint:'LeftFoot',axis:[1,0,0],angles:[0,-.045,.025,.01,0]},
  {joint:'RightFoot',axis:[1,0,0],angles:[.025,.01,0,-.045,.025]},
  {joint:'LeftForeArm',axis:[1,0,0],angles:[0,.035,0,-.035,0]},
  {joint:'RightForeArm',axis:[1,0,0],angles:[0,-.025,0,.025,0]}
 ];
 return {...profile,times:Array.from({length:n+1},(_,i)=>i/n),tracks:[...profile.tracks,...secondary.map(t=>({...t,angles:t.angles.map(v=>v*amp*strength)}))].map(t=>({...t,angles:Array.from({length:n+1},(_,i)=>gaitAngle(t.angles,i/n))}))};
}

// Nonperiodic monotone Hermite interpolation. The original windup and
// impact times are retained exactly, even between uniform sampling points.
export function strikeAngle(times,values,t){
 if(t<=times[0])return values[0];if(t>=times.at(-1))return values.at(-1);
 let i=0;while(i<times.length-2&&times[i+1]<t)i++;
 const h=times[i+1]-times[i],u=(t-times[i])/h;
 const slope=k=>(values[k+1]-values[k])/(times[k+1]-times[k]);
 const tangent=k=>{if(k===0||k===values.length-1)return 0;const a=slope(k-1),b=slope(k);return a*b<=0?0:2*a*b/(a+b);};
 const a=values[i],b=values[i+1],m0=h*tangent(i),m1=h*tangent(i+1);
 // Nonuniform intervals: bound the interpolation to the authored envelope.
 return Math.max(Math.min(a,b),Math.min(Math.max(a,b),(2*u**3-3*u*u+1)*a+(u**3-2*u*u+u)*m0+(-2*u**3+3*u*u)*b+(u**3-u*u)*m1));
}
export function strikeCandidate(profile,strength){
 if(!['AsteriusAttack','AsteriusSlam','AsteriusHit'].includes(profile.name)||strength<1||!Number.isFinite(strength))throw Error('Invalid strike profile');
 const slam=profile.name==='AsteriusSlam',hit=profile.name==='AsteriusHit';
 const authored=profile.times||[0,.25,.5,.75,1];
 const times=[...new Set([...authored,...Array.from({length:61},(_,i)=>i/60)])].sort((a,b)=>a-b).filter((t,i,all)=>i===0||t-all[i-1]>1e-7||authored.includes(t));
 // Remove near-identical samples in favor of the exact authored key.
 const keys=times.filter((t,i)=>i===times.length-1||times[i+1]-t>1e-7||authored.includes(t));
 const extra=hit?[
  track('Spine2',X,[0,-.045,.025,0,0]),
  track('LeftForeArm',X,[0,.035,0,0,0]),track('RightForeArm',X,[0,.035,0,0,0])
 ]:slam?[
  track('Hips',X,[0,-.05,.075,.025,0]),track('Spine2',X,[0,-.09,.12,.035,0]),
  track('RightShoulder',Z,[0,-.08,.045,.015,0]),track('LeftForeArm',X,[0,-.08,.10,.025,0]),
  track('LeftLeg',X,[0,.035,.075,.025,0]),track('RightLeg',X,[0,.035,.075,.025,0])
 ]:[
  track('Hips',Y,[0,-.045,.075,.02,0]),track('Spine2',Y,[0,-.075,.12,.035,0]),
  track('RightShoulder',Y,[0,-.085,.10,.025,0]),track('LeftForeArm',X,[0,-.055,.08,.025,0]),
  track('Head',Y,[0,.035,-.05,-.015,0])
 ];
 return {...profile,times:keys,tracks:[...profile.tracks.map(t=>({...t,angles:t.angles.map(v=>v*strength)})),...extra.map(t=>({...t,angles:t.angles.map(v=>v*(strength-1))}))].map(t=>({...t,angles:keys.map(p=>strikeAngle(authored,t.angles,p))}))};
}
