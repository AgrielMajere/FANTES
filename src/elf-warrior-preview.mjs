// Visual diagnostic only. The separate full motion qualification remains
// mandatory for subsequent native combat integration.
export const ELF_WARRIOR_PREVIEW=Object.freeze({
 body:'nm_review_mint_female_elf_warrior',modelId:'mint-creatures:female-elf-warrior:model',
 sourceAsset:'review_9855dc00886f4193c8e2.glb',asset:'elf-warrior-rig-preview-v5.glb',
 vertices:16357,joints:22,clips:Object.freeze(['ElfWarriorIdle','ElfWarriorWalk','ElfWarriorRun','ElfWarriorSlash','ElfWarriorHeavy','ElfWarriorHit','PilotDeath'])
});
export function elfWarriorPreviewModel(m){
 return {...m,body:ELF_WARRIOR_PREVIEW.body,name:'Ельфійка-воїтелька',category:'Герої',aliases:[...new Set([...(m.aliases||[]),ELF_WARRIOR_PREVIEW.modelId])],kind:'archive',url:'./models/'+ELF_WARRIOR_PREVIEW.asset,elfWarriorRig:true,skins:1,static:false,animations:ELF_WARRIOR_PREVIEW.clips,worldLocation:'Діагностичний перегляд · рух зброї потребує візуальної перевірки · не доступна для гри'};
}
export function elfWarriorDiagnosticQualified(r){
 if(r?.vertices!==ELF_WARRIOR_PREVIEW.vertices||Object.keys(r.joints||{}).length!==22||r.animations?.length!==7||ELF_WARRIOR_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.weaponMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)<16||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5))return false;
 if(c.length!==7||ELF_WARRIOR_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 return w.length===2&&['ElfWarriorSlash','ElfWarriorHeavy'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>0));
}
