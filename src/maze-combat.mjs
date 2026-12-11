// Independent strike timing with one damage event, regardless of animation callbacks.
export function canMazeStrike(h,m,r,clear){return !!m&&!m.dead&&!!m.inst&&Math.hypot(h.x-m.x,h.z-m.z)<=r+.4&&clear(h.x,h.z,m.x,m.z);}
export function startMazeStrike(s,{target,range,hero,clear,damage,animate,valid=()=>true,fraction=.42}){
 if(s.pendingBasic||!canMazeStrike(hero,target,range,clear))return false;
 let fired=false;const p={left:.45,target,hit(){if(fired)return false;fired=true;if(s.pendingBasic===p)s.pendingBasic=null;if(valid()&&!target.dead&&Math.hypot(hero.x-target.x,hero.z-target.z)<=range+.9&&clear(hero.x,hero.z,target.x,target.z)){damage(target);return true;}return false;},cancel(){fired=true;if(s.pendingBasic===p)s.pendingBasic=null;}};
 s.pendingBasic=p;try{const dur=animate(p.hit);p.left=Math.max(.05,Math.min(.95,(Number.isFinite(dur)&&dur>0?dur:.65)*fraction+.08));}catch(e){p.left=.35;console.warn('Maze animation unavailable',e);}return true;
}
export function tickMazeStrike(s,dt){const p=s.pendingBasic;if(!p)return false;p.left-=dt;return p.left<=0?p.hit():false;}
export function cancelMazeStrike(s){s.pendingBasic?.cancel();}
