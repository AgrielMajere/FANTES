import {SAMURAI_IMPACT,samuraiEngineSupports} from './samurai-preview.mjs';
import {VIKING_IMPACT,vikingEngineSupports} from './viking-preview.mjs';
import {GIANT_CLUB_SOCKET} from './giant-club-contact.mjs';
import {GIANT_IMPACT} from './giant-preview.mjs';
import {ELF_MAGE_IMPACT} from './elf-mage-preview.mjs';
import {HUNTER_BOLT_SOCKET,HUNTER_IMPACT} from './hunter-preview.mjs';
import {SORCERESS_IMPACT,SORCERESS_STAFF_SOCKET} from './sorceress-preview.mjs';
import {APPRENTICE_IMPACT,APPRENTICE_STAFF_SOCKET} from './apprentice-preview.mjs';
import {ASTERIUS_PREVIEW} from './asterius-preview.mjs';
import {createAsteriusMotion} from './asterius-live-motion.mjs';
import {modelGroundSupport} from './rigid-ground-support.mjs';
import {correctHeroWristClip} from './hero-wrist-correction.mjs';
import {measureGripContact,optimizeGripContact} from './knight-grip-contact.mjs';
import {reconstructKnightHands} from './knight-hand-pilot.mjs';
import {fillHeroFingerTracks} from './hero-finger-clips.mjs';
import {exportHeroHandSurfaces} from './hero-hand-surface.mjs';
import {measureHeroPalms} from './hero-palm-fit.mjs';
import {createPilotBladeController} from './pilot-blade-variants.mjs';
import {applyReviewPalette} from './review-palettes.mjs';
import {sasquatchToneRGB} from './sasquatch-settlement.mjs';
import {fitGoblinPauldrons,disposeGoblinPauldrons} from './review-pauldrons.mjs';
export {disposeGoblinPauldrons};
import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { loadModel, softSprite } from './assets.js';
import { bakeRetarget, snapshotRest, findBone } from './retarget.js';
import {prepareMinotaur} from './minotaur-rig.mjs';
import {minotaurPose,minotaurShotDuration,proceduralShotName} from './minotaur-boss-motion.mjs';
import {awilPose,createAwilMotion,advanceAwilGait,AWIL_GAIT_REST} from './awil-motion.mjs';
import {fitDruidGloves,updateDruidGloves} from './druid-hands.mjs';
import {inPlaceLocomotion,closeLocomotionLoop} from './animation-motion.mjs';
import {isolateElemental} from './elemental-variants.mjs';
import {wolfAction} from './wolf-action.mjs';
import {weaponGripFrame} from './weapon-grip.mjs';
import {fitIronSword} from './review-iron-sword.mjs';
import {HEADWEAR,fitReviewHeadwear} from './review-headwear.mjs';
import { buildWeapon, buildCape, buildWizardHat, buildHood, buildCrown } from './weapons.js';

// Figures: realistic humans, armoured soldiers, procedural skeletons and slimes,
// animated by mocap (walk/idle) + KayKit combat clips retargeted at load time.

export const BODIES = {
  man: { file: 'man', height: 1.80, yaw: 0, walk: ['x', 'walk'], run: ['x', 'run'] },
  woman: { file: 'woman', height: 1.68, yaw: 0, walk: ['x', 'walk'], run: ['x', 'run'] },
  soldier: { file: 'soldier', height: 1.86, yaw: Math.PI, walk: ['s', 'Walk'], run: ['s', 'Run'], idle: ['s', 'Idle'] },
  bones: { file: 'anims_x', height: 1.78, yaw: 0, walk: ['x', 'walk'], run: ['x', 'run'] },
  gen_berserker: { file: 'gen_berserker', height: 1.95, yaw: 0, walk: ['x', 'walk'], run: ['x', 'run'], gen: true },
  gen_berserker2: { file: 'gen_berserker2', height: 1.95, yaw: 0, walk: ['x', 'walk'], run: ['x', 'run'], gen: true }
};
const K = { Attack1H: '1H_Melee_Attack_Chop', Slash: '1H_Melee_Attack_Slice_Diagonal', SlashH: '1H_Melee_Attack_Slice_Horizontal', Stab: '1H_Melee_Attack_Stab',
  Attack2H: '2H_Melee_Attack_Chop', Slice2H: '2H_Melee_Attack_Slice', Spin: '2H_Melee_Attack_Spin', Shoot: '1H_Ranged_Shoot', Bow: '2H_Ranged_Shoot', Aim: '2H_Ranged_Aiming',
  Cast: 'Spellcast_Shoot', CastLong: 'Spellcast_Long', Raise: 'Spellcast_Raise', Dual: 'Dualwield_Melee_Attack_Chop', DualStab: 'Dualwield_Melee_Attack_Stab', DualSlice: 'Dualwield_Melee_Attack_Slice',
  Throw: 'Throw', Block: 'Block', Blocking: 'Blocking', Hit: 'Hit_A', HitB: 'Hit_B', Death: 'Death_A', DeathB: 'Death_B', Dodge: 'Dodge_Backward', DodgeF: 'Dodge_Forward',
  Cheer: 'Cheer', PickUp: 'PickUp', Use: 'Use_Item', Interact: 'Interact', Jump: 'Jump_Full_Short', Kick: 'Unarmed_Melee_Attack_Kick', Punch: 'Unarmed_Melee_Attack_Punch_A',
  Sit: 'Sit_Floor_Idle', Lie: 'Lie_Idle', CombatIdle: '2H_Melee_Idle' };
const ALIAS = { Walking_A: 'Walk', Running_A: 'Run', '2H_Melee_Idle': 'Idle', Talk: 'Shake' };

let SRC = null;
function sources(){
  if(!SRC) SRC = Promise.all([loadModel('anims_x'), loadModel('anims_s'), loadModel('anims_k')]).then(([x, s, k]) => ({ x, s, k, rest: { x: snapshotRest(x.scene), s: snapshotRest(s.scene), k: snapshotRest(k.scene) } })).catch(e=>{SRC=null;throw e;});
  return SRC;
}
const rigs = new Map();
async function rig(body){
  if(rigs.has(body)) return rigs.get(body);
  const p = (async () => {
    const def = BODIES[body];
    const A = def.pilotEngine?null:await sources();
    let g = body === 'bones' ? { scene: A.x.scene.clone(true) } : await loadModel(def.file);
    if(def.isolateNode)g=isolateElemental(g,def.isolateNode,def.removeSibling);
    if(def.minotaurRig){prepareMinotaur(g.scene);}
    g.scene.updateMatrixWorld(true);
    let top = 0, head = 0, y0 = 0; g.scene.traverse(o => { if(/HeadTop_End$/.test(o.name)) top = o.getWorldPosition(new THREE.Vector3()).y; if(/Head$/.test(o.name) && !/Top/.test(o.name)) head = o.getWorldPosition(new THREE.Vector3()).y; });
    if(def.gen || def.bbox){ const bb = new THREE.Box3().setFromObject(g.scene, true); const sz = bb.getSize(new THREE.Vector3()); top = def.fit === 'max' ? Math.max(sz.x, sz.y, sz.z) : sz.y; y0 = bb.min.y; }
    const R = { g, A, clips: {}, h: top || head*1.09 || 1.8, y0, def, body };
    return R;
  })();
  rigs.set(body,p);p.catch(()=>{if(rigs.get(body)===p)rigs.delete(body);});
  return p;
}
function clipFrom(R, name){
  if(R.clips[name] !== undefined) return R.clips[name];
  const { A, g, def } = R;
  let out = null;
  if(def.static){ R.clips[name] = null; return null; }
  // Non-humanoid ambient animals must never be retargeted to a human skeleton.
  if(def.nativeClips){
    const source=def.nativeClips[name],clip=source&&(g.animations||[]).find(c=>c.name===source);
    if(!clip){R.clips[name]=null;return null;}
    if(name==='Idle'&&def.idleFrame){const tracks=clip.tracks.map(t=>{const values=Array.from(t.createInterpolant().evaluate(0));const k=t.clone();k.times=new Float32Array([0]);k.values=new Float32Array(values);return k;});R.clips[name]=new THREE.AnimationClip('Idle',1,tracks);return R.clips[name];}
    R.clips[name]=name==='Walk'&&!def.pilotEngine?closeLocomotionLoop(inPlaceLocomotion(clip,g.scene,findBone(g.scene,'Hips'))):clip;return R.clips[name];
  }
  if(R.body==='nm_alpha_wolf'){R.clips[name]=wolfAction(g.animations||[],g.scene,findBone(g.scene,'Hips'),R.h,name);return R.clips[name];}
  const kobold=R.body==='nm_kobold'||R.body==='nm_kobold2';
  if(kobold){
    const idle=(g.animations||[]).find(c=>/^idle$/i.test(c.name));
    if(name==='Idle'&&idle){R.clips[name]=idle;return idle;}
    const keys=['Hips','Head','LeftArm','RightArm','LeftUpLeg','RightUpLeg','LeftHand','RightHand','LeftFoot','RightFoot'];
    if(!keys.every(k=>findBone(g.scene,k)?.isBone)){
      R.clips[name]=null;return null;
    }
  }
  if(def.own && !def.npcNative&&!kobold){ R.clips[name] = ownClip(g.animations || [], name); return R.clips[name]; }
  if(def.npcNative && (name==='Walk'||name==='Run')){const native=(g.animations||[]).find(c=>c.name.toLowerCase()===name.toLowerCase())||null;R.clips[name]=closeLocomotionLoop(inPlaceLocomotion(native,g.scene,findBone(g.scene,'Hips')));if(def.heroNative)R.clips[name]=correctHeroWristClip(R.clips[name],g.scene,name);return R.clips[name];}
  const direct = (src, cn) => {
    const S = A[src]; const c = S.animations.find(a => a.name === cn); if(!c) return null;
    if(R.body === 'bones' && src === 'x') return c;   // the bones rig IS the Xbot skeleton
    if((def.npcNative||kobold) && !['Hips','LeftArm','RightArm','LeftUpLeg','RightUpLeg','Head'].every(k=>findBone(g.scene,k))) return null;
    const restore=kobold?snapshotRest(g.scene):null;
    try { return bakeRetarget(c, S.scene, g.scene, { name,hands:!!def.heroNative }); } catch(e){if(!kobold)throw e;console.warn('Kobold retarget failed',R.body,name,e.message);return null;} finally { A.rest[src]();restore?.(); }
  };
  if(name === 'Idle') out = def.idle ? direct(...def.idle) : direct('x', 'idle');
  else if(name === 'Walk') out = direct(...def.walk);
  else if(name === 'Run') out = direct(...def.run);
  else if(name === 'Nod') out = direct('x', 'agree');
  else if(name === 'Shake') out = direct('x', 'headShake');
  else if(name === 'Sad') out = direct('x', 'sad_pose');
  else if(name === 'Sneak') out = direct('x', 'sneak_pose');
  else if(K[name] && (!def.npcNative||def.combatNative)){
    const c = A.k.animations.find(a => a.name === K[name]); const ref = A.k.animations.find(a => a.name === 'Unarmed_Idle');
    const idle = clipFrom(R, 'Idle');
    if(c && ref && idle){const restore=kobold?snapshotRest(g.scene):null;try{out = bakeRetarget(c, A.k.scene, g.scene, { name,hands:!!def.heroNative, srcRef: { clip: ref, time: 0 }, tgtRef: { clip: idle, time: 0 } });}catch(e){if(!kobold)throw e;console.warn('Kobold combat retarget failed',R.body,name,e.message);}finally{A.rest.k();restore?.();} }
  }
  if(out&&(name==='Walk'||name==='Run'))out=closeLocomotionLoop(out);
  if(out&&def.heroNative){out=fillHeroFingerTracks(out,g.scene,g.animations||[],name);out=correctHeroWristClip(out,g.scene,name);}
  R.clips[name] = out;
  return out;
}
// creatures that bring their own animations: pick a clip by what its name says
const OWN = { Idle: /idle|stand|breath|look|howl|sit/i, Walk: /walk|move|crawl|swim/i, Run: /run|gallop|trot|sprint|fly|charge/i,
  Death: /death|die|dead/i, Hit: /hit|recoil|damage|hurt/i, Cheer: /howl|roar|cheer|taunt|intimid|dance/i,
  Attack: /attack|bite|claw|swipe|strike|slash|combo|punch/i };
