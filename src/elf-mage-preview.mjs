// Isolated, audited mage preview. Not yet selectable in character creation.
export const ELF_MAGE_PREVIEW=Object.freeze({
 body:'nm_review_mint_elf_mage_character',modelId:'mint-creatures:elf-mage-character:model',
 sourceAsset:'review_a0415b210f948e23783d.glb',asset:'elf-mage-rig-preview-v2.glb',
 joints:22,activeJoints:18,clips:Object.freeze(['MageIdle','MageWalk','MageRun','MageCast','MageCastLong','MageHit','PilotDeath'])
});

export const ELF_MAGE_ENGINE_BODY='nm_review_mint_elf_mage_engine_pilot';
export const ELF_MAGE_ENGINE_CLIPS=Object.freeze({Idle:'MageIdle',Walk:'MageWalk',Run:'MageRun',Cast:'MageCast',CastLong:'MageCastLong',Raise:'MageCastLong',Hit:'MageHit',HitB:'MageHit',Death:'PilotDeath',DeathB:'PilotDeath',Interact:'MageCast',Cheer:'MageIdle'});
export const ELF_MAGE_ENGINE_ACTIONS=Object.freeze(['Idle','Walk','Run','Cast','CastLong','Hit','Death']);
export function elfMagePreviewModel(){return {body:ELF_MAGE_PREVIEW.body,name:'Ельф-маг',kind:'archive',url:'./models/'+ELF_MAGE_PREVIEW.asset,elfMageRig:true};}

// Effects must correspond to the authored peak of the native spell motion.
export const ELF_MAGE_IMPACT=Object.freeze({Cast:.55,CastLong:.65,Raise:.65});
