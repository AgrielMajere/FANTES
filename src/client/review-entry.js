import './review.css';
import {BODIES} from '../figures.js';
import {NEW_MODELS,GROUPS} from '../newmodels.js';
import {MODELS} from '../model-catalog.mjs';
import {MONSTERS} from '../rpg.js';
import {REVIEW_GROUPS,REVIEW_SOURCES,ASSET_ROOT} from '../review-sources.mjs';
import {reviewIssue,indexReviews,archiveModel,collectReviewDrafts} from '../review-policy.mjs';
import {groupGameModels,groupArchiveModels,reviewsForModel} from '../model-variants.mjs';
import {createThumbnailService,mountReviewViewer} from './review-viewer.js';
const REPO='AgrielMajere/FANTES',API='https://api.github.com/repos/'+REPO,GH='https://github.com/'+REPO;
const app=document.getElementById('review-app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups=new Map(GROUPS),names=new Map(MODELS.map(m=>[m.id,m])),newNames=new Map(NEW_MODELS.map(m=>[m.id,m]));
let current=Object.entries(BODIES).map(([id,b])=>({id:'game:'+id,body:id,file:b.file,height:b.height,kind:'game',source:'FANTES',name:names.get(id)?.name||newNames.get(id)?.n||(id==='bones'?'Скелет':id),category:names.get(id)?.group||groups.get(newNames.get(id)?.g)||'Основні',static:!!b.static}));
for(const [id,m] of Object.entries(MONSTERS)){if(m.slime)current.push({id:'game:monster:'+id,name:m.n,kind:'game',source:'FANTES',category:m.boss?'Боси':'Монстри',slime:m.slime});else if(m.fig?.body&&BODIES[m.fig.body])current.push({id:'game:monster:'+id,name:m.n,kind:'game',source:'FANTES',category:m.boss?'Боси':'Монстри',spec:m.fig});}
current=groupGameModels(current);
let imported=[],source='all',category='all',search='',reviews=new Map(),cards=new Map(),active=null,viewer=null,reviewBusy=false,lastRefresh=0,disposed=false;
const thumbnails=createThumbnailService(),thumbCache=new Map();
const observers=[];
const draftKey=id=>'fantes.model-review.draft:'+id;
function readDraft(id){try{return JSON.parse(localStorage.getItem(draftKey(id))||'null')||{};}catch{return {};}}
function saveDraft(id,value){try{if(value.text.trim())localStorage.setItem(draftKey(id),JSON.stringify(value));else localStorage.removeItem(draftKey(id));}catch{}}
app.innerHTML=`<main class="review"><header><a class="back" href="./">← Головне меню</a><div><span class="eyebrow">FANTES · Бібліотека моделей</span><h1>Перегляд персонажів</h1></div><div class="review-actions"><button id="refresh-reviews">Оновити зауваження</button><button id="export-review-drafts">Експортувати зауваження</button></div></header>
<section class="review-intro"><p>Оберіть будь-яку картку для 3D-перегляду та анімацій. Прокручуйте кожний ряд незалежно.</p><label class="search">Пошук <input id="review-search" placeholder="Назва персонажа або моделі" autocomplete="off"></label><p id="review-sync" class="muted" role="status">Завантаження зауважень GitHub…</p></section>
<section class="shelf"><div class="shelf-head"><div><span class="eyebrow">01 · Ігрова бібліотека</span><h2>Наявні у FANTES <small id="current-count"></small></h2></div><div class="arrows"><button data-scroll="current" data-dir="-1" aria-label="Попередні персонажі">‹</button><button data-scroll="current" data-dir="1" aria-label="Наступні персонажі">›</button></div></div><div class="review-row" id="current-row" tabindex="0" aria-label="Наявні персонажі"></div></section>
<section class="shelf"><div class="shelf-head"><div><span class="eyebrow">02 · Архівна бібліотека</span><h2>Нові моделі <small id="archive-count"></small></h2></div><div class="arrows"><button data-scroll="archive" data-dir="-1" aria-label="Попередні моделі">‹</button><button data-scroll="archive" data-dir="1" aria-label="Наступні моделі">›</button></div></div><div class="filters" id="source-filters"></div><label class="category-label">Категорія <select id="archive-category"><option value="all">Усі персонажі та істоти</option><option value="Персонажі">Персонажі</option><option value="Персонажі та істоти">Персонажі та істоти</option><option value="Істоти">Істоти</option><option value="Тварини">Тварини</option><option value="Оточення">Оточення (Poly Haven)</option><option value="everything">Усі імпортовані моделі</option></select></label><p id="archive-status" class="muted" role="status">Перевіряємо архіви…</p><div class="review-row" id="archive-row" tabindex="0" aria-label="Імпортовані моделі"></div></section>
<footer>Зауваження зберігаються у відкритому репозиторії FANTES через GitHub Issues. Натисніть «Створити зауваження» та підтвердьте публікацію у GitHub. Не вводьте приватні дані. Закриті виконані задачі автоматично відображаються як виконані.</footer></main>`;
const $=s=>app.querySelector(s);
function showNotes(card,model){
 const list=reviewsForModel(reviews,model),box=card.querySelector('.notes-list'),count=card.querySelector('.notes-count');
 count.textContent=list.length+' · '+list.filter(n=>n.status==='open').length+' відкритих';
 box.replaceChildren();
 if(!list.length){const p=document.createElement('p');p.className='muted';p.textContent='Зауважень ще немає';box.append(p);}
 for(const n of list){const el=document.createElement('article');el.className='note '+n.status;const a=document.createElement('a');a.href=GH+'/issues/'+Number(n.number);a.target='_blank';a.rel='noopener';a.textContent=(n.status==='done'?'✓ Виконано':n.status==='rejected'?'Закрито без виконання':'Відкрито')+' · #'+n.number;const p=document.createElement('p');p.textContent=n.comment;const small=document.createElement('small');small.textContent=[n.animation,n.variant].filter(Boolean).join(' · ');el.append(a,small,p);box.append(el);}
 for(const id of [model.id,...(model.aliases||[])]){const draft=readDraft(id);if(draft.id&&list.some(n=>n.draftId===draft.id)){saveDraft(id,{text:''});const field=card.querySelector('textarea');if(field.value===draft.text)field.value='';}}
}
async function refreshReviews(force=false){
 if(reviewBusy||(!force&&Date.now()-lastRefresh<20000))return;reviewBusy=true;lastRefresh=Date.now();$('#review-sync').textContent='Оновлення зауважень…';
 try{const all=[];for(let page=1;page<=20;page++){const r=await fetch(API+'/issues?state=all&per_page=100&page='+page,{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});if(!r.ok)throw Error('GitHub '+r.status);const a=await r.json();if(!Array.isArray(a))throw Error('Невірна відповідь GitHub');all.push(...a);if(a.length<100)break;}
  if(disposed)return;reviews=indexReviews(all);for(const [id,{el,model}] of cards)showNotes(el,model);$('#review-sync').textContent='Зауваження синхронізовано · '+[...reviews.values()].flat().length+' записів';
 }catch(e){$('#review-sync').textContent='Не вдалося оновити GitHub Issues. Чернетки збережені у браузері. '+String(e.message||e);}finally{reviewBusy=false;}
}
function closeViewer(){if(!active)return;viewer?.dispose();viewer=null;const {el}=active;el.classList.remove('active');el.querySelector('.preview-host').hidden=true;el.querySelector('.thumb').hidden=false;el.querySelector('.animation-controls').hidden=true;el.querySelector('.open-preview').textContent='3D · анімації';active=null;}
function selectCard(el,model,force=false){
 if(active?.model.id===model.id&&!force){closeViewer();return;}closeViewer();active={el,model};el.classList.add('active');
 const host=el.querySelector('.preview-host'),thumb=el.querySelector('.thumb'),controls=el.querySelector('.animation-controls'),select=el.querySelector('.clip'),status=el.querySelector('.clip-status');
 host.hidden=false;thumb.hidden=true;controls.hidden=false;select.replaceChildren();select.disabled=true;status.textContent='Завантаження 3D…';el.querySelector('.open-preview').textContent='Закрити 3D';
 const loading=el.querySelector('.loading');loading.hidden=false;
 const armed=!!el.querySelector('.weapon-toggle')?.checked;
 const previewModel=armed&&model.weaponGear?{...model,spec:{body:model.body,height:model.height,look:{hat:false},gear:model.weaponGear}}:model;
 viewer=mountReviewViewer(host,previewModel,(clips,api)=>{
  if(active?.model.id!==model.id)return;loading.hidden=true;
  select.replaceChildren();for(const c of clips){const opt=document.createElement('option');opt.value=c.id;opt.textContent=c.name+' · '+c.source;select.append(opt);}
  select.disabled=!clips.length;status.textContent=clips.length?clips.length+' анімацій':model.static?'Статична ігрова модель':'Немає вбудованих анімацій';
  if(clips.length){const first=clips.find(c=>/^idle$|idle|stand|breath/i.test(c.name))||clips[0];select.value=first.id;if(!api.select(first.id))status.textContent='Не вдалося відтворити '+first.name;}
 },e=>{if(active?.model.id===model.id){loading.hidden=true;status.textContent='Помилка 3D: '+e;}});
 el.querySelector('.pause-preview').textContent='Пауза';el.querySelector('.spin-preview').setAttribute('aria-pressed','false');el.querySelector('.speed-preview').value='1';
}
function createCard(model,row){
 const el=document.createElement('article');el.className='model-card';el.dataset.modelId=model.id;
 el.innerHTML=`<div class="card-title"><span class="category">${esc(model.category)}</span><h3 title="${esc(model.name)}">${esc(model.name)}</h3><small>${esc(model.source)}${model.mergedVariants?' · обрано найкращий варіант':model.variant?' · '+esc(model.variant):''}${model.preview?' · preview':''}</small></div>
 <div class="model-stage"><button class="thumb" aria-label="Переглянути ${esc(model.name)}"><span class="thumb-placeholder">◇<small>3D-модель</small></span><img alt="" hidden></button><div class="preview-host" hidden></div><div class="loading" hidden>Завантаження…</div></div>
 <button class="open-preview">3D · анімації</button>${model.weaponGear?'<label class="weapon-setting"><input class="weapon-toggle" type="checkbox">Показати зі зброєю</label>':''}<div class="animation-controls" hidden><label>Анімація<select class="clip" disabled></select></label><div class="play-controls"><button class="pause-preview">Пауза</button><button class="restart-preview">Повторити</button><button class="spin-preview" aria-pressed="false">360°</button><button class="reset-preview">Камера</button></div><label>Швидкість<select class="speed-preview"><option value=".25">0.25×</option><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><p class="clip-status muted"></p></div>
 <div class="model-meta">${model.kind==='archive'?esc((model.animations?.length??0)+' анімацій · '+(model.skins?'зі скелетом':'без скелета')+(model.license?' · '+model.license:'')):'Ігрова модель'}${model.author?' · '+esc(model.author):''}</div>
 <details class="notes"><summary>Зауваження <span class="notes-count"></span></summary><div class="notes-list"></div></details><textarea maxlength="1500" rows="2" placeholder="Зауваження до цієї моделі…" aria-label="Зауваження до ${esc(model.name)}"></textarea><button class="submit-note">Створити зауваження</button><p class="draft-status muted"></p>`;
 if(model.kind==='archive'&&/^https:\/\//.test(model.origin||'')){const a=document.createElement('a');a.href=model.origin;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Джерело моделі';a.className='model-source-link';el.querySelector('.model-meta').append(document.createElement('br'),a);}
 const field=el.querySelector('textarea');const draft=readDraft(model.id);field.value=draft.text||'';
 if(!field.value){for(const alias of model.aliases||[]){const old=readDraft(alias);if(old.text){field.value=old.text;el.querySelector('.draft-status').textContent='Відновлено чернетку попереднього варіанта';break;}}}
 const toggle=el.querySelector('.weapon-toggle');if(toggle)toggle.onchange=()=>selectCard(el,model,true);
 if(model.selectionReason)el.querySelector('.model-meta').append(document.createElement('br'),document.createTextNode(model.selectionReason));
 field.addEventListener('input',()=>{const old=readDraft(model.id);const clip=el.querySelector('.clip');saveDraft(model.id,{id:old.id||crypto.randomUUID(),text:field.value,animation:active?.model.id===model.id?clip.selectedOptions[0]?.textContent||'':old.animation||'',variant:model.weaponGear?(el.querySelector('.weapon-toggle').checked?'Зі зброєю':'Без зброї'):''});});
 el.querySelector('.thumb').onclick=el.querySelector('.open-preview').onclick=()=>selectCard(el,model);
 el.querySelector('.clip').onchange=e=>{if(active?.model.id===model.id){if(!viewer.select(e.target.value))el.querySelector('.clip-status').textContent='Анімація недоступна';else el.querySelector('.clip-status').textContent=e.target.selectedOptions[0].textContent;}};
 el.querySelector('.pause-preview').onclick=e=>{if(active?.model.id!==model.id)return;const paused=e.target.textContent==='Пауза';viewer.pause(paused);e.target.textContent=paused?'Продовжити':'Пауза';};
 el.querySelector('.restart-preview').onclick=()=>{if(active?.model.id!==model.id)return;const id=el.querySelector('.clip').value;if(model.slime){closeViewer();selectCard(el,model);return;}viewer.select(id);};
 el.querySelector('.spin-preview').onclick=e=>{if(active?.model.id!==model.id)return;const on=e.target.getAttribute('aria-pressed')!=='true';viewer.spin(on);e.target.setAttribute('aria-pressed',String(on));};
 el.querySelector('.reset-preview').onclick=()=>{if(active?.model.id===model.id)viewer.reset();};
 el.querySelector('.speed-preview').onchange=e=>{if(active?.model.id===model.id)viewer.speed(e.target.value);};
 el.querySelector('.submit-note').onclick=()=>{const text=field.value.trim(),status=el.querySelector('.draft-status');if(!text){status.textContent='Спершу напишіть зауваження';field.focus();return;}const previous=readDraft(model.id),draft={id:previous.id||crypto.randomUUID(),text:field.value};saveDraft(model.id,draft);const sel=el.querySelector('.clip'),animation=active?.model.id===model.id?sel.selectedOptions[0]?.textContent:'';const issue=reviewIssue(model,text,animation,draft.id,model.weaponGear?(el.querySelector('.weapon-toggle').checked?'Зі зброєю':'Без зброї'):''),url=GH+'/issues/new?title='+encodeURIComponent(issue.title)+'&body='+encodeURIComponent(issue.body);window.open(url,'_blank','noopener');status.textContent='Підтвердьте створення Issue у GitHub. Чернетку збережено.';};
 cards.set(model.id,{el,model,row});showNotes(el,model);return el;
}
function observe(row){
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);const el=e.target,id=el.dataset.modelId,card=cards.get(id);if(!card||card.el!==el)continue;(thumbCache.has(id)?Promise.resolve(thumbCache.get(id)):thumbnails.render(card.model,()=>el.isConnected)).then(url=>{if(!url||!el.isConnected)return;if(!thumbCache.has(id)){thumbCache.set(id,url);if(thumbCache.size>120)thumbCache.delete(thumbCache.keys().next().value);}const im=el.querySelector('.thumb img');im.src=url;im.hidden=false;el.querySelector('.thumb-placeholder').hidden=true;}).catch(()=>{if(el.isConnected)el.querySelector('.thumb-placeholder').textContent='3D · натисніть для перегляду';});}},{root:row,rootMargin:'0px 180px',threshold:.05});
 observers.push(observer);for(const el of row.querySelectorAll('.model-card'))observer.observe(el);return observer;
}
let rowObservers={};
function renderRow(which,list){const row=$('#'+which+'-row');if(active?.el.parentElement===row)closeViewer();rowObservers[which]?.disconnect();for(const [id,c] of cards)if(c.row===which)cards.delete(id);row.replaceChildren();for(const m of list)row.append(createCard(m,which));if(!list.length){const p=document.createElement('p');p.className='empty';p.textContent=which==='archive'?'У цій категорії поки немає доступних моделей.':'Немає збігів.';row.append(p);}rowObservers[which]=observe(row);$('#'+which+'-count').textContent='· '+list.length;}
const matches=m=>!search||[m.name,m.id,m.category,m.source,...(m.aliases||[])].some(v=>String(v||'').toLocaleLowerCase('uk').includes(search));
function renderArchive(){renderRow('archive',imported.filter(m=>(source==='all'||m.source===source)&&(category==='everything'||category==='all'&&m.category!=='Оточення'||m.category===category)&&matches(m)));}
function renderCurrent(){renderRow('current',current.filter(matches));}
const filters=$('#source-filters');for(const s of ['all',...REVIEW_SOURCES]){const b=document.createElement('button');b.textContent=s==='all'?'Усі джерела':s;b.dataset.source=s;b.setAttribute('aria-pressed',String(s===source));b.onclick=()=>{source=s;for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.source===source));renderArchive();};filters.append(b);}
$('#archive-category').onchange=e=>{category=e.target.value;renderArchive();};
$('#review-search').oninput=e=>{search=e.target.value.trim().toLocaleLowerCase('uk');renderCurrent();renderArchive();};
for(const b of app.querySelectorAll('[data-scroll]'))b.onclick=()=>{const row=$('#'+b.dataset.scroll+'-row');row.scrollBy({left:+b.dataset.dir*Math.max(250,row.clientWidth*.78),behavior:'smooth'});};
$('#refresh-reviews').onclick=()=>refreshReviews(true);
$('#export-review-drafts').onclick=()=>{
 try{
  const drafts=collectReviewDrafts(localStorage,[...current,...imported]);
  if(!drafts.length){$('#review-sync').textContent='Немає заповнених локальних чернеток.';return;}
  const blob=new Blob([JSON.stringify({format:'fantes-model-review-drafts',version:1,exportedAt:new Date().toISOString(),drafts},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='FANTES-зауваження.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('#review-sync').textContent='Експортовано '+drafts.length+' заповнених зауважень. Чернетки залишилися у браузері.';
 }catch(e){$('#review-sync').textContent='Не вдалося експортувати: '+String(e.message||e);}
};
async function loadArchives(){
 const results=await Promise.all(REVIEW_GROUPS.map(async g=>{try{const r=await fetch(ASSET_ROOT+g.branch+'/manifest.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(j.version!==1||j.group?.id!==g.id||!Array.isArray(j.models))throw Error('Некоректний каталог');return {group:g,models:j.models.map(m=>archiveModel(g,m,ASSET_ROOT)).filter(Boolean),errors:j.errors?.length||0};}catch(e){return {group:g,models:[],unavailable:true,error:String(e.message||e)};}}));
 if(disposed)return;const allModels=results.flatMap(r=>r.models);imported=groupArchiveModels(allModels);const ok=results.filter(r=>!r.unavailable).length,errors=results.reduce((n,r)=>n+(r.errors||0),0);$('#archive-status').textContent='Доступно '+ok+' з '+REVIEW_GROUPS.length+' архівних груп · '+imported.length+' унікальних моделей · '+(allModels.length-imported.length)+' дублів об’єднано'+(errors?' · '+errors+' не вдалося імпортувати':'')+(ok<REVIEW_GROUPS.length?' · Решта ще імпортується або недоступна.':'');renderArchive();
}
renderCurrent();renderArchive();void refreshReviews();void loadArchives();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){void refreshReviews();void loadArchives();}});
window.addEventListener('pagehide',()=>{disposed=true;closeViewer();for(const o of observers)o.disconnect();thumbnails.dispose();},{once:true});
