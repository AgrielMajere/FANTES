import {sweptClubContact} from './giant-club-contact.mjs';
// Internal runtime appearance, not yet a selectable hero.
export const PILOT_ENGINE_BODY='nm_review_mint_dark_elf_engine_pilot';
export const PILOT_EQUIPMENT_BODY='nm_review_mint_dark_elf_equipment_pilot';
export const PILOT_NATIVE_CLIPS=Object.freeze({Idle:'PilotIdle',Walk:'PilotWalk',Run:'PilotRun',Attack1H:'PilotAttack',Slash:'PilotAttack',SlashH:'PilotAttack',Dual:'PilotAttack',Attack2H:'PilotPower',Cheer:'PilotCry',Spin:'PilotSpin',Hit:'PilotHit',HitB:'PilotHit',Death:'PilotDeath',DeathB:'PilotDeath'});
export const PILOT_ENGINE_ACTIONS=Object.freeze(['Idle','Walk','Run','Attack1H','Hit','Death','Attack2H','Cheer','Spin']);
export function pilotEngineController(inst,{actions=PILOT_ENGINE_ACTIONS,shots=['Attack1H','Hit','Death','Attack2H','Cheer','Spin'],impacts=['Attack1H','Attack2H','Spin'],fractions={}}={}){
 const state={action:'Idle',hits:0,completed:0,dead:false,elapsed:0,revision:0,duration:0,hitAt:null,club:null};
 return {state,select(name){
  if(!actions.includes(name))return false;
  // Test mode may explicitly reset a corpse. Fresh attacks cannot accidentally
  // interrupt a pending one-shot. Start from a clean action and callback state.
  const revision=++state.revision;inst.resetPilotMotion();state.action=name;state.hits=0;state.completed=0;state.dead=false;state.elapsed=0;state.duration=0;state.hitAt=null;state.club=null;
  if(inst.clubHead&&impacts.includes(name)){const start=inst.clubHead();state.club={start,last:start,travel:0,impact:null,nearContact:false,farContact:false};}
  if(shots.includes(name)){
   const duration=inst.oneShot(name,{fade:0,hitAt:fractions[name]??.5,keep:name==='Death',back:'Idle',onHit:impacts.includes(name)?()=>{if(state.revision===revision&&state.hits===0){state.hits++;state.hitAt=state.elapsed;if(state.club){const hit=inst.clubHead();state.club.impact=hit;state.club.nearContact=sweptClubContact(state.club.last,hit,{center:hit.center,radius:.1});state.club.farContact=sweptClubContact(state.club.last,hit,{center:hit.center.map(x=>x+10),radius:.1});}}}:undefined,onDone:()=>{if(state.revision===revision&&state.completed===0){state.completed++;state.dead=name==='Death';}}});
   if(!(duration>0))return false;state.duration=duration;
  }else if(!inst.play(name,{fade:0,restart:true}))return false;
  return true;
 },tick(dt){state.elapsed+=dt;inst.update(dt,state.action==='Walk'||state.action==='Run');if(state.club&&!state.completed){const next=inst.clubHead();state.club.travel+=Math.hypot(...next.center.map((x,i)=>x-state.club.last.center[i]));state.club.last=next;}inst.tick?.(dt);}};
}
