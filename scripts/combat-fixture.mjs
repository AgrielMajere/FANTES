// Playwright passes this function directly to page.evaluate. Select actual
// world monsters, never injected stand-ins or forced monster HP/visibility.
export async function stageCombatFixture({count=1,origin=[0,118]}={}){
 const g=window.__gm,c=g.combat();g.pause(true);
 if(!c.isHost()||g.life.inInterior()||c.H.dead)throw Error('Combat fixture needs a living hero in an isolated outdoor host world');
 c.setTarget(null);c.H.queued=null;c.H.atkCd=30;c.fullHeal();
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 // Adventurer NPCs use delayed real-time damage callbacks even while the
 // debug simulation is paused. Keep well outside their maximum 34m leash.
 const npcClear=m=>g.npcs.every(n=>!n.def.adv||distance(m,n.a)>70);
 const eligible=m=>!m.dead&&!m.dormant&&!m.eventId&&!m.passive&&!m.def.passive&&!m.def.aquatic&&!m.def.boss&&!m.horde&&m.x<2500&&Math.hypot(m.x,m.z)>75&&m.hp>0&&m.hp>=m.maxHp*.8&&!m.dots?.length&&npcClear(m);
 const candidates=c.monsters.filter(eligible).sort((a,b)=>Math.hypot(a.x-origin[0],a.z-origin[1])-Math.hypot(b.x-origin[0],b.z-origin[1])||a.i-b.i);
 const free=(x,z)=>Math.hypot(x,z)>70&&!g.town.blocked(x,z,.45);
 const clear=(m,x,z)=>{const d=Math.hypot(m.x-x,m.z-z);for(let r=.75;r<d;r+=.25){if(g.town.blocked(m.x+(x-m.x)*r/d,m.z+(z-m.z)*r/d,.35))return false;}return true;};
 const attempted=[];
 for(const a of candidates){
  const b=count===2?candidates.find(m=>m!==a&&distance(m,a)>2&&distance(m,a)<10):null;
  if(count===2&&!b)continue;
  const group=b?[a,b]:[a],center=b?{x:(a.x+b.x)/2,z:(a.z+b.z)/2}:a;
  let spot=null;
  for(let i=0;i<16;i++){
   const angle=i*Math.PI/8,x=center.x+Math.cos(angle)*4.5,z=center.z+Math.sin(angle)*4.5;
   if(free(x,z)&&group.every(m=>clear(m,x,z))){spot={x,z};break;}
  }
  if(!spot)continue;
  const loaded=await Promise.all(group.map(m=>c.ensureFigure(m.i)));
  if(!loaded.every(Boolean))continue;
  g.teleport(spot.x,spot.z);g.sim(2,1/30);
  const state=group.map(m=>({id:m.i,type:m.type,hp:m.hp,dead:m.dead,visible:m.fig?.obj.visible,dist:distance(m,g.agent),npcClear:npcClear(m)}));
  if(state.every(m=>!m.dead&&m.hp>0&&m.visible===true&&m.dist<=16&&m.npcClear)&&group.every(eligible))return {ids:group.map(m=>m.i),spot,state};
  attempted.push(state);
  if(attempted.length>=12)break;
 }
 throw Error('No live isolated combat fixture '+JSON.stringify({count,candidates:candidates.length,attempted}));
}
