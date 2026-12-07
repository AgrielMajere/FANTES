// One geometry budget for the entire forest, not one budget per species.
export function chooseFullTrees(candidates,{maxFull=8,maxTriangles=80000}={}){
 const selected=new Set();let triangles=0;
 const sorted=candidates.slice().sort((a,b)=>a.d2-b.d2||a.cost-b.cost);
 for(const item of sorted){
  if(selected.size>=maxFull)break;
  if(triangles+item.cost>maxTriangles)continue;
  selected.add(item.item);triangles+=item.cost;
 }
 return {selected,triangles};
}
export function spatialIndex(items,cell=32){
 const bins=new Map();
 for(const item of items){const key=Math.floor(item.p.x/cell)+','+Math.floor(item.p.z/cell);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(item);}
 return {near(x,z,r){const out=[];for(let i=Math.floor((x-r)/cell);i<=Math.floor((x+r)/cell);i++)for(let j=Math.floor((z-r)/cell);j<=Math.floor((z+r)/cell);j++){const a=bins.get(i+','+j);if(a)for(const t of a){const d2=(t.p.x-x)**2+(t.p.z-z)**2;if(d2<=r*r)out.push({item:t,d2});}}return out;}};
}
