// Deterministic perfect maze, 25 x 25 cells over an exact 200 x 200 m footprint.
export const MAZE_SIZE=25, MAZE_CELL=8, MAZE_WIDTH=MAZE_SIZE*MAZE_CELL, MAZE_START=(MAZE_SIZE-1)*MAZE_SIZE+Math.floor(MAZE_SIZE/2);
const point=i=>[(i%MAZE_SIZE+.5)*MAZE_CELL-MAZE_WIDTH/2,(Math.floor(i/MAZE_SIZE)+.5)*MAZE_CELL-MAZE_WIDTH/2];
export function mazePlan(seed=47291){
  const n=MAZE_SIZE,count=n*n,adj=Array.from({length:count},()=>[]),seen=new Set([MAZE_START]),stack=[MAZE_START];let s=seed>>>0;
  const random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  while(stack.length){const i=stack.at(-1),x=i%n,z=Math.floor(i/n),next=[[x-1,z],[x+1,z],[x,z-1],[x,z+1]].filter(([x,z])=>x>=0&&z>=0&&x<n&&z<n).map(([x,z])=>z*n+x).filter(j=>!seen.has(j));if(!next.length){stack.pop();continue;}const j=next[Math.floor(random()*next.length)];adj[i].push(j);adj[j].push(i);seen.add(j);stack.push(j);}
  const walls=[];for(let i=0;i<count;i++){const [x,z]=point(i);if(i%n<n-1&&!adj[i].includes(i+1))walls.push([x+MAZE_CELL/2,z,.46,MAZE_CELL+.46]);if(Math.floor(i/n)<n-1&&!adj[i].includes(i+n))walls.push([x,z+MAZE_CELL/2,MAZE_CELL+.46,.46]);}
  const q=[MAZE_START],dist=new Map([[MAZE_START,0]]);for(let k=0;k<q.length;k++)for(const j of adj[q[k]])if(!dist.has(j)){dist.set(j,dist.get(q[k])+1);q.push(j);}
  const goal=q.at(-1);return {adj,walls,goal,goalPoint:point(goal),startPoint:point(MAZE_START),distance:dist.get(goal)};
}
const index=v=>Math.max(0,Math.min(MAZE_SIZE-1,Math.floor((v+MAZE_WIDTH/2)/MAZE_CELL)));
const cell=(x,z)=>index(z)*MAZE_SIZE+index(x);
export function mazeRoute(plan,x,z,tx,tz){const a=cell(x,z),b=cell(tx,tz),prev=new Map([[a,-1]]),q=[a];for(let k=0;k<q.length&&!prev.has(b);k++)for(const j of plan.adj[q[k]])if(!prev.has(j)){prev.set(j,q[k]);q.push(j);}if(!prev.has(b))return [];const path=[];for(let j=b;j!==-1;j=prev.get(j))path.push(point(j));return path.reverse();}

// Distributed along reachable corridors, with treasure in dead ends and a unique boss at the sanctuary.
export function mazeContent(plan){const q=[MAZE_START],dist=new Map([[MAZE_START,0]]);for(let i=0;i<q.length;i++)for(const j of plan.adj[q[i]])if(!dist.has(j)){dist.set(j,dist.get(q[i])+1);q.push(j);}const usable=q.filter(i=>dist.get(i)>5&&i!==plan.goal),deadEnds=usable.filter(i=>plan.adj[i].length===1);const chests=deadEnds.filter((_,i)=>i%Math.max(1,Math.floor(deadEnds.length/12))===0).slice(0,12);const early=q.filter(i=>dist.get(i)>=2&&dist.get(i)<=5&&i!==plan.goal).slice(0,3),free=usable.filter(i=>!chests.includes(i)),enemies=Array.from({length:48},(_,i)=>{const cell=i<early.length?early[i]:free[Math.floor((i-early.length)*free.length/(48-early.length))];return {id:'guard-'+i,cell,point:point(cell),type:i>=early.length&&i%4===0?'minotaur_w':'review_skeleton_warrior'};});enemies.push({id:'asterius',cell:plan.goal,point:plan.goalPoint,type:'minotaur'});return {enemies,chests:chests.map((cell,i)=>({id:'chest-'+i,cell,point:point(cell),gold:90+i*15})),boss:plan.goal};}


