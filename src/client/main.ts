import {SAMURAI_PREVIEW} from '../samurai-preview.mjs';
import {ELF_WARRIOR_PREVIEW} from '../elf-warrior-preview.mjs';
import {GIANT_PREVIEW} from '../giant-preview.mjs';
import {ELF_MAGE_PREVIEW,elfMageClassCompatible} from '../elf-mage-preview.mjs';
import {SORCERESS_PREVIEW,sorceressClassCompatible} from '../sorceress-preview.mjs';
import {APPRENTICE_PREVIEW,apprenticeClassCompatible} from '../apprentice-preview.mjs';
import './styles.css';
import {heroUrl} from '../rooms.mjs';
import {baseCatalog} from '../model-variants.mjs';
import {REVIEW_HERO_CANDIDATES,HERO_CANDIDATE_IDS,PILOT_HERO} from '../review-heroes.mjs';
import { mountViewer, MODELS, defaultModel, resolveModel } from './hero-viewer.js';
import { profileProgress, importLegacy, profileKey } from '../profiles.mjs';
import {HERO_CLASSES,isHeroClassId,type HeroClassId} from '../content/classes.ts';
import type {Hero} from '../domain/hero.ts';
import {normalizeHeroName} from '../domain/hero.ts';
import {HeroRepository} from '../persistence/hero-repository.ts';
import {OpeningFlow} from '../app/opening-flow.ts';
import {Preferences,type Settings} from './settings.ts';
import {CLASS_PRESENTATION as visuals,escapeHtml as esc,portraitUrl,icon,classIcon} from './presentation.ts';

const app=document.querySelector<HTMLDivElement>('#app')!;
const modal=document.querySelector<HTMLDialogElement>('#modal')!;
const notices=document.querySelector<HTMLDivElement>('#notifications')!;
const preferences=new Preferences();
let repository:HeroRepository|null=null,flow:OpeningFlow|null=null;
let heroes:Hero[]=[],selectedId:string|null=null,previewId:string|null=null;
let modelId=defaultModel('strongman'),disposeViewer: (()=>void)|null=null;
let classId:HeroClassId='strongman',draftName='',busy=false,storageError='',noticeTimer:ReturnType<typeof setTimeout>;

const className=(id:HeroClassId)=>HERO_CLASSES.find(c=>c.id===id)!.name;
const selected=()=>heroes.find(h=>h.id===selectedId);
const portrait=(id:HeroClassId,cls='',alt:string=className(id))=>`<span class="class-glyph ${cls}" aria-label="${esc(alt)}">${classIcon(id)}</span>`;
const ornament='<span class="ornament" aria-hidden="true"><i></i><b></b><i></i></span>';
const toolButtons=()=>`<div class="tools"><button class="icon-button" data-action="sound" aria-label="${preferences.value.muted?'Увімкнути звуки':'Вимкнути звуки'}" title="Звуки інтерфейсу">${icon(preferences.value.muted?'mute':'sound')}</button><button class="icon-button fullscreen" data-action="fullscreen" aria-label="Повний екран" title="Повний екран">${icon('full')}</button></div>`;

