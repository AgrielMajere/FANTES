import {measureHeroPalms} from './hero-palm-fit.mjs';
import * as THREE from 'three';

// World-space retargeting between humanoid skeletons.
// Bones are matched by a canonical key (Mixamo naming). Sources/targets may use
// Mixamo / Ready Player Me names (with or without "mixamorig") or the KayKit rig
// (hips, spine, chest, upperarm.l …). Each target bone is first swung so its rest
// direction matches the source rest direction (handles T-pose vs A-pose), then the
// source's world-rotation delta (frame vs. rest) is applied on top.

export const CANON = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand',
  'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase', 'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase'];
// direction child used for swing alignment
const DIR = { Hips: 'Spine', Spine: 'Spine2', Spine2: 'Head', Head: null, LeftArm: 'LeftForeArm', LeftForeArm: 'LeftHand', RightArm: 'RightForeArm', RightForeArm: 'RightHand',
  LeftUpLeg: 'LeftLeg', LeftLeg: 'LeftFoot', LeftFoot: 'LeftToeBase', RightUpLeg: 'RightLeg', RightLeg: 'RightFoot', RightFoot: 'RightToeBase' };
const KAYKIT = { Hips: 'hips', Spine: 'spine', Spine2: 'chest', Head: 'head', LeftArm: 'upperarml', LeftForeArm: 'lowerarml', LeftHand: 'wristl', RightArm: 'upperarmr', RightForeArm: 'lowerarmr', RightHand: 'wristr',
  LeftUpLeg: 'upperlegl', LeftLeg: 'lowerlegl', LeftFoot: 'footl', LeftToeBase: 'toesl', RightUpLeg: 'upperlegr', RightLeg: 'lowerlegr', RightFoot: 'footr', RightToeBase: 'toesr' };

