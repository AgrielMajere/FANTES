// Western coast opens beyond the playable western edge.
export const SEA=Object.freeze({west:-650,east:-305,north:-30,south:150,level:0,playWest:-570,depth:30});
export const SEA_ZONE=Object.freeze({id:'western_sea',x:-450,z:60,r:94,n:'Західне море',rank:'морська акваторія'});
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
export function seaWeight(x,z){if(x<=-710||x>=SEA.east||z<=SEA.north||z>=SEA.south)return 0;return (1-smooth(-345,-305,x))*smooth(-710,-650,x)*smooth(-30,-4,z)*(1-smooth(124,150,z));}
export function seaTerrain(x,z,h){const w=seaWeight(x,z);if(w===0)return h;const bed=-SEA.depth+2*Math.sin(x*.055)*Math.cos(z*.07);return w===1?bed:h*(1-w)+bed*w;}
export function seaContains(x,z){return x>=SEA.playWest&&x<SEA.east&&z>SEA.north&&z<SEA.south;}
export const MARINE_SPAWNS=Object.freeze([
  {
    "type": "review_great_white_shark",
    "x": -426,
    "z": 45,
    "wander": 8,
    "passive": false,
    "length": 5,
    "draft": 4.5
  },
  {
    "type": "review_orca",
    "x": -475,
    "z": 80,
    "wander": 8,
    "passive": true,
    "length": 7,
    "draft": 6.2
  },
  {
    "type": "review_bottlenose_dolphin",
    "x": -389,
    "z": 71,
    "wander": 8,
    "passive": true,
    "length": 3,
    "draft": 2.8
  },
  {
    "type": "review_humpback_whale",
    "x": -526,
    "z": 40,
    "wander": 8,
    "passive": true,
    "length": 14,
    "draft": 12
  },
  {
    "type": "review_red_octopus",
    "x": -420,
    "z": 100,
    "wander": 2,
    "passive": true,
    "length": 6,
    "draft": 7
  },
  {
    "type": "review_plesiosaur",
    "x": -464,
    "z": 25,
    "wander": 8,
    "passive": false,
    "length": 5,
    "draft": 5
  },
  {
    "type": "review_sea_kraken",
    "x": -542,
    "z": 106,
    "wander": 4,
    "passive": false,
    "length": 18,
    "draft": 18
  }
]);
