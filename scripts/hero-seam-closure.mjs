import {Vector2,Vector3,ShapeUtils} from 'three';
// Topological closure only; no attempt to invent missing anatomical surfaces.
export function meshEdges(positions,indices){
 const key=i=>Array.from(positions.slice(i*3,i*3+3)).join(',');
 const edges=new Map();
 for(let i=0;i<indices.length;i+=3){
  const f=Array.from(indices.slice(i,i+3));if(f.some(v=>!Number.isInteger(v)||v<0||3*v+2>=positions.length))throw Error('Invalid triangle');
  for(let j=0;j<3;j++){
   const a=f[j],b=f[(j+1)%3],ka=key(a),kb=key(b);
   if(ka===kb)throw Error('Degenerate edge');
   const k=ka<kb?ka+'|'+kb:kb+'|'+ka;
   if(!edges.has(k))edges.set(k,[]);
   edges.get(k).push({a,b,ka,kb});
  }
 }
 return [...edges.values()];
}
const edgeKey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const orient=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function simpleContour(poly){
 const eps=1e-12,sign=v=>v>eps?1:v< -eps?-1:0;
 const on=(a,b,c)=>Math.abs(orient(a,b,c))<=eps&&c.x>=Math.min(a.x,b.x)-eps&&c.x<=Math.max(a.x,b.x)+eps&&c.y>=Math.min(a.y,b.y)-eps&&c.y<=Math.max(a.y,b.y)+eps;
 for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length];if(a.distanceToSquared(b)<1e-18)return false;
  for(let j=i+1;j<poly.length;j++){
   if(j===i+1||(i===0&&j===poly.length-1))continue;
   const c=poly[j],d=poly[(j+1)%poly.length],o=[sign(orient(a,b,c)),sign(orient(a,b,d)),sign(orient(c,d,a)),sign(orient(c,d,b))];
   if(o[0]*o[1]<0&&o[2]*o[3]<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b))return false;
  }
 }
 return true;
}
// Dynamic programming triangulates a simple CCW polygon while explicitly
// excluding diagonals already present in the source surface. Earcut alone
// may choose a conflicting diagonal even when a valid partition exists.
export function constrainedCapTriangles(poly,forbidden=()=>false){
 const n=poly.length,eps=1e-12;
 if(n<3||!simpleContour(poly)||ShapeUtils.area(poly)<=eps)return null;
 const on=(a,b,c)=>Math.abs(orient(a,b,c))<=eps&&c.x>=Math.min(a.x,b.x)-eps&&c.x<=Math.max(a.x,b.x)+eps&&c.y>=Math.min(a.y,b.y)-eps&&c.y<=Math.max(a.y,b.y)+eps;
 const crosses=(a,b,c,d)=>{
  const o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b);
  return ((o1>eps&&o2< -eps||o1< -eps&&o2>eps)&&(o3>eps&&o4< -eps||o3< -eps&&o4>eps))||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);
 };
 const inside=(p)=>{let hit=false;for(let i=0,j=n-1;i<n;j=i++){
  const a=poly[j],b=poly[i];if(on(a,b,p))return false;
  if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }return hit;};
 const allowed=Array.from({length:n},()=>Array(n).fill(false));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  if(b===a+1||a===0&&b===n-1){allowed[a][b]=allowed[b][a]=true;continue;}
  if(forbidden(a,b))continue;
  const p=poly[a],q=poly[b];
  if(!inside({x:(p.x+q.x)/2,y:(p.y+q.y)/2}))continue;
  let ok=true;
  for(let i=0;i<n;i++){const j=(i+1)%n;
   if(i===a||j===a||i===b||j===b)continue;
   if(crosses(p,q,poly[i],poly[j])){ok=false;break;}
  }
  // Prevent passing through another contour vertex, including collinear
  // edges incident to one of the candidate diagonal endpoints.
  if(ok)for(let i=0;i<n;i++)if(i!==a&&i!==b&&on(p,q,poly[i])){ok=false;break;}
  allowed[a][b]=allowed[b][a]=ok;
 }
 const dp=Array.from({length:n},()=>Array(n).fill(null));
 for(let i=0;i<n-1;i++)dp[i][i+1]={cost:0,faces:[]};
 for(let span=2;span<n;span++)for(let a=0;a+span<n;a++){
  const b=a+span;if(!allowed[a][b])continue;
  for(let k=a+1;k<b;k++){
   if(!dp[a][k]||!dp[k][b]||orient(poly[a],poly[k],poly[b])<=eps)continue;
   const cost=dp[a][k].cost+dp[k][b].cost+poly[a].distanceToSquared(poly[k])+poly[k].distanceToSquared(poly[b]);
   if(!dp[a][b]||cost<dp[a][b].cost)dp[a][b]={cost,faces:[...dp[a][k].faces,...dp[k][b].faces,[a,k,b]]};
  }
 }
 return dp[0][n-1]?.faces||null;
}
// Non-planar cut contours need not have a simple Newell-normal projection.
// Search a deterministic sphere of candidate planes. Reject projected
// self-crossings and cap diagonals that would duplicate existing mesh edges.
function chooseCap(xyz,loop,center,normal,positions,existing){
 const key=i=>Array.from(positions.slice(i*3,i*3+3)).join(',');
 let best=null;
 for(let i=-1;i<1024;i++){
  let n=normal.clone();if(i>=0){const z=1-2*(i+.5)/1024,phi=i*2.399963229728653,r=Math.sqrt(1-z*z);n.set(r*Math.cos(phi),r*Math.sin(phi),z);if(n.dot(normal)<0)n.negate();}
  const u=xyz[0].clone().sub(center);u.addScaledVector(n,-u.dot(n));if(u.lengthSq()<1e-16)continue;u.normalize();
  const v=n.clone().cross(u),contour=xyz.map(q=>{const d=q.clone().sub(center);return new Vector2(d.dot(u),d.dot(v));});
  const score=ShapeUtils.area(contour);
  if(score<=1e-10||best&&score<=best.score||!simpleContour(contour))continue;
  const tris=constrainedCapTriangles(contour,(a,b)=>existing.has(edgeKey(key(loop[a]),key(loop[b]))));if(!tris||tris.length!==loop.length-2)continue;
  const cap=[],extra=new Map();let area=0,valid=true;
  for(let [a,b,c] of tris){
   const cross=xyz[b].clone().sub(xyz[a]).cross(xyz[c].clone().sub(xyz[a]));
   if(cross.lengthSq()<1e-18){valid=false;break;}
   if(cross.dot(n)<0)[b,c]=[c,b];area+=cross.length()/2;
   const face=[loop[a],loop[b],loop[c]];cap.push(...face);
   for(let j=0;j<3;j++){const a=face[j],b=face[(j+1)%3],ka=key(a),kb=key(b),k=edgeKey(ka,kb);if(!extra.has(k))extra.set(k,[]);extra.get(k).push({a,b,ka,kb});}
  }
  if(!valid)continue;
  for(const [k,added] of extra){const incidence=[...(existing.get(k)||[]),...added];if(incidence.length!==2||incidence[0].ka===incidence[1].ka){valid=false;break;}}
  if(valid)best={cap,extra,score,area,projection:i,normal:n.toArray(),maxPlaneDeviation:Math.max(...xyz.map(q=>Math.abs(q.clone().sub(center).dot(n))))};
 }
 if(!best)throw Error('No simple topology-preserving projection for '+loop.length+'-edge seam');
 return best;
}
export function closeSeams(positions,indices){
 const edges=meshEdges(positions,indices),border=edges.filter(e=>e.length===1).map(e=>e[0]);
 if(edges.some(e=>e.length>2||e.length===2&&e[0].ka===e[1].ka))throw Error('Non-manifold or inconsistent winding');
 const next=new Map(),incoming=new Set();
 for(const e of border){if(next.has(e.ka)||incoming.has(e.kb))throw Error('Branched seam');next.set(e.ka,e);incoming.add(e.kb);}
 const caps=[],loops=[],existing=new Map(edges.map(es=>[edgeKey(es[0].ka,es[0].kb),es]));
 const p=i=>new Vector3().fromArray(positions,i*3);
 while(next.size){
  const start=next.keys().next().value,loop=[];let k=start;
  do{const e=next.get(k);if(!e)throw Error('Open chain');loop.push(e.a);next.delete(k);k=e.kb;}while(k!==start);
  if(loop.length<3)throw Error('Short seam');
  // Reverse existing boundary to close with opposite winding.
  loop.reverse();
  const xyz=loop.map(p),center=xyz.reduce((s,v)=>s.add(v),new Vector3()).multiplyScalar(1/xyz.length);
  const normal=new Vector3();for(let i=0;i<xyz.length;i++)normal.add(xyz[i].clone().sub(center).cross(xyz[(i+1)%xyz.length].clone().sub(center)));
  if(normal.lengthSq()<1e-16)throw Error('Zero seam area');normal.normalize();
  const selected=chooseCap(xyz,loop,center,normal,positions,existing);
  caps.push(...selected.cap);
  for(const [k,added] of selected.extra)existing.set(k,[...(existing.get(k)||[]),...added]);
  loops.push({edges:loop.length,triangles:selected.cap.length/3,area:selected.area,maxPlaneDeviation:selected.maxPlaneDeviation,projection:selected.projection,normal:selected.normal});
 }
 const out=new Uint32Array(indices.length+caps.length);out.set(indices);out.set(caps,indices.length);
 const check=meshEdges(positions,out),bad=check.filter(e=>e.length!==2||e[0].ka===e[1].ka).length;
 if(bad)throw Error('Closure left '+bad+' invalid edges');
 return {indices:out,caps,loops,report:{originalTriangles:indices.length/3,capTriangles:caps.length/3,boundaryEdges:0,nonManifoldEdges:0,loops}};
}
