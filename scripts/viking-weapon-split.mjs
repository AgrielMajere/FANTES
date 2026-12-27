// Exact Female Viking Warrior pilot only. Coordinates are its original glTF
// rest mesh; texture is sampled at the face UV centroid to distinguish the
// brown blade from the tan cape where the original geometry is fused.
export function splitVikingWeapon(pos,indices,uv,data,info){
const unique=new Map(),weld=new Uint32Array(pos.length/3);for(let i=0;i<weld.length;i++){const key=Array.from(pos.slice(i*3,i*3+3)).join(',');if(!unique.has(key))unique.set(key,unique.size);weld[i]=unique.get(key);}
const faces=[],center=[],edges=new Map();for(let i=0;i<indices.length;i+=3){const f=Array.from(indices.slice(i,i+3)),v=f.map(i=>weld[i]),id=faces.length;faces.push(f);center.push([0,1,2].map(k=>f.reduce((a,i)=>a+pos[i*3+k],0)/3));for(let j=0;j<3;j++){const a=v[j],b=v[(j+1)%3],key=Math.min(a,b)+':'+Math.max(a,b);if(!edges.has(key))edges.set(key,[]);edges.get(key).push(id);}}
if([...edges.values()].some(x=>x.length!==2))throw Error('Unexpected source manifold');
const neighbors=faces.map(()=>[]);for(const v of edges.values())if(v.length===2){neighbors[v[0]].push(v[1]);neighbors[v[1]].push(v[0]);}

const colors=faces.map(f=>{const [u,v]=[0,1].map(k=>f.reduce((a,i)=>a+uv[i*2+k],0)/3);const x=Math.min(info.width-1,Math.max(0,Math.floor(u*info.width))),y=Math.min(info.height-1,Math.max(0,Math.floor(v*info.height)));return Array.from(data.subarray((y*info.width+x)*info.channels,(y*info.width+x)*info.channels+3));});
const candidate=center.map(([x,y,z])=>{const d=-z;return d>-.012&&y<-.06&&Math.abs(y+.080+.80*d)<.10&&Math.abs(x+.343+.085*d)<.075;});
// A source-specific broad candidate tube, then a texture-aware minimum cut.
const ids=[];candidate.forEach((v,i)=>{if(v)ids.push(i)});const map=new Map(ids.map((i,j)=>[i,j])),S=ids.length,T=S+1,graph=Array.from({length:T+1},()=>[]);
const edge=(u,v,c)=>{graph[u].push({v,c,rev:graph[v].length});graph[v].push({v:u,c:0,rev:graph[u].length-1});};
for(const i of ids){const [x,y,z]=center[i],d=-z,[r,g,b]=colors[i],j=map.get(i),v=Math.abs(y+.080+.80*d),h=Math.abs(x+.343+.085*d);
let score=(.065-v)*30+(.048-h)*35+((115-r)+(94-g))*.045;
if(d>.295)score=(.079-v)*60+(.060-h)*65;
if(d<.02)score-=4;
let bladeCost=Math.max(0,-score)*10,bodyCost=Math.max(0,score)*10;
if(d>.34&&v<.06&&h<.04)bodyCost+=1000;
edge(S,j,Math.round(bodyCost));edge(j,T,Math.round(bladeCost));
for(const n of neighbors[i])if(!map.has(n))edge(j,T,12);else if(i<n){edge(j,map.get(n),12);edge(map.get(n),j,12);}
}
let levels,ptr;function bfs(){levels=new Int32Array(graph.length).fill(-1);levels[S]=0;const q=[S];for(let k=0;k<q.length;k++)for(const e of graph[q[k]])if(e.c>0&&levels[e.v]<0){levels[e.v]=levels[q[k]]+1;q.push(e.v)}return levels[T]>=0;}
function dfs(u,f){if(u===T)return f;for(;ptr[u]<graph[u].length;ptr[u]++){const e=graph[u][ptr[u]];if(e.c&&levels[e.v]===levels[u]+1){const n=dfs(e.v,Math.min(f,e.c));if(n){e.c-=n;graph[e.v][e.rev].c+=n;return n;}}}return 0;}
while(bfs()){ptr=new Int32Array(graph.length);while(dfs(S,1e9));}
// Keep the connected blade and eliminate alternating labels around seam vertices.
const raw=new Set(ids.filter(i=>levels[map.get(i)]>=0));let seed=[...raw].sort((a,b)=>center[a][2]-center[b][2])[0];if(seed===undefined)throw Error('Missing blade seed');const selected=new Set([seed]),stack=[seed];while(stack.length)for(const n of neighbors[stack.pop()])if(raw.has(n)&&!selected.has(n)){selected.add(n);stack.push(n);}
const incident=Array.from({length:unique.size},()=>[]);faces.forEach((f,i)=>{for(const w of new Set(f.map(v=>weld[v])))incident[w].push(i)});
for(let pass=0;pass<20;pass++){let changes=0;for(const fs of incident){if(fs.length<4)continue;const yes=fs.filter(i=>selected.has(i)),no=fs.filter(i=>!selected.has(i));if(yes.length<2||no.length<2)continue;const groups=labels=>{let left=new Set(labels),groups=[];while(left.size){let seed=[...left][0],q=[seed];left.delete(seed);for(let k=0;k<q.length;k++)for(const n of neighbors[q[k]])if(left.delete(n))q.push(n);groups.push(q)}return groups.sort((a,b)=>a.length-b.length);};const yg=groups(yes),ng=groups(no);if(yg.length>1&&ng.length>1){if(yg[0].length<=ng[0].length)for(const f of yg[0])selected.delete(f);else for(const f of ng[0])selected.add(f);changes++;}}if(!changes)break;}
const parts=[[],[]];faces.forEach((f,i)=>parts[selected.has(i)?1:0].push(...f));return parts;
}
