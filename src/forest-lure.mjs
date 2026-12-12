// One call per approach, with a separation threshold and a cooldown. No forced movement.
export const FOREST_LURE_CALL='Допоможи! Дитина плаче за деревами, на сході!';
export function createForestLure(){return {inside:false,cooldown:0,calls:0};}
export function tickForestLure(s,dt,distance,eligible){
 s.cooldown=Math.max(0,s.cooldown-Math.max(0,dt));
 if(distance>=18)s.inside=false;
 if(!eligible||distance>12||s.inside||s.cooldown>0)return false;
 s.inside=true;s.cooldown=45;s.calls++;return true;
}
