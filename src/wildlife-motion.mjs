// Small, bounded escape motion for timid animals. Only applies to explicitly opted-in passive species.
export function wildlifeFlee(m,target,dt,walkable){
 if(!m.passive||!(m.def.skittish>0)||!target||m.provoked)return null;
 const dx=m.x-target.x,dz=m.z-target.z,d=Math.hypot(dx,dz);
 if(d>=m.def.skittish)return null;
 const angle=d>1e-5?Math.atan2(dz,dx):m.heading+Math.PI;
 const max=Math.max(3,m.wander+4),step=Math.min(.5,m.def.spd*dt);
 for(const turn of [0,.45,-.45,.9,-.9,1.4,-1.4]){const a=angle+turn,x=m.x+Math.cos(a)*step,z=m.z+Math.sin(a)*step;if(Math.hypot(x-m.sx,z-m.sz)>max||Math.hypot(x-target.x,z-target.z)<=d||!walkable(x,z))continue;return {x,z,heading:Math.atan2(x-m.x,z-m.z),moving:true};}
 return {x:m.x,z:m.z,heading:m.heading,moving:false};
}
