// Exact original review identities; preserve existing quest, combat and spawn records.
export const REPLACEMENT_AUDIT=Object.freeze({
  "colossus": "nm_stone_monster",
  "cult_ganfaul": "nm_mx_ganfaul",
  "lich": "nm_review_mint_skeleton_mage_character",
  "drowner": "nm_mx_zombiegirl",
  "fenrir": "nm_alpha_wolf",
  "goblin": "nm_mx_goblin",
  "goblin_chief": "nm_mx_goblin",
  "goblin_sh": "nm_mx_goblin",
  "kobold": "nm_kobold",
  "kobold_chief": "nm_kobold",
  "kobold_sl": "nm_kobold2",
  "lizard": "nm_lizardman",
  "minotaur": "nm_review_mint_minotaur_creature",
  "moon_alpha": "nm_review_werewolf",
  "moonwolf": "nm_review_werewolf",
  "orc": "nm_orc_warrior",
  "orc_brute": "nm_dark_orc",
  "orc_chief": "nm_orc_warrior",
  "stone_giant": "nm_stone_monster",
  "titan": "nm_stone_monster",
  "titan_guard": "nm_review_stone_golem",
  "wolf_alpha": "nm_review_werewolf"
});
export function evaluateReplacement(model,required){
 const available=new Map(model.reviewAnimations().map(c=>[c.id,c]));
 const results=[];
 for(const name of [...new Set(['Idle','Walk','Run',...required,'Hit','Death'])]){
  const action=model.reviewPlay('game:'+name);
  const clip=action?.getClip?.();
  results.push({name,available:!!action,source:available.get('game:'+name)?.source||null,clip:clip?.name||null,tracks:clip?.tracks?.length||0,procedural:!!action?.procedural});
 }
 model.reviewPlay('game:Idle');
 const locomotion=results.filter(x=>['Idle','Walk','Run'].includes(x.name));
 return {results,missing:results.filter(x=>!x.available).map(x=>x.name),sameLocomotion:locomotion.every(x=>x.clip)&&new Set(locomotion.map(x=>x.clip)).size===1,procedural:results.some(x=>x.procedural)};
}
