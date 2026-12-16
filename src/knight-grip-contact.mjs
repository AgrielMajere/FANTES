// Contact diagnostic for the explicit tapered octagonal procedural grip.
// Units are weapon-local metres. This samples vertices, not full triangle
// collisions; contact scores do not certify absence of mesh intersection.
const DIGITS=['Thumb','Index','Middle','Ring','Pinky'];
export function gripSignedGap(point,handle){
 const [x,y,z]=point,half=handle.length/2,t=Math.max(0,Math.min(1,(y+half)/handle.length));
 const radius=handle.bottom+(handle.top-handle.bottom)*t;
 const radial=Math.hypot(x,z);
 // Three.js CylinderGeometry has its first vertex on +Z.
 const sector=2*Math.PI/handle.segments,angle=Math.atan2(x,z);
 const mid=Math.floor(angle/sector)*sector+sector/2;
 const d=radial*Math.cos(angle-mid)-radius*Math.cos(sector/2);
 const axial=Math.abs(y)-half;
 return Math.hypot(Math.max(d,0),Math.max(axial,0))+Math.min(Math.max(d,axial),0);
}
export function measureGripContact(samples,handle,offset=[0,0,0]){
 const near=Object.fromEntries(DIGITS.map(d=>[d,Infinity]));let deepest=0,penetrating=0,sumDepth=0;
 for(const s of samples){
  const p=s.point.map((v,i)=>v-offset[i]),gap=gripSignedGap(p,handle);
  if(!Number.isFinite(gap))throw Error('Nonfinite grip gap');
  near[s.digit]=Math.min(near[s.digit],Math.abs(gap));
  const depth=Math.max(0,-gap);deepest=Math.max(deepest,depth);
  if(depth>.002){penetrating++;sumDepth+=depth;}
 }
 const digits=Object.entries(near).map(([digit,gap])=>({digit,gap:Number.isFinite(gap)?gap:null}));
 const score=digits.reduce((s,d)=>s+Math.min(.10,d.gap??.10),0)+deepest*3+sumDepth/Math.max(1,samples.length)*12;
 return {samples:samples.length,digits,contactDigits:digits.filter(d=>d.gap!==null&&d.gap<=.003).length,penetrating,deepest,score};
}
// Bounded, deterministic translation search. Keep blade orientation and socket
// unchanged; penalize displacement and reject any worse penetration or score.
export function optimizeGripContact(samples,handle){
 const baseline=measureGripContact(samples,handle);
 let best={offset:[0,0,0],...baseline};
 if(!samples.length||baseline.digits.some(d=>d.gap===null))return {baseline,best,applied:false};
 const values=[-.024,-.016,-.008,0,.008,.016,.024];
 for(const x of values)for(const y of [-.016,-.008,0,.008,.016])for(const z of values){
  const offset=[x,y,z],r=measureGripContact(samples,handle,offset);
  if(r.deepest>baseline.deepest+.0005||r.penetrating>baseline.penetrating)continue;
  const objective=r.score+.18*Math.hypot(...offset),old=best.score+.18*Math.hypot(...best.offset);
  if(objective<old-1e-7)best={offset,...r};
 }
 return {baseline,best,applied:best.offset.some(x=>x!==0)};
}
