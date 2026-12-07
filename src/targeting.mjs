// Selection policy shared by click assistance, keyboard lock and auto-target.
export function validTarget(m,from,maxDistance=40){
 return !!m&&!m.dead&&!!m.fig&&m.fig.obj.visible!==false&&Number.isFinite(m.x)&&Number.isFinite(m.z)&&(m.x>2500)===(from.x>2500)&&Math.hypot(m.x-from.x,m.z-from.z)<=maxDistance;
}
export function nearbyTargets(monsters,from,maxDistance=24){
 return monsters.filter(m=>validTarget(m,from,maxDistance)).sort((a,b)=>((a.x-from.x)**2+(a.z-from.z)**2)-((b.x-from.x)**2+(b.z-from.z)**2)||a.i-b.i);
}
export function nextTarget(monsters,from,current,maxDistance=24){
 const list=nearbyTargets(monsters,from,maxDistance);
 return list.length?list[(list.indexOf(current)+1)%list.length]:null;
}
export function distanceToSegment(px,py,ax,ay,bx,by){
 const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;
 const t=l?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l)):0;
 return Math.hypot(px-ax-t*dx,py-ay-t*dy);
}
export function assistedTarget(candidates,x,y){
 let best=null,score=Infinity;
 for(const c of candidates){
  const dist=distanceToSegment(x,y,c.ax,c.ay,c.bx,c.by);
  if(dist>c.radius)continue;
  const s=dist/c.radius;
  if(s<score){score=s;best=c.target;}
 }
 return best;
}
export function chasePoint(from,target,range){
 const dx=target.x-from.x,dz=target.z-from.z,d=Math.hypot(dx,dz);
 if(d<=range||d===0)return null;
 const k=(d-range*.85)/d;return [from.x+dx*k,from.z+dz*k];
}
