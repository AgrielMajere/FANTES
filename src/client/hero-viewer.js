import {HUNTER_PREVIEW,hunterPreviewModel} from '../hunter-preview.mjs';
import {APPRENTICE_PREVIEW,apprenticePreviewModel} from '../apprentice-preview.mjs';
import {VIKING_PREVIEW,vikingPreviewModel} from '../viking-preview.mjs';
import {SORCERESS_PREVIEW,sorceressPreviewModel} from '../sorceress-preview.mjs';
import {SAMURAI_PREVIEW,samuraiPreviewModel} from '../samurai-preview.mjs';
import {ELF_WARRIOR_PREVIEW,elfWarriorPreviewModel} from '../elf-warrior-preview.mjs';
import {GIANT_PREVIEW,giantPreviewModel} from '../giant-preview.mjs';
import {ELF_MAGE_PREVIEW,elfMagePreviewModel} from '../elf-mage-preview.mjs';
import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {make,BODIES} from '../figures.js';
import {NEW_MODELS} from '../newmodels.js';
import {DEFAULT_MODELS} from '../profiles.mjs';
import {MODELS} from '../model-catalog.mjs';
import {baseCatalog} from '../model-variants.mjs';
import {PILOT_HERO,pilotPreviewModel} from '../review-heroes.mjs';
import {mountReviewViewer} from './review-viewer.js';
export { MODELS };
export const defaultModel=id=>{const list=baseCatalog(MODELS),preferred=DEFAULT_MODELS[id];return list.some(m=>m.id===preferred)?preferred:(id==='thinker'&&list.some(m=>m.id==='nm_kyra')?'nm_kyra':id==='ascetic'&&list.some(m=>m.id==='nm_mx_dreyar')?'nm_mx_dreyar':list[0]?.id||'soldier');};
export const resolveModel=(id,cls)=>BODIES[id]?id:defaultModel(cls);
export function mountViewer(host,id){
 if(id===ELF_MAGE_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація ельфа-мага');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const face=document.createElement('button');face.type='button';face.textContent='Обличчя';face.setAttribute('aria-pressed','false');face.disabled=true;
  bar.append(select,replay,face);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0;
  const mount=()=>{
   preview?.dispose();const token=++generation;select.disabled=true;replay.disabled=true;face.disabled=true;replay.onclick=null;face.onclick=null;select.replaceChildren();status.textContent='Завантаження скелета ельфа-мага…';
   const model={...elfMagePreviewModel(),elfMageRig:false,pilotEngine:true,elfMageEngine:true,kind:'game'};
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));select.disabled=false;
    select.onchange=()=>api.select(select.value);replay.disabled=false;replay.onclick=()=>api.select(select.value);face.disabled=false;face.onclick=()=>{const enabled=face.getAttribute('aria-pressed')!=='true';if(api.focusMageFace(enabled)){face.setAttribute('aria-pressed',String(enabled));face.textContent=enabled?'Повний зріст':'Обличчя';}};if(face.getAttribute('aria-pressed')==='true')api.focusMageFace(true);const idle=clips.find(c=>/Idle$/.test(c.name));if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='Тест заклинань у бойовому контролері · без ігрового пошкодження';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  };
  mount();return ()=>{generation++;preview?.dispose();bar.remove();status.remove();};
 }
 if(id===ELF_WARRIOR_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація ельфійки');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух ельфійки');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження ельфійки…';
   const model=elfWarriorPreviewModel({id:'game:'+ELF_WARRIOR_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.elfWarriorSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.elfWarriorSpeed;
    const idle=clips.find(c=>c.name==='ElfWarriorIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · перевірка руху зброї · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.elfWarriorSpeed;bar.remove();status.remove();};
 }
 if(id===SAMURAI_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація самурайки');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух самурайки');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження самурайки…';
   const model=samuraiPreviewModel({id:'game:'+SAMURAI_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.samuraiSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.samuraiSpeed;
    const idle=clips.find(c=>c.name==='SamuraiIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · візуальна перевірка · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.samuraiSpeed;bar.remove();status.remove();};
 }
 if(id===SORCERESS_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація чаклунки');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух чаклунки');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження чаклунки…';
   const model=sorceressPreviewModel({id:'game:'+SORCERESS_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.sorceressSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.sorceressSpeed;
    const idle=clips.find(c=>c.name==='SorceressIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · візуальна перевірка · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.sorceressSpeed;bar.remove();status.remove();};
 }
 if(id===VIKING_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація вікінгки');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух вікінгки');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження вікінгки…';
   const model=vikingPreviewModel({id:'game:'+VIKING_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.vikingSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.vikingSpeed;
    const idle=clips.find(c=>c.name==='VikingIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · візуальна перевірка · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.vikingSpeed;bar.remove();status.remove();};
 }
 if(id===HUNTER_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація мисливця на вампірів');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух мисливця на вампірів');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження мисливця на вампірів…';
   const model=hunterPreviewModel({id:'game:'+HUNTER_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.hunterSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.hunterSpeed;
    const idle=clips.find(c=>c.name==='HunterIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · візуальна перевірка · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.hunterSpeed;bar.remove();status.remove();};
 }
 if(id===APPRENTICE_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація учня чарівника');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  const slow=document.createElement('button');slow.type='button';slow.textContent='0,5×';slow.setAttribute('aria-label','Уповільнити рух учня чарівника');slow.setAttribute('aria-pressed','false');slow.disabled=true;
  bar.append(select,replay,slow);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0,slowMotion=false;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;slow.disabled=true;select.onchange=null;replay.onclick=null;slow.onclick=null;
   status.textContent='Завантаження учня чарівника…';
   const model=apprenticePreviewModel({id:'game:'+APPRENTICE_PREVIEW.body});
   preview=mountReviewViewer(host,model,(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;slow.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const speed=()=>{api.speed(slowMotion?.5:1);slow.setAttribute('aria-pressed',String(slowMotion));host.dataset.apprenticeSpeed=slowMotion?'0.5':'1';};
    slow.onclick=()=>{slowMotion=!slowMotion;speed();};
    if(clips.length)speed();else delete host.dataset.apprenticeSpeed;
    const idle=clips.find(c=>c.name==='ApprenticeIdle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='22 суглоби · 7 анімацій · візуальна перевірка · не у грі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();delete host.dataset.apprenticeSpeed;bar.remove();status.remove();};
 }
 if(id===GIANT_PREVIEW.body){
  const bar=document.createElement('div');bar.className='viewer-controls';
  const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація велетня');select.disabled=true;
  const replay=document.createElement('button');replay.type='button';replay.textContent='Повторити рух';replay.disabled=true;
  bar.append(select,replay);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';host.append(status);
  let preview=null,generation=0;
  function mount(){
   preview?.dispose();const token=++generation;select.replaceChildren();select.disabled=true;replay.disabled=true;select.onchange=null;replay.onclick=null;
   status.textContent='Завантаження велетня…';
   const model=giantPreviewModel({id:'game:'+GIANT_PREVIEW.body});
   preview=mountReviewViewer(host,{...model,giantRig:false,giantEngine:true,pilotEngine:true,kind:'game'},(clips,api)=>{
    if(token!==generation)return;
    select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;return o;}));
    select.disabled=!clips.length;replay.disabled=!clips.length;
    select.onchange=()=>api.select(select.value);replay.onclick=()=>api.select(select.value);
    const idle=clips.find(c=>c.name==='GiantIdle'||c.name==='Idle');if(idle){select.value=idle.id;api.select(idle.id);}
    status.textContent='Тест бойового контролера · контрольні цілі, без шкоди у світі';
   },e=>{if(token===generation)status.textContent='Помилка 3D: '+e;});
  }
  mount();return ()=>{generation++;preview?.dispose();bar.remove();status.remove();};
 }
 if(id===PILOT_HERO.id){
  const bar=document.createElement('div');bar.className='viewer-controls';const select=document.createElement('select');select.setAttribute('aria-label','Пробна анімація');select.disabled=true;bar.append(select);host.append(bar);
  const status=document.createElement('div');status.className='viewer-status';status.textContent='Завантаження пробного скелета…';host.append(status);
  const preview=mountReviewViewer(host,pilotPreviewModel(),(clips,api)=>{select.replaceChildren(...clips.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name.replace(/^Pilot/,'');return o;}));select.disabled=false;select.onchange=()=>api.select(select.value);const idle=clips.find(c=>c.name==='PilotIdle');if(idle){select.value=idle.id;api.select(idle.id);}status.textContent='Пробні анімації · герой ще заблокований';},e=>{status.textContent='Помилка 3D: '+e;});
  return ()=>{preview.dispose();bar.remove();status.remove();};
 }
 let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});}catch(e){host.parentElement?.classList.add('viewer-failed');host.textContent='3D недоступне в цьому браузері';return ()=>{};}
 renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1));renderer.setClearColor(0,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.append(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.01,60),controls=new OrbitControls(camera,renderer.domElement);
 camera.position.set(2.6,1.65,4.8);controls.target.set(0,.95,0);controls.enablePan=false;controls.enableDamping=true;controls.minDistance=2;controls.maxDistance=8;controls.maxPolarAngle=Math.PI*.86;controls.minPolarAngle=.22;controls.update();controls.saveState();
 scene.add(new THREE.HemisphereLight(0xffeee0,0x777c8f,2.2));for(const [x,y,z,k,c] of [[3,5,4,3,0xffdfb7],[-3,2,1,1.7,0xbad3ff],[0,3,-4,2,0xffe3bb]]){const a=new THREE.DirectionalLight(c,k);a.position.set(x,y,z);scene.add(a);}
 const floor=new THREE.Mesh(new THREE.CircleGeometry(1.12,64),new THREE.MeshStandardMaterial({color:0x494135,roughness:.95,transparent:true,opacity:.8}));floor.rotation.x=-Math.PI/2;floor.position.y=-.025;scene.add(floor);
 const status=document.createElement('div');status.className='viewer-status';status.textContent='Завантаження 3D-моделі…';host.append(status);
 const bar=document.createElement('div');bar.className='viewer-controls';bar.innerHTML='<button data-angle="0">Спереду</button><button data-angle="1.57">Збоку</button><button data-angle="3.14">Ззаду</button><button data-spin>360°</button><button data-reset>Скинути</button>';host.append(bar);
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-spin')){controls.autoRotate=!controls.autoRotate;b.setAttribute('aria-pressed',String(controls.autoRotate));}else if(b.hasAttribute('data-reset')){controls.autoRotate=false;controls.reset();}else if(b.dataset.angle!==undefined){controls.autoRotate=false;const a=+b.dataset.angle,r=camera.position.distanceTo(controls.target);camera.position.set(Math.sin(a)*r,1.45,Math.cos(a)*r);controls.update();}});
 let active=true,inst=null,raf=0,last=performance.now();const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};const ro=new ResizeObserver(resize);ro.observe(host);resize();
 make({body:resolveModel(id),height:BODIES[resolveModel(id)].height,look:{hat:false},gear:{}}).then(v=>{if(!active)return;inst=v;scene.add(v.obj);v.play('Idle');v.obj.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(v.obj,true),sz=box.getSize(new THREE.Vector3()),mid=box.getCenter(new THREE.Vector3());if(Number.isFinite(sz.y)&&sz.y>.1){controls.target.set(mid.x,mid.y,mid.z);const radius=Math.max(sz.y,sz.x/Math.max(.5,camera.aspect),sz.z)*1.65;camera.position.set(mid.x+radius*.45,mid.y+radius*.15,mid.z+radius);controls.minDistance=radius*.45;controls.maxDistance=radius*2.2;controls.update();controls.saveState();}status.textContent='Оберніть мишею · колесо — масштаб';}).catch(e=>{if(active){status.textContent='Не вдалося завантажити модель';host.parentElement?.classList.add('viewer-failed');console.error(e);}});
 function draw(now){if(!active)return;const dt=Math.min(.05,(now-last)/1000);last=now;inst?.update(dt,false);controls.update();renderer.render(scene,camera);raf=requestAnimationFrame(draw);}raf=requestAnimationFrame(draw);
 return ()=>{active=false;cancelAnimationFrame(raf);ro.disconnect();controls.dispose();floor.geometry.dispose();floor.material.dispose();renderer.dispose();renderer.forceContextLoss();};
}

