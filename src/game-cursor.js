import {CURSOR_KINDS} from './cursor-policy.mjs';
// A single transparent sprite: 11 tiles of 48x48, 6 columns.
// Native cursor retained over HUD, forms, loading, and touch input.
const SIZE=24, SCALE=SIZE/48;
const HOT={default:[10,3],melee:[4,3],aim:[24,24],magic:[24,24],interact:[4,7],loot:[24,24],talk:[8,39],trade:[24,24],gather:[5,25],open:[8,8],blocked:[5,4]};
export const CURSOR_CSS=`
.gm-root .fantes-cursor{position:fixed;left:0;top:0;width:${SIZE}px;height:${SIZE}px;background-image:url('./cursors/fantes-sprite.webp');background-size:${SIZE*6}px ${SIZE*2}px;background-repeat:no-repeat;pointer-events:none!important;z-index:2147483640;display:none;will-change:transform;user-select:none;-webkit-user-select:none}
.gm-root .fantes-cursor.on{display:block}
.gm-root canvas.fantes-cursor-active{cursor:none!important}
`;
export function createGameCursor(root,canvas,resolve){
 const el=document.createElement('div');el.className='fantes-cursor';el.setAttribute('aria-hidden','true');root.append(el);
 let x=0,y=0,inside=false,loaded=false,disposed=false,kind='default',timer=null,queued=0,lastResolve=0;
 function hide(){el.classList.remove('on');canvas.classList.remove('fantes-cursor-active');}
 function set(next){kind=CURSOR_KINDS.includes(next)?next:'default';const i=CURSOR_KINDS.indexOf(kind);el.dataset.kind=kind;el.style.backgroundPosition=(-SIZE*(i%6))+'px '+(-SIZE*Math.floor(i/6))+'px';move();}
 function move(){const [hx,hy]=HOT[kind];el.style.transform='translate3d('+(x-hx*SCALE)+'px,'+(y-hy*SCALE)+'px,0)';}
 function refresh(){if(disposed||!loaded||!inside||document.hidden||document.elementFromPoint(x,y)!==canvas){hide();return;}lastResolve=performance.now();let next='default';try{next=resolve(x,y)||'default';}catch{}if(next!==kind)set(next);else move();el.classList.add('on');canvas.classList.add('fantes-cursor-active');}
 function enter(e){if(e.pointerType==='touch'){inside=false;hide();return;}x=e.clientX;y=e.clientY;inside=true;move();if(loaded&&!el.classList.contains('on'))refresh();else if(loaded&&!queued&&performance.now()-lastResolve>=16){queued=requestAnimationFrame(()=>{queued=0;refresh();});}}
 function leave(){inside=false;hide();}
 const asset=new Image();asset.onload=()=>{if(disposed)return;loaded=true;refresh();};asset.onerror=hide;asset.src='./cursors/fantes-sprite.webp';
 canvas.addEventListener('pointerenter',enter);canvas.addEventListener('pointermove',enter);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('pointercancel',leave);window.addEventListener('blur',leave);
 // Pointer motion remains immediate; semantic hit tests are coalesced to frame cadence.
 timer=setInterval(()=>{if(inside&&!queued)refresh();},32);set('default');
 return {element:el,refresh,dispose(){disposed=true;clearInterval(timer);if(queued)cancelAnimationFrame(queued);canvas.removeEventListener('pointerenter',enter);canvas.removeEventListener('pointermove',enter);canvas.removeEventListener('pointerleave',leave);canvas.removeEventListener('pointercancel',leave);window.removeEventListener('blur',leave);hide();el.remove();}};
}
