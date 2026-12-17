// Provisional collision volume fitted only to the exposed rigid weapon head.
// This is not a full mesh collision test and is not yet connected to game damage.
export const GIANT_CLUB_SOCKET='FANTES_GiantClubHead';
const vec=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export function fitClubHead(points,wrist){
 if(!vec(wrist)||points.length<8||!points.every(vec))throw Error('Insufficient rigid club head vertices');
 const center=[0,1,2].map(i=>points.reduce((s,p)=>s+p[i],0)/points.length);
 const radius=Math.max(...points.map(p=>dist(p,center)));
 if(!(radius>0)||!Number.isFinite(radius))throw Error('Degenerate club head');
 return {count:points.length,center,offset:center.map((v,i)=>v-wrist[i]),radius};
}
export function clubHeadQualified(r){
 return !!r&&Number.isInteger(r.count)&&r.count>=8&&r.count<=586&&vec(r.center)&&vec(r.offset)&&Number.isFinite(r.radius)&&r.radius>0;
}
export function sweptClubContact(a,b,target){
 if(!vec(a?.center)||!vec(b?.center)||!vec(target?.center)||![a.radius,b.radius,target.radius].every(r=>Number.isFinite(r)&&r>=0))return false;
 const delta=b.center.map((v,i)=>v-a.center[i]),len=delta.reduce((s,v)=>s+v*v,0);
 const q=len?Math.max(0,Math.min(1,delta.reduce((s,v,i)=>s+v*(target.center[i]-a.center[i]),0)/len)):0;
 const nearest=a.center.map((v,i)=>v+q*delta[i]);
 return dist(nearest,target.center)<=Math.max(a.radius,b.radius)+target.radius;
}
