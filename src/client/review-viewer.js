import {HUNTER_PREVIEW} from '../hunter-preview.mjs';
import {APPRENTICE_PREVIEW} from '../apprentice-preview.mjs';
import {VIKING_PREVIEW} from '../viking-preview.mjs';
import {SORCERESS_PREVIEW} from '../sorceress-preview.mjs';
import {SAMURAI_PREVIEW} from '../samurai-preview.mjs';
import {ELF_WARRIOR_PREVIEW} from '../elf-warrior-preview.mjs';
import {GIANT_PREVIEW,GIANT_ENGINE_BODY,GIANT_ENGINE_ACTIONS,GIANT_ENGINE_OPTIONS} from '../giant-preview.mjs';
import {ELF_MAGE_PREVIEW,ELF_MAGE_ENGINE_BODY,ELF_MAGE_ENGINE_ACTIONS,applyElfMageTextureQuality} from '../elf-mage-preview.mjs';
import {ASTERIUS_PREVIEW} from '../asterius-preview.mjs';
import {reconstructKnightHands} from '../knight-hand-pilot.mjs';
import {findBone} from '../retarget.js';
import {createPilotBladeController} from '../pilot-blade-variants.mjs';
import {PILOT_ENGINE_BODY,PILOT_EQUIPMENT_BODY,PILOT_ENGINE_ACTIONS,pilotEngineController} from '../pilot-combat.mjs';
import {PILOT_SOCKETS} from '../pilot-equipment.mjs';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import {KTX2Loader} from 'three/examples/jsm/loaders/KTX2Loader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {make,makeSlime} from '../figures.js';
import '../newmodels.js';
import {recolorTiltWerewolf} from '../review-werewolf-color.mjs';
import {applyReviewPalette} from '../review-palettes.mjs';
import {PILOT_HERO} from '../review-heroes.mjs';
function colorArchive(obj,palette){const mats=new Set();obj.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)mats.add(m);});for(const m of mats)applyReviewPalette(m,palette);}
function countPalette(obj,palette){let count=0;obj.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])if(m?.userData?.reviewPalette===palette)count++;});return count;}