function notify(message:string){
  clearTimeout(noticeTimer);notices.textContent=message;notices.classList.add('visible');
  noticeTimer=setTimeout(()=>notices.classList.remove('visible'),3500);
}
function route(path:string){
  const hash=`#/${path}`;
  if(location.hash!==hash)history.pushState(null,'',hash);
  render();
}
function errorPanel(){return storageError?`<div class="storage-error" role="alert"><p>${esc(storageError)}</p><button class="text-button" data-action="retry">Спробувати ще раз</button></div>`:'';}
function menu(){
  const hero=selected();
  return `<main class="main-menu screen">
    <div class="menu-atmosphere" aria-hidden="true"><div class="menu-sigil">◇</div></div>
    <div class="menu-shade"></div><div class="embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    ${toolButtons()}
    <div class="menu-content"><div class="brand"><span class="brand-crown" aria-hidden="true">◇</span><h1>FANTES</h1>${ornament}<p>Чотири шляхи. Один світ.</p></div>
    <nav class="menu-nav" aria-label="Головне меню"><button class="menu-item primary-menu-item" data-action="play"><span class="menu-mark">◇</span>Грати</button><button class="menu-item" data-action="heroes">Персонажі</button><button class="menu-item" data-action="settings">Налаштування</button><button class="menu-item" data-action="diagnostics">Діагностика</button><button class="menu-item" data-action="about">Про гру</button></nav>
    ${hero?`<button class="continue-hero" data-action="heroes">${portrait(hero.classId)}<span><small>Обраний персонаж</small><strong>${esc(hero.name)}</strong><span>${className(hero.classId)} · Рівень ${hero.progression.level}</span></span>${icon('check')}</button>`:`<div class="first-step"><span></span><p>Твій шлях починається з вибору героя.</p></div>`}
    ${errorPanel()}</div>
    <footer class="menu-footer"><span>FANTES</span><span>Збереження на цьому пристрої</span><span>Українська</span></footer>
  </main>`;
}
function header(title:string,eyebrow:string){return `<header class="screen-header"><button class="back-button" data-action="menu">Головне меню</button><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1></div>${toolButtons()}</header>`;}
function classPicker(){return `<nav class="class-picker" aria-label="Клас персонажа">${HERO_CLASSES.map(c=>`<button data-action="class" data-class="${c.id}" class="class-option ${classId===c.id?'active':''}" aria-pressed="${classId===c.id}"><span class="class-thumb">${portrait(c.id)}</span><span><strong>${c.name}</strong><small>${visuals[c.id].attribute}</small></span><span class="class-symbol">${classIcon(c.id)}</span></button>`).join('')}</nav>`;}
const PICKABLE_MODELS=baseCatalog(MODELS);
const isHeroCandidate=()=>HERO_CANDIDATE_IDS.has(modelId);
const incompatibleModel=()=>!elfMageClassCompatible(modelId,classId)||!apprenticeClassCompatible(modelId,classId)||!sorceressClassCompatible(modelId,classId);
function modelPicker(){return `<nav class="model-catalog" aria-label="3D-персонажі">${[...new Set(PICKABLE_MODELS.map(m=>m.group))].map(group=>`<div class="model-group">${esc(group)}</div>${PICKABLE_MODELS.filter(m=>m.group===group).map(m=>`<button class="model-option ${modelId===m.id?'active':''}" data-action="model" data-model="${esc(m.id)}" aria-pressed="${modelId===m.id}">${esc(m.name)}</button>`).join('')}`).join('')}<div class="model-group">Майбутні герої · 3D-перегляд</div>${REVIEW_HERO_CANDIDATES.filter(h=>HERO_CANDIDATE_IDS.has(h.id)).map(h=>`<button class="model-option ${modelId===h.id?'active':''}" data-action="hero-candidate" data-model="${esc(h.id)}" aria-pressed="${modelId===h.id}">${esc(h.name)} · перегляд</button>`).join('')}</nav>`;}
function showcase(id:HeroClassId,detail=''){return `<div class="portrait-stage" style="--class-color:${visuals[id].color}"><div class="portrait-light"></div><div class="portrait-border"></div><div class="hero-viewer" aria-label="Інтерактивний 3D-перегляд"></div><span class="stage-sigil" aria-hidden="true">${classIcon(id)}</span>${detail}</div>`;}
function createScreen(){
  const v=visuals[classId];
  return `<main class="character-screen screen" style="--class-color:${v.color}">${header('Створення персонажа','Оберіть свій шлях')}
    <div class="character-grid"><aside class="class-sidebar"><p class="side-label">3D-персонажі · ${PICKABLE_MODELS.length}</p>${modelPicker()}<button class="text-button saved-link" data-action="heroes">Мої персонажі${heroes.length?` <span>${heroes.length}</span>`:''}</button></aside>
    ${showcase(classId)}
    <section class="character-info" aria-label="Опис класу"><div class="class-heading"><span class="class-emblem">${classIcon(classId)}</span><span class="eyebrow">${v.attribute}</span></div><h2 class="model-title">${esc(MODELS.find(m=>m.id===modelId)?.name||REVIEW_HERO_CANDIDATES.find(h=>h.id===modelId)?.name||'Герой')}</h2><p class="class-motto">${isHeroCandidate()?(modelId===PILOT_HERO.id?'Пробний скелет і дев’ять анімацій; герой ще не доступний для гри.':modelId===ELF_WARRIOR_PREVIEW.body?'Пробний скелет і сім анімацій; потрібна візуальна перевірка зброї.':modelId===GIANT_PREVIEW.body?'Пробний скелет і сім анімацій; герой очікує бойової інтеграції.':modelId===ELF_MAGE_PREVIEW.body?'Перевірений скелет і сім анімацій; доступний тест бойового контролера.':modelId===SAMURAI_PREVIEW.body?'Перевірені сім анімацій; триває бойова інтеграція та перевірка зброї.':'Модель очікує скелетних анімацій; доступний лише 3D-перегляд.'):(modelId===ELF_MAGE_PREVIEW.body||modelId===APPRENTICE_PREVIEW.body)?'Магічний герой · клас Мислитель · оригінальна мантія та посох':v.title}</p>${ornament}<p class="class-description">${v.description}</p><div class="class-tags">${v.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <label class="model-field">Бойовий клас<select id="combat-class">${HERO_CLASSES.map(c=>`<option value="${esc(c.id)}" ${classId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label><form id="create-form" class="create-form"><label for="hero-name">Ім’я персонажа</label><div class="name-field"><input id="hero-name" name="heroName" autocomplete="off" spellcheck="false" maxlength="48" placeholder="Введи ім’я героя" value="${esc(draftName)}" aria-describedby="name-hint" ${busy?'disabled':''}><span id="name-count">${Array.from(draftName).length}/24</span></div><p id="name-hint" class="field-hint">Від 1 до 24 символів</p><button type="submit" class="gold-button" id="create-submit" ${busy||!validName(draftName)||storageError||isHeroCandidate()||incompatibleModel()?'disabled':''}>${busy?'Зберігаємо…':isHeroCandidate()?((modelId===PILOT_HERO.id||modelId===ELF_MAGE_PREVIEW.body||modelId===GIANT_PREVIEW.body||modelId===ELF_WARRIOR_PREVIEW.body||modelId===SAMURAI_PREVIEW.body)?'Очікує інтеграції':'Очікує анімацій'):incompatibleModel()?'Обери клас Мислитель':'Створити й грати'}</button></form>${errorPanel()}
    <p class="quiet-note">У кожного героя — власний прогрес.</p></section></div>
    <footer class="character-footer"><span>${icon('book')} Книга героїв</span><span>Силач · Мислитель · Довгожитель · Аскет</span></footer></main>`;
}
function rosterScreen(){
  const hero=heroes.find(h=>h.id===previewId)??selected()??heroes[0];
  if(!hero)return `<main class="character-screen screen">${header('Ваші персонажі','Книга героїв')}<section class="empty-roster"><h2>Почни свою історію</h2><p>Обери 3D-персонажа, бойовий клас та ім’я.</p><button class="gold-button" data-action="create">Створити персонажа</button>${errorPanel()}</section></main>`;
  const v=visuals[hero.classId],isSelected=hero.id===selectedId;
  return `<main class="character-screen screen" style="--class-color:${v.color}">${header('Ваші персонажі','Книга героїв')}
    <div class="character-grid roster-grid"><aside class="roster-sidebar"><div class="sidebar-label"><span class="side-label">Ваші герої</span><span>${heroes.length}</span></div><div class="hero-list">${heroes.map(h=>`<button class="hero-slot ${h.id===hero.id?'active':''}" data-action="preview" data-id="${esc(h.id)}" aria-pressed="${h.id===hero.id}"><span class="slot-image">${portrait(h.classId)}</span><span><strong>${esc(h.name)}</strong><small>${className(h.classId)} · Рівень ${h.progression.level}</small></span>${h.id===selectedId?icon('check'):''}</button>`).join('')}</div><button class="new-hero-button" data-action="create">${icon('plus')}Новий персонаж</button></aside>
    ${showcase(hero.classId,`<div class="portrait-caption"><span>${className(hero.classId)}</span><strong>${esc(hero.name)}</strong></div>`)}
    <section class="character-info saved-info"><span class="eyebrow">${className(hero.classId)}</span><h2 class="saved-hero-name">${esc(hero.name)}</h2><p class="class-motto">${v.title}</p>${ornament}<div class="saved-stats"><div><span>Рівень</span><strong>${hero.progression.level}</strong></div><div><span>Досвід</span><strong>${hero.progression.experience}</strong></div><div><span>Золото</span><strong>${hero.gold}</strong></div></div><div class="class-tags">${v.tags.map(t=>`<span>${t}</span>`).join('')}</div><p class="class-description">${v.description}</p>
    <button class="gold-button select-button" data-action="select" data-id="${esc(hero.id)}" ${busy?'disabled':''}>${isSelected?'Увійти у світ':'Обрати й грати'}</button><p class="selection-note">${isSelected?'Цей герой обраний для твоєї подорожі.':'Вибір збережеться на цьому пристрої.'}</p><p class="quiet-note">Образ: ${esc(MODELS.find(m=>m.id===resolveModel(hero.appearance.preset,hero.classId))?.name||'Герой')} · незмінний</p>${errorPanel()}</section></div>
    <footer class="character-footer"><span>${icon('book')} Книга героїв</span><span>Прогрес кожного героя зберігається окремо</span></footer></main>`;
}
function validName(value:string){try{normalizeHeroName(value);return true;}catch{return false;}}
function render(){
  disposeViewer?.();disposeViewer=null;
  const path=location.hash.replace(/^#\//,'');
  if(path.startsWith('create')){
    const fromUrl=path.split('/')[1];if(isHeroClassId(fromUrl))classId=fromUrl;
    app.innerHTML=createScreen();
  }else if(path==='heroes')app.innerHTML=rosterScreen();else app.innerHTML=menu();
  const host=app.querySelector<HTMLElement>('.hero-viewer');if(host){const h=heroes.find(h=>h.id===previewId)??selected()??heroes[0];const id=path.startsWith('create')?modelId:resolveModel(h?.appearance.preset,h?.classId);disposeViewer=mountViewer(host,id);}
  document.title=`FANTES${path.startsWith('create')?' · Створення персонажа':path==='heroes'?' · Персонажі':''}`;
}
async function refresh(preserveForm=false){
  storageError='';
  try{
    repository??=new HeroRepository();flow??=new OpeningFlow(repository);
    await importLegacy(repository);[heroes,selectedId]=await Promise.all([repository.list(),repository.selected().then(h=>h?.id??null)]);heroes=heroes.map(h=>{const p=profileProgress(h.id);return p?{...h,progression:{level:p.lvl||1,experience:p.xp||0},gold:p.gold||0}:h;});
    if(!previewId||!heroes.some(h=>h.id===previewId))previewId=selectedId;
  }catch(error){storageError=error instanceof Error?error.message:'Не вдалося відкрити збереження.';}
  if(!preserveForm||!location.hash.startsWith('#/create'))render();
}
function openModal(content:string,kind='panel'){
  modal.className=kind;modal.innerHTML=`<button class="modal-close icon-button" data-action="close" aria-label="Закрити">${icon('close')}</button>${content}`;
  modal.showModal();
}
function settingsDialog(){
  const s=preferences.value;
  openModal(`<p class="eyebrow">Твій комфорт</p><h2 id="modal-title">Налаштування</h2>${ornament}
    <label class="setting-row"><span>Яскравість <output id="brightness-value">${s.brightness}%</output></span><input type="range" min="80" max="120" value="${s.brightness}" data-setting="brightness" aria-label="Яскравість"></label>
    <label class="setting-row"><span>Масштаб інтерфейсу <output id="scale-value">${s.scale}%</output></span><input type="range" min="85" max="115" value="${s.scale}" data-setting="scale" aria-label="Масштаб інтерфейсу"></label>
    <label class="setting-row"><span>Звуки інтерфейсу <output id="volume-value">${s.volume}%</output></span><input type="range" min="0" max="100" value="${s.volume}" data-setting="volume" aria-label="Гучність звуків інтерфейсу"></label>
    <label class="toggle-row"><span>Увімкнути звук</span><input type="checkbox" data-setting="muted" ${s.muted?'':'checked'}></label>
    <label class="toggle-row"><span>Анімації інтерфейсу</span><input type="checkbox" data-setting="motion" ${s.motion?'checked':''}></label>
    <button class="gold-button" data-action="model-review" style="margin-bottom:12px">Перегляд персонажів</button><button class="gold-button" data-action="close">Готово</button>`);
}
async function diagnosticsDialog(){
  openModal(`<p class="eyebrow">Стан гри</p><h2 id="modal-title">Діагностика</h2>${ornament}<dl class="diagnostics"><div><dt>Збережені герої</dt><dd>${heroes.length}</dd></div><div><dt>Локальні збереження</dt><dd>${storageError?'Помилка':'Працюють'}</dd></div><div><dt>Розмір вікна</dt><dd>${innerWidth} × ${innerHeight}</dd></div><div><dt>Дані цього сайту</dt><dd id="storage-size">Перевіряємо…</dd></div></dl><p class="modal-copy">Герої зберігаються у цьому браузері. Можна завантажити резервну копію своїх збережень.</p><button class="gold-button" data-action="export" ${heroes.length?'':'disabled'}>Експортувати героїв</button>`);
  try{const estimate=await navigator.storage?.estimate();const field=document.querySelector('#storage-size');if(field)field.textContent=estimate?.usage===undefined?'Недоступно':`${(estimate.usage/1024/1024).toFixed(2)} МБ`;}catch{const field=document.querySelector('#storage-size');if(field)field.textContent='Недоступно';}
}
async function action(button:HTMLElement){
  const command=button.dataset.action;
  if(busy&&['class','new-class','create','preview','select','menu','heroes','play'].includes(command??''))return;
  preferences.click();
  if(command==='play')route(heroes.length?'heroes':`create/${classId}`);
  if(command==='menu')route('');
  if(command==='heroes')route('heroes');
  if(command==='create'){draftName='';modelId=defaultModel(classId);route(`create/${classId}`);}
  if(command==='new-class'||command==='class'){
    if(isHeroClassId(button.dataset.class)){classId=button.dataset.class;modelId=defaultModel(classId);route(`create/${classId}`);}
  }
  if((command==='model'&&PICKABLE_MODELS.some(m=>m.id===button.dataset.model))||(command==='hero-candidate'&&HERO_CANDIDATE_IDS.has(button.dataset.model||''))){modelId=button.dataset.model!;if(modelId===ELF_MAGE_PREVIEW.body||modelId===APPRENTICE_PREVIEW.body||modelId===SORCERESS_PREVIEW.body){classId='thinker';history.replaceState(null,'','#/create/thinker');}const y=app.querySelector('.model-catalog')?.scrollTop||0;render();const nav=app.querySelector('.model-catalog');if(nav)nav.scrollTop=y;}
  if(command==='preview'){previewId=button.dataset.id??null;render();}
  if(command==='select'&&flow&&button.dataset.id){
    busy=true;
    try{const hero=await flow.chooseSavedHero(button.dataset.id);selectedId=hero.id;location.href=heroUrl(location.href,hero.id);}catch(e){notify(e instanceof Error?e.message:'Не вдалося обрати героя.');}
    finally{busy=false;render();}
  }
  if(command==='settings')settingsDialog();
  if(command==='model-review')location.href=new URL('./review.html',location.href).href;
  if(command==='diagnostics')await diagnosticsDialog();
  if(command==='about')openModal(`<p class="eyebrow">Чотири шляхи. Твоя історія.</p><h2 id="modal-title">FANTES</h2>${ornament}<p class="modal-copy">Фентезійна Action RPG про силу, знання, життєстійкість і дух.</p><p class="modal-copy">Обери Силача, Мислителя, Довгожителя або Аскета. Кожен персонаж має власне ім’я та незалежний прогрес.</p><div class="about-classes">${HERO_CLASSES.map(c=>`<span>${classIcon(c.id)}${c.name}</span>`).join('')}</div>`);
  if(command==='close')modal.close();
  if(command==='sound'){preferences.set('muted',!preferences.value.muted);render();}
  if(command==='fullscreen')try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{notify('Повний екран недоступний у цьому вікні.');}
  if(command==='retry'){await repository?.close();repository=null;flow=null;await refresh();}
  if(command==='portrait'&&isHeroClassId(button.dataset.class))openModal(`<h2 id="modal-title" class="sr-only">${className(button.dataset.class)} — образ</h2>${portrait(button.dataset.class,'large-portrait')}`,'portrait-modal');
  if(command==='export'){
    try{
      const records=await repository!.list(),blob=new Blob([JSON.stringify({format:'fantes-heroes',version:1,exportedAt:new Date().toISOString(),heroes:records.map(h=>({...h,worldSave:JSON.parse(localStorage.getItem(profileKey(h.id))||'null')}))},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='FANTES-heroes.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Резервну копію збережено.');
    }catch{notify('Не вдалося експортувати збереження.');}
  }
}
document.addEventListener('click',event=>{const button=(event.target as HTMLElement).closest<HTMLElement>('[data-action]');if(button&&!button.hasAttribute('disabled'))void action(button);});
modal.addEventListener('click',event=>{if(event.target===modal){const box=modal.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)modal.close();}});
document.addEventListener('input',event=>{
  const input=event.target as HTMLInputElement;
  if(input.id==='hero-name'){
    draftName=input.value;const count=document.querySelector('#name-count');if(count)count.textContent=`${Array.from(draftName).length}/24`;
    const submit=document.querySelector<HTMLButtonElement>('#create-submit');if(submit)submit.disabled=busy||!validName(draftName)||!!storageError||isHeroCandidate()||incompatibleModel();
    input.setAttribute('aria-invalid',String(!!draftName&&!validName(draftName)));
  }
  const setting=input.dataset.setting as keyof Settings|undefined;
  if(setting&&input.type==='range'){
    preferences.set(setting,Number(input.value));const out=document.querySelector(`#${setting}-value`);if(out)out.textContent=`${input.value}%`;
  }
});
document.addEventListener('change',event=>{
  const input=event.target as HTMLInputElement;
  if(input.id==='combat-class'&&isHeroClassId(input.value)){classId=input.value;history.replaceState(null,'',`#/create/${classId}`);render();return;}
  if(input.dataset.setting==='muted'){
    preferences.set('muted',!input.checked);
    document.querySelectorAll<HTMLButtonElement>('[data-action="sound"]').forEach(button=>{
      button.innerHTML=icon(preferences.value.muted?'mute':'sound');
      button.setAttribute('aria-label',preferences.value.muted?'Увімкнути звуки':'Вимкнути звуки');
    });
  }
  if(input.dataset.setting==='motion')preferences.set('motion',input.checked);
});
document.addEventListener('submit',event=>{
  if((event.target as HTMLElement).id!=='create-form')return;event.preventDefault();
  if(busy||!flow||!validName(draftName)||storageError||isHeroCandidate()||incompatibleModel())return;
  busy=true;render();
  void(async()=>{
    try{
      const hero=await flow!.createAndChooseHero({name:draftName,classId,model:modelId});
      heroes=await repository!.list();selectedId=hero.id;previewId=hero.id;draftName='';busy=false;location.href=heroUrl(location.href,hero.id);
    }catch(error){busy=false;render();notify(error instanceof Error?error.message:'Не вдалося зберегти героя.');}
  })();
});
addEventListener('hashchange',()=>render());
addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.open&&location.hash&&location.hash!=='#/'){route('');}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!busy)void refresh(true);});
void refresh();
