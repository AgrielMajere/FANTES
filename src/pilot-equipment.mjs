// Preliminary equipment attachment frames. Source blades remain baked into the mesh.
export const PILOT_SOCKETS=Object.freeze([
 Object.freeze({name:'FANTES_Socket_LeftHand',bone:'LeftHand',color:0x40d9ff}),
 Object.freeze({name:'FANTES_Socket_RightHand',bone:'RightHand',color:0xffb34a}),
 Object.freeze({name:'FANTES_Socket_Back',bone:'Spine2',color:0xa7ff87})
]);
export function socketFrame(name,joints){
 const spec=PILOT_SOCKETS.find(s=>s.name===name);if(!spec)throw Error('Unknown pilot socket');
 const p=joints[spec.bone];if(!p?.every(Number.isFinite))throw Error('Missing socket joint');
 if(spec.bone==='Spine2')return {offset:[0,0,-.16],direction:[0,1,0]};
 const side=spec.bone.replace('Hand',''),e=joints[side+'ForeArm'];
 if(!e?.every(Number.isFinite))throw Error('Missing forearm');
 const axis=p.map((v,i)=>v-e[i]),length=Math.hypot(...axis);if(length<1e-6)throw Error('Degenerate grip');
 const d=axis.map(v=>v/length);return {offset:d.map(v=>v*.045),direction:d};
}