// Navigation is independent of rendering. Every segment is tested against the
// same expanded wall rectangles as physical movement.
export function mazeWalkable(plan,x,z,r=.46){
  if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>MAZE_WIDTH/2-r||Math.abs(z)>MAZE_WIDTH/2-r)return false;
  return !plan.walls.some(([a,b,w,d])=>Math.abs(x-a)<w/2+r-1e-7&&Math.abs(z-b)<d/2+r-1e-7);
}
export function mazeClearSegment(plan,x,z,tx,tz,r=.46){
  if(!mazeWalkable(plan,x,z,r)||!mazeWalkable(plan,tx,tz,r))return false;
  for(const [a,b,w,d] of plan.walls){
    let lo=0,hi=1;
    for(const [p,v,min,max] of [[x,tx-x,a-w/2-r,a+w/2+r],[z,tz-z,b-d/2-r,b+d/2+r]]){
      if(Math.abs(v)<1e-9){if(p<=min+1e-7||p>=max-1e-7){lo=2;break;}}
      else{const l=(min-p)/v,h=(max-p)/v;lo=Math.max(lo,Math.min(l,h));hi=Math.min(hi,Math.max(l,h));if(lo>=hi-1e-7)break;}
    }
    if(lo<hi-1e-7&&hi>1e-7&&lo<1-1e-7)return false;
  }
  return true;
}
export function mazeWalkTarget(plan,x,z,fromX,fromZ){
  const lim=MAZE_WIDTH/2-.55;x=Math.max(-lim,Math.min(lim,x));z=Math.max(-lim,Math.min(lim,z));
  if(mazeWalkable(plan,x,z,.55))return [x,z];
  let best=null,score=Infinity;
  for(let k=1;k<=10;k++){for(let i=0;i<24;i++){const a=i*Math.PI/12,tx=x+Math.cos(a)*k*.2,tz=z+Math.sin(a)*k*.2;if(!mazeWalkable(plan,tx,tz,.55))continue;const s=k*.2+(mazeClearSegment(plan,fromX,fromZ,tx,tz) ? 0 : .25)+Math.hypot(tx-fromX,tz-fromZ)*.0001;if(s<score){best=[tx,tz];score=s;}}if(best&&k*.2>score+.25)break;}
  return best||point(cell(x,z));
}
export function mazeWalkRoute(plan,x,z,tx,tz){
  [tx,tz]=mazeWalkTarget(plan,tx,tz,x,z);
  if(mazeClearSegment(plan,x,z,tx,tz))return [[tx,tz]];
  const nodes=mazeRoute(plan,x,z,tx,tz).concat([[tx,tz]]),route=[];let ax=x,az=z,i=0;
  while(i<nodes.length){let best=-1;for(let j=i;j<Math.min(nodes.length,i+18);j++){if(mazeClearSegment(plan,ax,az,...nodes[j]))best=j;}
    if(best<0)return [];
    const [nx,nz]=nodes[best];if(Math.hypot(nx-ax,nz-az)>1e-6)route.push([nx,nz]);ax=nx;az=nz;i=best+1;
  }
  return route;
}
export function mazeMove(plan,x,z,tx,tz){
  if(mazeClearSegment(plan,x,z,tx,tz))return [tx,tz];
  const a=mazeClearSegment(plan,x,z,tx,z),b=mazeClearSegment(plan,x,z,x,tz);
  if(a&&(!b||Math.abs(tx-x)>=Math.abs(tz-z)))return [tx,z];
  if(b)return [x,tz];return [x,z];
}
