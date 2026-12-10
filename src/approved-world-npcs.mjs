// Explicitly approved existing NPCs must survive low-quality density filtering.
export const APPROVED_WORLD_NPCS = [
  {
    "body": "nm_mx_arissa",
    "id": "r_arissa",
    "name": "Найманка Арісса",
    "location": "Місто Шляху"
  },
  {
    "body": "nm_mx_brute",
    "id": "r_brute",
    "name": "Здоровань Бойко",
    "location": "Місто Шляху"
  },
  {
    "body": "nm_mx_eve",
    "id": "r_eve",
    "name": "Мандрівниця Єва",
    "location": "Сонцеград"
  },
  {
    "body": "nm_mx_heraklios",
    "id": "r_heraklios",
    "name": "Мандрівний лікар Гераклій",
    "location": "Місто Шляху"
  },
  {
    "body": "nm_mx_kachujin",
    "id": "r_kachujin",
    "name": "Мечниця Качуджин",
    "location": "Сонцеград"
  },
  {
    "body": "nm_mx_maria",
    "id": "r_maria",
    "name": "Воїтелька Марія",
    "location": "Сонцеград"
  },
  {
    "body": "nm_mx_medea",
    "id": "r_medea",
    "name": "Відьма Медея",
    "location": "Місто Шляху"
  },
  {
    "body": "nm_mx_paladin",
    "id": "r_paladin",
    "name": "Паладин Остромир",
    "location": "Сонцеград"
  },
  {
    "body": "nm_chiya",
    "id": "r_chiya",
    "name": "Чія з Пагорбів",
    "location": "Пухнасті Пагорби"
  },
  {
    "body": "nm_oldwizard",
    "id": "r_oldwizard",
    "name": "Старий чарівник",
    "location": "Місто Шляху"
  }
];
export const APPROVED_NPC_IDS = new Set(APPROVED_WORLD_NPCS.map(n=>n.id));

// Explicitly requested settlement roles are not optional decorative population.
export const APPROVED_SETTLEMENT_NPCS = [
  {
    "id": "beastchief",
    "body": "nm_rabbitman",
    "name": "Старійшина Тупотун",
    "zone": "beasts",
    "location": "Пухнасті Пагорби"
  },
  {
    "id": "beastshop",
    "body": "nm_foxgirl",
    "name": "Лисиця-міняйло Фіра",
    "zone": "beasts",
    "location": "Пухнасті Пагорби"
  },
  {
    "id": "beast1",
    "body": "nm_bunnygirl",
    "name": "Зайчиха Пушинка",
    "zone": "beasts",
    "location": "Пухнасті Пагорби"
  },
  {
    "id": "beast3",
    "body": "nm_wolfgirl",
    "name": "Генерал Ірта",
    "zone": "beasts",
    "location": "Пухнасті Пагорби"
  },
  {
    "id": "dwarfking",
    "body": "nm_dwarf",
    "name": "Тан Бруні Залізнобородий",
    "zone": "dwarves",
    "location": "Залізний Кряж гномів"
  },
  {
    "id": "dwarfsmith",
    "body": "nm_dwarf",
    "name": "Коваль Двалін",
    "zone": "dwarves",
    "location": "Залізний Кряж гномів"
  },
  {
    "id": "dwarf1",
    "body": "nm_dwarf",
    "name": "Шахтар Гімлі",
    "zone": "dwarves",
    "location": "Залізний Кряж гномів"
  },
  {
    "id": "dwarf2",
    "body": "nm_dwarf",
    "name": "Пивовар Борін",
    "zone": "dwarves",
    "location": "Залізний Кряж гномів"
  }
];
export const APPROVED_SETTLEMENT_IDS = new Set(APPROVED_SETTLEMENT_NPCS.map(n=>n.id));

// Existing base human models remain in non-playable service roles.
export const APPROVED_HUMAN_NPCS = [
  {
    "id": "merchant",
    "body": "man",
    "name": "Торговець Орест",
    "location": "Місто Шляху"
  },
  {
    "id": "receptionist",
    "body": "woman",
    "name": "Реєстраторка Леся",
    "location": "Місто Шляху"
  }
];
export const APPROVED_HUMAN_IDS = new Set(APPROVED_HUMAN_NPCS.map(n=>n.id));
