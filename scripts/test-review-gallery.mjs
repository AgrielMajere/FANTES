import {HUNTER_PREVIEW} from '../src/hunter-preview.mjs';
import {APPRENTICE_PREVIEW} from '../src/apprentice-preview.mjs';
import {VIKING_PREVIEW} from '../src/viking-preview.mjs';
import {SORCERESS_PREVIEW} from '../src/sorceress-preview.mjs';
import {SAMURAI_PREVIEW} from '../src/samurai-preview.mjs';
import {ELF_WARRIOR_PREVIEW} from '../src/elf-warrior-preview.mjs';
import {GIANT_PREVIEW,GIANT_ENGINE_ACTIONS,GIANT_IMPACT} from '../src/giant-preview.mjs';
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {REVIEW_GROUPS} from '../src/review-sources.mjs';
import {REVIEW_HEROES,PILOT_HERO} from '../src/review-heroes.mjs';
import {REVIEW_DECISIONS} from '../src/review-decisions.mjs';
const root=resolve('dist'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.glb':'application/octet-stream','.wasm':'application/wasm','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const server=createServer(async(req,res)=>{try{let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(path!==root&&!path.startsWith(root+sep))throw Error('unsafe');if((await stat(path)).isDirectory())path=resolve(path,'index.html');res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(await readFile(path));}catch{res.writeHead(404);res.end('not found');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1200,height:900}}),errors=[];page.on('pageerror',e=>errors.push(String(e)));
const fake='models/0123456789abcdef0123.glb',glb=await readFile('dist/models/man.glb'),sample=REVIEW_GROUPS[0];
const issueBody='FANTES-MODEL-ID: game:man\nFANTES-REVIEW-ID: test-review\n\nАнімація: Walk\n\n### Зауваження\nПоправити руку';
const issueRows=[{number:111,title:'[FANTES-MODEL-REVIEW] Чоловік',body:issueBody,state:'closed',state_reason:'completed'}];let posts=0;
await page.route('https://api.github.com/user',r=>r.fulfill({json:{login:'review-test'}}));
await page.route('https://api.github.com/repos/AgrielMajere/FANTES/issues**',r=>{const req=r.request();if(req.method()==='POST'){posts++;const issue={...req.postDataJSON(),number:200+posts,state:'open'};issueRows.push(issue);return r.fulfill({json:issue});}if(req.method()==='PATCH'){const number=Number(req.url().split('/').pop());const issue=issueRows.find(x=>x.number===number);Object.assign(issue,req.postDataJSON());return r.fulfill({json:issue});}return r.fulfill({json:issueRows});});
await page.route('https://raw.githubusercontent.com/AgrielMajere/FANTES/**',async r=>{const u=r.request().url();if(u.endsWith('/manifest.json')){const g=REVIEW_GROUPS.find(g=>u.includes('/'+g.branch+'/'));return r.fulfill({json:{version:1,group:g,models:[{id:g.id+':test:original',name:g.id+' test model',variant:'original',path:fake,animations:[],skins:0,license:'CC0-1.0'},...(g.id==='grab3d-characters'?[{id:g.id+':test:rigged',name:g.id+' test model',variant:'rigged',path:fake,animations:[{name:'walk'}],skins:1,license:'CC0-1.0'}]:[])],errors:[]}});}return r.fulfill({body:glb,contentType:'application/octet-stream'});});
await page.addInitScript(()=>{if(!localStorage.getItem('fantes.test.seeded')){localStorage.setItem('fantes.test.seeded','1');localStorage.setItem('fantes.model-review.draft:game:woman',JSON.stringify({id:'existing-draft',text:'Старе зауваження'}));}});
try{
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=settings]').click();await page.locator('[data-action=model-review]').click();await page.waitForURL('**/review.html');
 await page.waitForSelector('#current-row .model-card');await page.waitForSelector('#archive-row .model-card');
 const counts=await page.evaluate(()=>({rows:document.querySelectorAll('.review-row').length,existing:document.querySelectorAll('#current-row .model-card').length,sources:[...document.querySelectorAll('[data-source]')].map(e=>e.textContent)}));
 if(counts.rows!==2||counts.existing<70||counts.sources.length!==5)throw Error('Gallery structure '+JSON.stringify(counts));
 if(await page.locator('[data-model-id="game:nm_mx_maria_w"],[data-model-id="game:nm_mx_paladin_w"]').count())throw Error('Legacy weapons duplicated');
 if(await page.locator('[data-model-id="game:nm_mx_maria"] .weapon-toggle,[data-model-id="game:nm_mx_paladin"] .weapon-toggle').count()!==2)throw Error('Modular weapon settings missing');
 if(await page.locator('[data-model-id="grab3d-characters:test:original"]').count()||await page.locator('[data-model-id="grab3d-characters:test:rigged"]').count()!==1)throw Error('Rigged model selection failed');
 if(await page.locator('[data-model-id="game:gen_berserker"]').count())throw Error('Rejected model remains active');
 await page.locator('#show-excluded').check();await page.locator('[data-model-id="game:gen_berserker"] .excluded-mark').waitFor({state:'attached'});
 await page.locator('#show-excluded').uncheck();if(await page.locator('[data-model-id="game:gen_berserker"]').count())throw Error('Rejected filter failed');
 console.log('PASS two horizontal rows, canonical bodies, rejected filter and best archive variants',counts);
 await page.locator('#review-search').fill('game:bones');
 if(await page.locator('#current-row [data-model-id="game:bones"]').count())throw Error('Retired base skeleton exposed');
 await page.locator('#show-excluded').check();
 {const card=page.locator('#current-row [data-model-id="game:bones"]');if(await card.count()!==1||await card.getAttribute('data-review-state')!=='applied'||!(await card.locator('.notes-list').innerText()).includes('Виконано'))throw Error('Retired skeleton archive decision missing');}
 await page.locator('#show-excluded').uncheck();
 for(const id of ['skeleton','skeleton_ar','minerghost','wraith','bone_knight']){await page.locator('#review-search').fill('game:monster:'+id);const card=page.locator('#current-row [data-model-id="game:monster:'+id+'"]');if(await card.count()!==1||await card.getAttribute('data-review-state')!=='applied')throw Error('Retained undead review missing '+id);}
 console.log('PASS rejected base skeleton archived and five retained undead cards visible');
 {const totals=Object.values(REVIEW_DECISIONS);const summary=await page.locator('#review-progress').innerText();if(!summary.includes('Зауваження: '+totals.length)||!summary.includes('Виконано: '+totals.filter(d=>d.state==='applied').length))throw Error('Live review progress '+summary);}
 await page.locator('#review-search').fill('Ганфаул');
 {const card=page.locator('#current-row [data-model-id="game:nm_mx_ganfaul"]');if(await card.count()!==1||await card.getAttribute('data-review-state')!=='applied'||!(await card.locator('.model-meta').innerText()).includes('Руїни мертвих')||!(await card.locator('.notes-list').innerText()).includes('Виконано'))throw Error('Ganfaul completion not visible in library');}
 console.log('PASS live review counts and Ganfaul completed card');
 await page.locator('#review-search').fill('nm_review_armored_knight');
 {
  const card=page.locator('#current-row [data-model-id="game:nm_review_armored_knight"]'),host=card.locator('.preview-host');
  await card.locator('.knight-hand-toggle').check();
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_armored_knight"] .preview-host')?.dataset;return d?.knightHandBones==='30'||!!d?.pilotError;},{},{timeout:120000});
  if(await host.getAttribute('data-pilot-error'))throw Error('Knight hand preview: '+await host.getAttribute('data-pilot-error'));
  for(const pose of ['Right:curl','Left:open','Left:curl','Right:open']){
   await card.locator('.clip').selectOption(pose);
   if(await host.getAttribute('data-knight-hand-pose')!==pose)throw Error('Hand pose selector '+pose);
  }
  if(await host.locator('canvas').count()!==1)throw Error('Hand preview canvas missing');
  await card.locator('.open-preview').click();
  console.log('PASS isolated knight hand preview with both wrists and curl comparison');
  await card.locator('.knight-motion-toggle').check();
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_armored_knight"] .preview-host')?.dataset;return d?.knightHandMotion==='30'||!!d?.pilotError;},{},{timeout:120000});
  if(await host.getAttribute('data-pilot-error'))throw Error('Knight motion preview: '+await host.getAttribute('data-pilot-error'));
  for(const pose of ['game:Walk','game:Run','game:Attack1H','game:Death'])await card.locator('.clip').selectOption(pose);
  await card.locator('.open-preview').click();
  console.log('PASS isolated knight finger rig during game animation selection');
 }
 await page.locator('#review-search').fill('nm_review_mint_dark_elf_warrior');
 {const card=page.locator('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"]'),host=card.locator('.preview-host');
  if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Pilot card or status missing');
  await card.locator('.open-preview').click({timeout:60000});
  await host.locator('canvas').waitFor({state:'visible',timeout:60000});
  await page.waitForFunction(()=>document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset.pilotBones==='22',{},{timeout:120000});
  if(await host.getAttribute('data-pilot-sockets')!=='3')throw Error('Pilot socket count');
  await card.locator('.pilot-sockets-toggle').check();if(await host.getAttribute('data-pilot-sockets-visible')!=='true')throw Error('Pilot socket toggle');
  await card.locator('.pilot-sockets-toggle').uncheck();if(await host.getAttribute('data-pilot-sockets-visible')!=='false')throw Error('Pilot socket hide');
  const select=card.locator('.clip');await select.locator('option').nth(PILOT_HERO.clips.length-1).waitFor({state:'attached',timeout:60000});
  const clips=await select.locator('option').allTextContents();if(clips.length!==PILOT_HERO.clips.length||PILOT_HERO.clips.some(n=>!clips.some(s=>s.startsWith(n+' ·'))))throw Error('Pilot clips '+clips);
  await select.selectOption({label:clips.find(s=>s.includes('PilotDeath'))});
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotClip==='PilotDeath'&&d.pilotFinished==='true';},{},{timeout:90000});
  await card.locator('.restart-preview').click();if(await host.getAttribute('data-pilot-finished')!=='false')throw Error('Pilot restart failed');
  await select.selectOption({label:clips.find(s=>s.includes('PilotWalk'))});if(await host.getAttribute('data-pilot-clip')!=='PilotWalk')throw Error('Pilot clip change failed');
  await card.locator('.pilot-engine-toggle').check();
  await page.waitForFunction(()=>document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset.pilotEngine==='ready',{},{timeout:120000});
  await select.locator('option[value="Attack1H"]').waitFor({state:'attached',timeout:60000});await select.selectOption('Attack1H');
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEngineAction==='Attack1H'&&d.pilotEngineHits==='1'&&d.pilotEngineCompleted==='1';},{},{timeout:90000});
  for(const action of ['Attack2H','Cheer','Spin']){await select.selectOption(action);await page.waitForFunction(action=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEngineAction===action&&d.pilotEngineCompleted==='1'&&d.pilotEngineHits===(action==='Cheer'?'0':'1');},action,{timeout:90000});}
  await select.selectOption('Death');await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEngineAction==='Death'&&d.pilotEngineDead==='true'&&d.pilotEngineCompleted==='1';},{},{timeout:90000});
  await select.selectOption('Walk');await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEngineAction==='Walk'&&d.pilotEngineDead==='false';},{},{timeout:90000});
  await card.locator('.pilot-engine-toggle').uncheck();await page.waitForFunction(()=>document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset.pilotBones==='22',{},{timeout:120000});
  await card.locator('.pilot-equipment-toggle').check();
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEquipment==='ready'||!!d?.pilotError;},{},{timeout:120000});
  if(await host.getAttribute('data-pilot-error'))throw Error('Equipment preview: '+await host.getAttribute('data-pilot-error'));
  const right=Number(await host.getAttribute('data-pilot-right-length')),left=Number(await host.getAttribute('data-pilot-left-length'));
  if(!(right>.5&&left>.6))throw Error('Separated blade lengths');
  await select.selectOption({label:clips.find(s=>s.includes('PilotWalk'))});
  await card.locator('.pilot-right-blade').selectOption('short');
  await card.locator('.pilot-left-blade').selectOption('long');
  if(Math.abs(Number(await host.getAttribute('data-pilot-right-length'))/right-.8)>1e-5||Math.abs(Number(await host.getAttribute('data-pilot-left-length'))/left-1.2)>1e-5||await host.getAttribute('data-pilot-clip')!=='PilotWalk')throw Error('Independent blade change');
  await card.locator('.pilot-right-blade').selectOption('hidden');if(await host.getAttribute('data-pilot-right-blade')!=='hidden'||await host.getAttribute('data-pilot-left-blade')!=='long')throw Error('Independent blade removal');
  await card.locator('.pilot-right-blade').selectOption('original');await card.locator('.pilot-left-blade').selectOption('original');
  await card.locator('.pilot-engine-toggle').check();
  await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return (d?.pilotEngine==='ready'&&d?.pilotEquipment==='ready')||!!d?.pilotError;},{},{timeout:120000});
  if(await host.getAttribute('data-pilot-error'))throw Error('Equipment combat: '+await host.getAttribute('data-pilot-error'));
  await card.locator('.pilot-right-blade').selectOption('long');await card.locator('.pilot-left-blade').selectOption('short');
  await select.selectOption('Attack1H');await page.waitForFunction(()=>{const d=document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset;return d?.pilotEngineAction==='Attack1H'&&d.pilotEngineHits==='1'&&d.pilotEngineCompleted==='1';},{},{timeout:90000});
  if(await host.getAttribute('data-pilot-right-blade')!=='long'||await host.getAttribute('data-pilot-left-blade')!=='short')throw Error('Blade selection changed during combat');
  await card.locator('.pilot-engine-toggle').uncheck();await card.locator('.pilot-equipment-toggle').uncheck();
  await page.waitForFunction(()=>document.querySelector('#current-row [data-model-id="game:nm_review_mint_dark_elf_warrior"] .preview-host')?.dataset.pilotBones==='22',{},{timeout:120000});
  await card.locator('.open-preview').click({timeout:60000});
 }
 console.log('PASS pilot independent blade length selection and removal without resetting walk');
 console.log('PASS pilot engine attack callback, death and reset to walk');
 console.log('PASS exact dark elf pilot 22 bones, nine clips, one-shot death, restart and walk');
 await page.locator('#review-search').fill('nm_review_elf_warrior_cc');
 {const card=page.locator('#current-row [data-model-id="game:nm_review_elf_warrior_cc"]'),host=card.locator('.preview-host');
  if(await card.count()!==1)throw Error('Recolored elf card missing');
  await card.locator('.open-preview').click({timeout:60000});
  await page.waitForFunction(()=>{const h=document.querySelector('#current-row [data-model-id="game:nm_review_elf_warrior_cc"] .preview-host');return h?.dataset.paletteMode==='game'&&Number(h.dataset.paletteMaterials)>0;},{},{timeout:120000});
  if(await card.locator('.original-color-toggle').count())throw Error('Obsolete palette comparison');
  await card.locator('.open-preview').click({timeout:60000});
 }
 console.log('PASS selected game palette on exact elf model');
 for(const [id,name,place] of [['nm_review_boxer','Боєць Остап','Брама Випробувань'],['nm_review_cyberpunk_character','Кіборг Пайк','Місто Шляху'],['nm_review_cyborg','Кіборг Бені','Залізний Кряж'],['nm_review_dragonkin','Ящеролюд Сарек','Пухнасті Пагорби']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.card-title').innerText()).includes(name)||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated NPC search/status '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['nm_review_skeleton_warrior','Скелет-воїн','Руїни мертвих'],['nm_review_forest_troll','Лісовий троль','Темний ліс']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated creature gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['review_spartan_helmet','Спартанський шолом','Кузня Назара'],['relic_flural_dragon_egg','Яйце квіткового дракона','міняйло Фіра']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated item gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['nm_prop_shop_trolley','Торговий візок','Крамниця Ореста'],['nm_prop_forge_trolley','Вантажний візок','Сонячний молот'],['nm_prop_orchid','Орхідея','Ательє Миросі']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated decor gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name] of [['nm_review_astronaut_in_spacesuit','Космонавт Оріон'],['nm_review_space_marine','Космонавт Астер']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Міжсвітовий розлом')||await card.getAttribute('data-review-state')!=='applied')throw Error('Rift gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const {id,name} of REVIEW_HEROES){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Створення персонажа')||await card.getAttribute('data-review-state')!=='applied'||!(await card.locator('.wrist-verified').innerText()).includes('Зап’ястя: корекцію перевірено'))throw Error('Integrated hero gallery '+id);await card.locator('.open-preview').click();await card.locator('.clip option[value="game:Attack1H"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:Attack1H');if(!(await card.locator('.clip-status').innerText()).includes('Attack1H'))throw Error('Hero attack preview '+id);for(const clip of ['Walk','Run','Slash','Hit','Death']){await card.locator('.clip option[value="game:'+clip+'"]').waitFor({state:'attached',timeout:60000});await card.locator('.clip').selectOption('game:'+clip);if(!(await card.locator('.clip-status').innerText()).includes(clip))throw Error('Hero clip '+id+' '+clip);}}
 await page.locator('#review-search').fill('Друїд');{const card=page.locator('#current-row [data-model-id="game:nm_druid"]');await card.locator('.open-preview').click();await card.locator('.preview-host[data-fitted-hands="2"][data-fitted-digits="10"]').waitFor({state:'visible',timeout:180000});for(const clip of ['Idle','Walk','Run','Cast','Attack2H']){await card.locator('.clip option[value="game:'+clip+'"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:'+clip);if(!(await card.locator('.clip-status').innerText()).includes(clip))throw Error('Druid clip '+clip);}await card.locator('.open-preview').click();console.log('PASS Druid real model with two articulated hands and locomotion/combat clips');}
 await page.locator('#review-search').fill('Бойова маріонетка');{const card=page.locator('#current-row [data-model-id="game:nm_review_puppet"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Призов маріонетки')||await card.getAttribute('data-review-state')!=='applied')throw Error('Summon gallery location');await card.locator('.open-preview').click();await card.locator('.clip option[value="game:Punch"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:Punch');if(!(await card.locator('.clip-status').innerText()).includes('Punch'))throw Error('Puppet attack preview');}
 await page.locator('#review-search').fill('Трофейна голова дракона');{const card=page.locator('#current-row [data-model-id="game:nm_review_dragon_trophy"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Оселя лицаря Дреяра')||await card.getAttribute('data-review-state')!=='applied')throw Error('Dragon trophy gallery location');}
 for(const [id,name] of [['nm_review_lapland_elf_girl','Ельфійка Лапландії'],['nm_review_lapland_elf','Ельф Лапландії'],['nm_review_mrs_claus','Місіс Клаус'],['nm_review_santa_claus','Санта-Клаус']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Залізний Кряж')||await card.getAttribute('data-review-state')!=='applied')throw Error('Lapland NPC gallery '+id);}
 for(const [id,name] of [['nm_review_north_king','Король півночі Ейрік'],['nm_review_desert_queen','Цариця пустелі Нефіра']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Пантеону')||await card.getAttribute('data-review-state')!=='applied')throw Error('Royal guest gallery '+id);}
 for(const [id,name,place] of [['nm_review_santa_workshop','Санта-Клаус у сорочці','Залізний Кряж'],['nm_prop_nfoodia_orchid','Королівська орхідея','NFoodia']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('New reviewed asset gallery '+id);}
 for(const [id,name,place] of [['nm_review_cragle','Крагл','Покинуті шахти'],['nm_review_prowler_dragon','Дракон-мисливець','Лісова Гавань']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Ambient animal gallery '+id);}
 for(const [id,name,place] of [["nm_review_pharaoh","Фараон Аменхет","Сонцеград"],["nm_review_veteran_king","Король Марк Валерій","Сонцеград"],["nm_review_dwarf_king_visitor","Король гномів Торгрим","Залізний Кряж"]]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Visiting ruler gallery '+id);}
 for(const [id,name] of [["nm_review_farm_chicken","Руда курка"],["nm_review_farm_cow","Голштинська корова"],["nm_review_farm_pig","Свиня"],["nm_review_farm_sheep","Вівця суффолькська"]]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Вербівка')||await card.getAttribute('data-review-state')!=='applied')throw Error('Farm animal gallery '+id);}
 await page.locator('#review-search').fill('П’яний троль');{const card=page.locator('#current-row [data-model-id="game:nm_building_drunk_troll"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Сонцеград')||await card.getAttribute('data-review-state')!=='applied')throw Error('Drunk Troll gallery');}
 for(const [id,name] of [['nm_review_water_elemental','Елементаль води'],['nm_review_fire_elemental','Елементаль вогню']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||await card.getAttribute('data-review-state')!=='applied')throw Error('Elemental gallery '+id);}
 for(const [id,name] of [['nm_review_ancient_sentinel','Голем давньої цивілізації'],['nm_review_rock_sentinel','Кам’яний вартовий']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||await card.getAttribute('data-review-state')!=='applied')throw Error('Dormant sentinel gallery '+id);}
 await page.locator('#review-search').fill('Орк-списник Гаррук');{const card=page.locator('#current-row [data-model-id="game:nm_review_orc_spear_guard"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Пухнасті Пагорби')||await card.getAttribute('data-review-state')!=='applied')throw Error('Orc guard gallery');}
 await page.locator('#review-search').fill('Маска Хання');{const card=page.locator('#current-row [data-model-id="game:nm_review_hannya_mask"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Вісник вторгнення демонів')||await card.getAttribute('data-review-state')!=='applied')throw Error('Hannya gallery location');}
 await page.locator('#review-search').fill('Ельф-маг');{
 const card=page.locator('#current-row [data-model-id="game:nm_review_mint_elf_mage_character"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Elf mage preview card');
 await card.locator('.open-preview').click();
 const host=card.locator('.preview-host');
 await page.waitForFunction(()=>{const d=document.querySelector('[data-model-id="game:nm_review_mint_elf_mage_character"] .preview-host')?.dataset;return d?.elfMageBones==='22'||!!d?.pilotError;},{},{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Elf mage preview '+await host.getAttribute('data-pilot-error'));
 const opts=await card.locator('.clip option').allTextContents();
 if(opts.length!==7)throw Error('Elf mage clip count '+opts);
 await card.locator('.mage-face-toggle').check();
 if(await host.getAttribute('data-elf-mage-face')!=='true')throw Error('Mage portrait focus');
 await card.locator('.mage-face-toggle').uncheck();
 if(await host.getAttribute('data-elf-mage-face')!=='false')throw Error('Mage full body focus');
 for(const name of ['MageIdle','MageWalk','MageRun','MageCast','MageCastLong','MageHit','PilotDeath']){
  const index=opts.findIndex(x=>x.startsWith(name+' ·'));if(index<0)throw Error('Missing mage clip '+name);
  await card.locator('.clip').selectOption(String(index));if(await host.getAttribute('data-elf-mage-clip')!==name)throw Error('Mage selection '+name);
 }
 if(await card.locator('.mage-original-toggle').count())throw Error('Removed mage comparison still visible');
 await card.locator('.open-preview').click();
 console.log('PASS 22-joint elf mage isolated preview, seven animations');
 }
 await page.locator('#review-search').fill('Велетень із палицею');{
 const card=page.locator('#current-row [data-model-id="game:'+GIANT_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Giant preview card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.giantBones==='22'||!!d?.pilotError;},GIANT_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Giant preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==7)throw Error('Giant clip count');
 for(const name of GIANT_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing giant '+name);await select.selectOption(String(i));if(await host.getAttribute('data-giant-clip')!==name)throw Error('Giant clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.giantClip==='PilotDeath'&&d.giantFinished==='true';},GIANT_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-giant-finished')!=='false')throw Error('Giant death restart');
 if(await card.locator('.giant-original-toggle').count())throw Error('Removed giant comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS giant isolated 22-joint preview, seven clips, one-shot death, restart');
 }
 await page.locator('#review-search').fill('Ельфійка-воїтелька');{
 const card=page.locator('#current-row [data-model-id="game:'+ELF_WARRIOR_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Elf warrior diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.elfWarriorBones==='22'||!!d?.pilotError;},ELF_WARRIOR_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Elf warrior preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==7)throw Error('Elf warrior clip count');
 for(const name of ELF_WARRIOR_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing elf warrior '+name);await select.selectOption(String(i));if(await host.getAttribute('data-elf-warrior-clip')!==name)throw Error('Elf warrior clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.elfWarriorClip==='PilotDeath'&&d.elfWarriorFinished==='true';},ELF_WARRIOR_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-elf-warrior-finished')!=='false')throw Error('Elf warrior restart');
 if(await card.locator('.warrior-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS elf warrior diagnostic gallery, seven clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Самурайка');{
 const card=page.locator('#current-row [data-model-id="game:'+SAMURAI_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Samurai diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.samuraiBones==='22'||!!d?.pilotError;},SAMURAI_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Samurai preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==SAMURAI_PREVIEW.clips.length)throw Error('Samurai clip count');
 for(const name of SAMURAI_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing samurai '+name);await select.selectOption(String(i));if(await host.getAttribute('data-samurai-clip')!==name)throw Error('Samurai clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.samuraiClip==='PilotDeath'&&d.samuraiFinished==='true';},SAMURAI_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-samurai-finished')!=='false')throw Error('Samurai restart');
 for(const name of ['SamuraiCry','SamuraiSpin']){
  const i=opts.findIndex(s=>s.startsWith(name+' ·'));await select.selectOption(String(i));
  await page.waitForFunction(({id,name})=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.samuraiClip===name&&d.samuraiFinished==='true';},{id:SAMURAI_PREVIEW.body,name},{timeout:90000});
  await card.locator('.restart-preview').click();if(await host.getAttribute('data-samurai-finished')!=='false')throw Error('Samurai skill replay '+name);
 }

 if(await card.locator('.samurai-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS samurai diagnostic gallery, nine clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Чаклунка');{
 const card=page.locator('#current-row [data-model-id="game:'+SORCERESS_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Sorceress diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.sorceressBones==='22'||!!d?.pilotError;},SORCERESS_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Sorceress preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==7)throw Error('Sorceress clip count');
 for(const name of SORCERESS_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing sorceress '+name);await select.selectOption(String(i));if(await host.getAttribute('data-sorceress-clip')!==name)throw Error('Sorceress clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.sorceressClip==='PilotDeath'&&d.sorceressFinished==='true';},SORCERESS_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-sorceress-finished')!=='false')throw Error('Sorceress restart');
 if(await card.locator('.sorceress-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS sorceress diagnostic gallery, seven clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Вікінгка');{
 const card=page.locator('#current-row [data-model-id="game:'+VIKING_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Viking diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.vikingBones==='22'||!!d?.pilotError;},VIKING_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Viking preview '+await host.getAttribute('data-pilot-error'));
 if(await host.getAttribute('data-viking-weapon-parts')!=='2')throw Error('Missing fitted Viking weapon components');
 const opts=await select.locator('option').allTextContents();if(opts.length!==VIKING_PREVIEW.clips.length)throw Error('Viking clip count');
 for(const name of VIKING_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing viking '+name);await select.selectOption(String(i));if(await host.getAttribute('data-viking-clip')!==name)throw Error('Viking clip selection '+name);if(['VikingWalk','VikingRun'].includes(name))await page.waitForFunction(id=>Number(document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset.vikingCapeWeight)>.2,VIKING_PREVIEW.body,{timeout:30000});else if(name==='VikingStrike')await page.waitForFunction(id=>Number(document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset.vikingCapeWeight)<.001,VIKING_PREVIEW.body,{timeout:30000});}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.vikingClip==='PilotDeath'&&d.vikingFinished==='true';},VIKING_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-viking-finished')!=='false')throw Error('Viking restart');
 const spinIndex=opts.findIndex(s=>s.startsWith('VikingSpin ·'));
 await select.selectOption(String(spinIndex));
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.vikingClip==='VikingSpin'&&d.vikingFinished==='true';},VIKING_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-viking-finished')!=='false')throw Error('Viking whirlwind replay');
 if(await card.locator('.viking-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS viking diagnostic gallery, eight clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Мисливець на вампірів');{
 const card=page.locator('#current-row [data-model-id="game:'+HUNTER_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Hunter diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.hunterBones==='22'||!!d?.pilotError;},HUNTER_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Hunter preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==7)throw Error('Hunter clip count');
 for(const name of HUNTER_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing hunter '+name);await select.selectOption(String(i));if(await host.getAttribute('data-hunter-clip')!==name)throw Error('Hunter clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.hunterClip==='PilotDeath'&&d.hunterFinished==='true';},HUNTER_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-hunter-finished')!=='false')throw Error('Hunter restart');
 if(await card.locator('.hunter-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS hunter diagnostic gallery, seven clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Учень чарівника');{
 const card=page.locator('#current-row [data-model-id="game:'+APPRENTICE_PREVIEW.body+'"]');
 if(await card.count()!==1||await card.getAttribute('data-review-state')!=='partial')throw Error('Apprentice diagnostic card');
 await card.locator('.open-preview').click();const host=card.locator('.preview-host'),select=card.locator('.clip');
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.apprenticeBones==='22'||!!d?.pilotError;},APPRENTICE_PREVIEW.body,{timeout:120000});
 if(await host.getAttribute('data-pilot-error'))throw Error('Apprentice preview '+await host.getAttribute('data-pilot-error'));
 const opts=await select.locator('option').allTextContents();if(opts.length!==7)throw Error('Apprentice clip count');
 for(const name of APPRENTICE_PREVIEW.clips){const i=opts.findIndex(s=>s.startsWith(name+' ·'));if(i<0)throw Error('Missing apprentice '+name);await select.selectOption(String(i));if(await host.getAttribute('data-apprentice-clip')!==name)throw Error('Apprentice clip selection '+name);}
 await page.waitForFunction(id=>{const d=document.querySelector('[data-model-id="game:'+id+'"] .preview-host')?.dataset;return d?.apprenticeClip==='PilotDeath'&&d.apprenticeFinished==='true';},APPRENTICE_PREVIEW.body,{timeout:90000});
 await card.locator('.restart-preview').click();if(await host.getAttribute('data-apprentice-finished')!=='false')throw Error('Apprentice restart');
 if(await card.locator('.apprentice-original-toggle').count())throw Error('Removed warrior comparison still visible');
 await card.locator('.open-preview').click();console.log('PASS apprentice diagnostic gallery, seven clips, one-shot death, replay');
 }
 await page.locator('#review-search').fill('Астерій');{
 const card=page.locator('#current-row [data-model-id="game:nm_review_mint_minotaur_creature"]');
 if(await card.count()!==1)throw Error('Asterius card missing');
 await card.locator('.open-preview').click();
 for(const name of ['Attack1H','Slam','Death']){await card.locator('.clip option[value="game:'+name+'"]').waitFor({state:'attached',timeout:120000});await card.locator('.clip').selectOption('game:'+name);if(!(await card.locator('.clip-status').innerText()).includes(name))throw Error('Asterius preview '+name);}
 console.log('PASS Asterius selectable heavy slam');
 if(await card.locator('.asterius-rig-toggle,.asterius-legacy-toggle').count())throw Error('Obsolete Asterius comparison');
 await card.locator('.open-preview').click();

 }
 await page.locator('#review-search').fill('Статуя мінотавра');{const card=page.locator('#current-row [data-model-id="game:nm_statue_labyrinth_minotaur"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Вхід до Лабіринту мінотавра')||await card.getAttribute('data-review-state')!=='applied')throw Error('Labyrinth statue gallery location');}
 await page.locator('#review-search').fill('');
 console.log('PASS integrated NPC, monster, item, hero, summon, event and decor gallery names, locations and review states');
 if(await page.locator('[data-model-id="sketchfab-curated:e662a834e5fb4b65ad4f8194f8af515b:model"]').count())throw Error('Unused railway module should be excluded');
 const first=page.locator('[data-model-id="game:man"]');
 await first.locator('.note.done').or(first.locator('.note.backup')).first().waitFor({state:'attached'});
 await first.locator('.open-preview').click();await page.waitForFunction(()=>document.querySelector('[data-model-id="game:man"] .clip option')!==null,{},{timeout:180000});
 await first.locator('.clip').selectOption('game:Walk');
 await page.waitForFunction(()=>document.querySelector('[data-model-id="game:man"] .clip-status')?.textContent.includes('Walk'));
 await first.locator('.note.done').filter({hasText:'Поправити руку'}).waitFor({state:'visible'});if(!(await first.locator('.note.done').filter({hasText:'Поправити руку'}).innerText()).includes('Поправити руку'))throw Error('Closed review not shown');
 await first.locator('textarea').fill('Виправити положення пальців');
 await first.locator('.note.local').waitFor({state:'visible'});await page.reload();
 await page.waitForFunction(()=>document.querySelector('[data-model-id="game:man"] textarea')?.value==='Виправити положення пальців');
 await page.locator('#connect-review').click();await page.locator('#review-token').fill('test-token-only');await page.locator('#auth-connect').click();
 await page.waitForFunction(()=>document.querySelector('#review-sync')?.textContent.includes('Усі заповнені'),{},{timeout:60000});
 if(posts!==2)throw Error('Expected two nonempty drafts, got '+posts);
 if(!issueRows.some(x=>x.body.includes('Старе зауваження'))||!issueRows.some(x=>x.body.includes('Виправити положення пальців')))throw Error('Migration failed');
 if(await first.locator('textarea').inputValue()!=='Виправити положення пальців')throw Error('Editor was cleared');
 await page.reload();await page.waitForFunction(()=>document.querySelector('#review-sync')?.textContent.includes('Усі заповнені'),{},{timeout:60000});
 if(posts!==2)throw Error('Duplicate issue after reload');
 console.log('PASS existing drafts, automatic sync, preserved editor and no duplicate issues');
 await page.locator('[data-source="Mint"]').click();await page.waitForFunction(()=>document.querySelectorAll('#archive-row .model-card').length===2);
 await page.locator('#archive-row .open-preview').first().click();await page.waitForFunction(()=>document.querySelector('#archive-row .model-card.active .loading')?.hidden,{},{timeout:180000});
 if((await page.locator('#archive-row .model-card.active .clip-status').innerText()).includes('Помилка'))throw Error('Archive viewer failed');
 console.log('PASS archive filter and actual GLB rendering');
 // The giant must be visible in creation preview without unlocking persistence.
 await page.goto('http://127.0.0.1:'+server.address().port+'/');
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('[data-action=hero-candidate][data-model="'+GIANT_PREVIEW.body+'"]').click({timeout:60000});
 const giantSelect=page.getByRole('combobox',{name:'Пробна анімація велетня'});
 await page.waitForFunction(()=>document.querySelector('.hero-viewer')?.dataset.pilotEngine==='ready',{},{timeout:120000});
 await page.locator('#hero-name').fill('Giant preview audit');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Giant was unlocked prematurely');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count())throw Error('Obsolete giant original control');
 const host=page.locator('.hero-viewer');
 if((await giantSelect.locator('option').allTextContents()).join(',')!==GIANT_ENGINE_ACTIONS.join(','))throw Error('Giant native action mapping');
 for(const name of ['Attack1H','Attack2H','Hit','Death']){
  await giantSelect.selectOption(name);
  await page.waitForFunction(name=>{const d=document.querySelector('.hero-viewer')?.dataset;return d?.pilotEngineAction===name&&d.pilotEngineCompleted==='1';},name,{timeout:90000});
  if(await host.getAttribute('data-pilot-engine-hits')!==(GIANT_IMPACT[name]!=null?'1':'0'))throw Error('Giant impact count '+name);
  if(GIANT_IMPACT[name]!=null&&Math.abs(Number(await host.getAttribute('data-pilot-engine-impact-fraction'))-GIANT_IMPACT[name])>.06)throw Error('Giant impact timing '+name);
  if(await host.getAttribute('data-pilot-engine-dead')!==(name==='Death'?'true':'false'))throw Error('Giant death state');
  if(GIANT_IMPACT[name]!=null){
   const c=JSON.parse(await host.getAttribute('data-giant-club-audit'));
   if(!c?.impact||!c.impact.center.every(Number.isFinite)||!(c.impact.radius>0)||!(c.travel>.01)||!c.nearContact||c.farContact)throw Error('Giant club motion audit '+JSON.stringify(c));
   const r=c.trial;
   if(!r||r.samples<1||r.contacts<1||r.damage!==25*r.contacts||r.duplicateDamage||r.farHp!==100||!r.range||!Object.values(r.range).every(Number.isFinite)||r.targetCount!==892)throw Error('Giant fixed dummy damage audit '+JSON.stringify(r));
   console.log('GIANT CLUB CONTACT',name,JSON.stringify(c));
  }
 }
 await giantSelect.selectOption('Walk');
 if(await host.getAttribute('data-pilot-engine-dead')!=='false')throw Error('Giant corpse reset');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Giant unlocked after native controller');
 console.log('PASS giant creation preview, native combat timing, callbacks, death reset and locked gameplay');
 await page.locator('[data-action=hero-candidate][data-model="'+ELF_WARRIOR_PREVIEW.body+'"]').click({timeout:60000});
 const warriorSelect=page.getByRole('combobox',{name:'Пробна анімація ельфійки'});
 await warriorSelect.locator('option').nth(6).waitFor({state:'attached',timeout:120000});
 if((await warriorSelect.locator('option').allTextContents()).join(',')!==ELF_WARRIOR_PREVIEW.clips.join(','))throw Error('Elf warrior creation clip mapping');
 await page.locator('#hero-name').fill('Elf warrior preview audit');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Elf warrior unlocked prematurely');
 for(const name of ELF_WARRIOR_PREVIEW.clips)await warriorSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-elf-warrior-finished')!=='false')throw Error('Elf warrior death replay');
 await warriorSelect.selectOption({label:'ElfWarriorSlash'});
 const slow=page.getByRole('button',{name:'Уповільнити рух ельфійки'});
 await slow.click({timeout:60000});
 if(await host.getAttribute('data-elf-warrior-speed')!=='0.5'||await slow.getAttribute('aria-pressed')!=='true')throw Error('Elf warrior slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||!await page.locator('#create-submit').isDisabled())throw Error('Elf warrior comparison or lock failed');
 await slow.click({timeout:60000});
 if(await host.getAttribute('data-elf-warrior-speed')!=='1')throw Error('Elf warrior normal speed restore');
 console.log('PASS elf warrior creation preview, seven clips, slow motion, replay and locked gameplay');
 await page.locator('[data-action=hero-candidate][data-model="'+SAMURAI_PREVIEW.body+'"]').click({timeout:60000});
 const samuraiSelect=page.getByRole('combobox',{name:'Пробна анімація самурайки'});
 await samuraiSelect.locator('option').nth(SAMURAI_PREVIEW.clips.length-1).waitFor({state:'attached',timeout:120000});
 if((await samuraiSelect.locator('option').allTextContents()).join(',')!==SAMURAI_PREVIEW.clips.join(','))throw Error('Samurai creation clip mapping');
 await page.locator('#hero-name').fill('Samurai preview audit');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Samurai unlocked prematurely');
 for(const name of SAMURAI_PREVIEW.clips)await samuraiSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-samurai-finished')!=='false')throw Error('Samurai death replay');
 await samuraiSelect.selectOption({label:'SamuraiSlash'});
 const samuraiSlow=page.getByRole('button',{name:'Уповільнити рух самурайки'});
 await samuraiSlow.click({timeout:60000});
 if(await host.getAttribute('data-samurai-speed')!=='0.5'||await samuraiSlow.getAttribute('aria-pressed')!=='true')throw Error('Samurai slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||!await page.locator('#create-submit').isDisabled())throw Error('Samurai comparison or lock failed');
 await samuraiSlow.click({timeout:60000});
 if(await host.getAttribute('data-samurai-speed')!=='1')throw Error('Samurai normal speed restore');
 console.log('PASS samurai creation preview, nine clips, slow motion, replay and locked gameplay');
 await page.locator('[data-action=model][data-model="'+SORCERESS_PREVIEW.body+'"]').click({timeout:60000});
 const sorceressSelect=page.getByRole('combobox',{name:'Пробна анімація чаклунки'});
 await sorceressSelect.locator('option').nth(6).waitFor({state:'attached',timeout:120000});
 if((await sorceressSelect.locator('option').allTextContents()).join(',')!==SORCERESS_PREVIEW.clips.join(','))throw Error('Sorceress creation clip mapping');
 await page.locator('#hero-name').fill('Sorceress preview audit');
 if(await page.locator('#create-submit').isDisabled()||await page.locator('#combat-class').inputValue()!=='thinker')throw Error('Sorceress mage selection');
 for(const name of SORCERESS_PREVIEW.clips)await sorceressSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-sorceress-finished')!=='false')throw Error('Sorceress death replay');
 await sorceressSelect.selectOption({label:'SorceressCast'});
 const sorceressSlow=page.getByRole('button',{name:'Уповільнити рух чаклунки'});
 await sorceressSlow.click({timeout:60000});
 if(await host.getAttribute('data-sorceress-speed')!=='0.5'||await sorceressSlow.getAttribute('aria-pressed')!=='true')throw Error('Sorceress slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||await page.locator('#create-submit').isDisabled())throw Error('Sorceress comparison or playable state failed');
 await sorceressSlow.click({timeout:60000});
 if(await host.getAttribute('data-sorceress-speed')!=='1')throw Error('Sorceress normal speed restore');
 await page.locator('#combat-class').selectOption('strongman');if(!await page.locator('#create-submit').isDisabled())throw Error('Sorceress incompatible class accepted');await page.locator('#combat-class').selectOption('thinker');
 console.log('PASS sorceress creation preview, seven clips, slow motion, replay and mage-only selection');
 await page.locator('[data-action=hero-candidate][data-model="'+VIKING_PREVIEW.body+'"]').click({timeout:60000});
 const vikingSelect=page.getByRole('combobox',{name:'Пробна анімація вікінгки'});
 await vikingSelect.locator('option').nth(VIKING_PREVIEW.clips.length-1).waitFor({state:'attached',timeout:120000});
 if((await vikingSelect.locator('option').allTextContents()).join(',')!==VIKING_PREVIEW.clips.join(','))throw Error('Viking creation clip mapping');
 await page.locator('#hero-name').fill('Viking preview audit');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Viking unlocked prematurely');
 for(const name of VIKING_PREVIEW.clips)await vikingSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-viking-finished')!=='false')throw Error('Viking death replay');
 await vikingSelect.selectOption({label:'VikingStrike'});
 const vikingSlow=page.getByRole('button',{name:'Уповільнити рух вікінгки'});
 await vikingSlow.click({timeout:60000});
 if(await host.getAttribute('data-viking-speed')!=='0.5'||await vikingSlow.getAttribute('aria-pressed')!=='true')throw Error('Viking slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||!await page.locator('#create-submit').isDisabled())throw Error('Viking comparison or lock failed');
 await vikingSlow.click({timeout:60000});
 if(await host.getAttribute('data-viking-speed')!=='1')throw Error('Viking normal speed restore');
 console.log('PASS viking creation preview, eight clips, slow motion, replay and locked gameplay');
 await page.locator('[data-action=hero-candidate][data-model="'+HUNTER_PREVIEW.body+'"]').click({timeout:60000});
 const hunterSelect=page.getByRole('combobox',{name:'Пробна анімація мисливця на вампірів'});
 await hunterSelect.locator('option').nth(6).waitFor({state:'attached',timeout:120000});
 if((await hunterSelect.locator('option').allTextContents()).join(',')!==HUNTER_PREVIEW.clips.join(','))throw Error('Hunter creation clip mapping');
 await page.locator('#hero-name').fill('Hunter preview audit');
 if(!await page.locator('#create-submit').isDisabled())throw Error('Hunter unlocked prematurely');
 for(const name of HUNTER_PREVIEW.clips)await hunterSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-hunter-finished')!=='false')throw Error('Hunter death replay');
 await hunterSelect.selectOption({label:'HunterAim'});
 const hunterSlow=page.getByRole('button',{name:'Уповільнити рух мисливця на вампірів'});
 await hunterSlow.click({timeout:60000});
 if(await host.getAttribute('data-hunter-speed')!=='0.5'||await hunterSlow.getAttribute('aria-pressed')!=='true')throw Error('Hunter slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||!await page.locator('#create-submit').isDisabled())throw Error('Hunter comparison or lock failed');
 await hunterSlow.click({timeout:60000});
 if(await host.getAttribute('data-hunter-speed')!=='1')throw Error('Hunter normal speed restore');
 console.log('PASS hunter creation preview, seven clips, slow motion, replay and locked gameplay');
 await page.locator('[data-action=model][data-model="'+APPRENTICE_PREVIEW.body+'"]').click({timeout:60000});
 const apprenticeSelect=page.getByRole('combobox',{name:'Пробна анімація учня чарівника'});
 await apprenticeSelect.locator('option').nth(6).waitFor({state:'attached',timeout:120000});
 if((await apprenticeSelect.locator('option').allTextContents()).join(',')!==APPRENTICE_PREVIEW.clips.join(','))throw Error('Apprentice creation clip mapping');
 await page.locator('#hero-name').fill('Apprentice preview audit');
 if(await page.locator('#create-submit').isDisabled()||await page.locator('#combat-class').inputValue()!=='thinker'||await page.locator('[data-action=hero-candidate][data-model="'+APPRENTICE_PREVIEW.body+'"]').count())throw Error('Apprentice playable magic class missing');
 for(const name of APPRENTICE_PREVIEW.clips)await apprenticeSelect.selectOption({label:name});
 await page.getByRole('button',{name:'Повторити рух',exact:true}).click({timeout:60000});
 if(await host.getAttribute('data-apprentice-finished')!=='false')throw Error('Apprentice death replay');
 await apprenticeSelect.selectOption({label:'ApprenticeCast'});
 const apprenticeSlow=page.getByRole('button',{name:'Уповільнити рух учня чарівника'});
 await apprenticeSlow.click({timeout:60000});
 if(await host.getAttribute('data-apprentice-speed')!=='0.5'||await apprenticeSlow.getAttribute('aria-pressed')!=='true')throw Error('Apprentice slow motion');
 if(await page.getByRole('button',{name:'Оригінал',exact:true}).count()||await page.locator('#create-submit').isDisabled())throw Error('Apprentice comparison or playable state failed');
 await apprenticeSlow.click({timeout:60000});
 if(await host.getAttribute('data-apprentice-speed')!=='1')throw Error('Apprentice normal speed restore');
 await page.locator('#combat-class').selectOption('strongman');if(!await page.locator('#create-submit').isDisabled())throw Error('Apprentice incompatible class accepted');await page.locator('#combat-class').selectOption('thinker');if(await page.locator('#create-submit').isDisabled())throw Error('Apprentice magic class not restored');
 console.log('PASS apprentice creation preview, seven clips, slow motion, replay and mage-only selection');
 if(errors.length)throw Error('Page errors '+errors.join('; '));
}finally{await browser.close();server.close();}

