import {SASQUATCH_ZONE,SASQUATCH_RESIDENTS,SASQUATCH_TONES} from './sasquatch-settlement.mjs';
// =====================================================================================
//  Roster: the downloaded models the player approved in the Lab, put into the world
//  by their roles (comments from the Lab): monsters & bosses, animals, statues,
//  townsfolk and adventurers, the cat companion.
// =====================================================================================
import * as RPG from './rpg.js';
import { ZONES, CITY2, inWild, deepWater, roadDist } from './world.js';
import './newmodels.js';
import { REVIEW_STATUES } from './review-statues.mjs';
import { REVIEW_NPC_BY_ID } from './review-npcs.mjs';
import { APPROVED_NPC_IDS, APPROVED_SETTLEMENT_IDS } from './approved-world-npcs.mjs';

export const ROSTER_ON = true;   // switched on after the roster is checked in-game
const Z = id => ZONES.find(z => z.id === id);
const M = RPG.MONSTERS;
const fig = (body, height) => ({ body, height });

// ---------- new looks for existing monsters ----------
if(ROSTER_ON){
// Reviewed monster bodies are defined in rpg.js; no conflicting overrides.
}

// ---------- new monsters ----------
const base = (o) => Object.assign({ def: 4, spd: 2.4, aggro: 10, range: 1.8, gold: [3, 10], atk_anim: ['Attack1H', 'Slash'], drops: [], eq: .08, gp: 2, respawn: 120 }, o);
const NEW = {
  deer_inf: base({ n: 'Заражений олень', lvl: [2, 4], hp: 45, atk: 7, def: 2, spd: 2.6, aggro: 8, xp: 12, fig: fig('nm_deer', 2.0), drops: [['hide', .4, 1]] }),
  forest_wolf: base({ n: 'Лісовий вовк', lvl: [6, 8], hp: 140, atk: 16, spd: 3.6, aggro: 0, xp: 30, fig: fig('nm_wolf', 1.6), drops: [['pelt', .35, 1], ['hide', .4, 1]] }),
  alpha_wolf_f: base({ n: 'Вовк-вожак', lvl: [10, 10], hp: 420, atk: 26, def: 8, spd: 3.8, aggro: 0, xp: 90, fig: fig('nm_alpha_wolf', 1.9), drops: [['pelt', 1, 2], ['fang', .05, 1]], eq: .3 }),
  ghost_wolf: base({ n: 'Примарний вовк', lvl: [12, 14], hp: 300, atk: 30, def: 10, spd: 3.9, aggro: 13, xp: 95, undead: true, fig: fig('nm_dire_wolf', 1.9), drops: [['ecto', .4, 1], ['pelt', .4, 1]], eq: .12 }),
  bear: base({ n: 'Бурий ведмідь', lvl: [9, 11], hp: 520, atk: 30, def: 12, spd: 2.8, aggro: 0, range: 2.2, xp: 110, fig: fig('nm_bear', 2.2), drops: [['hide', 1, 2]], eq: .15 }),
  rabbit: base({ n: 'Кролик', lvl: [1, 1], hp: 8, atk: 1, def: 0, spd: 3.2, aggro: 0, xp: 2, gold: [0, 1], fig: fig('nm_rabbit', .45), drops: [['hide', .15, 1]], eq: 0 }),
  fox: base({ n: 'Лис', lvl: [2, 2], hp: 20, atk: 3, def: 0, spd: 3.4, aggro: 0, xp: 4, gold: [0, 2], fig: fig('nm_fox', .9), drops: [['hide', .3, 1]], eq: 0 }),
  crow: base({ n: 'Ворона', lvl: [1, 2], hp: 10, atk: 2, def: 0, spd: 3, aggro: 0, xp: 3, gold: [0, 1], fig: fig('nm_crow', .55), drops: [], eq: 0 }),
  hobgoblin: base({ n: 'Хобгоблін', lvl: [7, 9], hp: 190, atk: 22, def: 7, aggro: 13, range: 10, ranged: { color: '#c86aff', speed: 15 }, xp: 50, fig: fig('nm_orc_shaman', 1.8), drops: [['totem', .5, 1], ['ear', .5, 1]], eq: .15, atk_anim: ['Cast'] }),
  zombie: base({ n: 'Однорукий зомбі', lvl: [14, 16], hp: 380, atk: 30, def: 10, spd: 1.6, xp: 90, undead: true, fig: fig('nm_mx_prisoner', 1.8), drops: [['bone', .5, 1], ['herb', .3, 1]] }),
  zombie_s: base({ n: 'Зомбі-турист', lvl: [14, 16], hp: 400, atk: 28, def: 11, spd: 1.6, xp: 92, undead: true, fig: fig('nm_mx_survivor', 1.8), drops: [['bone', .5, 1], ['badge', .3, 1]] }),
  zombie_g: base({ n: 'Зомбі-утопленниця', lvl: [14, 16], hp: 360, atk: 31, def: 9, spd: 1.7, xp: 90, undead: true, fig: fig('nm_mx_zombiegirl', 1.7), drops: [['bone', .5, 1], ['pearl', .1, 1]] }),
  ghoul: base({ n: 'Мутант', lvl: [16, 18], hp: 520, atk: 38, def: 12, spd: 3.2, aggro: 14, xp: 130, undead: true, fig: fig('nm_mx_ch30', 2.0), drops: [['nail', .5, 1], ['ecto', .3, 1]], eq: .15 }),
  golem: base({ n: 'Кам\'яний голем', lvl: [28, 30], hp: 2400, atk: 90, def: 40, spd: 1.8, range: 2.6, xp: 600, fig: fig('nm_golem', 2.8), drops: [['ore', .6, 2], ['iron', .8, 3]], eq: .2, eqRar: 2 }),
  veteran_bandit: base({ n: 'Ветеран-розбійник', lvl: [14,16], hp: 420, atk: 36, def: 14, spd: 2.6, aggro: 12, range: 1.9, xp: 105, gold:[18,35], fig: fig('nm_mx_ch05',1.85), atk_anim:['Attack1H','Slash','Stab'], drops:[['badge',.5,1]], eq:.13,gp:5,respawn:100 }),
  dwarf_bandit: base({ n: 'Гном-розбійник', lvl: [28, 30], hp: 1500, atk: 78, def: 28, spd: 2.5, aggro: 12, range: 1.9, xp: 410, gold: [40, 75], fig: fig('nm_dwarf_adv', 1.35), drops: [['ore', .45, 1]], eq: .12, gp: 8 }),
  review_faun: base({ n: 'Фавн', lvl: [8,10], hp: 180, atk: 21, def: 7, spd: 2.7, aggro: 0, xp: 48, fig: fig('nm_review_krampus',1.85), atk_anim: ['Punch','Kick'], drops: [['hide',.3,1]] }),
  review_mummy: base({ n: 'Мумія', lvl: [14,16], hp: 390, atk: 32, def: 11, spd: 1.6, aggro: 12, xp: 95, undead: true, fig: fig('nm_review_mummy',1.85), atk_anim: ['Punch','Kick'], drops: [['bone',.6,1],['ecto',.2,1]] }),
  review_zombie: base({ n: 'Зомбі', lvl: [14,16], hp: 360, atk: 30, def: 9, spd: 1.6, xp: 90, undead: true, fig: fig('nm_review_stylized_zombie',1.8), atk_anim: ['Punch','Kick'], drops: [['bone',.5,1]] }),
  review_yeti: base({ n: 'Єті', lvl: [25,27], hp: 1200, atk: 77, def: 24, spd: 2.8, aggro: 12, range: 2.1, xp: 360, fig: fig('nm_review_yeti',2.5), atk_anim: ['Punch','Kick'], drops: [['pelt',.7,2],['fang',.35,1]], eq: .15, gp: 8 }),
  review_skeleton_warrior: base({ n: 'Скелет-воїн', lvl: [13,15], hp: 290, atk: 31, def: 13, spd: 2.2, aggro: 12, range: 1.9, xp: 85, undead: true, fig: fig('nm_review_skeleton_warrior',1.85), atk_anim: ['Attack1H','Slash'], drops: [['bone',.6,1],['soul',.08,1]], eq: .14, gp: 5 }),
  review_forest_troll: base({ n: 'Лісовий троль', lvl: [20,22], hp: 980, atk: 60, def: 20, spd: 2.2, aggro: 12, range: 2.5, xp: 220, gold:[24,44], fig: fig('nm_review_forest_troll',2.8), atk_anim: ['Punch','Kick'], drops: [['hide',.7,2],['herb',.25,1]], eq: .12, gp: 6 }),
  // bosses (roles from the Lab comments)
  uriel_boss: base({ n: 'Уріель, ангел-воїтель', boss: true, lvl: [32, 32], hp: 20000, atk: 115, def: 35, spd: 2.7, aggro: 14, range: 2.5, xp: 4400, gold: [600, 850], fig: fig('nm_mx_uriel', 2.15), atk_anim: ['Attack1H', 'Slash', 'SlashH'], drops: [['soul', 1, 3]], eq: 1, eqRar: 4, gp: 110, respawn: 600, slam: { r: 5, tele: 1.2, cd: 10, mult: 1.7 } }),
  priest_boss: base({ n: 'Жрець', boss: true, lvl: [24, 24], hp: 9200, atk: 82, def: 24, spd: 2.0, aggro: 15, range: 12, ranged: { color: '#fff2b0', speed: 17 }, xp: 2300, gold: [350, 500], fig: fig('nm_priest', 1.9), atk_anim: ['Cast', 'CastLong'], drops: [['soul', 1, 2]], eq: 1, eqRar: 3, gp: 80, respawn: 420 }),
  cemetery_lich: base({ n: 'Володар лічів', boss: true, lvl: [22, 22], hp: 7200, atk: 72, def: 22, spd: 2.0, aggro: 15, range: 12, ranged: { color: '#5aff8a', speed: 18 }, summons: true, undead: true, xp: 1900, gold: [360, 520], fig: fig('nm_lich', 2.2), atk_anim: ['Cast', 'CastLong'], drops: [['soul', 1, 3], ['phylactery', .5, 1]], eq: 1, eqRar: 3, gp: 75, respawn: 360 }),
  cult_ganfaul: base({ n: 'Ганфаул, послідовник Темного культу', boss: true, lvl: [22,22], hp: 6800, atk: 72, def: 20, spd: 2.2, aggro: 16, range: 12, ranged: { color: '#b46aff', speed: 18 }, xp: 1750, gold: [240,350], fig: fig('nm_mx_ganfaul',1.9), atk_anim: ['Cast','CastLong'], drops: [['soul',1,2]], eq: 1, eqRar: 3, gp: 65, respawn: 420 }),
  invasion_demon: base({n:'Демон вторгнення',lvl:[16,18],hp:680,atk:43,def:14,spd:2.7,aggro:14,range:2,xp:180,gold:[28,48],fig:fig('nm_mx_demon',2.05),drops:[['soul',.4,1]],eq:.12,gp:8,respawn:1200}),
  invasion_commander: base({n:'Командир демонів',boss:true,lvl:[22,22],hp:7800,atk:74,def:22,spd:2.8,aggro:16,range:2.5,xp:1850,gold:[260,420],fig:fig('nm_mx_demon',2.8),drops:[['soul',1,3],['sigil',1,2]],eq:1,eqRar:3,gp:70,respawn:1200,enrage:.35}),
  demon_s: base({ n: 'Малий демон', boss: true, lvl: [16, 16], hp: 4200, atk: 55, def: 16, spd: 2.8, aggro: 13, range: 2.2, xp: 900, gold: [150, 240], fig: fig('nm_mx_demon', 2.3), drops: [['soul', 1, 2], ['sigil', 1, 2]], eq: 1, eqRar: 2, gp: 40, respawn: 300, enrage: .35 }),
  wendigo: base({ n: 'Вендіго', boss: true, lvl: [18, 18], hp: 5200, atk: 62, def: 18, spd: 3.4, aggro: 14, range: 2.2, xp: 1200, gold: [180, 280], undead: true, fig: fig('nm_mx_warzombie', 2.3), drops: [['pelt', 1, 3], ['soul', 1, 2]], eq: 1, eqRar: 2, gp: 50, respawn: 360, enrage: .35 }),
  alien: base({ n: 'Прибулець', boss: true, lvl: [18, 18], hp: 5600, atk: 60, def: 16, spd: 3.6, aggro: 14, range: 2.4, xp: 1300, gold: [180, 280], fig: fig('nm_wraith', 2.6), drops: [['ecto', 1, 3], ['moonstone', .6, 1]], eq: 1, eqRar: 2, gp: 50, respawn: 360 }),
  parasite: base({ n: 'Зомбі-паразит', boss: true, lvl: [20, 20], hp: 6200, atk: 66, def: 18, spd: 2.6, aggro: 14, range: 2.2, xp: 1500, gold: [220, 320], undead: true, fig: fig('nm_mx_parasite', 2.2), drops: [['venom', 1, 3], ['soul', 1, 2]], eq: 1, eqRar: 3, gp: 60, respawn: 420 }),
  skel_mutant: base({ n: 'Мутант-зомбі', boss: true, lvl: [24, 24], hp: 9000, atk: 82, def: 24, spd: 2.6, aggro: 15, range: 2.4, xp: 2200, gold: [300, 420], undead: true, fig: fig('nm_mx_skelzombie', 2.5), drops: [['bone', 1, 5], ['soul', 1, 3]], eq: 1, eqRar: 3, gp: 70, respawn: 480, enrage: .3 }),
  maw: base({ n: 'Пащека', boss: true, lvl: [26, 26], hp: 11000, atk: 95, def: 26, spd: 2.8, aggro: 15, range: 3, xp: 2800, gold: [350, 500], fig: fig('nm_mx_maw', 3.0), drops: [['soul', 1, 4], ['gcore', .1, 1]], eq: 1, eqRar: 3, gp: 80, respawn: 540, enrage: .3, slam: { r: 7, tele: 1.3, cd: 9, mult: 1.8 } }),
  mutant: base({ n: 'Мутант-велетень', boss: true, lvl: [32, 32], hp: 26000, atk: 130, def: 34, spd: 2.6, aggro: 16, range: 3.2, xp: 6000, gold: [800, 1200], fig: fig('nm_mx_mutant', 3.6), drops: [['gcore', .5, 1], ['soul', 1, 5]], eq: 1, eqRar: 3, gp: 150, respawn: 600, enrage: .3, adds: { at: .6, type: 'ghoul' }, slam: { r: 9, tele: 1.4, cd: 8, mult: 2 } }),
  gravok: base({ n: 'Гравок, Генерал Повелителя Темряви', boss: true, lvl: [36, 36], hp: 34000, atk: 150, def: 42, spd: 2.8, aggro: 16, range: 2.8, xp: 9000, gold: [1200, 1800], fig: fig('nm_gravok', 2.6), atk_anim: ['Attack2H', 'Slice2H', 'Spin'], drops: [['dsteel', 1, 4], ['soul', 1, 5]], eq: 1, eqRar: 4, gp: 220, respawn: 720, enrage: .3, charge: { len: 16, w: 3, tele: 1, cd: 10, mult: 2 } }),
  dragon: base({ n: 'Демонічний Змій', boss: true, calamity: true, lvl: [48, 48], hp: 140000, atk: 250, def: 60, spd: 3.4, aggro: 0, range: 5, xp: 55000, gold: [7000, 10000], fig: fig('nm_demon_dragon', 9), drops: [['gcore', 1, 2], ['soul', 1, 10]], eq: 1, eqRar: 4, gp: 1200, respawn: 900, enrage: .3, slam: { r: 14, tele: 1.6, cd: 8, mult: 2.2 } })
};
Object.entries(NEW).forEach(([k, v]) => { if(!M[k]) M[k] = v; });