function ownClip(list, name){
  if(!list.length) return null;
  const key = /Attack|Slash|Stab|Spin|Kick|Punch|Dual|Bow|Shoot|Cast|Throw|Slice/.test(name) ? 'Attack' : OWN[name] ? name : null;
  const good = list.filter(c => c.duration > .2 && !/t-?pose|startpose|^pose|bind/i.test(c.name));
  const pool = good.length ? good : list;
  const re = key && OWN[key];
  return (re && pool.find(c => re.test(c.name))) || (name === 'Idle' ? pool[0] : null) || pool[0];
}
export function findBoneOf(inst, k){ inst._b = inst._b || {}; if(!(k in inst._b)) inst._b[k] = findBone(inst.obj, k); return inst._b[k]; }
export async function preload(bodies, clipNames){
  for(const b of bodies){ const R = await rig(b); (clipNames || []).forEach(n => clipFrom(R, n)); }
}

// ---------- procedural skeleton body ----------
let boneMat = null;
function buildBones(root, o){
  boneMat = boneMat || new THREE.MeshStandardMaterial({ color: '#ddd3bc', roughness: .62, metalness: 0 });
  const mat = o.boneColor ? new THREE.MeshStandardMaterial({ color: o.boneColor, roughness: .62 }) : boneMat;
  const dark = new THREE.MeshStandardMaterial({ color: '#0a0806', roughness: 1 });
  const B = k => findBone(root, k);
  const limb = (a, b, r) => { const A = B(a), Bb = B(b); if(!A || !Bb) return; const v = Bb.position.clone(); const L = v.length(); if(L < 1e-3) return;
    const g = new THREE.CapsuleGeometry(r, Math.max(.01, L - r*2), 4, 8); const ms = new THREE.Mesh(g, mat); ms.castShadow = true;
    ms.position.copy(v).multiplyScalar(.5); ms.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); A.add(ms);
    // knobby joint
    const j = new THREE.Mesh(new THREE.SphereGeometry(r*1.35, 8, 6), mat); j.castShadow = true; A.add(j); };
  ['Left', 'Right'].forEach(s => {
    limb(s + 'Shoulder', s + 'Arm', 1.2); limb(s + 'Arm', s + 'ForeArm', 2.1); limb(s + 'ForeArm', s + 'Hand', 1.4); limb(s + 'UpLeg', s + 'Leg', 2.7); limb(s + 'Leg', s + 'Foot', 2.1); limb(s + 'Foot', s + 'ToeBase', 1.8);
    const hand = B(s + 'Hand'); if(hand){ const hb = new THREE.Mesh(new THREE.BoxGeometry(4, 7, 1.8), mat); hb.position.y = 4; hb.castShadow = true; hand.add(hb); }
  });
  limb('Hips', 'Spine', 1.6); limb('Spine', 'Spine1', 1.6); limb('Spine1', 'Spine2', 1.6); limb('Spine2', 'Neck', 1.4); limb('Neck', 'Head', 1.3);
  // ribcage
  const sp1 = B('Spine1'), sp2 = B('Spine2');
  [[sp1, 2, 11, 7], [sp1, 7, 12, 8], [sp2, 0, 12.5, 8.5], [sp2, 5, 12, 8], [sp2, 10, 10.5, 7.2], [sp2, 14, 8.5, 6]].forEach(([bn, y, rx, rz]) => { if(!bn) return;
    const t = new THREE.Mesh(new THREE.TorusGeometry(1, .09, 5, 20, Math.PI*1.72), mat); t.rotation.x = Math.PI/2; t.rotation.z = Math.PI/2 + Math.PI*.14; t.scale.set(rx, rz, rx*.9); t.position.set(0, y, 1.5); t.castShadow = true; bn.add(t); });
  if(sp2){ const st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 16, 1.4), mat); st.position.set(0, 6, 9.4); sp2.add(st); }
  // pelvis
  const hips = B('Hips'); if(hips){ const pv = new THREE.Mesh(new THREE.TorusGeometry(8, 2.2, 8, 20), mat); pv.rotation.x = Math.PI/2 - .3; pv.scale.set(1, .8, 1); pv.position.y = -3; pv.castShadow = true; hips.add(pv); }
  // skull
  const head = B('Head');
  if(head){
    const sk = new THREE.Group(); sk.position.set(0, 8.5, 1.2); head.add(sk);
    const cr = new THREE.Mesh(new THREE.SphereGeometry(9.6, 20, 16), mat); cr.scale.set(.95, 1.08, 1.12); cr.castShadow = true; sk.add(cr);
    const face = new THREE.Mesh(new THREE.SphereGeometry(7.4, 16, 12), mat); face.position.set(0, -4.2, 4.2); face.scale.set(1, .9, .85); sk.add(face);
    [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(2.7, 12, 10), dark); e.position.set(s*3.6, -1.2, 8.4); sk.add(e); });
    const nose = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.6, 3), dark); nose.position.set(0, -4.6, 10.2); nose.rotation.x = Math.PI; sk.add(nose);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(9, 3, 7), mat); jaw.position.set(0, -10.2, 5.6); jaw.castShadow = true; sk.add(jaw);
    const teeth = new THREE.Mesh(new THREE.BoxGeometry(7, 1.4, 1), new THREE.MeshStandardMaterial({ color: '#efe6cf', roughness: .4 })); teeth.position.set(0, -8.2, 9.2); sk.add(teeth);
    const ec = o.eyes || '#ff5a2a';
    [-1, 1].forEach(s => { const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: ec, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(5, 5, 1); gl.position.set(s*3.6, -1.2, 9); sk.add(gl);
      const core = new THREE.Mesh(new THREE.SphereGeometry(.9, 8, 6), new THREE.MeshBasicMaterial({ color: ec })); core.position.set(s*3.6, -1.2, 9.6); sk.add(core); });
  }
}

