import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {fitGoblinPauldrons} from '../src/review-pauldrons.mjs';
import {findBone} from '../src/retarget.js';
import * as THREE from 'three';
const inputs=[
 ['goblin','024ffb5475a68793bd91ebbc6f32658269628f38','69074228e33e10592821','d6cc53ff6673a7e2c2c353a27528481c911133a8'],
 ['knight','60027d1a419507751e6f6a976da73c2c288b97b2','5a6073df01941b2e5a98','98664154354c470330097e8c9bb5bd30b6727dae'],
 ['female-knight','60027d1a419507751e6f6a976da73c2c288b97b2','7f2d2eb73459e06925ad','235c383a7251910293068ad46fd415ca0c4c971a']
];
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
async function load([name,commit,file,hash]){
 const url='https://api.github.com/repos/AgrielMajere/FANTES/contents/models/'+file+'.glb?ref='+commit;
 const r=await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(60000)});
 assert.ok(r.ok,name+' '+r.status);
 const b=Buffer.from(await r.arrayBuffer());assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),hash);
 const n=b.readUInt32LE(12),j=JSON.parse(b.toString('utf8',20,20+n));
 // Node lacks browser texture decoding. Keep all geometry, transforms, skin and animation
 // data intact; the full textured browser preview is tested independently.
 j.materials=(j.materials||[]).map(m=>({name:m.name}));delete j.images;delete j.textures;delete j.samplers;
 j.extensionsUsed=(j.extensionsUsed||[]).filter(x=>!['KHR_texture_basisu','EXT_texture_webp','KHR_texture_transform'].includes(x));
 j.extensionsRequired=(j.extensionsRequired||[]).filter(x=>j.extensionsUsed.includes(x));
 let data=Buffer.from(JSON.stringify(j));data=Buffer.concat([data,Buffer.alloc((4-data.length%4)%4,32)]);
 const tail=b.subarray(20+n),h=Buffer.alloc(20);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(20+data.length+tail.length,8);h.writeUInt32LE(data.length,12);h.writeUInt32LE(0x4e4f534a,16);
 const packed=Buffer.concat([h,data,tail]);return loader.parseAsync(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.byteLength),'');
}
const source=await load(inputs[0]);
for(const input of inputs.slice(1)){
 const target=await load(input),root=target.scene,h=input[0]==='knight'?1.85:1.73;
 const bounds=new THREE.Box3().setFromObject(root,true);root.scale.multiplyScalar(h/bounds.getSize(new THREE.Vector3()).y);root.updateMatrixWorld(true);
 const meshes=fitGoblinPauldrons(source.scene,root,findBone,h);assert.equal(meshes.length,2);
 const seen=new Set();
 for(const m of meshes){
  assert.ok(m.parent.isBone);assert.equal(m.geometry.attributes.position.count,560);
  assert.ok(!seen.has(m.userData.reviewComponent));seen.add(m.userData.reviewComponent);
  const box=new THREE.Box3().setFromObject(m,true),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),at=m.parent.getWorldPosition(new THREE.Vector3());
  assert.ok(Math.max(size.x,size.y,size.z)<h*.30,'Oversized armor');
  assert.ok(center.distanceTo(at)<h*.18,'Armor detached from shoulder');
  const before=center.clone();m.parent.rotateZ(.3);root.updateMatrixWorld(true);const after=new THREE.Box3().setFromObject(m,true).getCenter(new THREE.Vector3());assert.ok(after.distanceTo(before)>1e-5,'Armor did not follow bone');
  m.parent.rotateZ(-.3);root.updateMatrixWorld(true);
  console.log(JSON.stringify({hero:input[0],mesh:m.name,bone:m.parent.name,source:m.userData.reviewComponent,mode:m.userData.fitMode,size:size.toArray(),offset:center.distanceTo(at)}));
 }
}
console.log('PASS exact two original pauldrons on both original hero skeletons');
