import * as THREE from 'three';
// Preserve the exact archived mesh and textures. Infer the long axis and
// crossguard from actual vertices; refuse ambiguous geometry instead of
// silently attaching a sword backwards.
export function fitIronSword(source,length=1.1){
 const clone=source.clone(true);clone.updateMatrixWorld(true);
 const points=[],v=new THREE.Vector3();let meshes=0,vertices=0;
 clone.traverse(m=>{if(!m.isMesh)return;const p=m.geometry?.attributes.position;if(!p?.count)return;if(m.isSkinnedMesh)throw Error('Sword source is unexpectedly skinned');meshes++;vertices+=p.count;const step=Math.max(1,Math.ceil(p.count/15000));for(let i=0;i<p.count;i+=step)points.push(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).clone());});
 if(points.length<12)throw Error('Missing sword geometry');
 const mean=new THREE.Vector3();for(const p of points)mean.add(p);mean.multiplyScalar(1/points.length);
 const delta=points.map(p=>p.clone().sub(mean)),cov=[0,0,0,0,0,0];
 for(const p of delta){cov[0]+=p.x*p.x;cov[1]+=p.x*p.y;cov[2]+=p.x*p.z;cov[3]+=p.y*p.y;cov[4]+=p.y*p.z;cov[5]+=p.z*p.z;}
 const axis=new THREE.Vector3(...(cov[0]>=cov[3]&&cov[0]>=cov[5]?[1,0,0]:cov[3]>=cov[5]?[0,1,0]:[0,0,1]));
 for(let i=0;i<24;i++){const {x,y,z}=axis;axis.set(cov[0]*x+cov[1]*y+cov[2]*z,cov[1]*x+cov[3]*y+cov[4]*z,cov[2]*x+cov[4]*y+cov[5]*z).normalize();}
 let lo=Infinity,hi=-Infinity;for(const p of delta){const t=p.dot(axis);lo=Math.min(lo,t);hi=Math.max(hi,t);}
 const span=hi-lo;if(!Number.isFinite(span)||span<1e-6)throw Error('Invalid sword length');
 const bins=Array.from({length:48},()=>({radius:0,points:[],sum:new THREE.Vector3()}));
 for(const p of delta){const t=p.dot(axis),k=Math.min(47,Math.max(0,Math.floor(48*(t-lo)/span)));const q=p.clone().addScaledVector(axis,-t);bins[k].radius=Math.max(bins[k].radius,q.length());bins[k].points.push(p);bins[k].sum.add(p);}
 const guard=bins.map((b,i)=>({...b,i})).filter(b=>b.i>=4&&b.i<=43&&b.points.length).sort((a,b)=>b.radius-a.radius)[0];
 if(!guard||guard.radius>span*.45||guard.radius<span*.025||Math.min(guard.i,47-guard.i)>19)throw Error('Ambiguous sword crossguard');
 const sign=guard.i<24?1:-1;if(sign<0)axis.negate();
 const guardT=guard.sum.multiplyScalar(1/guard.points.length).dot(axis);
 const end=sign>0?lo:-hi,handle=guardT-end;
 if(handle<span*.05||handle>span*.43)throw Error('Ambiguous sword handle');
 const gripT=end+handle*.55;
 const nearby=delta.filter(p=>Math.abs(p.dot(axis)-gripT)<span*.04);
 const grip=new THREE.Vector3();if(nearby.length){for(const p of nearby)grip.add(p);grip.multiplyScalar(1/nearby.length);grip.addScaledVector(axis,gripT-grip.dot(axis));}else grip.copy(axis).multiplyScalar(gripT);
 grip.add(mean);
 const widest=guard.points.reduce((best,p)=>{const q=p.clone().addScaledVector(axis,-p.dot(axis));return q.lengthSq()>best.lengthSq()?q:best;},new THREE.Vector3());
 if(widest.lengthSq()<1e-9)throw Error('Invalid sword crossguard direction');
 const x=widest.normalize(),z=new THREE.Vector3().crossVectors(x,axis).normalize();x.crossVectors(axis,z).normalize();
 const rot=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,axis,z)).invert();
 const wrapper=new THREE.Group(),normalized=new THREE.Group(),scale=length/span;
 normalized.quaternion.copy(rot);normalized.scale.setScalar(scale);normalized.position.copy(grip).applyQuaternion(rot).multiplyScalar(-scale);
 normalized.add(clone);wrapper.add(normalized);wrapper.name='review-iron-sword';wrapper.userData.reviewAsset='review_iron_sword';wrapper.userData.sourceGeometry={meshes,vertices,span,handleFraction:handle/span,guardFraction:(guardT-gripT)/span};
 wrapper.updateMatrixWorld(true);return wrapper;
}
