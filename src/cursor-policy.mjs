// Cursor types correspond to tiles in the supplied sprite.
export const CURSOR_KINDS=['default','melee','aim','magic','interact','loot','talk','trade','gather','open','blocked'];
const trade=s=>/^(shop|forge|merchant|trade)2?$/.test(s||'');
export function cursorKind(hit,{dead=false,registered=true,attack='melee',nodeReady=true}={}){
 if(dead)return 'blocked';
 if(!hit)return 'default';
 if(hit.mon)return !registered?'blocked':attack==='magic'?'magic':attack==='ranged'?'aim':'melee';
 if(hit.loot)return 'loot';
 if(hit.npc)return trade(hit.npc.def?.service||hit.npc.service)?(registered?'trade':'blocked'):'talk';
 if(hit.building){const b=hit.building,id=b.id||'';
  if(b.node)return nodeReady?'gather':'blocked';
  if(trade(id))return registered?'trade':'blocked';
  if(b.action||id==='board'||id.startsWith('way:'))return 'interact';
  return 'open';
 }
 return hit.exit?'open':hit.interact?'interact':'default';
}
