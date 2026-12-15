import {PILOT_SOCKETS,socketFrame} from '../src/pilot-equipment.mjs';
// Experimental geometry-preserving skinning; not approved for character creation.
import {Matrix4,Quaternion,Vector3} from 'three';
import {REQUIRED_JOINTS} from './hero-rig-geometry.mjs';
export const PARENTS=Object.freeze({Hips:null,Spine:'Hips',Spine1:'Spine',Spine2:'Spine1',Neck:'Spine2',Head:'Neck',LeftShoulder:'Spine2',LeftArm:'LeftShoulder',LeftForeArm:'LeftArm',LeftHand:'LeftForeArm',RightShoulder:'Spine2',RightArm:'RightShoulder',RightForeArm:'RightArm',RightHand:'RightForeArm',LeftUpLeg:'Hips',LeftLeg:'LeftUpLeg',LeftFoot:'LeftLeg',LeftToeBase:'LeftFoot',RightUpLeg:'Hips',RightLeg:'RightUpLeg',RightFoot:'RightLeg',RightToeBase:'RightFoot'});
const endJoint={Hips:'Spine',Spine:'Spine1',Spine1:'Spine2',Spine2:'Neck',Neck:'Head',LeftShoulder:'LeftArm',LeftArm:'LeftForeArm',LeftForeArm:'LeftHand',RightShoulder:'RightArm',RightArm:'RightForeArm',RightForeArm:'RightHand',LeftUpLeg:'LeftLeg',LeftLeg:'LeftFoot',LeftFoot:'LeftToeBase',RightUpLeg:'RightLeg',RightLeg:'RightFoot',RightFoot:'RightToeBase'};
const distance=(p,a,b)=>{const d=b.clone().sub(a),t=d.lengthSq()?Math.max(0,Math.min(1,p.clone().sub(a).dot(d)/d.lengthSq())):0;return p.distanceToSquared(a.clone().addScaledVector(d,t));};
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
// Subtract the fifth-largest influence before normalization. This makes the
// entering/leaving fourth influence fade to zero at the rank boundary.
function sparseWeights(raw){
 const ranked=raw.map((w,i)=>({w,i})).sort((a,b)=>b.w-a.w||a.i-b.i);
 const threshold=ranked[4]?.w||0,top=ranked.slice(0,4);
 let weights=top.map(r=>Math.max(0,r.w-threshold)),total=weights.reduce((a,b)=>a+b,0);
 if(total<1e-20){weights=top.map(r=>r.w);total=weights.reduce((a,b)=>a+b,0);}
 return {indices:top.map(r=>r.i),weights:weights.map(w=>w/total)};
}
export function darkElfBladeBlend([x,y]){
 const hand=x>=0?'LeftHand':'RightHand',amount=smooth((Math.abs(x)-.28)/.14)*smooth((.14-y)/.10)*smooth((y+.45)/.10);
 return amount>0?{hand,amount}:null;
}
export function vertexWeights(point,joints,rigidHand=null){
 if(typeof rigidHand==='string')return {indices:[REQUIRED_JOINTS.indexOf(rigidHand),0,0,0],weights:[1,0,0,0]};
 const p=new Vector3(...point),vectors=Object.fromEntries(REQUIRED_JOINTS.map(n=>[n,new Vector3(...joints[n])]));
 const raw=REQUIRED_JOINTS.map(n=>{
  const a=vectors[n],b=vectors[endJoint[n]]||a;
  let d=distance(p,a,b);
  const side=n.startsWith('Left')?1:n.startsWith('Right')?-1:0;
  if(side)d+=.12*Math.pow(clamp((-side*p.x+.025)/.15),2);
  return 1/Math.pow(d+.0012,1.5);
 });
 const first=sparseWeights(raw),dense=Array(REQUIRED_JOINTS.length).fill(0);
 first.indices.forEach((i,k)=>dense[i]=first.weights[k]);
 if(rigidHand){
  const i=REQUIRED_JOINTS.indexOf(rigidHand.hand),amount=clamp(rigidHand.amount);
  if(i<0||!Number.isFinite(amount))throw Error('Invalid blade blend');
  for(let k=0;k<dense.length;k++)dense[k]*=1-amount;
  dense[i]+=amount;
 }
 return sparseWeights(dense);
}
// Landmark coordinates are based on the actual three-view projection from audit 49539352252.
// Pixel space has identical orthographic scale in all views. Left/right are anatomical.
export function darkElfLandmarks(bounds){
 const scale=300/Math.max(...bounds.size);
 const p=(frontX,y,sideX)=>[bounds.center[0]+(frontX-180)/scale,bounds.center[1]+(238-y)/scale,bounds.center[2]+(540-sideX)/scale];
 return Object.fromEntries(Object.entries({
 Hips:[180,222,542],Spine:[180,202,542],Spine1:[180,181,542],Spine2:[181,155,542],Neck:[181,132,540],Head:[181,110,537],
 LeftShoulder:[198,141,541],LeftArm:[212,151,541],LeftForeArm:[233,186,537],LeftHand:[213,210,511],
 RightShoulder:[163,141,541],RightArm:[149,151,541],RightForeArm:[138,187,539],RightHand:[129,229,518],
 LeftUpLeg:[194,235,544],LeftLeg:[215,301,544],LeftFoot:[225,370,552],LeftToeBase:[233,384,526],
 RightUpLeg:[166,235,544],RightLeg:[150,301,544],RightFoot:[140,370,552],RightToeBase:[133,384,526]
 }).map(([n,v])=>[n,p(...v)]));
}
export function skinPilot(doc,joints,{rigidFor=()=>null}={}){
 const root=doc.getRoot(),scene=root.getDefaultScene()||root.listScenes()[0],buffer=root.listBuffers()[0]||doc.createBuffer();
 if(root.listSkins().length)throw Error('Source already skinned');
 for(const n of REQUIRED_JOINTS)if(!Array.isArray(joints[n])||joints[n].length!==3||!joints[n].every(Number.isFinite))throw Error('Invalid joint '+n);
 const meshNodes=root.listNodes().filter(n=>n.getMesh());if(meshNodes.length!==1)throw Error('Pilot requires one mesh node');
 const meshNode=meshNodes[0],mesh=meshNode.getMesh(),meshWorld=new Matrix4().fromArray(meshNode.getWorldMatrix());
 const bones=new Map(),skin=doc.createSkin('FANTES-pilot');
 for(const name of REQUIRED_JOINTS){
  const parent=PARENTS[name],position=new Vector3(...joints[name]),local=parent?position.clone().sub(new Vector3(...joints[parent])):position;
  const bone=doc.createNode(name).setTranslation(local.toArray());bones.set(name,bone);
  if(parent)bones.get(parent).addChild(bone);else scene.addChild(bone);
  skin.addJoint(bone);
 }
 skin.setSkeleton(bones.get('Hips'));
 const ibm=new Float32Array(16*REQUIRED_JOINTS.length);
 for(const [i,name] of REQUIRED_JOINTS.entries()){
  const inv=new Matrix4().fromArray(bones.get(name).getWorldMatrix()).invert().multiply(meshWorld);
  ibm.set(inv.elements,i*16);
 }
 skin.setInverseBindMatrices(doc.createAccessor('inverse-bind').setType('MAT4').setArray(ibm).setBuffer(buffer));
 let vertices=0,rigid=0,maxWeightError=0;const influenced=new Set();
 for(const prim of mesh.listPrimitives()){
  const positions=prim.getAttribute('POSITION'),a=positions.getArray(),n=positions.getCount(),indices=new Uint16Array(n*4),weights=new Float32Array(n*4),v=new Vector3();
  if(positions.getNormalized())throw Error('Unexpected quantized positions');
  for(let i=0;i<n;i++){
   v.fromArray(a,i*3).applyMatrix4(meshWorld);
   const hand=rigidFor(v.toArray());if(hand)rigid++;
   const r=vertexWeights(v.toArray(),joints,hand);
   indices.set(r.indices,i*4);weights.set(r.weights,i*4);
   for(let k=0;k<4;k++)if(r.weights[k]>.001)influenced.add(r.indices[k]);
   maxWeightError=Math.max(maxWeightError,Math.abs(weights.slice(i*4,i*4+4).reduce((s,x)=>s+x,0)-1));
  }
  prim.setAttribute('JOINTS_0',doc.createAccessor('joint-indices').setType('VEC4').setArray(indices).setBuffer(buffer));
  prim.setAttribute('WEIGHTS_0',doc.createAccessor('joint-weights').setType('VEC4').setArray(weights).setBuffer(buffer));
  vertices+=n;
 }
 meshNode.setSkin(skin);
 const sockets=PILOT_SOCKETS.map(spec=>{const frame=socketFrame(spec.name,joints),q=new Quaternion().setFromUnitVectors(new Vector3(0,1,0),new Vector3(...frame.direction));const node=doc.createNode(spec.name).setTranslation(frame.offset).setRotation(q.toArray());bones.get(spec.bone).addChild(node);return {name:spec.name,bone:spec.bone,offset:frame.offset,rotation:q.toArray()};});
 return {bones,skin,vertices,rigid,influenced:influenced.size,maxWeightError,sockets};
}
// Five-key pose profiles. These remain experimental until visual and gameplay approval.
export const PILOT_MOTION_PROFILES=Object.freeze([
 {name:'PilotHit',duration:.54,loop:false,tracks:[
 ['Spine1',[1,0,0],[0,-.12,.04,0,0]],['Head',[1,0,0],[0,-.15,.06,0,0]],['LeftArm',[0,0,1],[0,-.10,.03,0,0]],['RightArm',[0,0,1],[0,.10,-.03,0,0]],['LeftLeg',[1,0,0],[0,.08,.02,0,0]],['RightLeg',[1,0,0],[0,.08,.02,0,0]]].map(([n,a,v])=>[n,a,v.map(x=>x*.6)])},
 {name:'PilotAttack',duration:.92,loop:false,tracks:[
 ['Hips',[0,1,0],[0,-.16,.28,.08,0]],['Spine1',[0,1,0],[0,-.04,.07,.02,0]],['Spine2',[0,1,0],[0,-.05,.08,.02,0]],['RightArm',[0,1,0],[0,-.12,.20,.06,0]],['RightForeArm',[1,0,0],[0,-.04,.08,.03,0]],['LeftArm',[0,1,0],[0,.06,-.07,-.01,0]],['Head',[0,1,0],[0,.04,-.05,-.02,0]]].map(([n,a,v])=>[n,a,v.map(x=>x*.58)])},
 {name:'PilotRun',duration:.64,loop:true,tracks:[
 ['LeftUpLeg',[1,0,0],[0,.26,0,-.26,0]],['RightUpLeg',[1,0,0],[0,-.26,0,.26,0]],['LeftLeg',[1,0,0],[.04,.04,.04,-.04,.04]],['RightLeg',[1,0,0],[.04,-.04,.04,.04,.04]],['LeftArm',[1,0,0],[0,-.04,0,.04,0]],['RightArm',[1,0,0],[0,.04,0,-.04,0]],['Spine1',[0,1,0],[0,.025,0,-.025,0]]]}
]);
// Individually deformation-tested warrior abilities, preserving baked original blades.
export const PILOT_WARRIOR_PROFILES=Object.freeze([
 {name:'PilotPower',duration:1.04,tracks:[
 ['Hips',[1,0,0],[0,-.12,.24,.08,0]],['Spine1',[1,0,0],[0,-.05,.10,.03,0]],['Spine2',[1,0,0],[0,-.04,.07,.02,0]],['RightArm',[1,0,0],[0,-.06,.08,.03,0]],['LeftArm',[1,0,0],[0,-.06,.08,.03,0]],['Head',[1,0,0],[0,-.04,.05,.02,0]]].map(([n,a,v])=>[n,a,v.map(x=>x*.4)])},
 {name:'PilotCry',duration:1.15,tracks:[
 ['Hips',[1,0,0],[0,-.035,-.06,-.035,0]],['Spine1',[1,0,0],[0,-.04,-.08,-.04,0]],['Head',[1,0,0],[0,-.08,-.15,-.08,0]],['LeftArm',[0,0,1],[0,.04,.08,.04,0]],['RightArm',[0,0,1],[0,-.04,-.08,-.04,0]],['LeftForeArm',[1,0,0],[0,-.04,-.06,-.04,0]],['RightForeArm',[1,0,0],[0,-.04,-.06,-.04,0]]].map(([n,a,v])=>[n,a,v.map(x=>x*.8)])},
 {name:'PilotSpin',duration:1.1,tracks:[
 ['Hips',[0,1,0],[0,Math.PI/2,Math.PI,3*Math.PI/2,2*Math.PI]],['Spine1',[0,1,0],[0,.025,0,-.025,0]],['LeftArm',[0,0,1],[0,.025,.04,.025,0]],['RightArm',[0,0,1],[0,-.025,-.04,-.025,0]],['LeftUpLeg',[1,0,0],[0,.08,0,-.08,0]],['RightUpLeg',[1,0,0],[0,-.08,0,.08,0]]]}
]);
export function addPilotAnimations(doc,bones){
 const buffer=doc.getRoot().listBuffers()[0];
 const make=(name,duration,tracks)=>{
  const anim=doc.createAnimation(name),times=[0,duration/4,duration/2,duration*3/4,duration];
  const input=doc.createAccessor(name+'-time').setType('SCALAR').setArray(new Float32Array(times)).setBuffer(buffer);
  for(const [joint,axis,angles] of tracks){
   if(!bones.has(joint)||angles.length!==5||!angles.every(Number.isFinite))throw Error('Invalid pilot track '+joint);
   const values=[];for(const angle of angles){const q=new Quaternion().setFromAxisAngle(new Vector3(...axis),angle);values.push(...q.toArray());}
   const output=doc.createAccessor(name+'-'+joint).setType('VEC4').setArray(new Float32Array(values)).setBuffer(buffer);
   const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
   anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(bones.get(joint)).setTargetPath('rotation').setSampler(sampler));
  }
 };
 const harmonic=(tracks)=>tracks.map(([n,a,amplitude,phase])=>[n,a,Array.from({length:5},(_,i)=>amplitude*Math.sin(i*Math.PI/2+phase))]);
 make('PilotIdle',2.4,harmonic([['Spine1',[1,0,0],.035,0],['Head',[0,1,0],.05,0]]));
 make('PilotWalk',1.1,harmonic([['LeftUpLeg',[1,0,0],.25,0],['RightUpLeg',[1,0,0],.25,Math.PI],['LeftLeg',[1,0,0],.12,Math.PI/2],['RightLeg',[1,0,0],.12,-Math.PI/2],['LeftArm',[1,0,0],.04,Math.PI],['RightArm',[1,0,0],.04,0],['Spine1',[0,1,0],.04,0]]));
 for(const p of [...PILOT_MOTION_PROFILES,...PILOT_WARRIOR_PROFILES])make(p.name,p.duration,p.tracks);
 addPilotDeath(doc,bones);
}

