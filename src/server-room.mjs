export function serverRoom(url,{Socket=globalThis.WebSocket,retryMs=1500}={}){
 const chans=new Map(),connSubs=new Set();let ws=null,self=null,closed=false,connected=false,timer=null,lastError='',attempts=0;
 const emit=ch=>{const peers=[...(self?[{peer:self,isMe:true,sameTab:true,presence:ch.mine,updatedAt:Date.now()}]:[]),...[...ch.peers].map(([peer,v])=>({peer,presence:v.data,updatedAt:v.at,guest:false}))];for(const f of ch.subs)try{f({peers,left:[]});}catch(e){console.warn(e);}};
 function setConnected(v){connected=v;for(const f of connSubs)f(v);}
 function send(ch){if(connected&&ws?.readyState===1&&ch.mine&&ws.bufferedAmount<256*1024)try{ws.send(JSON.stringify({t:'state',ch:ch.name,data:ch.mine}));}catch(e){lastError=String(e);}}
 function channel(name){name=name||'lobby';if(chans.has(name))return chans.get(name);const ch={name,mine:null,peers:new Map(),subs:new Set()};ch.api={presence(data){ch.mine=data;send(ch);return Promise.resolve();},onPeers(f){ch.subs.add(f);emit(ch);return()=>ch.subs.delete(f);},onConnection(f){connSubs.add(f);f(connected);return()=>connSubs.delete(f);},join(n){return Promise.resolve(channel(n).api);},leave:close,diagnostics:()=>({mode:'server',connected,transportPeers:channel('lobby').peers.size,lastError,attempts})};chans.set(name,ch);return ch;}
 function connect(){if(closed)return;attempts++;try{ws=new Socket(url);}catch(e){lastError=String(e);timer=setTimeout(connect,retryMs);return;}
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch{return;}if(m.t==='welcome'){self=m.id;lastError='';setConnected(true);for(const ch of chans.values()){emit(ch);send(ch);}return;}
   if(m.t==='leave'){for(const ch of chans.values())if(ch.peers.delete(m.id))emit(ch);return;}
   if(m.t==='state'&&m.id!==self&&typeof m.ch==='string'){const ch=channel(m.ch);ch.peers.set(m.id,{data:m.data,at:Date.now()});emit(ch);}
  };
  ws.onerror=()=>{lastError='WebSocket connection error';};
  ws.onclose=()=>{self=null;setConnected(false);for(const ch of chans.values()){ch.peers.clear();emit(ch);}if(!closed)timer=setTimeout(connect,retryMs);};
 }
 function close(){closed=true;clearTimeout(timer);setConnected(false);try{ws?.close();}catch{}}
 const lobby=channel('lobby');connect();return lobby.api;
}
