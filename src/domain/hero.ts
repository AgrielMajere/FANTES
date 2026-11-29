import {isHeroClassId, type HeroClassId} from '../content/classes.ts';

export const HERO_SCHEMA_VERSION = 1;
export const FIRST_SETTLEMENT = {regionId: 'starting-settlement', spawnId: 'arrival'} as const;

export interface Appearance {
  preset: string;
  palette: string;
}

export interface Checkpoint {
  regionId: string;
  spawnId: string;
  position: {x: number; y: number; z: number} | null;
}

export interface Hero {
  schemaVersion: 1;
  id: string;
  revision: number;
  name: string;
  classId: HeroClassId;
  createdAt: string;
  updatedAt: string;
  appearance: Appearance;
  progression: {level: number; experience: number};
  gold: number;
  inventory: Array<{instanceId: string; definitionId: string; quantity: number}>;
  quests: Record<string, {stepId: string; completed: boolean}>;
  checkpoint: Checkpoint;
}

export class InvalidHeroError extends Error {
  constructor(message: string) {super(message); this.name = 'InvalidHeroError';}
}

const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const nonEmpty = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const nonnegativeInt = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export function normalizeHeroName(input: string): string {
  const result = input.normalize('NFC').trim().replace(/\s+/gu, ' ');
  if (!result || Array.from(result).length > 24 || /[\p{Cc}\p{Cf}]/u.test(result)) {
    throw new InvalidHeroError('Ім’я має містити від 1 до 24 символів без прихованих керівних знаків.');
  }
  return result;
}

export function validateCheckpoint(value: unknown): asserts value is Checkpoint {
  if (!record(value) || !nonEmpty(value.regionId) || !nonEmpty(value.spawnId)) {
    throw new InvalidHeroError('Некоректне місце збереження героя.');
  }
  const position = value.position;
  if (position !== null && (!record(position) ||
    !['x','y','z'].every(axis => typeof position[axis] === 'number' && Number.isFinite(position[axis])))) {
    throw new InvalidHeroError('Некоректні координати героя.');
  }
}

export function validateHero(value: unknown): asserts value is Hero {
  if (!record(value) || value.schemaVersion !== HERO_SCHEMA_VERSION || !nonEmpty(value.id) ||
    !isHeroClassId(value.classId) || !nonnegativeInt(value.revision) ||
    typeof value.name !== 'string' || normalizeHeroName(value.name) !== value.name ||
    !nonEmpty(value.createdAt) || !Number.isFinite(Date.parse(value.createdAt)) ||
    !nonEmpty(value.updatedAt) || !Number.isFinite(Date.parse(value.updatedAt)) ||
    !record(value.appearance) || !nonEmpty(value.appearance.preset) || !nonEmpty(value.appearance.palette) ||
    !record(value.progression) || !nonnegativeInt(value.progression.level) || value.progression.level < 1 ||
    !nonnegativeInt(value.progression.experience) || !nonnegativeInt(value.gold) ||
    !Array.isArray(value.inventory) || !record(value.quests)) {
    throw new InvalidHeroError('Збереження героя має невідомий формат або некоректні дані.');
  }
  const itemIds = new Set<string>();
  for (const item of value.inventory) {
    if (!record(item) || !nonEmpty(item.instanceId) || !nonEmpty(item.definitionId) ||
      !nonnegativeInt(item.quantity) || item.quantity < 1 || itemIds.has(item.instanceId)) {
      throw new InvalidHeroError('Некоректний предмет в інвентарі героя.');
    }
    itemIds.add(item.instanceId);
  }
  for (const quest of Object.values(value.quests)) {
    if (!record(quest) || !nonEmpty(quest.stepId) || typeof quest.completed !== 'boolean') {
      throw new InvalidHeroError('Некоректний стан завдання героя.');
    }
  }
  validateCheckpoint(value.checkpoint);
}

export function createHero(input: {name: string; classId: HeroClassId}, options: {id?: string; now?: string} = {}): Hero {
  if (!isHeroClassId(input.classId)) throw new InvalidHeroError('Невідомий клас героя.');
  const now = options.now ?? new Date().toISOString();
  const hero: Hero = {
    schemaVersion: HERO_SCHEMA_VERSION,
    id: options.id ?? crypto.randomUUID(), revision: 0,
    name: normalizeHeroName(input.name), classId: input.classId,
    createdAt: now, updatedAt: now,
    appearance: {preset: input.classId, palette: 'original'},
    progression: {level: 1, experience: 0}, gold: 0, inventory: [], quests: {},
    checkpoint: {...FIRST_SETTLEMENT, position: null},
  };
  validateHero(hero);
  return hero;
}
