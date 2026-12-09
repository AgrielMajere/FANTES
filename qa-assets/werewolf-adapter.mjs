// Canonical map for the verified Grab3D rig. Spine numbering runs from pelvis upwards in reverse order.
export const werewolfBones=Object.freeze({
 Hips:'Hips',Spine:'Spine02',Spine1:'Spine01',Spine2:'Spine',Neck:'neck',Head:'Head',
 LeftShoulder:'LeftShoulder',LeftArm:'LeftArm',LeftForeArm:'LeftForeArm',LeftHand:'LeftHand',
 RightShoulder:'RightShoulder',RightArm:'RightArm',RightForeArm:'RightForeArm',RightHand:'RightHand',
 LeftUpLeg:'LeftUpLeg',LeftLeg:'LeftLeg',LeftFoot:'LeftFoot',LeftToeBase:'LeftToeBase',
 RightUpLeg:'RightUpLeg',RightLeg:'RightLeg',RightFoot:'RightFoot',RightToeBase:'RightToeBase'
});
export function mapWerewolf(root){
 const nodes=new Map();root.traverse(n=>{if(n.isBone){if(nodes.has(n.name))throw Error('Duplicate bone: '+n.name);nodes.set(n.name,n)}});
 const map=new Map(Object.entries(werewolfBones).map(([key,name])=>{const n=nodes.get(name);if(!n)throw Error('Missing bone: '+name);return [key,n]}));
 const desc=new Set();map.get('Hips').traverse(n=>desc.add(n));
 if([...map.values()].some(n=>!desc.has(n)))throw Error('Bone outside pelvis subtree');
 return map;
}
