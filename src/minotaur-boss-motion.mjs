// Dedicated rigid-body animation for the exact unrigged Mint minotaur.
export function minotaurPose(height,t,phase,moving,action,shot=null){
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const lerp=(a,b,u)=>a+(b-a)*smooth(u);
 const stride=moving?Math.sin(phase*(action==='Run'?6:4.5)):0;
 if(!shot)return {x:0,y:height*.008*Math.abs(stride),z:0,rx:.025*stride+(moving?0:.009*Math.sin(t*1.8)),ry:0,rz:.017*stride,opacity:1};
 const p=Math.max(0,Math.min(1,shot.progress));
 if(shot.name==='Death')return {x:0,y:0,z:0,rx:0,ry:0,rz:1.15*smooth(p),opacity:1-smooth(p)};
 if(shot.name==='Hit'){const r=Math.sin(Math.PI*p);return {x:0,y:0,z:-height*.018*r,rx:-.12*r,ry:0,rz:.035*r,opacity:1};}
 const hit=Math.max(.08,Math.min(.92,shot.hitFraction)),wind=hit*.55;
 let tilt,offset,yaw;
 if(p<wind){const u=p/wind;tilt=lerp(0,-.12,u);offset=lerp(0,-.025,u);yaw=lerp(0,-.10,u);}
 else if(p<hit){const u=(p-wind)/(hit-wind);tilt=lerp(-.12,.19,u);offset=lerp(-.025,.045,u);yaw=lerp(-.10,.13,u);}
 else{const u=(p-hit)/(1-hit);tilt=lerp(.19,0,u);offset=lerp(.045,0,u);yaw=lerp(.13,0,u);}
 return {x:0,y:0,z:height*offset,rx:tilt,ry:yaw,rz:0,opacity:1};
}
