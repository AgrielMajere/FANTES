// Conservative face partition of the exact dark-elf pilot.
// This is a diagnostic split, not a reconstructed unarmed character.
export const BLADE_REGIONS=Object.freeze(['Body','RightBladeOuter','LeftBladeOuter']);
export function analyzeBladeTopology(positions,indices){
 if(positions.length%3||indices.length%3||!indices.length)throw Error('Invalid triangle arrays');
 const vertices=positions.length/3,ids=new Uint32Array(vertices),unique=new Map(),points=[];
 for(let i=0;i<vertices;i++){
  const p=Array.from(positions.slice(i*3,i*3+3));if(!p.every(Number.isFinite))throw Error('Invalid position');
  const key=p.join(',');if(!unique.has(key)){unique.set(key,points.length);points.push(p);}ids[i]=unique.get(key);
 }
 const parent=points.map((_,i)=>i),find=(i)=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;},union=(a,b)=>{a=find(a);b=find(b);if(a!==b)parent[b]=a;};
 const edges=new Map(),parts=[[],[],[]],faces=[[],[],[]],labels=[];
 for(let i=0;i<indices.length;i+=3){
  const raw=Array.from(indices.slice(i,i+3));if(raw.some(v=>!Number.isInteger(v)||v<0||v>=vertices))throw Error('Invalid index');
  const [a,b,c]=raw.map(v=>ids[v]);if(new Set([a,b,c]).size!==3)throw Error('Degenerate welded triangle');
  const x=raw.reduce((s,v)=>s+positions[v*3],0)/3,y=raw.reduce((s,v)=>s+positions[v*3+1],0)/3;
  // Tight, visually inspected regions outside the fists. Exclude boots explicitly.
  const k=y>-.45&&x<-.38&&y<.01?1:y>-.45&&x>.35&&y<.08?2:0;
  parts[k].push(...raw);faces[k].push([a,b,c]);labels.push(k);
  union(a,b);union(b,c);
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
   const lo=Math.min(u,v),hi=Math.max(u,v),key=lo+':'+hi;
   if(!edges.has(key))edges.set(key,{a:lo,b:hi,labels:[]});edges.get(key).labels.push(k);
  }
 }
 const components=new Set(parent.map((_,i)=>find(i))).size;
 const bounds=(set)=>{const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(const i of set)for(let k=0;k<3;k++){min[k]=Math.min(min[k],points[i][k]);max[k]=Math.max(max[k],points[i][k]);}return set.size?{min,max}:null;};
 const regions=faces.map((group,k)=>{
  const used=new Set(group.flat()),adj=new Map([...used].map(v=>[v,[]]));
  for(const [a,b,c] of group){adj.get(a).push(b,c);adj.get(b).push(a,c);adj.get(c).push(a,b);}
  const seen=new Set();let count=0;for(const start of used){if(seen.has(start))continue;count++;const stack=[start];seen.add(start);while(stack.length)for(const v of adj.get(stack.pop()))if(!seen.has(v)){seen.add(v);stack.push(v);}}
  const seam=[...edges.values()].filter(e=>e.labels.includes(k)&&e.labels.some(l=>l!==k)),seamVertices=new Set(seam.flatMap(e=>[e.a,e.b]));
  const degree=new Map();for(const e of seam){degree.set(e.a,(degree.get(e.a)||0)+1);degree.set(e.b,(degree.get(e.b)||0)+1);}
  return {name:BLADE_REGIONS[k],triangles:group.length,weldedVertices:used.size,components:count,bounds:bounds(used),seamEdges:seam.length,seamBounds:bounds(seamVertices),seamClosed:seam.length>0&&[...degree.values()].every(n=>n===2)};
 });
 return {parts,labels,report:{vertices,weldedVertices:points.length,triangles:indices.length/3,components,nonManifoldEdges:[...edges.values()].filter(e=>e.labels.length!==2).length,regions}};
}
