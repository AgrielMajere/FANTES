import {Z,inWild,deepWater,roadDist,heightAt,landDist} from './world.js';
export const PREHISTORIC_HABITATS=[
  {
    "type": "review_brachiosaurus",
    "zone": "fenrir",
    "angle": 1.55,
    "clear": 10,
    "wander": 2,
    "passive": true,
    "count": 1
  },
  {
    "type": "review_stegosaurus",
    "zone": "fenrir",
    "angle": 3.1,
    "clear": 7,
    "wander": 3,
    "passive": true,
    "count": 1
  },
  {
    "type": "review_triceratops",
    "zone": "fenrir",
    "angle": 4.65,
    "clear": 7,
    "wander": 3,
    "passive": true,
    "count": 1
  },
  {
    "type": "review_t_rex",
    "zone": "titan",
    "angle": 0.2,
    "clear": 9,
    "wander": 4,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_realistic_t_rex",
    "zone": "titan",
    "angle": 4.65,
    "clear": 9,
    "wander": 4,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_spinosaurus",
    "zone": "slimes",
    "angle": 2,
    "clear": 9,
    "wander": 4,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_velociraptor",
    "zone": "slimes",
    "angle": 5.35,
    "clear": 3,
    "wander": 3,
    "passive": false,
    "count": 3
  },
  {
    "type": "review_chinese_dragon",
    "zone": "titan",
    "angle": 2.4,
    "clear": 9,
    "wander": 2,
    "passive": true,
    "count": 1
  },
  {
    "type": "review_crystal_dragon",
    "zone": "titan",
    "angle": 3.15,
    "clear": 9,
    "wander": 3,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_dragon",
    "zone": "titan",
    "angle": 0.95,
    "clear": 10,
    "wander": 3,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_griffin",
    "zone": "titan",
    "angle": 5.6,
    "clear": 6,
    "wander": 3,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_hydra",
    "zone": "slimes",
    "angle": 0.7,
    "clear": 9,
    "wander": 3,
    "passive": false,
    "count": 1
  },
  {
    "type": "review_pterodactyl",
    "zone": "fenrir",
    "angle": 0.1,
    "clear": 4,
    "wander": 2,
    "passive": true,
    "count": 1
  },
  {
    "type": "review_wyvern",
    "zone": "slimes",
    "angle": 3.55,
    "clear": 7,
    "wander": 3,
    "passive": false,
    "count": 1
  }
];
// Remote outer sectors, away from calamity bosses and main roads. No forced fallback onto invalid terrain.
export function prehistoricSpawns(existing=[]){const out=[];for(const c of PREHISTORIC_HABITATS){const z=Z(c.zone);let count=0;for(const da of [0,.12,-.12,.24,-.24,.36,-.36,.5,-.5,.65,-.65]){if(count>=c.count)break;for(const r of [76,84,92,68,100,60,108]){const x=z.x+Math.cos(c.angle+da)*r,p=z.z+Math.sin(c.angle+da)*r;const offsets=[[0,0],[-c.clear,0],[c.clear,0],[0,-c.clear],[0,c.clear],[-c.clear*.7,-c.clear*.7],[c.clear*.7,c.clear*.7],[-c.clear*.7,c.clear*.7],[c.clear*.7,-c.clear*.7]];if(!offsets.every(([dx,dz])=>inWild(x+dx,p+dz,3)&&!deepWater(x+dx,p+dz)&&landDist(x+dx,p+dz)>8)||roadDist(x,p)<c.clear+5)continue;const hs=offsets.map(([dx,dz])=>heightAt(x+dx,p+dz));if(Math.max(...hs)-Math.min(...hs)>Math.max(1.4,c.clear*.48))continue;if(existing.concat(out).some(s=>Math.hypot(x-s.x,p-s.z)<c.clear+6))continue;out.push({type:c.type,x,z:p,wander:c.wander,passive:c.passive});count++;break;}}}return out;}