// ---------- figure factory ----------
// spec: { body, height, width, look:{...}, gear:{ right:{type,...}, left:{type,...}, cape, hat, ears, tusks, robe, crown }, idle }
// An audit clone, never a playable appearance or an edit to the cached source.
export async function auditKnightHandPilot(){
 const R=await rig('nm_review_armored_knight');
 const obj=skClone(R.g.scene);
 try{return reconstructKnightHands(obj,findBone);}
 finally{obj.traverse(m=>{if(m.isSkinnedMesh){m.skeleton?.dispose();}});}
}
export async function auditKnightHandMotion(){
 const inst=await make({body:'nm_review_armored_knight',height:1.85,knightHandMotion:true,gear:{right:{type:'sword'},left:{type:'shield'}}});
 try{
  const clips=[];
  for(const name of ['Idle','Walk','Run','Attack1H','Slash','Stab','Block','Hit','Death']){
   const action=inst.reviewPlay('game:'+name);
   if(!action)throw Error('Missing pilot action '+name);
   const duration=action.getClip().duration,poses=[];
   for(let i=0;i<=12;i++){
    action.time=duration*i/12;inst.update(0,name==='Walk'||name==='Run');inst.obj.updateMatrixWorld(true);
    poses.push(inst.knightHands.auditPose());
   }
   clips.push({name,frames:poses.length,edges:poses[0].edges,minRatio:Math.min(...poses.map(p=>p.minRatio)),maxStretch:Math.max(...poses.map(p=>p.maxStretch)),overDouble:poses.reduce((s,p)=>s+p.overDouble,0),underHalf:poses.reduce((s,p)=>s+p.underHalf,0),nonFinite:poses.reduce((s,p)=>s+p.nonFinite,0)});
  }
  return {staticQualified:inst.knightHands.report.qualified,grip:inst.knightGrip,clips,attachments:['right','left'].map(k=>({key:k,bone:inst.attached[k]?.parent?.name||null,attached:!!inst.attached[k]?.parent?.isBone})),motionQualified:clips.every(c=>c.edges>0&&!c.nonFinite&&!c.overDouble&&!c.underHalf)};
 }finally{
  inst.mixer.stopAllAction();inst.obj.traverse(m=>{if(m.isSkinnedMesh){m.skeleton.dispose();if(m.userData.ownedGeometry)m.geometry.dispose();}});
 }
}
export async function make(spec){
  spec = spec || {};
  const body = spec.body || 'man';
  const R = await rig(body);
  const def = R.def;
  if(body===ASTERIUS_PREVIEW.body&&!spec.asteriusLegacy){
   // Preserve the authoritative body identifier, height, collision and combat
   // controller. Only the rendered model and animation implementation change.
   const g=await loadModel(ASTERIUS_PREVIEW.asset.replace(/\.glb$/,''));
   g.scene.updateMatrixWorld(true);
   const height=new THREE.Box3().setFromObject(g.scene,true).getSize(new THREE.Vector3()).y;
   if(!(height>0))throw Error('Invalid Asterius skeletal height');
   return makeSoftCreature({...R,g,h:height,asteriusSkeletal:true},spec);
  }
  if(def.procedural)return makeSoftCreature(R,spec);
  const obj = body === 'bones' ? R.g.scene.clone(true) : skClone(R.g.scene);
  // Explicit opt-in on a private figure only. No cached rig or live hero changes.
  let knightHands=null;
  if(spec.knightHandMotion){
    if(body!=='nm_review_armored_knight')throw Error('Hand motion pilot is only calibrated for the armored knight');
    knightHands=reconstructKnightHands(obj,findBone,{preview:true});
    if(!knightHands.report.qualified){obj.traverse(m=>{if(m.isSkinnedMesh){m.skeleton.dispose();if(m.userData.ownedGeometry)m.geometry.dispose();}});throw Error('Hand deformation gate failed');}
  }
  const look = spec.look || {};
  const morphs = [];
  if(body === 'bones') buildBones(obj, look);
  obj.traverse(m => {
    if(!m.isMesh) return;
    m.castShadow = true; m.receiveShadow = !m.isSkinnedMesh; m.frustumCulled = false;
    if(body === 'bones') return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const nm = mats.map(src => {
      const mt = src.clone();
      if(def.palette&&!spec.originalColor)applyReviewPalette(mt,def.palette);
      if(body==='nm_review_sasquatch'&&look.sasquatchTone&&mt.color){const c=mt.color;c.setRGB(...sasquatchToneRGB([c.r,c.g,c.b],look.sasquatchTone));mt.userData={...mt.userData,sasquatchTone:[...look.sasquatchTone]};}
      const n = (src.name || '') + ' ' + (m.name || '');
      if(/Outfit_Top/.test(n) && look.top) mt.color.set(look.top);
      if(/Outfit_Bottom/.test(n) && look.bottom) mt.color.set(look.bottom);
      if(/Footwear/.test(n) && look.shoes) mt.color.set(look.shoes);
      if(/Headwear/.test(n)){ if(look.hat === false) m.visible = false; else if(look.hat) mt.color.set(look.hat); }
      if(/Beard/.test(n) && look.beard === false) m.visible = false;
      if(/Beard|Hair/.test(n) && look.hair) mt.color.set(look.hair);
      if(/Wolf3D_Skin|Wolf3D_Body|Ch03/.test(n) && look.skin){ mt.color.set(look.skin); }
      if(/Eye/.test(n) && look.eyes){ mt.color.set(look.eyes); mt.emissive = new THREE.Color(look.eyes); mt.emissiveIntensity = .6; }
      if(/Vanguard/.test(n) && look.armor) mt.color.set(look.armor);
      if(/Vanguard/.test(n) && !/Visor/.test(n) && look.metal){ mt.metalness = .92; mt.roughness = .3; mt.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n { float l = dot(diffuseColor.rgb, vec3(.3,.59,.11)); diffuseColor.rgb = vec3(clamp(.35 + l*1.1, 0., 1.))*diffuse; }'); }; mt.customProgramCacheKey = () => 'metalArmor'; }
      if(/Vanguard_Visor/.test(n) && look.visor){ mt.emissive = new THREE.Color(look.visor); mt.emissiveIntensity = 1.5; }
      if(def.gen){ mt.metalness = Math.min(mt.metalness || 0, .2); mt.roughness = Math.min(mt.roughness == null ? .6 : mt.roughness, .62); }
      mt.envMapIntensity = .9;
      if(body === 'woman' && !look.raw){
        mt.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n { float l = dot(diffuseColor.rgb, vec3(.3,.59,.11)); vec3 tint = vec3(l)*vec3(1.0,.93,.82); float sat = smoothstep(.25,.6, max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b) - min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)); diffuseColor.rgb = mix(diffuseColor.rgb, tint*.8, .75*sat); }'); };
        mt.customProgramCacheKey = () => 'womanTone';
      }
      if(mt.roughness != null && /Skin|Body|Head/.test(n)) mt.roughness = Math.max(mt.roughness, .55);
      return mt;
    });
    m.material = Array.isArray(m.material) ? nm : nm[0];
    if(m.morphTargetDictionary && m.morphTargetInfluences){ const k = m.morphTargetDictionary.mouthOpen, s = m.morphTargetDictionary.mouthSmile; if(k != null || s != null) morphs.push({ m, open: k, smile: s }); }
  });
  const handFit=def.heroNative?measureHeroPalms(R.g.scene,findBone):null;
  const H = spec.height || def.height;
  const scale = H/R.h;
  const inner = new THREE.Group(); inner.add(obj); inner.scale.set(scale*(spec.width || 1), scale, scale*(spec.width || 1)); inner.rotation.y = def.yaw; if(R.y0) inner.position.y = -R.y0*scale;
  const wrap = new THREE.Group(); wrap.add(inner);
  wrap.updateMatrixWorld(true);
  if(def.isolateNode||def.centerStatic){const bb=new THREE.Box3().setFromObject(wrap,true),center=bb.getCenter(new THREE.Vector3());inner.position.x-=center.x;inner.position.z-=center.z;inner.position.y+=(def.hoverHeight||0)-bb.min.y;wrap.updateMatrixWorld(true);}
  // body build: proportions on top of the overall height/width (bone scaling; clips only key rotations + hips position)
  const BLD = def.pilotEngine?null:spec.build;
  if(BLD && body !== 'bones'){
    const fb = k => findBone(obj, k), _w = new THREE.Vector3();
    const footY = () => { const f = fb('LeftFoot') || fb('LeftToeBase'); return f ? f.getWorldPosition(_w).y : 0; };
    const y0 = footY();
    if(BLD.head && fb('Head')) fb('Head').scale.multiplyScalar(BLD.head);
    if(BLD.neck && fb('Neck')) fb('Neck').scale.multiplyScalar(BLD.neck);
    if(BLD.shoulders) ['LeftShoulder', 'RightShoulder'].forEach(k => { const b = fb(k); if(b) b.position.x *= BLD.shoulders; });
    if(BLD.arms) ['LeftArm', 'RightArm'].forEach(k => { const b = fb(k); if(b) b.scale.multiplyScalar(BLD.arms); });
    if(BLD.legs) ['LeftUpLeg', 'RightUpLeg'].forEach(k => { const b = fb(k); if(b) b.scale.multiplyScalar(BLD.legs); });
    if(BLD.torso && fb('Spine1')){ const b = fb('Spine1'); b.scale.set(b.scale.x*BLD.torso, b.scale.y, b.scale.z*BLD.torso); ['LeftShoulder', 'RightShoulder', 'Neck'].forEach(k => { const c = fb(k); if(c && c.parent && c.parent !== b) {} }); }
    wrap.updateMatrixWorld(true);
    const dy = y0 - footY(); inner.position.y += dy;
    wrap.updateMatrixWorld(true);
  }

  const mixer = new THREE.AnimationMixer(obj);
  const actions = {}; let cur = null, curName = '', onceCb = null, locked = 0;
  function act(name){ if(actions[name]) return actions[name]; const c = clipFrom(R, name); if(!c) return null; return (actions[name] = mixer.clipAction(c)); }
  function play(name, o){
    o = o || {};
    name = ALIAS[name] || name;
    let a = act(name); if(!a){ a = act('Idle'); name = 'Idle'; } if(!a) return null;
    if(a === cur && !o.restart){ if(o.speed) a.setEffectiveTimeScale(o.speed); return a; }
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.setEffectiveTimeScale(o.speed || 1);
    a.setLoop(o.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = !!o.once;
    if(cur && cur !== a){for(const old of Object.values(actions))if(old!==cur&&old!==a&&old.isRunning())old.stop();a.crossFadeFrom(cur, o.fade == null ? .16 : o.fade, false);}
    a.play(); cur = a; curName = name;
    return a;
  }
  // gear
  const pilotBlades=def.pilotEquipment?createPilotBladeController(obj,{cloneGeometry:true}):null;
  const gear = def.pilotEngine?{}:(spec.gear || {});
  // Provisional action-aware finger poses, within the certified curl range.
  // Equipment contact itself is not certified by the edge audit.
  let handCurl=[0,0];
  function poseKnightHands(dt,immediate=false){
    if(!knightHands)return;
    const name=curName.replace(/^game:/,'');
    const open=/Cast|Raise|Cheer|Interact|PickUp|Death|Hit/i.test(name);
    const combat=/Attack|Slash|Stab|Slice|Spin|Block|Shoot|Punch|Dual|Aim/i.test(name);
    const goal=[gear.left&&!open?.32:open?.05:combat?.44:.18,gear.right&&!open?.55:open?.05:combat?.44:.18];
    for(let i=0;i<2;i++)handCurl[i]+=(goal[i]-handCurl[i])*(immediate?1:1-Math.exp(-Math.max(0,dt)*14));
    knightHands.setCurl(handCurl[0],handCurl[1]);
  }
  const attached = {};
  const druidGloves=body==='nm_druid'?fitDruidGloves(obj,findBone,H):[];
  if(druidGloves.length)updateDruidGloves(druidGloves,'Idle',1,gear);
  const _s = new THREE.Vector3();
  function attach(boneKey, objG, pos, rot, sc){
    const b = findBone(obj, boneKey); if(!b) return null;
    const holder = new THREE.Group(); b.add(holder); b.updateMatrixWorld(true); b.getWorldScale(_s);
    const k = 1/_s.x*(sc || 1); holder.scale.set(k, k*_s.x/_s.y, k*_s.x/_s.z);
    if(pos) holder.position.set(pos[0]/_s.x, pos[1]/_s.y, pos[2]/_s.z);
    if(rot) holder.rotation.set(rot[0], rot[1], rot[2]);
    holder.add(objG); objG.traverse(o => { if(o.isMesh){ o.castShadow = true; } });
    return holder;
  }
  // grip computed in the rest pose: weapon +Y along the fist axis (world forward, tilted up by `lift`),
  // weapon +X along the fingers, offset into the palm.
  function grip(side, w, lift, roll, off){
    const b=findBone(obj,side+'Hand');if(!b)return null;
    const wrist=b.getWorldPosition(new THREE.Vector3()),elbow=findBone(obj,side+'ForeArm')?.getWorldPosition(new THREE.Vector3());
    const digit=b.children.find(c=>/HandMiddle1$/.test(c.name))||b.children.find(c=>/HandIndex1$/.test(c.name));
    const fit=handFit?.[side],finger=digit?.getWorldPosition(new THREE.Vector3())||(fit?.localCenter?b.localToWorld(new THREE.Vector3(...fit.localCenter)):undefined);
    const forward=new THREE.Vector3(0,lift||0,1).applyAxisAngle(new THREE.Vector3(0,1,0),def.yaw);
    const {position,quaternion}=weaponGripFrame({wrist,finger,elbow,forward,height:H,vertical:!!VERT[w.userData.type],side,off:off??.03});
    if(roll)quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),roll));
    const holder=new THREE.Group();b.add(holder);
    holder.quaternion.copy(b.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(quaternion));
    holder.position.copy(b.worldToLocal(position));
    b.getWorldScale(_s);holder.scale.set(1/_s.x,1/_s.y,1/_s.z).multiplyScalar(Math.max(1,H/1.8));
    holder.add(w);w.traverse(o=>{if(o.isMesh)o.castShadow=true;});
    return holder;
  }
  // pose the figure in its idle frame so grips match how weapons are held at rest
  play(spec.idle || 'Idle', { fade: 0 }); mixer.update(0); wrap.updateMatrixWorld(true);
  if(gear.reviewPauldrons){try{const source=await loadModel('review_69074228e33e10592821');attached.reviewPauldrons=fitGoblinPauldrons(source.scene,obj,findBone,H);}catch(e){attached.reviewPauldrons=[];attached.reviewPauldronsError=String(e.message||e);console.warn('Goblin pauldrons fit:',e.message);}}
  if(def.own){ // own clips may move/rotate the root: put the posed creature back on the ground, centred
    const bb = new THREE.Box3().setFromObject(obj, true); if(!bb.isEmpty()){ const c = bb.getCenter(new THREE.Vector3()); inner.position.y -= bb.min.y; inner.position.x -= c.x; inner.position.z -= c.z; wrap.updateMatrixWorld(true); } }
  // Small detachable national insignia: fit against the posed sleeve, without changing the original GLB.
  if(def.ukrainePatch){
    const arm=findBone(obj,'LeftArm'),elbow=findBone(obj,'LeftForeArm');
    if(arm&&elbow){
      const a=arm.getWorldPosition(new THREE.Vector3()),b=elbow.getWorldPosition(new THREE.Vector3()),axis=b.clone().sub(a).normalize();
      const shoulder=a.clone().lerp(b,.34),torso=findBone(obj,'Spine2')||findBone(obj,'Spine');
      const out=shoulder.clone().sub(torso?torso.getWorldPosition(new THREE.Vector3()):new THREE.Vector3(0,shoulder.y,0));
      out.addScaledVector(axis,-out.dot(axis));if(out.lengthSq()<1e-5){out.set(0,0,1);out.addScaledVector(axis,-out.dot(axis));}out.normalize();
      const k=H/1.8,w=.082*k,h=.05*k,ray=new THREE.Raycaster(shoulder.clone().addScaledVector(out,.35*k),out.clone().negate(),0,.35*k);
      const meshes=[];obj.traverse(m=>{if(m.isMesh&&m.visible){if(m.isSkinnedMesh)m.computeBoundingSphere();meshes.push(m);}});
      const hit=ray.intersectObjects(meshes,false).find(hit=>hit.point.distanceTo(shoulder)<.17*k);
      const center=hit?hit.point.clone().addScaledVector(out,.004*k):shoulder.clone().addScaledVector(out,.085*k);
      const up=axis.clone().negate(),right=new THREE.Vector3().crossVectors(up,out).normalize();up.crossVectors(out,right).normalize();
      const patch=new THREE.Group();patch.name='ukraine-shoulder-flag';patch.userData.surfaceFit=!!hit;
      const strip=(name,color,y)=>{const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h/2),new THREE.MeshStandardMaterial({color,roughness:.9,metalness:0,side:THREE.DoubleSide}));mesh.name=name;mesh.position.y=y;patch.add(mesh);};
      strip('flag-blue','#0057b7',h/4);strip('flag-yellow','#ffd700',-h/4);
      const holder=new THREE.Group();arm.add(holder);holder.name='ukraine-flag-holder';holder.position.copy(arm.worldToLocal(center));holder.quaternion.copy(arm.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,out))));arm.getWorldScale(_s);holder.scale.set(1/_s.x,1/_s.y,1/_s.z);holder.add(patch);attached.ukrainePatch=holder;
    }
  }
  const VERT = { staff: 1, scepter: 1, bow: 1 };
  const LIFT = { staff: 4, scepter: .6, sword: -.15, greatsword: -.1, axe: -.1, mace: -.1, club: -.1, dagger: -.3, bow: 5 };
  if(gear.right){
    let w;
    if(gear.right.reviewAsset==='review_iron_sword'&&gear.right.type==='sword'){
      try{const archive=await loadModel('review_c1fae0ac3bd61c751b09');w=fitIronSword(archive.scene,1.1);}
      catch(e){attached.reviewSwordError=String(e.message||e);console.warn('Iron sword fit',e.message);}
    }
    if(!w)w=buildWeapon(gear.right.type,gear.right);
    if(w){w.userData.type=gear.right.type;attached.right=grip('Right',w,LIFT[gear.right.type]);attached.rightObj=w;if(attached.right&&w.userData.reviewAsset==='review_iron_sword')attached.reviewSword=w;}
  }
  if(gear.left){
    const w = buildWeapon(gear.left.type, gear.left);
    if(w){ w.userData.type = gear.left.type;
      if(gear.left.type === 'shield'){ const sc = (gear.left.kite ? .85 : .9)*Math.max(1, H/1.8); w.scale.setScalar(sc); attached.left = attach('LeftForeArm', w, [0, 0, 0], [0, 0, 0]);
        // orient the shield face outward from the forearm in rest pose
        const fa = findBone(obj, 'LeftForeArm'),hand=findBone(obj,'LeftHand');
        if(fa&&hand&&attached.left){
        const fq = fa.getWorldQuaternion(new THREE.Quaternion()); const out = new THREE.Vector3(.35, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), def.yaw).normalize();
        const up = new THREE.Vector3(0, 1, 0); const xx = new THREE.Vector3().crossVectors(up, out).normalize(); const yy = new THREE.Vector3().crossVectors(out, xx);
        const wq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, yy, out));
        attached.left.quaternion.copy(fq.clone().invert().multiply(wq));
        const mid = fa.getWorldPosition(new THREE.Vector3()).lerp(hand.getWorldPosition(new THREE.Vector3()), .55).addScaledVector(out, .07*H/1.8);
        attached.left.position.copy(fa.worldToLocal(mid));
        }
      }
      else attached.left = grip('Left', w, LIFT[gear.left.type], gear.left.type === 'bow' ? Math.PI/2 : 0, gear.left.type === 'bow' ? .02 : .03);
      attached.leftObj = w;
    }
  }
  // Fit only the known procedural sword on the opt-in pilot. Archived
  // swords have different geometry and must be measured independently.
  let knightGrip=null;
  if(knightHands&&attached.right&&attached.rightObj?.userData.gripHandle){
   const weapon=attached.rightObj,handle=weapon.userData.gripHandle,holder=attached.right;
   knightHands.setCurl(.32,.55);wrap.updateMatrixWorld(true);
   const fit=optimizeGripContact(knightHands.contactSamples('Right',weapon),handle);
   const previous=holder.position.clone();
   if(fit.applied){const target=weapon.localToWorld(new THREE.Vector3(...fit.best.offset));holder.position.copy(holder.parent.worldToLocal(target));}
   wrap.updateMatrixWorld(true);
   const actual=measureGripContact(knightHands.contactSamples('Right',weapon),handle);
   const accepted=fit.applied&&actual.score<fit.baseline.score&&actual.penetrating<=fit.baseline.penetrating&&actual.deepest<=fit.baseline.deepest+.0005;
   if(!accepted)holder.position.copy(previous);
   knightGrip={method:'bounded-vertex-contact',baseline:fit.baseline,fitted:accepted?actual:fit.baseline,offset:accepted?fit.best.offset:[0,0,0],applied:accepted,qualified:false};
   knightHands.setCurl(0);wrap.updateMatrixWorld(true);
  }
  if(gear.cape){ const c = buildCape(gear.cape, gear.capeLen || (H*.52)); attached.cape = attach('Spine2', c, [0, .16, -.16], [.08, 0, 0]); attached.capeMesh = c; }
  if(HEADWEAR[gear.reviewHelm]){try{const archive=await loadModel(HEADWEAR[gear.reviewHelm].file);attached.reviewHelm=fitReviewHeadwear(archive.scene,obj,findBone,H,gear.reviewHelm,def.yaw||0);}catch(e){attached.reviewHelmError=String(e.message||e);console.warn('Reviewed headwear fit',e.message);}}
  if(!attached.reviewHelm&&gear.hat === 'wizard'){ attach('Head', buildWizardHat(gear.hatColor || '#2a3a6a'), [0, .16, .01], [-.12, 0, 0]); }
  // knightly extras: a crest fin on the helm and a cloth tabard hanging front and back
  if(gear.crest){ const cm = new THREE.MeshStandardMaterial({ color: gear.crest, metalness: 1, roughness: .28 }); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(.02, .11, .1, .14); sh.quadraticCurveTo(.16, .07, .18, -.05); sh.lineTo(.12, -.06); sh.quadraticCurveTo(.1, .04, 0, .04); sh.closePath();
    const fg = new THREE.ExtrudeGeometry(sh, { depth: .022, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 1 }); fg.translate(-.08, 0, -.011); const fin = new THREE.Mesh(fg, cm); fin.rotation.y = -Math.PI/2; attach('Head', fin, [0, .2, .02]); }
  if(gear.tabard){ const T = gear.tabard, k = H/1.8; const tm = new THREE.MeshStandardMaterial({ color: T.color || '#7a1a14', roughness: .85, side: THREE.DoubleSide }); const gm = new THREE.MeshStandardMaterial({ color: T.trim || '#c9a040', metalness: .8, roughness: .35 });
    [1, -1].forEach(sd => { const g2 = new THREE.Group(); const cloth = new THREE.Mesh(new THREE.PlaneGeometry(.26*k, .62*k, 1, 6), tm); cloth.position.y = -.31*k; g2.add(cloth); [-1, 1].forEach(e => { const st = new THREE.Mesh(new THREE.BoxGeometry(.025*k, .62*k, .01), gm); st.position.set(e*.115*k, -.31*k, .006*sd); g2.add(st); }); const ord = new THREE.Mesh(new THREE.BoxGeometry(.07*k, .3*k, .012), gm); ord.position.set(0, -.3*k, .008*sd); g2.add(ord);
      if(sd < 0) g2.rotation.y = Math.PI; attach('Hips', g2, [0, -.02, sd*.17*k], [sd*.06, 0, 0]); }); }
  if(gear.crown){ attach('Head', buildCrown(gear.crown), body === 'bones' ? [0, .2, .01] : [0, .19, 0], [0, 0, 0]); }
  // extra hairstyles on top of (or instead of) the model's own hair
  if(spec.hairStyle && body !== 'bones' && body !== 'soldier'){
    const hs = spec.hairStyle, hm = new THREE.MeshStandardMaterial({ color: look.hair || '#3a2a1e', roughness: .62 });
    if(hs !== 'model') obj.traverse(m => { if(m.isMesh && /Hair/.test((m.name || '') + ' ' + (m.material && m.material.name || ''))) m.visible = false; });
    const cap = () => { const c = new THREE.Mesh(new THREE.SphereGeometry(.105, 20, 14, 0, Math.PI*2, 0, Math.PI*.55), hm); c.scale.set(1, 1.05, 1.12); return c; };
    if(hs === 'long'){ attach('Head', cap(), [0, .095, -.005]); const b = new THREE.Mesh(new THREE.CapsuleGeometry(.075, .2, 6, 14), hm); b.scale.set(1.25, 1, .45); attach('Head', b, [0, -.02, -.075]); }
    if(hs === 'ponytail'){ attach('Head', cap(), [0, .095, -.005]); attach('Head', new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 10), hm), [0, .12, -.1]); const t = new THREE.Mesh(new THREE.CapsuleGeometry(.03, .2, 5, 10), hm); attach('Head', t, [0, .0, -.135], [.25, 0, 0]); }
    if(hs === 'bun'){ attach('Head', cap(), [0, .095, -.005]); attach('Head', new THREE.Mesh(new THREE.SphereGeometry(.055, 16, 12), hm), [0, .19, -.06]); }
    if(hs === 'mohawk'){ const m2 = new THREE.Mesh(new THREE.BoxGeometry(.03, .1, .21), hm); attach('Head', m2, [0, .135, -.01]); }
    if(hs === 'short'){ attach('Head', cap(), [0, .097, -.004]); }
  }
  if(gear.ears){ const skin = new THREE.MeshStandardMaterial({ color: look.skin || '#6a8a3a', roughness: .6 }); [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(.035, .16, 8), skin); e.scale.set(1, 1, .35); attach('Head', e, [s*.085, .085, -.005], [0, 0, -s*1.25]); }); }
  if(gear.tusks){ const tm = new THREE.MeshStandardMaterial({ color: '#efe4c8', roughness: .35 }); [-1, 1].forEach(s => attach('Head', new THREE.Mesh(new THREE.ConeGeometry(.012, .06, 8), tm), [s*.028, .02, .085], [-.4, 0, s*.25])); }
  if(gear.horns){ const hm = new THREE.MeshStandardMaterial({ color: gear.horns, roughness: .45, metalness: .05 }); const k = H/1.8*(body === 'soldier' ? .95 : 1.1);
    [-1, 1].forEach(s => { const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(s*.07, .1, 0), new THREE.Vector3(s*.19, .13, .03), new THREE.Vector3(s*.28, .23, .07), new THREE.Vector3(s*.27, .35, .04)].map(v => v.multiplyScalar(k)));
      const tg = new THREE.TubeGeometry(curve, 14, .034*k, 8, false); const tp = tg.attributes.position; const cen = new THREE.Vector3(), v = new THREE.Vector3();
      for(let i = 0; i < tp.count; i++){ const t = Math.floor(i/9)/14; curve.getPointAt(Math.min(1, t), cen); v.fromBufferAttribute(tp, i).sub(cen).multiplyScalar(1 - t*.88).add(cen); tp.setXYZ(i, v.x, v.y, v.z); }
      tg.computeVertexNormals(); const hn = new THREE.Mesh(tg, hm); attach('Head', hn, [0, .02*k, 0], [0, 0, 0]); }); }
  // beastfolk: ears on the head and a swaying tail
  let tail = null;
  if(gear.beast){ const B = gear.beast, k = H/1.8;
    const fur = new THREE.MeshStandardMaterial({ color: B.color || '#8a5a3a', roughness: .85 }); const inner = new THREE.MeshStandardMaterial({ color: B.inner || '#e8b8a8', roughness: .7 });
    const tip = new THREE.MeshStandardMaterial({ color: B.tip || '#f2ede4', roughness: .85 });
    const ear = (s2) => { const g = new THREE.Group(); const L = (B.kind === 'rabbit' ? .3 : B.kind === 'fox' ? .2 : B.kind === 'wolf' ? .18 : .15)*k, W2 = (B.kind === 'rabbit' ? .055 : B.kind === 'fox' ? .09 : .085)*k;
      const sh = new THREE.Shape(); sh.moveTo(-W2, 0); sh.quadraticCurveTo(-W2*.9, L*.6, 0, L); sh.quadraticCurveTo(W2*.9, L*.6, W2, 0); sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, { depth: .018*k, bevelEnabled: true, bevelSize: .008*k, bevelThickness: .008*k, bevelSegments: 2, curveSegments: 8 }); geo.translate(0, 0, -.009*k);
      const e = new THREE.Mesh(geo, fur); g.add(e);
      const sh2 = new THREE.Shape(); sh2.moveTo(-W2*.6, L*.08); sh2.quadraticCurveTo(-W2*.5, L*.55, 0, L*.85); sh2.quadraticCurveTo(W2*.5, L*.55, W2*.6, L*.08); sh2.closePath();
      const ie = new THREE.Mesh(new THREE.ShapeGeometry(sh2, 6), inner); ie.position.z = .02*k; g.add(ie);
      if(B.kind === 'fox'){ const t2 = new THREE.Mesh(new THREE.ConeGeometry(W2*.45, L*.25, 8), B.tipEar ? tip : new THREE.MeshStandardMaterial({ color: '#2a1a14', roughness: .8 })); t2.position.y = L*.9; g.add(t2); }
      g.rotation.set(-.15, 0, -s2*(B.kind === 'rabbit' ? .15 : .32));
      return g; };
    if(B.ears !== false) [-1, 1].forEach(s2 => attach('Head', ear(s2), [s2*.07*k, .16*k, -.015*k], [0, 0, 0]));
    // tail: tapered tube along a curve, bushy for wolves and foxes
    const len = (B.kind === 'cat' ? .62 : B.kind === 'rabbit' ? .1 : .55)*k, r0 = (B.kind === 'cat' ? .022 : B.kind === 'rabbit' ? .05 : .055)*k, bushy = B.kind === 'fox' || B.kind === 'wolf';
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -len*.25, -len*.35), new THREE.Vector3(0, -len*.3, -len*.7), new THREE.Vector3(0, -len*.05, -len)]);
    const tg = new THREE.TubeGeometry(curve, 18, r0, 10, false); const tp = tg.attributes.position; const cen = new THREE.Vector3(), v = new THREE.Vector3(); const cols = new Float32Array(tp.count*3); const cA = new THREE.Color(B.color || '#8a5a3a'), cB = new THREE.Color(B.tip || '#f2ede4');
    for(let i = 0; i < tp.count; i++){ const t = Math.floor(i/11)/18; curve.getPointAt(Math.min(1, t), cen); const prof = B.kind === 'rabbit' ? 1 : bushy ? (.6 + Math.sin(Math.min(1, t*1.15)*Math.PI)*1.5)*(1 - Math.pow(t, 6)*.9) : 1 - t*.5; v.fromBufferAttribute(tp, i).sub(cen).multiplyScalar(prof).add(cen); tp.setXYZ(i, v.x, v.y, v.z); const c = (B.kind === 'fox' && t > .78) || (B.kind === 'cat' && B.tip && t > .9) ? cB : cA; cols[i*3] = c.r; cols[i*3 + 1] = c.g; cols[i*3 + 2] = c.b; }
    tg.setAttribute('color', new THREE.BufferAttribute(cols, 3)); tg.computeVertexNormals();
    const tm = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }));
    if(B.kind === 'rabbit'){ tm.geometry = new THREE.SphereGeometry(.07*k, 12, 10); tm.material = tip; }
    tail = attach('Hips', tm, [0, .02*k, -.1*k], [.2, 0, 0]);
  }
  if(gear.robe){ const rg = new THREE.CylinderGeometry(.2, .42, 1.15, 18, 6, true); const rp = rg.attributes.position; for(let i = 0; i < rp.count; i++){ const y = rp.getY(i); if(y < -.4) rp.setY(i, y + Math.sin(Math.atan2(rp.getX(i), rp.getZ(i))*9)*.05); } rg.computeVertexNormals();
    const rm = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: gear.robe, roughness: .95, side: THREE.DoubleSide })); attach('Hips', rm, [0, -.38, 0], [0, 0, 0]);
    const tm = new THREE.Mesh(new THREE.CylinderGeometry(.16, .21, .55, 16, 1, true), rm.material); attach('Spine1', tm, [0, .05, 0], [0, 0, 0]); }
  if(gear.aura){ const a = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: gear.aura, transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending })); a.scale.set(H*1.6, H*1.6, 1); a.position.y = H*.55; wrap.add(a); }

  // one-shot action that returns to `back` afterwards; `hitAt` fraction triggers onHit
  function oneShot(name, o){
    o = o || {};
    if(def.vikingEngine&&(!vikingEngineSupports(name)||!clipFrom(R,name)))return 0;
    if(def.samuraiEngine&&(!samuraiEngineSupports(name)||!clipFrom(R,name)))return 0;
    const a = play(name, { once: true, fade: o.fade == null ? .12 : o.fade, speed: o.speed, restart: true }); if(!a) { o.onHit && o.onHit(); o.onDone && o.onDone(); return 0; }
    const dur = a.getClip().duration/(o.speed || 1);
    // Native mage casts keep the action locked until the completion callback.
    // A late hit reaction must not overwrite a still-pending cast callback.
    const nativeImpact=def.giantEngine?GIANT_IMPACT[name]:def.elfMageEngine?ELF_MAGE_IMPACT[name]:def.apprenticeEngine?APPRENTICE_IMPACT[name]:def.hunterEngine?HUNTER_IMPACT[name]:def.sorceressEngine?SORCERESS_IMPACT[name]:def.vikingEngine?VIKING_IMPACT[name]:def.samuraiEngine?SAMURAI_IMPACT[name]:undefined;
    locked = dur*(nativeImpact!=null?1:(o.lockFrac || .92));
    onceCb = { name, t: 0, dur, hitAt: dur*(nativeImpact!=null?nativeImpact:(o.hitAt == null ? .45 : o.hitAt)), hit: o.onHit, done: o.onDone, hitFired: false, back: o.back, keep: o.keep };
    return dur;
  }
  // swing the arms a little away from the body (bulky clothes): world-space rotation about the facing axis
  const _aq = new THREE.Quaternion(), _pq = new THREE.Quaternion(), _bq = new THREE.Quaternion(), _fw = new THREE.Vector3();
  function armsOut(a){
    obj.updateMatrixWorld(true); _fw.set(0, 0, 1).applyQuaternion(obj.getWorldQuaternion(_pq));
    [['LeftArm', -1], ['RightArm', 1]].forEach(([k, sgn]) => { const b = findBone(obj, k); if(!b || !b.parent) return;
      b.parent.getWorldQuaternion(_pq); b.getWorldQuaternion(_bq); _aq.setFromAxisAngle(_fw, sgn*a); _bq.premultiply(_aq); b.quaternion.copy(_pq.invert().multiply(_bq)); });
  }
  let talkT = 0, smile = 0, capeT = Math.random()*10;
  const mageStaff=def.elfMageEngine?obj.getObjectByName('FANTES_MageStaffEmission'):def.apprenticeEngine?obj.getObjectByName(APPRENTICE_STAFF_SOCKET):def.sorceressEngine?obj.getObjectByName(SORCERESS_STAFF_SOCKET):null;
  if((def.elfMageEngine||def.apprenticeEngine||def.sorceressEngine)&&(!mageStaff||mageStaff.parent?.name!=='RightHand'))throw Error('Missing mage staff emission socket');
  const crossbowSocket=def.hunterEngine?obj.getObjectByName(HUNTER_BOLT_SOCKET):null;
  if(def.hunterEngine&&(!crossbowSocket||crossbowSocket.parent?.name!=='RightHand'))throw Error('Missing hunter crossbow emission socket');
  const clubSocket=def.giantEngine?obj.getObjectByName(GIANT_CLUB_SOCKET):null;
  if(def.giantEngine&&(!clubSocket||clubSocket.parent?.name!=='RightHand'))throw Error('Missing giant club head socket');
  const inst = {
    obj: wrap, inner, body, mixer, play, oneShot, attached,
    supportsAction:def.vikingEngine?name=>vikingEngineSupports(name)&&!!clipFrom(R,name):def.samuraiEngine?name=>samuraiEngineSupports(name)&&!!clipFrom(R,name):undefined, height: H,pilotBlades,handFit,knightHands,knightGrip,
    clubHead:clubSocket?()=>{const center=clubSocket.getWorldPosition(new THREE.Vector3()),root=wrap.getWorldPosition(new THREE.Vector3()),scale=clubSocket.getWorldScale(new THREE.Vector3());return {center:center.sub(root).toArray(),radius:Math.max(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z))};}:undefined,
    arrowOrigin:crossbowSocket?()=>crossbowSocket.getWorldPosition(new THREE.Vector3()):undefined,
    spellOrigin:mageStaff?()=>mageStaff.getWorldPosition(new THREE.Vector3()):undefined,
    auditHandSurfaces(){if(!def.heroNative)throw Error('Not reviewed hero');return exportHeroHandSurfaces(R.g.scene,findBone);},
    resetPilotMotion(){if(!def.pilotEngine)throw Error('Not a pilot body');mixer.stopAllAction();cur=null;curName='';onceCb=null;locked=0;play('Idle',{fade:0,restart:true});mixer.update(0);},
    reviewAnimations(){
      const list=[];
      if(def.npcNative){for(const name of ['Idle','Walk','Run','Nod','Shake',...(def.heroNative?Object.keys(K):def.combatNative?['Punch','Kick','Attack1H','Attack2H','Slash','Hit','Death']:[])])if(clipFrom(R,name))list.push({id:'game:'+name,name,source:'Ігрова'});}
      if(!def.static&&!def.npcNative){const names=['Idle','Walk','Run','Nod','Shake','Sad','Sneak',...Object.keys(K)];for(const name of names){if(def.own){const clip=clipFrom(R,name);if(clip)list.push({id:'game:'+name,name,source:(clip.name.startsWith('Derived wolf')?'Адаптована · ':'Ігрова · ')+clip.name});}else list.push({id:'game:'+name,name,source:'Ігрова'});}}
      for(const [i,c] of (R.g.animations||[]).entries())list.push({id:'raw:'+i,name:c.name||'Animation '+(i+1),source:'Оригінальна'});
      return list;
    },
    reviewPlay(id){
      const clip=id.startsWith('raw:')?(R.g.animations||[])[Number(id.slice(4))]:id.startsWith('game:')?clipFrom(R,id.slice(5)):null;
      if(!clip)return null;mixer.stopAllAction();onceCb=null;locked=0;cur=null;curName=id;
      const action=mixer.clipAction(clip);action.reset();action.enabled=true;action.setEffectiveWeight(1);action.setEffectiveTimeScale(1);action.setLoop(THREE.LoopRepeat,Infinity);action.play();cur=action;mixer.update(0);poseKnightHands(0,true);return action;
    },
    current: () => curName,
    busy: () => locked > 0 || !!(onceCb&&((def.elfMageEngine&&ELF_MAGE_IMPACT[onceCb.name]!=null)||(def.apprenticeEngine&&APPRENTICE_IMPACT[onceCb.name]!=null)||(def.giantEngine&&GIANT_IMPACT[onceCb.name]!=null)||(def.hunterEngine&&HUNTER_IMPACT[onceCb.name]!=null)||(def.sorceressEngine&&SORCERESS_IMPACT[onceCb.name]!=null)||(def.vikingEngine&&VIKING_IMPACT[onceCb.name]!=null)||(def.samuraiEngine&&SAMURAI_IMPACT[onceCb.name]!=null))),
    talk(sec){ talkT = sec; }, smile(v){ smile = v; },
    update(dt, moving){
      mixer.update(dt);
      if(druidGloves.length)updateDruidGloves(druidGloves,curName,dt,gear);
      if(def.armOut) armsOut(def.armOut);
      poseKnightHands(dt);
      if(locked > 0) locked -= dt;
      if(onceCb){ onceCb.t += dt; if(!onceCb.hitFired && onceCb.t >= onceCb.hitAt){ onceCb.hitFired = true; onceCb.hit && onceCb.hit(); }
        if(onceCb.t >= onceCb.dur){ const c = onceCb; onceCb = null; if(!c.keep) play(c.back || 'Idle', { fade: .25 }); c.done && c.done(); } }
      if(tail){ capeT += 0; tail.rotation.y = Math.sin(performance.now()*.0021 + 1.3)*(moving ? .45 : .28); tail.rotation.x = .2 + (moving ? .35 : 0) + Math.sin(performance.now()*.0013)*.08; }
      if(attached.cape){ capeT += dt; attached.cape.rotation.x = .08 + (moving ? .35 : 0) + Math.sin(capeT*2.1)*.04; }
      if(morphs.length){ talkT = Math.max(0, talkT - dt); const t = performance.now()/1000; const open = talkT > 0 ? Math.max(0, Math.sin(t*14)*.5 + Math.sin(t*23)*.3 + .15)*.55 : 0;
        morphs.forEach(q => { if(q.open != null) q.m.morphTargetInfluences[q.open] += (open - q.m.morphTargetInfluences[q.open])*Math.min(1, dt*18); if(q.smile != null) q.m.morphTargetInfluences[q.smile] += (smile - q.m.morphTargetInfluences[q.smile])*Math.min(1, dt*4); }); }
    },
    flash(color){ obj.traverse(m => { if(m.isMesh && m.material && m.material.emissive){ if(!m.userData.e0){ m.userData.e0 = m.material.emissive.clone(); m.userData.ei0 = m.material.emissiveIntensity; } m.material.emissive.set(color || '#ff3a2a'); m.material.emissiveIntensity = .6; } }); inst._flash = .12; },
    tick(dt){ if(inst._flash > 0){ inst._flash -= dt; if(inst._flash <= 0) obj.traverse(m => { if(m.isMesh && m.userData.e0){ m.material.emissive.copy(m.userData.e0); m.material.emissiveIntensity = m.userData.ei0; } }); } },
    setOpacity(a){ wrap.traverse(m => { if(m.material){ const ms = Array.isArray(m.material) ? m.material : [m.material]; ms.forEach(mt => { mt.transparent = a < 1; mt.opacity = a; mt.depthWrite = a >= 1; }); } }); }
  };
  mixer.setTime(Math.random()*3);
  return inst;
}


 // Bone-free soft-bodied animals use their original mesh, not humanoid retargeting.
 function makeSoftCreature(R,spec){
   let H=spec.height||R.def.height;const mode=R.def.procedural,wrap=new THREE.Group(),motion=new THREE.Group(),model=(R.asteriusSkeletal||R.def.palette==='werewolf_fur')?skClone(R.g.scene):R.g.scene.clone(true);wrap.add(motion);motion.add(model);
   if(R.def.length){model.updateMatrixWorld(true);const sz=new THREE.Box3().setFromObject(model,true).getSize(new THREE.Vector3());model.scale.multiplyScalar(R.def.length/Math.max(sz.x,sz.y,sz.z));}else model.scale.setScalar(H/R.h);model.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(model,true),center=box.getCenter(new THREE.Vector3());if(R.def.length)H=box.max.y-box.min.y;model.position.set(-center.x,-box.min.y,-center.z);
   const mats=[];model.traverse(o=>{if(!o.isMesh)return;o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();for(const m of Array.isArray(o.material)?o.material:[o.material]){if(R.def.palette&&!spec.originalColor)applyReviewPalette(m,R.def.palette);mats.push({m,opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite,emissive:m.emissive?.clone(),ei:m.emissiveIntensity});}o.castShadow=mode!=='jellyfish';o.receiveShadow=false;o.frustumCulled=false;});
   const groundSupport=mode==='mint_minotaur_creature'&&!R.asteriusSkeletal?modelGroundSupport(model,motion):null;
   const skeletal=R.asteriusSkeletal?createAsteriusMotion(model,R.g.animations):null;
   const awil=mode==='archive_werewolf'&&R.body==='nm_review_awil_werewolf'?createAwilMotion(model):null;
   let t=0,action='Idle',one=null,dead=false,flash=0,phase=0,awilGait=AWIL_GAIT_REST,locomotionOpts={};
   const inst={obj:wrap,inner:motion,body:R.body,height:H,attached:{},groundSupport,asteriusSkeletal:!!skeletal,asteriusMotion:skeletal,mixer:skeletal?.mixer,current:()=>action,busy:()=>!!one,play(name,o={}){if(o.restart&&(dead||one?.name==='Death')){dead=false;one=null;awilGait=AWIL_GAIT_REST;awil?.reset();skeletal?.reset();motion.scale.set(1,1,1);motion.position.set(0,0,0);motion.rotation.set(0,0,0);inst.setOpacity(1);}if(!one&&!dead){action=name;locomotionOpts={speed:o.speed,fade:o.fade};}return {procedural:true,name:action};},talk(){},smile(){},oneShot(name,o={}){name=proceduralShotName(name);if(dead||one?.name==='Death')return 0;const dur=mode==='mint_minotaur_creature'?minotaurShotDuration(name,o):name==='Death'?.85:.65;const hitAt=Math.max(.08,Math.min(.99,Number.isFinite(o.hitAt)?o.hitAt:.42));action=name;one={name,t:0,dur,hitAt:dur*hitAt,hit:false,o};return dur;},update(dt,moving){t+=dt;phase+=dt*(moving?3:1.4);
     if(awil){
       if(dead)return;
       const a=one;if(a)a.t+=dt;
       awilGait=advanceAwilGait(awilGait,dt,moving&&!a,action==='Run');
       const p=awilPose(t,phase,moving,action,a?{name:a.name,progress:a.t/a.dur,hitFraction:a.hitAt/a.dur}:null,awilGait);
       awil.apply(p);motion.scale.set(1,1,1);motion.position.set(0,H*p.lift,0);motion.rotation.set(p.tilt,0,p.roll);
       if(a?.name==='Death')inst.setOpacity(p.opacity);
       if(a){if(!a.hit&&a.t>=a.hitAt){a.hit=true;a.o.onHit?.();}if(a.t>=a.dur){one=null;if(a.name==='Death')dead=true;else action=a.o.back||'Idle';a.o.onDone?.();}}
       return;
     }
     if(mode==='mint_minotaur_creature'){
       if(dead)return;
       const a=one;if(a)a.t+=dt;
       if(skeletal){
        if(a)skeletal.sampleShot(a);else skeletal.loop(action,dt,moving,locomotionOpts);
        motion.scale.set(1,1,1);motion.position.set(0,0,0);motion.rotation.set(0,0,0);
        if(a?.name==='Death')inst.setOpacity(1-Math.max(0,Math.min(1,a.t/a.dur))**2);
       }else{
        const p=minotaurPose(H,t,phase,moving,action,a?{name:a.name,progress:a.t/a.dur,hitFraction:a.hitAt/a.dur}:null);
        motion.scale.set(1,1,1);motion.rotation.set(p.rx,p.ry,p.rz);motion.position.set(p.x,p.y+groundSupport.offset(motion.quaternion),p.z);
        if(a?.name==='Death')inst.setOpacity(p.opacity);
       }
       if(a){if(!a.hit&&a.t>=a.hitAt){a.hit=true;a.o.onHit?.();}if(a.t>=a.dur){one=null;if(a.name==='Death')dead=true;else action=a.o.back||'Idle';a.o.onDone?.();}}
       return;
     }
     let squash=0,lift=0;if(mode==='slime'){const p=(phase%1+1)%1;squash=moving?.14*Math.cos(p*2*Math.PI):.035*Math.sin(t*2);lift=moving?.23*H*Math.sin(Math.PI*p):0;}else if(mode==='ant'||mode==='crab'){const stride=moving?Math.sin(phase*(mode==='ant'?12:7)):0;squash=.015*stride;lift=H*.025*Math.abs(stride);motion.rotation.z=.045*stride;motion.rotation.y=mode==='crab'&&moving?Math.PI/2:0;}else if(mode==='bee'||mode==='butterfly'){squash=0;const flutter=mode==='bee'?13:4;lift=(mode==='bee'?.045:.12)*Math.sin(t*flutter);motion.position.x=(mode==='bee'?.025:.06)*Math.sin(t*flutter*.71);motion.rotation.x=.10*Math.sin(t*flutter*.9);motion.rotation.z=(mode==='bee'?.10:.22)*Math.sin(t*flutter);if(dead)motion.position.x=0;}else if(mode==='chinese_dragon'||mode==='crystal_dragon'||mode==='dragon'||mode==='griffin'||mode==='hydra'||mode==='mothman'||mode==='phoenix'||mode==='pterodactyl'||mode==='wyvern'){const light=mode==='phoenix'||mode==='pterodactyl'||mode==='mothman',wave=moving?Math.sin(phase*(light?6:4)):0;squash=moving?.006*wave:0;lift=H*(light?.025:.008)*Math.abs(wave);motion.rotation.x=.015*wave;motion.rotation.z=.012*wave;}else if(mode==='brachiosaurus'||mode==='stegosaurus'||mode==='triceratops'||mode==='t_rex'||mode==='realistic_t_rex'||mode==='spinosaurus'||mode==='velociraptor'){const light=mode==='velociraptor',biped=light||mode==='t_rex'||mode==='realistic_t_rex'||mode==='spinosaurus';const gait=moving?Math.sin(phase*(light?11:biped?5.4:3.8)):0;squash=moving?.006*gait:0;lift=H*(light?.032:biped?.012:.006)*Math.abs(gait);motion.rotation.x=(biped?.023:.010)*gait;motion.rotation.z=(light?.022:.009)*gait;}else if(mode==='basilisk'){const wave=moving?Math.sin(phase*4):0;squash=moving?.008*wave:0;lift=H*.006*Math.abs(wave);motion.rotation.y=.035*wave;motion.rotation.z=.012*wave;}else if(mode==='kitsune_fox'||mode==='mammoth'||mode==='sabertooth_tiger'||mode==='spirit_stag'||mode==='unicorn'){const gait=moving?Math.sin(phase*(mode==='mammoth'?4:mode==='spirit_stag'||mode==='unicorn'?7:9)):0;squash=moving?.009*gait:0;lift=H*(mode==='mammoth'?.009:.028)*Math.abs(gait);motion.rotation.x=.019*gait;motion.rotation.z=.016*gait;}else if(mode==='mint_pet_axolotl'){const wave=moving?Math.sin(phase*6):Math.sin(t*2)*.15;squash=0;lift=H*.025*Math.abs(wave);motion.rotation.y=.055*wave;motion.rotation.z=.035*wave;}else if(/^(mint_american_kestrel|mint_andean_condor|mint_bald_eagle|mint_barn_owl|mint_burrowing_owl|mint_wild_turkey)$/.test(mode)){const p=(phase%1+1)%1,hop=moving?Math.sin(Math.PI*p):0;squash=moving?.016*Math.cos(2*Math.PI*p):0;lift=H*.06*hop;motion.rotation.x=.04*hop;motion.rotation.z=.018*Math.sin(t*2);}else if(/^(mint_bearded_dragon_lizard|mint_leopard_gecko|mint_pet_ball_python_snake|mint_pet_corn_snake)$/.test(mode)){const gait=moving?Math.sin(phase*7):0;squash=0;lift=H*.01*Math.abs(gait);motion.rotation.y=.045*gait;motion.rotation.z=.018*gait;}else if(/^(mint_basilisk_serpent|mint_cerberus_three_headed_dog|mint_forest_troll|mint_goblin_shaman|mint_griffin_creature|mint_manticore_creature|mint_ogre_creature|mint_pegasus_winged_horse|mint_stone_gargoyle_creature|mint_white_unicorn|mint_wyvern_creature)$/.test(mode)){const heavy=/troll|ogre|gargoyle/.test(mode),serpent=mode==='mint_basilisk_serpent',gait=moving?Math.sin(phase*(heavy?4.8:serpent?5:7)):0;squash=moving?.008*gait:0;lift=H*(serpent?.006:heavy?.014:.024)*Math.abs(gait);motion.rotation.x=.018*gait;motion.rotation.y=serpent?.04*gait:0;motion.rotation.z=.015*gait;}else if(/^(mint_black_dragon|mint_blue_ice_dragon|mint_flying_dragon|mint_golden_dragon|mint_green_dragon|mint_red_winged_dragon|mint_armored_demon_lord|mint_giant_kaiju_monster|mint_three_headed_hydra|mint_chinese_dragon|mint_fire_phoenix_bird)$/.test(mode)){const gait=moving?Math.sin(phase*(mode==='mint_giant_kaiju_monster'?3.5:5)):0;squash=moving?.004*gait:0;lift=H*.009*Math.abs(gait);motion.rotation.x=.014*gait;motion.rotation.z=.009*gait;}else if(/^(mint_minotaur_creature|mint_skeleton_mage_character|mint_female_vampire_character|mint_crawling_zombie|mint_realistic_zombie_man)$/.test(mode)){const crawl=mode==='mint_crawling_zombie',gait=moving?Math.sin(phase*(crawl?5:4.5)):0;squash=moving?.008*gait:0;lift=H*(crawl?.004:.012)*Math.abs(gait);motion.rotation.x=.018*gait;motion.rotation.z=.012*gait;}else if(mode==='marine_swimmer'){const wave=Math.sin(phase*(moving?2.6:1.2));lift=H*.06*wave;motion.rotation.y=.055*wave;motion.rotation.z=.025*wave;motion.rotation.x=.025*Math.sin(phase*1.5);}else if(mode==='marine_cephalopod'){const pulse=Math.sin(phase*2.2);squash=.025*pulse;lift=H*.015*Math.abs(pulse);motion.rotation.y=.018*pulse;}else if(mode==='beetle'){const stride=moving?Math.sin(phase*14):0;squash=0;lift=H*.018*Math.abs(stride);motion.rotation.z=.025*stride;motion.rotation.y=.012*stride;}else if(mode==='skeletal_griffin'){const wave=Math.sin(t*2.4),bank=Math.sin(phase*1.8);lift=H*.065*wave;motion.rotation.z=(moving?.07:.025)*bank;motion.rotation.x=.025*Math.sin(t*2.4+.7);}else if(mode.startsWith('archive_')){const heavy=mode==='archive_ogre',swift=mode==='archive_werewolf',gait=moving?Math.sin(phase*(heavy?4:swift?8:5.5)):0;squash=moving?.007*gait:0;lift=H*(heavy?.01:swift?.025:.015)*Math.abs(gait);motion.rotation.x=(heavy?.012:.022)*gait;motion.rotation.z=(heavy?.013:.019)*gait;}else if(mode.startsWith('mint_')){const bear=mode.includes('bear')||mode.includes('panda'),cub=mode.includes('cub'),hoof=/deer|moose|caribou|antelope/.test(mode),gait=moving?Math.sin(phase*(bear?cub?7:4.8:hoof?6.5:9)):0;squash=moving?.008*gait:0;lift=H*(bear?.016:.025)*Math.abs(gait);motion.rotation.x=.022*gait;motion.rotation.z=.016*gait;}else if(mode==='arctic_fox'||mode==='polar_bear'){const gait=moving?Math.sin(phase*(mode==='arctic_fox'?9:5)):0;squash=moving?.012*gait:0;lift=H*(mode==='arctic_fox'?.04:.016)*Math.abs(gait);motion.rotation.x=.025*gait;motion.rotation.z=.016*gait;}else if(mode==='snowy_owl'||mode==='eagle'||mode==='parrot'){const p=(phase%1+1)%1,hop=moving?Math.sin(Math.PI*p):0;squash=moving?.025*Math.cos(2*Math.PI*p):0;lift=H*(mode==='parrot'?.075:.035)*hop;motion.rotation.x=.04*hop;motion.rotation.z=.018*Math.sin(t*2);}else if(mode==='snake'){const wave=moving?Math.sin(phase*6):0;squash=moving?.009*wave:0;motion.rotation.y=.055*wave;motion.rotation.z=.015*wave;lift=H*.008*Math.abs(wave);}else if(mode==='giraffe'||mode==='lion'||mode==='white_tiger'||mode==='rhino'||mode==='meerkat'){const gait=moving?Math.sin(phase*(mode==='giraffe'?4.5:mode==='rhino'?4.2:mode==='meerkat'?10:8)):0;squash=moving?.008*gait:0;lift=H*(mode==='giraffe'||mode==='rhino'?.008:.025)*Math.abs(gait);motion.rotation.x=.018*gait;motion.rotation.z=.012*gait;}else if(mode==='kangaroo'){const p=(phase%1+1)%1,hop=moving?Math.sin(Math.PI*p):0;squash=moving?.035*Math.cos(2*Math.PI*p):0;lift=H*.22*hop;motion.rotation.x=.07*hop;}else if(mode==='sea_turtle'||mode==='clownfish'){const wave=Math.sin(phase*(mode==='clownfish'?8:3));squash=0;lift=H*.04*Math.sin(t*2);motion.rotation.y=(mode==='clownfish'?.10:.028)*wave*(moving?1:.15);motion.rotation.z=.025*wave;}else if(mode==='penguin'||mode==='seal'){const gait=moving?Math.sin(phase*(mode==='penguin'?7:4)):0;squash=moving?.012*gait:0;lift=H*(mode==='penguin'?.018:.025)*Math.abs(gait);motion.rotation.x=.025*gait;motion.rotation.z=(mode==='penguin'?.065:.018)*gait;}else if(mode==='axolotl'||mode==='lobster'||mode==='octopus'){const wave=Math.sin(phase*(mode==='lobster'?8:mode==='axolotl'?5:3));squash=moving?(mode==='octopus'?.035:.009)*wave:0;lift=mode==='axolotl'?H*.08*Math.sin(t*2):H*.018*Math.abs(wave)*(moving?1:0);motion.rotation.y=(mode==='axolotl'?.06:.02)*wave*(moving?1:.15);motion.rotation.z=.015*wave;}else if(mode==='gorilla'||mode==='hippo'||mode==='panda'){const gait=moving?Math.sin(phase*(mode==='gorilla'?5.2:mode==='hippo'?4.2:5.6)):0;squash=moving?.01*gait:0;lift=H*(mode==='hippo'?.012:.025)*Math.abs(gait);motion.rotation.x=.018*gait;motion.rotation.z=(mode==='gorilla'?.035:.022)*gait;}else if(mode==='scorpion'){const gait=moving?Math.sin(phase*12):0;squash=moving?.008*gait:0;lift=H*.025*Math.abs(gait);motion.rotation.y=.025*gait;motion.rotation.z=.012*gait;}else if(mode==='cheetah'||mode==='elephant'){const gait=moving?Math.sin(phase*(mode==='cheetah'?11:4)):0;squash=moving?.009*gait:0;lift=H*(mode==='cheetah'?.028:.009)*Math.abs(gait);motion.rotation.x=.013*gait;motion.rotation.z=.014*gait;}else if(mode==='cobra'||mode==='crocodile'){const gait=moving?Math.sin(phase*(mode==='cobra'?6:4)):0;squash=moving?.008*gait:0;lift=H*.008*Math.abs(gait);motion.rotation.y=.035*gait;motion.rotation.z=.016*gait;}else if(mode==='tiger'||mode==='zebra'){const gait=moving?Math.sin(phase*(mode==='tiger'?8:7)):0;squash=moving?.012*gait:0;lift=H*(mode==='tiger'?.022:.038)*Math.abs(gait);motion.rotation.x=.024*gait;motion.rotation.z=.018*gait;}else if(mode==='bison'||mode==='capybara'){const gait=moving?Math.sin(phase*(mode==='bison'?4.8:6.5)):0;squash=moving?.012*gait:0;lift=H*(mode==='bison'?.018:.025)*Math.abs(gait);motion.rotation.x=.018*gait;motion.rotation.z=.025*gait;}else if(mode==='lynx'||mode==='red_panda'){const gait=moving?Math.sin(phase*(mode==='lynx'?9:6)):0;squash=moving?.012*gait:0;lift=H*.028*Math.abs(gait);motion.rotation.x=.025*gait;motion.rotation.z=.025*gait;}else if(mode==='fox'||mode==='raccoon'||mode==='deer'||mode==='wolf'||mode==='moose'||mode==='bear'){const gait=moving?Math.sin(phase*(mode==='bear'?5:mode==='deer'||mode==='moose'?7:9)):0;squash=moving?.018*gait:0;lift=H*(mode==='bear'?.018:mode==='deer'||mode==='moose'?.035:.045)*Math.abs(gait);motion.rotation.x=.035*gait;motion.rotation.z=.022*Math.cos(phase*6)*(moving?1:.08);}else if(mode==='hedgehog'||mode==='rat'){const gait=moving?Math.sin(phase*(mode==='rat'?10:6)):0;squash=(mode==='rat'?.045:.018)*gait;lift=H*.035*Math.abs(gait);motion.rotation.z=.035*gait;}else if(mode==='frog'||mode==='squirrel'||mode==='rabbit'||mode==='robin'||mode==='crow'||mode==='owl'){const p=(phase%1+1)%1,hop=moving?Math.sin(Math.PI*p):0;lift=H*(mode==='frog'?1.35:mode==='rabbit'?.85:mode==='robin'?.6:mode==='crow'?.34:mode==='owl'?.16:.32)*hop;squash=moving?.12*Math.cos(2*Math.PI*p):.015*Math.sin(t*2);motion.rotation.x=moving?.10*Math.sin(2*Math.PI*p):0;}else if(mode==='waterfowl'){squash=0;lift=H*.025*Math.sin(t*2.1);motion.rotation.x=(moving?.035:.018)*Math.sin(phase*2);motion.rotation.z=.025*Math.sin(t*1.7);}else{squash=.09*Math.sin(t*2.7);lift=.08*H*Math.sin(t*2.7);}
     if(one){const a=one;a.t+=dt;const p=Math.min(1,a.t/a.dur);if(a.name==='Death'){squash=mode==='waterfowl'?0:.8*p;lift=0;if(mode==='waterfowl')motion.rotation.z=p*Math.PI*.5;for(const q of mats){q.m.transparent=true;q.m.opacity=q.opacity*(1-p);q.m.depthWrite=false;}}else if(mode==='waterfowl'){motion.rotation.x=.22*Math.sin(p*Math.PI);lift+=.025*H*Math.sin(p*Math.PI);}else{squash=.20*Math.sin(p*Math.PI*2);lift+=.17*H*Math.sin(p*Math.PI);}
       if(!a.hit&&a.t>=a.hitAt){a.hit=true;a.o.onHit?.();}if(p>=1){one=null;if(a.name==='Death')dead=true;else action=a.o.back||'Idle';a.o.onDone?.();}}
     if(!dead||one){motion.scale.set(1+squash*.45,Math.max(.12,1-squash),1+squash*.45);motion.position.y=lift;}
   },flash(color='#ff7040'){flash=.12;for(const q of mats)if(q.m.emissive){q.m.emissive.set(color);q.m.emissiveIntensity=.6;}},tick(dt){if(flash>0&&(flash-=dt)<=0)for(const q of mats)if(q.emissive){q.m.emissive.copy(q.emissive);q.m.emissiveIntensity=q.ei;}},setOpacity(a){for(const q of mats){q.m.opacity=q.opacity*a;q.m.transparent=q.transparent||a<1;q.m.depthWrite=q.depthWrite&&a>=1;}},reviewAnimations(){return (mode==='mint_minotaur_creature'?['Idle','Walk','Run','Attack1H','Slam','Hit','Death']:['Idle','Walk','Run','Attack1H','Hit','Death']).map(name=>({id:'game:'+name,name,source:skeletal?'Скелетна · Астерій':awil?'Процедурна · оригінальний скелет':'Процедурна · корпус'}));},reviewPlay(id){const name=id.replace(/^game:/,'');dead=false;one=null;awil?.reset();skeletal?.reset();motion.scale.set(1,1,1);motion.position.set(0,0,0);motion.rotation.set(0,0,0);inst.setOpacity(1);if(name==='Slam'&&mode==='mint_minotaur_creature')inst.oneShot(name,{duration:1.63,hitAt:1.25/1.63});else if(['Attack1H','Hit','Death'].includes(name))inst.oneShot(name);else inst.play(name);return {procedural:true};}};
   return inst;
 }

