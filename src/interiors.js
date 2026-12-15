import {SASQUATCH_INTERIORS} from './sasquatch-settlement.mjs';
// =====================================================================================
//  Enterable interiors as separate small scenes: tavern, royal throne hall, dwarven hall.
//  Built procedurally (no downloads); NPCs are regular figures.
// =====================================================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { softSprite } from './assets.js';
import { REVIEW_INTERIOR_DECOR } from './review-interior-decor.mjs';
import {mazePlan,mazeRoute,mazeContent,mazeWalkTarget,mazeWalkRoute,mazeMove,MAZE_WIDTH} from './labyrinth.mjs';
import * as RPG from './rpg.js';
import {installTownOcclusion} from './town-occlusion.mjs';

import {KINGDOM_SIZE,KINGDOM_DISTRICTS,kingdomRoute,MINE_SIZE,KINGDOM_LIFTS,MINE_NODES} from './dwarf-kingdom.mjs';
export const INTERIORS = {
  ...Object.fromEntries(Object.values(SASQUATCH_INTERIORS).map(s=>[s.id,s])),
  dwarfkingdom:{n:'Підгірне царство Залізного Кряжу',...KINGDOM_SIZE,music:'dungeon'},
  dwarfmines:{n:'Глибокі шахти Залізного Кряжу',...MINE_SIZE,music:'dungeon'},
  minotaur_labyrinth:{n:'Лабіринт мінотавра',w:MAZE_WIDTH,d:MAZE_WIDTH,music:'dungeon'},
  medusa_palace:{n:'Палац Медузи-Горгони',w:28,d:24,music:'dungeon'},
  dreyar_home: { n:'Оселя лицаря Дреяра',w:12,d:10,music:'town' },
  tavern: { n: '🍺 Таверна «Лимонний Дракон»', w: 16, d: 11, music: 'tavern' },
  drunk_troll:{n:'Таверна «П’яний троль»',w:21,d:14.3,music:'tavern'},
  throne: { n: '👑 Тронна зала Сонцеграда', w: 18, d: 26, music: 'town' },
  dwarfhall: { n: '⛏️ Зала Предків під горою', w: 20, d: 20, music: 'dungeon' }
};

function canvasTex(w, h, draw, rep){ const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if(rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 8; return t; }
const rnd = (a => () => { a = (a*16807) % 2147483647; return (a - 1)/2147483646; })(12345);
function planks(base){ return (g, w, h) => { const n = 8; for(let i = 0; i < n; i++){ const c = new THREE.Color(base).offsetHSL(0, 0, (rnd() - .5)*.08); g.fillStyle = '#' + c.getHexString(); g.fillRect(0, i*h/n, w, h/n); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, i*h/n, w, 2); for(let k = 0; k < 40; k++){ g.fillStyle = 'rgba(0,0,0,' + (rnd()*.08) + ')'; g.fillRect(rnd()*w, i*h/n + rnd()*h/n, rnd()*60 + 10, 1); } const cut = rnd()*w; g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(cut, i*h/n, 2, h/n); } }; }
function stones(base){ return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const rows = 8; for(let r = 0; r < rows; r++){ let x = (r % 2)*20 - 20; while(x < w){ const bw = 40 + rnd()*30; const c = new THREE.Color(base).offsetHSL(0, 0, (rnd() - .5)*.12); g.fillStyle = '#' + c.getHexString(); g.fillRect(x + 2, r*h/rows + 2, bw - 4, h/rows - 4); x += bw; } } }; }
function mat(color, o){ return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .85 }, o || {})); }

