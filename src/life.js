import {SASQUATCH_INTERIORS} from './sasquatch-settlement.mjs';
// =====================================================================================
//  Living world: party play, dodge roll & block, jump, swimming, horse riding, fishing,
//  gathering & crafting, settlement shops, reputation, daily errands, world events
//  (Blood Moon, raid on the farm), weather, bestiary & achievements, NPC dialogues with
//  choices, a first-minutes tutorial, settings, music themes and enterable interiors.
//  main.js calls a handful of hooks; everything else lives here.
// =====================================================================================
import CREDITS from './credits.json';
import {discoverSentinel,sentinelCount} from './sentinel-discovery.mjs';
import {REVIEW_BUILDINGS} from './review-statues.mjs';
import {fitBuildingExterior} from './building-placement.mjs';
import * as THREE from 'three';
import * as RPG from './rpg.js';
import * as F from './figures.js';
import { softSprite } from './assets.js';
import { heightAt, waterLevel, deepWater, zoneAt, ZONES, CITY2, inWild, OPT } from './world.js';
import { sfx, extraSfx, setVolumes, volumes, rain as rainSound, setMusic, musicTick } from './audio.js';
import { get as saveGet, commit as saveCommit } from './save.js';
import { LIFE_MATS, FISH, NODE_KINDS, NODE_ZONES, RECIPES, FACTIONS, REP_TIERS, SHOPS, ACHIEVEMENTS, DAILY_POOL, DIALOGS } from './life_data.js';
import { buildInterior, INTERIORS } from './interiors.js';
import {KINGDOM_LIFTS,mineReady,claimMine,liftApproach} from './dwarf-kingdom.mjs';
import {advancePath,advanceDirection} from './movement.mjs';
import {assistedTarget} from './targeting.mjs';
import {canMazeStrike,startMazeStrike,tickMazeStrike,cancelMazeStrike} from './maze-combat.mjs';
import {effectiveSkill} from './progression.mjs';
import { REVIEW_EVENTS, DEMON_INVASION } from './review-events.mjs';
import {NFOODIA_PROFILE,tradeDay,tradeRep,canDeliver} from './nfoodia.mjs';
import {createForestLure,tickForestLure,FOREST_LURE_CALL} from './forest-lure.mjs';
import {MAGE_STOPS,createMageState,mageTravel,dispatchMageHelp,mageWardQuest} from './wandering-mage.mjs';
import './newmodels.js';   // registers the downloaded bodies (horse, etc.)
import { rosterSpawns, STATUES as STATUES0, ROSTER_ON } from './roster.js';
const STATUES = ROSTER_ON ? STATUES0 : [];

Object.assign(RPG.MATERIALS, LIFE_MATS);
const FISH_IDS = new Set(FISH.map(f => f[0]));
const hash = s => { let h = 2166136261; s = String(s); for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const lsGet = (k, d) => { try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } };
const lsSet = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };

const CSS = `
.lf-acts{position:absolute;right:calc(max(12px,env(safe-area-inset-right,0px)) + 56px);bottom:calc(env(safe-area-inset-bottom,0px) + 190px);display:flex;flex-direction:column;gap:7px;z-index:3;zoom:var(--uiz,1)}
.lf-acts .gm-btn{width:46px;height:46px;padding:0;display:flex;align-items:center;justify-content:center;font-size:20px;position:relative}
.lf-acts .gm-btn small{position:absolute;bottom:1px;right:3px;font-size:9px;opacity:.7}
.lf-acts .gm-btn.on{background:#e6a23c;color:#1a1208}
.lf-acts .gm-btn.cd{opacity:.45}
.lf-tut{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 62px);transform:translateX(-50%);max-width:min(440px,calc(100vw - 32px));background:rgba(20,16,10,.88);color:#f6e8c8;border:1px solid rgba(230,162,60,.6);border-radius:12px;padding:10px 14px;font-size:14px;line-height:1.4;z-index:4;display:flex;gap:10px;align-items:flex-start;zoom:var(--uiz,1)}
.lf-tut b{color:#ffcf6a}.lf-tut button{background:none;border:0;color:#f6e8c8;opacity:.6;font-size:12px;cursor:pointer;white-space:nowrap}
.lf-ev{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 30px);transform:translateX(-50%);font-size:12px;padding:4px 10px;border-radius:20px;background:rgba(80,10,10,.75);color:#ffd8c8;z-index:3;pointer-events:none;white-space:nowrap;zoom:var(--uiz,1)}
.lf-arrow{position:absolute;width:0;height:0;z-index:3;pointer-events:none;font-size:12px;color:#bfe9ff;text-shadow:0 1px 2px #000}
.lf-arrow i{position:absolute;left:-11px;top:-11px;width:22px;height:22px;display:block;background:conic-gradient(from 0deg at 50% 50%,transparent 0 0);}
.lf-arrow span{position:absolute;left:14px;top:-8px;white-space:nowrap}
.lf-fish{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 150px);transform:translateX(-50%);z-index:4;text-align:center;color:#fff;text-shadow:0 1px 3px #000;font-size:15px}
.lf-fish button{font-size:22px;padding:12px 26px;border-radius:14px;margin-top:6px}
.lf-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.lf-tabs .gm-btn{width:auto!important;flex:1 1 auto;min-width:0;padding:6px 9px!important;font-size:12.5px!important;margin:0!important}
.lf-row{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.08)}
.lf-row small{opacity:.65}.lf-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px}.lf-bar i{display:block;height:100%;background:#e6a23c}
.lf-dlg p{font-size:15px;line-height:1.45}.lf-dlg .gm-btn{display:block;width:100%;text-align:left;margin:6px 0}
.lf-set label{display:block;margin:12px 0 4px;font-size:13px;opacity:.8}.lf-set input{width:100%}
.lf-ping{position:absolute;z-index:3;pointer-events:none;color:#7ad8ff;font-weight:700;text-shadow:0 1px 3px #000;font-size:13px;white-space:nowrap}
.gm-side,.rp-hud,.rp-actions,.gm-bar,.gm-net,.rp-target,.gm-chatlog,.rp-toast{zoom:var(--uiz,1)}
.gm-sheet{zoom:var(--uiz,1)}
.lf-kingdom{position:absolute;top:calc(env(safe-area-inset-top,0px) + 105px);left:12px;z-index:4;display:flex;flex-direction:column;gap:6px;max-width:min(240px,60vw);padding:8px;border:1px solid #9c845b;background:rgba(22,19,17,.92);border-radius:9px;zoom:var(--uiz,1)}.lf-kingdom[hidden]{display:none}.lf-kingdom small{color:#e8d4ac}.lf-kingdom .gm-btn{width:auto;height:auto;padding:8px;font-size:13px;white-space:normal}
.gm-side{max-height:calc(100% - 230px);overflow-y:auto;overflow-x:hidden;scrollbar-width:none}
`;

