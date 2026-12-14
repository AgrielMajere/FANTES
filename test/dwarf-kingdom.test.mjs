import test from 'node:test';import assert from 'node:assert/strict';import {KINGDOM_SIZE,KINGDOM_DISTRICTS,kingdomRoute} from '../src/dwarf-kingdom.mjs';test('kingdom uses original large floor plan with six distinct districts',()=>{assert.deepEqual(KINGDOM_SIZE,{w:100,d:90});assert.equal(KINGDOM_DISTRICTS.length,6);assert.equal(new Set(KINGDOM_DISTRICTS.map(d=>d.id)).size,6);});test('click path detours around rectangular obstruction',()=>{const free=(x,z)=>Math.abs(x)>3||Math.abs(z)>5;const clear=(x,z,tx,tz)=>{for(let i=0;i<=100;i++){const a=i/100;if(!free(x+(tx-x)*a,z+(tz-z)*a))return false;}return true;};const start=[-10,0],end=[10,0],path=kingdomRoute(start,end,clear,free);assert.ok(path.length>1);assert.deepEqual(path.at(-1),end);let p=start;for(const q of path){assert.ok(clear(...p,...q));p=q;}});
import {MINE_SIZE,KINGDOM_LIFTS,MINE_NODES,MINE_RESPAWN_MS,mineReady,claimMine} from '../src/dwarf-kingdom.mjs';
test('mine floor has reciprocal lifts and eight unique accessible ore sites',()=>{assert.deepEqual(MINE_SIZE,{w:80,d:70});assert.equal(KINGDOM_LIFTS.dwarfkingdom.target,'dwarfmines');assert.equal(KINGDOM_LIFTS.dwarfmines.target,'dwarfkingdom');assert.equal(new Set(MINE_NODES.map(n=>n.id)).size,8);for(const n of MINE_NODES)assert.ok(Math.abs(n.x)<MINE_SIZE.w/2-2&&Math.abs(n.z)<MINE_SIZE.d/2-2);});
test('mining persists cooldown, never consumes a full inventory, and cannot duplicate rewards',()=>{const nodes={},items=[];let now=1000;assert.equal(claimMine(nodes,'iron-01',()=>false,now).reason,'full');assert.ok(mineReady(nodes,'iron-01',now));assert.equal(claimMine(nodes,'iron-01',i=>items.push(i),now).ok,true);assert.equal(claimMine(nodes,'iron-01',i=>items.push(i),now).reason,'cooldown');assert.equal(items.length,1);assert.equal(claimMine(nodes,'iron-01',i=>items.push(i),now+MINE_RESPAWN_MS).ok,true);assert.equal(items.length,2);});

import {liftApproach} from '../src/dwarf-kingdom.mjs';
test('lift selects shortest accessible approach and rejects blocked approaches',()=>{
 const h={x:5,z:38},link={x:5,z:32};
 const a=liftApproach(h,link,(x,z)=>z===34?[[x,z]]:[],()=>true);
 assert.deepEqual([a.x,a.z],[5,34]);assert.equal(a.dist,4);
 assert.equal(liftApproach(h,link,()=>[],()=>true),null);
 assert.equal(liftApproach(h,link,(x,z)=>[[x,z]],()=>false),null);
 const near=liftApproach({x:5,z:30},link,()=>[],()=>true);assert.equal(near.dist,0);
});