// Other rig families (3ds Max Biped, Character Creator, Blender Rigify, assorted Sketchfab rigs):
// node name -> normalised key (trailing glTF index, "__code__" tails and family prefixes removed),
// then each canonical bone takes the first unused candidate that exists.
const GEN = (() => {
  const T = { Hips: ['defspine', 'pelvis', 'hips', 'hip', 'base'], Spine: ['defspine001', 'waist', 'spine', 'body', 'spine1'],
    Spine1: ['defspine002', 'spine01', 'spine1', 'spine2'], Spine2: ['defspine003', 'spine02', 'spine2', 'chest', 'spine3'],
    Neck: ['defspine004', 'necktwist01', 'neck', 'neck1'], Head: ['defspine006', 'head', 'head1'] };
  const side = (s, S, W) => ({
    Shoulder: [s + 'clavicle', W + 'shoulder', 'defshoulder' + s, 'shoulder' + s],
    Arm: [s + 'upperarm', W + 'arm', 'defupperarm' + s, 'arm' + s, 'arm' + W],
    ForeArm: [s + 'forearm', W + 'forearm', W + 'elbow', 'defforearm' + s, 'elbow' + s, 'elbow' + W],
    Hand: [s + 'hand', W + 'hand', W + 'wrist', 'defhand' + s, 'hand' + s, 'hand' + W],
    UpLeg: [s + 'thigh', W + 'upleg', W + 'leg', 'defthigh' + s, 'leg' + s, 'hip' + s, 'thigh' + s, 'upleg' + W],
    Leg: [s + 'calf', W + 'knee', 'defshin' + s, 'knee' + s, 'shin' + s, 'calf' + s, 'leg' + W],
    Foot: [s + 'foot', W + 'ankle', W + 'foot', 'deffoot' + s, 'foot' + s, 'foot' + W],
    ToeBase: [s + 'toe0', s + 'toebase', W + 'toe', W + 'toebase', 'deftoe' + s, 'toe' + s, 'foot1' + s, 'toe' + W] });
  [['l', 'Left', 'left'], ['r', 'Right', 'right']].forEach(([s, S, W]) => { const o = side(s, S, W); for(const k in o) T[S + k] = o[k]; });
  return T;
})();
function normName(n){
  if(/scaleCompensation$/i.test(n)) return '';
  n = n.replace(/_\d+$/, '').replace(/__.*$/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return n.replace(/^(mixamorig\d*|bip001|bip01|ccbase|npc|bip)/, '');
}
function findBones(root){
  const names = new Map(); root.traverse(o => { if(o.name && !names.has(o.name)) names.set(o.name, o); });
  const out = new Map();
  if(names.has('hips') && names.has('upperarml')){ for(const [k, n] of Object.entries(KAYKIT)) if(names.has(n)) out.set(k, names.get(n)); return out; }
  for(const k of CANON){
    let o = null;
    for(const [n, ob] of names){ if(n === k || n.replace(/^mixamorig\d*:?/, '') === k){ o = ob; break; } }
    if(o) out.set(k, o);
  }
  if(out.size >= 14) return out;
  // not a Mixamo rig: generic matching (only bones, so meshes named "Body" etc. never match)
  const norm = new Map(); root.traverse(o => { if(!o.isBone) return; const k = normName(o.name); if(k && !norm.has(k)) norm.set(k, o); });
  if(norm.size < 8) return out;
  const g = new Map(), used = new Set();
  for(const k of CANON){ for(const c of GEN[k] || []){ const o = norm.get(c); if(o && !used.has(o)){ g.set(k, o); used.add(o); break; } } }
  return g.size > out.size ? g : out;
}
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();

// Finger channels are opt-in for reviewed humanoids. Never synthesize missing
// phalanges or map an unrelated node merely because its name contains "Hand".
const DIGITS=['Thumb','Index','Middle','Ring','Pinky'];
export function handDigitBones(root,side){
 const out=new Map();const prefix=side.toLowerCase()+'hand';
 root.traverse(o=>{if(!o.isBone)return;const n=normName(o.name);for(const d of DIGITS)for(let i=1;i<=3;i++){if(n===prefix+d.toLowerCase()+i)out.set(d+i,o);}});
 return out;
}
export function palmFrame(wrist,index,middle,pinky){
 if(!wrist||!index||!middle||!pinky)return null;
 const y=middle.clone().sub(wrist),x=index.clone().sub(pinky);
 if(y.lengthSq()<1e-12||x.lengthSq()<1e-12)return null;y.normalize();x.addScaledVector(y,-x.dot(y));
 if(x.lengthSq()<1e-12)return null;x.normalize();const z=new THREE.Vector3().crossVectors(x,y).normalize();x.crossVectors(y,z).normalize();
 return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)).normalize();
}
function restInfo(root,hands=false){
  root.updateMatrixWorld(true);
  const map = findBones(root), info = new Map();
  if(hands)for(const side of ['Left','Right'])for(const [key,b] of handDigitBones(root,side))map.set(side+'Hand'+key,b);
  map.forEach((o, k) => info.set(k, { o, wq: o.getWorldQuaternion(new THREE.Quaternion()), wp: o.getWorldPosition(new THREE.Vector3()) }));
  info.forEach((v, k) => { const digit=k.match(/^(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)([12])$/),c=DIR[k]||(digit?digit[1]+'Hand'+digit[2]+(Number(digit[3])+1):null); if(c && info.has(c)){ const d = info.get(c).wp.clone().sub(v.wp); v.dir = d.lengthSq() > 1e-12 ? d.normalize() : null; } });
  if(hands){const measured=measureHeroPalms(root,findBone);for(const side of ['Left','Right']){const h=info.get(side+'Hand');if(!h)continue;h.palm=palmFrame(h.wp,info.get(side+'HandIndex1')?.wp,info.get(side+'HandMiddle1')?.wp,info.get(side+'HandPinky1')?.wp);const mid=info.get(side+'HandMiddle1')?.wp,fit=measured[side];const point=mid||(fit?.localCenter?h.o.localToWorld(new THREE.Vector3(...fit.localCenter)):null);if(point&&point.distanceToSquared(h.wp)>1e-12)h.dir=point.clone().sub(h.wp).normalize();}}
  return info;
}

