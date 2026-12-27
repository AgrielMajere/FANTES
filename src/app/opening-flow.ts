import {sorceressClassCompatible} from '../sorceress-preview.mjs';
import {apprenticeClassCompatible} from '../apprentice-preview.mjs';
import {elfMageClassCompatible} from '../elf-mage-preview.mjs';
import {createHero, type Hero} from '../domain/hero.ts';
import type {HeroClassId} from '../content/classes.ts';
import {HeroRepository} from '../persistence/hero-repository.ts';

/** Screen-independent application commands. Rendering and story content are separate. */
export class OpeningFlow {
  private repository: HeroRepository;
  constructor(repository: HeroRepository) {this.repository = repository;}

  async chooseSavedHero(id: string): Promise<Hero> {
    await this.repository.select(id);
    return this.repository.get(id);
  }

  async createAndChooseHero(input: {name: string; classId: HeroClassId; model?:string}): Promise<Hero> {
    if(!elfMageClassCompatible(input.model,input.classId))throw new Error('Ельф-маг доступний лише для класу Мислитель.');
    if(!sorceressClassCompatible(input.model,input.classId)||!apprenticeClassCompatible(input.model,input.classId))throw new Error('Цей маг доступний лише для класу Мислитель.');
    const hero = createHero(input);
    if(input.model) hero.appearance={preset:input.model,palette:'original'};
    await this.repository.add(hero);
    return hero;
  }

  async prepareWorldEntry(): Promise<{hero: Hero; checkpoint: Hero['checkpoint']}> {
    const hero = await this.repository.selected();
    if (!hero) throw new Error('Спочатку вибери збереженого героя або створи нового.');
    return {hero, checkpoint: structuredClone(hero.checkpoint)};
  }
}
