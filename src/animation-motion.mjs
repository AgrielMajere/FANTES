import * as THREE from 'three';
// World movement belongs to the agent. Remove only horizontal translation drift
// from root/hips tracks, retaining height, stride bob, rotations and original GLB.
export function inPlaceLocomotion(clip,root,hips){
  if(!clip||!hips||clip.duration<=0)return clip;
  const c=clip.clone(), roots=new Set();for(let b=hips;b;b=b.parent){roots.add(b);if(b===root)break;}
  root.updateMatrixWorld(true);
  const p=new THREE.Vector3(),start=new THREE.Vector3(),end=new THREE.Vector3(),delta=new THREE.Vector3(),linear=new THREE.Matrix3(),inv=new THREE.Matrix3();
  for(const t of c.tracks){
    if(!t.name.endsWith('.position')||t.getValueSize()!==3||t.times.length<2)continue;
    let binding;try{binding=THREE.PropertyBinding.parseTrackName(t.name);}catch{continue;}
    const node=THREE.PropertyBinding.findNode(root,binding.nodeName);
    if(!roots.has(node))continue;
    if(node.parent)linear.setFromMatrix4(node.parent.matrixWorld);else linear.identity();
    if(Math.abs(linear.determinant())<1e-12)continue;
    inv.copy(linear).invert();
    start.fromArray(t.values,0);end.fromArray(t.values,t.values.length-3);
    const duration=t.times[t.times.length-1]-t.times[0];if(duration<=0)continue;
    delta.copy(end).sub(start).applyMatrix3(linear);delta.y=0;delta.applyMatrix3(inv);
    for(let i=0;i<t.times.length;i++){const k=(t.times[i]-t.times[0])/duration;p.fromArray(t.values,i*3).addScaledVector(delta,-k).toArray(t.values,i*3);}
  }
  return c;
}
// A repeating locomotion clip must not snap at its seam. Blend only the final
// short segment toward the first pose; keep raw gallery clips untouched.
export function closeLocomotionLoop(clip){
  if(!clip||clip.duration<=0)return clip;
  const c=clip.clone(),tail=Math.min(.10,c.duration*.12);
  const qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
  for(const t of c.tracks){
    const size=t.getValueSize(),n=t.times.length;if(n<2||!(t instanceof THREE.QuaternionKeyframeTrack||t instanceof THREE.VectorKeyframeTrack))continue;
    const last=t.times[n-1],first=t.times[0];if(last-first<tail)continue;
    // Ensure the blend has a key at its start, even when source keys are sparse.
    const begin=last-tail;
    const interpolant=t.createInterpolant();const sample=Array.from(interpolant.evaluate(begin));
    if(!Array.from(t.times).some(x=>Math.abs(x-begin)<1e-6)){const index=Array.from(t.times).findIndex(x=>x>begin);const times=Array.from(t.times),values=Array.from(t.values);times.splice(index,0,begin);values.splice(index*size,0,...sample);t.times=new Float32Array(times);t.values=new Float32Array(values);}
    for(let i=0;i<t.times.length;i++){const k=Math.max(0,Math.min(1,(t.times[i]-begin)/tail)),w=k*k*(3-2*k);if(w<=0)continue;
      if(t instanceof THREE.QuaternionKeyframeTrack){qa.fromArray(t.values,i*size);qb.fromArray(t.values,0);qa.slerp(qb,w).normalize().toArray(t.values,i*size);}
      else for(let j=0;j<size;j++)t.values[i*size+j]+=(t.values[j]-t.values[i*size+j])*w;
    }
  }
  return c;
}
// Moving figures that remain on screen must advance on every rendered frame.
// Offscreen idle figures can sleep; an in-flight combat animation must finish.
export function advanceVisibleAnimation(fig,dt,moving,visible=fig.obj.visible){
  if(!visible&&!fig.busy())return false;
  fig.update(dt,!!moving);fig.tick?.(dt);return true;
}
