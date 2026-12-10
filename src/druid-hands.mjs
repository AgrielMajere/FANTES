import * as THREE from 'three';
// Druid clothes GLB has two wrist bones but no finger bones. Build removable
// fitted leather gloves with tapered palms, five individually articulated digits
// and cuffs. Never edit the original clothing mesh or other models.
const palette={leather:0x534439,cuff:0x383d2e,trim:0x817050};
function loft(rings,segments=12){
 const pos=[],idx=[];
 for(const [cx,y,cz,rx,rz] of rings)for(let j=0;j<segments;j++){const a=j*2*Math.PI/segments;pos.push(cx+Math.cos(a)*rx,y,cz+Math.sin(a)*rz);}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){const a=i*segments+j,b=i*segments+(j+1)%segments,c=b+segments,d=a+segments;idx.push(a,d,b,b,d,c);}
 for(const [i,reverse] of [[0,true],[rings.length-1,false]]){const [x,y,z]=rings[i],n=pos.length/3;pos.push(x,y,z);for(let j=0;j<segments;j++){const a=i*segments+j,b=i*segments+(j+1)%segments;if(reverse)idx.push(n,a,b);else idx.push(n,b,a);}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
const materials=()=>Object.fromEntries(Object.entries(palette).map(([key,color])=>[key,new THREE.MeshStandardMaterial({color,roughness:.84,metalness:0})]));
function addMesh(parent,name,geometry,material){const m=new THREE.Mesh(geometry,material);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export function buildDruidGlove(side,thumbSign=side==='Left'?1:-1){
 const group=new THREE.Group();group.name='druid-glove-'+side;const m=materials(),s=thumbSign<0?-1:1;
 addMesh(group,'leather-palm',loft([[0,-.013,0,.024,.018],[0,.008,0,.026,.02],[s*.003,.031,0,.037,.022],[s*.001,.058,0,.041,.02],[0,.082,.001,.037,.017],[0,.088,.001,.03,.013]]),m.leather);
 addMesh(group,'sleeve-cuff',loft([[0,-.037,0,.032,.025],[0,-.031,0,.035,.026],[0,-.009,0,.032,.024],[0,.01,0,.028,.021]]),m.cuff);
 for(const y of [-.03,-.007])addMesh(group,'cuff-edge',loft([[0,y-.002,0,.033,.025],[0,y,0,.035,.027],[0,y+.002,0,.033,.025]]),m.trim);
 const fingers=[];
 for(const [i,x,L,r] of [[0,.027,.066,.0096],[1,.009,.078,.010],[2,-.010,.072,.0096],[3,-.028,.057,.008]]){
  const pivot=new THREE.Group();pivot.name='digit-'+i;pivot.position.set(x*s,.076,.001);group.add(pivot);
  const g=loft([[0,-.006,0,r*.98,r*.85],[0,.008,0,r,r*.84],[0,L*.38,.002,r*.88,r*.79],[0,L*.65,.007,r*.80,r*.72],[0,L*.86,.013,r*.69,r*.65],[0,L*.96,.016,r*.45,r*.44],[0,L,.016,r*.08,r*.08]]);
  addMesh(pivot,'finger-'+i,g,m.leather);fingers.push(pivot);
 }
 const thumb=new THREE.Group();thumb.name='digit-thumb';thumb.position.set(s*.029,.035,.004);thumb.rotation.z=-s*.66;thumb.rotation.x=.38;group.add(thumb);
 addMesh(thumb,'thumb',loft([[0,-.009,0,.013,.011],[0,.01,0,.014,.012],[0,.028,.004,.012,.010],[0,.045,.011,.010,.009],[0,.055,.014,.006,.006],[0,.060,.015,.001,.001]]),m.leather);
 group.userData.ownedGeometry=true;
 group.traverse(o=>{if(o.isMesh)o.userData.ownedGeometry=true;});
 return {group,fingers,thumb,side,thumbSign:s};
}
export function fitDruidGloves(root,findBone,height=1.85){
 root.updateMatrixWorld(true);const result=[],chest=findBone(root,'Spine2')||findBone(root,'Spine'),front=new THREE.Vector3(0,0,1);
 for(const side of ['Left','Right']){
  const wrist=findBone(root,side+'Hand'),elbow=findBone(root,side+'ForeArm');
  if(!wrist||!elbow)throw Error('Druid missing '+side+' wrist/forearm');
  const p=wrist.getWorldPosition(new THREE.Vector3()),e=elbow.getWorldPosition(new THREE.Vector3()),y=p.clone().sub(e).normalize();
  if(y.lengthSq()<.9)throw Error('Druid wrist axis degenerate');
  const z=(chest?chest.getWorldPosition(new THREE.Vector3()).sub(p):new THREE.Vector3(side==='Left'?-1:1,0,0));z.addScaledVector(y,-z.dot(y));
  if(z.lengthSq()<1e-6){z.copy(front);z.addScaledVector(y,-z.dot(y));}
  if(z.lengthSq()<1e-6){z.set(1,0,0);z.addScaledVector(y,-z.dot(y));}z.normalize();
  const x=new THREE.Vector3().crossVectors(y,z).normalize();z.crossVectors(x,y).normalize();
  const glove=buildDruidGlove(side,x.dot(front)>=0?1:-1),worldQ=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)),scale=wrist.getWorldScale(new THREE.Vector3()),k=height/1.85;
  glove.group.quaternion.copy(wrist.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(worldQ));glove.group.scale.set(k/scale.x,k/scale.y,k/scale.z);wrist.add(glove.group);result.push(glove);
 }
 root.updateMatrixWorld(true);return result;
}
export function updateDruidGloves(gloves,clip,dt,gear={}){
 const name=String(clip||'').replace(/^game:/,'');const combat=/Attack|Slash|Stab|Slice|Dual|Bow|Shoot|Punch|Block|Throw/.test(name),cast=/Cast|Raise|Interact/.test(name);
 const a=1-Math.exp(-Math.max(0,dt)*13);
 for(const g of gloves){const held=g.side==='Right'?!!gear.right:!!gear.left;const target=cast?.10:held||combat?.95:.30;for(let i=0;i<g.fingers.length;i++){const f=g.fingers[i],t=target*(.86+i*.09);f.rotation.x+=(t-f.rotation.x)*a;}const t=.30+target*.42;g.thumb.rotation.x+=(t-g.thumb.rotation.x)*a;}
}
