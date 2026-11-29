import test from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {HERO_CLASSES} from '../src/content/classes.ts';
import {createHero, FIRST_SETTLEMENT, InvalidHeroError} from '../src/domain/hero.ts';
import {HeroRepository, HeroNotFoundError, SaveConflictError} from '../src/persistence/hero-repository.ts';
import {OpeningFlow} from '../src/app/opening-flow.ts';

const setup = () => {
  const factory = new IDBFactory();
  const repository = new HeroRepository({factory});
  return {factory, repository, flow: new OpeningFlow(repository)};
};

test('new player can choose each of the four approved classes and starts at the friendly settlement', async () => {
  const {repository, flow} = setup();
  try {
    assert.deepEqual(HERO_CLASSES.map(c=>c.name), ['Силач','Мислитель','Довгожитель','Аскет']);
    for (const heroClass of HERO_CLASSES) {
      const hero = await flow.createAndChooseHero({name: heroClass.name, classId: heroClass.id});
      const entry = await flow.prepareWorldEntry();
      assert.equal(entry.hero.id, hero.id);
      assert.deepEqual(entry.checkpoint, {...FIRST_SETTLEMENT, position: null});
      assert.deepEqual(hero.progression, {level:1, experience:0});
    }
    const heroes = await repository.list();
    assert.equal(heroes.length, 4);
    assert.equal(new Set(heroes.map(h=>h.id)).size, 4);
  } finally {await repository.close();}
});

test('two heroes, including two of the same class, retain independent journeys when switching and reopening', async () => {
  const {factory, repository, flow} = setup();
  const first = await flow.createAndChooseHero({name:'Остап',classId:'strongman'});
  const second = await flow.createAndChooseHero({name:'Данило',classId:'strongman'});
  await repository.updateJourney(first.id, 0, {
    progression:{level:3,experience:140},gold:81,
    inventory:[{instanceId:'sword-001',definitionId:'iron-sword',quantity:1}],
    quests:{'first-task':{stepId:'returned',completed:true}},
    checkpoint:{regionId:'first-outskirts',spawnId:'west-path',position:{x:4,y:0,z:7}},
  });
  await flow.chooseSavedHero(first.id);
  await repository.close();
  const reopened = new HeroRepository({factory});
  try {
    const resumed = await new OpeningFlow(reopened).prepareWorldEntry();
    assert.equal(resumed.hero.id, first.id);
    assert.equal(resumed.hero.gold, 81);
    assert.deepEqual(resumed.checkpoint.position, {x:4,y:0,z:7});
    const other = await reopened.get(second.id);
    assert.deepEqual(other.progression,{level:1,experience:0});
    assert.deepEqual(other.inventory,[]);
    assert.equal(other.gold,0);
    assert.equal(other.checkpoint.regionId,FIRST_SETTLEMENT.regionId);
  } finally {await reopened.close();}
});

test('appearance changes preserve class, items, quest progress, gold, level and location', async () => {
  const {repository, flow} = setup();
  try {
    const fresh = await flow.createAndChooseHero({name:'Тихон',classId:'ascetic'});
    const saved = await repository.updateJourney(fresh.id,0,{
      progression:{level:4,experience:333},gold:91,
      inventory:[{instanceId:'beads-1',definitionId:'prayer-beads',quantity:1}],
      quests:{'first-task':{stepId:'meet-keeper',completed:false}},
      checkpoint:{...FIRST_SETTLEMENT,position:{x:1,y:0,z:2}},
    });
    const changed = await repository.updateAppearance(saved.id,saved.revision,{preset:'ascetic',palette:'ivory'});
    const {appearance: beforeAppearance, revision: beforeRevision, updatedAt: beforeTime, ...before} = saved;
    const {appearance: afterAppearance, revision: afterRevision, updatedAt: afterTime, ...after} = changed;
    assert.deepEqual(after,before);
    assert.equal(afterAppearance.palette,'ivory');
    assert.equal(afterRevision,beforeRevision+1);
  } finally {await repository.close();}
});

