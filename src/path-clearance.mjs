// A segment is usable only when its full sampled extent satisfies the same
// land/collision predicate used by the moving agent.
export function routeSegmentClear(ax,az,bx,bz,valid,step=.25){
 if(![ax,az,bx,bz,step].every(Number.isFinite)||step<=0)return false;
 const count=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/step));
 for(let i=0;i<=count;i++){const t=i/count;if(!valid(ax+(bx-ax)*t,az+(bz-az)*t))return false;}
 return true;
}