export function buildInterior(id, opts){
  const I = INTERIORS[id], W = I.w, D = I.d;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0b0806');
  const pm = new THREE.PMREMGenerator(opts.renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .25;
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 500);
  const viewCut={cam:{value:new THREE.Vector3()},hero:{value:new THREE.Vector3()},active:{value:1}};
  const pickables = [], anim = [], npcs = [], oreNodes=[], kingdomLinks=[];
  const hemi = new THREE.HemisphereLight('#ffe8c8', '#3a2a1a', .55); scene.add(hemi);
  const add = (m, x, y, z) => { m.position.set(x, y, z); scene.add(m); return m; };
  const box = (w, h, d, m, x, y, z, ry) => { const b = add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z); if(ry) b.rotation.y = ry; b.castShadow = true; b.receiveShadow = true; return b; };
  const cyl = (r1, r2, h, m, x, y, z, seg) => { const c = add(new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg || 14), m), x, y, z); c.castShadow = true; return c; };
  let disposed=false;const decorStatus=[],encounters=[],treasures=[];let loadingEnemy=false;
  const solids = []; // axis-aligned blockers [x0,z0,x1,z1]
  const solid = (x, z, w, d) => solids.push([x - w/2, z - d/2, x + w/2, z + d/2]);
  function fire(x, y, z, s, color){
    const L = new THREE.PointLight(color || '#ffa04a', 12*s, 9*s, 2); L.position.set(x, y + .6, z); scene.add(L);
    const parts = []; for(let i = 0; i < 6; i++){ const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: i < 2 ? '#fff0c0' : (color || '#ff8a2a'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(sp); parts.push({ sp, t: Math.random() }); }
    anim.push(dt => { const t = performance.now()/1000; L.intensity = 12*s*(.85 + Math.sin(t*13)*.08 + Math.sin(t*7.3)*.07); parts.forEach((p, i) => { p.t += dt*(1.4 + i*.2); const k = p.t % 1; const sc = s*(1 - k)*.7 + .1; p.sp.position.set(x + Math.sin(t*6 + i)*.05*s, y + k*s*.9, z); p.sp.scale.set(sc, sc*1.4, 1); p.sp.material.opacity = 1 - k; }); });
  }
  function candle(x, y, z){ cyl(.03, .03, .14, mat('#efe6cf'), x, y + .07, z, 8); const sp = add(new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: '#ffcf7a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })), x, y + .2, z); sp.scale.set(.25, .35, 1); anim.push(() => { sp.material.opacity = .8 + Math.sin(performance.now()*.02 + x)*.15; }); }
  function npc(spec, x, z, face, info){
    const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = face || 0; scene.add(o); solid(x, z, .7, .7);
    const rec = Object.assign({ x, z, inst: null }, info);
    opts.F.make(spec).then(inst => { if(disposed)return;o.add(inst.obj); rec.inst = inst; if(id==='dwarfkingdom'||id==='dwarfmines')inst.obj.userData.sharedAsset=true; inst.play(info.idle || 'Idle');if(info.reviewRecord){inst.obj.name='interior:medusa-gorgon';inst.obj.userData.sharedAsset=true;let meshes=0;inst.obj.traverse(q=>{if(q.isMesh)meshes++;});Object.assign(info.reviewRecord,{status:'ready',body:inst.body,meshes});} }).catch(e => {if(info.reviewRecord){info.reviewRecord.status='error';info.reviewRecord.error=String(e.message||e);}});
    const px = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 2, 8), new THREE.MeshBasicMaterial({ visible: false })); px.position.y = 1; o.add(px);
    const dx = Math.sin(face || 0)*1.3, dz = Math.cos(face || 0)*1.3; px.userData = { npc: rec, x: x + dx, z: z + dz }; pickables.push(px); npcs.push(rec);
    // name tag
    const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'); g.font = '600 30px Georgia'; g.textAlign = 'center'; g.fillStyle = 'rgba(15,10,6,.7)'; const tw = g.measureText(info.name).width + 30; g.fillRect(256 - tw/2, 10, tw, 44); g.fillStyle = '#ffe9b8'; g.fillText(info.name, 256, 42);
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false })); tag.scale.set(2.6, .33, 1); tag.position.y = (spec.height || 1.8) + .45; o.add(tag);
    return rec;
  }
  function door(x, z, face){
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = face || 0; scene.add(g);
    const wood = mat('#5a3a20'); const d1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.6, .12), wood); d1.position.y = 1.3; g.add(d1);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.08, .015, 6, 12), mat('#c8a050', { metalness: .9, roughness: .3 })); ring.position.set(.5, 1.2, .08); g.add(ring);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSprite(), color: '#ffd27a', transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(2.6, 3, 1); glow.position.set(0, 1.3, .2); g.add(glow);
    const px = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.8, .6), new THREE.MeshBasicMaterial({ visible: false })); px.position.y = 1.3; g.add(px);
    px.userData = { exit: true, x: x + Math.sin(face || 0)*1.2, z: z + Math.cos(face || 0)*1.2 }; pickables.push(px);
    anim.push(() => { glow.material.opacity = .25 + Math.sin(performance.now()*.003)*.12; });
  }
  function kingdomLift(link,label){
    const {x,z}=link,g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const frame=mat('#554f4b'),metal=mat('#a0834d',{metalness:.7,roughness:.45});
    for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.55,4,.7),frame);p.position.set(s*1.65,2,0);g.add(p);}const lintel=new THREE.Mesh(new THREE.BoxGeometry(3.9,.55,.9),metal);lintel.position.set(0,4,0);g.add(lintel);const floor=new THREE.Mesh(new THREE.BoxGeometry(3.2,.18,2.6),frame);floor.position.set(0,.09,0);g.add(floor);
    const t=canvasTex(768,120,(c,w,h)=>{c.fillStyle='#211b19';c.fillRect(0,0,w,h);c.strokeStyle='#a0834d';c.lineWidth=5;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#ffe4a6';c.font='bold 42px Georgia';c.textAlign='center';c.fillText(label,w/2,76);});const banner=new THREE.Mesh(new THREE.PlaneGeometry(3.8,.6),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.8}));banner.position.set(0,3.3,.4);g.add(banner);const px=new THREE.Mesh(new THREE.BoxGeometry(3,2.8,1.5),new THREE.MeshBasicMaterial({visible:false}));px.position.y=1.4;px.userData={kingdomLink:link,x,z:z-2};g.add(px);pickables.push(px);kingdomLinks.push({id:link.id,target:link.target,x,z,px});solid(x-1.65,z,.55,.7);solid(x+1.65,z,.55,.7);
  }
  // shell
  function room(floorTex, wallTex, H, ceil){
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .8 })); fl.rotation.x = -Math.PI/2; fl.receiveShadow = true; scene.add(fl);
    const wm = new THREE.MeshStandardMaterial({ map: wallTex, roughness: .95, side: THREE.DoubleSide });
    installTownOcclusion([wm],viewCut);
    [[0, -D/2, W, 0], [-W/2, 0, D, Math.PI/2], [W/2, 0, D, -Math.PI/2]].forEach(([x, z, w, r]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, H), wm); p.position.set(x, H/2, z); p.rotation.y = r; p.receiveShadow = true; if(x > 0){p.scale.y=.12;p.position.y=H*.06;} scene.add(p); });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(W, H*.35), wm); front.scale.y=.3;front.position.set(0,H*.0525,D/2); front.rotation.y = Math.PI; scene.add(front);
    if(ceil){ const c = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mat(ceil)); c.rotation.x = Math.PI/2; c.position.y = H;c.visible=false;scene.add(c); }
  }
  const hero = { x: 0, z: D/2 - 4.2, heading: Math.PI, target: null };
  let music = I.music, camDist = 6.5, maze=null;
  const sasquatch=Object.values(SASQUATCH_INTERIORS).find(s=>s.id===id);
  const publicFixtures=[];

  if(id === 'tavern'||id==='drunk_troll'){
    const troll=id==='drunk_troll';
    room(canvasTex(512, 512, planks('#6a4428'), [4, 3]), canvasTex(512, 512, stones('#8a7a66'), [3, 1]), 4.2, '#2a1c12');
    const beam = mat('#3a2614'); for(let x = -W/2 + 2; x < W/2; x += 3) box(.3, .3, D, beam, x, 4.0, 0);
    // bar
    box(6, 1.1, .9, mat('#5a3a20'), -3, .55, -D/2 + 2.2); box(6.2, .12, 1.1, mat('#7a5230', { roughness: .4 }), -3, 1.14, -D/2 + 2.2); solid(-3, -D/2 + 2.2, 6.2, 1.2);
    box(6, 2.4, .5, mat('#4a2e18'), -3, 1.6, -D/2 + .3); for(let i = 0; i < 12; i++) cyl(.06, .08, .32, mat(['#2a6a3a', '#6a2a1a', '#c8a050'][i % 3], { roughness: .2, metalness: .1, transparent: true, opacity: .85 }), -5.5 + i*.45, 1.95 + (i % 2)*.55, -D/2 + .45, 8);
    [[-6.6, -D/2 + 1.2], [4.8, -D/2 + 1], [6.6, -D/2 + 1]].forEach(([x, z]) => { const b = cyl(.45, .45, 1.1, mat('#6a4428'), x, .55, z); solid(x, z, 1, 1); [.2, .9].forEach(y => cyl(.47, .47, .06, mat('#2a2a2a', { metalness: .7 }), x, y, z)); });
    // fireplace
    box(2.6, 2.6, .9, mat('#5a5048'), W/2 - .6, 1.3, 0, Math.PI/2); box(1.6, 1.1, .5, mat('#0a0806'), W/2 - .95, .55, 0, Math.PI/2); solid(W/2 - .6, 0, 1.2, 2.8); fire(W/2 - 1.05, .15, 0, 1.2);
    // tables
    [[-3, 1], [1.5, -1], [1.5, 2.6], [-3.8, 3.2], [4.5, 3.4]].forEach(([x, z]) => { cyl(.75, .75, .08, mat('#7a5230'), x, .8, z, 18); cyl(.1, .18, .8, mat('#4a2e18'), x, .4, z, 8); solid(x, z, 1.6, 1.6);
      [0, 1.6, 3.2, 4.7].forEach(a => cyl(.22, .22, .45, mat('#5a3a20'), x + Math.cos(a)*1.1, .23, z + Math.sin(a)*1.1, 10)); candle(x, .84, z);
      cyl(.05, .045, .14, mat('#c8a050', { metalness: .8, roughness: .3 }), x + .3, .91, z + .1, 8); });
    const ch = new THREE.PointLight('#ffb070', 6, 12, 2); ch.position.set(-1, 3.4, 1); scene.add(ch);
    npc({ body: 'man', look: { top: '#6a4a2a', bottom: '#2a2018', hat: false, beard: true }, height: 1.78 }, -3, -D/2 + 1.3, 0, { id: 'barkeep', name: troll?'Шинкар Бронн':'Шинкар Гордій', line: troll?'Ласкаво прошу до П’яного троля! Гаряча вечеря й місце біля вогню.':'Медовуха, пиво, гаряча юшка! Сідайте!', ...(troll?{}:{service:'tavern'}) });
    npc({ body: 'man', look: { top: '#5a2a6a', bottom: '#2a2030', hat: '#5a2a6a' }, height: 1.76 }, 3.8, -1.6, -2.2, { id: 'bard', name: troll?'Бард Рунар':'Бард Ярема', line: troll?'Знаю пісні про стародавні руїни.':'Заспівати баладу?', idle: 'Cheer' });
    npc({ body: 'woman', look: { top: '#2a5a4a', bottom: '#3a2a20' }, height: 1.66 }, 1.5, -2.3, .3, { id: 'tav1', name: troll?'Мандрівниця Лея':'Мандрівниця Віра', line: troll?'На східних дорогах вистачає пригод.':'Кажуть, у Покинутих шахтах світиться місячний камінь…' });
    npc({ body: 'soldier', look: { armor: '#a8a098' }, height: 1.86 }, -3.8, 4.4, Math.PI, { id: 'tav2', name: troll?'Найманець Торвен':'Найманець Кирило', line: troll?'Мандрівник має знати, коли битися, а коли відступити.':'Набіги на Вербівку — щокривавого місяця. Ходімо разом, як почуєш ріг.' });
    door(0, D/2 - .1, Math.PI);
  }
  else if(id==='minotaur_labyrinth'){
    room(canvasTex(512,512,stones('#777064'),[50,50]),canvasTex(512,512,stones('#54534e'),[36,1]),3.1,'#171619');
    maze=mazePlan();hero.x=maze.startPoint[0];hero.z=maze.startPoint[1];const stone=mat('#b1a698',{map:canvasTex(512,512,stones('#756b5a'),[2,1]),roughness:.96}),cap=mat('#a18e70',{roughness:.9});hemi.intensity=.85;
    installTownOcclusion([stone,cap],viewCut);
    // Shared geometry and two instanced draw batches instead of 1152 individual meshes.
    const wallGeo=new THREE.BoxGeometry(1,1,1),walls=new THREE.InstancedMesh(wallGeo,stone,maze.walls.length),caps=new THREE.InstancedMesh(wallGeo,cap,maze.walls.length),dummy=new THREE.Object3D();
    maze.walls.forEach(([x,z,w,d],i)=>{dummy.position.set(x,1.025,z);dummy.scale.set(w,2.05,d);dummy.updateMatrix();walls.setMatrixAt(i,dummy.matrix);dummy.position.y=2.08;dummy.scale.set(w+.06,.16,d+.06);dummy.updateMatrix();caps.setMatrixAt(i,dummy.matrix);solid(x,z,w,d);});
    for(const batch of [walls,caps]){batch.instanceMatrix.needsUpdate=true;batch.castShadow=true;batch.receiveShadow=true;batch.computeBoundingSphere();scene.add(batch);}
    const content=mazeContent(maze);
    for(const e of content.enemies){const [x,z]=e.point,def=RPG.MONSTERS[e.type],o=new THREE.Group();o.position.set(x,0,z);o.visible=false;scene.add(o);const hit=new THREE.Mesh(new THREE.CylinderGeometry(def.fig.height*.48,def.fig.height*.48,def.fig.height,8),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=def.fig.height/2;o.add(hit);const m={...e,def,lvl:def.lvl[1],maxHp:def.hp,hp:def.hp,x,z,sx:x,sz:z,obj:o,hit,inst:null,cd:0,dead:false,loading:false};hit.userData={mazeEnemy:m};pickables.push(hit);encounters.push(m);}
    for(const t of content.chests){const [x,z]=t.point,g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const body=new THREE.Mesh(new THREE.BoxGeometry(1.15,.65,.75),mat('#62401e'));body.position.y=.35;g.add(body);const hinge=new THREE.Group();hinge.position.set(0,.675,-.36);g.add(hinge);const lid=new THREE.Mesh(new THREE.BoxGeometry(1.18,.2,.8),mat('#ad8548'));lid.position.set(0,.1,.36);hinge.add(lid);const lock=new THREE.Mesh(new THREE.BoxGeometry(.18,.22,.08),mat('#f0c46d',{metalness:.7}));lock.position.set(0,.59,.41);g.add(lock);for(const xx of [-.45,.45]){const strap=new THREE.Mesh(new THREE.BoxGeometry(.07,.69,.77),mat('#594a35',{metalness:.6}));strap.position.set(xx,.36,0);g.add(strap);}const c={...t,x,z,obj:g,lid:hinge,opened:false};body.userData={mazeChest:c};lid.userData={mazeChest:c};pickables.push(body,lid);treasures.push(c);}
    const [gx,gz]=maze.goalPoint,altar=box(1.35,.16,1.35,mat('#716c60'),gx,.08,gz);altar.name='maze-sanctuary';
    const light=new THREE.PointLight('#9ec4ff',4,8,2);light.position.set(gx,1.4,gz);scene.add(light);
    const glyph=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,8,28),new THREE.MeshBasicMaterial({color:'#9ed9ff'}));glyph.rotation.x=-Math.PI/2;glyph.position.set(gx,.19,gz);scene.add(glyph);anim.push(()=>{glyph.rotation.z=performance.now()*.001;});
    const entrance=new THREE.PointLight('#ffc17a',4,8,2);entrance.position.set(0,2,D/2-2);scene.add(entrance);door(0,D/2-.1,Math.PI);camDist=12;
  }
  else if(id==='medusa_palace'){
    room(canvasTex(512,512,stones('#78796b'),[7,6]),canvasTex(512,512,stones('#494b42'),[5,2]),8,'#262b25');
    const marble=mat('#b1b6a4'),dark=mat('#3b423c'),bronze=mat('#9b8750',{metalness:.65,roughness:.42});
    const runner=new THREE.Mesh(new THREE.PlaneGeometry(4.2,19),mat('#233c34'));runner.rotation.x=-Math.PI/2;runner.position.set(0,.018,1);scene.add(runner);
    for(const x of [-2.2,2.2]){const edge=new THREE.Mesh(new THREE.PlaneGeometry(.1,19),bronze);edge.rotation.x=-Math.PI/2;edge.position.set(x,.022,1);scene.add(edge);}
    for(const x of [-10,10])for(const z of [-8,-3,2,7]){cyl(.5,.65,7.6,marble,x,3.8,z,16);box(1.6,.4,1.6,dark,x,.2,z);box(1.5,.4,1.5,marble,x,7.5,z);solid(x,z,1.65,1.65);}
    // The exact archived minotaur statue occupies a dedicated plinth, outside the main aisle.
    const stand=new THREE.Group();stand.name='medusa-minotaur-plinth';stand.position.set(-6.2,.95,-4.2);scene.add(stand);
    box(4.1,.75,3.7,dark,-6.2,.375,-4.2);box(4.35,.2,3.95,marble,-6.2,.85,-4.2);solid(-6.2,-4.2,4.5,4.1);
    const spec=REVIEW_INTERIOR_DECOR.find(v=>v.id==='nm_review_medusa_minotaur_statue'),record={id:spec.id,status:'loading'};decorStatus.push(record);
    opts.F.make({body:spec.id,height:spec.h}).then(inst=>{if(disposed)return;inst.obj.name='interior:medusa-minotaur-statue';inst.obj.userData.sharedAsset=true;stand.add(inst.obj);inst.obj.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(inst.obj,true),size=bb.getSize(new THREE.Vector3());const factor=Math.min(1,3.8/size.x,3.5/size.z);inst.obj.scale.multiplyScalar(factor);let meshes=0;inst.obj.traverse(o=>{if(o.isMesh)meshes++;});Object.assign(record,{status:'ready',body:inst.body,meshes,onStand:inst.obj.parent===stand,size:[size.x*factor,size.y*factor,size.z*factor]});}).catch(e=>{record.status='error';record.error=String(e.message||e);});
    // Empty second pedestal deliberately leaves room for future approved statues.
    box(3.2,.65,3.2,dark,6.2,.325,-4.2);box(3.4,.15,3.4,marble,6.2,.725,-4.2);solid(6.2,-4.2,3.5,3.5);
    box(6.2,.3,3.6,dark,0,.15,-9);box(2.3,.55,1.7,bronze,0,.575,-10.05);box(2.3,2.8,.28,dark,0,1.7,-10.75);solid(0,-10.35,2.5,1.9);
    for(const x of [-5,5])for(const z of [-8,5]){cyl(.35,.25,1.3,bronze,x,.65,z,12);fire(x,1.3,z,.85,'#9ce2a8');solid(x,z,.9,.9);}
    const lord=REVIEW_INTERIOR_DECOR.find(v=>v.id==='nm_review_medusa_gorgon'),person={id:lord.id,status:'loading'};decorStatus.push(person);
    npc({body:lord.id,height:lord.h},0,-7.25,0,{id:'medusa_gorgon',name:lord.name,line:'Ти зайшов до моєї зали. Не торкайся скам’янілих.',reviewRecord:person});
    const light=new THREE.PointLight('#b1d7b1',14,30,2);light.position.set(0,6,-3);scene.add(light);
    door(0,D/2-.1,Math.PI);camDist=9.5;
  }
  else if(sasquatch){
    room(canvasTex(512,512,planks('#654b35'),[3,3]),canvasTex(512,512,stones('#766b5b'),[3,2]),I.h,'#251d16');
    const wood=mat('#543b26'),lightWood=mat('#8b6844'),stone=mat('#514b43'),metal=mat('#44464a',{metalness:.7,roughness:.45}),cloth=mat('#596b58');
    const fixture=(name,x,z,w,d,make)=>{make();solid(x,z,w,d);publicFixtures.push({name,x,z,w,d});};
    const table=(x,z,w,d,h)=>{box(w,.18,d,lightWood,x,h,z);for(const s of [-1,1])box(.23,h,.23,wood,x+s*(w/2-.22),h/2,z);};
    const crate=(x,z,w,h,d)=>{box(w,h,d,wood,x,h/2,z);for(const s of [-1,1])box(w+.04,.12,d+.04,lightWood,x,h/2+s*(h/2-.09),z);};
    if(id==='sasquatch_hall'){
      fixture('council-table',0,-2.25,4.2,1.5,()=>{table(0,-2.25,4.2,1.5,1.2);for(const x of [-1.4,0,1.4])candle(x,1.3,-2.25);});
      fixture('hearth',-4.25,-.5,1.5,2.0,()=>{box(1.3,.4,1.8,stone,-4.25,.2,-.5);box(.45,2.8,1.8,stone,-4.8,1.4,-.5);fire(-4.15,.35,-.5,1.1);});
      fixture('benches',3.9,-.5,1.1,3.1,()=>{box(.85,.2,3,lightWood,3.9,.78,-.5);box(.7,.75,.3,wood,3.9,.375,-1.7);box(.7,.75,.3,wood,3.9,.375,.7);});
    }else if(id==='sasquatch_workshop'){
      fixture('workbench',-2.8,-1.7,2.1,1.3,()=>{table(-2.8,-1.7,2.1,1.3,1.2);box(.45,.25,.3,metal,-2.8,1.42,-1.7);box(.14,.12,.85,wood,-3.35,1.37,-1.7);});
      fixture('tool-rack',2.8,-2,2.0,.7,()=>{box(2,.2,.6,wood,2.8,1.4,-2);for(const x of [2.15,2.8,3.45]){box(.12,1.1,.12,wood,x,2,-2);box(.42,.18,.18,metal,x,2.45,-2);}});
      fixture('timber',3.1,.45,1.6,2.2,()=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++){const log=cyl(.19,.23,2.1,wood,2.65+i*.4,.24+j*.4,.45,10);log.rotation.x=Math.PI/2;}});
    }else{
      fixture('crates',-2.05,-1.7,1.8,1.65,()=>{crate(-2.45,-1.7,.8,1,.95);crate(-1.65,-1.7,.75,.8,.95);});
      fixture('shelves',2.05,-1.7,1.55,1.5,()=>{for(const y of [.3,1.2,2.1])box(1.4,.16,1.3,lightWood,2.05,y,-1.7);for(const x of [1.4,2.7])box(.12,2.5,1.3,wood,x,1.25,-1.7);for(const y of [.65,1.55])box(.65,.6,.65,cloth,2.05,y,-1.7);});
      fixture('barrels',-2.1,.55,1.8,1.3,()=>{for(const x of [-2.55,-1.65]){cyl(.38,.42,1.15,wood,x,.575,.55,14);for(const y of [.2,.92])cyl(.43,.43,.09,metal,x,y,.55,14);}});
    }
    for(const x of [-W/2+.65,W/2-.65]){const L=new THREE.PointLight('#ffd1a0',6,10,2);L.position.set(x,3.0,0);scene.add(L);}
    hero.x=0;hero.z=D/2-1.6;door(0,D/2-.1,Math.PI);camDist=7;
  }
  else if(id==='dreyar_home'){
    room(canvasTex(512,512,planks('#62452c'),[3,3]),canvasTex(512,512,stones('#8a8071'),[3,1]),4.6,'#2a1c12');
    const wood=mat('#4d3320'),stone=mat('#514b43'),brass=mat('#b38b48',{metalness:.65,roughness:.4});
    const displayZ=-D/2+1.25;
    box(3.15,.18,1.8,brass,0,.83,displayZ);box(2.9,.74,1.55,wood,0,.37,displayZ);box(3.15,.12,1.8,wood,0,.06,displayZ);solid(0,displayZ,3.35,2.0);
    const stand=new THREE.Group();stand.name='dreyar-trophy-stand';stand.position.set(0,.94,displayZ);scene.add(stand);
    const record={id:REVIEW_INTERIOR_DECOR[0].id,status:'loading'};decorStatus.push(record);
    opts.F.make({body:record.id,height:REVIEW_INTERIOR_DECOR[0].h}).then(inst=>{if(disposed)return;inst.obj.name='interior:dragon-trophy';inst.obj.userData.sharedAsset=true;stand.add(inst.obj);stand.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(inst.obj,true),size=bb.getSize(new THREE.Vector3());let meshes=0;inst.obj.traverse(o=>{if(o.isMesh)meshes++;});Object.assign(record,{status:'ready',body:inst.body,meshes,size:[size.x,size.y,size.z],onStand:inst.obj.parent===stand});}).catch(e=>{record.status='error';record.error=String(e.message||e);});
    const label=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#392719';g.fillRect(0,0,w,h);g.strokeStyle='#c6a66a';g.lineWidth=4;g.strokeRect(5,5,w-10,h-10);g.font='bold 34px Georgia';g.textAlign='center';g.fillStyle='#ffe4aa';g.fillText('ТРОФЕЙ ДРАКОНОБОРЦЯ',w/2,78);});const plaque=new THREE.Mesh(new THREE.PlaneGeometry(2.5,.5),new THREE.MeshStandardMaterial({map:label,roughness:.8}));plaque.position.set(0,.52,displayZ+.79);scene.add(plaque);
    box(2.3,.75,1.2,wood,-3.65,0.375,-1.3);box(2.35,.13,1.25,wood,-3.65,.8,-1.3);solid(-3.65,-1.3,2.45,1.35);candle(-4.25,.9,-1.3);box(1.2,.65,2.4,wood,4.25,.325,1.7);box(1.15,.2,2.3,mat('#ab9b7d'),4.25,.75,1.7);box(1.1,.13,1.5,mat('#713c33'),4.25,.92,2);solid(4.25,1.7,1.3,2.5);
    box(1.5,2.2,.7,stone,4.9,1.1,-2.7,Math.PI/2);fire(4.45,.25,-2.7,.9);solid(4.9,-2.7,.9,1.6);
    const light=new THREE.PointLight('#ffe1a6',10,12,2);light.position.set(0,3.2,-1.5);scene.add(light);
    door(0,D/2-.1,Math.PI);camDist=6.5;
  }
  else if(id === 'throne'){
    room(canvasTex(512, 512, stones('#b8ad9a'), [4, 6]), canvasTex(512, 512, stones('#9a8e7c'), [3, 1.5]), 8, '#3a3026');
    const carpet = new THREE.Mesh(new THREE.PlaneGeometry(3, D - 3), mat('#7a1a14')); carpet.rotation.x = -Math.PI/2; carpet.position.set(0, .01, 1); scene.add(carpet);
    const trim = mat('#d4a83a', { metalness: .9, roughness: .3 });
    [-1.55, 1.55].forEach(x => { const t = new THREE.Mesh(new THREE.PlaneGeometry(.12, D - 3), trim); t.rotation.x = -Math.PI/2; t.position.set(x, .012, 1); scene.add(t); });
    for(let z = -D/2 + 4; z < D/2 - 2; z += 4.5) [-5.5, 5.5].forEach(x => { cyl(.55, .65, 8, mat('#d8d0c0'), x, 4, z, 20); cyl(.8, .8, .4, mat('#c8c0b0'), x, .2, z, 20); solid(x, z, 1.4, 1.4);
      const bn = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 3.2), new THREE.MeshStandardMaterial({ color: '#1e2a6a', side: THREE.DoubleSide, roughness: .9 })); bn.position.set(x + (x > 0 ? -.75 : .75), 5, z); bn.rotation.y = Math.PI/2; scene.add(bn);
      const sun = new THREE.Mesh(new THREE.CircleGeometry(.35, 16), trim); sun.position.set(x + (x > 0 ? -.76 : .76), 5.3, z); sun.rotation.y = x > 0 ? -Math.PI/2 : Math.PI/2; scene.add(sun); });
    // dais & throne
    box(8, .5, 4, mat('#c8c0b0'), 0, .25, -D/2 + 2.2); box(6, .5, 3, mat('#d8d0c0'), 0, .75, -D/2 + 2); solid(0, -D/2 + 2.2, 8, 4.2);
    box(1.6, .6, 1.2, trim, 0, 1.3, -D/2 + 1.6); box(1.6, 2.6, .25, trim, 0, 2.3, -D/2 + 1.05); box(1.3, 2.2, .1, mat('#7a1a14'), 0, 2.2, -D/2 + 1.2);
    [[-3.2, -D/2 + 3.8], [3.2, -D/2 + 3.8], [-3.2, D/2 - 4], [3.2, D/2 - 4]].forEach(([x, z]) => { cyl(.3, .2, 1.2, mat('#3a3026', { metalness: .6 }), x, .6, z, 10); fire(x, 1.25, z, .9, '#ffb04a'); solid(x, z, .7, .7); });
    const L1 = new THREE.PointLight('#fff0d0', 10, 28, 2); L1.position.set(0, 7, -2); scene.add(L1);
    npc({ body: 'soldier', look: { armor: '#e0c870' }, gear: { right: { type: 'scepter', gold: true }, crown: '#e2b552', cape: '#1e2a6a' }, height: 1.95 }, 0, -D/2 + 1.9, 0, { id: 'king', name: 'Король Ярополк', line: 'Прийшлий! Чув про тебе. Королівство потребує героїв — Три Катастрофи не сплять.' });
    npc({ body: 'soldier', look: { armor: '#d8d0c0' }, gear: { right: { type: 'greatsword', gold: true }, cape: '#1e2a6a' }, height: 1.9 }, -2.6, -D/2 + 4.6, 0, { id: 'kg1', name: 'Лицар Варти', line: 'Тримайтеся подалі від трону.' });
    npc({ body: 'soldier', look: { armor: '#d8d0c0' }, gear: { right: { type: 'greatsword', gold: true }, cape: '#1e2a6a' }, height: 1.9 }, 2.6, -D/2 + 4.6, 0, { id: 'kg2', name: 'Лицар Варти', line: 'Слава Сонцю!' });
    npc({ body: 'man', look: { top: '#1e2a6a', bottom: '#e8e0cc', hat: '#1e2a6a' }, gear: { right: { type: 'scepter' } }, height: 1.8 }, -2.2, 0, .6, { id: 'herald', name: 'Герольд Остромир', line: 'Його Величність приймає авантюристів рангу C і вище.' });
    door(0, D/2 - .1, Math.PI); camDist = 10;
  }
  else if(id==='dwarfkingdom'){
    room(canvasTex(512,512,stones('#655c50'),[20,18]),canvasTex(512,512,stones('#413b37'),[20,3]),12,'#181412');
    scene.background=new THREE.Color('#110f13');hemi.intensity=.9;camDist=12;
    const stone=mat('#625e59'),dark=mat('#38363a'),bronze=mat('#b58c45',{metalness:.65,roughness:.4}),wood=mat('#60432f'),iron=mat('#383a43',{metalness:.65}),ore=mat('#6993b1',{emissive:'#426b8a',emissiveIntensity:.25});
    const sign=(text,x,z)=>{const t=canvasTex(768,96,(g,w,h)=>{g.fillStyle='#26201d';g.fillRect(0,0,w,h);g.strokeStyle='#ad915b';g.lineWidth=5;g.strokeRect(6,6,w-12,h-12);g.fillStyle='#ffe2a4';g.font='bold 40px Georgia';g.textAlign='center';g.fillText(text,w/2,62);});const p=add(new THREE.Mesh(new THREE.PlaneGeometry(5.4,.68),new THREE.MeshStandardMaterial({map:t,roughness:.8,side:THREE.DoubleSide})),x,2.6,z);p.rotation.y=Math.PI/4;};
    const pillar=(x,z)=>{box(2.8,.5,2.8,dark,x,.25,z);box(1.8,7,1.8,stone,x,3.75,z);box(2.2,.4,2.2,bronze,x,6.8,z);box(2.8,.7,2.8,dark,x,7.6,z);solid(x,z,2.8,2.8);};
    for(const z of [-27,-12,5,22,35])for(const x of [-8,8])pillar(x,z);
    const avenue=mat('#938a77');box(8,.045,82,avenue,0,.025,0);box(82,.045,7,avenue,0,.026,0);
    const light=(x,z,color='#ffe1b0')=>{const L=new THREE.PointLight(color,20,30,2);L.position.set(x,5,z);scene.add(L);};
    for(const d of KINGDOM_DISTRICTS){sign(d.n,d.x,d.z+6);light(d.x,d.z,d.id==='mines'?'#8dcaff':'#ffe1b0');}
    for(let i=0;i<6;i++){const x=-35+(i%3)*7,z=13+Math.floor(i/3)*10;box(3.6,.9,2.2,wood,x,.45,z);box(3.9,.16,2.5,bronze,x,.98,z);solid(x,z,4,2.5);for(let j=0;j<3;j++)box(.5,.55,.5,wood,x-1+j,.35,z-2);solid(x,z-2,3,.65);}
    for(let i=0;i<6;i++){const x=23+(i%3)*8,z=12+Math.floor(i/3)*13;box(5,3.5,5,stone,x,1.75,z);box(5.5,.4,5.5,dark,x,3.6,z);box(1.2,2.1,.1,wood,x,1.05,z+2.56);box(.8,.8,.1,bronze,x-1.55,1.8,z+2.56);solid(x,z,5.3,5.3);}
    for(let i=0;i<4;i++){const x=-36+(i%2)*12,z=-25+Math.floor(i/2)*10;box(3.2,1.4,2.6,dark,x,.7,z);box(2.3,.3,1.8,iron,x,1.5,z);solid(x,z,3.4,2.8);fire(x,1.6,z,.9);box(1.3,.65,.7,iron,x+3,.7,z+1);solid(x+3,z+1,1.5,1);}
    for(let i=0;i<4;i++){const x=20+i*6,z=-26;box(3.8,4,1.3,dark,x,2,z);solid(x,z,4,1.5);for(let j=0;j<5;j++){const q=add(new THREE.Mesh(new THREE.OctahedronGeometry(.45+(j%2)*.25),ore),x-1.5+j*.7,.6+(j%3)*.65,z+1);q.rotation.z=j*.55;}}
    for(const x of [25,26])box(.12,.07,24,iron,x,.045,-14);for(let z=-25;z<=-4;z+=2)box(2,.08,.25,wood,25.5,.05,z);
    box(1.5,.8,2,iron,25.5,.45,-13);solid(25.5,-13,1.8,2.3);
    box(11,.5,5,dark,0,.25,-39);solid(0,-39,11,5);box(2.2,3.4,.5,bronze,0,2.2,-40);box(2.1,.8,1.6,bronze,0,.9,-39.1);
    const people=[['kingdom_gate','Вартовий Кард',3,35,'Вітаю у підгірному царстві. Центральна дорога веде до Ради.'],['kingdom_merchant','Торговець Гран',-26,25,'Тут збираються каравани з усіх гірських поселень.'],['kingdom_resident','Мешканець Дорн',18,19,'Наші родини живуть у цьому кварталі.'],['kingdom_smith','Коваль Торг',-18,-16,'У кузнях гартують сталь Залізного Кряжу.'],['kingdom_miner','Шахтар Брек',18,-12,'Руда надходить із глибоких шахт.'],['kingdom_council','Радник Орн',3,-33,'Рада охороняє традиції та незалежність царства.']];
    for(const [nid,name,x,z,line] of people)npc({body:'nm_dwarf',height:1.38},x,z,0,{id:nid,name,line,...(nid==='kingdom_merchant'?{service:'kingdom-shop'}:nid==='kingdom_smith'?{service:'kingdom-forge'}:{})});
    kingdomLift(KINGDOM_LIFTS.dwarfkingdom,'ПІДЙОМНИК ДО ШАХТ');
    door(0,D/2-.1,Math.PI);
  }
  else if(id==='dwarfmines'){
    room(canvasTex(512,512,stones('#46434a'),[16,14]),canvasTex(512,512,stones('#302c34'),[16,3]),10,'#110f16');scene.background=new THREE.Color('#090910');hemi.intensity=.83;camDist=11;
    const rock=mat('#514c55'),timber=mat('#533f2e'),rail=mat('#4c515b',{metalness:.7}),crystal=mat('#79b9e0',{emissive:'#37678f',emissiveIntensity:.55,roughness:.3});
    // Wide main galleries with side mining bays; all geometry is original.
    for(const x of [-13,13])for(const z of [-22,-5,12]){box(2.8,6.2,2.8,rock,x,3.1,z);box(3.8,.5,3.8,timber,x,6.3,z);solid(x,z,3,3);}
    for(const x of [-33,33])for(const z of [-24,-8,9,24]){box(4,4,6,rock,x,2,z);solid(x,z,4.2,6.2);}
    for(const x of [-.65,.65])box(.09,.08,56,rail,x,.045,-1);
    for(let z=-28;z<=27;z+=2)box(2.2,.07,.26,timber,0,.04,z);
    for(const [x,z] of [[-7,14],[8,-6],[-7,-22]]){box(1.65,.9,2.2,timber,x,.48,z);box(1.75,.13,2.3,rail,x,.98,z);solid(x,z,1.8,2.4);}
    for(const [x,z] of [[0,24],[-24,18],[24,18],[0,0],[-24,-16],[24,-16],[0,-26]]){const l=new THREE.PointLight('#a0bbde',18,26,2);l.position.set(x,4,z);scene.add(l);cyl(.12,.16,1.4,timber,x+2,.7,z,8);const lamp=add(new THREE.Mesh(new THREE.SphereGeometry(.24,8,6),mat('#edbc73',{emissive:'#ffd391',emissiveIntensity:.9})),x+2,1.6,z);}
    for(const n of MINE_NODES){const g=new THREE.Group();g.position.set(n.x,0,n.z);scene.add(g);const base=new THREE.Mesh(new THREE.DodecahedronGeometry(.85,0),rock);base.position.y=.5;base.scale.set(1.4,.65,1);g.add(base);const cluster=new THREE.Group();for(let j=0;j<5;j++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.4+.09*(j%3)),crystal);m.position.set((j-2)*.28,.65+.15*(j%3),.2*Math.sin(j));m.scale.set(.8,1.6,.8);m.rotation.z=(j-2)*.18;cluster.add(m);}g.add(cluster);const px=new THREE.Mesh(new THREE.BoxGeometry(2.5,2,2.5),new THREE.MeshBasicMaterial({visible:false}));px.position.y=1;px.userData={oreNode:n.id,x:n.x,z:n.z+1.8};g.add(px);pickables.push(px);oreNodes.push({...n,cluster,px});solid(n.x,n.z,1.9,1.4);}
    npc({body:'nm_dwarf',height:1.38},-5,27,0,{id:'mine_overseer',name:'Наглядач Фарн',line:'Зоряна руда відновлюється через десять хвилин. Натисни на кристалічне родовище, щоб видобути руду.'});
    npc({body:'nm_dwarf',height:1.34},-18,-14,0,{id:'mine_worker',name:'Шахтар Грим',line:'Родовища розташовані в бічних галереях. Підйомник біля входу повертає до міста.'});
    kingdomLift(KINGDOM_LIFTS.dwarfmines,'ПІДЙОМ ДО МІСТА');hero.x=0;hero.z=29.6;
  }
  else if(id === 'dwarfhall'){
    room(canvasTex(512, 512, stones('#5a524a'), [5, 5]), canvasTex(512, 512, stones('#4a423a'), [4, 1.6]), 7, '#1a1612');
    // lava channel
    const lavaM = new THREE.MeshStandardMaterial({ color: '#ff5a1a', emissive: '#ff3a0a', emissiveIntensity: 2.2, roughness: .4 });
    const lava = new THREE.Mesh(new THREE.PlaneGeometry(1.4, D - 2), lavaM); lava.rotation.x = -Math.PI/2; lava.position.set(-W/2 + 3, .02, 0); scene.add(lava); solid(-W/2 + 3, 0, 1.8, D - 2);
    anim.push(() => { lavaM.emissiveIntensity = 2 + Math.sin(performance.now()*.002)*.4; });
    for(let z = -D/2 + 3; z < D/2 - 2; z += 4){ const L = new THREE.PointLight('#ff6a2a', 5, 9, 2); L.position.set(-W/2 + 3, 1, z); scene.add(L); }
    // pillars carved
    [[-4, -5], [4, -5], [-4, 3], [4, 3]].forEach(([x, z]) => { cyl(.9, 1.1, 7, mat('#6a6058'), x, 3.5, z, 8); for(let y = 1; y < 7; y += 2) cyl(1.15, 1.15, .25, mat('#c8a050', { metalness: .8, roughness: .35 }), x, y, z, 8); solid(x, z, 2.2, 2.2); });
    // forge + anvils
    box(2.6, 1.6, 2, mat('#3a3430'), W/2 - 2, .8, -D/2 + 2.5); fire(W/2 - 2, 1.6, -D/2 + 2.5, 1.1, '#ff7a2a'); solid(W/2 - 2, -D/2 + 2.5, 2.8, 2.2);
    [[W/2 - 4.5, -D/2 + 4], [W/2 - 3, -D/2 + 5.6]].forEach(([x, z]) => { box(.8, .5, .45, mat('#2a2a2e', { metalness: .9, roughness: .4 }), x, .75, z); box(.45, .5, .35, mat('#2a2a2e', { metalness: .9 }), x, .25, z); solid(x, z, .9, .6); });
    // mine cart & rails
    const rail = mat('#4a4a50', { metalness: .9, roughness: .4 }); [-.45, .45].forEach(o => box(.08, .06, D - 4, rail, W/2 - 1.6 + o, .03, 2));
    box(1.2, .8, 1.6, mat('#5a4030'), W/2 - 1.6, .6, 4.5); for(let i = 0; i < 5; i++){ const s = new THREE.Mesh(new THREE.OctahedronGeometry(.18, 0), mat('#d8e0f0', { metalness: .6, emissive: '#6a7aff', emissiveIntensity: .3 })); s.position.set(W/2 - 1.6 + (i - 2)*.2, 1.1, 4.5 + (i % 2)*.3); scene.add(s); } solid(W/2 - 1.6, 4.5, 1.4, 1.8);
    // long table with mugs
    box(6, .15, 1.3, mat('#5a3a20'), 1, .85, 6.5); box(5.6, .8, .2, mat('#3a2614'), 1, .4, 6.5); solid(1, 6.5, 6.2, 1.5); for(let i = 0; i < 6; i++) cyl(.08, .07, .18, mat('#8a6a3a'), -1.5 + i, 1.02, 6.5 + (i % 2 ? .3 : -.3), 8);
    // throne of the Thane
    box(3, .4, 2, mat('#6a6058'), 0, .2, -D/2 + 1.6); box(1.4, 2.6, .3, mat('#c8a050', { metalness: .85, roughness: .3 }), 0, 1.7, -D/2 + .9); solid(0, -D/2 + 1.6, 3, 2);
    const dw = (top, hair, beard) => ({ top, bottom: '#3a2a1e', hat: false, beard: beard !== false, hair, shoes: '#1a1410' });
    npc({ body: 'nm_dwarf', height: 1.42, look: dw('#5a3a1a', '#d8d0c0'), gear: { right: { type: 'axe' }, crown: '#e2b552', cape: '#6a1a1a' } }, 0, -D/2 + 2.6, 0, { id: 'dwarfking', name: 'Тан Бруні Залізнобородий', line: 'Ха! Ласкаво просимо до Зали Предків!' });
    npc({ body: 'nm_dwarf', height: 1.34, look: dw('#2a2a2a', '#3a2a1a'), gear: { right: { type: 'mace' } } }, W/2 - 4.5, -D/2 + 5.2, -.6, { id: 'dwarfsmith', name: 'Коваль Двалін', line: 'Гномська заточка — найкраща у світі.', service: 'forge' });
    npc({ body: 'nm_dwarf', height: 1.3, look: dw('#3a3a5a', '#8a8a90') }, 1, 5.2, Math.PI, { id: 'brewer', name: 'Пивовар Борін', line: 'Гномське пиво валить з ніг навіть орків!' });
    door(0, D/2 - .1, Math.PI); camDist = 10; scene.background = new THREE.Color('#060504');
  }
  const heroHolder = new THREE.Group(); scene.add(heroHolder);
  const pad = .5;
  function clamp(x, z){
    x = Math.max(-W/2 + pad, Math.min(W/2 - pad, x)); z = Math.max(-D/2 + pad, Math.min(D/2 - pad, z));
    for(const [x0, z0, x1, z1] of solids){ if(x > x0 - .35 && x < x1 + .35 && z > z0 - .35 && z < z1 + .35){ const dl = x - (x0 - .35), dr = x1 + .35 - x, dt = z - (z0 - .35), db = z1 + .35 - z; const m = Math.min(dl, dr, dt, db); if(m === dl) x = x0 - .35; else if(m === dr) x = x1 + .35; else if(m === dt) z = z0 - .35; else z = z1 + .35; } }
    return [x, z];
  }
  function clearLine(x,z,tx,tz,pad=.12){const dx=tx-x,dz=tz-z;for(const [x0,z0,x1,z1] of solids){let lo=0,hi=1;for(const [p,v,a,b] of [[x,dx,x0-pad,x1+pad],[z,dz,z0-pad,z1+pad]]){if(Math.abs(v)<1e-8){if(p<a||p>b){lo=2;break;}}else{const t0=(a-p)/v,t1=(b-p)/v;lo=Math.max(lo,Math.min(t0,t1));hi=Math.min(hi,Math.max(t0,t1));if(lo>hi)break;}}if(lo<=hi&&hi>.001&&lo<.999)return false;}return true;}
  function routeTo(x,z){return mazeWalkRoute(maze,hero.x,hero.z,x,z);}
  const kingdom=id==='dwarfkingdom'||id==='dwarfmines';
  const kingdomPath=(x,z)=>kingdomRoute([hero.x,hero.z],[x,z],(a,b,c,d)=>clearLine(a,b,c,d,.42),(a,b)=>Math.hypot(...clamp(a,b).map((v,i)=>v-[a,b][i]))<.02,W,D);
  const it = {
    scene, camera, heroHolder, heroState: hero, pickables, clamp, clearLine, encounters,treasures,mazeMap:()=>maze?{walls:maze.walls,start:maze.startPoint,goal:maze.goalPoint,hero:{x:hero.x,z:hero.z,heading:hero.heading},enemies:encounters.filter(m=>!m.dead).map(m=>({x:m.x,z:m.z,boss:!!m.def.boss})),chests:treasures.filter(t=>!t.opened).map(t=>({x:t.x,z:t.z}))}:null, updateCut(){viewCut.cam.value.copy(camera.position);viewCut.hero.value.set(hero.x,.75,hero.z);}, music, id, mazeInfo:()=>maze?{width:W,depth:D,cells:maze.adj.length,walls:maze.walls.length,distance:maze.distance,goal:maze.goalPoint,start:maze.startPoint,route:mazeRoute(maze,...maze.startPoint,...maze.goalPoint),blocked:maze.walls.every(([x,z])=>Math.hypot(...clamp(x,z).map((v,i)=>v-[x,z][i]))>.1)}:null, routeTo:maze?routeTo:(kingdom||sasquatch)?kingdomPath:null,publicRoomInfo:()=>sasquatch?{width:W,depth:D,fixtures:publicFixtures.map(f=>({...f})),entranceClear:Math.hypot(...clamp(0,D/2-1.6).map((v,i)=>v-[0,D/2-1.6][i]))<.02}:null,kingdomLinks,oreNodes,kingdomInfo:()=>kingdom?{width:W,depth:D,level:id==='dwarfmines'?2:1,districts:id==='dwarfkingdom'?KINGDOM_DISTRICTS.map(d=>({...d})):[],residents:npcs.map(n=>({id:n.id,name:n.name,loaded:!!n.inst})),links:kingdomLinks.map(({id,target,x,z})=>({id,target,x,z})),ore:oreNodes.map(({id,x,z,cluster})=>({id,x,z,ready:cluster.visible}))}:null,walkTarget:maze?(x,z)=>mazeWalkTarget(maze,x,z,hero.x,hero.z):clamp,move:maze?(x,z,tx,tz)=>mazeMove(maze,x,z,tx,tz):(x,z,tx,tz)=>clamp(tx,tz), decorStatus:()=>decorStatus.map(r=>({...r})), camDist, camYaw: 0, camYawT: 0, roomW: W, roomD: D, camH: (id === 'tavern'||id==='drunk_troll') ? 3.7 : id === 'throne' ? 6.5 : 5.5,
    update(dt){if(maze){const nearby=encounters.filter(m=>!m.dead&&Math.hypot(m.x-hero.x,m.z-hero.z)<32).sort((a,b)=>Math.hypot(a.x-hero.x,a.z-hero.z)-Math.hypot(b.x-hero.x,b.z-hero.z));const next=nearby.find(m=>!m.inst&&!m.loading&&!m.error);if(next&&!loadingEnemy){loadingEnemy=true;next.loading=true;opts.F.make(next.def.fig).then(inst=>{if(disposed)return;next.inst=inst;inst.obj.userData.sharedAsset=true;next.obj.add(inst.obj);inst.play('Idle');}).catch(e=>{next.error=String(e.message||e);}).finally(()=>{loadingEnemy=false;});}for(const m of encounters){const near=!m.dead&&Math.hypot(m.x-hero.x,m.z-hero.z)<38;m.obj.visible=near&&!!m.inst;if(m.inst&&near){m.inst.update(dt,!!m.moving);m.inst.tick(dt);}}}anim.forEach(f => f(dt)); npcs.forEach(n => { if(n.inst){ n.inst.update(dt, false); n.inst.tick(dt); } }); },
    dispose(){ disposed=true;const shared=[];scene.traverse(o=>{if(o.userData.sharedAsset)shared.push(o);});for(const asset of shared){asset.removeFromParent();asset.traverse(o=>{if(o.isMesh){for(const m of Array.isArray(o.material)?o.material:[o.material])m?.dispose();}});}scene.traverse(o => { if(o.geometry) o.geometry.dispose(); if(o.material && o.material.map && o.material.map.isCanvasTexture) o.material.map.dispose(); });scene.environment?.dispose();pm.dispose(); }
  };
  return it;
}