test('stale writes from two tabs cannot silently overwrite one another', async () => {
  const {factory, repository, flow} = setup();
  const secondTab = new HeroRepository({factory});
  try {
    const hero = await flow.createAndChooseHero({name:'Лев',classId:'thinker'});
    const writes = await Promise.allSettled([
      repository.updateAppearance(hero.id,0,{preset:'thinker',palette:'indigo'}),
      secondTab.updateAppearance(hero.id,0,{preset:'thinker',palette:'copper'}),
    ]);
    assert.equal(writes.filter(w=>w.status==='fulfilled').length,1);
    const rejected = writes.find(w=>w.status==='rejected');
    assert.ok(rejected?.status==='rejected' && rejected.reason instanceof SaveConflictError);
    assert.equal((await repository.get(hero.id)).revision,1);
  } finally {await repository.close();await secondTab.close();}
});

test('invalid input is rejected before a save changes', async () => {
  const {repository, flow} = setup();
  try {
    assert.throws(()=>createHero({name:' ',classId:'thinker'}),InvalidHeroError);
    assert.throws(()=>createHero({name:'A'.repeat(25),classId:'thinker'}),InvalidHeroError);
    assert.throws(()=>createHero({name:'А\u202eБ',classId:'thinker'}),InvalidHeroError);
    const hero=await flow.createAndChooseHero({name:'  Марко   Світлий  ',classId:'longlived'});
    assert.equal(hero.name,'Марко Світлий');
    await assert.rejects(repository.updateJourney(hero.id,0,{
      progression:{level:0,experience:0},gold:0,inventory:[],quests:{},checkpoint:hero.checkpoint,
    }),InvalidHeroError);
    assert.equal((await repository.get(hero.id)).revision,0);
  } finally {await repository.close();}
});

test('world entry requires a real selected hero; missing selection cannot replace it', async () => {
  const {repository, flow}=setup();
  try {
    await assert.rejects(flow.prepareWorldEntry(),/Спочатку вибери/);
    const hero=await flow.createAndChooseHero({name:'Борис',classId:'strongman'});
    await assert.rejects(repository.select('missing'),HeroNotFoundError);
    assert.equal((await repository.selected())?.id,hero.id);
  } finally {await repository.close();}
});

test('duplicate ID aborts the transaction without overwriting the original', async () => {
  const {repository}=setup();
  try {
    const first=createHero({name:'Перший',classId:'strongman'},{id:'same-id'});
    await repository.add(first);
    await assert.rejects(repository.add(createHero({name:'Другий',classId:'thinker'},{id:'same-id'})));
    assert.equal((await repository.get(first.id)).name,'Перший');
    assert.equal((await repository.list()).length,1);
  } finally {await repository.close();}
});

test('an invalid saved record is reported and never silently erased', async () => {
  const {factory,repository,flow}=setup();
  const bad=await flow.createAndChooseHero({name:'Один',classId:'thinker'});
  const good=await flow.createAndChooseHero({name:'Два',classId:'ascetic'});
  const db=await new Promise<IDBDatabase>((resolve,reject)=>{
    const r=factory.open('fantes-saves',1);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
  });
  await new Promise<void>((resolve,reject)=>{
    const tx=db.transaction('heroes','readwrite');
    tx.objectStore('heroes').put({...bad,progression:{level:-1,experience:0}});
    tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);
  });
  try {
    await assert.rejects(repository.list(),InvalidHeroError);
    await assert.rejects(repository.get(bad.id),InvalidHeroError);
    assert.equal((await repository.get(good.id)).name,'Два');
    const count=await new Promise<number>((resolve,reject)=>{
      const r=db.transaction('heroes').objectStore('heroes').count();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
    });
    assert.equal(count,2);
  } finally {db.close();await repository.close();}
});
