export const HERO_CLASSES = [
  {id: 'strongman', name: 'Силач', role: 'Зброя та щит', reference: '1. Силач.png'},
  {id: 'thinker', name: 'Мислитель', role: 'Магія та контроль', reference: '1. Мислитель.png'},
  {id: 'longlived', name: 'Довгожитель', role: 'Природа, відновлення та витривалість', reference: '1. Довгожитель.png'},
  {id: 'ascetic', name: 'Аскет', role: 'Духовні техніки та ближній бій', reference: '1. Аскет.png'},
] as const;

export type HeroClassId = typeof HERO_CLASSES[number]['id'];

export function isHeroClassId(value: unknown): value is HeroClassId {
  return HERO_CLASSES.some(heroClass => heroClass.id === value);
}
