export const LEGACY_KEY='fantes-world-v1';
export const profileKey=id=>LEGACY_KEY+':hero:'+encodeURIComponent(id);
export const ENGINE_CLASS={strongman:'warrior',thinker:'mage',longlived:'cleric',ascetic:'paladin'};
export const DEFAULT_MODELS={strongman:'soldier',thinker:'nm_mx_ganfaul',longlived:'nm_druid',ascetic:'nm_priest'};
export function readProfile(id,storage=localStorage){try{const raw=storage.getItem(profileKey(id));return raw?JSON.parse(raw):null;}catch{return null;}}
export function profileProgress(id){return readProfile(id)?.rpg||null;}
export async function importLegacy(repo,storage=localStorage){
  const flag='fantes-legacy-import-v1';if(storage.getItem(flag))return;
  const raw=storage.getItem(LEGACY_KEY);if(!raw){storage.setItem(flag,'none');return;}
  let old;try{old=JSON.parse(raw);}catch{return;}
  if(!old||typeof old!=='object'||(!old.rpg&&!old.look3d&&!old.heroName))return;
  const id='legacy-world-v1';const oldClass=old.rpg?.cls;const classId=({mage:'thinker',necro:'thinker',archer:'longlived',cleric:'longlived',paladin:'ascetic'})[oldClass]||'strongman';
  const now=new Date().toISOString(),name=Array.from(String(old.heroName||'Мандрівник').normalize('NFC').replace(/[\p{Cc}\p{Cf}]/gu,'').trim()).slice(0,24).join('')||'Мандрівник';
  const model=old.look3d?.kind||DEFAULT_MODELS[classId];
  let existing=null;try{existing=await repo.get(id);}catch(e){if(e?.name!=='HeroNotFoundError')throw e;}
  if(!storage.getItem(profileKey(id)))storage.setItem(profileKey(id),JSON.stringify(old));
  if(!existing)await repo.add({schemaVersion:1,id,revision:0,name,classId,createdAt:now,updatedAt:now,appearance:{preset:model,palette:'original'},progression:{level:Math.max(1,old.rpg?.lvl||1),experience:Math.max(0,old.rpg?.xp||0)},gold:Math.max(0,old.rpg?.gold||0),inventory:[],quests:{},checkpoint:{regionId:'starting-settlement',spawnId:'arrival',position:null}});
  storage.setItem(flag,id);
}