// Death is a one-shot backward collapse, not a looping action. Each key is
// grounded using the actual weighted vertex positions, not a guessed pivot.
export function addPilotDeath(doc,bones){
 const root=doc.getRoot(),buffer=root.listBuffers()[0],meshNode=root.listNodes().find(n=>n.getMesh()&&n.getSkin());
 if(!meshNode)throw Error('Missing pilot skin');
 const skin=meshNode.getSkin(),joints=skin.listJoints(),ib=skin.getInverseBindMatrices().getArray(),bind=joints.map((_,i)=>new Matrix4().fromArray(ib,i*16));
 const meshWorld=new Matrix4().fromArray(meshNode.getWorldMatrix()),data=meshNode.getMesh().listPrimitives().map(p=>({pos:p.getAttribute('POSITION').getArray(),ids:p.getAttribute('JOINTS_0').getArray(),w:p.getAttribute('WEIGHTS_0').getArray()}));
 const v=new Vector3(),sum=new Vector3(),up=new Vector3(1,0,0),q=new Quaternion();
 let floor=Infinity;
 for(const {pos} of data)for(let i=0;i<pos.length;i+=3){v.fromArray(pos,i).applyMatrix4(meshWorld);floor=Math.min(floor,v.y);}
 const names=['Hips','LeftLeg','RightLeg','Head','LeftArm','RightArm'],hip=bones.get('Hips'),hipRest=hip.getTranslation().slice(),rest=names.map(n=>[bones.get(n),bones.get(n).getRotation().slice()]);
 const count=61,duration=1.35,times=[],translation=[],rotations=Object.fromEntries(names.map(n=>[n,[]]));
 try{
  for(let i=0;i<count;i++){
   const t=i/(count-1),f=Math.max(0,Math.min(1,(t-.10)/.65)),s=f*f*(3-2*f),k=.06*Math.sin(Math.PI*f);
   const angles=[-Math.PI/2*s,k,k,-.05*s,.035*s,-.035*s];
   times.push(t*duration);
   for(const [index,n] of names.entries()){q.setFromAxisAngle(up,angles[index]);bones.get(n).setRotation(q.toArray());rotations[n].push(...q.toArray());}
   const p=[hipRest[0],hipRest[1],hipRest[2]-.5*s];hip.setTranslation(p);
   const transforms=joints.map((n,i)=>new Matrix4().fromArray(n.getWorldMatrix()).multiply(bind[i]));
   let minY=Infinity;
   for(const {pos,ids,w} of data)for(let i=0;i<pos.length/3;i++){
    sum.set(0,0,0);
    for(let k=0;k<4;k++)if(w[i*4+k]){v.fromArray(pos,i*3).applyMatrix4(transforms[ids[i*4+k]]);sum.addScaledVector(v,w[i*4+k]);}
    minY=Math.min(minY,sum.y);
   }
   p[1]+=floor-minY;translation.push(...p);
  }
 }finally{hip.setTranslation(hipRest);for(const [n,r] of rest)n.setRotation(r);}
 const anim=doc.createAnimation('PilotDeath'),input=doc.createAccessor('death-time').setType('SCALAR').setArray(new Float32Array(times)).setBuffer(buffer);
 const track=(node,path,type,values)=>{
  const output=doc.createAccessor('death-'+node.getName()+'-'+path).setType(type).setArray(new Float32Array(values)).setBuffer(buffer);
  const sampler=doc.createAnimationSampler().setInput(input).setOutput(output).setInterpolation('LINEAR');
  anim.addSampler(sampler).addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath(path).setSampler(sampler));
 };
 for(const n of names)track(bones.get(n),'rotation','VEC4',rotations[n]);
 track(hip,'translation','VEC3',translation);
}
