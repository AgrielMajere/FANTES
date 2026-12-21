import test from 'node:test';
import assert from 'node:assert/strict';
import {createGameCursor} from '../src/game-cursor.js';
import {cursorKind} from '../src/cursor-policy.mjs';

function fixture(run,{native=true}={}){
 const saved=new Map(),set=(key,value)=>{saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});};
 let frames=new Map(),timers=new Map(),seq=0,now=100,asset,hit;
 function node(){
  const classes=new Set(),props=new Map();
  return {dataset:{},style:{setProperty:(k,v)=>props.set(k,v),removeProperty:k=>props.delete(k),getPropertyValue:k=>props.get(k)||''},classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k)},setAttribute(){},remove(){this.removed=true;},getContext:()=>({clearRect(){},drawImage(){}}),toDataURL:()=> 'data:image/png;base64,AA=='};
 }
 const canvas=node(),hud=node(),root={append(el){this.child=el;}},document=new EventTarget(),window=new EventTarget();
 document.hidden=false;document.createElement=node;document.elementFromPoint=()=>hit;
 set('document',document);set('window',window);set('CSS',{supports:()=>native});set('Image',class{constructor(){asset=this;}});
 set('performance',{now:()=>now});set('requestAnimationFrame',fn=>{frames.set(++seq,fn);return seq;});set('cancelAnimationFrame',id=>frames.delete(id));
 set('setInterval',fn=>{timers.set(++seq,fn);return seq;});set('clearInterval',id=>timers.delete(id));
 let kind='default',resolves=0;const cursor=createGameCursor(root,canvas,()=>{resolves++;return kind;});
 const event=(name,props={})=>{const e=new Event(name);Object.assign(e,{clientX:70,clientY:60,pointerType:'mouse',...props});document.dispatchEvent(e);};
 const tick=()=>{now+=40;for(const fn of timers.values())fn();const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn());};
 const active=()=>{assert.equal(cursor.element.classList.contains('on'),canvas.classList.contains('fantes-cursor-active'));return cursor.element.classList.contains('on');};
 try{run({cursor,canvas,hud,document,window,event,tick,active,load:()=>asset.onload(),fail:()=>asset.onerror(),hit:n=>{hit=n;},kind:k=>{kind=k;},resolves:()=>resolves,frames,timers});}
 finally{cursor.dispose();for(const [key,descriptor] of saved)descriptor?Object.defineProperty(globalThis,key,descriptor):delete globalThis[key];}
}

test('cursor follows the real hit surface, including stationary pointer after overlay closes',()=>fixture(f=>{
 f.hit(f.canvas);f.event('pointermove');assert.equal(f.active(),false,'sprite not ready');f.load();assert.equal(f.active(),true);
 assert.equal(f.cursor.element.dataset.kind,'default');assert.ok(f.canvas.style.getPropertyValue('--fantes-native-cursor'));
 f.kind('melee');f.tick();assert.equal(f.cursor.element.dataset.kind,'melee');
 f.hit(f.hud);f.tick();assert.equal(f.active(),false);const calls=f.resolves();f.tick();assert.equal(f.resolves(),calls,'no world picking through HUD');
 f.hit(f.canvas);f.tick();assert.equal(f.active(),true,'stationary pointer on revealed canvas');assert.equal(f.cursor.element.dataset.kind,'melee');
 f.hit(f.hud);f.event('pointermove');assert.equal(f.active(),false,'native HUD cursor immediately restored');
 f.hit(f.canvas);f.tick();assert.equal(f.active(),true);
}));

test('touch, outside-window movement, blur, visibility and disposal clear cursor state',()=>fixture(f=>{
 f.hit(f.canvas);f.load();f.event('pointermove');assert.equal(f.active(),true);
 f.event('pointermove',{pointerType:'touch'});f.tick();assert.equal(f.active(),false);
 f.event('pointerover',{pointerType:'pen'});assert.equal(f.active(),true);f.event('pointerout',{relatedTarget:null});f.tick();assert.equal(f.active(),false);
 f.event('pointermove');f.window.dispatchEvent(new Event('blur'));f.tick();assert.equal(f.active(),false);
 f.event('pointermove');f.document.hidden=true;f.event('visibilitychange');f.tick();assert.equal(f.active(),false);
 f.document.hidden=false;f.event('pointermove');assert.equal(f.active(),true);
 f.event('pointermove');f.cursor.dispose();assert.equal(f.frames.size,0);assert.equal(f.timers.size,0);assert.equal(f.active(),false);
 f.event('pointermove');f.tick();assert.equal(f.active(),false);assert.equal(f.cursor.element.removed,true);
}));

test('CSS sprite fallback keeps semantic cursor when native image cursor is unsupported',()=>fixture(f=>{
 f.hit(f.canvas);f.load();f.kind('magic');f.event('pointermove');
 assert.equal(f.active(),true);assert.equal(f.cursor.element.dataset.kind,'magic');
 assert.equal(f.cursor.element.classList.contains('native'),false);assert.equal(f.canvas.style.getPropertyValue('--fantes-native-cursor'),'');
},{native:false}));

test('combat cursor policy chooses melee, ranged and magic; guest or dead hero blocked',()=>{
 const hit={mon:{}};assert.equal(cursorKind(hit,{attack:'melee'}),'melee');assert.equal(cursorKind(hit,{attack:'ranged'}),'aim');assert.equal(cursorKind(hit,{attack:'magic'}),'magic');assert.equal(cursorKind(hit,{registered:false}),'blocked');assert.equal(cursorKind(hit,{dead:true}),'blocked');
});
