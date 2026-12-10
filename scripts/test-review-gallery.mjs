import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {REVIEW_GROUPS} from '../src/review-sources.mjs';
import {REVIEW_HEROES} from '../src/review-heroes.mjs';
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
 for(const [id,name,place] of [['nm_review_boxer','Боєць Остап','Брама Випробувань'],['nm_review_cyberpunk_character','Кіборг Пайк','Місто Шляху'],['nm_review_cyborg','Кіборг Бені','Залізний Кряж'],['nm_review_dragonkin','Ящеролюд Сарек','Пухнасті Пагорби']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.card-title').innerText()).includes(name)||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated NPC search/status '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['nm_review_skeleton_warrior','Скелет-воїн','Руїни мертвих'],['nm_review_forest_troll','Лісовий троль','Темний ліс']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated creature gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['review_spartan_helmet','Спартанський шолом','Кузня Назара'],['relic_flural_dragon_egg','Яйце квіткового дракона','міняйло Фіра']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!==(id==='relic_flural_dragon_egg'?'applied':'partial'))throw Error('Integrated item gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name,place] of [['nm_prop_shop_trolley','Торговий візок','Крамниця Ореста'],['nm_prop_forge_trolley','Вантажний візок','Сонячний молот'],['nm_prop_orchid','Орхідея','Ательє Миросі']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes(place)||await card.getAttribute('data-review-state')!=='applied')throw Error('Integrated decor gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const [id,name] of [['nm_review_astronaut_in_spacesuit','Космонавт Оріон'],['nm_review_space_marine','Космонавт Астер']]){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Міжсвітовий розлом')||await card.getAttribute('data-review-state')!=='applied')throw Error('Rift gallery '+id);}
 await page.locator('#review-search').fill('');
 for(const {id,name} of REVIEW_HEROES){await page.locator('#review-search').fill(name);const card=page.locator('#current-row [data-model-id="game:'+id+'"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Створення персонажа')||await card.getAttribute('data-review-state')!=='partial')throw Error('Integrated hero gallery '+id);await card.locator('.open-preview').click();await card.locator('.clip option[value="game:Attack1H"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:Attack1H');if(!(await card.locator('.clip-status').innerText()).includes('Attack1H'))throw Error('Hero attack preview '+id);for(const clip of ['Walk','Run','Slash','Hit','Death']){await card.locator('.clip option[value="game:'+clip+'"]').waitFor({state:'attached',timeout:60000});await card.locator('.clip').selectOption('game:'+clip);if(!(await card.locator('.clip-status').innerText()).includes(clip))throw Error('Hero clip '+id+' '+clip);}}
 await page.locator('#review-search').fill('Друїд');{const card=page.locator('#current-row [data-model-id="game:nm_druid"]');await card.locator('.open-preview').click();await card.locator('.preview-host[data-fitted-hands="2"][data-fitted-digits="10"]').waitFor({state:'visible',timeout:180000});for(const clip of ['Idle','Walk','Run','Cast','Attack2H']){await card.locator('.clip option[value="game:'+clip+'"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:'+clip);if(!(await card.locator('.clip-status').innerText()).includes(clip))throw Error('Druid clip '+clip);}await card.locator('.open-preview').click();console.log('PASS Druid real model with two articulated hands and locomotion/combat clips');}
 await page.locator('#review-search').fill('Бойова маріонетка');{const card=page.locator('#current-row [data-model-id="game:nm_review_puppet"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Призов маріонетки')||await card.getAttribute('data-review-state')!=='applied')throw Error('Summon gallery location');await card.locator('.open-preview').click();await card.locator('.clip option[value="game:Punch"]').waitFor({state:'attached',timeout:180000});await card.locator('.clip').selectOption('game:Punch');if(!(await card.locator('.clip-status').innerText()).includes('Punch'))throw Error('Puppet attack preview');}
 await page.locator('#review-search').fill('Трофейна голова дракона');{const card=page.locator('#current-row [data-model-id="game:nm_review_dragon_trophy"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Оселя лицаря Дреяра')||await card.getAttribute('data-review-state')!=='applied')throw Error('Dragon trophy gallery location');}
 await page.locator('#review-search').fill('Маска Хання');{const card=page.locator('#current-row [data-model-id="game:nm_review_hannya_mask"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Вісник вторгнення демонів')||await card.getAttribute('data-review-state')!=='partial')throw Error('Hannya gallery location');}
 await page.locator('#review-search').fill('Статуя мінотавра');{const card=page.locator('#current-row [data-model-id="game:nm_statue_labyrinth_minotaur"]');if(await card.count()!==1||!(await card.locator('.model-meta').innerText()).includes('Вхід до Лабіринту мінотавра')||await card.getAttribute('data-review-state')!=='partial')throw Error('Labyrinth statue gallery location');}
 await page.locator('#review-search').fill('');
 console.log('PASS integrated NPC, monster, item, hero, summon, event and decor gallery names, locations and review states');
 if(await page.locator('[data-model-id="sketchfab-curated:e662a834e5fb4b65ad4f8194f8af515b:model"]').count())throw Error('Unused railway module should be excluded');
 const first=page.locator('[data-model-id="game:man"]');
 await first.locator('.note.backup').waitFor({state:'attached'});
 await first.locator('.open-preview').click();await page.waitForFunction(()=>document.querySelector('[data-model-id="game:man"] .clip option')!==null,{},{timeout:180000});
 await first.locator('.clip').selectOption('game:Walk');
 await page.waitForFunction(()=>document.querySelector('[data-model-id="game:man"] .clip-status')?.textContent.includes('Walk'));
 await first.locator('.note.done').waitFor({state:'visible'});if(!(await first.locator('.note.done').innerText()).includes('Поправити руку'))throw Error('Closed review not shown');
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
 if(errors.length)throw Error('Page errors '+errors.join('; '));
}finally{await browser.close();server.close();}
