// Geometry-only analysis. No guessed joint locations or skin weights.
import {Matrix4,Vector3} from 'three';
export const REQUIRED_JOINTS=Object.freeze(['Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase']);
export function analyzeRigGeometry(doc){
 const root=doc.getRoot(),scene=root.getDefaultScene()||root.listScenes()[0];
 if(!scene)throw Error('GLB lacks a scene');
 const points=[],meshes=[],nodes=new Set(),v=new Vector3(),matrix=new Matrix4();
 const visit=node=>{
  if(nodes.has(node))return;nodes.add(node);
  const mesh=node.getMesh();
  if(mesh){
   matrix.fromArray(node.getWorldMatrix());
   const start=points.length;let triangles=0,primitives=0;
   for(const prim of mesh.listPrimitives()){
    const pos=prim.getAttribute('POSITION');if(!pos||pos.getType()!=='VEC3')throw Error('Missing VEC3 positions');
    const a=pos.getArray();if(!a||a.length%3)throw Error('Invalid positions');
    if(pos.getNormalized())throw Error('Normalized positions require explicit decoding');
    for(let i=0;i<a.length;i+=3){
     v.set(a[i],a[i+1],a[i+2]).applyMatrix4(matrix);
     if(![v.x,v.y,v.z].every(Number.isFinite))throw Error('Non-finite geometry');
     points.push([v.x,v.y,v.z]);
    }
    if(prim.getMode()===4)triangles+=Math.floor((prim.getIndices()?.getCount()||pos.getCount())/3);
    primitives++;
   }
   meshes.push({name:node.getName()||mesh.getName()||'mesh-'+meshes.length,vertices:points.length-start,triangles,primitives,skin:!!node.getSkin()});
  }
  for(const child of node.listChildren())visit(child);
 };
 for(const node of scene.listChildren())visit(node);
 if(!points.length)throw Error('No renderable geometry');
 return {points,meshes,skins:root.listSkins().length,animations:root.listAnimations().map(a=>a.getName())};
}
export function boundsOf(points){
 if(!points.length)throw Error('Empty point cloud');
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(const p of points)for(let i=0;i<3;i++){if(!Number.isFinite(p[i]))throw Error('Invalid coordinate');min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i]);}
 return {min,max,size:max.map((x,i)=>x-min[i]),center:max.map((x,i)=>(x+min[i])/2)};
}
export function rigLandmarkTemplate(id,bounds,height){
 if(!(bounds.size[1]>0&&height>0))throw Error('Invalid rig height');
 return {id,coordinateSystem:'glTF world coordinates, Y up; verify front axis and pose visually',bounds,normalizedHeight:height,scale:height/bounds.size[1],origin:[bounds.center[0],bounds.min[1],bounds.center[2]],joints:Object.fromEntries(REQUIRED_JOINTS.map(n=>[n,null])),equipment:{rightHand:null,leftHand:null,back:null},approved:false};
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function rigReferenceSVG(points,title){
 const b=boundsOf(points),w=360,h=420,margin=30;
 const span=Math.max(...b.size);if(!(span>0))throw Error('Degenerate geometry');
 const scale=Math.min(w-2*margin,h-2*margin)/span;
 const views=[{label:'Front (+Z)',x:0,y:1,flip:false},{label:'Side (+X)',x:2,y:1,flip:true},{label:'Top (+Y)',x:0,y:2,flip:false}];
 const step=Math.max(1,Math.ceil(points.length/24000));
 let out='<svg xmlns="http://www.w3.org/2000/svg" width="'+(3*w)+'" height="'+(h+52)+'" viewBox="0 0 '+(3*w)+' '+(h+52)+'"><rect width="100%" height="100%" fill="#111827"/><text x="20" y="24" fill="#f3f4f6" font-size="16">'+esc(title)+'</text>';
 for(const [i,v] of views.entries()){
  const ox=i*w+w/2,oy=h/2+28;
  out+='<rect x="'+(i*w+6)+'" y="34" width="'+(w-12)+'" height="'+h+'" fill="none" stroke="#475569"/><text x="'+(i*w+15)+'" y="54" font-size="13" fill="#e2e8f0">'+v.label+'</text>';
  for(let k=-5;k<=5;k++){const x=ox+k*span/10*scale,y=oy+k*span/10*scale;out+='<path d="M'+x+' 62V'+(h+20)+' M'+(i*w+20)+' '+y+'H'+((i+1)*w-20)+'" stroke="#334155" stroke-width=".6"/>';}
  // Sparse actual vertex projections, not an inferred skeleton.
  let d='';for(let j=0;j<points.length;j+=step){const p=points[j],x=ox+(p[v.x]-b.center[v.x])*scale*(v.flip?-1:1),y=oy-(p[v.y]-b.center[v.y])*scale;d+='M'+x.toFixed(2)+' '+y.toFixed(2)+'h.7';}
  out+='<path d="'+d+'" stroke="#cbd5e1" stroke-width="1" stroke-opacity=".7" fill="none"/>';
 }
 return out+'</svg>';
}
