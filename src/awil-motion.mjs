import * as THREE from 'three';
// Exact joints inspected in original AWIL GLB, blob 70a07f3ad2d38931b565997cd5db005052b85e01.
// Animate independent cloned source bones; do not rename joints or change skin weights.
export const AWIL_JOINTS=Object.freeze({"hip":"Hip_00","spine":"Spine_2_037","neck":"Neck_1_039","head":"Head_041","jaw":"Jaw_1_042","leftShoulder":"Shoulder_Left_044","rightShoulder":"Shoulder_Right_043","leftElbow":"Elbow_Left_045","rightElbow":"Elbow_Right_063","leftThigh":"Thigh_Left_01","rightThigh":"Thigh_Right_019","leftKnee":"Knee_Left_03","rightKnee":"Knee_Right_020","leftHeel":"Heel_Left_04","rightHeel":"Heel_Right_021"});
// Keep phase continuous across Idle/Walk/Run; smooth amplitude and cadence independently.
export const AWIL_GAIT_REST=Object.freeze({phase:0,weight:0,run:0});
export function advanceAwilGait(previous,dt,moving,running){
 const step=Number.isFinite(dt)?Math.max(0,dt):0;
 const target=moving?1:0;
 const weight=target+(previous.weight-target)*Math.exp(-step*10);
 const runTarget=moving&&running?1:0;
 const run=runTarget+(previous.run-runTarget)*Math.exp(-step*7);
 // Integrate cadence over the frame rather than multiplying elapsed phase by a new speed.
 const integralRun=runTarget*step+(previous.run-runTarget)*(1-Math.exp(-step*7))/7;
 const phase=(previous.phase+6.9*step+3.9*integralRun)%(2*Math.PI);
 return {phase,weight,run};
}
export function awilPose(t,phase,moving,action,shot,gait){
 const stride=gait?Math.sin(gait.phase)*gait.weight:(moving?Math.sin(phase*(action==='Run'?3.6:2.3)):0);
 const speed=gait ? .65+.35*gait.run : (action==='Run'?1:.65);
 const values={hip:0,spine:.025*Math.sin(t*2),neck:-.02*Math.sin(t*2),head:.02*Math.sin(t*1.6),jaw:0,leftShoulder:-.22*stride*speed,rightShoulder:.22*stride*speed,leftElbow:.08*Math.max(0,stride),rightElbow:.08*Math.max(0,-stride),leftThigh:.28*stride*speed,rightThigh:-.28*stride*speed,leftKnee:.19*Math.max(0,-stride),rightKnee:.19*Math.max(0,stride),leftHeel:-.10*Math.max(0,-stride),rightHeel:-.10*Math.max(0,stride)};
 let lift=.009*Math.abs(stride),tilt=.018*stride,roll=0,opacity=1;
 if(shot){const p=Math.min(1,Math.max(0,shot.progress)),arc=Math.sin(Math.PI*p);
  if(shot.name==='Death'){roll=1.1*p*p;opacity=1-p;values.leftKnee=.25*p;values.rightKnee=.25*p;values.spine=.15*p;}
  else if(shot.name==='Hit'){values.spine=-.15*arc;values.neck=.10*arc;values.head=-.10*arc;tilt=-.07*arc;}
  else{const hit=Math.min(.92,Math.max(.08,Number.isFinite(shot.hitFraction)?shot.hitFraction:.42)),wind=hit*.55;const a=p<wind?-Math.sin(p/wind*Math.PI/2)*.34:p<hit?-.34+.94*(p-wind)/(hit-wind):.60*(1-(p-hit)/(1-hit));values.rightShoulder=a;values.rightElbow=-.15*arc;values.leftShoulder=-.12*arc;values.spine=.16*a;values.jaw=.18*arc;tilt=.10*a;}
  lift=0;
 }
 return {values,lift,tilt,roll,opacity};
}
export function createAwilMotion(model){
 model.updateMatrixWorld(true);const joints={};
 for(const [key,suffix] of Object.entries(AWIL_JOINTS)){
  const b=model.getObjectByName('pasted__pasted__'+suffix);
  if(!b?.isBone)return null;joints[key]=b;
 }
 const left=joints.leftShoulder.getWorldPosition(new THREE.Vector3()),right=joints.rightShoulder.getWorldPosition(new THREE.Vector3());
 const axis=left.sub(right).normalize();if(axis.lengthSq()<.9)return null;
 const bind=Object.entries(joints).map(([key,b])=>({key,b,rest:b.quaternion.clone(),axis:axis.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()).normalize()}));
 const q=new THREE.Quaternion();
 return {count:bind.length,apply(p){for(const {key,b,rest,axis} of bind)b.quaternion.copy(rest).multiply(q.setFromAxisAngle(axis,p.values[key]||0));},reset(){for(const {b,rest} of bind)b.quaternion.copy(rest);}};
}
