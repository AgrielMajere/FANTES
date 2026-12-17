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

// Fixed root-relative targets, chosen before the animation starts. The lattice
// maps the actual contact envelope; it does not choose a target at the impact.
// Coordinates are in game-model units. These are test dummies, not world enemies.
export function createClubTrial(){
 const targets=[];
 for(let x=-2;x<=2;x+=.5)for(let y=.5;y<=4.5;y+=.5)for(let z=-2.5;z<=2.5;z+=.5)
  targets.push({id:targets.length,center:[x,y,z],radius:.18,hp:100});
 targets.push({id:'far',center:[10,2,10],radius:.18,hp:100});
 return {targets,hits:new Set(),samples:0,damage:0,range:null};
}
export function applyClubTrial(trial,a,b,amount){
 if(!Number.isFinite(amount)||amount<=0||!vec(a?.center)||!vec(b?.center)||![a.radius,b.radius].every(r=>Number.isFinite(r)&&r>0))return 0;
 trial.samples++;
 let damage=0;
 for(const t of trial.targets){
  if(t.hp<=0||trial.hits.has(t.id)||!sweptClubContact(a,b,t))continue;
  const dealt=Math.min(amount,t.hp);t.hp-=dealt;damage+=dealt;trial.hits.add(t.id);
  const [x,y,z]=t.center,r=Math.hypot(x,z);
  const e=trial.range??{minHorizontal:r,maxHorizontal:r,minHeight:y,maxHeight:y,minForward:z,maxForward:z};
  trial.range={minHorizontal:Math.min(e.minHorizontal,r),maxHorizontal:Math.max(e.maxHorizontal,r),minHeight:Math.min(e.minHeight,y),maxHeight:Math.max(e.maxHeight,y),minForward:Math.min(e.minForward,z),maxForward:Math.max(e.maxForward,z)};
 }
 trial.damage+=damage;return damage;
}
export function summarizeClubTrial(trial){
 return {samples:trial.samples,contacts:trial.hits.size,damage:trial.damage,range:trial.range,farHp:trial.targets.find(t=>t.id==='far').hp,duplicateDamage:trial.targets.some(t=>t.hp<75),targetCount:trial.targets.length};
}
