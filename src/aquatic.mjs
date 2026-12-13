import {seaContains} from './marine-zone.mjs';
import {LAKE,deepWater,waterLevel,heightAt} from './world.js';
export function mermaidWater(x,z){return Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r*1.13&&deepWater(x,z)&&[[-.3,0],[.3,0],[0,-.3],[0,.3]].every(([dx,dz])=>deepWater(x+dx,z+dz));}
export function mermaidSpawn(index){const base=index*Math.PI/3;for(const r of [.87,.82,.77,.72,.67,.62,.57,.52])for(const da of [0,.12,-.12,.24,-.24,.36,-.36]){const x=LAKE.x+Math.cos(base+da)*LAKE.r*r,z=LAKE.z+Math.sin(base+da)*LAKE.r*r;if(mermaidWater(x,z))return [x,z];}throw Error('No safe water spawn for mermaid '+index);}
export function monsterGround(m,x=m.x,z=m.z){if(m.def?.aquatic&&m.def.waterBottom)return heightAt(x,z);return m.def?.aquatic?Math.max(heightAt(x,z),waterLevel(x,z)-(m.def.waterDraft??.72)):heightAt(x,z)+(m.def?.flightHeight||0);}
export function marineWater(x,z,draft=1){return seaContains(x,z)&&waterLevel(x,z)-heightAt(x,z)>=draft+1;}
export function aquaticWater(x,z,def={}){return def.marine?marineWater(x,z,def.waterDraft||1):mermaidWater(x,z);}
export function stayInWater(x,z,nx,nz,sx,sz,def={}){const ok=(a,b)=>aquaticWater(a,b,def);if(!ok(x,z))return [sx,sz];const d=Math.hypot(nx-x,nz-z),n=Math.max(1,Math.ceil(d/.2));let a=x,b=z;for(let i=1;i<=n;i++){const px=x+(nx-x)*i/n,pz=z+(nz-z)*i/n;if(!ok(px,pz))break;a=px;b=pz;}return [a,b];}

// Prefer shallower submerged locations, with the existing safe lake spawn as fallback.
export function reviewedWaterSpawn(index){const base=index*Math.PI/3;for(const r of [1.01,.98,.95,.92,.89,.86])for(const da of [0,.08,-.08,.16,-.16,.24,-.24]){const x=LAKE.x+Math.cos(base+da)*LAKE.r*r,z=LAKE.z+Math.sin(base+da)*LAKE.r*r;const depth=waterLevel(x,z)-heightAt(x,z);if(mermaidWater(x,z)&&depth>=.65&&depth<=1.8)return [x,z];}return mermaidSpawn(index);}
