// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const VIKING_PREVIEW=Object.freeze({
 body:'nm_review_mint_female_viking_warrior',modelId:'mint-creatures:female-viking-warrior:model',
 sourceAsset:'review_ffc0fcefcf21274e757d.glb',asset:'viking-rig-preview.glb',sourceBlob:'29e3c867014ab813c8d7b1acd77ad01c46f2cac0',
 vertices:16605,joints:22,clips:Object.freeze(["VikingIdle","VikingWalk","VikingRun","VikingStrike","VikingGuard","VikingSpin","VikingHit","PilotDeath"])
});
// Private outdoor warrior pilot. Not selectable or persistable.
export const VIKING_ENGINE_BODY='nm_review_mint_female_viking_warrior_engine_pilot';
export const VIKING_ENGINE_CLIPS=Object.freeze({Idle:'VikingIdle',CombatIdle:'VikingIdle',Walk:'VikingWalk',Run:'VikingRun',Attack1H:'VikingStrike',Slash:'VikingStrike',SlashH:'VikingStrike',Attack2H:'VikingStrike',Block:'VikingGuard',Blocking:'VikingGuard',Cheer:'VikingGuard',Spin:'VikingSpin',Hit:'VikingHit',HitB:'VikingHit',Death:'PilotDeath',DeathB:'PilotDeath'});
// Impact matches the authored strike key, not the legacy retargeted clip fraction.
export const VIKING_IMPACT=Object.freeze({Attack1H:.53,Slash:.53,SlashH:.53,Attack2H:.53,Cheer:.46,Spin:.52});
export const vikingEngineSupports=action=>Object.hasOwn(VIKING_ENGINE_CLIPS,action);
export function vikingPreviewModel(m){
 return {...m,body:VIKING_PREVIEW.body,name:'Вікінгка',category:'Герої',aliases:[...new Set([...(m.aliases||[]),VIKING_PREVIEW.modelId])],kind:'archive',url:'./models/'+VIKING_PREVIEW.asset,vikingRig:true,skins:1,static:false,animations:VIKING_PREVIEW.clips,worldLocation:'Створення персонажа · 8 анімацій · візуальна перевірка · не доступна для гри'};
}
export function vikingPreviewQualified(r){
 if(!r?.qualified||r.source!==VIKING_PREVIEW.sourceBlob||r.vertices!==VIKING_PREVIEW.vertices||Object.keys(r.joints||{}).length!==VIKING_PREVIEW.joints||r.animations?.length!==VIKING_PREVIEW.clips.length||VIKING_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 if(r.capeCorrection?.regionSizes?.join(',')!=='970'||r.capeCorrection.keys!==61||r.capeCorrection.walkAmplitude!==.65||r.capeCorrection.runAmplitude!==.85)return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.strikeMotion||[],g=r.guardMotion||[],l=r.gaitMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==1082||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==VIKING_PREVIEW.clips.length||VIKING_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 return w.length===2&&['VikingStrike','VikingSpin'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=(n==='VikingSpin'?.25:.05)))&&g.length===1&&g[0].name==='VikingGuard'&&Number.isFinite(g[0].ratio)&&g[0].ratio>=.05&&l.length===2&&['VikingWalk','VikingRun'].every(n=>l.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=(n==='VikingRun'?.16:.12)));
}

