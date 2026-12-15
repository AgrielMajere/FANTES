// Static archive: off-screen itinerary changes, never visible teleportation.
export const MAGE_STOPS=Object.freeze([
 {x:118,z:-207,place:'Святилище Велеса · місце перепочинку'},
 {x:143,z:45,place:'Хутір Вербівка · західна дорога'},
 {x:155,z:-69,place:'Темний ліс · західна околиця'},
 {x:-130,z:-88,place:'Вовчі пагорби · південна стежка'}
]);
export const MAGE_TRAVEL_INTERVAL=240;
export const MAGE_HELP_CHANCE=.04;
export function createMageState(){return {stop:0,travel:0,cooldown:0,encounter:false,helps:0,visits:0};}
export function mageTravel(s,dt,from,hero,valid){
 s.travel=Math.min(MAGE_TRAVEL_INTERVAL,s.travel+Math.max(0,dt));
 if(s.travel<MAGE_TRAVEL_INTERVAL||Math.hypot(from.x-hero.x,from.z-hero.z)<90)return null;
 for(let k=1;k<MAGE_STOPS.length;k++){const i=(s.stop+k)%MAGE_STOPS.length,p=MAGE_STOPS[i];if(Math.hypot(p.x-hero.x,p.z-hero.z)<90||!valid(p))continue;s.stop=i;s.travel=0;s.visits++;return p;}
 return null;
}
export function mageHelp(s,dt,eligible,enemy,roll=Math.random){
 s.cooldown=Math.max(0,s.cooldown-Math.max(0,dt));
 if(!eligible||!enemy){s.encounter=false;return false;}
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