// ---------- spawns (deterministic: everyone gets the same list) ----------
export function rosterSpawns(spawns){
  if(!ROSTER_ON) return;
  let seed = 4242; const R = () => { seed = (seed*16807) % 2147483647; return (seed - 1)/2147483646; };
  const ring = (zid, type, n, r0, r1, extra) => { const Zn = Z(zid); if(!Zn) return; for(let i = 0; i < n; i++){ const a = R()*6.283, d = (r0 + R()*(r1 - r0))*Zn.r; spawns.push(Object.assign({ type, x: Zn.x + Math.cos(a)*d, z: Zn.z + Math.sin(a)*d, wander: 6 }, extra || {})); } };
  const at = (zid, type, dx, dz, extra) => { const Zn = Z(zid); if(Zn) spawns.push(Object.assign({ type, x: Zn.x + dx, z: Zn.z + dz, wander: 3 }, extra || {})); };
  ring('meadow', 'deer_inf', 3, .5, .9); ring('grove', 'deer_inf', 2, .6, .95);
  ring('meadow', 'rabbit', 3, .5, 1, { passive: true }); ring('farm', 'rabbit', 2, .5, .95, { passive: true }); ring('farm', 'fox', 1, .6, .9, { passive: true, wander: 0 }); ring('grove', 'fox', 1, .7, 1, { passive: true, wander: 0 });   // the fox only has a lying/waking-up clip: it rests in place
  ring('ruins', 'crow', 2, .6, 1, { passive: true });
  at('darkwood', 'veteran_bandit', -23, 17, {wander:4}); at('darkwood', 'veteran_bandit', -17, 23, {wander:4});
  ring('darkwood', 'forest_wolf', 4, .3, .8, { passive: true }); at('darkwood', 'alpha_wolf_f', 18, -10, { passive: true }); ring('darkwood', 'bear', 2, .4, .85, { passive: true });
  ring('heath', 'ghost_wolf', 3, .3, .8); ring('grove', 'hobgoblin', 2, .5, .85);
  ring('swamp', 'zombie', 2, .3, .8); ring('swamp', 'zombie_s', 2, .3, .8); ring('swamp', 'zombie_g', 2, .3, .8); ring('swamp', 'ghoul', 2, .4, .8);
  ring('mines', 'golem', 2, .4, .8);
  ring('mines', 'dwarf_bandit', 3, .5, .8, { wander: 4 });
  at('ruins', 'cemetery_lich', 9, -15, { wander: 2 });
  at('mines', 'uriel_boss', 25, -22, { wander: 3 });
  at('darkwood', 'priest_boss', 24, -25, { wander: 3 });
  at('ruins', 'cult_ganfaul', 20, -18); at('ruins', 'demon_s', -20, -18); at('heath', 'wendigo', 22, -24); at('swamp', 'alien', 26, -18);
  at('swamp', 'parasite', -24, 22); at('swamp', 'skel_mutant', 6, 30); at('darkwood', 'maw', 34, 30); at('mines', 'mutant', 22, 18); at('mines', 'gravok', -18, -20);
  at('titan', 'dragon', -60, 55, { wander: 6 });
  // Append deterministic encounters without shifting any earlier spawn index.
  for(const [zid,type,count,offset] of [['grove','review_faun',2,.7],['ruins','review_mummy',3,1.2],['swamp','review_zombie',3,.3],['mines','review_yeti',2,2.1],['ruins','review_skeleton_warrior',3,2.4],['darkwood','review_forest_troll',2,1.4]]){
    const z=Z(zid),added=[];
    for(let k=0;k<120&&added.length<count;k++){const angle=offset+k*2.3999632297,r=z.r*(.58+(k%5)*.07),x=z.x+Math.cos(angle)*r,pz=z.z+Math.sin(angle)*r;
      if(!inWild(x,pz,2)||deepWater(x,pz)||roadDist(x,pz)<4||spawns.some(s=>Math.hypot(s.x-x,s.z-pz)<4))continue;
      const spawn={type,x,z:pz,wander:4,passive:type==='review_faun'};spawns.push(spawn);added.push(spawn);
    }
    if(added.length<count)console.warn('Reviewed creature spawn shortage',type,added.length,count);
  }
}

