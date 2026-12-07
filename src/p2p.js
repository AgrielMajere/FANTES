import {joinRoom,selfId,getRelaySockets} from 'trystero';
import {presenceRoom} from './peer-presence.mjs';
import {roomId} from './rooms.mjs';
// All clients use the same deterministic relay selection and public world.
// A larger redundancy protects against unavailable public signalling relays.
export function createTransport(namespace=roomId()){
 let lastError='',joinErrors=0;
 const tr=joinRoom({appId:'fantes-isometric-world',relayConfig:{redundancy:15},maxReceiveBytes:1024*1024,rtcConfig:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}] }},namespace,{onJoinError(details){joinErrors++;lastError=String(details?.error||'WebRTC negotiation failed').slice(0,200);console.warn('FANTES WebRTC join',lastError);}});
 const room=presenceRoom(tr,selfId);
 room.diagnostics=()=>{const sockets=Object.values(getRelaySockets());return {relays:sockets.length,openRelays:sockets.filter(s=>s.readyState===1).length,transportPeers:Object.keys(tr.getPeers()).length,joinErrors,lastError};};
 return room;
}
export function p2pRoom(){return createTransport(typeof __FANTES_TEST_WORLD__==='string'?__FANTES_TEST_WORLD__:roomId());}
export function worldIdFromUrl(){return roomId();}
