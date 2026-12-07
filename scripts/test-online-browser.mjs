import {build} from 'esbuild';
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
const bundle=await build({stdin:{contents:`import {createNet} from './src/net.js';import {createTransport} from './src/p2p.js';window.RITM_P2P=true;window.start=async(name,ns)=>{const n=createNet(()=>createTransport(ns));await n.start();window.n=n;window.tick=setInterval(()=>{n.self({g:1,n:name,x:name==='A'?10:20,z:30,say:[1,'hello '+name]},performance.now());if(n.isHost())n.mobsOut({m:[[1,2,3]],T:[]},performance.now());},150);};`,resolveDir:process.cwd(),sourcefile:'probe.js'},bundle:true,write:false,format:'iife'});
const server=createServer((req,res)=>{if(req.url==='/probe.js'){res.setHeader('content-type','text/javascript');res.end(bundle.outputFiles[0].text);}else{res.setHeader('content-type','text/html');res.end('<script src="/probe.js"></script>');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser,ctxA,ctxB;try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-background-timer-throttling']});ctxA=await browser.newContext();ctxB=await browser.newContext();
 const A=await ctxA.newPage(),B=await ctxB.newPage(),url='http://127.0.0.1:'+server.address().port,ns='test-'+randomUUID();
 for(const p of [A,B]){p.on('pageerror',e=>console.error('pageerror',e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(m.type(),m.text().slice(0,300));});await p.goto(url);}
 await Promise.all([A.evaluate(ns=>window.start('A',ns),ns),B.evaluate(ns=>window.start('B',ns),ns)]);
 try{await Promise.all([A.waitForFunction(()=>window.n.count()===2&&window.n.others()[0].presence.n==='B'&&window.n.others()[0].presence.say[1]==='hello B',{},{timeout:60000}),B.waitForFunction(()=>window.n.count()===2&&window.n.others()[0].presence.n==='A',{},{timeout:60000})]);
 await Promise.all([A.waitForFunction(()=>window.n.isHost()||!!window.n.mobSnap,{},{timeout:10000}),B.waitForFunction(()=>window.n.isHost()||!!window.n.mobSnap,{},{timeout:10000})]);console.log('PASS: two real browser contexts exchanged presence, chat and host monster snapshots over WebRTC');
 await B.evaluate(()=>{clearInterval(window.tick);window.n.close()});await ctxB.close();ctxB=null;await A.waitForFunction(()=>window.n.count()===1,{},{timeout:25000});console.log('PASS: peer departure updated live count');}
 finally{for(const [label,p] of [['A',A],['B',B]])if(!p.isClosed())console.log(label,await p.evaluate(()=>window.n.diagnostics()));}
}finally{if(ctxA)await ctxA.close();if(ctxB)await ctxB.close();if(browser)await browser.close();server.close();}
