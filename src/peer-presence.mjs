// Original working Misto Shlyakhu presence implementation, with diagnostics and cleanup.
export function presenceRoom(tr,selfId,{now=()=>Date.now(),schedule=(fn,ms)=>setInterval(fn,ms),cancel=id=>clearInterval(id)}={}){
  const chans = new Map();
  let connected = false, closed=false, sent=0, received=0, sendErrors=0; const connSubs = [], livePeers=new Set();
  function send(act,obj,opts){if(closed)return;try{sent++;Promise.resolve(opts?act.send(obj,opts):act.send(obj)).catch(()=>{sendErrors++;});}catch(e){sendErrors++;}}
  function emit(ch){
    const peers = [{ peer: selfId, isMe: true, sameTab: true, presence: ch.mine, updatedAt: now() }];
    ch.peers.forEach((v, peer) => peers.push({ peer, isMe: false, presence: v.presence, updatedAt: v.at, guest: false }));
    const change = { peers, left: [] };
    ch.subs.forEach(f => { try{ f(change); }catch(e){ console.warn(e); } });
  }
  function chan(name){
    if(chans.has(name)) return chans.get(name);
    const act = tr.makeAction(name === '' ? 'lobby' : name.slice(0, 12));
    const ch = { act, mine: null, peers: new Map(), subs: [] };
    act.onMessage = (data, meta) => { const peerId = meta && meta.peerId; if(closed||!peerId||peerId===selfId||!data||typeof data!=='object'||Array.isArray(data)) return; received++; ch.peers.set(peerId, { presence: data, at: now() }); emit(ch); };
    ch.api = {
      presence(obj){ if(!closed){ch.mine = obj; send(act,obj);} return Promise.resolve(); },
      onPeers(fn){ ch.subs.push(fn); emit(ch); return () => { const i = ch.subs.indexOf(fn); if(i >= 0) ch.subs.splice(i, 1); }; },
      onConnection(fn){ connSubs.push(fn); fn(connected); },
      join(n){ return Promise.resolve(chan(n).api); },
      leave:close,
      sendDiagnostics:()=>({sent,received,sendErrors,connectedPeers:livePeers.size}),
      emit(){}, on(){}
    };
    chans.set(name, ch);
    return ch;
  }
  const lobby=chan('');
  tr.onPeerJoin = pid => { if(closed)return; livePeers.add(pid);connected = true; connSubs.forEach(f => f(true)); chans.forEach(ch => { if(ch.mine) send(ch.act,ch.mine,{target:pid}); }); };
  tr.onPeerLeave = pid => { livePeers.delete(pid);connected=livePeers.size>0;connSubs.forEach(f=>f(connected));chans.forEach(ch => { if(ch.peers.delete(pid)) emit(ch); }); };
  // drop peers that went silent (closed laptop, lost network) after 20 s
  const timer=schedule(() => { const time = now(); chans.forEach(ch => { let ch2 = false; ch.peers.forEach((v, k) => { if(time - v.at > 20000){ ch.peers.delete(k); ch2 = true; } }); if(ch2) emit(ch); }); }, 5000);
  function close(){if(closed)return;closed=true;cancel(timer);livePeers.clear();chans.clear();connSubs.length=0;try{Promise.resolve(tr.leave()).catch(()=>{});}catch{}}
  return lobby.api;
}
