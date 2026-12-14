export const KINGDOM_SIZE=Object.freeze({w:100,d:90});
export const KINGDOM_DISTRICTS=Object.freeze([
{id:'gate',n:'Брамна площа',x:0,z:35},
{id:'market',n:'Торговий квартал',x:-26,z:19},
{id:'homes',n:'Житловий квартал',x:26,z:19},
{id:'forge',n:'Квартал кузень',x:-26,z:-16},
{id:'mines',n:'Шахтний двір',x:26,z:-16},
{id:'council',n:'Зала Ради',x:0,z:-35}
]);
export function kingdomRoute(from,to,clear,free,w=100,d=90){
 if(clear(...from,...to))return [to];
 const step=2,cols=Math.floor((w-2)/step)+1,rows=Math.floor((d-2)/step)+1,ox=-w/2+1,oz=-d/2+1;
 const point=i=>[ox+(i%cols)*step,oz+Math.floor(i/cols)*step];
 const nearest=p=>{let best=-1,bd=Infinity;for(let i=0;i<cols*rows;i++){const q=point(i),dist=Math.hypot(q[0]-p[0],q[1]-p[1]);if(dist<bd&&dist<=6&&free(...q)&&clear(...p,...q)){best=i;bd=dist;}}return best;};
 const start=nearest(from),goal=nearest(to);if(start<0||goal<0)return [];
 const prev=new Int32Array(cols*rows);prev.fill(-2);prev[start]=-1;const queue=[start];
 for(let k=0;k<queue.length&&prev[goal]===-2;k++){const i=queue[k],x=i%cols,z=Math.floor(i/cols),p=point(i);for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const nx=x+dx,nz=z+dz,j=nz*cols+nx;if(nx<0||nx>=cols||nz<0||nz>=rows||prev[j]!==-2)continue;const q=point(j);if(!free(...q)||!clear(...p,...q))continue;prev[j]=i;queue.push(j);}}
 if(prev[goal]===-2)return [];const raw=[to];for(let i=goal;i>=0;i=prev[i])raw.push(point(i));raw.reverse();const out=[];let p=from,k=0;while(k<raw.length){let j=raw.length-1;while(j>k&&!clear(...p,...raw[j]))j--;if(!clear(...p,...raw[j]))return [];p=raw[j];out.push(p);k=j+1;}return out;
}

export const MINE_SIZE=Object.freeze({w:80,d:70});
export const KINGDOM_LIFTS=Object.freeze({
 dwarfkingdom:{id:'lift-down',target:'dwarfmines',x:5,z:32,spawn:[5,29.6]},
 dwarfmines:{id:'lift-up',target:'dwarfkingdom',x:0,z:33.5,spawn:[0,29.6]}
});
export const MINE_NODES=Object.freeze([
 {id:'iron-01',x:5,z:26,item:'ore',q:1},{id:'iron-02',x:-22,z:18,item:'ore',q:1},
 {id:'iron-03',x:24,z:15,item:'ore',q:1},{id:'iron-04',x:-24,z:-5,item:'ore',q:1},
 {id:'iron-05',x:22,z:-8,item:'ore',q:1},{id:'iron-06',x:-25,z:-25,item:'ore',q:1},
 {id:'iron-07',x:25,z:-23,item:'ore',q:1},{id:'iron-08',x:3,z:-26,item:'ore',q:1}
]);
export const MINE_RESPAWN_MS=600000;
export function mineReady(nodes,id,now=Date.now()){return !Number.isFinite(nodes[id])||nodes[id]<=now;}
export function claimMine(nodes,id,add,now=Date.now()){
 const node=MINE_NODES.find(n=>n.id===id);if(!node)return {ok:false,reason:'unknown'};
 if(!mineReady(nodes,id,now))return {ok:false,reason:'cooldown'};
 if(!add({k:'mat',id:node.item,q:node.q}))return {ok:false,reason:'full'};
 nodes[id]=now+MINE_RESPAWN_MS;return {ok:true,item:node.item,q:node.q};
}

 // Select a walkable approach on either side of the lift, never through its pillars.
export function liftApproach(hero,link,routeTo,clear){
 const candidates=[[link.x,link.z-2],[link.x,link.z+2],[link.x-.65,link.z-2],[link.x+.65,link.z-2]];
 let best=null;
 for(const [x,z] of candidates){
  const close=Math.hypot(hero.x-x,hero.z-z)<.15;
  const route=close?[]:routeTo(x,z);
  if(!close&&(!route||!route.length))continue;
  const last=route?.at(-1)||[hero.x,hero.z];
  if(Math.hypot(last[0]-x,last[1]-z)>.15||!clear(x,z,link.x,link.z))continue;
  let dist=0,p=[hero.x,hero.z];for(const q of route||[]){dist+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q;}
  if(!best||dist<best.dist)best={x,z,route:route||[],dist};
 }
 return best;
}
