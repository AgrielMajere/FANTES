// Travel a continuous distance budget along the route. Reaching an intermediate
// node must neither discard the rest of this frame nor trigger Idle.
export function advancePath(agent, distance, resolve=(x,z)=>[x,z]){
  let remaining=Math.max(0,distance), moved=0, guard=0;
  while(agent.path.length&&remaining>1e-8&&guard++<128){
    const [tx,tz]=agent.path[0], dx=tx-agent.x,dz=tz-agent.z,d=Math.hypot(dx,dz);
    if(d<1e-6){agent.path.shift();continue;}
    const step=Math.min(d,remaining,.20), x0=agent.x,z0=agent.z;
    const [x,z]=resolve(x0+dx/d*step,z0+dz/d*step);
    agent.x=x;agent.z=z;
    const actual=Math.hypot(x-x0,z-z0);
    if(actual>1e-6){agent.heading=Math.atan2(x-x0,z-z0);moved+=actual;}
    remaining-=step;
    if(Math.hypot(tx-x,tz-z)<1e-5){agent.path.shift();continue;}
    if(actual<1e-6)break;
  }
  agent.moving=moved>1e-6;
  if(!agent.path.length&&agent.onArrive){const cb=agent.onArrive;agent.onArrive=null;cb();}
  return moved;
}
export function advanceDirection(agent,dx,dz,distance,resolve){
  const len=Math.hypot(dx,dz);if(!len){agent.moving=false;return;}
  const x0=agent.x,z0=agent.z;let left=Math.max(0,distance);
  while(left>1e-8){const step=Math.min(left,.2);[agent.x,agent.z]=resolve(agent.x+dx/len*step,agent.z+dz/len*step);left-=step;}
  agent.moving=Math.hypot(agent.x-x0,agent.z-z0)>1e-6;
  if(agent.moving)agent.heading=Math.atan2(dx,dz);
}
export const smoothFactor=(dt,rate)=>1-Math.exp(-Math.max(0,dt)*rate);
