import {LAKE,deepWater,waterLevel,heightAt} from './world.js';
export function mermaidWater(x,z){return Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r*1.13&&deepWater(x,z)&&[[-.3,0],[.3,0],[0,-.3],[0,.3]].every(([dx,dz])=>deepWater(x+dx,z+dz));}
export function mermaidSpawn(index){const base=index*Math.PI/3;for(const r of [.87,.82,.77,.72,.67,.62,.57,.52])for(const da of [0,.12,-.12,.24,-.24,.36,-.36]){const x=LAKE.x+Math.cos(base+da)*LAKE.r*r,z=LAKE.z+Math.sin(base+da)*LAKE.r*r;if(mermaidWater(x,z))return [x,z];}throw Error('No safe water spawn for mermaid '+index);}
export function monsterGround(m,x=m.x,z=m.z){return m.def?.aquatic?Math.max(heightAt(x,z),waterLevel(x,z)-(m.def.waterDraft??.72)):heightAt(x,z);}
export function stayInWater(x,z,nx,nz,sx,sz){if(!mermaidWater(x,z))return [sx,sz];const d=Math.hypot(nx-x,nz-z),n=Math.max(1,Math.ceil(d/.2));let a=x,b=z;for(let i=1;i<=n;i++){const px=x+(nx-x)*i/n,pz=z+(nz-z)*i/n;if(!mermaidWater(px,pz))break;a=px;b=pz;}return [a,b];}
