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
