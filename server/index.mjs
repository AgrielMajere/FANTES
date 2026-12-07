import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {WebSocketServer,WebSocket} from 'ws';
const channels=new Set(['lobby','mobs','npcs']);
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function createWorldServer({allowedOrigins=['https://agrielmajere.github.io'],maxPlayers=100}={}){
 const clients=new Map();
 const server=createServer((req,res)=>{res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json');if(req.url==='/health')res.end(JSON.stringify({ok:true,players:[...clients.values()].filter(c=>c.states.has('lobby')).length}));else res.writeHead(404).end(JSON.stringify({error:'not found'}));});
 const wss=new WebSocketServer({noServer:true,maxPayload:65536,perMessageDeflate:false});
 const send=(ws,msg)=>{if(ws.readyState===WebSocket.OPEN&&ws.bufferedAmount<512*1024)ws.send(JSON.stringify(msg));};
 const broadcast=(msg,except)=>{for(const ws of clients.keys())if(ws!==except)send(ws,msg);};
 function remove(ws){const c=clients.get(ws);if(!c)return;clients.delete(ws);broadcast({t:'leave',id:c.id});}
 server.on('upgrade',(req,socket,head)=>{if(req.url!=='/world'||(allowedOrigins&&!allowedOrigins.includes(req.headers.origin))||clients.size>=maxPlayers){socket.write('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');socket.destroy();return;}wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws));});
 wss.on('connection',ws=>{
  const c={id:randomUUID(),states:new Map(),alive:true,tokens:50,last:Date.now()};clients.set(ws,c);send(ws,{t:'welcome',id:c.id});
  for(const other of clients.values())if(other!==c)for(const [ch,data] of other.states)send(ws,{t:'state',id:other.id,ch,data});
  ws.on('pong',()=>c.alive=true);
  ws.on('message',(raw,binary)=>{if(binary)return;const now=Date.now();c.tokens=Math.min(50,c.tokens+(now-c.last)*.035);c.last=now;if(c.tokens<1)return;c.tokens--;let msg;try{msg=JSON.parse(raw.toString());}catch{return;}if(msg?.t!=='state'||!channels.has(msg.ch)||!object(msg.data))return;
   const data=msg.data;
   if(msg.ch==='lobby'){if(data.g!==1||typeof data.n!=='string'||data.n.length>96||!Number.isFinite(data.x)||!Number.isFinite(data.z)||Math.abs(data.x)>1000000||Math.abs(data.z)>1000000)return;}
   else{const host=[...clients.values()].filter(v=>v.states.has('lobby')).map(v=>v.id).sort()[0];if(c.id!==host)return;if(msg.ch==='mobs'&&data.m!==null&&!Array.isArray(data.m))return;}
   c.states.set(msg.ch,data);broadcast({t:'state',id:c.id,ch:msg.ch,data},ws);
  });ws.on('close',()=>remove(ws));ws.on('error',()=>{remove(ws);ws.terminate();});
 });
 const timer=setInterval(()=>{for(const [ws,c] of clients){if(!c.alive){remove(ws);ws.terminate();continue;}c.alive=false;ws.ping();}},15000);timer.unref();
 function close(){clearInterval(timer);for(const ws of clients.keys())ws.terminate();wss.close();return new Promise(resolve=>server.close(resolve));}
 return {server,close};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const {server,close}=createWorldServer({allowedOrigins:(process.env.ALLOWED_ORIGINS||'https://agrielmajere.github.io').split(',').map(s=>s.trim())});server.listen(Number(process.env.PORT)||8080,'0.0.0.0',()=>console.log('FANTES world relay listening'));for(const sig of ['SIGTERM','SIGINT'])process.on(sig,()=>close().then(()=>process.exit(0)));}
