import * as THREE from 'three';
// Fit archived headwear in metres in the posed head frame. Preserve source meshes,
// materials, UVs and textures; no destructive editing of the cached archive.
export const HEADWEAR={
 review_elf_hat:{file:'review_ac3764f96f565350c373',width:.39,seat:.19,kind:'hat'},
 review_spartan_helmet:{file:'review_6e3ee745336b84d5768c',width:.255,seat:.055,kind:'helmet'}
};
export function fitReviewHeadwear(source,target,findBone,height,id,yaw=0){
 const spec=HEADWEAR[id];if(!spec)throw Error('Unknown headwear');
 const head=findBone(target,'Head'),neck=findBone(target,'Neck')||findBone(target,'Spine2')||findBone(target,'Spine');
 if(!head?.isBone||!neck?.isBone)throw Error('Head/neck skeleton missing');
 target.updateMatrixWorld(true);
 const p=head.getWorldPosition(new THREE.Vector3()),up=p.clone().sub(neck.getWorldPosition(new THREE.Vector3())).normalize();
 if(up.lengthSq()<.5)throw Error('Degenerate head frame');
 // Use avatar facing, projected onto the actual head's up plane.
 const forward=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),yaw);
 forward.addScaledVector(up,-forward.dot(up)).normalize();
 if(forward.lengthSq()<.5)throw Error('Degenerate head facing');
 const right=new THREE.Vector3().crossVectors(up,forward).normalize();
 forward.crossVectors(right,up).normalize();
 const clone=source.clone(true);clone.updateMatrixWorld(true);
 let meshes=0,vertices=0;clone.traverse(m=>{if(m.isMesh){if(m.isSkinnedMesh)throw Error('Unexpected skinned headwear');meshes++;vertices+=m.geometry.attributes.position.count;m.castShadow=true;m.receiveShadow=true;}});
 const box=new THREE.Box3().setFromObject(clone,true),size=box.getSize(new THREE.Vector3());
 if(!meshes||vertices<12||!Number.isFinite(size.length())||Math.min(size.x,size.y,size.z)<1e-6)throw Error('Invalid headwear geometry');
 // GLTF is Y-up. Measure the lower shell/rim rather than a decorative crest.
 const rim=new THREE.Box3(),v=new THREE.Vector3();clone.traverse(m=>{if(!m.isMesh)return;const pos=m.geometry.attributes.position;for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld);if(v.y<=box.min.y+size.y*(spec.kind==='hat'?.30:.66))rim.expandByPoint(v);}});
 const rsize=rim.getSize(new THREE.Vector3()),mid=rim.getCenter(new THREE.Vector3());
 const width=Math.max(rsize.x,rsize.z);if(!Number.isFinite(width)||width<1e-6)throw Error('Missing headwear rim');
 const k=height/1.8,scale=spec.width*k/width;
 if(size.y*scale>height*.65)throw Error('Headwear excessive height');
 const normalized=new THREE.Group();normalized.scale.setScalar(scale);
 normalized.position.set(-mid.x*scale,-(box.min.y+size.y*(spec.kind==='hat'?.08:.18))*scale,-mid.z*scale);
 normalized.add(clone);
 const holder=new THREE.Group();holder.name=id;head.add(holder);head.updateMatrixWorld(true);
 const worldQ=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,forward));
 holder.quaternion.copy(head.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(worldQ));
 holder.position.copy(head.worldToLocal(p.clone().addScaledVector(up,spec.seat*k)));
 const ws=head.getWorldScale(new THREE.Vector3());holder.scale.set(1/ws.x,1/ws.y,1/ws.z);holder.add(normalized);
 holder.userData.reviewAsset=id;holder.userData.sourceGeometry={meshes,vertices,width:width*scale,height:size.y*scale,sourceSize:size.toArray()};
 target.updateMatrixWorld(true);return holder;
}
