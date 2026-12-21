import {CURSOR_KINDS} from './cursor-policy.mjs';
// A single transparent sprite: 11 tiles of 48x48, 6 columns.
// Native cursor retained over HUD, forms, loading, and touch input.
const SIZE=24, SCALE=SIZE/48;
const HOT={default:[10,3],melee:[4,3],aim:[24,24],magic:[24,24],interact:[4,7],loot:[24,24],talk:[8,39],trade:[24,24],gather:[5,25],open:[8,8],blocked:[5,4]};
export const CURSOR_CSS=`
.gm-root .fantes-cursor{position:fixed;left:0;top:0;width:${SIZE}px;height:${SIZE}px;background-image:url('./cursors/fantes-sprite.webp');background-size:${SIZE*6}px ${SIZE*2}px;background-repeat:no-repeat;pointer-events:none!important;z-index:2147483640;display:none;will-change:transform;user-select:none;-webkit-user-select:none}
.gm-root .fantes-cursor.on{display:block}
.gm-root canvas.fantes-cursor-active{cursor:var(--fantes-native-cursor,none)!important}.gm-root .fantes-cursor.native{opacity:0}
`;
export function createGameCursor(root,canvas,resolve){
 const el=document.createElement('div');el.className='fantes-cursor';el.setAttribute('aria-hidden','true');root.append(el);
 let x=0,y=0,hasPointer=false,loaded=false,disposed=false,kind='default',timer=null,queued=0,lastResolve=0;const nativeCursors={};
 function hide(){el.classList.remove('on');canvas.classList.remove('fantes-cursor-active');}
 function set(next){kind=CURSOR_KINDS.includes(next)?next:'default';const i=CURSOR_KINDS.indexOf(kind);el.dataset.kind=kind;el.style.backgroundPosition=(-SIZE*(i%6))+'px '+(-SIZE*Math.floor(i/6))+'px';if(nativeCursors[kind]){canvas.style.setProperty('--fantes-native-cursor',nativeCursors[kind]);el.classList.add('native');}else{canvas.style.removeProperty('--fantes-native-cursor');el.classList.remove('native');}move();}
 function move(){const [hx,hy]=HOT[kind];el.style.transform='translate3d('+(x-hx*SCALE)+'px,'+(y-hy*SCALE)+'px,0)';}
 function refresh(){lastResolve=performance.now();if(disposed||!loaded||!hasPointer||document.hidden||document.elementFromPoint(x,y)!==canvas){hide();return;}let next='default';try{next=resolve(x,y)||'default';}catch{}if(next!==kind)set(next);else move();el.classList.add('on');canvas.classList.add('fantes-cursor-active');}
 function schedule(){if(!disposed&&loaded&&!queued){queued=requestAnimationFrame(()=>{queued=0;refresh();});}}
 // Keep the last real pointer position even over HUD/dialogs. A stationary
 // pointer may become exposed to the canvas when a modal closes.
 function track(e){if(e.pointerType==='touch'){leave();return;}if(!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;x=e.clientX;y=e.clientY;hasPointer=true;move();if(!loaded)return;if(document.elementFromPoint(x,y)!==canvas){hide();return;}if(!el.classList.contains('on'))refresh();else schedule();}
 function out(e){if(e.relatedTarget===null)leave();}
 function visibility(){if(document.hidden)leave();}
 function leave(){hasPointer=false;hide();}
 const asset=new Image();asset.onload=()=>{if(disposed)return;try{const tile=document.createElement('canvas');tile.width=tile.height=SIZE;const ctx=tile.getContext('2d');for(const [i,k] of CURSOR_KINDS.entries()){ctx.clearRect(0,0,SIZE,SIZE);ctx.drawImage(asset,(i%6)*48,Math.floor(i/6)*48,48,48,0,0,SIZE,SIZE);const [hx,hy]=HOT[k],v='url('+tile.toDataURL('image/png')+') '+Math.round(hx*SCALE)+' '+Math.round(hy*SCALE)+', auto';if(CSS.supports('cursor',v))nativeCursors[k]=v;}set(kind);}catch{}loaded=true;refresh();};asset.onerror=hide;asset.src='./cursors/fantes-sprite.webp';
 document.addEventListener('pointerover',track,true);document.addEventListener('pointermove',track,true);document.addEventListener('pointerout',out,true);document.addEventListener('pointercancel',leave,true);document.addEventListener('visibilitychange',visibility);window.addEventListener('blur',leave);
 // Poll only while a mouse/pen position is known: this also detects a HUD
 // appearing or disappearing without a new pointer event.
 timer=setInterval(()=>{if(hasPointer&&!document.hidden&&performance.now()-lastResolve>=32)schedule();},32);set('default');
 return {element:el,refresh,dispose(){disposed=true;clearInterval(timer);if(queued)cancelAnimationFrame(queued);document.removeEventListener('pointerover',track,true);document.removeEventListener('pointermove',track,true);document.removeEventListener('pointerout',out,true);document.removeEventListener('pointercancel',leave,true);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('blur',leave);hide();canvas.style.removeProperty('--fantes-native-cursor');el.remove();}};
}
