import {joinRoom,selfId,getRelaySockets} from 'trystero';
import {presenceRoom} from './peer-presence.mjs';
import {roomId} from './rooms.mjs';
// Match the working Misto Shlyakhu production build (Trystero 0.26.0).
// Its appId deterministically selects these five relays. Keep FANTES appId
// separate to prevent players from different games joining each other.
export const RELAYS=['wss://testr.nymble.world','wss://cdn.satellite.earth','wss://nostr.rblb.it','wss://relay-dev.gulugulu.moe','wss://relay.grigic.org'];
export function createTransport(namespace=roomId()){
 let lastError='',joinErrors=0;
 const tr=joinRoom({appId:'fantes-isometric-world',relayConfig:{urls:RELAYS},maxReceiveBytes:1024*1024,rtcConfig:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}] }},namespace,{onJoinError(details){joinErrors++;lastError=String(details?.error||'WebRTC negotiation failed').slice(0,200);console.warn('FANTES WebRTC join',lastError);}});
 const room=presenceRoom(tr,selfId);
 room.diagnostics=()=>{const sockets=Object.values(getRelaySockets());return {mode:'webrtc',relayProfile:'misto-shlyakhu',world:namespace,relays:sockets.length,openRelays:sockets.filter(s=>s.readyState===1).length,relayStates:Object.fromEntries(Object.entries(getRelaySockets()).map(([url,s])=>[url,s.readyState])),transportPeers:Object.keys(tr.getPeers()).length,joinErrors,lastError};};
 return room;
}
export function p2pRoom(){return createTransport(typeof __FANTES_TEST_WORLD__==='string'?__FANTES_TEST_WORLD__:roomId());}
export function worldIdFromUrl(){return roomId();}
