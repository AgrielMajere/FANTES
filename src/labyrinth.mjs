// Deterministic perfect maze, with a single route between any two of 49 cells.
export const MAZE_SIZE=7, MAZE_CELL=4, MAZE_WIDTH=MAZE_SIZE*MAZE_CELL, MAZE_START=45;
const point=i=>[(i%MAZE_SIZE+.5)*MAZE_CELL-MAZE_WIDTH/2,(Math.floor(i/MAZE_SIZE)+.5)*MAZE_CELL-MAZE_WIDTH/2];
export function mazePlan(seed=47291){
  const n=MAZE_SIZE,count=n*n,adj=Array.from({length:count},()=>[]),seen=new Set([MAZE_START]),stack=[MAZE_START];let s=seed>>>0;
  const random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  while(stack.length){const i=stack.at(-1),x=i%n,z=Math.floor(i/n),next=[[x-1,z],[x+1,z],[x,z-1],[x,z+1]].filter(([x,z])=>x>=0&&z>=0&&x<n&&z<n).map(([x,z])=>z*n+x).filter(j=>!seen.has(j));if(!next.length){stack.pop();continue;}const j=next[Math.floor(random()*next.length)];adj[i].push(j);adj[j].push(i);seen.add(j);stack.push(j);}
  const walls=[];for(let i=0;i<count;i++){const [x,z]=point(i);if(i%n<n-1&&!adj[i].includes(i+1))walls.push([x+MAZE_CELL/2,z,.46,MAZE_CELL+.46]);if(Math.floor(i/n)<n-1&&!adj[i].includes(i+n))walls.push([x,z+MAZE_CELL/2,MAZE_CELL+.46,.46]);}
  const q=[MAZE_START],dist=new Map([[MAZE_START,0]]);for(let k=0;k<q.length;k++)for(const j of adj[q[k]])if(!dist.has(j)){dist.set(j,dist.get(q[k])+1);q.push(j);}
  const goal=q.at(-1);return {adj,walls,goal,goalPoint:point(goal),startPoint:point(MAZE_START),distance:dist.get(goal)};
}
const cell=(x,z)=>Math.max(0,Math.min(6,Math.floor((z+14)/4)))*7+Math.max(0,Math.min(6,Math.floor((x+14)/4)));
export function mazeRoute(plan,x,z,tx,tz){const a=cell(x,z),b=cell(tx,tz),prev=new Map([[a,-1]]),q=[a];for(let k=0;k<q.length&&!prev.has(b);k++)for(const j of plan.adj[q[k]])if(!prev.has(j)){prev.set(j,q[k]);q.push(j);}if(!prev.has(b))return [];const path=[];for(let j=b;j!==-1;j=prev.get(j))path.push(point(j));return path.reverse();}