function resources(obj,disposeGeometry=true){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 obj.traverse(m=>{if((disposeGeometry||m.userData.ownedGeometry)&&m.geometry)geometries.add(m.geometry);for(const mat of Array.isArray(m.material)?m.material:m.material?[m.material]:[]){materials.add(mat);if(disposeGeometry)for(const v of Object.values(mat))if(v?.isTexture)textures.add(v);}});
 for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const t of textures)t.dispose();
}
function setup(renderer){
 renderer.setClearColor(0x171510,1);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.005,150);
 scene.add(new THREE.HemisphereLight(0xffe9d5,0x71839a,2.1));
 for(const [x,y,z,i,c] of [[3,5,4,3,0xffdfb7],[-3,2,1,1.6,0xc8d7ff],[0,3,-4,2,0xffebc9]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);}
 const lights=scene.children.filter(o=>o.isLight).map(light=>({light,intensity:light.intensity,color:light.color.clone(),ground:light.groundColor?.clone()}));
 function setMageLighting(mage){renderer.toneMappingExposure=mage?1:1.22;for(const l of lights){l.light.intensity=l.intensity*(mage?.78:1);l.light.color.copy(l.color);if(mage)l.light.color.lerp(new THREE.Color(0xffffff),.60);if(l.ground){l.light.groundColor.copy(l.ground);if(mage)l.light.groundColor.lerp(new THREE.Color(0xb0b0b0),.5);}}}
 const floor=new THREE.Mesh(new THREE.CircleGeometry(2,48),new THREE.MeshStandardMaterial({color:0x3d3527,roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.035;scene.add(floor);
 const draco=new DRACOLoader().setDecoderPath('./decoders/draco/'),ktx=new KTX2Loader().setTranscoderPath('./decoders/basis/').detectSupport(renderer);
 const loader=new GLTFLoader().setDRACOLoader(draco).setKTX2Loader(ktx).setMeshoptDecoder(MeshoptDecoder);
 function frame(obj,controls){
  obj.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(obj,true),size=b.getSize(new THREE.Vector3()),mid=b.getCenter(new THREE.Vector3());
  if(b.isEmpty()||!Number.isFinite(size.length())||size.length()<1e-7)throw Error('Модель не має видимої геометрії');
  const k=2.5/Math.max(size.x,size.y,size.z),wrap=new THREE.Group();
  wrap.add(obj);wrap.scale.setScalar(k);wrap.position.set(-mid.x*k,-b.min.y*k,-mid.z*k);scene.add(wrap);
  const h=size.y*k,target=new THREE.Vector3(0,h*.49,0),r=Math.max(3.4,2.6/Math.max(.65,camera.aspect));
  camera.position.set(r*.37,target.y+r*.13,r);camera.lookAt(target);
  if(controls){controls.target.copy(target);controls.minDistance=r*.35;controls.maxDistance=r*2.8;controls.update();controls.saveState();}
  return wrap;
 }
 return {scene,camera,loader,frame,setMageLighting,dispose(){draco.dispose();ktx.dispose();floor.geometry.dispose();floor.material.dispose();}};
}
// Bake only explicitly selected archived mesh nodes, preserving their rest-pose geometry and materials.
function extractComponents(root,specs){
 root.updateMatrixWorld(true);
 const group=new THREE.Group(),owned=[];
 try{
  for(const spec of specs){
   const mesh=root.getObjectByName(spec.node),source=mesh?.geometry;
   if(!mesh?.isMesh||source?.attributes.position?.count!==spec.vertices)throw Error('Не знайдено точну деталь '+spec.node);
   if(mesh.isSkinnedMesh)mesh.skeleton.update();
   const geometry=source.clone();owned.push(geometry);
   const p=geometry.attributes.position,point=new THREE.Vector3();
   for(let i=0;i<p.count;i++){mesh.getVertexPosition(i,point);point.applyMatrix4(mesh.matrixWorld);p.setXYZ(i,point.x,point.y,point.z);}
   p.needsUpdate=true;geometry.deleteAttribute('skinIndex');geometry.deleteAttribute('skinWeight');geometry.deleteAttribute('tangent');geometry.morphAttributes={};geometry.computeVertexNormals();geometry.computeBoundingBox();geometry.computeBoundingSphere();
   const part=new THREE.Mesh(geometry,mesh.material);part.name='component:'+spec.node;group.add(part);
  }
  return {group,dispose(){for(const g of owned)g.dispose();}};
 }catch(e){for(const g of owned)g.dispose();throw e;}
}
async function load(model,ctx,thumb=false){
 if(model.knightHandPreview){
  if(model.body!=='nm_review_armored_knight')throw Error('Невідповідна модель пілота');
  const gltf=await ctx.loader.loadAsync('./models/'+model.file+'.glb'),obj=gltf.scene;
  const originalGeometries=new Set();obj.traverse(o=>{if(o.geometry)originalGeometries.add(o.geometry);});
  let ctl;
  const dispose=()=>{obj.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose();});resources(obj);for(const g of originalGeometries)g.dispose();};
  try{ctl=reconstructKnightHands(obj,findBone,{preview:true});if(ctl.report.bones!==30||!ctl.report.changed||ctl.report.restDrift>.001||ctl.report.maxWeightError>1e-5)throw Error('Ріг не пройшов перевірку цілісності');}catch(e){dispose();throw e;}
  const clips=['Right','Left'].flatMap(side=>[{id:side+':open',name:(side==='Right'?'Права':'Ліва')+' кисть · вихідна форма',source:'Контроль геометрії'},{id:side+':curl',name:(side==='Right'?'Права':'Ліва')+' кисть · пробне згинання',source:'Пілот'}]);
  let side='Right',mode='open',phase=0;const maxCurl=ctl.report.qualified?.55:.12;
  obj.userData.knightHandReport=ctl.report;
  return {obj,clips,select(id){if(!clips.some(c=>c.id===id))return null;[side,mode]=id.split(':');phase=0;ctl.setCurl(mode==='curl'?maxCurl:0);return {hand:true};},focus(controls){
   const wrist=ctl.wrist(side);obj.updateMatrixWorld(true);
   const target=wrist.localToWorld(new THREE.Vector3(0,10,0));
   const size=wrist.localToWorld(new THREE.Vector3(0,22,0)).distanceTo(wrist.getWorldPosition(new THREE.Vector3()));
   const distance=Math.max(.08,size*1.95/Math.min(1,ctx.camera.aspect));
   const normal=new THREE.Vector3(0,0,1).transformDirection(wrist.matrixWorld);
   ctx.camera.position.copy(target).addScaledVector(normal,distance);controls.target.copy(target);controls.minDistance=distance*.25;controls.maxDistance=distance*10;controls.update();controls.saveState();
  },tick(dt){if(mode==='curl'){phase+=dt;ctl.setCurl(maxCurl*.5*(1+Math.cos(phase*2)));}},dispose};
 }
 if(model.pilotEngine){
  const inst=await make({body:model.giantEngine?GIANT_ENGINE_BODY:model.elfMageEngine?ELF_MAGE_ENGINE_BODY:model.pilotEquipment?PILOT_EQUIPMENT_BODY:PILOT_ENGINE_BODY,height:model.giantEngine?3.2:model.elfMageEngine?1.8:1.85,look:{hat:false},gear:{}}),ctl=pilotEngineController(inst,model.giantEngine?GIANT_ENGINE_OPTIONS:model.elfMageEngine?{actions:ELF_MAGE_ENGINE_ACTIONS,shots:['Cast','CastLong','Hit','Death'],impacts:['Cast','CastLong'],fractions:{Cast:.55,CastLong:.65}}:undefined);let count=0;inst.obj.traverse(o=>{if(o.isSkinnedMesh)count=Math.max(count,o.skeleton.bones.length);});if(count!==22)throw Error('Pilot engine skeleton missing');
  inst.obj.userData.pilotEngine=ctl.state;if(model.pilotEquipment){if(!inst.pilotBlades)throw Error('Equipment controller missing');inst.obj.userData.pilotBlades=inst.pilotBlades;}ctl.select('Idle');
  return {obj:inst.obj,clips:(model.giantEngine?GIANT_ENGINE_ACTIONS:model.elfMageEngine?ELF_MAGE_ENGINE_ACTIONS:PILOT_ENGINE_ACTIONS).map(name=>({id:name,name,source:'Тест рушія'})),select(id){return ctl.select(id)?{engine:true}:null;},tick:dt=>ctl.tick(dt),dispose(){inst.mixer.stopAllAction();inst.mixer.uncacheRoot(inst.obj);resources(inst.obj,false);}};
 }
 if(model.kind==='archive'||(thumb&&model.file&&model.body!=='bones'&&model.body!=='nm_druid'&&!model.spec&&!model.slime)){
  const gltf=await ctx.loader.loadAsync(model.url||'./models/'+model.file+'.glb'),obj=gltf.scene;
  if(model.werewolfColor){try{obj.userData.werewolfColor=recolorTiltWerewolf(obj);}catch(e){resources(obj);throw e;}}
  if(model.reviewPalette&&!model.originalColor)colorArchive(obj,model.reviewPalette);
  if(model.components?.length){let extracted;try{extracted=extractComponents(obj,model.components);}catch(e){resources(obj);throw e;}return {obj:extracted.group,clips:[],select(){return null;},tick(){},dispose(){extracted.dispose();resources(obj);}};}
  const mixer=new THREE.AnimationMixer(obj);
  const clips=gltf.animations.map((c,i)=>({id:String(i),name:c.name||'Animation '+(i+1),source:(model.pilot||model.asteriusRig||model.elfMageRig||model.giantRig||model.elfWarriorRig||model.samuraiRig||model.sorceressRig||model.vikingRig||model.hunterRig||model.apprenticeRig)?'Пробна скелетна':'Оригінальна'}));
  if(model.pilot){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==PILOT_HERO.joints||PILOT_HERO.clips.some(n=>!clips.some(c=>c.name===n))||clips.length!==PILOT_HERO.clips.length){resources(obj);throw Error('Неповний пробний риг');}obj.userData.pilotBones=bones.size;const markers=[];for(const spec of PILOT_SOCKETS){const socket=obj.getObjectByName(spec.name);if(!socket||!bones.has(socket.parent)||socket.parent.name!==spec.bone){resources(obj);throw Error('Немає точки '+spec.name);}const marker=new THREE.Group();marker.name='preview-'+spec.name;const dot=new THREE.Mesh(new THREE.SphereGeometry(.024,12,8),new THREE.MeshBasicMaterial({color:spec.color,depthTest:false,depthWrite:false}));dot.renderOrder=20;marker.add(dot);const direction=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.12,8),new THREE.MeshBasicMaterial({color:spec.color,depthTest:false,depthWrite:false}));direction.position.y=.06;direction.renderOrder=20;marker.add(direction);marker.visible=false;socket.add(marker);markers.push(marker);}obj.userData.pilotSocketMarkers=markers;if(model.pilotEquipment){try{obj.userData.pilotBlades=createPilotBladeController(obj);}catch(e){resources(obj);throw e;}}}
  if(model.elfMageRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==ELF_MAGE_PREVIEW.joints||clips.length!==ELF_MAGE_PREVIEW.clips.length||ELF_MAGE_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет ельфа-мага');}obj.userData.elfMageBones=bones.size;}
  if(model.asteriusRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==ASTERIUS_PREVIEW.joints||clips.length!==ASTERIUS_PREVIEW.clips.length||ASTERIUS_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет Астерія');}obj.userData.asteriusRigBones=bones.size;}
  if(model.elfWarriorRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==ELF_WARRIOR_PREVIEW.joints||clips.length!==ELF_WARRIOR_PREVIEW.clips.length||ELF_WARRIOR_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет ельфійки');}obj.userData.elfWarriorBones=bones.size;}
  if(model.samuraiRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==SAMURAI_PREVIEW.joints||clips.length!==SAMURAI_PREVIEW.clips.length||SAMURAI_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет самурайки');}obj.userData.samuraiBones=bones.size;}
  if(model.sorceressRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==SORCERESS_PREVIEW.joints||clips.length!==SORCERESS_PREVIEW.clips.length||SORCERESS_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет чаклунки');}obj.userData.sorceressBones=bones.size;}
  if(model.vikingRig){const bones=new Set();let cape,weapon=0;obj.traverse(o=>{if(o.isSkinnedMesh){for(const b of o.skeleton.bones)bones.add(b);const part=o.geometry.userData;if(part.fantesVikingPart==='body'&&!part.cap&&o.morphTargetInfluences?.length===1)cape=o;if(part.fantesVikingPart==='weapon')weapon++;}});if(bones.size!==VIKING_PREVIEW.joints||clips.length!==VIKING_PREVIEW.clips.length||VIKING_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))||!cape||weapon!==2||!['VikingWalk','VikingRun'].every(n=>gltf.animations.find(c=>c.name===n)?.tracks.some(t=>t.name.endsWith('.morphTargetInfluences')))){resources(obj);throw Error('Неповний скелет або корекція плаща вікінгки');}obj.userData.vikingBones=bones.size;obj.userData.vikingCapeUUID=cape.uuid;obj.userData.vikingWeaponParts=weapon;}
  if(model.hunterRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==HUNTER_PREVIEW.joints||clips.length!==HUNTER_PREVIEW.clips.length||HUNTER_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет мисливця на вампірів');}obj.userData.hunterBones=bones.size;}
  if(model.apprenticeRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==APPRENTICE_PREVIEW.joints||clips.length!==APPRENTICE_PREVIEW.clips.length||APPRENTICE_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет учня чарівника');}obj.userData.apprenticeBones=bones.size;}
  if(model.giantRig){const bones=new Set();obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});if(bones.size!==GIANT_PREVIEW.joints||clips.length!==GIANT_PREVIEW.clips.length||GIANT_PREVIEW.clips.some(n=>!clips.some(c=>c.name===n))){resources(obj);throw Error('Неповний скелет велетня');}obj.userData.giantBones=bones.size;}
  let action=null;
  const select=id=>{mixer.stopAllAction();const clip=gltf.animations[+id];if(!clip)return null;const once=(!!model.pilot&&/Pilot(Attack|Hit|Death|Power|Cry|Spin)$/.test(clip.name))||(!!model.asteriusRig&&/^(Asterius(Attack|Slam|Hit)|PilotDeath)$/.test(clip.name))||(!!model.elfMageRig&&/^(Mage(Cast|CastLong|Hit)|PilotDeath)$/.test(clip.name))||(!!model.giantRig&&/^(Giant(Swing|Slam|Hit)|PilotDeath)$/.test(clip.name))||(!!model.elfWarriorRig&&/^(ElfWarrior(Slash|Heavy|Hit)|PilotDeath)$/.test(clip.name))||(!!model.samuraiRig&&/^(Samurai(Slash|Heavy|Cry|Spin|Hit)|PilotDeath)$/.test(clip.name))||(!!model.sorceressRig&&/^(Sorceress(Cast|CastLong|Hit)|PilotDeath)$/.test(clip.name))||(!!model.vikingRig&&/^(Viking(Strike|Guard|Hit|Spin)|PilotDeath)$/.test(clip.name))||(!!model.hunterRig&&/^(Hunter(Aim|Shot|Hit)|PilotDeath)$/.test(clip.name))||(!!model.apprenticeRig&&/^(Apprentice(Cast|CastLong|Hit)|PilotDeath)$/.test(clip.name));action=mixer.clipAction(clip).reset().setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);action.clampWhenFinished=once;action.play();mixer.update(0);return action;};
  if(clips.length)select(clips.find(c=>/idle|stand|breath/i.test(c.name))?.id||clips[0].id);
  return {obj,clips,select,tick:dt=>mixer.update(dt),dispose(){mixer.stopAllAction();mixer.uncacheRoot(obj);resources(obj);}};
 }
 if(model.slime){const inst=makeSlime(model.slime);let mode='Idle';
  return {obj:inst.obj,clips:['Idle','Walk','Attack','Hit','Death'].map(name=>({id:name,name,source:'Процедурна'})),select(id){mode=id;if(['Attack','Hit','Death'].includes(id))inst.oneShot(id);return null;},tick:dt=>inst.update(dt,mode==='Walk'),dispose(){resources(inst.obj);}};
 }
 const inst=await make({... (model.spec||{body:model.body,height:model.height,look:{hat:false},gear:{}}),originalColor:!!model.originalColor,knightHandMotion:!!model.knightHandMotion,asteriusLegacy:!!model.asteriusLegacy});
 if(model.knightHandMotion)inst.obj.userData.knightHandMotion=inst.knightHands.report;
 const clips=inst.reviewAnimations?.()||[];let moving=false;
 return {obj:inst.obj,clips,select(id){const result=inst.reviewPlay(id);moving=!!result&&/^game:(Walk|Run)$/.test(id);return result;},tick:dt=>{inst.update(dt,moving);inst.tick?.(dt);},dispose(){inst.mixer?.stopAllAction();resources(inst.obj,false);}};
}
export function createThumbnailService(){
 let renderer,ctx,disposed=false,working=Promise.resolve();
 function ensure(){if(!renderer){renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});renderer.setSize(220,248,false);ctx=setup(renderer);ctx.camera.aspect=220/248;ctx.camera.updateProjectionMatrix();}}
 return {render(model,needed=()=>true){const task=working.then(async()=>{if(disposed||!needed())return null;ensure();const m=await load(model,ctx,true);let wrap;try{if(disposed)return null;wrap=ctx.frame(m.obj);renderer.render(ctx.scene,ctx.camera);return renderer.domElement.toDataURL('image/webp',.86);}finally{if(wrap)ctx.scene.remove(wrap);m.dispose();}});working=task.catch(()=>{});return task;},dispose(){disposed=true;working.finally(()=>{ctx?.dispose();renderer?.dispose();renderer?.forceContextLoss();});}};
}
// Inventory has at most one active preview. Reuse its WebGL context rather than
// repeatedly destroying and creating GPU contexts alongside the live world.
let inventoryRenderer=null;
function acquirePreviewRenderer(embedded){
 if(embedded&&inventoryRenderer&&!inventoryRenderer.busy&&!inventoryRenderer.renderer.getContext().isContextLost()){
  inventoryRenderer.busy=true;return inventoryRenderer;
 }
 const renderer=new THREE.WebGLRenderer({antialias:!embedded,alpha:false,powerPreference:embedded?'low-power':'high-performance'});
 const entry={renderer,ctx:setup(renderer),busy:true,pooled:false};
 if(embedded&&(!inventoryRenderer||(!inventoryRenderer.busy&&inventoryRenderer.renderer.getContext().isContextLost()))){inventoryRenderer=entry;entry.pooled=true;}
 return entry;
}
export function mountReviewViewer(host,model,onClips,onError){
 delete host.dataset.sorceressBones;delete host.dataset.sorceressClip;delete host.dataset.sorceressFinished;delete host.dataset.vikingBones;delete host.dataset.vikingWeaponParts;delete host.dataset.vikingCapeWeight;delete host.dataset.vikingClip;delete host.dataset.vikingFinished;delete host.dataset.hunterBones;delete host.dataset.hunterClip;delete host.dataset.hunterFinished;delete host.dataset.apprenticeBones;delete host.dataset.apprenticeClip;delete host.dataset.apprenticeFinished;delete host.dataset.samuraiBones;delete host.dataset.samuraiClip;delete host.dataset.samuraiFinished;delete host.dataset.elfWarriorBones;delete host.dataset.elfWarriorClip;delete host.dataset.elfWarriorFinished;delete host.dataset.giantBones;delete host.dataset.giantClip;delete host.dataset.giantFinished;delete host.dataset.elfMageFace;delete host.dataset.elfMageAnisotropy;delete host.dataset.elfMageBones;delete host.dataset.elfMageClip;delete host.dataset.elfMageFinished;delete host.dataset.asteriusRigBones;delete host.dataset.asteriusRigClip;delete host.dataset.asteriusRigFinished;delete host.dataset.knightHandMotion;delete host.dataset.knightHandBones;delete host.dataset.knightHandStatus;delete host.dataset.knightHandPose;delete host.dataset.paletteMaterials;delete host.dataset.paletteMode;delete host.dataset.pilotBones;delete host.dataset.pilotClip;delete host.dataset.pilotFinished;delete host.dataset.pilotSockets;delete host.dataset.pilotSocketsVisible;delete host.dataset.pilotEquipment;delete host.dataset.pilotError;delete host.dataset.pilotRightBlade;delete host.dataset.pilotLeftBlade;delete host.dataset.pilotRightLength;delete host.dataset.pilotLeftLength;delete host.dataset.pilotEngine;delete host.dataset.pilotEngineAction;delete host.dataset.pilotEngineHits;delete host.dataset.pilotEngineCompleted;delete host.dataset.pilotEngineDead;delete host.dataset.pilotEngineRevision;delete host.dataset.pilotEngineImpactFraction;delete host.dataset.giantClubAudit;
 let entry;
 try{entry=acquirePreviewRenderer(!!model.embedded);}catch(e){onError('3D недоступне в браузері');return {dispose(){},select(){},pause(){},speed(){},spin(){}};}
 const {renderer,ctx}=entry;
 const mageModel=model.body===ELF_MAGE_PREVIEW.body||model.elfMageRig||model.elfMageEngine;ctx.setMageLighting(!!mageModel);
 renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio||1,model.elfMageRig||model.elfMageEngine?1.5:1),model.embedded?1:model.elfMageRig||model.elfMageEngine?2:1.6));host.append(renderer.domElement);const controls=new OrbitControls(ctx.camera,renderer.domElement);controls.enableDamping=true;controls.enablePan=false;controls.minPolarAngle=.1;controls.maxPolarAngle=Math.PI*.9;controls.autoRotateSpeed=1.6;
 let disposed=false,raf=0,last=performance.now(),lastDraw=0,modelObj=null,paused=!!model.embedded,speed=1,action=null,wrapper=null,dirty=true;
 const schedule=()=>{if(!disposed&&!raf)raf=requestAnimationFrame(draw);};
 const invalidate=()=>{dirty=true;schedule();};controls.addEventListener('change',invalidate);
 const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);const scale=model.embedded?Math.min(1,420/w,240/h):1;renderer.setSize(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)),false);renderer.domElement.style.width=w+'px';renderer.domElement.style.height=h+'px';ctx.camera.aspect=w/h;ctx.camera.updateProjectionMatrix();invalidate();};const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const syncEngineState=()=>{const s=modelObj?.obj.userData.pilotEngine;if(!model.pilotEngine||!s)return;host.dataset.pilotEngineAction=s.action;host.dataset.pilotEngineHits=String(s.hits);host.dataset.pilotEngineCompleted=String(s.completed);host.dataset.pilotEngineDead=String(s.dead);host.dataset.pilotEngineRevision=String(s.revision);host.dataset.pilotEngineImpactFraction=s.hitAt==null||!s.duration?'':String(s.hitAt/s.duration);if(model.giantEngine)host.dataset.giantClubAudit=JSON.stringify(s.club);};
 let portraitLimits=null;
 const focusMageFace=enabled=>{
  if(!mageModel||!modelObj||!wrapper)return false;
  if(enabled){
   if(!portraitLimits)portraitLimits={min:controls.minDistance,max:controls.maxDistance};
   wrapper.updateMatrixWorld(true);
   const head=modelObj.obj.getObjectByName('Head');
   const target=head?head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,.04,.04)):wrapper.localToWorld(new THREE.Vector3(.029459,.75542,.065));
   const distance=Math.max(.87,.72/Math.max(.4,ctx.camera.aspect));
   controls.minDistance=distance*.5;controls.maxDistance=distance*3;controls.target.copy(target);ctx.camera.position.copy(target).add(new THREE.Vector3(0,.018,distance));ctx.camera.lookAt(target);controls.update();
   host.dataset.elfMageFace='true';
  }else{
   if(portraitLimits){controls.minDistance=portraitLimits.min;controls.maxDistance=portraitLimits.max;portraitLimits=null;}
   controls.reset();host.dataset.elfMageFace='false';
  }
  invalidate();return true;
 };
 const api={focusMageFace,blade(side,mode){const c=modelObj?.obj.userData.pilotBlades;if(!c||!c.select(side,mode))return false;host.dataset.pilotRightBlade=c.state.right.mode;host.dataset.pilotLeftBlade=c.state.left.mode;host.dataset.pilotRightLength=String(c.state.right.length);host.dataset.pilotLeftLength=String(c.state.left.length);invalidate();return true;},sockets(v){if(!modelObj||!model.pilot)return false;const markers=modelObj.obj.userData.pilotSocketMarkers;for(const m of markers)m.visible=!!v;host.dataset.pilotSocketsVisible=String(!!v);invalidate();return true;},select(id){if(!modelObj)return false;if(model.slime&&id==='Death'&&action==='Death')return false;action=modelObj.select(id);syncEngineState();if(model.knightHandPreview&&action){modelObj.focus(controls);host.dataset.knightHandPose=id;}if(model.sorceressRig&&action){host.dataset.sorceressClip=action.getClip().name;host.dataset.sorceressFinished='false';}if(model.vikingRig&&action){host.dataset.vikingClip=action.getClip().name;host.dataset.vikingFinished='false';}if(model.hunterRig&&action){host.dataset.hunterClip=action.getClip().name;host.dataset.hunterFinished='false';}if(model.apprenticeRig&&action){host.dataset.apprenticeClip=action.getClip().name;host.dataset.apprenticeFinished='false';}if(model.samuraiRig&&action){host.dataset.samuraiClip=action.getClip().name;host.dataset.samuraiFinished='false';}if(model.elfWarriorRig&&action){host.dataset.elfWarriorClip=action.getClip().name;host.dataset.elfWarriorFinished='false';}if(model.giantRig&&action){host.dataset.giantClip=action.getClip().name;host.dataset.giantFinished='false';}if(model.elfMageRig&&action){host.dataset.elfMageClip=action.getClip().name;host.dataset.elfMageFinished='false';}if(model.asteriusRig&&action){host.dataset.asteriusRigClip=action.getClip().name;host.dataset.asteriusRigFinished='false';}if(model.pilot&&action){host.dataset.pilotClip=action.getClip().name;host.dataset.pilotFinished='false';}invalidate();return model.slime||!!action;},pause(v){paused=v;invalidate();},speed(v){speed=Math.max(.1,Math.min(2,+v||1));},spin(v){controls.autoRotate=v;invalidate();},reset(){if(mageModel&&portraitLimits)focusMageFace(false);else controls.reset();},dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);ro.disconnect();controls.removeEventListener('change',invalidate);controls.dispose();if(wrapper)ctx.scene.remove(wrapper);renderer.domElement.remove();const oldModel=modelObj;modelObj=null;entry.busy=false;
 // Detach first so close is immediate, then release owned model resources outside the click handler.
 if(entry.pooled){setTimeout(()=>{oldModel?.dispose();},0);}else{oldModel?.dispose();ctx.dispose();renderer.dispose();renderer.forceContextLoss();}}};
 load(model,ctx).then(m=>{if(disposed){if(entry.pooled)setTimeout(()=>m.dispose(),0);else m.dispose();return;}modelObj=m;if(model.elfMageRig||model.elfMageEngine){const quality=applyElfMageTextureQuality(m.obj,renderer.capabilities.getMaxAnisotropy());host.dataset.elfMageAnisotropy=String(quality.anisotropy);}if(model.sorceressRig)host.dataset.sorceressBones=String(m.obj.userData.sorceressBones);if(model.vikingRig){host.dataset.vikingBones=String(m.obj.userData.vikingBones);host.dataset.vikingWeaponParts=String(m.obj.userData.vikingWeaponParts);}if(model.hunterRig)host.dataset.hunterBones=String(m.obj.userData.hunterBones);if(model.apprenticeRig)host.dataset.apprenticeBones=String(m.obj.userData.apprenticeBones);if(model.samuraiRig)host.dataset.samuraiBones=String(m.obj.userData.samuraiBones);if(model.elfWarriorRig)host.dataset.elfWarriorBones=String(m.obj.userData.elfWarriorBones);if(model.giantRig)host.dataset.giantBones=String(m.obj.userData.giantBones);if(model.elfMageRig)host.dataset.elfMageBones=String(m.obj.userData.elfMageBones);if(model.asteriusRig)host.dataset.asteriusRigBones=String(m.obj.userData.asteriusRigBones);if(model.pilotEngine)host.dataset.pilotEngine='ready';if(model.pilot){host.dataset.pilotBones=String(m.obj.userData.pilotBones);host.dataset.pilotSockets=String(m.obj.userData.pilotSocketMarkers.length);}if(model.reviewPalette){host.dataset.paletteMaterials=String(countPalette(m.obj,model.reviewPalette));host.dataset.paletteMode=model.originalColor?'original':'game';}wrapper=ctx.frame(m.obj,controls);if(model.knightHandMotion)host.dataset.knightHandMotion=String(m.obj.userData.knightHandMotion.bones);if(model.knightHandPreview){const report=m.obj.userData.knightHandReport;host.dataset.knightHandBones=String(report.bones);host.dataset.knightHandStatus=report.qualified?'qualified':'experimental';m.focus(controls);}if(model.pilot)api.sockets(!!model.showSockets);if(model.pilotEquipment){api.blade('right',model.rightBlade||'original');api.blade('left',model.leftBlade||'original');host.dataset.pilotEquipment='ready';}invalidate();if(model.body==='nm_druid'){let hands=0,digits=0;m.obj.traverse(o=>{if(/^druid-glove-/.test(o.name))hands++;if(/^digit-/.test(o.name))digits++;});host.dataset.fittedHands=String(hands);host.dataset.fittedDigits=String(digits);}if(model.components?.length)host.dataset.componentCount=String(m.obj.children.length);if(m.obj.userData.werewolfColor)host.dataset.recoloredVertices=String(m.obj.userData.werewolfColor.vertices);else delete host.dataset.recoloredVertices;renderer.render(ctx.scene,ctx.camera);dirty=false;lastDraw=performance.now();onClips(m.clips,api);}).catch(e=>{if(!disposed){host.dataset.pilotError=String(e.message||e);onError(String(e.message||e));}});
 function draw(now){
  raf=0;if(disposed)return;
  const animated=!!modelObj&&!paused&&(model.kind!=='archive'||modelObj.clips.length>0);
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!document.hidden){
   if(animated){modelObj.tick(dt*speed);if(model.vikingRig){const cape=modelObj.obj.getObjectByProperty('uuid',modelObj.obj.userData.vikingCapeUUID);host.dataset.vikingCapeWeight=String(cape?.morphTargetInfluences?.[0]??0);}syncEngineState();if(model.pilot&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.pilotFinished='true';if(model.asteriusRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.asteriusRigFinished='true';if(model.sorceressRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.sorceressFinished='true';if(model.vikingRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.vikingFinished='true';if(model.hunterRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.hunterFinished='true';if(model.apprenticeRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.apprenticeFinished='true';if(model.samuraiRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.samuraiFinished='true';if(model.elfWarriorRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.elfWarriorFinished='true';if(model.giantRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.giantFinished='true';if(model.elfMageRig&&action&&action.clampWhenFinished&&action.paused&&action.time>=action.getClip().duration-1e-4)host.dataset.elfMageFinished='true';}
   controls.update();
   if((animated||dirty)&&(!model.embedded||now-lastDraw>=48)){
    renderer.render(ctx.scene,ctx.camera);dirty=false;lastDraw=now;
   }
  }
  if(animated||controls.autoRotate||dirty||raf)schedule();
 }
 schedule();return api;
}

