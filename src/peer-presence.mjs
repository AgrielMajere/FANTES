// Adapter for Trystero 0.26: transport is injectable for deterministic tests.
export function presenceRoom(tr,selfId,{now=()=>Date.now(),schedule=(fn)=>setInterval(fn,5000),cancel=id=>clearInterval(id)}={}){
 const chans=new Map(),connected=new Set(),connSubs=new Set();let closed=false;
 function notify(){for(const f of connSubs)f(connected.size>0);}
 function emit(ch){const peers=[{peer:selfId,isMe:true,sameTab:true,presence:ch.mine,updatedAt:now()},...[...ch.peers].map(([peer,v])=>({peer,isMe:false,presence:v.presence,updatedAt:v.at,guest:false}))];for(const f of ch.subs){try{f({peers,left:[]});}catch(e){console.warn(e);}}}
 function send(ch,obj,target){try{return Promise.resolve(ch.act.send(obj,target?{target}:undefined)).catch(()=>{});}catch{return Promise.resolve();}}
 function chan(name){
  if(chans.has(name))return chans.get(name);
  const act=tr.makeAction(name===''?'lobby':name.slice(0,12)),ch={act,mine:null,peers:new Map(),subs:new Set()};
  act.onMessage=(data,meta)=>{const peer=meta?.peerId;if(closed||!peer||peer===selfId||!data||typeof data!=='object'||Array.isArray(data))return;ch.peers.set(peer,{presence:data,at:now()});emit(ch);};
  ch.api={presence(obj){if(closed)return Promise.resolve();ch.mine=obj;return send(ch,obj);},onPeers(fn){ch.subs.add(fn);emit(ch);return()=>ch.subs.delete(fn);},onConnection(fn){connSubs.add(fn);fn(connected.size>0);return()=>connSubs.delete(fn);},join(n){return Promise.resolve(chan(n).api);},leave:close};
  chans.set(name,ch);return ch;
 }
 tr.onPeerJoin=peer=>{if(closed)return;connected.add(peer);notify();for(const ch of chans.values())if(ch.mine)void send(ch,ch.mine,peer);};
 tr.onPeerLeave=peer=>{connected.delete(peer);notify();for(const ch of chans.values())if(ch.peers.delete(peer))emit(ch);};
 const timer=schedule(()=>{for(const ch of chans.values()){let changed=false;for(const [peer,v] of ch.peers)if(now()-v.at>20000){ch.peers.delete(peer);changed=true;}if(changed)emit(ch);}});
 function close(){if(closed)return;closed=true;cancel(timer);connected.clear();for(const ch of chans.values()){ch.peers.clear();ch.subs.clear();}connSubs.clear();try{Promise.resolve(tr.leave()).catch(()=>{});}catch{}}
 return chan('').api;
}
