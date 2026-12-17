import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const label='elf-mage-combat',root=resolve('dist'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.glb':'model/gltf-binary','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),p=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));if(!p.startsWith(root+sep)||!statSync(p).isFile()){res.writeHead(404).end();return;}res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');createReadStream(p).pipe(res);}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
const context=await browser.newContext({viewport:{width:1100,height:760}}),errors=[];
await context.addInitScript(()=>localStorage.setItem('fantes-game-quality-v2','low'));
let page;
async function openPage(){
 const p=await context.newPage();
 p.on('pageerror',e=>{errors.push(e.message);console.error('GAME ERROR',e.message);});
 p.on('console',m=>{if(m.type()==='warning'&&/FANTES WebRTC|Goblin pauldrons fit/.test(m.text()))console.log(m.text());});
 return p;
}
async function readyWorld(p){
 await p.waitForFunction(()=>window.__gm?.isReady(),{},{timeout:240000});
 // Validate the actual interaction gate instead of waiting for a cosmetic fade
 // to finish on overloaded software-rendered CI runners.
 await p.waitForFunction(()=>{const el=document.querySelector('.gm-load');return !el||(el.getAttribute('aria-hidden')==='true'&&getComputedStyle(el).pointerEvents==='none');},{},{timeout:120000,polling:250});
}
async function savedIdentity(p){
 return p.evaluate(async()=>{
  const id=new URLSearchParams(location.search).get('hero');
  const record=await new Promise((resolve,reject)=>{
   const req=indexedDB.open('fantes-saves',1);req.onerror=()=>reject(req.error);
   req.onsuccess=()=>{const db=req.result,tx=db.transaction('heroes','readonly'),q=tx.objectStore('heroes').get(id);
    q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);tx.oncomplete=()=>db.close();tx.onabort=()=>db.close();};
  });
  const local=JSON.parse(localStorage.getItem('fantes-world-v1:hero:'+encodeURIComponent(id))||'null');
  return {id,recordId:record?.id,body:record?.appearance?.preset,cls:record?.classId,localBody:local?.look3d?.kind,localClass:local?.rpg?.cls,checkpoint:local?.checkpoint};
 });
}
try{
 page=await openPage();
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:60000});
 await page.locator('[data-action=play]').click({timeout:60000});
 await page.locator('[data-action=model][data-model="nm_review_mint_elf_mage_character"]').click({timeout:60000});
 if(await page.locator('#combat-class').inputValue()!=='thinker')throw Error('Elf mage class selection');
 await page.locator('#hero-name').fill('Elf mage combat audit');
 await page.locator('#create-submit').click();
 await page.waitForURL('**/world.html?hero=*',{timeout:60000});
 await readyWorld(page);
 const initial=await page.evaluate(()=>({body:window.__gm.heroModel().body,cls:window.__gm.P.cls}));
 if(initial.body!=='nm_review_mint_elf_mage_character'||initial.cls!=='mage')throw Error('Persistent elf mage creation '+JSON.stringify(initial));
 console.log('PASS persistent elf mage initial creation',JSON.stringify(initial));
 // Persist through the real save path, then destroy the old document and
 // its WebGL/animation state. A new page in the same browser context must
 // reconstruct the same hero from IndexedDB and localStorage. The actual
 // world-ready condition is stricter than the unrelated window load event.
 await page.evaluate(()=>{const g=window.__gm;g.pause(true);g.persist();g.disconnect();});
 const before=await savedIdentity(page),worldUrl=page.url();
 if(!before.id||before.recordId!==before.id||before.body!=='nm_review_mint_elf_mage_character'||before.cls!=='thinker'||before.localBody!==before.body||before.localClass!=='mage'||!Number.isFinite(before.checkpoint?.x)||!Number.isFinite(before.checkpoint?.z))throw Error('Invalid persistent mage record '+JSON.stringify(before));
 console.log('PASS persistent elf mage saved identity',JSON.stringify(before));
 await page.close({runBeforeUnload:false});
 page=await openPage();
 await page.goto(worldUrl,{waitUntil:'commit',timeout:120000});
 await readyWorld(page);
 const after=await savedIdentity(page);
 if(after.id!==before.id||after.recordId!==before.recordId||after.body!==before.body||after.cls!==before.cls||after.localBody!==before.localBody||after.localClass!==before.localClass)throw Error('Mage identity changed across world entry '+JSON.stringify({before,after}));
 console.log('PASS persistent elf mage new-document reentry',JSON.stringify(after));
 const report=await page.evaluate(async()=>{
  const g=window.__gm,c=g.combat();g.pause(true);
  const start={x:g.agent.x,z:g.agent.z},oldCd=c.H.atkCd;
  if(g.P.cls!=='mage'||!c.isHost())throw Error('Expected isolated mage world');
  const h=g.heroModel(),body=h.body,bones=new Set();
  h.obj.traverse(o=>{if(o.isSkinnedMesh)for(const b of o.skeleton.bones)bones.add(b);});
  if(body!=='nm_review_mint_elf_mage_character'||bones.size!==22||h.attached.right||h.attached.left)throw Error('Mage skeleton / duplicate staff');
  const clips=['Idle','Walk','Run','Cast','CastLong','Hit','Death'].map(name=>[name,h.reviewPlay('game:'+name)?.getClip?.().name||null]);
  h.resetPilotMotion();
  const origin=h.spellOrigin;if(typeof origin!=='function')throw Error('Missing native staff source');
  const emissions=[];
  h.spellOrigin=()=>{const point=origin(),root=h.obj.getWorldPosition(new g.T3.Vector3());emissions.push({point:point.toArray(),relative:point.clone().sub(root).toArray(),distance:point.distanceTo(root)});return point;};
  const evidence=[],dt=1/30;
  let elapsed=0,shot=null;
  const original=h.oneShot;
  h.oneShot=(name,o={})=>{
   if(!['Cast','CastLong'].includes(name))return original(name,o);
   const record={name,start:elapsed,hitCount:0,doneCount:0,hitAt:null,duration:0};
   shot=record;
   record.duration=original(name,{...o,onHit:()=>{record.hitCount++;record.hitAt=elapsed-record.start;o.onHit?.();},onDone:()=>{record.doneCount++;o.onDone?.();}});
   return record.duration;
  };
  const tick=()=>{elapsed+=dt;g.sim(1,dt);};
  try{
   for(const [idx,id,anim,cost,cd] of [[-1,'basic','Cast',0,0],[0,'fireball','Cast',12,4],[1,'frost','Cast',10,6],[2,'meteor','CastLong',30,16]]){
    c.setTarget(null);c.H.atkCd=30;h.resetPilotMotion();
    let target=null,spot=null;
    // Prefer a real nonboss, nonpassive outdoor monster and a walkable position.
    for(const m of c.monsters.filter(m=>!m.dead&&!m.dormant&&!m.def.passive&&!m.passive&&!m.def.aquatic&&!m.def.boss&&!m.horde&&Math.hypot(m.x,m.z)>130&&m.x<2500&&m.hp>Math.max(100,c.D.atk*2)).sort((a,b)=>Math.hypot(a.x-start.x,a.z-start.z)-Math.hypot(b.x-start.x,b.z-start.z))){
     for(let i=0;i<8;i++){const a=i*Math.PI/4,x=m.x+Math.cos(a)*2.4,z=m.z+Math.sin(a)*2.4;if(!g.town.blocked(x,z,.45)){target=m;spot={x,z};break;}}
     if(target)break;
    }
    if(!target)throw Error('No valid spell target '+id);
    await c.ensureFigure(target.i);g.teleport(spot.x,spot.z);tick();tick();
    h.resetPilotMotion();c.H.hp=c.D.maxHp;c.H.mp=c.D.maxMp;c.H.atkCd=30;c.H.cd[id]=0;c.setTarget(target);
    const hp0=target.hp,mp0=c.H.mp;shot=null;const emissionStart=emissions.length;
    if(idx===-1){c.H.atkCd=0;for(let i=0;i<30&&!shot;i++)tick();}
    else c.useSkill(idx);
    if(!shot||shot.name!==anim||!(shot.duration>0))throw Error('No native spell '+id);
    const observed=shot,spent=mp0-c.H.mp,cooldown=c.H.cd[id]||0;
    c.setTarget(null);c.H.atkCd=30;
    let early=false,firstDamage=null,unlockedEarly=false;
    for(let i=0;i<150;i++){
     tick();
     if(observed.doneCount===0&&elapsed-observed.start<observed.duration&& !h.busy()&&!c.H.dead)unlockedEarly=true;
     if(target.hp<hp0&&firstDamage===null){firstDamage=elapsed-observed.start;early=observed.hitCount===0;}
     if(firstDamage!==null&&observed.doneCount===1)break;
    }
    evidence.push({id,emissions:emissions.slice(emissionStart),anim:observed.name,duration:observed.duration,hitAt:observed.hitAt,hitCount:observed.hitCount,doneCount:observed.doneCount,spent,cooldown,damage:hp0-target.hp,firstDamage,early,unlockedEarly,expectedCost:cost,expectedCooldown:cd});
    c.setTarget(null);g.teleport(start.x,start.z);for(let i=0;i<30;i++)tick();
   }
   return {body,bones:bones.size,duplicateStaff:!!h.attached.right,clips,evidence};
  }finally{h.oneShot=original;h.spellOrigin=origin;c.setTarget(null);c.H.atkCd=oldCd;g.teleport(start.x,start.z);}
 });
 console.log('ELF MAGE WORLD COMBAT',JSON.stringify(report));
 if(report.bones!==22||report.duplicateStaff||report.clips.some(x=>!x[1])||report.evidence.length!==4||report.evidence.some(e=>e.hitCount!==1||e.doneCount!==1||e.emissions.length!==(e.id==='meteor'?0:1)||e.emissions.some(s=>!s.point.every(Number.isFinite)||!s.relative.every(Number.isFinite)||s.distance>2.2||s.relative[1]<.9||s.relative[1]>2.2)||e.early||e.unlockedEarly||e.damage<=0||e.firstDamage===null||Math.abs(e.hitAt/e.duration-(e.anim==='Cast'?.55:.65))>.06||(e.id!=='basic'&&(Math.abs(e.spent-e.expectedCost)>.01||e.cooldown<e.expectedCooldown-.01))))throw Error('Elf mage spell combat failed '+JSON.stringify(report));
 if(errors.length)throw Error(errors.join('; '));
 console.log('PASS persistent elf mage creation, reload, basic spell, fireball, frost, meteor, mana, cooldown and native impact');
}catch(e){console.error('FAIL',String(e));if(page&&!page.isClosed()){console.error('WORLD DIAGNOSTICS',await page.evaluate(()=>({url:location.href,ready:window.__gm?.isReady?.(),loading:document.querySelector('.gm-load')?.textContent?.slice(0,300),error:document.getElementById('error')?.textContent?.slice(0,300)})).catch(()=>null));}throw e;}finally{await browser.close();server.close();}
