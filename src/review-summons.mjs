import {advancePath} from './movement.mjs';
// Reviewed summon assets; original geometry retained.
export const REVIEW_SUMMONS = [
  {
    "id": "nm_review_puppet",
    "name": "Бойова маріонетка",
    "h": 1.74,
    "modelId": "grab3d-characters:stylized-mannequin:rigged",
    "asset": "review_c8fb7e86a77e7622fef4.glb",
    "sourcePath": "models/c8fb7e86a77e7622fef4.glb",
    "bytes": 11116976,
    "sha256": "c8fb7e86a77e7622fef4091c6c8532cce90245883b8a887ef22b9133558dc4fe",
    "gitBlobSha": "36e6b8b30780ee7541b3aff476b59e6fe43b6578",
    "sourceCommit": "60027d1a419507751e6f6a976da73c2c288b97b2",
    "license": "CC0-1.0",
    "origin": "https://grab3d.com/models/characters/stylized-mannequin/",
    "draftId": "3a6e4b24-091e-4119-bd63-cbb3bc75318f",
    "place": "Маг · навичка «Призов маріонетки» (4)"
  }
];
export const PUPPET_SKILL=Object.freeze({id:'puppet',n:'Призов маріонетки',i:'🪆',mp:26,cd:40,kind:'summon',dur:25,mult:.55,anim:'CastLong',summon:'puppet'});
export const PUPPET_ATTACK_INTERVAL=1.55;

export const MOON_FORM=Object.freeze({
  "id": "nm_review_moon_werewolf",
  "name": "Вовкулака Повного місяця",
  "h": 2.35,
  "modelId": "mint-creatures:werewolf-creature:model",
  "asset": "review_e49595d8b74672426260.glb",
  "sourcePath": "models/e49595d8b74672426260.glb",
  "bytes": 1618492,
  "sha256": "e49595d8b746724262601c5b69c1cac89ec8303fb84f1a9bbdcb11e5993a6a64",
  "gitBlobSha": "935cc82387b11723b0be7ba0496b4133e68d472d",
  "sourceCommit": "dac4da177af913f416a13122d591fcabdcd12da1",
  "license": "CC0-1.0",
  "origin": "https://mint.gg/free-3d-models/werewolf-creature",
  "draftId": "ea983d1f-3dbe-4873-9ca9-30256c829bb4",
  "place": "Маг · заклинання «Повний місяць» (5)",
  "procedural": "archive_werewolf"
});
export const MOON_SKILL=Object.freeze({id:'full_moon',n:'Повний місяць',i:'🌕',mp:35,cd:180,kind:'transform',dur:120,anim:'CastLong'});
export const MOON_COMBAT=Object.freeze({type:'melee',range:2.4,atk:['Attack1H']});
export function moonRemaining(left,dt,valid=true){return valid?Math.max(0,left-Math.max(0,dt)):0;}

// Collision-aware companion movement with bounded route recalculation.
export function companionLineClear(from,to,free){
 const dx=to.x-from.x,dz=to.z-from.z,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.08));
 for(let i=1;i<=n;i++)if(!free(from.x+dx*i/n,from.z+dz*i/n))return false;
 return true;
}
export function moveCompanion(a,to,dt,speed,free,findPath){
 const elapsed=Number.isFinite(dt)?Math.max(0,dt):0;
 a.routeCooldown=Math.max(0,(a.routeCooldown||0)-elapsed);
 a.moving=false;
 if(!Number.isFinite(to.x)||!Number.isFinite(to.z))return false;
 if(Math.hypot(to.x-a.x,to.z-a.z)<1e-5){a.path=[];a.routeGoal=null;return false;}
 // Keep an established detour until its waypoints are reached. A coarse
 // line-of-sight shortcut near a convex corner can strand the companion.
 const detour=!!a.routeGoal&&!!a.path?.length;
 if(!detour&&companionLineClear(a,to,free)){a.path=[[to.x,to.z]];a.routeGoal=null;}
 else if(a.routeCooldown<=0&&(!detour||Math.hypot(to.x-a.routeGoal.x,to.z-a.routeGoal.z)>1.5)){
  a.routeCooldown=.65;
  const path=findPath(a.x,a.z,to.x,to.z);
  const points=Array.isArray(path)&&path.every(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite))?path:[];
  a.path=[];let from={x:a.x,z:a.z};
  for(const [x,z] of points){
   if(!companionLineClear(from,{x,z},free))break;
   a.path.push([x,z]);from={x,z};
  }
  a.routeGoal=a.path.length?{x:to.x,z:to.z}:null;
 }
 if(!a.path?.length)return false;
 const moved=advancePath(a,elapsed*Math.max(0,speed),(x,z)=>companionLineClear(a,{x,z},free)?[x,z]:[a.x,a.z]);
 if(moved<1e-7||!a.path.length){a.path=[];a.routeGoal=null;}
 return moved>1e-7;
}