export function bakeRetarget(clip, sourceRoot, targetRoot, opts){
  opts = opts || {};
  const fps = opts.fps || 30;
  const S = restInfo(sourceRoot,!!opts.hands), T = restInfo(targetRoot,!!opts.hands);
  const keys = [...T.keys()].filter(k => S.has(k));
  // Finger rotations are transferred relative to the animated parent, so
  // shoulder/forearm motion cannot introduce an extra world-space twist.
  const fingerKeys=new Set(keys.filter(k=>/Hand(?:Thumb|Index|Middle|Ring|Pinky)[123]$/.test(k)));
  const fingerRest=new Map();for(const k of fingerKeys){const s=S.get(k),t=T.get(k);const alignment=s.dir&&t.dir?new THREE.Quaternion().setFromUnitVectors(t.dir,s.dir):new THREE.Quaternion();const basis=t.wq.clone().invert().multiply(alignment.clone().invert()).multiply(s.wq);fingerRest.set(k,{source:s.o.quaternion.clone(),target:t.o.quaternion.clone(),basis});}
  const tT = new Map();
  if(opts.srcRef && opts.tgtRef){
    // reference-pose mode: source pose `srcRef` corresponds to target pose `tgtRef`
    const poseWorld = (root, clipR, time, info) => { const mx = new THREE.AnimationMixer(root); const a = mx.clipAction(clipR); a.play(); mx.setTime(time || 0); root.updateMatrixWorld(true); const out = new Map(); info.forEach((v, k) => out.set(k, { wq: v.o.getWorldQuaternion(new THREE.Quaternion()), wp: v.o.getWorldPosition(new THREE.Vector3()) })); a.stop(); mx.uncacheRoot(root); return out; };
    const restS = snapshotRest(sourceRoot), restT = snapshotRest(targetRoot);
    const sr = poseWorld(sourceRoot, opts.srcRef.clip, opts.srcRef.time, S); restS();
    const tr = poseWorld(targetRoot, opts.tgtRef.clip, opts.tgtRef.time, T); restT(); targetRoot.updateMatrixWorld(true); sourceRoot.updateMatrixWorld(true);
    keys.forEach(k => { S.get(k).wq = sr.get(k).wq; tT.set(k, tr.get(k).wq); });
    // Reference-pose combat retargeting uses the reference world delta; do not
    // mix bind-pose finger deltas with a different reference frame.
    fingerRest.clear();
    S.get('Hips').wp = sr.get('Hips').wp; T.get('Hips').wpRef = tr.get('Hips').wp;
  } else keys.forEach(k => {
    const s = S.get(k), t = T.get(k);
    let q = t.wq.clone();
    if(s.palm&&t.palm){q=s.palm.clone().multiply(t.palm.clone().invert()).multiply(q);}
    else if(s.dir && t.dir){ q = new THREE.Quaternion().setFromUnitVectors(t.dir, s.dir).multiply(q); }
    tT.set(k, q);
  });
  // every target bone in hierarchy order (mapped or not)
  const order = []; const isT = new Set([...T.values()].map(t => t.o));
  const keyOf = new Map([...T.entries()].map(([k, t]) => [t.o, k]));
  const tHips = T.get('Hips').o;
  tHips.traverse(o => order.push(o));
  const sH = S.get('Hips'), tH = T.get('Hips');
  const ratio = tH.wp.y/Math.max(1e-6, sH.wp.y);

  const mixer = new THREE.AnimationMixer(sourceRoot);
  const action = mixer.clipAction(clip); action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();
  const n = Math.max(2, Math.round(clip.duration*fps) + 1);
  const times = new Float32Array(n);
  const qv = new Map(); keys.forEach(k => qv.set(k, new Float32Array(n*4)));
  const hp = new Float32Array(n*3);
  const world = new Map();
  const hipsParentW = tHips.parent.getWorldQuaternion(new THREE.Quaternion());
  for(let i = 0; i < n; i++){
    const t = clip.duration*i/(n-1); times[i] = t;
    mixer.setTime(t); sourceRoot.updateMatrixWorld(true);
    world.clear();
    for(const o of order){
      const pw = o === tHips ? hipsParentW : world.get(o.parent);
      let w;
      const k = keyOf.get(o);
      if(k&&fingerRest.has(k)){const f=fingerRest.get(k),s=S.get(k);const delta=f.source.clone().invert().multiply(s.o.quaternion);const local=f.target.clone().multiply(f.basis.clone().multiply(delta).multiply(f.basis.clone().invert())).normalize();w=pw.clone().multiply(local);}
      else if(k && tT.has(k)){ const s = S.get(k); s.o.getWorldQuaternion(_q); _q2.copy(s.wq).invert(); w = _q.clone().multiply(_q2).multiply(tT.get(k)); }
      else w = pw.clone().multiply(o.quaternion);
      world.set(o, w);
      if(k && qv.has(k)) pw.clone().invert().multiply(w).toArray(qv.get(k), i*4);
    }
    sH.o.getWorldPosition(_v); _v.sub(sH.wp).multiplyScalar(ratio);
    hp[i*3] = _v.x; hp[i*3 + 1] = _v.y; hp[i*3 + 2] = _v.z;
  }
  action.stop(); mixer.uncacheRoot(sourceRoot);
  const x0 = hp[0], z0 = hp[2], xN = hp[(n - 1)*3], zN = hp[(n - 1)*3 + 2];
  tHips.parent.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(tHips.parent.matrixWorld).invert();
  const pos = new Float32Array(n*3);
  for(let i = 0; i < n; i++){
    const k = i/(n - 1);
    const dx = opts.keepRoot ? hp[i*3] : hp[i*3] - (x0 + (xN - x0)*k), dz = opts.keepRoot ? hp[i*3 + 2] : hp[i*3 + 2] - (z0 + (zN - z0)*k);
    const base = tH.wpRef || tH.wp;
    _v2.set(base.x + dx, base.y + hp[i*3 + 1]*(opts.ySquash || 1), base.z + dz).applyMatrix4(inv); _v2.toArray(pos, i*3);
  }
  const tracks = [];
  qv.forEach((arr, k) => tracks.push(new THREE.QuaternionKeyframeTrack(T.get(k).o.name + '.quaternion', times, arr)));
  tracks.push(new THREE.VectorKeyframeTrack(tHips.name + '.position', times, pos));
  return new THREE.AnimationClip(opts.name || clip.name, clip.duration, tracks);
}

export function snapshotRest(root){ const m = []; root.traverse(o => m.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()])); return () => m.forEach(([o, p, q, s]) => { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); }); }
export function findBone(root, key){ return findBones(root).get(key); }
