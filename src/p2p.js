import {joinRoom,selfId,getRelaySockets} from 'trystero';
import {presenceRoom} from './peer-presence.mjs';
import {roomId} from './rooms.mjs';
// Match the original working production game exactly: same appId, default
// Nostr relay selection, and ICE servers. The fixed world namespace is different,
// so FANTES and Misto Shlyakhu never share gameplay or player state.
export const APP_ID='misto-shlyakhu-online';
export function createTransport(namespace=roomId()){
 let lastError='',joinErrors=0;
 const tr=joinRoom({appId:APP_ID,rtcConfig:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}] }},namespace,{onJoinError(details){joinErrors++;lastError=String(details?.error||'WebRTC negotiation failed').slice(0,200);console.warn('FANTES WebRTC join',lastError);}});
 const room=presenceRoom(tr,selfId);
 room.diagnostics=()=>{const sockets=Object.values(getRelaySockets());return {mode:'webrtc',appId:APP_ID,world:namespace,relays:sockets.length,openRelays:sockets.filter(s=>s.readyState===1).length,relayStates:Object.fromEntries(Object.entries(getRelaySockets()).map(([url,s])=>[url,s.readyState])),transportPeers:Object.keys(tr.getPeers()).length,joinErrors,lastError,...room.sendDiagnostics()};};
 return room;
}
export function p2pRoom(){return createTransport(typeof __FANTES_TEST_WORLD__==='string'&&__FANTES_TEST_WORLD__?__FANTES_TEST_WORLD__:roomId());}
export function worldIdFromUrl(){return roomId();}
