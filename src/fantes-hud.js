// Original uploaded HUD artwork and proportions, with live resource values.
export const FANTES_HUD_CSS = `
.gm-root .gm-bottom{width:min(calc(420px * var(--uiz,1)),calc(100vw - 24px),calc(100vw - 380px));max-width:none;gap:0}
.gm-root .gm-bottom .gm-hint{margin-bottom:8px}
.fantes-hud{position:relative;width:100%;aspect-ratio:1044/294;container-type:inline-size;isolation:isolate;user-select:none;-webkit-user-select:none;font-family:Georgia,'Times New Roman',serif;color:#fff0cc;filter:drop-shadow(0 2px 3px #0008);pointer-events:none}
.fantes-hud *{box-sizing:border-box}
.fantes-hud .fh-bar{position:absolute;left:.77%;width:98.28%;height:23.13%;background-size:100% 100%;background-repeat:no-repeat;pointer-events:none;--fill:0%}
.fantes-hud .fh-hp{top:0;background-image:url('./hud/hp-frame.png');--texture:url('./hud/hp-fill.webp')}
.fantes-hud .fh-mp{top:20.07%;background-image:url('./hud/mp-frame.png');--texture:url('./hud/mp-fill.webp')}
.fantes-hud .fh-xp{top:39.46%;height:21.43%;background-image:url('./hud/xp-frame.png');--texture:url('./hud/xp-fill.webp')}
.fantes-hud .fh-track{position:absolute;left:7.31%;width:90.64%;top:30.88%;height:41.18%;clip-path:polygon(0 0,98.5% 0,100% 50%,98.5% 100%,0 100%);overflow:hidden}
.fantes-hud .fh-mp .fh-track{top:29.41%;height:42.65%}
.fantes-hud .fh-xp .fh-track{top:34.92%;height:33.33%}
.fantes-hud .fh-fill{position:absolute;inset:0;background-image:var(--texture);background-size:100% 100%;clip-path:inset(0 calc(100% - var(--fill)) 0 0);transition:clip-path .24s ease-out}
.fantes-hud .fh-value{position:absolute;left:7%;width:88%;top:50%;transform:translateY(-50%);text-align:center;font-size:2.55cqw;font-weight:700;line-height:1;color:#fff5de;text-shadow:0 1px 2px #000,1px 0 2px #000,-1px 0 2px #000;font-variant-numeric:tabular-nums;white-space:nowrap}
.fantes-hud .fh-xp .fh-value{font-size:2.1cqw;display:block}
.fantes-hud[data-show-xp] .fh-xp .fh-value{display:block}
.fantes-hud .fh-divider{position:absolute;top:58.16%;left:7.18%;width:87.16%;height:9.86%;background:url('./hud/divider.png') center/100% 100% no-repeat;pointer-events:none}
.fantes-hud .fh-menu{position:absolute;left:0;right:0;top:69.73%;height:29.93%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.72%;pointer-events:auto}
.fantes-hud .fh-button{position:relative;border:0;background:var(--button) center/100% 100% no-repeat;padding:0;appearance:none;cursor:pointer;min-width:0;color:inherit;font:700 2.65cqw/1 Georgia,'Times New Roman',serif;transition:filter .12s,transform .12s;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.fantes-hud .fh-button span{position:absolute;left:43%;right:5%;top:47%;transform:translateY(-50%);white-space:nowrap;text-align:center;text-shadow:0 1px 2px #000,0 0 3px #000}
.fantes-hud .fh-button[data-gm=hero]{--button:url('./hud/hero.png')}
.fantes-hud .fh-button[data-gm=bag]{--button:url('./hud/bag.png')}
.fantes-hud .fh-button[data-gm=quests]{--button:url('./hud/quests.png')}
.fantes-hud .fh-button[data-gm=card]{--button:url('./hud/card.png')}
@media(hover:hover){.fantes-hud .fh-button:hover{filter:brightness(1.24)}}
.fantes-hud .fh-button:active{transform:translateY(1px) scale(.98);filter:brightness(.88)}
.fantes-hud .fh-button:focus-visible{outline:2px solid #ffd47d;outline-offset:-2px;border-radius:9px}
@media(max-width:650px){.gm-root .gm-bottom{width:min(calc(340px * var(--uiz,1)),calc(100vw - 156px));left:calc((100vw - 145px)/2)}}
@media(prefers-reduced-motion:reduce){.fantes-hud .fh-fill,.fantes-hud .fh-button{transition:none}}
`;
const names={hp:'Здоров’я',mp:'Мана',xp:'Витривалість'};
const buttons=[['hero','Герой'],['bag','Рюкзак'],['quests','Квести'],['card','Картка']];
export function mountFantesHUD(host){
 const root=document.createElement('div');root.className='fantes-hud';const nodes={};
 for(const [key,label] of Object.entries(names)){
  const el=document.createElement('div');el.className='fh-bar fh-'+key;el.setAttribute('role','progressbar');el.setAttribute('aria-label',label);el.setAttribute('aria-valuemin','0');el.innerHTML='<div class="fh-track"><div class="fh-fill"></div></div><span class="fh-value"></span>';root.append(el);nodes[key]=el;
 }
 const divider=document.createElement('div');divider.className='fh-divider';divider.setAttribute('aria-hidden','true');root.append(divider);
 const menu=document.createElement('nav');menu.className='fh-menu';menu.setAttribute('aria-label','Ігрове меню');
 for(const [key,label] of buttons){const b=document.createElement('button');b.type='button';b.className='fh-button';b.dataset.gm=key;b.setAttribute('aria-label',label);const s=document.createElement('span');s.textContent=label;b.append(s);menu.append(b);}
 root.append(menu);host.append(root);
 function set(key,current,max){
  current=Number(current);max=Number(max);if(!Number.isFinite(max)||max<0)max=0;if(!Number.isFinite(current))current=0;
  current=Math.max(0,Math.min(max,current));const el=nodes[key],fill=(max?current/max*100:0)+'%',value=Math.round(current)+' / '+Math.round(max);
  if(el.style.getPropertyValue('--fill')!==fill)el.style.setProperty('--fill',fill);
  const label=el.querySelector('.fh-value'),display=key==='xp'?'Витривалість '+value:value;if(label.textContent!==display)label.textContent=display;
  const vals=[['aria-valuemax',String(max)],['aria-valuenow',String(Math.round(current))],['aria-valuetext',value]];for(const [k,v] of vals)if(el.getAttribute(k)!==v)el.setAttribute(k,v);
 }
 return {element:root,set};
}