// Actual model and its production motion controller, not a mock rig.
export async function auditAsteriusMotion(){
 const inst=await make({body:'nm_review_mint_minotaur_creature',height:3.3,look:{},gear:{}}),actions=[];
 if(!inst.asteriusSkeletal)throw Error('Asterius live skeleton not installed');
 const bones=new Set();let vertices=0;inst.obj.traverse(o=>{if(o.isSkinnedMesh){for(const b of o.skeleton.bones)bones.add(b);vertices+=o.geometry.attributes.position.count;}});
 inst.obj.updateMatrixWorld(true);const rest=new THREE.Box3().setFromObject(inst.obj,true).min.y;
 const leg=[...bones].find(b=>b.name==='LeftUpLeg'),q0=leg?.quaternion.clone();
 for(const name of ['Idle','Walk','Run','Attack1H','Slam','Hit','Death']){
  inst.reviewPlay('game:'+name);let min=Infinity,max=-Infinity,finite=true,legMotion=0;
  for(let i=0;i<100;i++){inst.update(.02,name==='Walk'||name==='Run');inst.obj.updateMatrixWorld(true);const clearance=new THREE.Box3().setFromObject(inst.obj,true).min.y-rest;min=Math.min(min,clearance);max=Math.max(max,clearance);finite&&=Number.isFinite(clearance)&&inst.inner.scale.toArray().every(s=>s===1);if(leg&&q0)legMotion=Math.max(legMotion,leg.quaternion.angleTo(q0));}
  actions.push({name,min,max,finite,legMotion});
 }
 // Test a real controller's callback only once and at its requested impact.
 inst.reviewPlay('game:Idle');let hits=0,done=0,at=null,elapsed=0;const dur=inst.oneShot('Slam',{duration:1.63,hitAt:1.25/1.63,onHit:()=>{hits++;at=elapsed;},onDone:()=>done++});
 for(let i=0;i<100;i++){elapsed+=.02;inst.update(.02,false);}
 inst.mixer.stopAllAction();inst.obj.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.dispose();if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose();});
 return {body:inst.body,bones:bones.size,vertices,actions,slam:{dur,hits,done,at}};
}