// ---------- statues & static figures ----------
export const STATUES = [
  ...REVIEW_STATUES.map(s=>({body:s.id,h:s.h,building:s.building,side:s.side,name:s.n,prop:!!s.prop,solid:!!s.solid})),
  { body: 'nm_bishop', h: 2.6, building: 'temple', side: -1.5, yaw: 0, name: 'Бог Люмінас' },
  { body: 'nm_bishop', h: 2.6, building: 'temple2', side: -1.5, yaw: 0, name: 'Бог Люмінас' },
  { body: 'nm_lich_king', h: 2.8, building: 'temple', side: -1, yaw: 0 },
  { body: 'nm_lich_king', h: 2.8, building: 'temple', side: 1, yaw: 0 },
  { body: 'nm_minotaur_boss', h: 3.4, building: 'arena', side: -1.6, yaw: 0 }
];

// ---------- townsfolk & adventurers ----------
const T = (id, body, h, name, lines, where) => Object.assign({ id, body, height: h, name, lines }, where, APPROVED_NPC_IDS.has(id)?{essential:true,reviewLazy:true}:{});
const town = r => ({ area: [0, 0, r || 30] }), cap = r => ({ area: [CITY2.x, CITY2.z, r || 45] });
export function rosterNpcs(){
  if(!ROSTER_ON) return [];
  const ZB = Z('beasts'), ZD = Z('dwarves'), ZS = Z('shrine'), ZF = Z('fishing'), ZFarm = Z('farm'), ZE = Z('elves');
  return [
    T('r_akai', 'nm_mx_akai', 1.75, 'Слідопитка Акай', ['Тіні — мій дім.', 'На Вовчих пагорбах з\'явились примарні вовки. Будь обережний.'], town(26)),
    T('r_arissa', 'nm_mx_arissa', 1.72, 'Найманка Арісса', ['Плати — і я піду з тобою хоч до Мінотавра.', 'Чула, у болоті бачили щось нелюдське.'], town(28)),
    T('r_brute', 'nm_mx_brute', 2.0, 'Здоровань Бойко', ['Хто тут найсильніший? Я!', 'Ведмідь у Темному лісі мене подряпав. Ха!'], town(24)),
    T('r_dreyar', 'nm_mx_dreyar', 1.85, 'Лицар Дреяр', ['Честь — понад усе. У моїй оселі зберігаються трофеї давніх битв.', 'Генерал Гравок збирає військо в шахтах.'], {post:['dreyar_home',2.1,1.5],stayPut:true,essential:true}),
    T('r_erika', 'nm_mx_erika', 1.72, 'Лучниця Еріка', ['Стріла летить туди, куди дивиться серце.', 'Ельфи продають чудові луки. Але спершу — заслужи їхню повагу.'], town(30)),
    T('r_eve', 'nm_mx_eve', 1.72, 'Мандрівниця Єва', ['Я обійшла пів світу. Наступна — Сонцеград!'], cap(45)),
    T('r_heraklios', 'nm_mx_heraklios', 1.85, 'Мандрівний лікар Гераклій', ['Зомбі на болоті — це не прокляття. Це хвороба.', 'Хтось ставить там досліди…'], town(30)),
    T('r_kachujin', 'nm_mx_kachujin', 1.72, 'Мечниця Качуджин', ['Швидкість — це сила.'], cap(40)),
    T('r_maria', 'nm_mx_maria', 1.75, 'Воїтелька Марія', ['Сонцеград не впаде, поки я жива!'], cap(42)),
    T('r_maria2', 'nm_mx_maria', 1.75, 'Варта Сонцеграда Марічка', ['Проходьте, мандрівнику.'], cap(36)),
    T('r_medea', 'nm_mx_medea', 1.72, 'Відьма Медея', ['Зілля, привороти, прокляття — дорого.', 'Не довіряй чаклунці з болота.'], town(28)),
    T('r_paladin', 'nm_mx_paladin', 1.9, 'Паладин Остромир', ['Світло веде мене.', 'Нежить на болоті росте. Треба діяти.'], cap(44)),
    T('r_monk', 'nm_monk', 1.8, 'Монах Тихомир', ['Тиша — найкраща відповідь.'], { at: [ZS.x + 6, ZS.z + 4], face: 3.6 }),
    T('r_peasant_f', 'nm_mx_peasant_f', 1.66, 'Селянка Оксана', ['Купіть яблучка!', 'Коли кривавий місяць — гобліни лізуть на хутір.'], town(32)),
    T('r_peasant_m', 'nm_mx_peasant_m', 1.7, 'Селянин Панас', ['Ох, спина болить…', 'Дощ буде — риба клюватиме!'], town(32)),
    T('r_peasant_m2', 'nm_mx_peasant_m', 1.7, 'Дід Іван', ['У мої часи вовки були менші.'], cap(50)),
    T('r_farmer_woman', REVIEW_NPC_BY_ID.r_farmer_woman.id, 1.67, 'Фермерка Ганна', ['Хліб починається з зернини.', 'Доглядаю поле й город біля Вербівки.'], { area: [ZFarm.x, ZFarm.z, 12], essential: true, fallbackBody: 'woman' }),
    T('r_pirate', 'nm_mx_pirate', 1.75, 'Мандрівний пірат', ['Я знаю чимало історій про далекі береги.', 'Тримайся подалі від небезпечних вод.'], { area: [ZF.x, ZF.z, 9], essential: true }),
    T('r_chiya', 'nm_chiya', 1.65, 'Чія з Пагорбів', ['Ти пахнеш містом!', 'Вожак зграї — мій дядько.'], { at: [ZB.x + 5, ZB.z - 3], face: 2.4 }),
    T('r_dwarf', 'nm_dwarf', 1.4, 'Гном-вартовий Барін', ['Залізний Кряж стоїть тисячу років!'], { area: [ZD.x, ZD.z, 16] }),
    T('r_oldwizard', 'nm_oldwizard', 1.8, 'Старий чарівник', ['Магія вимагає терпіння та знань.', 'У руїнах досі блукають небезпечні лічі.'], town(24)),
    T("r_potion_merchant", REVIEW_NPC_BY_ID.r_potion_merchant.id, 1.65, "Зілляр Теодор", ["Зілля здоров’я і мани — перевірені рецепти.","Не вирушай у небезпечні землі без запасу зілля."], {...cap(30),essential:true}),
    T("r_herbalist", REVIEW_NPC_BY_ID.r_herbalist.id, 1.68, "Травниця Мирослава", ["Збираю лікувальні рослини й готую настої.","Не кожна трава лікує — деякі небезпечні."], {area:[ZFarm.x,ZFarm.z,10],essential:true}),
    T("r_magistrate", REVIEW_NPC_BY_ID.r_magistrate.id, 1.78, "Магістрат", ["Дотримуйся законів королівства.","Скарги містян і суперечки купців — моя робота."], {...cap(25),essential:true}),
    T("r_hooded_rogue", REVIEW_NPC_BY_ID.r_hooded_rogue.id, 1.8, "Каптурник", ["Іноді тиша цінніша за меч.","У підземеллях не довіряй кожній тіні."], {...town(24),essential:true}),
    T("r_hiker", REVIEW_NPC_BY_ID.r_hiker.id, 1.77, "Мандрівник Марко", ["Дороги ведуть до незнайомих земель.","Біля озера бувають небезпечні істоти."], {area:[ZF.x,ZF.z,10],essential:true}),
    T("r_mechanic", REVIEW_NPC_BY_ID.r_mechanic.id, 1.69, "Механік Зоряна", ["Механізми, замки, лебідки — усе має працювати надійно.","Відновлюю механізми майстерень і допомагаю ковалям. За зброєю звертайся до кузні."], {post:['forge2',2.8,3.2],essential:true}),
    T("r_explorer", REVIEW_NPC_BY_ID.r_explorer.id, 1.72, "Дослідниця Лада", ["Мені цікаві невідомі землі, рослини й істоти.","Вивчаю лісові стежки. За межами поселення зустрічаються істоти, яких не знайдеш у міських книжках."], {area:[ZE.x,ZE.z,18],essential:true}),
    T("r_medieval_traveler", REVIEW_NPC_BY_ID.r_medieval_traveler.id, 1.76, "Мандрівник Данило", ["Іду від села до села, збираю історії.","Через Вербівку до Сонцеграда. Якщо збираєшся йти далі, запасись зіллям."], {area:[ZFarm.x,ZFarm.z,14],essential:true}),
    T("r_inventor", REVIEW_NPC_BY_ID.r_inventor.id, 1.78, "Винахідник Северин", ["У кожної задачі є механічне рішення. Іноді навіть два.","Вивчаю гномські механізми, з'єднання та важелі. Найцінніший винахід — той, який не ламається."], {area:[ZD.x,ZD.z,17],essential:true}),
    T("r_professor", REVIEW_NPC_BY_ID.r_professor.id, 1.78, "Професор Остап", ["Знання — найнадійніший інструмент авантюриста.","Спочатку вивчай властивості спорядження і здібностей. Сила без розуміння власних можливостей небезпечна."], {...cap(34),essential:true}),
    T("r_rescuer", REVIEW_NPC_BY_ID.r_rescuer.id, 1.83, "Рятувальник Богдан", ["Моя справа — допомагати людям у небезпеці.","Відступай у безпечне поселення. Якщо бачиш небезпеку на хуторі, попередь мешканців."], {area:[ZFarm.x,ZFarm.z,10],essential:true}),
    T("r_townsman", REVIEW_NPC_BY_ID.r_townsman.id, 1.78, "Містянин Роман", ["У місті кожен знаходить собі справу.","Ремеслом, торгівлею та мандрівниками. На базарі завжди можна знайти щось потрібне."], {...town(24),essential:true}),
    T("r_citizen", REVIEW_NPC_BY_ID.r_citizen.id, 1.8, "Містянин Максим", ["Сонцеград — великий, але я тут знаю кожну вулицю.","Королівський базар, Гільдію авантюристів та храм. Усе неподалік від центральної площі."], {...cap(35),essential:true}),
    T("r_youth", REVIEW_NPC_BY_ID.r_youth.id, 1.52, "Юнак Левко", ["Коли виросту, хочу побачити всі королівства.","До ельфів! Кажуть, їхня гавань оточена стародавніми деревами."], {area:[ZFarm.x,ZFarm.z,8],essential:true}),
    T("r_young_girl", REVIEW_NPC_BY_ID.r_young_girl.id, 1.5, "Юна Дарина", ["Мені подобається слухати історії мандрівників.","Про літаючих драконів, древні руїни та людей, які знаходять друзів у далеких землях."], {...cap(24),essential:true}),
    T("r_jason_huyang", REVIEW_NPC_BY_ID.r_jason_huyang.id, 1.76, "Аурелія Вельмонт", ["Я Аурелія Вельмонт, власниця торгової гільдії NFoodia.","Від заходу до сходу моїй торгівлі сприяють харизма та удача. У NFoodia можна поповнити запаси перед мандрівкою."], {post:['nfoodia_hall',2.4,1.5],essential:true,stayPut:true,tradeGuild:'nfoodia',charisma:95,luck:98}),
    T("r_archmage", REVIEW_NPC_BY_ID.r_archmage.id, 1.82, "Архімаг, голова Академії магів", ["Я очолюю Академію магів. Знання потребують дисципліни, а сила — відповідальності.","Ми досліджуємо магію, навчаємо контролю мани й зберігаємо знання про стихії. Поки що прийом нових учнів готується."], {post:['academy',2.5,2.6],essential:true}),
    T("r_child", REVIEW_NPC_BY_ID.r_child.id, 0.85, "Малюк", ["Привіт!","Добре! Тут моя домівка."], {area:[ZFarm.x,ZFarm.z,4],essential:true,stayPut:true}),
    T("r_chimney_sweep", REVIEW_NPC_BY_ID.r_chimney_sweep.id, 1.78, "Трубочист Мирон", ["Димарі потребують догляду, інакше вогонь стає небезпечним.","Чищу сажу в печах і димарях. Перед зимою роботи особливо багато."], {...town(23),essential:true}),
    T("r_envoy", REVIEW_NPC_BY_ID.r_envoy.id, 1.72, "Дипломатка Віра", ["Я представляю інтереси держав у перемовинах.","Узгоджуємо торговельні угоди й вирішуємо суперечки між королівствами, перш ніж вони переростуть у конфлікт."], {...cap(27),essential:true}),
    T("r_nurse", REVIEW_NPC_BY_ID.r_nurse.id, 1.68, "Медсестра Соломія", ["Допомагаю лікарям доглядати поранених мандрівників.","Повернися до безпечного поселення, віднови здоров’я та поповни запас лікувальних зіль."], {...town(20),essential:true}),
    T("r_dwarf_worker", REVIEW_NPC_BY_ID.r_dwarf_worker.id, 1.38, "Гном-робітник Торін", ["Камінь і метал — основа нашого ремесла.","Добуваємо руду, обробляємо камінь і куємо спорядження. За готовими виробами звертайся до нашої кузні."], {area:[ZD.x,ZD.z,12],essential:true}),
    T("r_boxer", REVIEW_NPC_BY_ID.r_boxer.id, 1.83, "Боєць Остап", ["Не кожному воїну потрібен меч. Важливі рівновага, витримка й точність.","Відпрацьовую рухи, захист і контроль дистанції. Тут, біля південної Брами Випробувань, зустрічаю авантюристів, які повертаються з Диких земель."], {post:['arena',3.4,3.0],essential:true}),
    T("r_cyborg_pyke", REVIEW_NPC_BY_ID.r_cyborg_pyke.id, 1.84, "Кіборг Пайк", ["Технології мого світу тут сприймають як магію.","Зі світу, де машини й люди навчилися жити разом. Тепер шукаю спосіб зрозуміти місцеві аномалії."], {...town(27),essential:true}),
    T("r_cyborg_beni", REVIEW_NPC_BY_ID.r_cyborg_beni.id, 1.8, "Кіборг Бені", ["Гномські механізми дивовижні. Навіть без електрики вони здатні на багато.","Обмінююся знаннями з місцевими майстрами й шукаю матеріали для ремонту своїх систем."], {area:[ZD.x,ZD.z,15],essential:true}),
    T("r_dragonkin", REVIEW_NPC_BY_ID.r_dragonkin.id, 1.98, "Ящеролюд Сарек", ["Мій народ звик до суворих земель, але ми цінуємо мирних гостей.","Полюємо, ремісникуємо й бережемо старі звичаї. Не плутай мирних ящеролюдів із ворожими племенами боліт."], {area:[ZB.x,ZB.z,13],essential:true}),
    T("r_rift_astronaut", REVIEW_NPC_BY_ID.r_rift_astronaut.id, 1.85, "Космонавт Оріон", ["Мій корабель зник у дивному світлі. Де я?","Розлом відкрився раптово. Мені потрібно повернутися, доки він не закрився."], {at:[ZS.x+8,ZS.z+8],essential:true,stayPut:true,event:'rift'}),
    T("r_rift_marine", REVIEW_NPC_BY_ID.r_rift_marine.id, 1.92, "Космонавт Астер", ["Я супроводжую екіпаж. Це місце не значиться на наших картах.","Ми не шукаємо бою. Поки розлом відкритий, намагаємося встановити зв’язок із кораблем."], {at:[ZS.x+11,ZS.z+8],essential:true,stayPut:true,event:'rift'}),
    T("r_ice_skater", REVIEW_NPC_BY_ID.r_ice_skater.id, 1.7, "Фігуристка Мілена", ["Я Мілена, фігуристка з північних земель. Прибула разом із делегацією Лапландії.","На батьківщині ми влаштовуємо зимові свята й змагання на льоду."], {at:[ZD.x+30,ZD.z-10],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_lapland_elf_girl", REVIEW_NPC_BY_ID.r_lapland_elf_girl.id, 1.58, "Ельфійка Лапландії", ["Я служу королівству Лапландії, яким править Санта.","Ми прибули до гномів із північних земель. Майстри допомагають нам підготувати подарунки."], {at:[ZD.x+20,ZD.z+(-8)],essential:true,stayPut:true}),
    T("r_lapland_elf", REVIEW_NPC_BY_ID.r_lapland_elf.id, 1.62, "Ельф Лапландії", ["Служу Санті й допомагаю майстрам Лапландії.","Гноми знаються на ремеслах. Обмінюємося досвідом, щоб зробити свята незабутніми."], {at:[ZD.x+23,ZD.z+(-4)],essential:true,stayPut:true}),
    T("r_mrs_claus", REVIEW_NPC_BY_ID.r_mrs_claus.id, 1.7, "Місіс Клаус", ["Ласкаво прошу, мандрівнику. Я допомагаю Санті в Лапландії.","Ми відвідали Залізний Кряж, щоб зустрітися з майстрами й домовитися про постачання."], {at:[ZD.x+20,ZD.z+(0)],essential:true,stayPut:true}),
    T("r_santa_claus", REVIEW_NPC_BY_ID.r_santa_claus.id, 1.85, "Санта-Клаус", ["Вітаю! Я Санта-Клаус, правитель Лапландії.","Моя делегація гостює в Залізному Кряжі. Мир і добрі стосунки з сусідами важливі для нашого королівства."], {at:[ZD.x+24,ZD.z+(4)],essential:true,stayPut:true}),
    T("r_north_king", REVIEW_NPC_BY_ID.r_north_king.id, 1.83, "Король півночі Ейрік", ["Я Ейрік, молодий король північних земель. Прибув до Сонцеграда для переговорів.","Моїм землям потрібні надійні союзники. Ми бережемо незалежність і шануємо слово, яке дали."], {post:['pantheon',-6,1.2],essential:true,stayPut:true}),
    T("r_desert_queen", REVIEW_NPC_BY_ID.r_desert_queen.id, 1.76, "Цариця пустелі Нефіра", ["Я Нефіра, цариця пустельних земель. Відвідую Сонцеград із дипломатичною місією.","У пустелі кожна крапля води й кожна обіцянка мають ціну. Шукаю справедливих торгових партнерів."], {post:['pantheon',6,1.2],essential:true,stayPut:true}),
    T("r_cragle", REVIEW_NPC_BY_ID.r_cragle.id, 1.6, "Крагл", ["Крагл насторожено повертає голову, спостерігаючи за мандрівником."], {at:[Z('mines').x+22,Z('mines').z+18],stayPut:true,essential:true}),
    T("r_prowler_dragon", REVIEW_NPC_BY_ID.r_prowler_dragon.id, 2.4, "Дракон-мисливець", ["Дракон-мисливець спокійно обходить свою територію. Він не нападає на подорожніх."], {area:[ZE.x+23,ZE.z+17,8],essential:true}),
    T("r_water_elemental", REVIEW_NPC_BY_ID.r_water_elemental.id, 2.15, "Елементаль води", ["Холодні потоки кружляють навколо духа води. Він спостерігає за берегом."], {at:[ZF.x+16,ZF.z+12],essential:true,stayPut:true}),
    T("r_fire_elemental", REVIEW_NPC_BY_ID.r_fire_elemental.id, 2.15, "Елементаль вогню", ["Вогняний дух зависає над камінням. Його полум’я не згасає."], {at:[Z('mines').x-22,Z('mines').z+14],essential:true,stayPut:true}),
    T("r_ancient_sentinel", REVIEW_NPC_BY_ID.r_ancient_sentinel.id, 3.2, "Голем давньої цивілізації", ["Стародавній вартовий завмер. На його корпусі видніються сліди невідомої цивілізації."], {at:[Z('ruins').x-19,Z('ruins').z+20],essential:true,stayPut:true}),
    T("r_rock_sentinel", REVIEW_NPC_BY_ID.r_rock_sentinel.id, 2.7, "Кам’яний вартовий", ["Зібрані в людиноподібну постать уламки скель нерухомо стоять біля шахт."], {at:[Z('mines').x+18,Z('mines').z-20],essential:true,stayPut:true}),
    T("r_orc_spear_guard", REVIEW_NPC_BY_ID.r_orc_spear_guard.id, 2.12, "Орк-списник Гаррук", ["Я Гаррук, тримаю південний дозор. Мирним подорожнім тут нічого боятися."], {at:[ZB.x+15,ZB.z+32],essential:true,stayPut:true}),
    T("r_roman_envoy", REVIEW_NPC_BY_ID.r_roman_envoy.id, 1.69, "Посланниця Лівія Марцелла", ["Я Лівія Марцелла. Привезла листи й торгові пропозиції з далеких земель."], {post:['shop2',-3,3],essential:true,stayPut:true}),
    T("r_baby_dragon", REVIEW_NPC_BY_ID.r_baby_dragon.id, .85, "Маленький дракончик", ["Дракончик тихенько фиркає. Він поки не становить загрози."], {at:[ZE.x+35,ZE.z-12],essential:true,stayPut:true}),
    T("r_pharaoh", REVIEW_NPC_BY_ID.r_pharaoh.id, 1.87, "Фараон Аменхет", ["Я Аменхет, фараон південних земель. Прибув домовитися про безпечний шлях для наших караванів."], {post:['temple2',-5,4],essential:true,stayPut:true}),
    T("r_veteran_king", REVIEW_NPC_BY_ID.r_veteran_king.id, 1.85, "Король Марк Валерій", ["Я Марк Валерій. Колись був авантюристом S-рангу, тепер відповідаю за своє місто."], {post:['guild2',4,3.5],essential:true,stayPut:true}),
    T("r_dwarf_king_visitor", REVIEW_NPC_BY_ID.r_dwarf_king_visitor.id, 1.45, "Король гномів Торгрим", ["Я Торгрим, король іншого гномського королівства. З Бруні ми обговорюємо спільні торгові шляхи."], {at:[ZD.x+18,ZD.z-12],essential:true,stayPut:true}),
    T("r_farm_chicken", REVIEW_NPC_BY_ID.r_farm_chicken.id, 0.46, "Руда курка", ["Курка біля годівниці. Фермери збирають її яйця."], {at:[ZFarm.x-6,ZFarm.z-22],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_cow", REVIEW_NPC_BY_ID.r_farm_cow.id, 1.48, "Голштинська корова", ["Голштинська корова. Її молоко використовують у господарстві Вербівки."], {at:[ZFarm.x-2,ZFarm.z-22],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_pig", REVIEW_NPC_BY_ID.r_farm_pig.id, 0.83, "Свиня", ["Свійська свиня. Загін належить фермеру."], {at:[ZFarm.x+2,ZFarm.z-22],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_sheep", REVIEW_NPC_BY_ID.r_farm_sheep.id, 0.85, "Вівця суффолькська", ["Суффолькська вівця. Її шерсть іде на виготовлення тканин."], {at:[ZFarm.x+6,ZFarm.z-22],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_bull", REVIEW_NPC_BY_ID.r_farm_bull.id, 1.55, "Чорний бик", ["Бик спокійно стоїть у загоні. Фермери доглядають його."], {at:[ZFarm.x+13,ZFarm.z-19],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_bay_horse", REVIEW_NPC_BY_ID.r_farm_bay_horse.id, 1.75, "Гнідий кінь", ["Гнідий кінь відпочиває біля годівниці. Він належить фермерові."], {at:[ZFarm.x+19,ZFarm.z-19],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_goat", REVIEW_NPC_BY_ID.r_farm_goat.id, 0.92, "Коза валлійська чорношия", ["Коза стоїть біля сіна. Її молоко використовують у господарстві."], {at:[ZFarm.x+16,ZFarm.z-21],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_dog", REVIEW_NPC_BY_ID.r_farm_dog.id, 0.67, "Собака", ["Сільський собака охороняє господарський двір."], {at:[ZFarm.x-2,ZFarm.z-10],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_bernese", REVIEW_NPC_BY_ID.r_farm_bernese.id, 0.43, "Пес Бернський зенненхунд", ["Молодий бернський зенненхунд відпочиває у дворі."], {at:[ZFarm.x+2,ZFarm.z-10],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_shorthair", REVIEW_NPC_BY_ID.r_farm_shorthair.id, 0.29, "Короткошерстий кіт", ["Кіт відпочиває біля оселі. Він ловить мишей у господарстві."], {at:[ZFarm.x-3,ZFarm.z+1],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_alpaca", REVIEW_NPC_BY_ID.r_mint_alpaca.id, 1.35, "Альпака", ["Альпака — свійська тварина, цінна своєю м'якою вовною."], {at:[ZFarm.x+40,ZFarm.z-4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_angora_goat", REVIEW_NPC_BY_ID.r_mint_angora_goat.id, 0.75, "Ангорська коза", ["Ангорська коза. Її вовна — мохер."], {at:[ZFarm.x+35,ZFarm.z+4],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_baby_goat_kid", REVIEW_NPC_BY_ID.r_mint_baby_goat_kid.id, 0.45, "Козеня", ["Молоде козеня відпочиває біля дорослих кіз."], {at:[ZFarm.x+40,ZFarm.z+4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_billy_goat", REVIEW_NPC_BY_ID.r_mint_billy_goat.id, 0.9, "Свійський цап", ["Дорослий цап у господарстві Вербівки."], {at:[ZFarm.x+45,ZFarm.z+4],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_bantam_chicken", REVIEW_NPC_BY_ID.r_mint_bantam_chicken.id, 0.28, "Карликова курка", ["Дрібна свійська курка карликового різновиду."], {at:[ZFarm.x+35,ZFarm.z-4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_barred_rock_chicken", REVIEW_NPC_BY_ID.r_mint_barred_rock_chicken.id, 0.43, "Смугаста курка плімутрок", ["Смугаста курка породи плімутрок."], {at:[ZFarm.x+45,ZFarm.z-4],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_ankole_watusi_cattle", REVIEW_NPC_BY_ID.r_mint_ankole_watusi_cattle.id, 1.8, "Анколе-ватусі", ["Худоба анколе-ватусі вирізняється великими рогами."], {at:[ZFarm.x+58,ZFarm.z-4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_belted_galloway_cow", REVIEW_NPC_BY_ID.r_mint_belted_galloway_cow.id, 1.35, "Галловейська корова", ["Корова поясної галловейської породи."], {at:[ZFarm.x+64,ZFarm.z-4],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_black_angus_cow", REVIEW_NPC_BY_ID.r_mint_black_angus_cow.id, 1.4, "Чорна ангуська корова", ["Корова абердин-ангуської породи."], {at:[ZFarm.x+70,ZFarm.z-4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_berkshire_pig", REVIEW_NPC_BY_ID.r_mint_berkshire_pig.id, 0.78, "Беркширська свиня", ["Беркширська свиня відпочиває в загоні."], {at:[ZFarm.x+64,ZFarm.z+4],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_appaloosa_horse", REVIEW_NPC_BY_ID.r_mint_appaloosa_horse.id, 1.75, "Кінь апалуза", ["Кінь апалуза з характерною плямистою мастю."], {at:[ZFarm.x+35,ZFarm.z+18],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_arabian_horse", REVIEW_NPC_BY_ID.r_mint_arabian_horse.id, 1.68, "Арабський кінь", ["Арабський кінь у стайні Вербівки."], {at:[ZFarm.x+41,ZFarm.z+18],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_bay_horse", REVIEW_NPC_BY_ID.r_mint_bay_horse.id, 1.76, "Гнідий кінь (Mint)", ["Гнідий кінь — інший візуальний варіант уже наявної масті."], {at:[ZFarm.x+47,ZFarm.z+18],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_black_goat", REVIEW_NPC_BY_ID.r_mint_black_goat.id, 0.8, "Чорна коза", ["Чорна свійська коза відпочиває біля годівниці."], {at:[ZFarm.x+35,ZFarm.z+0],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_farm_hen", REVIEW_NPC_BY_ID.r_mint_farm_hen.id, 0.4, "Свійська курка", ["Свійська курка — мешканка господарського двору."], {at:[ZFarm.x+45,ZFarm.z+0],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_brahman_cow", REVIEW_NPC_BY_ID.r_mint_brahman_cow.id, 1.55, "Корова брахман", ["Корова породи брахман із характерним горбом."], {at:[ZFarm.x+70,ZFarm.z+4],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_black_stallion_horse", REVIEW_NPC_BY_ID.r_mint_black_stallion_horse.id, 1.8, "Чорний жеребець", ["Чорний жеребець відпочиває в кінному загоні."], {at:[ZFarm.x+35,ZFarm.z+14],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_brown_pony", REVIEW_NPC_BY_ID.r_mint_brown_pony.id, 1.2, "Коричневий поні", ["Невеликий коричневий поні."], {at:[ZFarm.x+47,ZFarm.z+14],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_black_pig", REVIEW_NPC_BY_ID.r_mint_black_pig.id, 0.75, "Чорна свиня", ["Чорна свійська свиня."], {at:[ZFarm.x+59,ZFarm.z+17],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_farm_boar", REVIEW_NPC_BY_ID.r_mint_farm_boar.id, 0.9, "Свійський кнур", ["Дорослий свійський кнур."], {at:[ZFarm.x+65,ZFarm.z+17],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_hampshire_pig", REVIEW_NPC_BY_ID.r_mint_hampshire_pig.id, 0.8, "Гемпширська свиня", ["Свиня гемпширської породи з білим поясом."], {at:[ZFarm.x+59,ZFarm.z+22],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_kunekune_pig", REVIEW_NPC_BY_ID.r_mint_kunekune_pig.id, 0.65, "Свиня кунекун", ["Невелика свійська свиня породи кунекун."], {at:[ZFarm.x+65,ZFarm.z+22],face:0.5,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_peacock", REVIEW_NPC_BY_ID.r_mint_peacock.id, 1.1, "Павич", ["Декоративний павич у господарстві."], {at:[ZFarm.x+40,ZFarm.z+0],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_archer_character", REVIEW_NPC_BY_ID.r_mint_medieval_archer_character.id, 1.79, "Лучник Радомир", ["Я Радомир, лучник. Стежу за дорогою до руїн.","Не поспішай стріляти: спершу оцінюй дистанцію та шлях відступу."], {post:['arena',-4,4],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_knight_character", REVIEW_NPC_BY_ID.r_mint_medieval_knight_character.id, 1.85, "Лицар Северин", ["Я Северин, лицар на службі королівства.","Честь воїна визначають вчинки, а не блиск обладунків."], {post:['guild2',-4,4],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_monk_in_brown_robe", REVIEW_NPC_BY_ID.r_mint_medieval_monk_in_brown_robe.id, 1.75, "Чернець Аврелій", ["Мир тобі, подорожній. Я доглядаю храм і його бібліотеку.","Знання й милосердя важливіші за золото."], {post:['temple2',5,4],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_peasant_woman", REVIEW_NPC_BY_ID.r_mint_medieval_peasant_woman.id, 1.66, "Селянка Марена", ["Я Марена. Допомагаю родині доглядати поля та худобу.","У Вербівці завжди потрібні працьовиті руки."], {at:[ZFarm.x-3,ZFarm.z+4],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_queen_character", REVIEW_NPC_BY_ID.r_mint_medieval_queen_character.id, 1.74, "Королева Елеонора", ["Я Елеонора, королева сусіднього князівства, прибула на переговори.","Мої посланці шукають безпечні торгові шляхи й союзників."], {post:['pantheon',0,4.5],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_town_guard", REVIEW_NPC_BY_ID.r_mint_medieval_town_guard.id, 1.82, "Вартовий Мирослав", ["Я Мирослав, міський вартовий. Пильную південну браму.","За мурами починаються Дикі землі. Подорожуй обережно."], {at:[-7,53],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_mint_medieval_turkish_warrior", REVIEW_NPC_BY_ID.r_mint_medieval_turkish_warrior.id, 1.81, "Воїн Алп Арслан", ["Я Алп Арслан, охоронець каравану зі східних земель.","Наш шлях веде через гірські перевали. Тут ми відпочиваємо й поповнюємо запаси."], {post:['shop2',3,3],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_farm_donkey", REVIEW_NPC_BY_ID.r_farm_donkey.id, 1.25, "Осел", ["Осел допомагає перевозити сіно й мішки із зерном."], {at:[ZFarm.x+16,ZFarm.z-17],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_fishing_shepherd", REVIEW_NPC_BY_ID.r_fishing_shepherd.id, 0.72, "Німецька вівчарка", ["Вівчарка пильнує рибальське поселення."], {at:[ZF.x-3,ZF.z+3],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_dwarf_husky", REVIEW_NPC_BY_ID.r_dwarf_husky.id, 0.65, "Сибірський хаскі", ["Хаскі прибув разом із мандрівниками з північних земель."], {at:[ZD.x+25,ZD.z-8],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_fishing_kitten", REVIEW_NPC_BY_ID.r_fishing_kitten.id, 0.22, "Кіт", ["Молодий кіт відпочиває біля рибалок."], {at:[ZF.x+3,ZF.z+3],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_elf_bicolor_sphynx", REVIEW_NPC_BY_ID.r_elf_bicolor_sphynx.id, 0.68, "Кіт-сфінкс (двоколірний)", ["Двоколірний сфінкс спокійно спостерігає за перехожими."], {at:[ZE.x-3,ZE.z+12],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    ...SASQUATCH_RESIDENTS.map(([id,name,dx,dz,h,first,more])=>T(id,REVIEW_NPC_BY_ID.r_sasquatch_elder.id,h,name,[first,more],{at:[Z('sasquatch').x+dx,Z('sasquatch').z+dz],place:SASQUATCH_ZONE.n,essential:true,stayPut:true,exactAssetOnly:true,look:{sasquatchTone:SASQUATCH_TONES[id]}})),
    T("r_elf_warrior_cc", REVIEW_NPC_BY_ID.r_elf_warrior_cc.id, 1.86, "Ельфійський воїн Еларіон", ["Я Еларіон, воїн Лісової Гавані. Пильную північний підхід.","Старі стежки ведуть до гір. У сутінках краще не відходити від вартових."], {at:[ZE.x-12,ZE.z-23],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_anomaly_resident", REVIEW_NPC_BY_ID.r_anomaly_resident.id, 1.65, "Мешканець аномалій Нер", ["Не називай мене гобліном. Я Нер, один із мешканців цієї долини.","Тут простір змінюється. Не торкайся кристалів, доки не зрозумієш, як вони діють."], {at:[Z("anomaly").x+6,Z("anomaly").z+9],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_forest_lure", REVIEW_NPC_BY_ID.r_forest_lure.id, 1.68, "Мати з візочком", ["Мандрівнику, допоможи! Я чула плач дитини за деревами, на сході.","Іди на схід, до вогнища в гущавині. Там хтось потребує допомоги. Не затримуйся!"], {at:[Z('darkwood').x-35,Z('darkwood').z+4],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_wandering_mage", REVIEW_NPC_BY_ID.r_wandering_mage.id, 1.8, "Мандрівний маг Орест", ["Я Орест, мандрівний маг. Збираю болотяні трави для дослідження захисних чарів.","Принеси три болотяні трави. За них отримаєш 120 золотих. Доручення одноразове."], {at:[ZS.x-7,ZS.z+8],place:"Святилище Велеса · місце перепочинку",essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_elf_night_blade", REVIEW_NPC_BY_ID.r_elf_night_blade.id, 1.83, "Ельфійський нічний клинок Ліріан", ["Я Ліріан, нічний клинок Лісової Гавані. Варта не припиняє служби після заходу сонця.","За межами гавані тримайся стежок. Якщо помітиш сліди чудовиськ, повідом вартових."], {at:[ZE.x+12,ZE.z+22],essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_elf_sphynx", REVIEW_NPC_BY_ID.r_elf_sphynx.id, 0.7, "Кіт-сфінкс", ["Сфінкс — домашній улюбленець мешканців гавані."], {at:[ZE.x+3,ZE.z+12],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_lapland_reindeer", REVIEW_NPC_BY_ID.r_lapland_reindeer.id, 1.95, "Північний олень", ["Північний олень відпочиває після подорожі з делегацією Лапландії."], {at:[ZD.x+31,ZD.z+4],face:1.2,essential:true,stayPut:true,exactAssetOnly:true}),
    T("r_beast_llama", REVIEW_NPC_BY_ID.r_beast_llama.id, 1.85, "Лама", ["Лама перевозить вантажі караванів звіролюдей. Зараз вона відпочиває біля стоянки."], {at:[ZB.x+6,ZB.z+39],face:0,essential:true,stayPut:true,exactAssetOnly:true}),
    T('r_cursed', 'nm_dark_wraith', 3.2, 'Проклятий мечник', ['…Я не ворог тобі. Прокляття тримає мене тут.', 'Колись мене зрадив той, кому я вірив найбільше.', 'Може, колись ти допоможеш мені звільнитися.'], { at: [ZS.x - 14, ZS.z - 8], face: .6, stat: false, statue: true })
  ];
}
// existing NPCs that get a new body
export const NPC_BODIES = { smith2:['nm_dwarf',1.36], dwarfking:['nm_dwarf',1.42], dwarfsmith:['nm_dwarf',1.34], dwarf1:['nm_dwarf',1.32], dwarf2:['nm_dwarf',1.3], beastchief:['nm_rabbitman',1.7], beastshop:['nm_foxgirl',1.68], beast1:['nm_bunnygirl',1.66], beast3:['nm_wolfgirl',1.75], stroller1: ['nm_mx_peasant_m', 1.7], cz1: ['nm_mx_peasant_f', 1.66] };
export function patchNpcs(list){ if(!ROSTER_ON) return list; list.forEach(d => { const reviewed=REVIEW_NPC_BY_ID[d.id]; if(reviewed){d.fallbackBody=reviewed.fallback;d.body=reviewed.id;d.height=reviewed.h;d.name=reviewed.name;d.gear={};d.look={};delete d.width;return;} const b = NPC_BODIES[d.id]; if(b){ if(APPROVED_SETTLEMENT_IDS.has(d.id)){d.essential=true;d.reviewLazy=true;} d.body = b[0]; d.height = b[1]; d.gear = {}; d.look = {}; delete d.width; if(d.id==='beastchief'){d.name='Старійшина Тупотун';d.lines=['Я очолюю поселення звіролюдів. Ласкаво просимо.'];} if(d.id==='beast3'){d.name='Генерал Ірта';d.lines=['Я відповідаю за захист поселень звіролюдів.','Наші воїни захищають мирних мешканців і дороги. Не чіпайте жителів — і ми зустрінемо вас як друзів.'];} } }); return list; }
