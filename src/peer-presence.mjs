// Trystero 0.26 adapter. Like the original game, publishing presence never
// waits for a slow peer; send independently per connection and coalesce state.
export function presenceRoom(tr,selfId,{now=()=>Date.now(),schedule=(fn)=>setInterval(fn,5000),cancel=id=>clearInterval(id)}={}){
 const chans=new Map(),connected=new Set(),connSubs=new Set();let closed=false,sent=0,received=0,sendErrors=0;
 function notify(){for(const f of connSubs)f(connected.size>0);}
 function emit(ch){const peers=[{peer:selfId,isMe:true,sameTab:true,presence:ch.mine,updatedAt:now()},...[...ch.peers].map(([peer,v])=>({peer,isMe:false,presence:v.presence,updatedAt:v.at,guest:false}))];for(const f of ch.subs){try{f({peers,left:[]});}catch(e){console.warn(e);}}}
 function send(ch,peer){
  if(closed||!ch.mine||!connected.has(peer))return;
  // Never await one peer's send in the game loop. If an action stays busy,
  // the next state supersedes it; each connection has its own backpressure.
  if(ch.busy.has(peer))return;
  const token={};ch.busy.set(peer,token);
  let p;try{p=ch.act.send(ch.mine,{target:peer});sent++;}catch(e){sendErrors++;ch.busy.delete(peer);return;}
  Promise.resolve(p).catch(()=>{sendErrors++;}).finally(()=>{if(ch.busy.get(peer)===token)ch.busy.delete(peer);});
 }
 function chan(name){
  if(chans.has(name))return chans.get(name);
  const act=tr.makeAction(name===''?'lobby':name.slice(0,12)),ch={act,mine:null,peers:new Map(),subs:new Set(),busy:new Map()};
  act.onMessage=(data,meta)=>{const peer=meta?.peerId;if(closed||!peer||peer===selfId||!data||typeof data!=='object'||Array.isArray(data))return;received++;ch.peers.set(peer,{presence:data,at:now()});emit(ch);};
  ch.api={presence(obj){if(!closed){ch.mine=obj;for(const peer of connected)send(ch,peer);}return Promise.resolve();},onPeers(fn){ch.subs.add(fn);emit(ch);return()=>ch.subs.delete(fn);},onConnection(fn){connSubs.add(fn);fn(connected.size>0);return()=>connSubs.delete(fn);},join(n){return Promise.resolve(chan(n).api);},leave:close,sendDiagnostics:()=>({sent,received,sendErrors,connectedPeers:connected.size})};
  chans.set(name,ch);return ch;
 }
 const lobby=chan('');
 tr.onPeerJoin=peer=>{if(closed)return;connected.add(peer);notify();for(const ch of chans.values())send(ch,peer);};
 tr.onPeerLeave=peer=>{connected.delete(peer);notify();for(const ch of chans.values()){ch.busy.delete(peer);if(ch.peers.delete(peer))emit(ch);}};
 const timer=schedule(()=>{for(const ch of chans.values()){let changed=false;for(const [peer,v] of ch.peers)if(now()-v.at>20000){ch.peers.delete(peer);changed=true;}if(changed)emit(ch);}});
 function close(){if(closed)return;closed=true;cancel(timer);connected.clear();for(const ch of chans.values()){ch.peers.clear();ch.subs.clear();ch.busy.clear();}connSubs.clear();try{Promise.resolve(tr.leave()).catch(()=>{});}catch{}}
 return lobby.api;
}
