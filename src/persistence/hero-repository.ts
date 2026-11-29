import {validateHero, type Appearance, type Hero} from '../domain/hero.ts';

export class HeroNotFoundError extends Error {
  constructor() {super('Збереженого героя не знайдено.'); this.name = 'HeroNotFoundError';}
}

export class SaveConflictError extends Error {
  constructor() {super('Героя вже змінено в іншій вкладці. Потрібно перечитати збереження.'); this.name = 'SaveConflictError';}
}

type Stores = {heroes: IDBObjectStore; metadata: IDBObjectStore};

export class HeroRepository {
  private factory: IDBFactory;
  private name: string;
  private connection: Promise<IDBDatabase> | null = null;

  constructor(options: {factory?: IDBFactory; name?: string} = {}) {
    this.factory = options.factory ?? globalThis.indexedDB;
    this.name = options.name ?? 'fantes-saves';
    if (!this.factory) throw new Error('Цей браузер не надає IndexedDB для збереження гри.');
  }

  private open(): Promise<IDBDatabase> {
    if (!this.connection) {
      this.connection = new Promise((resolve, reject) => {
        const request = this.factory.open(this.name, 1);
        let blocked = false;
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains('heroes')) db.createObjectStore('heroes', {keyPath: 'id'});
          if (!db.objectStoreNames.contains('metadata')) db.createObjectStore('metadata');
        };
        request.onsuccess = () => {
          const db = request.result;
          if (blocked) {db.close(); return;}
          db.onversionchange = () => {db.close(); this.connection = null;};
          resolve(db);
        };
        request.onerror = () => {this.connection = null; reject(request.error);};
        request.onblocked = () => {
          blocked = true; this.connection = null;
          reject(new Error('Інша вкладка блокує оновлення збережень. Закрий її й повтори дію.'));
        };
      });
    }
    return this.connection;
  }

  private async transaction<T>(mode: IDBTransactionMode, operation: (
    stores: Stores, result: (value: T) => void, fail: (error: unknown) => void,
  ) => void): Promise<T> {
    const db = await this.open();
    return new Promise<T>((resolve, reject) => {
      const tx = db.transaction(['heroes', 'metadata'], mode);
      let result: T;
      let failure: unknown;
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(failure ?? tx.error ?? new Error('Помилка збереження.'));
      tx.onabort = () => reject(failure ?? tx.error ?? new Error('Збереження перервано.'));
      const fail = (error: unknown) => {failure = error; tx.abort();};
      try {
        operation({heroes: tx.objectStore('heroes'), metadata: tx.objectStore('metadata')}, value => {result = value;}, fail);
      } catch (error) {fail(error);}
    });
  }

  async close(): Promise<void> {
    const connection = this.connection;
    this.connection = null;
    if (connection) (await connection).close();
  }

  async list(): Promise<Hero[]> {
    return this.transaction('readonly', ({heroes}, result, fail) => {
      const request = heroes.getAll();
      request.onsuccess = () => {
        try {
          const records: unknown[] = request.result;
          for (const hero of records) validateHero(hero);
          result((records as Hero[]).sort((a,b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id)));
        } catch (error) {fail(error);}
      };
    });
  }

  async get(id: string): Promise<Hero> {
    return this.transaction('readonly', ({heroes}, result, fail) => {
      const request = heroes.get(id);
      request.onsuccess = () => {
        try {
          if (!request.result) throw new HeroNotFoundError();
          validateHero(request.result); result(request.result);
        } catch (error) {fail(error);}
      };
    });
  }

  async add(hero: Hero): Promise<void> {
    validateHero(hero);
    if (hero.revision !== 0) throw new SaveConflictError();
    await this.transaction<void>('readwrite', ({heroes, metadata}, result) => {
      heroes.add(structuredClone(hero));
      metadata.put(hero.id, 'selectedHeroId');
      result(undefined);
    });
  }

  private async mutate(id: string, expectedRevision: number, change: (hero: Hero) => void): Promise<Hero> {
    return this.transaction('readwrite', ({heroes}, result, fail) => {
      const request = heroes.get(id);
      request.onsuccess = () => {
        try {
          const hero: unknown = request.result;
          if (!hero) throw new HeroNotFoundError();
          validateHero(hero);
          if (hero.revision !== expectedRevision) throw new SaveConflictError();
          change(hero);
          hero.revision++;
          hero.updatedAt = new Date().toISOString();
          validateHero(hero);
          heroes.put(hero); result(structuredClone(hero));
        } catch (error) {fail(error);}
      };
    });
  }

  async updateAppearance(id: string, expectedRevision: number, appearance: Appearance): Promise<Hero> {
    const snapshot = structuredClone(appearance);
    return this.mutate(id, expectedRevision, hero => {hero.appearance = snapshot;});
  }

  async updateJourney(id: string, expectedRevision: number,
    journey: Pick<Hero, 'progression' | 'gold' | 'inventory' | 'quests' | 'checkpoint'>): Promise<Hero> {
    const snapshot = structuredClone(journey);
    return this.mutate(id, expectedRevision, hero => {
      hero.progression = snapshot.progression; hero.gold = snapshot.gold;
      hero.inventory = snapshot.inventory; hero.quests = snapshot.quests;
      hero.checkpoint = snapshot.checkpoint;
    });
  }

  async select(id: string): Promise<void> {
    await this.transaction<void>('readwrite', ({heroes, metadata}, result, fail) => {
      const request = heroes.get(id);
      request.onsuccess = () => {
        try {
          if (!request.result) throw new HeroNotFoundError();
          validateHero(request.result);
          metadata.put(id, 'selectedHeroId'); result(undefined);
        } catch (error) {fail(error);}
      };
    });
  }

  async selected(): Promise<Hero | null> {
    return this.transaction('readonly', ({heroes, metadata}, result, fail) => {
      const request = metadata.get('selectedHeroId');
      request.onsuccess = () => {
        if (request.result === undefined) {result(null); return;}
        if (typeof request.result !== 'string') {fail(new Error('Некоректний запис вибраного героя.')); return;}
        const getHero = heroes.get(request.result);
        getHero.onsuccess = () => {
          try {
            if (!getHero.result) throw new HeroNotFoundError();
            validateHero(getHero.result); result(getHero.result);
          } catch (error) {fail(error);}
        };
      };
    });
  }
}
