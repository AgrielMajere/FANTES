import {routeSegmentClear} from './path-clearance.mjs';
import {advancePath} from './movement.mjs';
// Travel uses collision-checked world routes; the original archive remains unrigged.
export const MAGE_STOPS=Object.freeze([
 {x:118,z:-207,place:'Святилище Велеса · місце перепочинку'},
 {x:143,z:45,place:'Хутір Вербівка · західна дорога'},
 {x:155,z:-69,place:'Темний ліс · західна околиця'},
 {x:-130,z:-88,place:'Вовчі пагорби · південна стежка'}
]);
export const MAGE_TRAVEL_INTERVAL=240;
export const MAGE_HELP_CHANCE=.04;
export const MAGE_ENCOUNTER_GRACE=3;
export function createMageState(){return {stop:0,travel:0,cooldown:0,encounter:false,encounterGap:0,helps:0,visits:0,journey:null,retry:0,stuck:0};}
export function mageTravel(s,dt,from,hero,valid,route,paused=false){
 const elapsed=Number.isFinite(dt)?Math.max(0,dt):0;
 from.moving=false;
 if(paused)return null;
 if(s.journey){
  const j=s.journey;
  const a={x:from.x,z:from.z,heading:from.heading,path:j.path,moving:false};
  const moved=advancePath(a,Math.min(elapsed,.25)*1.45,(x,z)=>valid({x,z})?[x,z]:[a.x,a.z]);
  from.x=a.x;from.z=a.z;from.heading=a.heading;from.moving=a.moving;
  s.stuck=moved>1e-6?0:s.stuck+elapsed;
  if(Math.hypot(from.x-j.goal.x,from.z-j.goal.z)<.05){s.stop=j.index;s.visits++;s.travel=0;s.journey=null;s.stuck=0;return j.goal;}
  if(!j.path.length||s.stuck>2){s.journey=null;s.retry=20;s.stuck=0;}
  return null;
 }
 s.travel=Math.min(MAGE_TRAVEL_INTERVAL,s.travel+elapsed);
 s.retry=Math.max(0,s.retry-elapsed);
 if(s.travel<MAGE_TRAVEL_INTERVAL||s.retry>0||Math.hypot(from.x-hero.x,from.z-hero.z)<8)return null;
 // Reject incomplete routes and every blocked/water segment; never fall back to teleporting.
 for(let k=1;k<MAGE_STOPS.length;k++){
  const i=(s.stop+k)%MAGE_STOPS.length,p=MAGE_STOPS[i];
  if(!valid(p))continue;
  const path=route(from,p);
  if(!Array.isArray(path)||!path.length||!path.every(q=>Array.isArray(q)&&q.length===2&&q.every(Number.isFinite)))continue;
  const last=path.at(-1);
  if(Math.hypot(last[0]-p.x,last[1]-p.z)>.05)continue;
  let x=from.x,z=from.z,clear=true;
  for(const [tx,tz] of path){
   if(!routeSegmentClear(x,z,tx,tz,(px,pz)=>valid({x:px,z:pz}))){clear=false;break;}
   if(!clear)break;x=tx;z=tz;
  }
  if(!clear)continue;
  s.journey={index:i,goal:p,path:path.map(q=>q.slice())};s.stuck=0;return null;
 }
 s.retry=20;return null;
}
export function mageHelp(s,dt,eligible,enemy,roll=Math.random){
 const elapsed=Number.isFinite(dt)?Math.max(0,dt):0;
 s.cooldown=Math.max(0,s.cooldown-elapsed);
 // A brief target/visibility change during a fight is not a new encounter.
 if(!eligible||!enemy){s.encounterGap=(s.encounterGap||0)+elapsed;if(s.encounterGap>=MAGE_ENCOUNTER_GRACE)s.encounter=false;return false;}
 s.encounterGap=0;
 if(s.encounter)return false;
 s.encounter=true;
 if(s.cooldown>0||roll()>=MAGE_HELP_CHANCE)return false;
 s.cooldown=300;s.helps++;return true;
}
export function mageDamage(hp,maxHp){return Math.max(0,Math.min(hp-1,Math.ceil(maxHp*.18),120));}

export function mageWardQuest(state,count){
 if(!state.mageHerbsDone)return {status:'locked'};
 if(state.mageWardDone)return {status:'done'};
 const items=[['ecto',2],['moonstone',1]];
 if(items.some(([id,n])=>count(id)<n))return {status:'missing'};
 return {status:'ready',items,gold:240};
}

// Shared production and test path: no damage on a failed roll, never lethal,
// and no spell effect if the selected enemy no longer has positive safe HP.
export function dispatchMageHelp(state,dt,eligible,enemy,deliver,roll=Math.random){
 const target=enemy&&Number.isFinite(enemy.hp)&&Number.isFinite(enemy.maxHp)&&enemy.hp>1?enemy:null;
 if(!mageHelp(state,dt,eligible,target,roll))return 0;
 const amount=mageDamage(target.hp,target.maxHp);
 if(amount>0)deliver(target,amount);
 return amount;
}
