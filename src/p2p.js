import { joinRoom,selfId } from 'trystero';
import {presenceRoom} from './peer-presence.mjs';
import {roomId} from './rooms.mjs';
export function p2pRoom(worldId){
 const tr=joinRoom({appId:'fantes-isometric-world',rtcConfig:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.cloudflare.com:3478']}]}},worldId||'world');
 return presenceRoom(tr,selfId);
}
export function worldIdFromUrl(){return roomId(location.href);}