// ---------- slime ----------
export function makeSlime(o){
  o = o || {};
  const size = o.size || .7, color = new THREE.Color(o.color || '#5ad06a');
  const geo = new THREE.SphereGeometry(.5, 40, 28);
  const p = geo.attributes.position; for(let i = 0; i < p.count; i++){ const y = p.getY(i); if(y < 0) p.setY(i, y*.55); p.setY(i, p.getY(i) + .275); }
  geo.computeVertexNormals();
  const uni = { uT: { value: Math.random()*10 }, uSquash: { value: 0 } };
  const mat = new THREE.MeshPhysicalMaterial({ color, roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .06, transparent: true, opacity: .78, sheen: .4, sheenColor: color.clone().offsetHSL(0, 0, .2), emissive: color.clone().multiplyScalar(.12), envMapIntensity: 1.4 });
  mat.onBeforeCompile = sh => { sh.uniforms.uT = uni.uT; sh.uniforms.uSquash = uni.uSquash;
    sh.vertexShader = 'uniform float uT; uniform float uSquash;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float wob = sin(uT*3.0 + position.y*9.0 + position.x*5.0)*.025 + sin(uT*5.3 + position.z*7.0)*.015;
      transformed.xz *= 1.0 + uSquash*.35 + wob; transformed.y *= 1.0 - uSquash*.45;`); };
  mat.customProgramCacheKey = () => 'slime';
  const body = new THREE.Mesh(geo, mat); body.castShadow = true; body.receiveShadow = true;
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.13, 3), new THREE.MeshStandardMaterial({ color: color.clone().multiplyScalar(.5), emissive: color, emissiveIntensity: .5, roughness: .4 })); core.position.y = .22;
  const eyeM = new THREE.MeshStandardMaterial({ color: '#0a0a0a', roughness: .05 });
  const eyes = new THREE.Group(); eyes.position.set(0, .34, .36);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(.055, 14, 10), eyeM); e.scale.set(1, 1.3, .6); e.position.x = s*.11; eyes.add(e); const hl = new THREE.Mesh(new THREE.SphereGeometry(.016, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff' })); hl.position.set(s*.11 + .015, .025, .03); eyes.add(hl); });
  const inner = new THREE.Group(); inner.add(body, core, eyes);
  if(o.crown){ const c = buildCrown(o.crown); c.position.y = .72; c.scale.setScalar(1.4); inner.add(c); }
  inner.scale.setScalar(size);
  const wrap = new THREE.Group(); wrap.add(inner);
  let hop = 0, dead = 0;
  return {
    obj: wrap, inner, body: 'slime', height: size*.6, attached: {}, current: () => 'slime', busy: () => false,
    play(){}, talk(){}, smile(){},
    oneShot(name, o2){ o2 = o2 || {}; if(name === 'Death'){ dead = .001; setTimeout(() => o2.onDone && o2.onDone(), 900); return .9; } if(/Attack|Slash|Cast/.test(name)){ hop = 1; setTimeout(() => o2.onHit && o2.onHit(), 260); setTimeout(() => o2.onDone && o2.onDone(), 600); return .6; } if(name === 'Hit'){ uni.uSquash.value = .6; } o2.onDone && o2.onDone(); return 0; },
    update(dt, moving){
      uni.uT.value += dt;
      if(dead > 0){ dead += dt; inner.scale.set(size*(1 + dead*.8), size*Math.max(.05, 1 - dead*1.2), size*(1 + dead*.8)); mat.opacity = Math.max(0, .78 - dead*.6); return; }
      if(moving || hop > 0){ hop += dt*2.6; const ph = hop % 1; const up = Math.max(0, Math.sin(ph*Math.PI)); inner.position.y = up*.35*Math.min(size, 2.6); uni.uSquash.value = ph < .12 ? (1 - ph/.12)*.5 : ph > .88 ? (ph - .88)/.12*.5 : -up*.15; if(!moving && hop > 1) hop = 0; }
      else { inner.position.y *= .8; uni.uSquash.value = Math.sin(uni.uT.value*2.2)*.05; }
    },
    flash(){ mat.emissiveIntensity = 3; setTimeout(() => mat.emissiveIntensity = 1, 110); },
    tick(){}, setOpacity(a){ mat.opacity = .78*a; }
  };
}