export function createLife(A){
  const { root, scene, P, ui } = A;
  if(!document.getElementById('lf-css')){ const st = document.createElement('style'); st.id = 'lf-css'; st.textContent = CSS; document.head.appendChild(st); }
  // ---------- persistent state (in the RPG save) ----------
  const L = P.life = Object.assign({ fish: 0, herbs: 0, ores: 0, crafted: 0, rolls: 0, blocks: 0, perfect: 0, rep: { elves: 0, dwarves: 0, beasts: 0 }, ach: {}, daily: null, nodes: {}, tut: 0, rod: 0, visited: {}, talked: {}, seen: {} }, P.life || {});
  L.rep = Object.assign({ elves: 0, dwarves: 0, beasts: 0, nfoodia:0 }, L.rep);
  L.nfoodia=Object.assign({claimed:'',deliveries:0},L.nfoodia||{});
  if(!Number.isFinite(L.rep.nfoodia))L.rep.nfoodia=0;
  const save = () => RPG.save();
  const C = () => A.combat();
  const SET = Object.assign({ cam: 1, ui: 1 }, lsGet('fantes-game-settings', {}));
  const applyUi = () => root.style.setProperty('--uiz', String(SET.ui));
  applyUi();
  const kingdomPanel=document.createElement('div');kingdomPanel.className='lf-kingdom';kingdomPanel.hidden=true;kingdomPanel.innerHTML='<small></small><button class="gm-btn" data-kingdom="lift"></button><button class="gm-btn" data-kingdom="ore" hidden></button>';root.appendChild(kingdomPanel);
  const kingdomLabel=kingdomPanel.querySelector('small'),kingdomButton=kingdomPanel.querySelector('[data-kingdom=lift]'),oreButton=kingdomPanel.querySelector('[data-kingdom=ore]');
  kingdomButton.onclick=e=>{e.stopPropagation();const it=interior,link=KINGDOM_LIFTS[it?.id];if(!it||!link||it.leaving)return;orderKingdomLift(it,link);};
  oreButton.onclick=e=>{e.stopPropagation();const it=interior,n=it?.oreNodes?.find(n=>n.id===oreButton.dataset.node);if(!n||it.leaving)return;interiorOrder(it,n.x,n.z+1.8,()=>mineKingdom(it,n.id));};
  function kingdomHUD(it){const link=KINGDOM_LIFTS[it.id];kingdomPanel.hidden=!link;if(!link)return;kingdomLabel.textContent=it.id==='dwarfmines'?'Рівень 2 · Глибокі шахти':'Рівень 1 · Підгірне царство';kingdomButton.textContent=it.id==='dwarfmines'?'Піднятися до міста':'Спуститися до шахт';kingdomButton.disabled=!!it.leaving;const h=it.heroState,near=it.oreNodes?.filter(n=>mineReady(L.kingdomMines||{},n.id)).sort((a,b)=>Math.hypot(a.x-h.x,a.z-h.z)-Math.hypot(b.x-h.x,b.z-h.z))[0];oreButton.hidden=!near;if(near){oreButton.dataset.node=near.id;oreButton.textContent='Видобути найближчу руду · '+Math.round(Math.hypot(near.x-h.x,near.z-h.z))+' м';oreButton.disabled=!!it.leaving;}}

  // ---------- buttons ----------
  const side = root.querySelector('.gm-side');
  const sideBtn = (icon, title, fn) => { const b = document.createElement('button'); b.className = 'gm-btn'; b.title = title; b.textContent = icon; b.onclick = e => { e.stopPropagation(); fn(); }; side && side.appendChild(b); return b; };
  sideBtn('📖', 'Книга пригод (B)', () => book());
  sideBtn('⚗️', 'Ремесло (C)', () => craftSheet());

  const acts = document.createElement('div'); acts.className = 'lf-acts'; root.appendChild(acts);
  const actBtn = (icon, title, key) => { const b = document.createElement('button'); b.className = 'gm-btn'; b.title = title; b.innerHTML = icon + (key ? '<small>' + key + '</small>' : ''); acts.appendChild(b); return b; };
  const bRoll = actBtn('🤸', 'Перекат (R)', 'R'), bBlock = actBtn('🛡️', 'Блок — утримуйте (F)', 'F'), bJump = actBtn('⤴️', 'Стрибок (пробіл)', '␣');
  const bHorse = actBtn('🐎', 'Кінь (H)', 'H'), bFish = actBtn('🎣', 'Рибалити', ''), bPing = actBtn('📍', 'Позначка «сюди!» для загону (G)', 'G');
  side.append(bHorse,bFish,bPing);
  bFish.style.display = 'none'; bPing.style.display = 'none';
  const stop = e => { e.stopPropagation(); e.preventDefault(); };
  bRoll.addEventListener('pointerdown', e => { stop(e); roll(); });
  bJump.addEventListener('pointerdown', e => { stop(e); jump(); });
  bBlock.addEventListener('pointerdown', e => { stop(e); blockHeld.btn = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => bBlock.addEventListener(ev, e => { blockHeld.btn = false; }));
  bHorse.addEventListener('pointerdown', e => { stop(e); toggleHorse(); });
  bFish.addEventListener('pointerdown', e => { stop(e); fishing ? fishTap() : startFishing(); });
  bPing.addEventListener('pointerdown', e => { stop(e); ping(); });

  // =====================================================================
  //  movement abilities: roll, block, jump, swim, horse
  // =====================================================================
  const M = { rollT: 0, rollCd: 0, rollDir: 0, iframes: 0, jumpV: 0, jumpY: 0, blockT: 0, swim: false, swimAcc: 0 };
  const blockHeld = { key: false, btn: false };
  const busy = () => { const c = C(); return !c || c.H.dead || interior || fishing; };
  function roll(){
    if(busy() || M.rollCd > 0 || M.jumpY > .05 || horse.on) return;
    const a = A.agent; let dir = a.heading;
    const k = A.keys; let kx = 0, kz = 0;
    if(k.has('KeyW') || k.has('ArrowUp')) kz -= 1; if(k.has('KeyS') || k.has('ArrowDown')) kz += 1; if(k.has('KeyA') || k.has('ArrowLeft')) kx -= 1; if(k.has('KeyD') || k.has('ArrowRight')) kx += 1;
    if(kx || kz){ const c = Math.cos(A.cam.yaw), s = Math.sin(A.cam.yaw); dir = Math.atan2(kx*c + kz*s, -kx*s + kz*c); }
    M.rollT = .45; M.rollCd = 1.1; M.iframes = .38; M.rollDir = dir; a.heading = dir; a.path = []; a.onArrive = null;
    const hi = A.heroInst(); if(hi) hi.oneShot('DodgeF', { speed: 1.5, fade: .06 });
    extraSfx('roll'); L.rolls++; tut('roll');
  }
  function jump(){
    if(busy() || M.jumpY > .05 || M.swim) return;
    M.jumpV = horse.on ? 5.2 : 4.6; extraSfx('jump');
    const hi = A.heroInst(); if(hi && !horse.on) hi.oneShot('Jump', { speed: 1.25, fade: .08 });
  }
  const blocking = () => (blockHeld.key || blockHeld.btn) && !busy() && !M.swim && !horse.on && M.rollT <= 0;
  // damage factor for combat.damageHero: 0 = avoided
  function guard(){
    if(M.iframes > 0){ const p = A.heroObj.position; ui.float('Ухилення!', p.x, p.y + 2.3, p.z, 'xp'); return 0; }
    if(blocking()){
      const perfect = M.blockT < .3;
      if(perfect){ L.perfect++; extraSfx('perfect'); const p = A.heroObj.position; ui.float('Ідеальний блок!', p.x, p.y + 2.3, p.z, 'gold'); C() && C().emit(p.x, p.y + 1.2, p.z, 18, '#bfe9ff', 2.5, .4, .12, 1); return 0; }
      L.blocks++; extraSfx('block'); return .3;
    }
    return 1;
  }

  // ---------- horse ----------
  const horse = { on: false, inst: null, loading: false, dist: 0 };
  async function toggleHorse(){
    if(horse.on){ dismount(); return; }
    if(busy() || M.swim) return;
    const wh = A.town.where(A.agent.x, A.agent.z);
    if(wh === 'town' || wh === 'dungeon'){ ui.toast('Коня можна покликати лише за брамою'); return; }
    if(horse.loading) return; horse.loading = true;
    try{
      if(!horse.inst){ horse.inst = await F.make({ body: 'nm_horse', height: 2.9 }); horse.hold = new THREE.Group(); horse.hold.add(horse.inst.obj);
        horse.inst.update(0, false); horse.inst.obj.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(horse.inst.obj, true); const c = bb.getCenter(new THREE.Vector3()); horse.inst.obj.position.x -= c.x; horse.inst.obj.position.z -= c.z; }
      A.heroObj.add(horse.hold);
      horse.on = true; extraSfx('neigh'); ui.toast('🐎 Верхи! H — зійти з коня');
    }catch(e){ console.warn('horse', e); ui.toast('Кінь не прийшов — модель не завантажилась'); }
    horse.loading = false; bHorse.classList.toggle('on', horse.on);
  }
  function dismount(){ if(!horse.on) return; horse.on = false; if(horse.hold) A.heroObj.remove(horse.hold); const hi = A.heroInst(); if(hi){ hi.obj.position.y = 0; resetLegs(hi); } bHorse.classList.remove('on'); }
  const _q = new THREE.Quaternion(), _e = new THREE.Euler();
  const _pq = new THREE.Quaternion(), _bq = new THREE.Quaternion(), _rq = new THREE.Quaternion(), _hq = new THREE.Quaternion(), _ax = new THREE.Vector3(), _fw = new THREE.Vector3();
  function rotW(b, axis, ang){ // rotate a bone about a world-space axis (works for every rig, whatever its bone axes)
    b.parent.getWorldQuaternion(_pq); b.getWorldQuaternion(_bq);
    _rq.setFromAxisAngle(axis, ang).multiply(_bq); b.quaternion.copy(_pq.invert().multiply(_rq)); b.updateMatrixWorld(true);
  }
  function seatPose(hi){
    // hero sits astride: thighs forward and apart, shins down — in world space, so Mixamo and auto-rigged bodies sit too
    hi.obj.updateMatrixWorld(true); hi.obj.getWorldQuaternion(_hq);
    _ax.set(1, 0, 0).applyQuaternion(_hq); _fw.set(0, 0, 1).applyQuaternion(_hq);
    [['Left', 1], ['Right', -1]].forEach(([s, sg]) => {
      const up = F.findBoneOf(hi, s + 'UpLeg'), kn = F.findBoneOf(hi, s + 'Leg');
      if(up){ rotW(up, _ax, -1.35); rotW(up, _fw, sg*.42); }
      if(kn) rotW(kn, _ax, 1.45);
    });
  }
  function resetLegs(){}

  // =====================================================================
  //  fishing
  // =====================================================================
  let fishing = null; let fishEl = null;
  function nearWater(){
    const a = A.agent; if(deepWater(a.x, a.z)) return null;
    for(let r = 1.5; r <= 4.5; r += 1.5) for(let k = 0; k < 12; k++){ const ang = k/12*Math.PI*2, x = a.x + Math.sin(ang)*r, z = a.z + Math.cos(ang)*r; const w = waterLevel(x, z); if(w > -50 && heightAt(x, z) < w - .15) return { x, z, w, ang }; }
    return null;
  }
  function startFishing(){
    if(busy() || horse.on) return; const wpt = nearWater(); if(!wpt){ ui.toast('Підійдіть ближче до води'); return; }
    const a = A.agent; a.path = []; a.heading = wpt.ang;
    const bob = new THREE.Group(); const b1 = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), new THREE.MeshStandardMaterial({ color: '#e8402a', roughness: .5 })); bob.add(b1);
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshStandardMaterial({ color: '#f0f0f0' })); b2.position.y = .07; bob.add(b2);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: '#ffe08a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(1.2, 1.2, 1); bob.add(glow);
    const fx = a.x + Math.sin(wpt.ang)*(wpt ? Math.min(6, 3.2 + L.rod) : 3.5), fz = a.z + Math.cos(wpt.ang)*Math.min(6, 3.2 + L.rod);
    const wl = waterLevel(fx, fz) > -50 ? waterLevel(fx, fz) : wpt.w;
    bob.position.set(fx, wl, fz); scene.add(bob);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: '#dddddd', transparent: true, opacity: .6 })); scene.add(line);
    const wait = (3 + Math.random()*7)/(1 + L.rod*.35);
    fishing = { bob, glow, line, t: 0, bite: wait, win: .95 + L.rod*.15, state: 'wait', wl };
    const hi = A.heroInst(); if(hi) hi.oneShot('Throw', { speed: 1, fade: .1, keep: true });
    extraSfx('cast');
    fishEl = document.createElement('div'); fishEl.className = 'lf-fish'; fishEl.innerHTML = 'Чекаємо, поки клюне…<br><button class="gm-btn">🎣 Тягнути</button>'; root.appendChild(fishEl);
    fishEl.querySelector('button').addEventListener('pointerdown', e => { stop(e); fishTap(); });
    bFish.classList.add('on');
  }
  function endFishing(){ if(!fishing) return; scene.remove(fishing.bob); scene.remove(fishing.line); fishing = null; if(fishEl){ fishEl.remove(); fishEl = null; } bFish.classList.remove('on'); const hi = A.heroInst(); if(hi) hi.play('Idle', { fade: .2, restart: true }); }
  function fishTap(){
    if(!fishing) return;
    if(fishing.state !== 'bite'){ ui.toast('Зарано — риба ще не клюнула'); endFishing(); return; }
    // catch!
    const night = A.sky.state.lampLevel > .5, wet = W.rain > .4;
    const pool = FISH.filter(f => !f[2] || (f[2] === 'night' && night) || (f[2] === 'rare'));
    let tot = 0; const wts = pool.map(f => { let w = f[1]; if(f[0] === 'goldfish') w *= (wet ? 4 : 1)*(1 + L.rod*.5); if(f[0] === 'pike') w *= 1 + L.rod*.6; if(f[0] === 'boot') w /= 1 + L.rod; tot += w; return w; });
    let r = Math.random()*tot, id = pool[0][0]; for(let i = 0; i < pool.length; i++){ r -= wts[i]; if(r <= 0){ id = pool[i][0]; break; } }
    const it = { k: 'mat', id, q: 1 };
    if(!RPG.addItem(P, it)){ ui.toast('Рюкзак переповнений'); endFishing(); return; }
    if(id !== 'boot'){ L.fish++; if(id === 'goldfish'){ L.goldfish = (L.goldfish || 0) + 1; ui.toast('✨ ЗОЛОТА РИБКА! Кажуть, вона виконує бажання…', 'big'); } }
    const p = fishing.bob.position; ui.float(RPG.MATERIALS[id].i + ' ' + RPG.MATERIALS[id].n, p.x, p.y + 1, p.z, 'gold');
    C() && C().emit(p.x, p.y + .1, p.z, 22, '#bfe9ff', 2, .7, .1, 2.2); extraSfx('splash'); sfx('coin');
    daily('fish', id); C() && C().gainXp(3 + (RPG.MATERIALS[id].price >> 2));
    save(); ui.hud(); endFishing();
  }
  function fishTick(dt){
    const near = !fishing && !busy() && !horse.on && !M.swim && nearWater();
    bFish.style.display = fishing || near ? '' : 'none';
    if(!fishing) return;
    const f = fishing; f.t += dt;
    const hp = A.heroObj.position; const tip = new THREE.Vector3(hp.x + Math.sin(A.agent.heading)*.9, hp.y + 2.1, hp.z + Math.cos(A.agent.heading)*.9);
    const pa = f.line.geometry.attributes.position; pa.setXYZ(0, tip.x, tip.y, tip.z); pa.setXYZ(1, f.bob.position.x, f.bob.position.y + .05, f.bob.position.z); pa.needsUpdate = true;
    if(A.agent.moving || (C() && C().H.target)){ endFishing(); return; }
    if(f.state === 'wait'){ f.bob.position.y = f.wl + Math.sin(f.t*2)*.02; if(f.t > f.bite){ f.state = 'bite'; f.t = 0; extraSfx('bite'); if(fishEl) fishEl.firstChild.textContent = 'Клює! Тягніть!'; } }
    else if(f.state === 'bite'){ f.bob.position.y = f.wl - .06 + Math.sin(f.t*30)*.05; f.glow.material.opacity = .9; if(f.t > f.win){ ui.toast('Риба зірвалася…'); endFishing(); } }
  }

  // =====================================================================
  //  gathering nodes
  // =====================================================================
  const nodes = [];
  (function placeNodes(){
    const R = rng(77123);
    Object.entries(NODE_ZONES).forEach(([zid, list]) => {
      const Zn = ZONES.find(z => z.id === zid); if(!Zn) return;
      list.forEach(([kind, n]) => { for(let i = 0, tries = 0; i < n && tries < 200; tries++){
        const a = R()*6.283, d = (.25 + .7*Math.sqrt(R()))*Zn.r; const x = Zn.x + Math.cos(a)*d, z = Zn.z + Math.sin(a)*d;
        if(!inWild(x, z, 1.5) && !Zn.safe) continue; if(deepWater(x, z)) continue; if(A.town.blocked && A.town.blocked(x, z, .8)) continue;
        if(Math.hypot(x, z) < 70) continue;
        nodes.push({ id: zid + '_' + kind + '_' + i, kind, x, z }); i++; } });
    });
  })();
  const nodeGroup = new THREE.Group(); scene.add(nodeGroup);
  const NM = {};
  function nodeMesh(kind){
    const K = NODE_KINDS[kind]; const g = new THREE.Group();
    if(kind === 'herb' || kind === 'shroom'){
      const stem = new THREE.MeshStandardMaterial({ color: kind === 'herb' ? '#4f8a3a' : '#e8dcc0', roughness: .8 });
      const cap = new THREE.MeshStandardMaterial({ color: kind === 'herb' ? '#f4f0d8' : '#b0502a', roughness: .6, emissive: new THREE.Color(K.color), emissiveIntensity: .15 });
      for(let i = 0; i < 7; i++){ const a = i*.9, r = .12 + (i % 3)*.12; const s = new THREE.Mesh(new THREE.CylinderGeometry(.015, .02, .3 + (i % 2)*.12, 5), stem); s.position.set(Math.cos(a)*r, .16, Math.sin(a)*r); g.add(s);
        const c = kind === 'herb' ? new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), i % 3 === 0 ? new THREE.MeshStandardMaterial({ color: '#6aa0ff', emissive: '#2a4aaa', emissiveIntensity: .3 }) : cap) : new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 6, 0, 6.3, 0, 1.6), cap);
        c.position.set(Math.cos(a)*r, .32 + (i % 2)*.12, Math.sin(a)*r); g.add(c); }
    } else {
      const rock = new THREE.MeshStandardMaterial({ color: '#6a625a', roughness: .95 }), vein = new THREE.MeshStandardMaterial({ color: K.color, metalness: kind === 'moon' ? .2 : .8, roughness: .3, emissive: new THREE.Color(K.color), emissiveIntensity: kind === 'moon' ? .8 : .12 });
      const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.55, 0), rock); r.scale.set(1.2, .7, 1); r.position.y = .25; r.castShadow = true; g.add(r);
      for(let i = 0; i < 6; i++){ const c = new THREE.Mesh(new THREE.OctahedronGeometry(.1 + (i % 3)*.04, 0), vein); const a = i*1.1; c.position.set(Math.cos(a)*.42, .3 + (i % 2)*.18, Math.sin(a)*.32); c.rotation.set(a, a*2, 0); g.add(c); }
    }
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: K.color, transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(1.4, 1.4, 1); gl.position.y = .4; g.add(gl);
    const px = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, 1.4, 8), new THREE.MeshBasicMaterial({ visible: false })); px.position.y = .6; g.add(px);
    return { g, px };
  }
  nodes.forEach(n => {
    const { g, px } = nodeMesh(n.kind); g.position.set(n.x, heightAt(n.x, n.z), n.z); g.rotation.y = hash(n.id) % 6; nodeGroup.add(g); n.g = g;
    px.userData.interact = { id: 'life:node:' + n.id, name: NODE_KINDS[n.kind].n, door: { x: n.x + .9, z: n.z + .9 }, pos: { x: n.x, z: n.z }, node: n };
    A.town.pickables.push(px); n.px = px;
  });
  const nodeReady = n => !L.nodes[n.id] || Date.now() > L.nodes[n.id];
  function gather(n){
    if(!nodeReady(n)){ ui.toast('Тут уже зібрано — повернеться згодом'); return; }
    if(busy()) return;
    const K = NODE_KINDS[n.kind]; const hi = A.heroInst();
    if(hi) hi.oneShot(n.kind === 'herb' || n.kind === 'shroom' ? 'PickUp' : 'Attack1H', { speed: 1, fade: .1 });
    n.kind === 'herb' || n.kind === 'shroom' ? extraSfx('gather') : (extraSfx('mine'), setTimeout(() => extraSfx('mine'), 380));
    setTimeout(() => {
      const got = [];
      K.loot.forEach(([id, ch, q]) => { if(Math.random() < ch){ const it = { k: 'mat', id, q: 1 + Math.floor(Math.random()*q) }; if(RPG.addItem(P, it)) got.push(it); } });
      got.forEach(it => { if(n.kind === 'herb' || n.kind === 'shroom') L.herbs += it.q; else L.ores += it.q; daily('gather', it.id, it.q); });
      L.nodes[n.id] = Date.now() + K.respawn*1000;
      const p = n.g.position; ui.float(got.map(it => RPG.MATERIALS[it.id].i + '×' + it.q).join(' ') || 'нічого', p.x, p.y + 1.6, p.z, 'gold');
      C() && C().emit(p.x, p.y + .5, p.z, 16, K.color, 1.5, .6, .1, 1.5); C() && C().gainXp(2);
      save(); ui.hud();
    }, 900);
  }
  let nodeT = 0;
  function nodeTick(dt){ nodeT -= dt; if(nodeT > 0) return; nodeT = 1; const a = A.agent; nodes.forEach(n => { const d = Math.abs(n.x - a.x) + Math.abs(n.z - a.z); n.g.visible = d < 160 && nodeReady(n) && !A.under(); n.px.visible = n.g.visible; }); }

  // =====================================================================
  //  crafting
  // =====================================================================
  function have(id){ return RPG.countItem(P, id); }
  function craftSheet(tab){
    tab = tab || 'alchemy';
    const ST = [['alchemy', '⚗️ Алхімія'], ['cook', '🍲 Кухня'], ['forge', '🔨 Кування']];
    const inSettle = (() => { const wh = A.town.where(A.agent.x, A.agent.z); const z = zoneAt(A.agent.x, A.agent.z); return wh === 'town' || (z && z.safe); })();
    const list = RECIPES.filter(r => r.st === tab);
    let h = '<div class="lf-tabs">' + ST.map(([k, n]) => '<button class="gm-btn' + (k === tab ? ' primary' : '') + '" data-t="' + k + '">' + n + '</button>').join('') + '</div>';
    if(tab === 'forge' && !inSettle) h += '<p class="gm-note">Кувати можна лише в місті чи поселенні, де є кузня.</p>';
    h += list.map(r => { const ok = r.need.every(([id, q]) => have(id) >= q) && (tab !== 'forge' || inSettle);
      return '<div class="lf-row"><div><b>' + esc(r.n) + '</b><br><small>' + r.need.map(([id, q]) => (RPG.MATERIALS[id] ? RPG.MATERIALS[id].i + ' ' + RPG.MATERIALS[id].n : id) + ' ' + have(id) + '/' + q).join(' · ') + '</small></div><button class="gm-btn' + (ok ? ' primary' : '') + '" data-r="' + r.id + '"' + (ok ? '' : ' disabled') + '>Створити</button></div>'; }).join('');
    A.sheet({ title: 'Ремесло', html: h, buttons: [{ label: 'Закрити', fn: A.hide }], after: s => {
      s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => craftSheet(b.dataset.t));
      s.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { craft(RECIPES.find(r => r.id === b.dataset.r)); craftSheet(tab); });
    } });
  }
  function craft(r){
    if(!r.need.every(([id, q]) => have(id) >= q)) return;
    const o = r.out; let it = null;
    if(o.k === 'use' || o.k === 'mat') it = { k: o.k, id: o.id, q: o.q || 1 };
    else if(o.k === 'eq'){ const Cl = RPG.CLASSES[P.cls] || RPG.CLASSES.warrior; it = RPG.makeEquip(o.kind === 'weapon' ? Cl.wpn : o.kind, o.tier, o.rar); }
    if(it && !RPG.addItem(P, it)){ ui.toast('Рюкзак переповнений'); return; }
    r.need.forEach(([id, q]) => RPG.takeItem(P, id, q));
    if(o.k === 'buff') addBuff(o);
    L.crafted++; daily('craft');
    ui.toast('Створено: ' + (it ? RPG.itemIcon(it) + ' ' + RPG.itemName(it) : (o.i || '') + ' ' + r.n)); sfx('quest'); save(); ui.hud();
  }
  function addBuff(o){
    const c = C(); if(!c) return;
    c.H.buffs = c.H.buffs.filter(b => b.id !== o.id);
    c.H.buffs.push({ id: o.id, buff: o.buff || {}, t: o.dur, n: o.n || o.id, i: o.i || '✨', regen: o.regen });
  }

  // =====================================================================
  //  reputation
  // =====================================================================
  const tierOf = v => { let t = 0; REP_TIERS.forEach((r, i) => { if(v >= r[0]) t = i; }); return t; };
  function addRep(f, n){
    if(!FACTIONS[f] || !n) return; const before = tierOf(L.rep[f]); L.rep[f] = Math.max(0, L.rep[f] + n); const after = tierOf(L.rep[f]);
    if(after > before){ ui.toast(FACTIONS[f].i + ' ' + FACTIONS[f].n + ': тепер ви — «' + REP_TIERS[after][1] + '»! Знижка ' + Math.round(REP_TIERS[after][2]*100) + '%', 'big'); }
    save();
  }
  const KILL_REP = { grove: 'elves', darkwood: 'elves', mines: 'dwarves', ruins: 'dwarves', heath: 'beasts', camp: 'beasts' };

  // =====================================================================
  //  settlement shops
  // =====================================================================
  function shop(zid){
    const S = SHOPS[zid]; if(!S) return false;
    const render = () => {
      const dailyOffer=zid==='nfoodia'?tradeDay(today()).special:null;
      const goods=dailyOffer?[...S.goods,dailyOffer]:S.goods;
      const disc = (S.faction ? REP_TIERS[tierOf(L.rep[S.faction])][2] : 0) + (EV.cur === 'fair' ? .2 : 0);
      const price = g => Math.max(1, Math.round(g.price*(1 - disc)));
      const tier = S.faction ? tierOf(L.rep[S.faction]) : 9;
      let h = '<p style="font-size:12px;opacity:.75;margin:0 0 6px">У вас: 💰 ' + P.gold + (S.faction ? ' · ' + FACTIONS[S.faction].i + ' «' + REP_TIERS[tierOf(L.rep[S.faction])][1] + '» (' + L.rep[S.faction] + ')' : '') + (disc ? ' · знижка ' + Math.round(disc*100) + '%' : '') + '</p>';
      if(zid==='nfoodia')h+='<p style="font-size:12px">Торгова гільдія · Харизма '+NFOODIA_PROFILE.charisma+'/100 · Удача '+NFOODIA_PROFILE.luck+'/100'+(dailyOffer?' · Спеціальна пропозиція дня':'')+'</p>';
      h += goods.map((g, i) => {
        const nm = g.mat ? RPG.MATERIALS[g.mat].i + ' ' + RPG.MATERIALS[g.mat].n + ' ×' + g.q : g.use ? RPG.CONSUMABLES[g.use].i + ' ' + RPG.CONSUMABLES[g.use].n : g.i + ' ' + g.n;
        const lock = g.rep && tier < g.rep; const owned = g.kind === 'rod' && L.rod >= g.rod;
        const extra = g.bonus ? '<br><small>' + Object.entries(g.bonus).map(([k, v]) => '+' + v + ' ' + (RPG.BONUS_N[k] || k)).join(', ') + '</small>' : '';
        return '<div class="lf-row"><div>' + esc(nm) + extra + (lock ? '<br><small>🔒 потрібна репутація «' + REP_TIERS[g.rep][1] + '»</small>' : '') + '</div><button class="gm-btn' + (lock || owned ? '' : ' primary') + '" data-b="' + i + '" data-item-id="' + (g.mat||g.use||g.reviewAsset||'') + '"' + (lock || owned || P.gold < price(g) ? ' disabled' : '') + '>' + (owned ? 'Є' : price(g) + ' 💰') + '</button></div>'; }).join('');
      A.sheet({ title: S.n, html: h, buttons: [{ label: 'Продати речі', fn: () => ui.inventory('sell') }, { label: 'Закрити', fn: A.hide }], after: s => {
        s.querySelectorAll('[data-b]').forEach(b => b.onclick = () => {
          const g = goods[+b.dataset.b]; if(!g)return;const pr = price(g); if(P.gold < pr || (g.rep&&tier<g.rep)) return;
          let it = null;
          if(g.mat) it = { k: 'mat', id: g.mat, q: g.q }; else if(g.use) it = { k: 'use', id: g.use, q: 1 };
          else if(g.kind === 'rod'){ L.rod = Math.max(L.rod, g.rod); }
          else { it = RPG.makeEquip(g.kind, g.tier, g.rar); it.n = g.n; it.i = g.i; it.bonus = Object.assign({}, g.bonus); if(g.reviewAsset)it.reviewAsset=g.reviewAsset; }
          if(it && !RPG.addItem(P, it)){ ui.toast('Рюкзак переповнений'); return; }
          P.gold -= pr; if(S.faction){const gain=Math.max(2,Math.round(pr/60));addRep(S.faction,zid==='nfoodia'?tradeRep(gain):gain);}
          ui.toast('Куплено: ' + (it ? RPG.itemIcon(it) + ' ' + RPG.itemName(it) : g.i + ' ' + g.n)); sfx('coin'); save(); ui.hud(); render(); });
      } });
    };
    render(); return true;
  }
  function nfoodiaGuild(){
    const day=tradeDay(today()),o=day.order,mat=RPG.MATERIALS[o.item],rep=L.rep.nfoodia,tier=tierOf(rep);
    const available=RPG.countItem(P,o.item),completed=L.nfoodia.claimed===day.date;
    const h='<p>Власниця: Аурелія Вельмонт</p><p>Харизма '+NFOODIA_PROFILE.charisma+'/100 · Удача '+NFOODIA_PROFILE.luck+'/100</p><p>Репутація: '+rep+' · «'+REP_TIERS[tier][1]+'» · виконано замовлень: '+L.nfoodia.deliveries+'</p><hr><b>Торгове замовлення дня</b><p>'+esc(mat.n)+' '+Math.min(available,o.q)+'/'+o.q+' · '+o.gold+' 💰 · +'+tradeRep(o.rep)+' репутації</p><p>'+(completed?'Замовлення виконано. Наступне — завтра.':available>=o.q?'Готово до здачі.':'Потрібно зібрати товари.')+'</p>';
    A.sheet({title:'Торгова гільдія NFoodia',html:h,buttons:[{label:'Здати замовлення',fn:()=>{
      const current=tradeDay(today()),req=current.order;
      if(!canDeliver(current.date,L.nfoodia.claimed,RPG.countItem(P,req.item),req.q)){ui.toast('Замовлення вже виконано або бракує товарів');nfoodiaGuild();return;}
      RPG.takeItem(P,req.item,req.q);L.nfoodia.claimed=current.date;L.nfoodia.deliveries++;P.gold+=req.gold;addRep('nfoodia',tradeRep(req.rep));save();ui.hud();ui.toast('Замовлення NFoodia виконано · +'+req.gold+' 💰');nfoodiaGuild();
    }},{label:'Магазин NFoodia',fn:()=>shop('nfoodia')},{label:'Закрити',fn:A.hide}]});
  }
  function sellFish(){
    let gold = 0, n = 0; P.inv.slice().forEach(it => { if(it.k === 'mat' && FISH_IDS.has(it.id)){ gold += RPG.MATERIALS[it.id].price*(it.q || 1); n += it.q || 1; P.inv.splice(P.inv.indexOf(it), 1); } });
    if(!n){ ui.toast('У вас немає риби'); return; }
    P.gold += gold; ui.toast('🐟 Продано ' + n + ' риб за ' + gold + ' 💰'); sfx('coin'); save(); ui.hud();
  }

  // =====================================================================
  //  world events (shared by everyone: derived from the clock)
  // =====================================================================
  const EV = { cur: null, slot: -1, start: 0, end: 0, raidIdx: [], raidOn: false, raidWon: false };
  const EV_N = { moon: '🌕 Кривавий місяць — монстри лютіші, але щедріші (досвід і здобич ×1.5)', raid: '⚔️ Набіг на хутір Вербівка! Гобліни нападають — на допомогу!', fair: '🎪 Ярмарок: знижка 20% у крамницях поселень', rift: '🌀 Міжсвітовий розлом — біля Святилища Велеса з’явилися космонавти', demon:'👹 Вторгнення демонів — маска Хання пробудилася біля Руїн мертвих!' };
  const FORCE = {};
  function evFor(slot){ if(FORCE.event !== undefined) return FORCE.event; const h = hash('ev' + slot) % 100; return h < 22 ? 'moon' : h < 36 ? 'raid' : h < 46 ? 'fair' : h < 51 ? 'rift' : h < 51+DEMON_INVASION.chance ? 'demon' : null; }
  const SLOT = 40*60*1000;
  function evTick(){
    const now = Date.now(), slot = Math.floor(now/SLOT), t0 = slot*SLOT;
    let cur = evFor(slot); const end = cur === 'raid' ? t0 + 15*60*1000 : cur==='rift' ? (FORCE.event==='rift'?now+12*60*1000:t0+12*60*1000) : cur==='demon'?(FORCE.event==='demon'?now+DEMON_INVASION.duration:t0+DEMON_INVASION.duration):t0 + SLOT; if(now > end) cur = null;
    if(slot !== EV.slot || cur !== EV.cur){
      const was = EV.cur; EV.slot = slot; EV.cur = cur; EV.end = end;
      if(cur && cur !== was){ ui.toast(EV_N[cur], 'big'); if(cur === 'raid' || cur === 'moon' || cur==='demon') extraSfx('horn'); }
      if(was === 'raid' && cur !== 'raid') raidStop();
    }
    if(cur === 'raid') raidRun();
    syncRift(cur==='rift',slot);
    syncDemonInvasion(cur==='demon',slot);
    evEl.style.display = cur ? '' : 'none';
    if(cur){ const left = Math.max(0, Math.round((end - now)/60000)); evEl.textContent = EV_N[cur].split(' — ')[0].split('!')[0] + ' · ще ' + left + ' хв'; }
  }
  const demonMarker=new THREE.Group();demonMarker.name='event:hannya-mask';const [mx,mz]=DEMON_INVASION.marker;
  const [maskX,maskZ]=A.town.resolve(mx,mz,.65);demonMarker.position.set(maskX,heightAt(maskX,maskZ),maskZ);
  const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.7,.85,.78,8),new THREE.MeshStandardMaterial({color:'#4d4b50',roughness:.93}));plinth.position.y=.39;demonMarker.add(plinth);
  const sigil=new THREE.Mesh(new THREE.TorusGeometry(.92,.045,8,36),new THREE.MeshBasicMaterial({color:'#ff5d36',transparent:true,opacity:.75,depthWrite:false}));sigil.rotation.x=-Math.PI/2;sigil.position.y=.05;sigil.visible=false;demonMarker.add(sigil);
  const omen=new THREE.Sprite(new THREE.SpriteMaterial({map:softSprite(),color:'#ff351e',transparent:true,opacity:.65,depthWrite:false,blending:THREE.AdditiveBlending}));omen.scale.set(3.4,3.4,1);omen.position.y=1.5;omen.visible=false;demonMarker.add(omen);scene.add(demonMarker);A.town.addDecorCollider({type:'circle',x:maskX,z:maskZ,r:.85,h:2.2});A.landmark?.('Маска Хання',maskX,demonMarker.position.y+2.6,maskZ);
  let demonMaskStatus='idle',demonSlot=null,demonWon=false,demonMaskMeshes=0;
  function ensureDemonMask(){if(demonMaskStatus!=='idle')return;demonMaskStatus='loading';F.make({body:REVIEW_EVENTS[0].id,height:REVIEW_EVENTS[0].h}).then(f=>{f.obj.position.y=.80;f.obj.name='hannya:original-model';f.obj.traverse(o=>{if(o.isMesh)demonMaskMeshes++;});demonMarker.add(f.obj);demonMaskStatus='ready';}).catch(e=>{demonMaskStatus='error';console.warn('Hannya mask unavailable',e);});}
  function syncDemonInvasion(active,slot){
    const c=C();if(!c)return;const ms=c.monsters.filter(m=>m.eventId==='demon');
    if(!active){if(demonSlot!==null){for(const m of ms)c.eventMonster(m,false);demonSlot=null;demonWon=false;}sigil.visible=false;omen.visible=false;return;}
    ensureDemonMask();
    if(demonSlot!==slot){demonSlot=slot;demonWon=false;for(const m of ms)c.eventMonster(m,true);}
    if(!demonWon&&ms.length&&ms.every(m=>m.dead)){demonWon=true;ui.toast('Вторгнення демонів відбито! Маска Хання згасла.','big');}
    sigil.visible=omen.visible=!demonWon;
  }
  const evEl = document.createElement('div'); evEl.className = 'lf-ev'; evEl.style.display = 'none'; root.appendChild(evEl);
  // raid monsters: extra spawns near the farm, dormant until the event
  function preSpawns(spawns){
    rosterSpawns(spawns);   // approved models as monsters, animals and bosses (before the raid block!)
    const FARM = ZONES.find(z => z.id === 'farm'); EV.raidStart = spawns.length;
    const types = ['goblin', 'goblin', 'goblin_sh', 'goblin', 'goblin_sh', 'goblin'];
    types.forEach((type, i) => { const a = i/types.length*Math.PI*2 + .3, r = FARM.r*.75; spawns.push({ type, x: FARM.x + Math.cos(a)*r, z: FARM.z + Math.sin(a)*r, wander: 6, raid: true }); });
    const z=ZONES.find(z=>z.id===DEMON_INVASION.zone);for(const [i,type] of DEMON_INVASION.types.entries()){const [dx,dz]=DEMON_INVASION.offsets[i],x=z.x+dx,y=z.z+dz;spawns.push({type,x,z:y,wander:4,dormant:true,eventId:'demon'});}
  }
  function postCombat(c){
    EV.raidIdx = c.monsters.filter(m => m.i >= EV.raidStart&&!m.eventId).map(m => m.i);
    raidMons().forEach(m => { m.dead = true; m.dormant = true; m.deadT = 0; m.hp = 0; });
  }
  const raidMons = () => { const c = C(); return c ? c.monsters.filter(m => EV.raidIdx.includes(m.i)) : []; };
  function raidRun(){
    const ms = raidMons(); if(!ms.length) return;
    if(!EV.raidOn){ EV.raidOn = true; EV.raidWon = false; EV.raidKills = 0; ms.forEach(m => { m.dormant = false; m.deadT = 1e6; }); }
    else if(!EV.raidWon && ms.every(m => m.dead) && EV.raidKills > 0){ EV.raidWon = true; ms.forEach(m => { m.dormant = true; });
      if(EV.raidKills >= 2){ L.raids = (L.raids || 0) + 1; P.gold += 150; ui.toast('🏆 Набіг відбито! Фермер Петро дякує: +150 💰', 'big'); addRep('beasts', 20); save(); ui.hud(); } }
  }
  function raidStop(){ EV.raidOn = false; raidMons().forEach(m => { m.dormant = true; if(!m.dead){ m.dead = true; m.hp = 0; m.deadT = 0; if(m.fig) m.fig.obj.visible = false; } }); }
  function mods(){ return EV.cur === 'moon' ? { matk: 1.3, xp: 1.5, loot: 1.5 } : { matk: 1, xp: 1, loot: 1 }; }

  // =====================================================================
  //  weather (clock-driven, the same for everyone)
  // =====================================================================
  const W = { rain: 0, fog: 0, storm: 0, kind: 'clear', flash: 0, nextBolt: 8 };
  const W_N = { clear: '☀️ Ясно', cloudy: '⛅ Хмарно', rain: '🌧 Дощ', fog: '🌫 Туман', storm: '⛈ Гроза' };
  function weatherKind(){ if(FORCE.weather) return FORCE.weather; const s = Math.floor(Date.now()/(20*60*1000)); const h = hash('w' + s) % 100; return h < 52 ? 'clear' : h < 68 ? 'cloudy' : h < 84 ? 'rain' : h < 90 ? 'fog' : 'storm'; }
  const N_DROPS = 1400, rainGeo = new THREE.BufferGeometry(), rainPos = new Float32Array(N_DROPS*6);
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: '#a8b8c8', transparent: true, opacity: 0, depthWrite: false });
  const rainMesh = new THREE.LineSegments(rainGeo, rainMat); rainMesh.frustumCulled = false; scene.add(rainMesh);
  for(let i = 0; i < N_DROPS; i++){ const x = (Math.random() - .5)*50, y = Math.random()*30, z = (Math.random() - .5)*50; rainPos.set([x, y, z, x - .06, y - .7, z], i*6); }
  const boltLight = new THREE.HemisphereLight('#d8e4ff', '#405070', 0); scene.add(boltLight);
  const moonLight = new THREE.HemisphereLight('#ff3a2a', '#401010', 0); scene.add(moonLight);
  let lastKind = null;
  function weatherTick(dt){
    const k = weatherKind(); W.kind = k;
    if(k !== lastKind){const w=root.querySelector('.gm-weather');if(w){w.textContent=({clear:'☀️',cloudy:'⛅',rain:'🌧️',fog:'🌫️',storm:'⛈️'})[k];w.setAttribute('aria-label',W_N[k]);w.title=W_N[k];}if(lastKind)ui.toast('Погода: '+W_N[k]);lastKind=k;}
    const tr = { clear: [0, 0, 0], cloudy: [0, 0, 0], rain: [.85, .1, 0], fog: [0, 1, 0], storm: [1, .2, 1] }[k];
    const s = Math.min(1, dt*.15); W.rain += (tr[0] - W.rain)*s; W.fog += (tr[1] - W.fog)*s; W.storm += (tr[2] - W.storm)*s;
    const hide = A.under() || interior;
    rainMat.opacity = hide ? 0 : W.rain*.42; rainMesh.visible = rainMat.opacity > .01;
    if(rainMesh.visible){ const cp = A.camera.position; rainMesh.position.set(cp.x, cp.y - 12, cp.z);
      const fall = dt*22; for(let i = 0; i < N_DROPS; i++){ const o = i*6; let y = rainPos[o + 1] - fall; if(y < 0){ y += 30; rainPos[o] = (Math.random() - .5)*50; rainPos[o + 2] = (Math.random() - .5)*50; } rainPos[o + 1] = y; rainPos[o + 3] = rainPos[o] - .06; rainPos[o + 4] = y - .7; rainPos[o + 5] = rainPos[o + 2]; }
      rainGeo.attributes.position.needsUpdate = true; }
    rainSound(hide ? 0 : W.rain);
    W.flash = Math.max(0, W.flash - dt*5);
    if(W.storm > .6 && !hide){ W.nextBolt -= dt; if(W.nextBolt <= 0){ W.nextBolt = 6 + Math.random()*12; W.flash = 1; setTimeout(() => extraSfx('thunder'), 300 + Math.random()*1500); } }
    boltLight.intensity = W.flash*4;
    moonLight.intensity = EV.cur === 'moon' && A.sky.state.lampLevel > .4 && !hide ? .35 : 0;
  }
  let fogBase = .003, fogSet = null, fogCol = null; const fogColSet = new THREE.Color(), _red = new THREE.Color('#5a1010'), _grey = new THREE.Color('#8a949e');
  function post(){
    if(A.under() || interior) return;
    const f = scene.fog;
    if(f){ // the sky sets fog only now and then: always work from its own value, never compound ours
      if(fogSet === null || Math.abs(f.density - fogSet) > 1e-9) fogBase = f.density;
      if(!fogCol || !f.color.equals(fogColSet)) fogCol = f.color.clone();
      f.density = fogBase*(1 + W.fog*.7 + W.rain*.2); fogSet = f.density;
      f.color.copy(fogCol); if(EV.cur === 'moon' && A.sky.state.lampLevel > .4) f.color.lerp(_red, .3); else f.color.lerp(_grey, W.rain*.15 + W.fog*.15); fogColSet.copy(f.color); }
    A.renderer.toneMappingExposure *= 1 - W.rain*.1 - W.fog*.03 + W.flash*.8;
  }

  // =====================================================================
  //  daily errands
  // =====================================================================
  function dailyList(){
    const d = today();
    if(!L.daily || L.daily.date !== d){
      const R = rng(hash(d + ':' + (P.id || 1))); const pool = DAILY_POOL.filter(q => P.lvl >= q.lvl).slice(); const pick = [];
      while(pick.length < 3 && pool.length){ pick.push(pool.splice(Math.floor(R()*pool.length), 1)[0].id); }
      L.daily = { date: d, list: pick.map(id => ({ id, prog: 0, done: false })) }; save();
    }
    return L.daily.list.map(a => ({ a, Q: DAILY_POOL.find(q => q.id === a.id) })).filter(x => x.Q);
  }
  function daily(type, item, q){
    dailyList().forEach(({ a, Q }) => {
      if(a.done) return;
      let inc = 0;
      if(type === 'kill' && Q.type === 'kill' && Q.target.includes(item)) inc = 1;
      if(type === 'gather' && Q.type === 'gather' && Q.item === item) inc = q || 1;
      if(type === 'fish' && Q.type === 'fish' && item !== 'boot') inc = 1;
      if(type === 'fish' && Q.type === 'fishid' && Q.item === item) inc = 1;
      if(type === 'visit' && Q.type === 'visit' && Q.zone === item) inc = 1;
      if(type === 'craft' && Q.type === 'craft') inc = 1;
      if(!inc) return;
      a.prog = Math.min(Q.need, a.prog + inc);
      if(a.prog >= Q.need){ a.done = true; L.dailyDone = (L.dailyDone || 0) + 1; P.gold += Q.gold; C() && C().gainXp(Q.xp); if(Q.rep) addRep(Q.rep[0], Q.rep[1]);
        ui.toast('📜 Доручення «' + Q.n + '» виконано: +' + Q.gold + ' 💰', 'big'); sfx('quest'); ui.hud(); }
      save();
    });
  }

  // =====================================================================
  //  kills: daily, reputation, party share, blood moon count
  // =====================================================================
  function onKill(m){
    daily('kill', m.type);
    const z = zoneAt(m.sx, m.sz); if(z && KILL_REP[z.id]) addRep(KILL_REP[z.id], m.def.boss ? 40 : 1);
    if(m.type === 'wolf_alpha') addRep('beasts', 120);
    if(EV.cur === 'moon') L.moonKills = (L.moonKills || 0) + 1;
    if(EV.raidIdx.includes(m.i)) EV.raidKills = (EV.raidKills || 0) + 1;
    if(partyNear(m.x, m.z)) L.partyKills = (L.partyKills || 0) + 1;
    tut('kill');
  }
  // a party member killed it near me: I get half the experience and some coin
  function partyShare(m){
    if(!partyNear(m.x, m.z) || Math.hypot(m.x - A.agent.x, m.z - A.agent.z) > 45) return null;
    return { xp: .5, gold: .35 };
  }

  // =====================================================================
  //  party (P2P presence fields) — invite, accept, ping, arrows
  // =====================================================================
  const party = { id: lsGet('fantes-game-party', null), invite: null, inviteSeq: 0, ping: null, pingSeq: 0 };
  const remoteP = new Map(); // peer -> { name, pt, x, z, ping }
  let myInv = null;
  function presence(){ return { pt: party.id || '', iv: myInv, pg: party.ping ? [party.ping.seq, Math.round(party.ping.x*10), Math.round(party.ping.z*10)] : null }; }
  function remote(peer, p, r){
    let q = remoteP.get(peer); if(!q){ q = { peer, seenInv: null, seenPing: null }; remoteP.set(peer, q); }
    q.name = r.name; q.x = r.x; q.z = r.z; q.dead = r.dead; q.pt = typeof p.pt === 'string' ? p.pt.slice(0, 12) : '';
    // invite addressed to me?
    if(Array.isArray(p.iv) && p.iv[0] === (A.net.me || 'me') && q.seenInv !== p.iv[2]){ q.seenInv = p.iv[2]; offerInvite(q, String(p.iv[1]).slice(0, 12)); }
    if(Array.isArray(p.pg) && q.seenPing !== p.pg[0] && q.pt && q.pt === party.id){ q.seenPing = p.pg[0]; addPing((+p.pg[1] || 0)/10, (+p.pg[2] || 0)/10, q.name); }
  }
  function gone(peer){ remoteP.delete(peer); }
  const members = () => [...remoteP.values()].filter(q => party.id && q.pt === party.id);
  function partyNear(x, z){ return members().some(q => !q.dead && Math.hypot(q.x - x, q.z - z) < 50); }
  function setParty(id){ party.id = id; lsSet('fantes-game-party', id); bPing.style.display = id ? '' : 'none'; }
  setParty(party.id);
  function offerInvite(q, id){
    A.sheet({ title: '🤝 Запрошення до загону', html: '<p><b>' + esc(q.name) + '</b> кличе вас до свого загону. У загоні ви ділите досвід за спільні перемоги, бачите стрілки до друзів і позначки «сюди!».</p>', buttons: [
      { label: 'Приєднатися', primary: true, fn: () => { setParty(id); A.hide(); ui.toast('Ви в загоні з ' + esc(q.name)); } }, { label: 'Ні, дякую', ghost: true, fn: A.hide }] });
  }
  function partySheet(){
    const others = [...remoteP.values()];
    let h = '<p>' + (party.id ? 'Ви в загоні. Учасники поруч ділять досвід за спільні перемоги, бачать стрілки одне до одного й позначки 📍 (G).' : 'Створіть загін і запросіть гравців, які зараз у світі.') + '</p>';
    h += others.length ? others.map(q => '<div class="lf-row"><span>' + esc(q.name || 'Гравець') + (q.pt && q.pt === party.id ? ' <small>· у загоні</small>' : '') + '</span>' + (q.pt && q.pt === party.id ? '' : '<button class="gm-btn primary" data-inv="' + esc(q.peer) + '">Запросити</button>') + '</div>').join('') : '<p class="gm-note">Зараз у світі нікого, крім вас. Надішліть друзям посилання на гру.</p>';
    A.sheet({ title: '👥 Загін', html: h, buttons: [party.id ? { label: 'Покинути загін', fn: () => { setParty(null); A.hide(); } } : { label: 'Створити загін', primary: true, fn: () => { setParty('p' + Math.floor(Math.random()*1e8).toString(36)); partySheet(); } }, { label: 'Закрити', fn: A.hide }], after: s => {
      s.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => { if(!party.id) setParty('p' + Math.floor(Math.random()*1e8).toString(36)); party.inviteSeq++; myInv = [b.dataset.inv, party.id, party.inviteSeq]; ui.toast('Запрошення надіслано'); b.disabled = true; });
    } });
  }
  const pings = [];
  function addPing(x, z, who){
    const g = new THREE.Group(); const beam = new THREE.Mesh(new THREE.CylinderGeometry(.15, .35, 14, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#7ad8ff', transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    beam.position.y = 7; g.add(beam); const ring = new THREE.Mesh(new THREE.RingGeometry(.6, .9, 32), beam.material); ring.rotation.x = -Math.PI/2; ring.position.y = .08; g.add(ring);
    g.position.set(x, heightAt(x, z), z); scene.add(g);
    const el = document.createElement('div'); el.className = 'lf-ping'; el.textContent = '📍 ' + (who || 'Сюди!'); root.appendChild(el);
    pings.push({ g, el, t: 14, x, z }); extraSfx('bite');
  }
  let lastTap = null;
  function ping(){
    if(!party.id) return;
    const p = lastTap && performance.now() - lastTap.t < 8000 ? lastTap : { x: A.agent.x, z: A.agent.z };
    party.pingSeq++; party.ping = { seq: party.pingSeq, x: p.x, z: p.z }; addPing(p.x, p.z, 'Ви');
  }
  const arrows = new Map(); const _v = new THREE.Vector3();
  function arrowsTick(dt){
    const w = root.clientWidth, h = root.clientHeight;
    const ms = members(); const seen = new Set();
    ms.forEach(q => {
      seen.add(q.peer); let el = arrows.get(q.peer);
      if(!el){ el = document.createElement('div'); el.className = 'lf-arrow'; el.innerHTML = '<i>➤</i><span></span>'; el.querySelector('i').style.cssText = 'background:none;font-style:normal;font-size:20px;color:#7ad8ff;text-shadow:0 0 6px #000;transform-origin:11px 11px'; root.appendChild(el); arrows.set(q.peer, el); }
      _v.set(q.x, heightAt(q.x, q.z) + 1.4, q.z).project(A.camera);
      const on = _v.z < 1 && Math.abs(_v.x) < .92 && Math.abs(_v.y) < .88;
      const d = Math.round(Math.hypot(q.x - A.agent.x, q.z - A.agent.z));
      if(on || interior){ el.style.display = 'none'; return; }
      el.style.display = '';
      let x = _v.x, y = _v.y; if(_v.z >= 1){ x = -x; y = -y; }
      const ang = Math.atan2(-y, x); const R = .86; const k = R/Math.max(Math.abs(Math.cos(ang)), Math.abs(Math.sin(ang)));
      const sx = (Math.cos(ang)*k*.5 + .5)*w, sy = (Math.sin(ang)*k*.5 + .5)*h;
      el.style.left = Math.max(16, Math.min(w - 120, sx)) + 'px'; el.style.top = Math.max(60, Math.min(h - 40, sy)) + 'px';
      el.querySelector('i').style.transform = 'rotate(' + ang + 'rad)'; el.querySelector('span').textContent = (q.name || 'Друг') + ' · ' + d + ' м';
    });
    arrows.forEach((el, peer) => { if(!seen.has(peer)){ el.remove(); arrows.delete(peer); } });
    for(let i = pings.length - 1; i >= 0; i--){ const pg = pings[i]; pg.t -= dt; pg.g.children[0].material.opacity = Math.min(.5, pg.t*.1)*(.7 + Math.sin(performance.now()*.008)*.3);
      _v.set(pg.x, heightAt(pg.x, pg.z) + 3, pg.z).project(A.camera); const vis = _v.z < 1 && !interior; pg.el.style.display = vis ? '' : 'none'; if(vis){ pg.el.style.left = ((_v.x*.5 + .5)*w - 30) + 'px'; pg.el.style.top = ((-_v.y*.5 + .5)*h) + 'px'; }
      if(pg.t <= 0){ scene.remove(pg.g); pg.el.remove(); pings.splice(i, 1); } }
  }

  // =====================================================================
  //  bestiary, achievements, reputation, errands: the adventure book
  // =====================================================================
  function book(tab){
    tab = tab || 'daily'; tut('book');
    const T = [['daily', '📜 Доручення'], ['rep', '🤝 Репутація'], ['beasts', '🐉 Бестіарій'], ['ach', '🏆 Досягнення'], ['party', '👥 Загін']];
    if(tab === 'party'){ partySheet(); return; }
    let h = '<div class="lf-tabs">' + T.map(([k, n]) => '<button class="gm-btn' + (k === tab ? ' primary' : '') + '" data-t="' + k + '">' + n + '</button>').join('') + '</div>';
    if(tab === 'daily'){
      h += '<p style="opacity:.75;font-size:13px">Нові доручення щодня. Погода зараз: ' + W_N[W.kind] + '.' + (EV.cur ? '<br><b>Подія: ' + EV_N[EV.cur] + '</b>' : '') + '</p>';
      h += dailyList().map(({ a, Q }) => '<div class="lf-row"><div style="flex:1"><b>' + (a.done ? '✅ ' : '') + esc(Q.n) + '</b><br><small>' + esc(Q.d) + ' · ' + Q.gold + ' 💰, ' + Q.xp + ' XP' + (Q.rep ? ', ' + FACTIONS[Q.rep[0]].i + '+' + Q.rep[1] : '') + '</small><div class="lf-bar"><i style="width:' + (a.prog/Q.need*100) + '%"></i></div></div><small>' + a.prog + '/' + Q.need + '</small></div>').join('');
    } else if(tab === 'rep'){
      h += Object.entries(FACTIONS).map(([k, f]) => { const v = L.rep[k], t = tierOf(v), nx = REP_TIERS[t + 1]; return '<div class="lf-row"><div style="flex:1"><b>' + f.i + ' ' + f.n + '</b><br><small>«' + REP_TIERS[t][1] + '» · знижка ' + Math.round(REP_TIERS[t][2]*100) + '%' + (nx ? ' · до «' + nx[1] + '» ще ' + (nx[0] - v) : '') + '</small><div class="lf-bar"><i style="width:' + (nx ? (v - REP_TIERS[t][0])/(nx[0] - REP_TIERS[t][0])*100 : 100) + '%"></i></div></div><small>' + v + '</small></div>'; }).join('');
      h += '<p class="gm-note">Репутацію дають: доручення, покупки в їхніх крамницях, розмови й допомога, а також бої з монстрами поблизу їхніх земель. Ельфи цінують захист Гаю й Темного лісу, гноми — шахт і руїн, звіролюди — Вовчих пагорбів.</p>';
    } else if(tab === 'beasts'){
      const list = Object.entries(RPG.MONSTERS);
      h += '<p style="opacity:.75;font-size:13px">Відкрито ' + list.filter(([k]) => P.kills[k]).length + ' з ' + list.length + '. Здобич відкривається після 5 перемог.</p>';
      h += list.map(([k, m]) => { const n = P.kills[k] || 0; if(!n) return '<div class="lf-row"><span>❔ ???</span><small>' + (m.boss ? 'бос' : 'рів. ' + m.lvl[0] + '–' + m.lvl[1]) + '</small></div>';
        return '<div class="lf-row"><div><b>' + (m.boss ? '👑 ' : m.calamity ? '☠ ' : '') + esc(m.n) + '</b><br><small>рів. ' + m.lvl[0] + '–' + m.lvl[1] + ' · ❤ ' + m.hp + ' · ⚔ ' + m.atk + (m.undead ? ' · нежить' : '') + (n >= 5 ? '<br>Здобич: ' + m.drops.map(d => RPG.MATERIALS[d[0]] ? RPG.MATERIALS[d[0]].i + ' ' + RPG.MATERIALS[d[0]].n : d[0]).join(', ') : '') + '</small></div><small>×' + n + '</small></div>'; }).join('');
    } else if(tab === 'ach'){
      const got = ACHIEVEMENTS.filter(a => L.ach[a.id]).length;
      h += '<p style="opacity:.75;font-size:13px">Здобуто ' + got + ' з ' + ACHIEVEMENTS.length + '</p>' + ACHIEVEMENTS.map(a => { const v = Math.min(a.goal, a.c(L, P) || 0), ok = !!L.ach[a.id];
        return '<div class="lf-row" style="' + (ok ? '' : 'opacity:.75') + '"><div style="flex:1"><b>' + (ok ? '🏆 ' : '🔸 ') + esc(a.n) + '</b><br><small>' + esc(a.d) + ' · ' + [a.gold ? a.gold + ' 💰' : '', a.sparks ? a.sparks + ' ✦' : ''].filter(Boolean).join(' ') + '</small>' + (ok ? '' : '<div class="lf-bar"><i style="width:' + (v/a.goal*100) + '%"></i></div>') + '</div><small>' + (ok ? '✔' : v + '/' + a.goal) + '</small></div>'; }).join('');
    }
    A.sheet({ title: 'Книга пригод', html: h, buttons: [{ label: 'Закрити', fn: A.hide }], after: s => s.querySelectorAll('[data-t]').forEach(b => b.onclick = () => book(b.dataset.t)) });
  }
  let achT = 2;
  function achTick(dt){
    achT -= dt; if(achT > 0) return; achT = 2;
    ACHIEVEMENTS.forEach(a => { if(L.ach[a.id]) return; let v = 0; try{ v = a.c(L, P) || 0; }catch(e){} if(v >= a.goal){ L.ach[a.id] = today(); if(a.gold) P.gold += a.gold; if(a.sparks){ const S = saveGet(); S.sparks = (S.sparks || 0) + a.sparks; saveCommit(); }
      ui.toast('🏆 Досягнення: «' + a.n + '»' + (a.gold ? ' +' + a.gold + ' 💰' : '') + (a.sparks ? ' +' + a.sparks + ' ✦' : ''), 'big'); save(); ui.hud(); } });
    // zone visits for errands
    const z = zoneAt(A.agent.x, A.agent.z); if(z) daily('visit', z.id);
  }

  // =====================================================================
  //  dialogues with choices
  // =====================================================================
  function talk(n){
    if(n.def.event&&!n.eventActive)return false;
    const D = DIALOGS[n.def.id]; if(!D) return false;
    L.talked[n.def.id] = 1; save();
    const show = key => {
      if(key === 'end' || !D[key]){ A.hide(); return; }
      const node = D[key];
      A.sheet({ title: n.def.name, html: '<div class="lf-dlg"><p>' + esc(node.t) + '</p></div>', buttons: node.a.map(ans => ({ label: ans.t, fn: () => { if(ans.fx && effect(ans.fx, n) === 'stay') return; if(ans.go) show(ans.go); else if(!ans.fx || !(ans.fx.open || ans.fx.shop)) A.hide(); } })) });
      if(!interior) A.say(n, node.t.length > 90 ? node.t.slice(0, 88) + '…' : node.t);
    };
    show('s'); return true;
  }
  async function santaOutfit(n,body){
    if(n.def.id!=='r_santa_claus'||!['nm_review_santa_claus','nm_review_santa_workshop'].includes(body)||n.outfitBusy)return;
    if(!n.inst){ui.toast('Модель ще завантажується');return;}
    if(n.inst.body===body)return;
    n.outfitBusy=true;
    try{n.outfits||=new Map();n.outfits.set(n.inst.body,n.inst);let next=n.outfits.get(body);
      if(!next){next=await F.make({body,height:n.def.height});if(next.body!==body)throw Error('Wrong outfit model');n.outfits.set(body,next);}
      n.obj.remove(n.inst.obj);n.obj.add(next.obj);n.inst=next;n.shadowOn=undefined;next.play('Idle');ui.toast(body==='nm_review_santa_workshop'?'Санта перевдягнувся у сорочку':'Санта одягнув святковий костюм');
    }catch(e){console.warn('Santa outfit',e);ui.toast('Не вдалося змінити вбрання');}finally{n.outfitBusy=false;}
  }
  function effect(fx, n){
    if(fx.mageHerbs){
      if(n.def.id!=='r_wandering_mage')return 'stay';
      if(L.mageHerbsDone){ui.toast('Доручення вже виконано');return 'stay';}
      if(have('herb')<3){ui.toast('Потрібно три болотяні трави');return 'stay';}
      RPG.takeItem(P,'herb',3);P.gold+=120;L.mageHerbsDone=true;save();ui.hud();ui.toast('Доручення Ореста виконано · +120 💰');
    }
    if(fx.mageWard){
      if(n.def.id!=='r_wandering_mage')return 'stay';
      const q=mageWardQuest(L,have);
      if(q.status!=='ready'){ui.toast(q.status==='locked'?'Спершу виконайте доручення з травами':q.status==='done'?'Доручення вже виконано':'Потрібно дві ектоплазми та один місячний камінь');return 'stay';}
      for(const [id,qty] of q.items)RPG.takeItem(P,id,qty);
      P.gold+=q.gold;L.mageWardDone=true;save();ui.hud();ui.toast('Печатка захисту · +'+q.gold+' золота');
    }
    if(fx.sentinelDiscovery){if(n.def.id!==fx.sentinelDiscovery)return 'stay';if(discoverSentinel(L,n.def.id)){save();ui.toast('Досліджено давніх вартових: '+sentinelCount(L)+'/2');}}
    if(fx.santaOutfit){void santaOutfit(n,fx.santaOutfit);return 'stay';}
    if(fx.nfoodiaGuild){nfoodiaGuild();return 'stay';}
    if(fx.give){ const [id, q] = fx.give; if(have(id) < q){ ui.toast('Не вистачає: ' + RPG.MATERIALS[id].i + ' ' + RPG.MATERIALS[id].n + ' ' + have(id) + '/' + q); return 'stay'; } RPG.takeItem(P, id, q); }
    if(fx.gold){ if(fx.gold < 0 && P.gold < -fx.gold){ ui.toast('Не вистачає золота'); return 'stay'; } P.gold += fx.gold; if(fx.gold > 0) ui.toast('+' + fx.gold + ' 💰'); }
    if(fx.item){ RPG.addItem(P, Object.assign({}, fx.item)); ui.toast('Отримано: ' + RPG.itemIcon(fx.item) + ' ' + RPG.itemName(fx.item)); }
    if(fx.rep) addRep(fx.rep[0], fx.rep[1]);
    if(fx.buff){ addBuff(fx.buff); ui.toast(fx.buff.i + ' ' + (fx.buff.n || 'Благословення')); }
    if(fx.say){ if(interior) ui.toast('«' + esc(fx.say) + '»'); else A.say(n, fx.say); }
    if(fx.sellFish) sellFish();
    save(); ui.hud();
    if(fx.open){ A.hide(); setTimeout(() => A.openService(fx.open), 50); }
    if(fx.shop){ A.hide(); setTimeout(() => shop(fx.shop), 50); }
  }

  // =====================================================================
  //  tutorial for the first minutes
  // =====================================================================
  const TUT = [
    { k: 'move', t: 'Торкніться землі (або WASD), щоб пройтися.' },
    { k: 'cam', t: 'Прокрутіть колесо миші або зробіть щипок, щоб змінити масштаб. Кут камери зафіксовано.' },
    { k: 'reg', t: 'Зайдіть до <b>Гільдії авантюристів</b> (торкніться будівлі) і отримайте картку авантюриста.' },
    { k: 'bag', t: 'Відкрийте <b>рюкзак 🎒</b> — там спорядження й зілля.' },
    { k: 'kill', t: 'Вийдіть за <b>Південну браму</b> на Луг і переможіть слиза: торкніться його або натисніть пробіл/кнопку атаки.' },
    { k: 'roll', t: 'У бою ухиляйтеся <b>перекатом 🤸 (R)</b> і тримайте <b>блок 🛡️ (F)</b>. Ідеальний блок у мить удару — без шкоди.' },
    { k: 'book', t: 'Відкрийте <b>книгу пригод 📖</b>: щоденні доручення, репутація, бестіарій і досягнення.' }
  ];
  let tutEl = null; const tutStart = { x: A.agent.x, z: A.agent.z, dist: null };
  const totalKills = () => Object.values(P.kills || {}).reduce((a, b) => a + b, 0);
  if(L.tut === 0 && (totalKills() > 3 || P.lvl > 2)) L.tut = 99; // veterans skip it
  function tut(k){ if(L.tut >= TUT.length) return; if(TUT[L.tut].k === k){ L.tut++; save(); drawTut(); if(L.tut >= TUT.length){ P.gold += 50; ui.toast('🎓 Навчання завершено! +50 💰 на дорогу', 'big'); ui.hud(); } } }
  function drawTut(){
    if(L.tut >= TUT.length){ if(tutEl){ tutEl.remove(); tutEl = null; } return; }
    if(!tutEl){ tutEl = document.createElement('div'); tutEl.className = 'lf-tut'; root.appendChild(tutEl); }
    tutEl.innerHTML = '<div>🎓 <small style="opacity:.6">' + (L.tut + 1) + '/' + TUT.length + '</small> ' + TUT[L.tut].t + '</div><button>пропустити</button>';
    tutEl.querySelector('button').onclick = () => { L.tut = 99; save(); drawTut(); };
  }
  let tutT = 0;
  function tutTick(dt){
    if(L.tut >= TUT.length) return; tutT -= dt; if(tutT > 0) return; tutT = .5;
    if(tutStart.dist == null) tutStart.dist = A.cam.tDist;
    const k = TUT[L.tut].k;
    if(k === 'move' && Math.hypot(A.agent.x - tutStart.x, A.agent.z - tutStart.z) > 5) tut('move');
    if(k === 'cam' && Math.abs(A.cam.tDist - tutStart.dist) > .7) tut('cam');
    if(k === 'reg' && P.reg) tut('reg');
    if(k === 'kill' && totalKills() > 0) tut('kill');
  }
  const inv0 = ui.inventory; ui.inventory = m => { tut('bag'); return inv0(m); };

  // =====================================================================
  //  settings
  // =====================================================================
  function creditsSheet(){
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const h = '<p class="gm-note">Частина 3D-моделей — роботи авторів із Sketchfab за ліцензією CC BY 4.0 (моделі змінено: спрощено, додано кістки й анімації). Людські персонажі й анімації — Adobe Mixamo. Дякуємо!</p><div style="max-height:52vh;overflow:auto;font-size:13px;line-height:1.5">' +
      CREDITS.map(c => `<div>«${esc(c.t)}» — <b>${esc(c.a)}</b> · <a href="${esc(c.u)}" target="_blank" rel="noopener" style="color:#e6c47a">Sketchfab</a> · ${esc(c.l)}</div>`).join('') + '</div>';
    A.sheet({ title: 'Автори моделей', html: h, buttons: [{ label: 'Назад', fn: settingsSheet }, { label: 'Готово', primary: true, fn: A.hide }] });
  }
  function settingsSheet(){
    const v = volumes();
    const sl = (k, n, val, a, b, st) => '<label>' + n + ' · <b data-v="' + k + '">' + Math.round(val*100) + '%</b></label><input type="range" data-s="' + k + '" min="' + a + '" max="' + b + '" step="' + st + '" value="' + val + '">';
    const h = '<div class="lf-set"><button class="gm-btn" data-mute type="button">'+(A.soundOn()?'🔊 Звук увімкнено':'🔇 Звук вимкнено')+'</button><h4>Звук та музика</h4>' + sl('sfx', '🔊 Звуки (удари, кроки)', v.sfx, 0, 1, .05) + sl('amb', '🌲 Атмосфера (вітер, птахи, дощ)', v.amb, 0, 1, .05) + sl('music', '🎵 Музика', v.music, 0, 1, .05) +
      '<h4>Інтерфейс</h4>'+sl('ui', '🔠 Розмір інтерфейсу', SET.ui, .75, 1.4, .05) + '</div><p class="gm-note">Якість графіки — кнопка нижче. Налаштування зберігаються в цьому браузері.</p>';
    A.sheet({ title: 'Налаштування', html: h, buttons: [{ label: 'Якість графіки', fn: () => A.quality() }, {label:'Скинути масштаб камери',fn:()=>{A.resetCamera();A.hide();}}, { label: 'Перегляд персонажів', fn: () => window.open(new URL('./review.html',location.href).href,'_blank','noopener') }, { label: 'Автори моделей', fn: creditsSheet }, { label: 'Готово', primary: true, fn: A.hide }], after: s => {
      const mute=s.querySelector('[data-mute]');if(mute)mute.onclick=()=>{A.setSound(!A.soundOn());mute.textContent=A.soundOn()?'🔊 Звук увімкнено':'🔇 Звук вимкнено';};
      s.querySelectorAll('[data-s]').forEach(r => r.oninput = () => { const k = r.dataset.s, val = +r.value; s.querySelector('[data-v="' + k + '"]').textContent = Math.round(val*100) + '%';
        if(k === 'cam' || k === 'ui'){ SET[k] = val; lsSet('fantes-game-settings', SET); if(k === 'ui') applyUi(); } else setVolumes({ [k]: val }); });
    } });
  }

  // =====================================================================
  //  interiors: separate small scenes (tavern, throne hall, dwarven hall)
  // =====================================================================
  let interior = null,enteringInterior=false;
  const portals = [];
  const riftGate=new THREE.Group();const riftRing=new THREE.Mesh(new THREE.TorusGeometry(1.25,.085,12,48),new THREE.MeshBasicMaterial({color:'#74e5ff',transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));riftRing.position.y=1.35;riftGate.add(riftRing);const riftGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:softSprite(),color:'#76a7ff',transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));riftGlow.position.y=1.35;riftGlow.scale.set(3,3,1);riftGate.add(riftGlow);riftGate.name='event:rift';riftGate.visible=false;scene.add(riftGate);
  let riftSlot=null;
  function syncRift(active,slot){
    const visitors=A.npcs.filter(n=>n.def.event==='rift');
    if(!active){for(const n of visitors){if(n.eventActive){n.obj.visible=false;n.a.path=[];}n.eventActive=false;}riftGate.visible=false;riftSlot=null;return;}
    if(riftSlot===slot&&riftGate.visible)return;
    const zone=ZONES.find(z=>z.id==='shrine');if(!zone||visitors.length!==2)return;
    const start=hash('rift-position:'+slot)/4294967296*Math.PI*2;
    const free=(x,z,r)=>Math.hypot(x-zone.x,z-zone.z)<zone.r-r&&!deepWater(x,z)&&!A.town.blocked(x,z,r);
    let placement=null;
    for(let k=0;k<48&&!placement;k++){const angle=start+k*2.3999632297,rad=9+(k%4)*2.5,px=zone.x+Math.cos(angle)*rad,pz=zone.z+Math.sin(angle)*rad,sideX=-Math.sin(angle)*2.3,sideZ=Math.cos(angle)*2.3;const pts=[[px+sideX,pz+sideZ],[px-sideX,pz-sideZ]];if(free(px,pz,1.6)&&pts.every(([x,z])=>free(x,z,.65))&&!A.npcs.some(n=>n.def.event!=='rift'&&Math.hypot(n.a.x-px,n.a.z-pz)<3.2))placement={px,pz,pts};}
    if(!placement){for(const n of visitors){n.eventActive=false;n.obj.visible=false;}riftGate.visible=false;return;}
    for(let i=0;i<visitors.length;i++){const n=visitors[i],[x,z]=placement.pts[i];n.a.x=x;n.a.z=z;n.a.path=[];n.a.heading=Math.atan2(placement.px-x,placement.pz-z);n.obj.position.set(x,heightAt(x,z),z);n.obj.rotation.y=n.a.heading;n.eventActive=true;}
    riftGate.position.set(placement.px,heightAt(placement.px,placement.pz),placement.pz);riftGate.visible=true;riftSlot=slot;
  }

  function addPortal(id, x, z, label){
    const g = new THREE.Group(); const arch = new THREE.Mesh(new THREE.TorusGeometry(1.1, .08, 8, 24, Math.PI), new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: .6, blending: THREE.AdditiveBlending, depthWrite: false }));
    arch.position.y = 1.1; g.add(arch); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: '#ffd27a', transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(2.4, 2.4, 1); gl.position.y = 1; g.add(gl);
    const px = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.6, 8), new THREE.MeshBasicMaterial({ visible: false })); px.position.y = 1.2; g.add(px);
    g.position.set(x, heightAt(x, z), z); scene.add(g);
    px.userData.interact = { id: 'life:enter:' + id, name: label, door: { x, z: z + 1.6 }, pos: { x, z } }; A.town.pickables.push(px);
    portals.push({ g, arch, id });
  }
  const ZD = ZONES.find(z => z.id === 'dwarves');
  addPortal('throne', CITY2.x, CITY2.z - 37, 'Тронна зала Сонцеграда');
  addPortal('dwarfhall', ZD.x, ZD.z - 20, 'Зала Предків під горою');
  function enter(id, back){
    if(interior||enteringInterior)return;
    C()?.stopMoon?.();
    if(horse.on) dismount(); endFishing();
    const hi = A.heroInst(); if(!hi) return;enteringInterior=true;
    A.travelFade(() => {
      try{interior = buildInterior(id, { renderer: A.renderer, F, npcSay: A.say });}catch(e){console.error('Interior load',id,e);ui.toast('Не вдалося відкрити споруду');enteringInterior=false;return;}enteringInterior=false;
      interior.back = back || { x: A.agent.x, z: A.agent.z, h: A.agent.heading };interior.zoom=1;interior.zoomTarget=1;interior.attackCd=0;C()?.setTarget(null);if(id==='minotaur_labyrinth'){const saved=L.mazeLoot||{};for(const t of interior.treasures)if(saved[t.id]){t.opened=true;t.lid.rotation.x=-1.1;}}
      interior.hero = hi; A.heroObj.remove(hi.obj); interior.heroHolder.add(hi.obj); hi.obj.rotation.y = Math.PI;
      L.visited[id] = 1; save(); extraSfx('door');
      ui.toast(INTERIORS[id].n + ' · торкніться дверей, щоб вийти');
    });
  }
  function orderKingdomLift(it,link){
    if(interior!==it||it.leaving||enteringInterior)return false;
    const h=it.heroState,approach=liftApproach(h,link,(x,z)=>it.routeTo(x,z),(x,z,tx,tz)=>it.clearLine(x,z,tx,tz,.42));
    if(!approach){ui.toast('Немає вільного шляху до підйомника');return false;}
    stopInteriorMove(h);
    if(approach.dist<.15){switchKingdomFloor(link.target);return true;}
    h.target={x:approach.x,z:approach.z,cb:()=>switchKingdomFloor(link.target)};h.route=approach.route;
    return true;
  }
  function switchKingdomFloor(target){
    const old=interior;if(!old||old.leaving||enteringInterior||KINGDOM_LIFTS[old.id]?.target!==target)return;old.leaving=true;enteringInterior=true;ui.target(null);ui.closeMazeMap();
    A.travelFade(()=>{let next;try{next=buildInterior(target,{renderer:A.renderer,F,npcSay:A.say});}catch(e){console.error('Kingdom floor load',e);old.leaving=false;enteringInterior=false;ui.toast('Не вдалося відкрити рівень шахт');return;}const hi=old.hero;old.heroHolder.remove(hi.obj);next.heroHolder.add(hi.obj);next.hero=hi;next.back=old.back;next.zoom=1;next.zoomTarget=1;next.attackCd=0;const [x,z]=KINGDOM_LIFTS[target].spawn;next.heroState.x=x;next.heroState.z=z;next.heroHolder.position.set(x,0,z);interior=next;old.dispose();enteringInterior=false;L.visited[target]=1;save();extraSfx('door');ui.toast(INTERIORS[target].n);});
  }
  function mineKingdom(it,id){if(interior!==it||it.id!=='dwarfmines'||it.leaving)return;if(!P.reg){ui.toast('Спершу зареєструйтеся в Гільдії');return;}const nodes=L.kingdomMines||(L.kingdomMines={});const result=claimMine(nodes,id,item=>RPG.addItem(P,item));if(!result.ok){ui.toast(result.reason==='full'?'Звільніть місце в рюкзаку':'Родовище відновлюється');return;}it.hero.oneShot('Attack1H',{speed:1,fade:.1});extraSfx('mine');L.ores=(L.ores||0)+result.q;daily('gather',result.item,result.q);save();ui.hud();ui.toast('Видобуто: '+RPG.MATERIALS[result.item].n+' ×'+result.q);}
  function leave(){
    if(interior?.id==='dwarfmines'){switchKingdomFloor('dwarfkingdom');return;}
    if(!interior||interior.leaving) return; const it = interior;it.leaving=true;ui.target(null);ui.closeMazeMap();
    A.travelFade(() => {
      const hi = it.hero; it.heroHolder.remove(hi.obj); A.heroObj.add(hi.obj); hi.obj.position.set(0, 0, 0);
      it.dispose(); interior = null; kingdomPanel.hidden=true; extraSfx('door');
      A.agent.x = it.back.x; A.agent.z = it.back.z; A.agent.heading = it.back.h + Math.PI; A.agent.path = [];
    });
  }
  function interiorFrame(dt,skipRender=false){
    const it = interior; const k = A.keys;
    let kx = 0, kz = 0;
    if(k.has('KeyW') || k.has('ArrowUp')) kz -= 1; if(k.has('KeyS') || k.has('ArrowDown')) kz += 1; if(k.has('KeyA') || k.has('ArrowLeft')) kx -= 1; if(k.has('KeyD') || k.has('ArrowRight')) kx += 1;
    const h = it.heroState; let moving = false;kingdomHUD(it);if(it.leaving)return;const oldX=h.x,oldZ=h.z;h.moving=false;
    if(it.id==='minotaur_labyrinth'&&!kx&&!kz)mazeChase(it,dt);
    const run=A.locomotion.canRun()&&!k.has('ShiftLeft')&&!k.has('ShiftRight'),speed=run?4.4:1.6;
    if(kx || kz){cancelMazeStrike(it);if(it.targetEnemy){it.targetEnemy=null;ui.mazeTarget(null);}stopInteriorMove(h);const c=Math.cos(it.camYaw),s=Math.sin(it.camYaw);advanceDirection(h,kx*c+kz*s,-kx*s+kz*c,speed*dt,(x,z)=>it.move(h.x,h.z,x,z));moving=h.moving;}
    else if(h.target){
      if(h.pathTarget!==h.target){const target=h.target;h.pathTarget=target;h.path=it.routeTo?[...(h.route||[])]:[[target.x,target.z]];h.onArrive=()=>{h.target=null;h.route=null;h.pathTarget=null;target.cb?.();};}
      advancePath(h,speed*dt,(x,z)=>it.move(h.x,h.z,x,z));moving=h.moving;
    }
    moving=moving&&Math.hypot(h.x-oldX,h.z-oldZ)>1e-5;h.moving=moving;
    A.locomotion.update(dt,run&&moving,moving);
    it.heroHolder.position.set(h.x, 0, h.z);
    if(it.id==='minotaur_labyrinth')mazeFight(it,dt);const hi = it.hero; hi.obj.rotation.y = lerpA(hi.obj.rotation.y, h.heading, Math.min(1, dt*10)); hi.update(dt, moving); hi.tick(dt); if(!hi.busy()) hi.play(moving ? (run?'Run':'Walk') : 'Idle');
    if(it.id==='dwarfmines')for(const n of it.oreNodes)n.cluster.visible=mineReady(L.kingdomMines||{},n.id);
    it.update(dt);if(it.id==='minotaur_labyrinth'){it.miniT=(it.miniT||0)-dt;if(it.miniT<=0){it.miniT=.12;ui.mazeMini(it.mazeMap());ui.mazeTarget(it.targetEnemy);ui.hud();}}
    // camera: fixed tilt following the hero
    it.camYaw = Math.PI/4;
    const cam = it.camera; const D = it.camDist;
    it.zoom+=(it.zoomTarget-it.zoom)*(1-Math.exp(-dt*12));const d=Math.max(14,D*2.2)*it.zoom,elev=55*Math.PI/180;cam.position.set(h.x+Math.sin(it.camYaw)*Math.cos(elev)*d,.75+Math.sin(elev)*d,h.z+Math.cos(it.camYaw)*Math.cos(elev)*d);cam.lookAt(h.x,.75,h.z);
    cam.aspect = root.clientWidth/Math.max(1, root.clientHeight); cam.fov=cam.aspect<1?50:35;cam.updateProjectionMatrix();cam.updateMatrixWorld();it.updateCut();
    A.renderer.toneMappingExposure = 1;
    if(!skipRender)A.renderer.render(it.scene, cam);
    setMusic(it.music); musicTick();
  }
  // Local maze fights share the real character stats, equipment, resources and saved rewards.
  function mazeClearLine(it,x,z,tx,tz){return it.clearLine(x,z,tx,tz);}
  function mazeHit(it,m,mult=1){const c=C();if(!c||interior!==it||it.leaving||m.dead)return;it.combatTime=5;const bonus=c.H.buffs.reduce((n,b)=>n+(b.buff?.atk||0),0);const crit=Math.random()*100<c.D.crit;const amount=RPG.dmgCalc(c.D.atk*(1+bonus),m.def.def,mult*(crit?1.8:1));m.hp=Math.max(0,m.hp-amount);m.inst?.flash('#ff7040');ui.mazeTarget(it.targetEnemy);if(m.hp>0)return;m.dead=true;m.hit.visible=false;m.obj.visible=false;if(it.targetEnemy===m){it.targetEnemy=null;stopInteriorMove(it.heroState);}const saved=L.mazeLoot||(L.mazeLoot={});if(!saved[m.id]){saved[m.id]=true;const gold=m.def.gold?Math.round((m.def.gold[0]+m.def.gold[1])/2):24;P.gold+=gold;P.gp=(P.gp||0)+(m.def.gp||0);c.gainXp(m.def.xp);if(m.def.boss){const prize=RPG.makeEquip('ring',3,3,P.cls);if(RPG.addItem(P,prize))ui.toast('Рідкісна нагорода: '+RPG.itemName(prize));else P.gold+=500;}save();ui.toast(m.def.n+' переможений · +'+gold+' золота');}else ui.toast(m.def.n+' переможений');ui.hud();}
  function stopInteriorMove(h){h.target=null;h.route=null;h.path=[];h.pathTarget=null;h.onArrive=null;h.moving=false;}
  function interiorOrder(it,x,z,cb){const h=it.heroState,[tx,tz]=it.walkTarget(x,z);stopInteriorMove(h);const route=it.routeTo?.(tx,tz)||null;if(route&&!route.length&&Math.hypot(tx-h.x,tz-h.z)>.1)return;h.target={x:tx,z:tz,cb};h.route=route;}
  function mazeSelect(it,m){if(!m||m.dead||!m.inst)return;if(it.targetEnemy&&it.targetEnemy!==m)cancelMazeStrike(it);stopInteriorMove(it.heroState);it.targetEnemy=m;it.chaseT=0;ui.mazeTarget(m);mazeBasicAttack(it,m);}
  function mazeAttackRange(cl,m){return cl.type==='melee'?Math.max(2.9,(m?.def?.boss?3.3:2.1)+.45):Math.min(cl.range||12,12);}
  function mazeChase(it,dt){const h=it.heroState,m=it.targetEnemy;if(!m)return;if(m.dead||!m.inst){it.targetEnemy=null;stopInteriorMove(h);return;}const cl=RPG.CLASSES[P.cls]||RPG.CLASSES.warrior,range=mazeAttackRange(cl,m),d=Math.hypot(m.x-h.x,m.z-h.z);if(d<=range&&mazeClearLine(it,h.x,h.z,m.x,m.z)){stopInteriorMove(h);return;}if(it.hero.busy()){stopInteriorMove(h);return;}it.chaseT=Math.max(0,(it.chaseT||0)-dt);if(h.target&&(it.chaseT>0||Math.hypot(m.x-(it.chaseX??Infinity),m.z-(it.chaseZ??Infinity))<.65))return;it.chaseT=.22;it.chaseX=m.x;it.chaseZ=m.z;const dist=Math.max(0,d-range+.35),tx=d>1e-5?h.x+(m.x-h.x)/d*dist:m.x,tz=d>1e-5?h.z+(m.z-h.z)/d*dist:m.z;if(it.clearLine(h.x,h.z,m.x,m.z,.4)&&dist>.05)interiorOrder(it,tx,tz);else interiorOrder(it,m.x,m.z);}
  function mazeSkill(idx){const it=interior;if(!it)return false;if(it.id!=='minotaur_labyrinth')return true;const c=C(),h=it.heroState,cl=RPG.CLASSES[P.cls]||RPG.CLASSES.warrior,raw=cl.skills[idx];if(!c||!raw||!P.reg||it.leaving)return true;const sk=effectiveSkill(P,raw);if(c.H.cd[sk.id]>0||c.H.mp<sk.mp||it.hero.busy())return true;if(sk.kind==='summon'||sk.kind==='transform'){ui.toast('Призов і перетворення у лабіринті поки недоступні');return true;}const range=sk.kind==='melee'||sk.kind==='dash'?3.3:Math.min(cl.range||5,12),visible=it.encounters.filter(m=>!m.dead&&m.inst&&Math.hypot(m.x-h.x,m.z-h.z)<range&&mazeClearLine(it,h.x,h.z,m.x,m.z));let m=it.targetEnemy;if(!visible.includes(m))m=visible.sort((a,b)=>Math.hypot(a.x-h.x,a.z-h.z)-Math.hypot(b.x-h.x,b.z-h.z))[0];if(!m&&!['heal','buff','aoe','meteor'].includes(sk.kind)){ui.toast('Немає доступної цілі');return true;}c.H.mp-=sk.mp;c.H.cd[sk.id]=sk.cd;if(m)h.heading=Math.atan2(m.x-h.x,m.z-h.z);it.hero.oneShot(sk.anim||cl.atk[0],{onHit:()=>{if(interior!==it||it.leaving)return;if(sk.kind==='heal')c.H.hp=Math.min(c.D.maxHp,c.H.hp+c.D.maxHp*sk.heal);else if(sk.kind==='buff')c.H.buffs.push({n:sk.n,i:sk.i,buff:sk.buff||{},t:sk.dur||8});else if(['aoe','meteor'].includes(sk.kind)){const p=sk.kind==='meteor'&&m?m:h;for(const target of it.encounters)if(!target.dead&&target.inst&&Math.hypot(target.x-p.x,target.z-p.z)<(sk.radius||4)&&mazeClearLine(it,p.x,p.z,target.x,target.z))mazeHit(it,target,sk.mult||1);}else if(m&&!m.dead&&Math.hypot(m.x-h.x,m.z-h.z)<=range+.5&&mazeClearLine(it,h.x,h.z,m.x,m.z))mazeHit(it,m,sk.mult||1);P.hp=Math.round(c.H.hp);P.mp=Math.round(c.H.mp);save();ui.hud();}});return true;}
  function mazeFight(it,dt){const c=C(),h=it.heroState;if(!c||it.leaving)return;it.attackCd=Math.max(0,it.attackCd-dt);it.combatTime=Math.max(0,(it.combatTime||0)-dt);it.regenTime=(it.regenTime||0)+dt;if(it.regenTime>=1){it.regenTime-=1;const r=it.combatTime>0?.004:.012;c.H.hp=Math.min(c.D.maxHp,c.H.hp+c.D.maxHp*r);c.H.mp=Math.min(c.D.maxMp,c.H.mp+c.D.maxMp*(r+.006));P.hp=Math.round(c.H.hp);P.mp=Math.round(c.H.mp);}for(const k in c.H.cd)c.H.cd[k]=Math.max(0,c.H.cd[k]-dt);c.H.potCd=Math.max(0,c.H.potCd-dt);c.H.buffs.forEach(b=>b.t-=dt);c.H.buffs=c.H.buffs.filter(b=>b.t>0);const cl=RPG.CLASSES[P.cls]||RPG.CLASSES.warrior;let target=it.targetEnemy;const range=mazeAttackRange(cl,target);
    for(const m of it.encounters){m.moving=false;if(m.dead||!m.inst||Math.hypot(m.x-h.x,m.z-h.z)>20)continue;const d=Math.hypot(m.x-h.x,m.z-h.z),r=m.def.boss?3.3:2.1;const see=mazeClearLine(it,m.x,m.z,h.x,h.z);m.cd=Math.max(0,m.cd-dt);if(see&&d<Math.min(10,m.def.aggro||10)&&d>r&&!m.inst.busy()&&Math.hypot(m.x-m.sx,m.z-m.sz)<12){const step=Math.min(d-r,(m.def.spd||2)*dt),nx=m.x+(h.x-m.x)/d*step,nz=m.z+(h.z-m.z)/d*step;const [px,pz]=it.move(m.x,m.z,nx,nz);m.moving=Math.hypot(px-m.x,pz-m.z)>1e-6;m.x=px;m.z=pz;m.obj.position.set(m.x,0,m.z);m.obj.rotation.y=Math.atan2(h.x-m.x,h.z-m.z);}else if(see&&d<=r+.3&&m.cd<=0&&!m.inst.busy()){m.cd=m.def.boss?1.7:2.0;m.obj.rotation.y=Math.atan2(h.x-m.x,h.z-m.z);m.inst.oneShot(m.def.atk_anim?.[0]||'Attack1H',{onHit:()=>{if(interior!==it||it.leaving||m.dead||Math.hypot(h.x-m.x,h.z-m.z)>r+.6||!mazeClearLine(it,m.x,m.z,h.x,h.z))return;const reduction=Math.min(.8,c.H.buffs.reduce((n,b)=>n+(b.buff?.dr||0),0)),damage=Math.max(1,Math.round(RPG.dmgCalc(m.def.atk,c.D.def,1)*(1-reduction)));it.combatTime=5;c.H.hp=Math.max(0,c.H.hp-damage);P.hp=Math.round(c.H.hp);ui.hurt();ui.hud();if(c.H.hp<=0){c.H.hp=1;P.hp=1;P.deaths=(P.deaths||0)+1;P.gold-=Math.floor(P.gold*.1);save();ui.toast('Вас переможено. Повернення до входу.');leave();}}});}if(!m.inst.busy())m.inst.play(m.moving?'Walk':'Idle');}
    tickMazeStrike(it,dt);
    mazeBasicAttack(it,target);
  }
  function mazeBasicAttack(it,target){const h=it.heroState,cl=RPG.CLASSES[P.cls]||RPG.CLASSES.warrior,range=mazeAttackRange(cl,target),clear=(x,z,tx,tz)=>mazeClearLine(it,x,z,tx,tz);if(!P.reg||it.leaving||it.pendingBasic||it.attackCd>0||it.hero.busy()||!canMazeStrike(h,target,range,clear))return false;stopInteriorMove(h);h.heading=Math.atan2(target.x-h.x,target.z-h.z);it.attackCd=(cl.type==='melee'?(P.cls==='rogue'?.85:P.cls==='berserker'?1.35:1.1):1.15);const fraction=cl.type==='melee'?.42:.5;return startMazeStrike(it,{target,range,hero:h,clear,valid:()=>interior===it&&!it.leaving,damage:m=>mazeHit(it,m),fraction,animate:hit=>{const dur=it.hero.oneShot(cl.atk[Math.floor(Math.random()*cl.atk.length)],{hitAt:fraction,speed:P.cls==='rogue'?1.3:1.15,onHit:hit});try{sfx(cl.type==='melee'?'swing':P.cls==='archer'?'arrow':'cast');}catch(e){console.warn('Maze attack audio',e);}return dur;}});}
  const lerpA = (a, b, t) => { let d = b - a; while(d > Math.PI) d -= Math.PI*2; while(d < -Math.PI) d += Math.PI*2; return a + d*t; };
  // Use the same visible silhouette assistance for hover and click as the outdoor world.
  function interiorPick(it,cx,cy){const rc=A.renderer.domElement.getBoundingClientRect(),nd=new THREE.Vector2((cx-rc.left)/rc.width*2-1,1-(cy-rc.top)/rc.height*2),ray=new THREE.Raycaster();it.camera.updateMatrixWorld(true);ray.setFromCamera(nd,it.camera);const candidates=it.pickables.filter(p=>p.visible&&p.parent?.visible!==false&&(!p.userData.mazeEnemy||(!p.userData.mazeEnemy.dead&&p.userData.mazeEnemy.inst)));for(const p of candidates)p.updateWorldMatrix(true,false);const hits=ray.intersectObjects(candidates,false);if(hits.length)return {data:hits[0].object.userData,ray};if(it.id==='minotaur_labyrinth'){const project=(x,y,z)=>{const v=new THREE.Vector3(x,y,z).project(it.camera);return [rc.left+(v.x*.5+.5)*rc.width,rc.top+(.5-v.y*.5)*rc.height,v.z];};const choices=[];for(const m of it.encounters){if(m.dead||!m.inst||!m.obj.visible)continue;const height=m.inst.height||m.def.fig.height||1.8,a=project(m.x,.12,m.z),b=project(m.x,height,m.z),edge=project(m.x+Math.max(.5,height*.35),height*.5,m.z),mid=project(m.x,height*.5,m.z);if(a[2]<-1||a[2]>1)continue;choices.push({target:m,ax:a[0],ay:a[1],bx:b[0],by:b[1],radius:Math.max(12,Math.min(32,Math.hypot(edge[0]-mid[0],edge[1]-mid[1])+7))});}const m=assistedTarget(choices,cx,cy);if(m)return {data:{mazeEnemy:m},ray};}return {data:null,ray};}
  function interiorTap(cx, cy){
    const it = interior;const {data:u,ray}=interiorPick(it,cx,cy);
    if(u){
      const go = (x, z, cb) => interiorOrder(it,x,z,cb);
      if(u.mazeEnemy){const m=u.mazeEnemy;if(!P.reg){ui.toast('Спершу зареєструйтеся в Гільдії');return true;}mazeSelect(it,m);return true;}
      if(u.mazeChest){cancelMazeStrike(it);it.targetEnemy=null;ui.mazeTarget(null);const t=u.mazeChest;if(t.opened){ui.toast('Скриня вже відкрита');return true;}go(t.x,t.z,()=>{const saved=L.mazeLoot||(L.mazeLoot={});if(t.opened||saved[t.id])return;const i=Number(t.id.split('-').at(-1)),prize=i%3===0?RPG.makeEquip(['helm','armor','ring','amulet'][Math.floor(i/3)%4],2,2,P.cls):{k:'mat',id:'dsteel',q:1+i%3};if(!RPG.addItem(P,prize)){ui.toast('Звільніть місце в рюкзаку');return;}t.opened=true;saved[t.id]=true;t.lid.rotation.x=-1.1;P.gold+=t.gold;C()?.gainXp(40);save();ui.hud();ui.toast('Скарб: +'+t.gold+' золота та '+(prize.k==='mat'?'матеріали':RPG.itemName(prize)));});return true;}
      it.targetEnemy=null;ui.mazeTarget(null);
      if(u.kingdomLink){orderKingdomLift(it,u.kingdomLink);return true;}
      if(u.oreNode){go(u.x,u.z,()=>mineKingdom(it,u.oreNode));return true;}
      if(u.exit){ go(u.x, u.z, () => leave()); return true; }
      if(u.npc){ go(u.x, u.z, () => { it.heroState.heading = Math.atan2(u.npc.x - it.heroState.x, u.npc.z - it.heroState.z); const nn = { def: { id: u.npc.id, name: u.npc.name, lines: [u.npc.line] }, inst: u.npc.inst, a: { x: 0, z: 0 } };
        if(u.npc.service==='kingdom-shop'){if(!P.reg)ui.toast('Спершу зареєструйтеся в Гільдії');else shop('dwarves');} else if(u.npc.service==='kingdom-forge'){A.openService('forge');} else if(u.npc.service) { A.say(nn, u.npc.line); setTimeout(() => A.openService(u.npc.service), 600); } else if(!talk(nn)) A.sheet({ title: u.npc.name, html: '<p>' + esc(u.npc.line) + '</p>' }); }); return true; }
    }
    cancelMazeStrike(it);it.targetEnemy=null;ui.mazeTarget(null);const p = new THREE.Vector3(); if(ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),p)){interiorOrder(it,p.x,p.z);}
    return true;
  }

  // =====================================================================
  //  music themes by situation
  // =====================================================================
  let musT = 0;
  function musicPick(dt){
    musT -= dt; if(musT > 0){ musicTick(); return; } musT = .5;
    const c = C(); let th = 'wild';
    const wh = A.town.where(A.agent.x, A.agent.z);
    if(A.under()) th = 'dungeon'; else if(wh === 'town' || Math.hypot(A.agent.x - CITY2.x, A.agent.z - CITY2.z) < CITY2.R) th = 'town';
    if(c && c.H.combatT > 0){ const tg = c.H.target; const boss = (tg && !tg.dead && (tg.def.boss || tg.def.calamity)) || c.monsters.some(m => !m.dead && m.def.boss && m.state && /chase|attack/.test(m.state) && Math.hypot(m.x - A.agent.x, m.z - A.agent.z) < 30); th = boss ? 'boss' : 'battle'; }
    setMusic(th); musicTick();
  }

  // =====================================================================
  //  per-frame
  // =====================================================================
  const forestLure=createForestLure();
  const forestSpirit=A.npcs.find(n=>n.def.id==='r_forest_lure');
  const mage=A.npcs.find(n=>n.def.id==='r_wandering_mage'),mageState=createMageState();
  const mageWalkable=(x,z)=>inWild(x,z,.7)&&!deepWater(x,z)&&!A.town.blocked(x,z,.42);
  const mageRoute=(from,to)=>A.town.findPathWild(from.x,from.z,to.x,to.z,mageWalkable);
  function updateMage(dt){
    if(!mage||interior||A.under())return;
    const a=A.agent,c=C();
    mage.wait=Math.max(0,mage.wait-dt);
    const distance=Math.hypot(mage.a.x-a.x,mage.a.z-a.z);
    const paused=distance<3.5||mage.wait>0||(distance<15&&!!root.querySelector('.gm-sheet.on'));
    const wasTraveling=!!mageState.journey;
    const next=mageTravel(mageState,dt,mage.a,a,p=>mageWalkable(p.x,p.z),mageRoute,paused);
    mage.obj.position.set(mage.a.x,heightAt(mage.a.x,mage.a.z),mage.a.z);
    if(next)mage.def.place=next.place;
    else if(mageState.journey)mage.def.place='У дорозі · '+mageState.journey.goal.place;
    else if(wasTraveling)mage.def.place='У дорозі · пошук безпечного маршруту';
    const nearby=!!mage.inst&&mage.obj.visible&&!!c&&c.isHost()&&!c.H.dead&&Math.hypot(mage.a.x-a.x,mage.a.z-a.z)<=14;
    const enemy=nearby?c.monsters.filter(m=>!m.dead&&!m.dormant&&!m.passive&&!m.def.boss&&!m.def.calamity&&!m.horde&&!m.eventId&&m.hp>1&&m.tgtKey==='me'&&['chase','attack'].includes(m.state)&&m.fig?.obj.visible&&Math.hypot(m.x-mage.a.x,m.z-mage.a.z)<=15&&Math.hypot(m.x-a.x,m.z-a.z)<=12).sort((u,v)=>Math.hypot(u.x-a.x,u.z-a.z)-Math.hypot(v.x-a.x,v.z-a.z)||u.i-v.i)[0]:null;
    dispatchMageHelp(mageState,dt,nearby,enemy,(target,amount)=>{A.say(mage,'Тримайся, мандрівнику!');c.proj(new THREE.Vector3(mage.a.x,heightAt(mage.a.x,mage.a.z)+1.45,mage.a.z),target,'#8fcfff',false);c.damage(target,amount,{color:'#8fcfff',remote:true});ui.toast('Орест допоміг захисним закляттям');});
  }
  function update(dt){
    const a = A.agent, hi = A.heroInst();
    updateMage(dt);
    if(forestSpirit){const d=Math.hypot(a.x-forestSpirit.a.x,a.z-forestSpirit.a.z);const eligible=!!forestSpirit.inst&&forestSpirit.obj.visible&&!interior&&!A.under()&&!C()?.H.dead&&!root.querySelector('.gm-sheet.on');if(tickForestLure(forestLure,dt,d,eligible))A.say(forestSpirit,FOREST_LURE_CALL);}
    M.rollCd = Math.max(0, M.rollCd - dt); M.iframes = Math.max(0, M.iframes - dt);
    if(M.rollT > 0){ M.rollT -= dt; const sp = 10.5*Math.min(1, M.rollT/.25 + .25); a.x += Math.sin(M.rollDir)*sp*dt; a.z += Math.cos(M.rollDir)*sp*dt; resolveHero(); a.moving = true; }
    bRoll.classList.toggle('cd', M.rollCd > 0);
    // block
    const bl = blocking(); M.blockT = bl ? M.blockT + dt : 0; bBlock.classList.toggle('on', bl);
    if(bl && hi && !hi.busy()) hi.play('Blocking', { fade: .1 });
    if(bl){ a.path = []; }
    // jump
    if(M.jumpV || M.jumpY > 0){ M.jumpY += M.jumpV*dt; M.jumpV -= 13*dt; if(M.jumpY <= 0){ M.jumpY = 0; M.jumpV = 0; } }
    // swimming
    const wl = waterLevel(a.x, a.z); const deep = wl > -50 && heightAt(a.x, a.z) < wl - 1.1;
    if(deep !== M.swim){ M.swim = deep; if(deep){ extraSfx('splash'); if(horse.on) dismount(); endFishing(); ui.toast('🏊 Ви пливете. У воді битися не можна.'); } }
    if(M.swim){ if(a.moving){ L.swum = (L.swum || 0) + dt*1.4; } if(Math.random() < dt*3 && a.moving && C()) C().emit(a.x, wl + .05, a.z, 3, '#dff4ff', .6, .5, .08, .4); if(C()){ C().setTarget(null); } }
    // horse
    if(horse.on && horse.inst){ if(hi) horse.hold.rotation.y = hi.obj.rotation.y; horse.inst.update(dt, a.moving); horse.inst.mixer.timeScale = a.moving ? 1.2 : 0; if(hi){ hi.obj.position.y = 1.5; if(!hi.busy()) hi.play('Idle'); hi.mixer.update(0); seatPose(hi); } if(a.moving) L.ridden = (L.ridden || 0) + dt*speedMul()*4.4; if(A.town.where(a.x, a.z) === 'town'){ dismount(); ui.toast('У місто — пішки'); } }
    catTick(dt); fishTick(dt); nodeTick(dt); weatherTick(dt); arrowsTick(dt); achTick(dt); tutTick(dt); musicPick(dt);
    evT -= dt; if(evT <= 0){ evT = 1; evTick(); if(Math.hypot(A.agent.x-maskX,A.agent.z-maskZ)<55)ensureDemonMask(); }
    portals.forEach(p => { p.arch.material.opacity = .45 + Math.sin(performance.now()*.003)*.2; });
    if(riftGate.visible){riftRing.rotation.z+=dt*.6;riftGate.rotation.y=Math.atan2(A.camera.position.x-riftGate.position.x,A.camera.position.z-riftGate.position.z);riftGlow.material.opacity=.5+Math.sin(performance.now()*.004)*.15;}
  }
  let evT = 0;
  function resolveHero(){ OPT.hero = true; const [rx, rz] = A.town.resolve(A.agent.x, A.agent.z, .38); OPT.hero = false; A.agent.x = rx; A.agent.z = rz; }
  function heroY(base){
    const a = A.agent; const wl = waterLevel(a.x, a.z);
    if(M.swim) return wl - 1.25 + Math.sin(performance.now()*.003)*.04;
    return base + M.jumpY;
  }
  function speedMul(){ return horse.on ? 2.3 : M.swim ? .5 : blocking() ? .45 : 1; }
  function key(e, down){
    if(down === false){ if(e.code === 'KeyF') blockHeld.key = false; return false; }
    if(e.repeat) return ['Space', 'KeyF', 'KeyR'].includes(e.code);
    if(interior && e.code === 'Escape'){ if(ui.closeMazeMap())return true;leave(); return true; }if(interior&&e.code==='KeyM'&&interior.id==='minotaur_labyrinth'){ui.toggleMazeMap();return true;}if(interior&&/^Digit[1-5]$/.test(e.code))return mazeSkill(Number(e.code.slice(-1))-1);if(interior&&e.code==='Tab'){const it=interior,h=it.heroState,m=it.encounters?.filter(m=>m.inst&&!m.dead&&Math.hypot(m.x-h.x,m.z-h.z)<16&&mazeClearLine(it,h.x,h.z,m.x,m.z)).sort((a,b)=>Math.hypot(a.x-h.x,a.z-h.z)-Math.hypot(b.x-h.x,b.z-h.z))[0];if(m)mazeSelect(it,m);return true;}
    switch(e.code){
      case 'KeyR': roll(); return true;
      case 'KeyF': blockHeld.key = true; return true;
      case 'Space': e.preventDefault(); if(fishing) fishTap(); else jump(); return true;
      case 'KeyH': toggleHorse(); return true;
      case 'KeyG': ping(); return true;
      case 'KeyB': book(); return true;
      case 'KeyC': craftSheet(); return true;
      case 'KeyT': if(fishing) fishTap(); else startFishing(); return true;
    }
    return false;
  }
  function tap(cx, cy){
    if(interior) return interiorTap(cx, cy);
    if(fishing){ fishTap(); return true; }
    return false;
  }
  // Pure hover query: never starts a conversation, gathering, or movement.
  function cursorHit(cx,cy){if(fishing)return {interact:true};if(!interior)return undefined;const {data:u}=interiorPick(interior,cx,cy);if(!u)return null;return u.mazeEnemy?{mon:u.mazeEnemy}:u.mazeChest?{loot:u.mazeChest}:u.exit?{exit:true}:u.npc?{npc:u.npc}:{interact:true};}
  function noteTap(x, z){ lastTap = { x, z, t: performance.now() }; }
  // buildings / pickables routed here by main.openBuilding
  function building(b){
    if(Object.values(SASQUATCH_INTERIORS).some(s=>s.id===b.id)){enter(b.id);return true;}
    if(!b.id || !b.id.startsWith('life:')) { if(b.id==='dwarfgate'){enter('dwarfkingdom');return true;} if(b.id==='medusa_palace'){enter('medusa_palace');return true;} if(b.id==='drunk_troll'){enter('drunk_troll');return true;} if(b.id==='nfoodia_hall'){nfoodiaGuild();return true;} if(b.id==='minotaur_labyrinth'){enter('minotaur_labyrinth');return true;} if(b.id==='dreyar_home'){enter('dreyar_home');return true;} if(b.id === 'tavern' || b.id === 'tavern2'){ enter('tavern'); return true; } return false; }
    if(b.node){ gather(b.node); return true; }
    if(b.id.startsWith('life:enter:')){ enter(b.id.slice(11)); return true; }
    return false;
  }
  // ---------- statues ----------
  // Keep the procedural shell until the exact licensed exterior has loaded and fits the plot.
  const buildingResults=new Map();
  for(const asset of REVIEW_BUILDINGS){
    const b=A.town.city2[asset.building],record={id:asset.building,body:asset.id,status:'loading'};buildingResults.set(asset.building,record);
    (async()=>{try{if(!b)throw Error('Missing architecture plot');const f=await F.make({body:asset.id,height:asset.h});if(f.body!==asset.id)throw Error('Incorrect exterior asset');
      const fitted=fitBuildingExterior(f.obj,asset,b),{holder,removed,meshes,size,baseY}=fitted;
      holder.name='building:'+asset.building;
      const fallback=[...b.g.children];b.g.add(holder);for(const child of fallback)child.visible=false;
      // The original entrance proxy remains usable; the visible archive facade is also clickable.
      const hitbox=new THREE.Mesh(new THREE.BoxGeometry(...size),new THREE.MeshBasicMaterial({visible:false}));hitbox.position.set(0,size[1]/2,0);hitbox.userData.interact=b.info;hitbox.userData.proxy=true;b.g.add(hitbox);A.town.pickables.push(hitbox);
      Object.assign(record,{status:'ready',meshes,size,removed,baseY,name:holder.name});
    }catch(e){record.status='fallback';record.error=String(e.message||e);console.warn('Reviewed building',asset.id,e);}})();
  }
  const statues = [], statueResults = new Map();
  (async () => {
    for(const st of STATUES){
      const key=st.body+':'+(st.building||st.place)+':'+(st.side??0);
      const record={body:st.body,name:st.name||st.body,building:st.building,place:st.place,status:'loading'};statueResults.set(key,record);
      try{
        let x,z,yaw=st.yaw||0;
        if(st.building){const b=A.town.interactives.find(q=>q.id===st.building);if(!b)throw Error('Missing anchor '+st.building);
          const ux=b.door.x-b.pos.x,uz=b.door.z-b.pos.z,L=Math.hypot(ux,uz)||1; yaw=Math.atan2(ux,uz);
          const candidates=[];for(const forward of (st.prop?[2.8,4,6,8]:[2,4,6]))for(const shift of (st.prop?[0,1.2,-1.2,2.4,-2.4,3.6,-3.6]:[0,1.2,-1.2,2.4,-2.4])){const side=3.6*st.side+shift;candidates.push([b.door.x-uz/L*side+ux/L*forward,b.door.z+ux/L*side+uz/L*forward]);}
          const free=candidates.find(([px,pz])=>!A.town.blocked(px,pz,st.prop?st.h*.7+.35:Math.min(1.15,st.h*.38))&&(!st.prop||(!A.town.interactives.some(q=>Math.hypot(q.door.x-px,q.door.z-pz)<st.h*.7+1.5)&&![...statueResults.values()].some(q=>q.status==='ready'&&Math.hypot(q.x-px,q.z-pz)<st.h*.7+1.2)&&!A.npcs.some(q=>Math.hypot(q.a.x-px,q.a.z-pz)<st.h*.7+.6))));if(!free)throw Error('No free statue placement '+st.building);[x,z]=free;
        }else{const zone=ZONES.find(q=>q.id===st.place);if(!zone)throw Error('Missing zone '+st.place);x=zone.x+st.dx;z=zone.z+st.dz;}
        const f=await F.make({body:st.body==='nm_statue_labyrinth_minotaur'?'nm_review_minotaur_warrior':st.body,height:st.h});if(st.body==='nm_statue_labyrinth_minotaur'){f.play('Idle');f.update(0,false);f.obj.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshStandardMaterial({color:'#8d897c',roughness:.94});});}f.obj.updateMatrixWorld(true);
        const bounds=new THREE.Box3().setFromObject(f.obj,true),mid=bounds.getCenter(new THREE.Vector3());if(bounds.isEmpty()||!Number.isFinite(mid.length()))throw Error('Invalid statue geometry');
        f.inner.position.x-=mid.x;f.inner.position.z-=mid.z;f.inner.position.y-=bounds.min.y;
        const wl=waterLevel(x,z);f.obj.position.set(x,Math.max(heightAt(x,z),wl>-50?wl-.3:-99),z);if(st.body==='nm_statue_labyrinth_minotaur'){const sz=bounds.getSize(new THREE.Vector3()),base=new THREE.Mesh(new THREE.BoxGeometry(Math.max(.9,sz.x+.22),.38,Math.max(.9,sz.z+.22)),new THREE.MeshStandardMaterial({color:'#55534d',roughness:.95}));base.position.set(x,f.obj.position.y+.19,z);base.rotation.y=yaw;base.castShadow=true;base.receiveShadow=true;base.name='labyrinth-minotaur-separate-plinth';scene.add(base);f.obj.position.y+=.38;record.displayBody=f.body;record.separatePlinth=true;}f.obj.rotation.y=yaw;f.obj.name='statue:'+key;f.obj.userData.statue=record.name;
        let meshes=0;f.obj.traverse(m=>{if(m.isMesh){meshes++;m.castShadow=true;m.receiveShadow=true;}});if(!meshes)throw Error('Empty statue');scene.add(f.obj);f.obj.updateMatrixWorld(true);statues.push(f);
        const size=bounds.getSize(new THREE.Vector3());if(st.solid){const radius=Math.hypot(size.x,size.z)*.5;A.town.addDecorCollider({type:'circle',x,z,r:radius,h:size.y});record.colliderRadius=radius;}
        Object.assign(record,{status:'ready',x,z,meshes,objectName:f.obj.name,prop:!!st.prop,solid:!!st.solid});
        if(st.body.startsWith('nm_statue_')||st.body==='nm_bishop'||st.prop)A.landmark?.(record.name,x,f.obj.position.y+st.h+.35,z);
      }catch(e){record.status='error';record.error=String(e.message||e);console.warn('statue',key,e);}
    }
  })();
  // ---------- cat companion: follows the hero, +8% damage reduction while out ----------
  const cat = { on: !!!!L.cat, inst: null, x: 0, z: 0, h: 0, loading: false };
  const bCat = ROSTER_ON ? sideBtn('🐈', 'Кіт-компаньйон', () => toggleCat()) : document.createElement('button');
  async function toggleCat(force){
    cat.on = force != null ? force : !cat.on; L.cat=cat.on;save(); bCat.classList.toggle('primary', cat.on);
    if(cat.on && !cat.inst && !cat.loading){ cat.loading = true; try{ cat.inst = await F.make({ body: 'nm_cat', height: .75 }); scene.add(cat.inst.obj); cat.x = A.agent.x - 1; cat.z = A.agent.z - 1; }catch(e){ console.warn('cat', e); } cat.loading = false; }
    if(cat.inst) cat.inst.obj.visible = cat.on;
    const c = C(); if(c){ c.H.buffs = c.H.buffs.filter(b => b.id !== 'catpal'); if(cat.on) c.H.buffs.push({ id: 'catpal', buff: { dr: .08 }, t: 1e9, n: 'Кіт-охоронець', i: '🐈' }); }
    if(force == null) ui.toast(cat.on ? '🐈 Кіт іде з вами: −8% отриманої шкоди' : 'Кіт пішов додому');
  }
  setTimeout(() => { if(cat.on && ROSTER_ON) toggleCat(true); }, 4000);
  function catTick(dt){
    if(!cat.on || !cat.inst) return; const a = A.agent; const d = Math.hypot(a.x - cat.x, a.z - cat.z);
    if(d > 30 || interior){ cat.x = a.x - 1.2; cat.z = a.z - 1.2; }
    const moving = d > 1.8; if(moving){ const sp = Math.min(d*2.2, a.run ? 6 : 3.2); cat.x += (a.x - cat.x)/d*sp*dt; cat.z += (a.z - cat.z)/d*sp*dt; cat.h = Math.atan2(a.x - cat.x, a.z - cat.z); }
    cat.inst.obj.position.set(cat.x, heightAt(cat.x, cat.z), cat.z); cat.inst.obj.rotation.y = cat.h; cat.inst.obj.visible = !interior && !A.under() || A.under();
    cat.inst.play(moving ? 'Walk' : 'Idle'); cat.inst.update(dt, moving); cat.inst.tick(dt);
  }
  drawTut(); dailyList();
  return { update, post, key, tap, cursorHit, mazePointerTarget(cx,cy){if(interior?.id!=='minotaur_labyrinth')return null;return interiorPick(interior,cx,cy).data?.mazeEnemy||null;},mazeClickTarget(m){if(interior?.id!=='minotaur_labyrinth'||!m||m.dead||!interior.encounters.includes(m))return false;if(!P.reg){ui.toast('Спершу зареєструйтеся в Гільдії');return true;}mazeSelect(interior,m);return true;},mazeMapToggle(){if(interior?.id!=='minotaur_labyrinth')return false;ui.toggleMazeMap();return true;},mazeScreenPoint(id){const it=interior,m=it?.encounters.find(m=>m.id===id&&!m.dead&&m.inst);if(!m)return null;const r=A.renderer.domElement.getBoundingClientRect(),v=new THREE.Vector3(m.x,(m.inst.height||1.8)*.55,m.z).project(it.camera);return {x:r.left+(v.x*.5+.5)*r.width,y:r.top+(.5-v.y*.5)*r.height,z:v.z};},mazeMapWalk(x,z){if(interior?.id!=='minotaur_labyrinth')return false;cancelMazeStrike(interior);interior.targetEnemy=null;ui.mazeTarget(null);interiorOrder(interior,x,z);return true;}, mazeSkill, mazeAttack(){if(!interior)return false;if(interior.id==='minotaur_labyrinth'&&interior.targetEnemy&&!interior.targetEnemy.dead){mazeSelect(interior,interior.targetEnemy);return true;}if(interior.id==='minotaur_labyrinth'){const it=interior,h=it.heroState,m=it.encounters.filter(m=>m.inst&&!m.dead&&Math.hypot(m.x-h.x,m.z-h.z)<8&&mazeClearLine(it,h.x,h.z,m.x,m.z)).sort((a,b)=>Math.hypot(a.x-h.x,a.z-h.z)-Math.hypot(b.x-h.x,b.z-h.z))[0];if(m)mazeSelect(it,m);else ui.toast('Немає цілі поруч');}return true;}, zoomInterior(factor){if(!interior)return false;interior.zoomTarget=Math.max(.65,Math.min(['minotaur_labyrinth','dwarfkingdom','dwarfmines'].includes(interior.id)?3.2:1.8,interior.zoomTarget*factor));return true;}, nodeReady, noteTap, presence, remote, gone, guard, mods, onKill, partyShare, preSpawns, postCombat, talk, shop, building, heroY, speedMul,
    swimming: () => M.swim, force: o => {Object.assign(FORCE,o);if('event' in o)evTick();}, nearWater: () => nearWater(), statueStatus: () => [...statueResults.values()].map(r=>({...r})), buildingStatus:()=>[...buildingResults.values()].map(r=>({...r})), demonStatus:()=>({status:demonMaskStatus,meshes:demonMaskMeshes,marker:[maskX,maskZ],active:demonSlot!==null,won:demonWon,glowing:omen.visible,monsters:C()?.monsters.filter(m=>m.eventId==='demon').map(m=>({i:m.i,dead:m.dead,dormant:m.dormant,x:m.x,z:m.z,body:m.def.fig.body,hp:m.hp}))||[]}), auditMageCircuit(){
 if(!mage)return null;
 const s=createMageState(),from={...MAGE_STOPS[0],heading:0},hero={x:from.x+1000,z:from.z+1000},valid=p=>mageWalkable(p.x,p.z),legs=[];
 for(let k=0;k<MAGE_STOPS.length;k++){
  const initial=s.stop;s.travel=240;s.retry=0;
  mageTravel(s,0,from,hero,valid,mageRoute);
  const goal=s.journey?.goal,index=s.journey?.index,waypoints=s.journey?.path.length||0;
  if(!goal){legs.push({initial,arrival:false,reason:'no route'});break;}
  let arrival=null,traveled=0,maxStep=0,steps=0;
  for(;steps<12000&&!arrival;steps++){
   const x=from.x,z=from.z;arrival=mageTravel(s,.25,from,hero,valid,mageRoute);
   const d=Math.hypot(from.x-x,from.z-z);traveled+=d;maxStep=Math.max(maxStep,d);
   if(!valid(from))throw Error('Mage circuit enters blocked terrain');
   if(!s.journey&&!arrival)break;
  }
  legs.push({initial,index,waypoints,arrival:!!arrival,traveled,maxStep,steps,remaining:Math.hypot(from.x-goal.x,from.z-goal.z)});
  if(!arrival)break;
 }
 return {legs,visited:[...new Set(legs.filter(x=>x.arrival).map(x=>x.index))],visits:s.visits};
},auditMageRoute(){if(!mage)return null;const from={x:mage.a.x,z:mage.a.z,heading:0},initial={...from},s=createMageState(),hero={x:from.x+1000,z:from.z+1000},valid=p=>mageWalkable(p.x,p.z);s.travel=240;mageTravel(s,0,from,hero,valid,mageRoute);const goal=s.journey?.goal,waypoints=s.journey?.path.length||0;if(!goal)return {initial,waypoints,validStops:MAGE_STOPS.map(valid),startValid:valid(from),arrival:false};let traveled=0,maxStep=0,arrival=null,steps=0;for(;steps<5000&&!arrival;steps++){const x=from.x,z=from.z;arrival=mageTravel(s,.25,from,hero,valid,mageRoute);const d=Math.hypot(from.x-x,from.z-z);traveled+=d;maxStep=Math.max(maxStep,d);if(!valid(from))throw Error('Mage moved onto blocked terrain');if(!s.journey&&!arrival)break;}return {initial,goal,waypoints,traveled,maxStep,steps,arrival:!!arrival,visits:s.visits,remaining:Math.hypot(from.x-goal.x,from.z-goal.z)};}, state: () => ({ forestLureCalls:forestLure.calls,mage:{stop:mageState.stop,visits:mageState.visits,helps:mageState.helps,journey:mageState.journey?{destination:mageState.journey.goal.place,remaining:mageState.journey.path.length}:null},M, W: Object.assign({}, W), EV: { cur: EV.cur }, fishing: fishing && fishing.state, interior: interior && interior.music, horse: horse.on, L }), riding: () => horse.on, camSens: () => SET.cam, inInterior: () => !!interior, kingdomScreenPoint(id){const it=interior;if(!it)return null;const node=[...(it.kingdomLinks||[]),...(it.oreNodes||[])].find(n=>n.id===id);if(!node)return null;const r=A.renderer.domElement.getBoundingClientRect(),v=new THREE.Vector3(node.x,1.35,node.z).project(it.camera);return {x:r.left+(v.x*.5+.5)*r.width,y:r.top+(.5-v.y*.5)*r.height};}, interiorDetails:()=>interior?{id:interior.id,decor:interior.decorStatus(),publicRoom:interior.publicRoomInfo?.(),kingdom:interior.kingdomInfo?.(),maze:interior.mazeInfo(),zoom:interior.zoom,zoomTarget:interior.zoomTarget,encounters:interior.encounters?.map(m=>({id:m.id,type:m.type,x:m.x,z:m.z,hp:m.hp,maxHp:m.maxHp,loaded:!!m.inst,error:m.error,dead:m.dead})),treasures:interior.treasures?.map(t=>({id:t.id,opened:t.opened})),hero:{x:interior.heroState.x,z:interior.heroState.z,moving:!!interior.heroState.moving,target:interior.heroState.target?{x:interior.heroState.target.x,z:interior.heroState.target.z}:null,path:interior.heroState.path?.length||0},leaving:!!interior.leaving,targetEnemy:interior.targetEnemy?.id||null,basicPending:!!interior.pendingBasic,basicCooldown:interior.attackCd,heroAnimation:interior.hero?.current(),standBlocked:Math.hypot(...interior.clamp(0,-3.75).map((x,i)=>x-[0,-3.75][i]))>.1}:null, interiorFrame, blocking, partySheet, book, settingsSheet };
}
