// Canonical characters retain the original unarmed body. Old saved hero IDs remain valid.
export const WEAPON_VARIANTS=Object.freeze({
 nm_mx_maria:{legacy:'nm_mx_maria_w',gear:{right:{type:'sword'}}},
 nm_mx_paladin:{legacy:'nm_mx_paladin_w',gear:{right:{type:'sword'},left:{type:'shield'}}}
});
const legacyToBase=Object.fromEntries(Object.entries(WEAPON_VARIANTS).map(([base,v])=>[v.legacy,base]));
export const baseBody=id=>legacyToBase[id]||id;
import {EXCLUDED_NEW_HERO_BODIES} from './review-decisions.mjs';
import {NON_PLAYER_BODIES} from './review-roster.mjs';
// Retired appearances may survive in a legacy local save or an older peer's packet.
const RETIRED_FALLBACK=Object.freeze({bones:'nm_review_armored_knight',gen_berserker:'nm_review_barbarian',gen_berserker2:'nm_review_viking',nm_anime_girl:'nm_review_woman_base_character',nm_catboy:'nm_review_ninja',nm_catfig:'nm_review_kunoichi',nm_mx_ch09:'nm_review_armored_knight'});
export function activeHeroBody(id){return EXCLUDED_NEW_HERO_BODIES.has(id)?(RETIRED_FALLBACK[id]||'nm_review_armored_knight'):id;}
export function migrateRetiredAppearance(save){const before=save?.look3d?.kind,after=activeHeroBody(before);if(before===after)return false;save.look3d={...save.look3d,kind:after};return true;}
export const baseCatalog=models=>models.filter(m=>baseBody(m.id)===m.id&&!EXCLUDED_NEW_HERO_BODIES.has(m.id)&&!NON_PLAYER_BODIES.has(m.id));
export function groupGameModels(models){
 const bodies=new Set(models.filter(m=>m.body).map(m=>m.body));
 return models.filter(m=>!(m.body&&legacyToBase[m.body]&&bodies.has(baseBody(m.body)))).map(m=>{
  const v=m.body&&WEAPON_VARIANTS[m.body];if(!v)return m;
  return {...m,aliases:[...new Set([...(m.aliases||[]),'game:'+v.legacy])],weaponGear:v.gear};
 });
}
// Same source + same exact asset slug; do not merge unrelated models with similar names.
// Importer already decoded the GLB. Choose a skinned file with named, non-empty
// animation metadata ahead of a skinned static file, then the original.
const score=m=>m.skins>0&&m.animations?.length>0?3:m.skins>0?2:m.variant==='original'?1:0;
export function groupArchiveModels(models){
 const groups=new Map();
 for(const m of models){
  const key=/:(original|rigged)$/.test(m.id)&&m.source==='Grab3D'?m.id.slice(0,m.id.lastIndexOf(':')):m.id;
  const a=groups.get(key)||[];a.push(m);groups.set(key,a);
 }
 return [...groups.values()].map(a=>{
  if(a.length===1)return a[0];
  const ranked=[...a].sort((x,y)=>score(y)-score(x)||Number(y.variant==='original')-Number(x.variant==='original')||x.id.localeCompare(y.id));
  const m=ranked[0];return {...m,aliases:[...new Set(a.filter(v=>v.id!==m.id).flatMap(v=>[v.id,...(v.aliases||[])]))],mergedVariants:a.length,selectionReason:score(m)===3?'Обрано версію зі скелетом та анімаціями':score(m)===2?'Обрано версію зі скелетом':'Обрано оригінальну модель'};
 });
}
export function reviewsForModel(index,model){
 const records=new Map();
 for(const id of [model.id,...(model.aliases||[])])for(const n of index.get(id)||[])records.set(n.number,n);
 return [...records.values()].sort((a,b)=>b.number-a.number);
}
