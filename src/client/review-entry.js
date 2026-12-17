import {ELF_WARRIOR_PREVIEW,elfWarriorPreviewModel} from '../elf-warrior-preview.mjs';
import {GIANT_PREVIEW,GIANT_ENGINE_BODY,giantPreviewModel} from '../giant-preview.mjs';
import {ELF_MAGE_PREVIEW,ELF_MAGE_ENGINE_BODY} from '../elf-mage-preview.mjs';
import {ASTERIUS_PREVIEW} from '../asterius-preview.mjs';
import './review.css';
import {reviewRole,reviewedName,ROLE_LABELS} from '../review-roster.mjs';
import savedReviewBackup from '../../reviews/backups/2026-12-08T21-04-37.json';
import {REVIEW_DECISIONS,excludedReviewModel,decisionFor} from '../review-decisions.mjs';
import {BODIES} from '../figures.js';
import {REVIEW_NPCS,REVIEW_NPC_OUTFITS} from '../review-npcs.mjs';
import {REVIEW_HEROES,PILOT_HERO,pilotPreviewModel} from '../review-heroes.mjs';
import {REVIEW_SUMMONS} from '../review-summons.mjs';
import {REVIEW_INTERIOR_DECOR} from '../review-interior-decor.mjs';
import {REVIEW_EVENTS} from '../review-events.mjs';
const integratedEvents=new Map(REVIEW_EVENTS.map(h=>[h.id,h]));
const integratedInteriorDecor=new Map(REVIEW_INTERIOR_DECOR.map(h=>[h.id,h]));
const integratedSummons=new Map(REVIEW_SUMMONS.map(h=>[h.id,h]));
const integratedHeroes=new Map(REVIEW_HEROES.map(h=>[h.id,h]));
import {REVIEW_CREATURES} from '../review-creatures.mjs';
import {REVIEW_EQUIPMENT} from '../review-equipment.mjs';
import {REVIEW_RELICS} from '../review-relics.mjs';
import {REVIEW_STATUES,REVIEW_BUILDINGS} from '../review-statues.mjs';
const integratedDecor=new Map([...REVIEW_STATUES,...REVIEW_BUILDINGS].map(s=>[s.id,s]));
import {REVIEW_MINOTAUR} from '../review-minotaur.mjs';
const integratedCreatures=new Map([...REVIEW_CREATURES,REVIEW_MINOTAUR].map(n=>[n.id,n]));
const integratedNPCs=new Map([...REVIEW_NPCS,...REVIEW_NPC_OUTFITS].map(n=>[n.id,n]));
const paletteModels=[...REVIEW_CREATURES,...REVIEW_NPCS].filter(n=>n.palette);
const paletteById=new Map(paletteModels.flatMap(n=>[[n.id,n.palette],[n.modelId,n.palette]]));
function modelPalette(m){return paletteById.get(m.body||m.spec?.body)||[m.id,...(m.aliases||[])].map(id=>paletteById.get(id)).find(Boolean);}
import {NEW_MODELS,GROUPS} from '../newmodels.js';
import {MODELS} from '../model-catalog.mjs';
import {MONSTERS} from '../rpg.js';
import {REVIEW_GROUPS,REVIEW_SOURCES,ASSET_ROOT} from '../review-sources.mjs';
import {reviewIssue,indexReviews,archiveModel,collectReviewDrafts} from '../review-policy.mjs';
import {groupGameModels,groupArchiveModels,reviewsForModel} from '../model-variants.mjs';
import {readReviewDraft,persistReviewDraft,reviewDraftsForModel,makeSyncPlan,issuePayload} from '../review-sync.mjs';
import {createThumbnailService,mountReviewViewer} from './review-viewer.js';
import {isTiltWerewolf} from '../review-werewolf-color.mjs';
const REPO='AgrielMajere/FANTES',API='https://api.github.com/repos/'+REPO,GH='https://github.com/'+REPO;
const app=document.getElementById('review-app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const groups=new Map(GROUPS),names=new Map(MODELS.map(m=>[m.id,m])),newNames=new Map(NEW_MODELS.map(m=>[m.id,m]));
let current=Object.entries(BODIES).filter(([id])=>id!==ELF_MAGE_ENGINE_BODY&&id!==GIANT_ENGINE_BODY).map(([id,b])=>({id:'game:'+id,body:id,file:b.file,height:b.height,kind:'game',source:'FANTES',name:names.get(id)?.name||newNames.get(id)?.n||(id==='bones'?'Скелет':id),category:names.get(id)?.group||groups.get(newNames.get(id)?.g)||'Основні',static:!!b.static}));
for(const [id,m] of Object.entries(MONSTERS)){if(m.slime)current.push({id:'game:monster:'+id,name:m.n,kind:'game',source:'FANTES',category:m.boss?'Боси':'Монстри',slime:m.slime});else if(m.fig?.body&&BODIES[m.fig.body])current.push({id:'game:monster:'+id,name:m.n,kind:'game',source:'FANTES',category:m.boss?'Боси':'Монстри',spec:m.fig});}
current=groupGameModels(current.map(m=>{const n=integratedNPCs.get(m.body);return n?{...m,name:n.name,category:n.category||'Мешканці',aliases:[...(m.aliases||[]),n.modelId],worldLocation:n.place,integrated:true}:(()=>{const c=integratedCreatures.get(m.body);return c?{...m,name:c.name,category:'Монстри',aliases:[...(m.aliases||[]),c.modelId],worldLocation:c.place||({'grove':'Гоблінський гай','ruins':'Руїни мертвих','mines':'Покинуті шахти','swamp':'Гниле болото','heath':'Вовчі пагорби','darkwood':'Темний ліс'}[c.zone]),integrated:true}:m;})();}));
for(const x of [...REVIEW_EQUIPMENT,...REVIEW_RELICS])current.push({id:'game:'+x.id,aliases:[x.modelId],name:x.n,kind:'archive',source:'FANTES',category:'Предмети',url:'./models/'+x.asset,components:x.components,animations:[],skins:0,license:x.license,author:x.author,origin:x.origin,worldLocation:x.place||'Місто Шляху · Кузня Назара',integrated:true});
current=current.map(m=>{const s=integratedDecor.get(m.body);return s?{...m,name:s.n,aliases:[...(m.aliases||[]),s.modelId],category:s.category||(s.prop?'Оточення':'Статуї'),worldLocation:s.place||({temple2:'Сонцеград · храм',guild2:'Сонцеград · Гільдія авантюристів'}[s.building]),integrated:true}:m;});
current=current.map(m=>{const s=integratedEvents.get(m.body);return s?{...m,name:s.name,aliases:[...(m.aliases||[]),s.modelId],category:'Оточення',worldLocation:s.place,integrated:true}:m;});
current=current.map(m=>{const s=integratedInteriorDecor.get(m.body);return s?{...m,name:s.name,aliases:[...(m.aliases||[]),s.modelId],category:'Оточення',worldLocation:s.place,integrated:true}:m;});
current=current.map(m=>{const s=integratedSummons.get(m.body);return s?{...m,name:s.name,aliases:[...(m.aliases||[]),s.modelId],category:'Істоти',worldLocation:s.place,integrated:true}:m;});
current=current.map(m=>{const h=integratedHeroes.get(m.body);return h?{...m,name:h.name,aliases:[...(m.aliases||[]),h.modelId],category:'Герої',worldLocation:'Створення персонажа · Герої',integrated:true}:m;});
current=current.map(m=>m.body===PILOT_HERO.id?pilotPreviewModel({...m,aliases:[...(m.aliases||[]),PILOT_HERO.modelId],category:'Герої',worldLocation:'Створення персонажа · пробні анімації, не доступний для гри',integrated:true}):m);
current=current.map(m=>m.body===ELF_MAGE_PREVIEW.body?{...m,name:'Ельф-маг',category:'Герої',aliases:[...(m.aliases||[]),ELF_MAGE_PREVIEW.modelId],kind:'archive',url:'./models/'+ELF_MAGE_PREVIEW.asset,elfMageRig:true,skins:1,static:false,animations:ELF_MAGE_PREVIEW.clips,worldLocation:'Створення персонажа · Мислитель · оригінальний посох',integrated:true}:m);
if(current.some(m=>m.body===GIANT_PREVIEW.body))current=current.map(m=>m.body===GIANT_PREVIEW.body?giantPreviewModel(m):m);
else current.push(giantPreviewModel({id:'game:'+GIANT_PREVIEW.body,source:'Mint',license:'CC0-1.0'}));
if(current.some(m=>m.body===ELF_WARRIOR_PREVIEW.body))current=current.map(m=>m.body===ELF_WARRIOR_PREVIEW.body?elfWarriorPreviewModel(m):m);
else current.push(elfWarriorPreviewModel({id:'game:'+ELF_WARRIOR_PREVIEW.body,source:'Mint',license:'CC0-1.0'}));
current=current.map(m=>m.id==='game:nm_mx_ganfaul'?{...m,worldLocation:'Руїни мертвих · бос Темного культу'}:m);
const savedNotes=new Map(savedReviewBackup.drafts.map(x=>[x.modelId,x]));
const reviewTotals=Object.values(REVIEW_DECISIONS).reduce((a,d)=>{a.total++;a[d.state]=(a[d.state]||0)+1;return a;},{total:0,applied:0,partial:0,hold:0});
let showExcluded=false,roleFilter='all';
let imported=[],source='all',category='all',search='',reviews=new Map(),cards=new Map(),active=null,viewer=null,reviewBusy=false,lastRefresh=0,disposed=false;
const thumbnails=createThumbnailService(),thumbCache=new Map();
const observers=[];
const readDraft=id=>readReviewDraft(localStorage,id);
const saveDraft=(id,value)=>persistReviewDraft(localStorage,id,value);
const AUTH_KEY='fantes.review.github.session.v1';
let authToken='',authName='',syncTimer=null,syncRunning=false,syncAgain=false,remoteIssues=[],remoteReady=false;
try{authToken=sessionStorage.getItem(AUTH_KEY)||'';}catch{}
app.innerHTML=`<main class="review"><header><a class="back" href="./">← Головне меню</a><div><span class="eyebrow">FANTES · Бібліотека моделей</span><h1>Перегляд персонажів</h1></div><div class="review-actions"><button id="refresh-reviews">Оновити зауваження</button><button id="connect-review">Підключити автозбереження</button><button id="export-review-drafts">Резервна копія</button></div></header>
<section class="review-intro"><p>Оберіть будь-яку картку для 3D-перегляду та анімацій. Прокручуйте кожний ряд незалежно.</p><label class="search">Пошук <input id="review-search" placeholder="Назва персонажа або моделі" autocomplete="off"></label><label class="category-label">Роль <select id="review-role"><option value="all">Усі ролі</option>${Object.entries(ROLE_LABELS).map(([id,name])=>`<option value="${id}">${esc(name)}</option>`).join("")}<option value="unreviewed">Без зауважень</option></select></label><label class="show-excluded"><input id="show-excluded" type="checkbox">Показати відхилені моделі</label><p class="muted" id="review-progress">Зауваження: ${reviewTotals.total} · Виконано: ${reviewTotals.applied} · Частково: ${reviewTotals.partial} · Перевірка прав: ${reviewTotals.hold} · ${(reviewTotals.applied/reviewTotals.total*100).toFixed(2).replace(".",",")}%</p><p class="muted" id="review-build">Збірка: ${esc(__FANTES_BUILD_COMMIT__.slice(0,12))}</p><p class="muted">Додані NPC: у грі відкрийте карту (M) та список «Знайти NPC».</p><p id="review-sync" class="muted" role="status">Завантаження зауважень GitHub…</p></section>
<section class="shelf"><div class="shelf-head"><div><span class="eyebrow">01 · Ігрова бібліотека</span><h2>Наявні у FANTES <small id="current-count"></small></h2></div><div class="arrows"><button data-scroll="current" data-dir="-1" aria-label="Попередні персонажі">‹</button><button data-scroll="current" data-dir="1" aria-label="Наступні персонажі">›</button></div></div><div class="review-row" id="current-row" tabindex="0" aria-label="Наявні персонажі"></div></section>
<section class="shelf"><div class="shelf-head"><div><span class="eyebrow">02 · Архівна бібліотека</span><h2>Нові моделі <small id="archive-count"></small></h2></div><div class="arrows"><button data-scroll="archive" data-dir="-1" aria-label="Попередні моделі">‹</button><button data-scroll="archive" data-dir="1" aria-label="Наступні моделі">›</button></div></div><div class="filters" id="source-filters"></div><label class="category-label">Категорія <select id="archive-category"><option value="all">Усі персонажі та істоти</option><option value="Персонажі">Персонажі</option><option value="Персонажі та істоти">Персонажі та істоти</option><option value="Істоти">Істоти</option><option value="Тварини">Тварини</option><option value="Оточення">Оточення (Poly Haven)</option><option value="everything">Усі імпортовані моделі</option></select></label><p id="archive-status" class="muted" role="status">Перевіряємо архіви…</p><div class="review-row" id="archive-row" tabindex="0" aria-label="Імпортовані моделі"></div></section>
<footer>Текст зберігається під моделлю одразу, навіть без мережі. Після підключення GitHub він автоматично синхронізується з відкритими Issues FANTES. Не вводьте приватні дані. Виконані зауваження залишаються в історії.</footer></main><dialog id="review-auth"><h2>Автозбереження зауважень</h2><p>GitHub потребує дозволу на запис. Створіть персональний токен лише для репозиторію <b>FANTES</b> з дозволом <b>Issues: Read and write</b>. Не надавайте доступ до коду або інших репозиторіїв.</p><p><a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">Створити обмежений токен GitHub</a></p><label>Токен<input id="review-token" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"></label><p class="muted">Токен зберігається лише в сесії браузера та передається тільки GitHub API. Усі непорожні зауваження з цього браузера будуть опубліковані у відкритому FANTES. Порожні поля не надсилаються.</p><p id="auth-error" role="status"></p><div class="auth-buttons"><button id="auth-cancel">Скасувати</button><button id="auth-connect">Підключити й синхронізувати</button><button id="auth-disconnect" hidden>Відключити</button></div></dialog>`;
const $=s=>app.querySelector(s);
function showNotes(card,model){
 const list=reviewsForModel(reviews,model),box=card.querySelector('.notes-list'),count=card.querySelector('.notes-count'),status=card.querySelector('.draft-status');
 const local=reviewDraftsForModel(localStorage,model);
 const backed=[model.id,...(model.aliases||[])].map(id=>savedNotes.get(id)).filter(Boolean);
 const backupPending=backed.filter(d=>!list.some(n=>n.draftId===d.draftId&&n.comment.trim()===d.comment.trim()));
 const pending=local.filter(d=>!list.some(n=>n.draftId===d.id&&n.comment.trim()===d.text.trim())&&!backed.some(n=>n.draftId===d.id&&n.comment.trim()===d.text.trim()));
 count.textContent=(list.length+pending.length+backupPending.length)+' записів';
 box.replaceChildren();
 for(const n of list){const saved=backed.find(b=>b.draftId===n.draftId&&b.comment.trim()===n.comment.trim());const decision=saved?decisionFor(saved.modelId,saved.draftId):null;const el=document.createElement('article');el.className='note '+(decision?.state==='applied'?'done':decision?.state==='hold'?'hold':n.status);const a=document.createElement('a');a.href=GH+'/issues/'+Number(n.number);a.target='_blank';a.rel='noopener';a.textContent=(decision?.state==='applied'?'✓ Виконано':decision?.state==='partial'?'Частково виконано':decision?.state==='hold'?'Перевірка прав':n.status==='done'?'✓ Виконано':n.status==='rejected'?'Закрито без виконання':'Збережено · відкрито')+' · #'+n.number;const p=document.createElement('p');p.textContent=n.comment;const small=document.createElement('small');small.textContent=[n.animation,n.variant].filter(Boolean).join(' · ');el.append(a,small,p);if(decision?.result){const result=document.createElement('small');result.textContent=decision.result;el.append(result);}box.append(el);}
 for(const n of backupPending){const el=document.createElement('article');const decision=decisionFor(n.modelId,n.draftId);el.className='note '+(decision?.state==='applied'?'done':decision?.state==='hold'?'hold':'backup');const tag=document.createElement('small');tag.textContent=decision?.state==='applied'?'✓ Виконано':decision?.state==='partial'?'Частково виконано':decision?.state==='hold'?'Перевірка прав':'Відкрите зауваження';const text=document.createElement('p');text.textContent=n.comment;el.append(tag,text);if(decision?.result){const result=document.createElement('small');result.textContent=decision.result;el.append(result);}box.append(el);}
 for(const n of pending){const el=document.createElement('article');el.className='note local';const tag=document.createElement('small');tag.textContent='Збережено на цьому пристрої · '+(authToken?'очікує синхронізації':'потрібно підключити GitHub');const p=document.createElement('p');p.textContent=n.text;el.append(tag,p);box.append(el);}
 if(!list.length&&!pending.length&&!backupPending.length){const p=document.createElement('p');p.className='muted';p.textContent='Зауважень ще немає';box.append(p);}
 if(local.length||backed.length){card.querySelector('.notes').open=true;status.textContent=pending.length?(authToken?'Збережено локально · синхронізація':'Збережено локально · підключіть GitHub'):'Збережено в GitHub';}
 const changed=backed.some(b=>list.some(n=>n.draftId===b.draftId&&n.comment.trim()!==b.comment.trim())||local.some(l=>l.id===b.draftId&&l.text.trim()!==b.comment.trim()));const verified=backed.map(b=>decisionFor(b.modelId,b.draftId)).filter(Boolean);if(verified.length&&!pending.length&&!changed){const state=verified.every(x=>x.state==='applied')?'applied':verified.some(x=>x.state==='partial'||x.state==='applied')?'partial':verified.every(x=>x.state==='hold')?'hold':'pending';card.dataset.reviewState=state;status.textContent=state==='applied'?'✓ Виконано · перевірено':state==='partial'?'Частково виконано · перевірка триває':state==='hold'?'Перевірка прав':'Очікує виконання';}else{delete card.dataset.reviewState;if(changed)status.textContent='Зауваження змінено · потрібна повторна перевірка';}
 // Never clear or replace an existing editor value when a remote response arrives.
}
function renderReviewNotes(){reviews=indexReviews(remoteIssues);for(const {el,model} of cards.values())showNotes(el,model);}
function authLabel(){const el=$('#connect-review');el.textContent=authToken?'GitHub: '+(authName||'підключено'):'Підключити автозбереження';$('#auth-disconnect').hidden=!authToken;}
async function github(path,method='GET',data,token=authToken){
 const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 if(token)headers.Authorization='Bearer '+token;if(data)headers['Content-Type']='application/json';
 const r=await fetch('https://api.github.com'+path,{method,headers,...(data?{body:JSON.stringify(data)}:{}),cache:'no-store'});
 if(!r.ok){const err=new Error('GitHub '+r.status);err.status=r.status;throw err;}
 return r.json();
}
async function readRemote(){
 const all=[];for(let page=1;page<=20;page++){const a=await github('/repos/'+REPO+'/issues?state=all&per_page=100&page='+page);if(!Array.isArray(a))throw Error('Некоректна відповідь GitHub');all.push(...a);if(a.length<100)return all;}
 throw Error('Забагато записів для безпечної синхронізації');
}
function syncMessage(s){$('#review-sync').textContent=s;}
async function refreshReviews(force=false){
 if(reviewBusy||syncRunning||(!force&&Date.now()-lastRefresh<20000))return;
 reviewBusy=true;lastRefresh=Date.now();
 try{const all=await readRemote();if(disposed)return;remoteIssues=all;remoteReady=true;renderReviewNotes();syncMessage('Зауваження GitHub · '+[...reviews.values()].flat().length+' записів');}
 catch(e){remoteReady=false;syncMessage('GitHub недоступний. Текст збережено локально. '+e.message);}
 finally{reviewBusy=false;if(authToken)scheduleSync();}
}
function scheduleSync(delay=1200){if(!authToken||disposed)return;clearTimeout(syncTimer);syncTimer=setTimeout(()=>void flushReviews(),delay);}
async function flushReviews(){
 if(!authToken||disposed)return;if(syncRunning||reviewBusy){syncAgain=true;scheduleSync(1800);return;}
 syncRunning=true;syncAgain=false;let failed=false;
 try{
  // Re-read before writing so a retry after network loss cannot create duplicate Issues.
  remoteIssues=await readRemote();remoteReady=true;
  const models=[...current,...imported];
  let plan=makeSyncPlan(localStorage,models,remoteIssues);
  for(const job of plan){
   if(disposed||!authToken)break;
   const draft=job.draft;
   // Existing IDs remain stable, including historical duplicate model IDs.
   let local=readDraft(draft.modelId);
   if(!local.id){local={...local,id:crypto.randomUUID()};saveDraft(draft.modelId,local);draft.draftId=local.id;}
   if(job.type==='unchanged'||job.type==='closed')continue;
   // Do not publish stale snapshots after the user has continued typing.
   if(local.text.trim()!==draft.comment){syncAgain=true;continue;}
   const payload=issuePayload(draft),path='/repos/'+REPO+'/issues'+(job.type==='update'?'/'+job.remote.number:'');
   const saved=await github(path,job.type==='update'?'PATCH':'POST',payload);
   if(!Number.isInteger(saved.number))throw Error('GitHub не підтвердив збереження');
   remoteIssues=remoteIssues.filter(x=>x.number!==saved.number).concat(saved);
   renderReviewNotes();
  }
  renderReviewNotes();
  const pending=makeSyncPlan(localStorage,models,remoteIssues).filter(j=>j.type==='create'||j.type==='update');
  const conflicts=makeSyncPlan(localStorage,models,remoteIssues).filter(j=>j.type==='closed');
  syncMessage(pending.length?'Збережено локально · ще '+pending.length+' на синхронізацію':conflicts.length?'Синхронізовано · '+conflicts.length+' змінених виконаних зауважень залишено локально':'Усі заповнені зауваження збережено в GitHub');
  if(pending.length)syncAgain=true;
 }catch(e){failed=true;syncMessage('Текст збережено локально. Синхронізація не завершена: '+e.message+(e.status===401||e.status===403?' · перевірте дозвіл Issues: Read and write':''));}
 finally{syncRunning=false;if(syncAgain&&!failed)scheduleSync(1800);}
}
const auth=$('#review-auth');
$('#connect-review').onclick=()=>{$('#review-token').value='';$('#auth-error').textContent='';authLabel();auth.showModal();};
$('#auth-cancel').onclick=()=>{auth.close();$('#review-token').value='';};
$('#auth-disconnect').onclick=()=>{authToken='';authName='';clearTimeout(syncTimer);try{sessionStorage.removeItem(AUTH_KEY);}catch{}authLabel();auth.close();renderReviewNotes();syncMessage('GitHub відключено. Усі локальні тексти збережено.');};
$('#auth-connect').onclick=async()=>{
 const input=$('#review-token'),token=input.value.trim(),button=$('#auth-connect'),err=$('#auth-error');
 if(!token){err.textContent='Введіть токен GitHub.';return;}
 button.disabled=true;
 try{const me=await github('/user','GET',undefined,token);if(!me.login)throw Error('Невірний токен');
  authToken=token;authName=me.login;try{sessionStorage.setItem(AUTH_KEY,token);}catch{}
  input.value='';authLabel();auth.close();renderReviewNotes();scheduleSync(0);
 }catch(e){err.textContent='Не вдалося підключити: '+e.message;}finally{button.disabled=false;}
};
auth.addEventListener('close',()=>{$('#review-token').value='';});
authLabel();
function closeViewer(){if(!active)return;viewer?.dispose();viewer=null;const {el}=active;el.classList.remove('active');el.querySelector('.preview-host').hidden=true;el.querySelector('.thumb').hidden=false;el.querySelector('.animation-controls').hidden=true;el.querySelector('.open-preview').textContent='3D · анімації';const face=el.querySelector('.mage-face-toggle');if(face)face.disabled=true;active=null;}
function selectCard(el,model,force=false){
 if(active?.model.id===model.id&&!force){closeViewer();return;}closeViewer();active={el,model};el.classList.add('active');
 const host=el.querySelector('.preview-host'),thumb=el.querySelector('.thumb'),controls=el.querySelector('.animation-controls'),select=el.querySelector('.clip'),status=el.querySelector('.clip-status');
 host.hidden=false;thumb.hidden=true;controls.hidden=false;select.replaceChildren();select.disabled=true;status.textContent='Завантаження 3D…';el.querySelector('.open-preview').textContent='Закрити 3D';
 const loading=el.querySelector('.loading');loading.hidden=false;
 const mageOriginal=!!el.querySelector('.mage-original-toggle')?.checked;
 const giantOriginal=!!el.querySelector('.giant-original-toggle')?.checked;
 const warriorOriginal=!!el.querySelector('.warrior-original-toggle')?.checked;
 const faceToggle=el.querySelector('.mage-face-toggle');if(faceToggle)faceToggle.disabled=true;
 const asteriusRig=!!el.querySelector('.asterius-rig-toggle')?.checked;
 const asteriusLegacy=!!el.querySelector('.asterius-legacy-toggle')?.checked;
 const knightHandPreview=!!el.querySelector('.knight-hand-toggle')?.checked;
 const knightHandMotion=!!el.querySelector('.knight-motion-toggle')?.checked;
 const armed=!knightHandPreview&&!!el.querySelector('.weapon-toggle')?.checked;
 const originalColor=!!el.querySelector('.original-color-toggle')?.checked;
 const showSockets=!!el.querySelector('.pilot-sockets-toggle')?.checked;
 const enginePilot=!!el.querySelector('.pilot-engine-toggle')?.checked;
 const equipmentPilot=!!el.querySelector('.pilot-equipment-toggle')?.checked;
 const previewModel=armed&&model.weaponGear?{...model,spec:{body:model.body,height:model.height,look:{hat:false},gear:model.weaponGear},originalColor}:{...model,originalColor,werewolfColor:model.werewolfColor&&!originalColor};
 viewer=mountReviewViewer(host,{...previewModel,asteriusLegacy,knightHandPreview,knightHandMotion,showSockets,...(giantOriginal?{giantRig:false,kind:'archive',url:'./models/'+GIANT_PREVIEW.sourceAsset}:{}),...(warriorOriginal?{elfWarriorRig:false,kind:'archive',url:'./models/'+ELF_WARRIOR_PREVIEW.sourceAsset}:{}),...(mageOriginal?{elfMageRig:false,kind:'archive',url:'./models/'+ELF_MAGE_PREVIEW.sourceAsset}:{}),...(asteriusRig?{asteriusRig:true,kind:'archive',url:'./models/'+ASTERIUS_PREVIEW.asset}:{}),...(equipmentPilot?{pilotEquipment:true,url:'./models/'+PILOT_HERO.equipmentAsset,rightBlade:el.querySelector('.pilot-right-blade').value,leftBlade:el.querySelector('.pilot-left-blade').value}:{}),...(enginePilot?{pilot:false,pilotEngine:true,kind:'game'}:{})},(clips,api)=>{
  if(active?.model.id!==model.id)return;loading.hidden=true;
  select.replaceChildren();for(const c of clips){const opt=document.createElement('option');opt.value=c.id;opt.textContent=c.name+' · '+c.source;select.append(opt);}
  select.disabled=!clips.length;status.textContent=clips.length?clips.length+' анімацій':model.static?'Статична ігрова модель':'Немає вбудованих анімацій';
  if(clips.length){const first=clips.find(c=>/^idle$|idle|stand|breath/i.test(c.name))||clips[0];select.value=first.id;if(!api.select(first.id))status.textContent='Не вдалося відтворити '+first.name;}
  if(faceToggle){faceToggle.disabled=false;api.focusMageFace(!!faceToggle.checked);}
  if(model.elfMageRig&&!mageOriginal)status.textContent='22 суглоби · 18 активних · 7 скелетних анімацій · клас Мислитель';
  if(model.elfWarriorRig&&!warriorOriginal)status.textContent='22 суглоби · 7 рухів · діагностика зброї, не у грі';
  if(model.giantRig&&!giantOriginal)status.textContent='22 суглоби · 7 скелетних рухів · пробний перегляд, не у грі';
  if(asteriusRig)status.textContent='22 суглоби · 7 скелетних рухів · числова перевірка пройдена · окремий перегляд';
  if(knightHandMotion)status.textContent='30 кісток · пробні ігрові рухи · не у грі';
  if(knightHandPreview)status.textContent='30 кісток · '+(host.dataset.knightHandStatus==='qualified'?'числова перевірка пройдена':'експеримент · деформація ще не прийнята')+' · не у грі';
 },e=>{if(active?.model.id===model.id){loading.hidden=true;status.textContent='Помилка 3D: '+e;}});
 el.querySelector('.pause-preview').textContent='Пауза';el.querySelector('.spin-preview').setAttribute('aria-pressed','false');el.querySelector('.speed-preview').value='1';
}
function createCard(model,row){
 model={...model,name:reviewedName(model),werewolfColor:isTiltWerewolf(model),reviewPalette:modelPalette(model)};const role=reviewRole(model);
 const el=document.createElement('article');el.className='model-card'+(excludedReviewModel(model)?' excluded':'');el.dataset.modelId=model.id;
 el.innerHTML=`<div class="card-title"><span class="category">${esc(role?ROLE_LABELS[role.role]:model.category)}</span><h3 title="${esc(model.name)}">${esc(model.name)}</h3>${excludedReviewModel(model)?'<small class="excluded-mark">Відхилено · архів</small>':''}<small>${esc(model.source)}${model.mergedVariants?' · обрано найкращий варіант':model.variant?' · '+esc(model.variant):''}${model.preview?' · preview':''}</small></div>
 <div class="model-stage"><button class="thumb" aria-label="Переглянути ${esc(model.name)}"><span class="thumb-placeholder">◇<small>3D-модель</small></span><img alt="" hidden></button><div class="preview-host" hidden></div><div class="loading" hidden>Завантаження…</div></div>
 <button class="open-preview">3D · анімації</button>${model.elfWarriorRig?'<label class="weapon-setting"><input class="warrior-original-toggle" type="checkbox">Оригінал без скелета · порівняння</label><small class="muted">Діагностичний скелет · зауваження до зброї відкриті.</small>':''}${model.giantRig?'<label class="weapon-setting"><input class="giant-original-toggle" type="checkbox">Оригінал без скелета · порівняння</label><small class="muted">Пробний скелет · не доступний для гри.</small>':''}${model.elfMageRig?'<label class="weapon-setting"><input class="mage-original-toggle" type="checkbox">Оригінал без скелета · порівняння</label><label class="weapon-setting"><input class="mage-face-toggle" type="checkbox" disabled>Обличчя · збільшений огляд</label><small class="muted">Ігровий скелет · оригінальні мантія та посох.</small>':''}${model.body===ASTERIUS_PREVIEW.body?'<label class="weapon-setting"><input class="asterius-rig-toggle" type="checkbox">Астерій · окремі скелетні кліпи (22 суглоби)</label><label class="weapon-setting"><input class="asterius-legacy-toggle" type="checkbox">Старий рух корпусу · порівняння</label><small class="muted">Звичайний перегляд використовує скелетний контролер гри.</small>':''}${model.body==='nm_review_armored_knight'?'<label class="weapon-setting"><input class="knight-hand-toggle" type="checkbox">Кисті · пробний ріг (30 кісток)</label><small class="muted">Збільшений перегляд правої та лівої кисті; не змінює героя у грі.</small><label class="weapon-setting"><input class="knight-motion-toggle" type="checkbox">Кисті · тест ігрових рухів</label>':''}${model.pilot?'<label class="weapon-setting"><input class="pilot-sockets-toggle" type="checkbox">Точки екіпірування · ліва / права кисть, спина</label><label class="weapon-setting"><input class="pilot-engine-toggle" type="checkbox">Тест рухів у бойовому рушії</label><label class="weapon-setting"><input class="pilot-equipment-toggle" type="checkbox">Пробна змінна довжина клинків</label><div class="pilot-blade-controls" hidden><label>Правий клинок<select class="pilot-right-blade"><option value="original">Оригінал</option><option value="short">Короткий · −20%</option><option value="long">Довгий · +20%</option><option value="hidden">Приховати зовнішній клинок</option></select></label><label>Лівий клинок<select class="pilot-left-blade"><option value="original">Оригінал</option><option value="short">Короткий · −20%</option><option value="long">Довгий · +20%</option><option value="hidden">Приховати зовнішній клинок</option></select></label><small>Руків’я ще вбудовані в рукавиці. Експериментальний перегляд.</small></div>':''}${(model.werewolfColor||model.reviewPalette)?'<label class="weapon-setting"><input class="original-color-toggle" type="checkbox">Оригінальне забарвлення</label>':''}${model.weaponGear?'<label class="weapon-setting"><input class="weapon-toggle" type="checkbox">Показати зі зброєю</label>':''}<div class="animation-controls" hidden><label>Анімація<select class="clip" disabled></select></label><div class="play-controls"><button class="pause-preview">Пауза</button><button class="restart-preview">Повторити</button><button class="spin-preview" aria-pressed="false">360°</button><button class="reset-preview">Камера</button></div><label>Швидкість<select class="speed-preview"><option value=".25">0.25×</option><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><p class="clip-status muted"></p></div>
 <div class="model-meta">${model.kind==='archive'?esc((model.animations?.length??0)+' анімацій · '+(model.skins?'зі скелетом':'без скелета')+(model.license?' · '+model.license:'')):'Ігрова модель'}${model.author?' · '+esc(model.author):''}${model.worldLocation?'<br><strong>У світі: '+esc(model.worldLocation)+'</strong>':''}</div>
 <details class="notes" open><summary>Зауваження <span class="notes-count"></span></summary><div class="notes-list"></div></details><textarea maxlength="1500" rows="2" placeholder="Зауваження до цієї моделі…" aria-label="Зауваження до ${esc(model.name)}"></textarea><p class="draft-status muted"></p>`;
 if(model.kind==='archive'&&/^https:\/\//.test(model.origin||'')){const a=document.createElement('a');a.href=model.origin;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Джерело моделі';a.className='model-source-link';el.querySelector('.model-meta').append(document.createElement('br'),a);}
 const field=el.querySelector('textarea');const draft=readDraft(model.id);field.value=draft.text||'';
 if(!field.value){for(const alias of model.aliases||[]){const old=readDraft(alias);if(old.text){field.value=old.text;el.querySelector('.draft-status').textContent='Відновлено чернетку попереднього варіанта';break;}}}
 if(!field.value){const saved=[model.id,...(model.aliases||[])].map(id=>savedNotes.get(id)).find(Boolean);if(saved){field.value=saved.comment;el.querySelector('.draft-status').textContent='Відновлено з GitHub';}}
 const engine=el.querySelector('.pilot-engine-toggle'),equipment=el.querySelector('.pilot-equipment-toggle');if(engine)engine.onchange=()=>{el.querySelector('.pilot-blade-controls').hidden=!equipment.checked;const s=el.querySelector('.pilot-sockets-toggle');s.disabled=engine.checked;selectCard(el,model,true);};
 if(equipment){equipment.onchange=()=>{el.querySelector('.pilot-sockets-toggle').disabled=engine.checked;el.querySelector('.pilot-blade-controls').hidden=!equipment.checked;selectCard(el,model,true);};for(const side of ['right','left']){const s=el.querySelector('.pilot-'+side+'-blade');s.onchange=()=>{if(active?.model.id===model.id)viewer?.blade?.(side,s.value);};}}
 const sockets=el.querySelector('.pilot-sockets-toggle');if(sockets)sockets.onchange=()=>{if(active?.model.id===model.id)viewer?.sockets?.(sockets.checked);};
 const giantOriginal=el.querySelector('.giant-original-toggle');if(giantOriginal)giantOriginal.onchange=()=>selectCard(el,model,true);
 const warriorOriginal=el.querySelector('.warrior-original-toggle');if(warriorOriginal)warriorOriginal.onchange=()=>selectCard(el,model,true);
 const mageOriginal=el.querySelector('.mage-original-toggle');if(mageOriginal)mageOriginal.onchange=()=>selectCard(el,model,true);
 const mageFace=el.querySelector('.mage-face-toggle');if(mageFace)mageFace.onchange=()=>{if(active?.model.id===model.id)viewer?.focusMageFace?.(mageFace.checked);};
 const asterius=el.querySelector('.asterius-rig-toggle'),legacyAsterius=el.querySelector('.asterius-legacy-toggle');if(asterius)asterius.onchange=()=>{if(asterius.checked)legacyAsterius.checked=false;selectCard(el,model,true);};if(legacyAsterius)legacyAsterius.onchange=()=>{if(legacyAsterius.checked)asterius.checked=false;selectCard(el,model,true);};
 const knightHand=el.querySelector('.knight-hand-toggle'),knightMotion=el.querySelector('.knight-motion-toggle');if(knightHand)knightHand.onchange=()=>{if(knightHand.checked)knightMotion.checked=false;const weapon=el.querySelector('.weapon-toggle');if(weapon)weapon.disabled=knightHand.checked;selectCard(el,model,true);};if(knightMotion)knightMotion.onchange=()=>{if(knightMotion.checked)knightHand.checked=false;const weapon=el.querySelector('.weapon-toggle');if(weapon)weapon.disabled=knightHand.checked;selectCard(el,model,true);};
 const toggle=el.querySelector('.weapon-toggle');if(toggle)toggle.onchange=()=>selectCard(el,model,true);const original=el.querySelector('.original-color-toggle');if(original)original.onchange=()=>selectCard(el,model,true);if(model.werewolfColor)el.querySelector('.model-meta').append(document.createElement('br'),document.createTextNode('Пробне природне забарвлення · без скелета та готових рухів · не додано до світу'));
 if(model.reviewPalette)el.querySelector('.model-meta').append(document.createElement('br'),document.createTextNode('Ігрове забарвлення · порівняйте з оригіналом перемикачем вище'));
 if(model.pilot)el.querySelector('.model-meta').append(document.createElement('br'),document.createTextNode('Пробний скелет · 22 суглоби · '+PILOT_HERO.clips.length+' анімацій · ще не ігровий герой'));
 if(integratedHeroes.has(model.body)){
  const note=document.createElement('small');note.className='wrist-verified';note.textContent='✓ Зап’ястя: корекцію перевірено (7 ігрових кліпів). Окреме полірування пальців і захвату триває.';
  el.querySelector('.model-meta').append(document.createElement('br'),note);
 }
 if(model.selectionReason)el.querySelector('.model-meta').append(document.createElement('br'),document.createTextNode(model.selectionReason));
 field.addEventListener('input',()=>{
  const text=field.value,old=readDraft(model.id),clip=el.querySelector('.clip'),status=el.querySelector('.draft-status');
  if(!text.trim()){status.textContent='Попереднє зауваження збережено. Порожнє поле не публікується.';return;}
  const closed=reviewsForModel(reviews,model).some(n=>n.draftId===old.id&&n.status!=='open');
  try{saveDraft(model.id,{...old,id:closed?crypto.randomUUID():old.id||crypto.randomUUID(),text,animation:active?.model.id===model.id?clip.selectedOptions[0]?.textContent||'':old.animation||'',variant:model.weaponGear?(el.querySelector('.weapon-toggle').checked?'Зі зброєю':'Без зброї'):old.variant||''});showNotes(el,model);scheduleSync();}
  catch(e){status.textContent='Не вдалося зберегти локально. Не закривайте сторінку.';}
 });
 field.addEventListener('blur',()=>{if(authToken)scheduleSync(100);});
 el.querySelector('.thumb').onclick=el.querySelector('.open-preview').onclick=()=>selectCard(el,model);
 el.querySelector('.clip').onchange=e=>{if(active?.model.id===model.id){if(!viewer.select(e.target.value))el.querySelector('.clip-status').textContent='Анімація недоступна';else el.querySelector('.clip-status').textContent=e.target.selectedOptions[0].textContent;}};
 el.querySelector('.pause-preview').onclick=e=>{if(active?.model.id!==model.id)return;const paused=e.target.textContent==='Пауза';viewer.pause(paused);e.target.textContent=paused?'Продовжити':'Пауза';};
 el.querySelector('.restart-preview').onclick=()=>{if(active?.model.id!==model.id)return;const id=el.querySelector('.clip').value;if(model.slime){closeViewer();selectCard(el,model);return;}viewer.select(id);};
 el.querySelector('.spin-preview').onclick=e=>{if(active?.model.id!==model.id)return;const on=e.target.getAttribute('aria-pressed')!=='true';viewer.spin(on);e.target.setAttribute('aria-pressed',String(on));};
 el.querySelector('.reset-preview').onclick=()=>{if(active?.model.id===model.id)viewer.reset();};
 el.querySelector('.speed-preview').onchange=e=>{if(active?.model.id===model.id)viewer.speed(e.target.value);};
 cards.set(model.id,{el,model,row});showNotes(el,model);return el;
}
function observe(row){
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);const el=e.target,id=el.dataset.modelId,card=cards.get(id);if(!card||card.el!==el)continue;(thumbCache.has(id)?Promise.resolve(thumbCache.get(id)):thumbnails.render(card.model,()=>el.isConnected)).then(url=>{if(!url||!el.isConnected)return;if(!thumbCache.has(id)){thumbCache.set(id,url);if(thumbCache.size>120)thumbCache.delete(thumbCache.keys().next().value);}const im=el.querySelector('.thumb img');im.src=url;im.hidden=false;el.querySelector('.thumb-placeholder').hidden=true;}).catch(()=>{if(el.isConnected)el.querySelector('.thumb-placeholder').textContent='3D · натисніть для перегляду';});}},{root:row,rootMargin:'0px 180px',threshold:.05});
 observers.push(observer);for(const el of row.querySelectorAll('.model-card'))observer.observe(el);return observer;
}
let rowObservers={};
function renderRow(which,list){const row=$('#'+which+'-row');if(active?.el.parentElement===row)closeViewer();rowObservers[which]?.disconnect();for(const [id,c] of cards)if(c.row===which)cards.delete(id);row.replaceChildren();for(const m of list)row.append(createCard(m,which));if(!list.length){const p=document.createElement('p');p.className='empty';p.textContent=which==='archive'?'У цій категорії поки немає доступних моделей.':'Немає збігів.';row.append(p);}rowObservers[which]=observe(row);$('#'+which+'-count').textContent='· '+list.length;}
const matches=m=>!search||[reviewedName(m),m.name,m.id,m.category,m.source,reviewRole(m)?.label,m.worldLocation,ROLE_LABELS[reviewRole(m)?.role],...(m.aliases||[])].some(v=>String(v||'').toLocaleLowerCase('uk').includes(search));
const roleMatches=m=>roleFilter==='all'||(roleFilter==='unreviewed'?!reviewRole(m):reviewRole(m)?.role===roleFilter);
function renderArchive(){renderRow('archive',imported.filter(m=>(showExcluded||!excludedReviewModel(m))&&(source==='all'||m.source===source)&&(category==='everything'||category==='all'&&m.category!=='Оточення'||m.category===category)&&roleMatches(m)&&matches(m)));}
function renderCurrent(){renderRow('current',current.filter(m=>(showExcluded||!excludedReviewModel(m))&&roleMatches(m)&&matches(m)));}
const filters=$('#source-filters');for(const s of ['all',...REVIEW_SOURCES]){const b=document.createElement('button');b.textContent=s==='all'?'Усі джерела':s;b.dataset.source=s;b.setAttribute('aria-pressed',String(s===source));b.onclick=()=>{source=s;for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.source===source));renderArchive();};filters.append(b);}
$('#review-role').onchange=e=>{roleFilter=e.target.value;renderCurrent();renderArchive();};
$('#show-excluded').onchange=e=>{showExcluded=e.target.checked;renderCurrent();renderArchive();};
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
 if(disposed)return;const allModels=results.flatMap(r=>r.models);imported=groupArchiveModels(allModels);const ok=results.filter(r=>!r.unavailable).length,errors=results.reduce((n,r)=>n+(r.errors||0),0);$('#archive-status').textContent='Доступно '+ok+' з '+REVIEW_GROUPS.length+' архівних груп · '+imported.length+' унікальних моделей · '+(allModels.length-imported.length)+' дублів об’єднано'+(errors?' · '+errors+' не вдалося імпортувати':'')+(ok<REVIEW_GROUPS.length?' · Решта ще імпортується або недоступна.':'');renderArchive();if(authToken)scheduleSync();
}
renderCurrent();renderArchive();void refreshReviews();void loadArchives();if(authToken)scheduleSync();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){void refreshReviews();void loadArchives();scheduleSync();}});
window.addEventListener('online',()=>scheduleSync(0));
window.addEventListener('pagehide',()=>{disposed=true;closeViewer();for(const o of observers)o.disconnect();thumbnails.dispose();},{once:true});
