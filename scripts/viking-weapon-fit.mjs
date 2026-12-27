// A 25-degree outward rigid rotation about the exact proximal cut centroid.
// Source-calibrated against the original 218 distal triangles in Blender.
export const VIKING_GRIP_FIT=Object.freeze({degrees:25,pivot:Object.freeze([-.3503886737993785,-.0694418294089181,-.019541338086128235])});
export function vikingGripTransform(point,{normal=false,inverse=false,degrees=VIKING_GRIP_FIT.degrees}={}){
 const [px,py,pz]=normal?[0,0,0]:VIKING_GRIP_FIT.pivot;
 const a=degrees*Math.PI/180*(inverse?1:-1),c=Math.cos(a),s=Math.sin(a),x=point[0]-px,y=point[1]-py;
 return [px+c*x-s*y,py+s*x+c*y,point[2]];
}
export function fitVikingWeapon(primitives){
 const cap=primitives.find(p=>p.getExtras().fantesVikingPart==='weapon'&&p.getExtras().cap);
 const pts=new Map(),positions=cap.getAttribute('POSITION').getArray();
 for(let i=0;i<positions.length;i+=3){const v=Array.from(positions.subarray(i,i+3));if(v[1]>-.12)pts.set(v.join(','),v);}
 const centroid=[0,1,2].map(k=>[...pts.values()].reduce((s,v)=>s+v[k],0)/pts.size);
 if(pts.size!==14||centroid.some((v,k)=>Math.abs(v-VIKING_GRIP_FIT.pivot[k])>1e-6))throw Error('Unexpected grip seam centroid');
 for(const p of primitives.filter(p=>p.getExtras().fantesVikingPart==='weapon'))for(const sem of ['POSITION','NORMAL','TANGENT']){
  const attr=p.getAttribute(sem);if(!attr)continue;const a=attr.getArray(),n=attr.getElementSize();
  for(let i=0;i<a.length;i+=n)a.set(vikingGripTransform(a.subarray(i,i+3),{normal:sem!=='POSITION'}),i);
 }
 return VIKING_GRIP_FIT;
}
