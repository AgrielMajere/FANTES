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
