// Grip-adjacent cut fitted to textured orthographic views of the exact CC0 pilot.
// A connected face flood from each blade tip prevents accidental cuts into the body.
export const GRIP_CUTS=Object.freeze([
 Object.freeze({name:'RightBlade',side:-1,base:[-.34,.015,.02],tip:[-.65,-.32,-.29],offset:.04}),
 Object.freeze({name:'LeftBlade',side:1,base:[.245,.12,.045],tip:[.64,-.15,-.28],offset:-.04})
]);
export function splitAtGrips(positions,indices,cuts=GRIP_CUTS){
 if(positions.length%3||indices.length%3||!indices.length)throw Error('Invalid mesh');
 const unique=new Map(),weld=new Uint32Array(positions.length/3);
 for(let i=0;i<weld.length;i++){const p=Array.from(positions.slice(i*3,i*3+3));if(!p.every(Number.isFinite))throw Error('Invalid position');const key=p.join(',');if(!unique.has(key))unique.set(key,unique.size);weld[i]=unique.get(key);}
 const faces=[],centers=[],edges=new Map();
 for(let i=0;i<indices.length;i+=3){const f=Array.from(indices.slice(i,i+3));if(f.some(v=>!Number.isInteger(v)||v<0||v>=weld.length))throw Error('Invalid index');const w=f.map(v=>weld[v]);if(new Set(w).size!==3)throw Error('Degenerate triangle');const id=faces.length;faces.push(f);centers.push([0,1,2].map(k=>f.reduce((s,v)=>s+positions[v*3+k],0)/3));for(let j=0;j<3;j++){const a=w[j],b=w[(j+1)%3],key=Math.min(a,b)+':'+Math.max(a,b);if(!edges.has(key))edges.set(key,[]);edges.get(key).push(id);}}
 if([...edges.values()].some(e=>e.length!==2))throw Error('Expected closed manifold source');
 const neighbors=faces.map(()=>[]);for(const [a,b] of edges.values()){neighbors[a].push(b);neighbors[b].push(a);}
 const labels=new Uint8Array(faces.length);
 const components=(label)=>{const seen=new Set();let n=0;for(let i=0;i<faces.length;i++){if(labels[i]!==label||seen.has(i))continue;n++;seen.add(i);const q=[i];while(q.length)for(const j of neighbors[q.pop()])if(labels[j]===label&&!seen.has(j)){seen.add(j);q.push(j);}}return n;};
 cuts.forEach((s,k)=>{
  const d=s.tip.map((v,i)=>v-s.base[i]),len=Math.hypot(...d);if(!(len>0))throw Error('Invalid cut direction');
  const proj=centers.map(p=>p.reduce((v,x,i)=>v+(x-s.base[i])*d[i]/len,0)),eligible=centers.map((p,i)=>proj[i]>s.offset&&p[0]*s.side>.14&&p[1]>-.5&&p[1]<.32);
  let seed=-1;for(let i=0;i<proj.length;i++)if(eligible[i]&&(seed<0||proj[i]>proj[seed]))seed=i;if(seed<0)throw Error('Blade tip missing '+s.name);
  const seen=new Set([seed]),q=[seed];while(q.length)for(const j of neighbors[q.pop()])if(eligible[j]&&!seen.has(j)){seen.add(j);q.push(j);}
  for(const i of seen){if(labels[i])throw Error('Overlapping cuts');labels[i]=k+1;}
 });
 const parts=Array.from({length:cuts.length+1},()=>[]);faces.forEach((f,i)=>parts[labels[i]].push(...f));
 const seamEdges=parts.map((_,k)=>[...edges.values()].filter(([a,b])=>(labels[a]===k)!==(labels[b]===k)).length);
 const report=parts.map((p,i)=>({name:i===0?'BodyWithFusedGrips':cuts[i-1].name,triangles:p.length/3,components:components(i),seamEdges:seamEdges[i],vertices:new Set(p).size}));
 if(report.some(r=>r.components!==1||!r.seamEdges))throw Error('Cut disconnected a region '+JSON.stringify(report));
 return {parts,report};
}
