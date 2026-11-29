import {HERO_CLASSES} from '../../src/content/classes.ts';
import {HeroRepository} from '../../src/persistence/hero-repository.ts';
import {OpeningFlow} from '../../src/app/opening-flow.ts';

const assert = (condition: unknown, message: string) => {if (!condition) throw new Error(message);};
const output = document.querySelector<HTMLPreElement>('#result')!;
const repository = new HeroRepository();
const flow = new OpeningFlow(repository);
const phase = new URLSearchParams(location.search).get('phase');
try {
  if (phase === 'create') {
    assert((await repository.list()).length === 0, 'Test profile must start empty');
    for (const heroClass of HERO_CLASSES) {
      await flow.createAndChooseHero({name:heroClass.name,classId:heroClass.id});
    }
    const hero = (await repository.list()).find(h=>h.classId==='strongman')!;
    const progressed = await repository.updateJourney(hero.id,0,{
      progression:{level:3,experience:127},gold:45,
      inventory:[{instanceId:'native-item-1',definitionId:'test-shield',quantity:1}],
      quests:{'integration-quest':{stepId:'talked',completed:false}},
      checkpoint:{regionId:'starting-settlement',spawnId:'arrival',position:{x:3,y:0,z:2}},
    });
    await repository.updateAppearance(hero.id,progressed.revision,{preset:'strongman',palette:'bronze'});
    await flow.chooseSavedHero(hero.id);
  } else if (phase !== 'resume') {
    throw new Error('Unknown test phase');
  }
  const heroes = await repository.list();
  const entry = await flow.prepareWorldEntry();
  assert(heroes.length === 4, 'Four characters must survive');
  assert(entry.hero.classId === 'strongman', 'Selected hero must survive');
  assert(entry.hero.progression.level === 3 && entry.hero.gold === 45, 'Progress must survive');
  assert(entry.hero.inventory[0]?.instanceId === 'native-item-1', 'Inventory must survive');
  assert(entry.hero.quests['integration-quest']?.stepId === 'talked', 'Quest must survive');
  assert(entry.hero.appearance.palette === 'bronze', 'Appearance must survive');
  assert(entry.checkpoint.position?.x === 3, 'Location must survive');
  assert(heroes.filter(h=>h.classId!=='strongman').every(h=>h.progression.level===1 && h.gold===0 && h.inventory.length===0), 'Other heroes must remain independent');
  output.textContent = JSON.stringify({pass:true,phase,nativeIndexedDB:true,classes:heroes.map(h=>h.classId),selectedHero:entry.hero},null,2);
  output.dataset.state = 'pass';
} catch (error) {
  output.textContent = JSON.stringify({pass:false,phase,error:String(error instanceof Error ? error.stack : error)});
  output.dataset.state = 'fail';
} finally {
  await repository.close();
}
