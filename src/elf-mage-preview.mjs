// Audited mage asset; fixed outfit and staff for the magic-class appearance.
export const ELF_MAGE_PREVIEW=Object.freeze({
 body:'nm_review_mint_elf_mage_character',modelId:'mint-creatures:elf-mage-character:model',
 sourceAsset:'review_a0415b210f948e23783d.glb',asset:'elf-mage-rig-preview-v3.glb',
 joints:22,activeJoints:18,clips:Object.freeze(['MageIdle','MageWalk','MageRun','MageCast','MageCastLong','MageHit','PilotDeath'])
});

export const ELF_MAGE_ENGINE_BODY='nm_review_mint_elf_mage_engine_pilot';
export const ELF_MAGE_ENGINE_CLIPS=Object.freeze({Idle:'MageIdle',Walk:'MageWalk',Run:'MageRun',Cast:'MageCast',CastLong:'MageCastLong',Raise:'MageCastLong',Hit:'MageHit',HitB:'MageHit',Death:'PilotDeath',DeathB:'PilotDeath',Interact:'MageCast',Cheer:'MageIdle'});
export const ELF_MAGE_ENGINE_ACTIONS=Object.freeze(['Idle','Walk','Run','Cast','CastLong','Hit','Death']);
export function elfMagePreviewModel(){return {body:ELF_MAGE_PREVIEW.body,name:'Ельф-маг',kind:'archive',url:'./models/'+ELF_MAGE_PREVIEW.asset,elfMageRig:true};}

// Effects must correspond to the authored peak of the native spell motion.
export const ELF_MAGE_IMPACT=Object.freeze({Cast:.55,CastLong:.65,Raise:.65});

export const ELF_MAGE_PLAYABLE=Object.freeze({id:ELF_MAGE_PREVIEW.body,name:'Ельф-маг',group:'Герої',classId:'thinker',engineClass:'mage'});
export const elfMageClassCompatible=(body,cls)=>body!==ELF_MAGE_PLAYABLE.id||cls==='thinker';
export const elfMageEngineClassCompatible=(body,cls)=>body!==ELF_MAGE_PLAYABLE.id||cls==='mage';

// Preserve the authored diffuse detail without changing other models or
// increasing the world's overall render resolution. Respect GPU capability.
export function applyElfMageTextureQuality(obj,maxAnisotropy){
 const value=Math.max(1,Math.min(8,Number.isFinite(maxAnisotropy)?maxAnisotropy:1)),seen=new Set();
 obj.traverse(o=>{if(!o.isMesh)return;for(const mat of Array.isArray(o.material)?o.material:[o.material]){
  for(const key of ['map','normalMap','roughnessMap','metalnessMap']){
   const tex=mat?.[key];if(!tex||seen.has(tex))continue;seen.add(tex);
   if(tex.anisotropy!==value){tex.anisotropy=value;tex.needsUpdate=true;}
  }
 }});
 return {textures:seen.size,anisotropy:value};
}
