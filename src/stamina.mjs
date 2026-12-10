// Independent locomotion resource: rerouting never resets or drains it.
export const STAMINA_MAX=100, RUN_SECONDS=120, RUN_COST=STAMINA_MAX/RUN_SECONDS;
export const WALK_REGEN=5, IDLE_REGEN=10, RESTART_AT=25, RECOVERY_DELAY=1;
export function createStamina(){return {value:STAMINA_MAX,exhausted:false,delay:0};}
export function canRun(s){return !s.exhausted&&s.value>0;}
export function tickStamina(s,dt,{running=false,moving=false}={}){
  dt=Math.max(0,Number.isFinite(dt)?dt:0);
  if(running&&moving&&canRun(s)){
    s.value=Math.max(0,s.value-RUN_COST*dt);s.delay=RECOVERY_DELAY;
    if(s.value<=1e-8){s.value=0;s.exhausted=true;}
  }else{
    const recovery=Math.max(0,dt-s.delay);s.delay=Math.max(0,s.delay-dt);
    s.value=Math.min(STAMINA_MAX,s.value+recovery*(moving?WALK_REGEN:IDLE_REGEN));
    if(s.exhausted&&s.value>=RESTART_AT)s.exhausted=false;
  }
  return s;
}
