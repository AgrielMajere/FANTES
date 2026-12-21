import test from 'node:test';
import assert from 'node:assert/strict';
import {stageCombatFixture} from '../scripts/combat-fixture.mjs';
function monster(i,x,z,opts={}){
 return {i,x,z,type:'test',hp:40,maxHp:40,def:{},dots:[],fig:{obj:{visible:true}},...opts};
}
async function world(monsters,npcs,fn){
 const prior=globalThis.window,agent={x:0,z:0},H={dead:false,queued:3,atkCd:0},loaded=[];
 const c={monsters,H,setTarget(){},fullHeal(){},isHost:()=>true,ensureFigure:async id=>{loaded.push(id);return true;}};
 const g={agent,npcs,combat:()=>c,pause(){},life:{inInterior:()=>false},town:{blocked:()=>false},teleport(x,z){Object.assign(agent,{x,z});},sim(){for(const m of monsters)m.fig.obj.visible=Math.hypot(m.x-agent.x,m.z-agent.z)<55&&!m.dead;}};
 globalThis.window={__gm:g};
 try{await fn({c,g,loaded});}finally{if(prior===undefined)delete globalThis.window;else globalThis.window=prior;}
}
test('fixture excludes monsters exposed to adventurers, ongoing damage or dormant encounters',async()=>{
 const mons=[monster(1,0,118),monster(2,100,118,{dots:[{}]}),monster(3,110,118,{dormant:true}),monster(4,120,118)];
 await world(mons,[{def:{adv:true},a:{x:0,z:118}}],async({c,loaded})=>{
  const f=await stageCombatFixture();assert.deepEqual(f.ids,[4]);assert.deepEqual(loaded,[4]);assert.equal(c.H.queued,null);assert.equal(c.H.atkCd,30);assert.equal(f.state[0].visible,true);
 });
});
test('fixture loads and checks a real pair after positioning, not while simulation is paused elsewhere',async()=>{
 const mons=[monster(1,100,118),monster(2,106,118),monster(3,0,118)];
 await world(mons,[{def:{adv:true},a:{x:0,z:118}}],async({loaded})=>{
  const f=await stageCombatFixture({count:2});assert.deepEqual(f.ids,[1,2]);assert.deepEqual(loaded,[1,2]);assert.ok(f.state.every(m=>m.visible&&m.dist<=16));
 });
});
test('fixture fails instead of pretending a selected dead monster is valid',async()=>{
 await world([monster(1,100,118,{dead:true}),monster(2,0,118)],[{def:{adv:true},a:{x:0,z:118}}],async()=>{
  await assert.rejects(stageCombatFixture(),/No live isolated combat fixture/);
 });
});
