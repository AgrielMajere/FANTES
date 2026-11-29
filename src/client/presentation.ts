import type {HeroClassId} from '../content/classes.ts';

export const CLASS_PRESENTATION: Record<HeroClassId,{
  title:string; description:string; tags:string[]; attribute:string; color:string; portrait:string; focus:string;
}> = {
  strongman:{title:'Сила, що тримає удар',description:'Зустрічає небезпеку віч-на-віч. Майстер зброї та щита, який покладається на силу, рішучість і надійний захист.',tags:['Зброя та щит','Ближній бій'],attribute:'Сила',color:'#c99a62',portrait:'strongman.webp',focus:'50% 24%'},
  thinker:{title:'Розум змінює правила',description:'Розуміє приховане та обертає знання на силу. Керує магією і перебігом бою, знаходячи перевагу там, де інші бачать перешкоду.',tags:['Магія','Контроль'],attribute:'Інтелект',color:'#9ba9d6',portrait:'thinker.webp',focus:'50% 35%'},
  longlived:{title:'Життя завжди знаходить шлях',description:'Знає мову природи й ціну кожного подиху. Відновлює сили та витримує довгі випробування завдяки досвіду і зв’язку з живим світом.',tags:['Природа','Відновлення','Витривалість'],attribute:'Живучість',color:'#b0bd83',portrait:'longlived.webp',focus:'50% 23%'},
  ascetic:{title:'Сила народжується всередині',description:'Загартовує тіло й дух щоденною практикою. Поєднує духовні техніки з ближнім боєм, зберігаючи зосередженість перед небезпекою.',tags:['Духовні техніки','Ближній бій'],attribute:'Дух',color:'#d4c3a4',portrait:'ascetic.webp',focus:'50% 27%'},
};

export const assetUrl=(path:string)=>`${import.meta.env.BASE_URL}${path}`;
export const portraitUrl=(id:HeroClassId)=>assetUrl(`portraits/${CLASS_PRESENTATION[id].portrait}`);
export const escapeHtml=(value:string)=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!));

export const icons = {
  shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="M12 7v10M8 12h8"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  leaf:'<path d="M20 3C7 2 2 9 5 16s16 3 15-13Z"/><path d="M4 21 16 8M10 14l-1-5M10 14l6 1"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  sound:'<path d="m11 4-5 5H2v6h4l5 5Z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute:'<path d="m11 4-5 5H2v6h4l5 5ZM16 9l6 6m0-6-6 6"/>',
  full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  book:'<path d="M12 5C8 2 4 3 2 4v16c3-2 7-2 10 0 3-2 7-2 10 0V4c-3-1-7-2-10 1Zm0 0v15"/>',
} as const;
export type IconName=keyof typeof icons;
export const icon=(name:IconName)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
export const classIcon=(id:HeroClassId)=>icon(({strongman:'shield',thinker:'spark',longlived:'leaf',ascetic:'sun'} as const)[id]);
