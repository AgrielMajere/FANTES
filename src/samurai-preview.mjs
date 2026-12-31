// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const SAMURAI_PREVIEW=Object.freeze({
 body:'nm_review_mint_female_samurai_warrior',modelId:'mint-creatures:female-samurai-warrior:model',
 sourceAsset:'review_e655f08895ed25791c2e.glb',asset:'samurai-rig-preview.glb',sourceBlob:'8d7d1841dffa00473a89ed31c7e808addb3f80e9',
 vertices:19207,joints:22,clips:Object.freeze(["SamuraiIdle","SamuraiWalk","SamuraiRun","SamuraiSlash","SamuraiHeavy","SamuraiHit","SamuraiCry","SamuraiSpin","PilotDeath"])
});
// Test-only native melee identity. Keep the fused original equipment and do
// not expose a hero until all required class actions and visual checks pass.
export const SAMURAI_ENGINE_BODY='nm_review_mint_female_samurai_warrior_engine_pilot';
export const SAMURAI_ENGINE_CLIPS=Object.freeze({Idle:'SamuraiIdle',CombatIdle:'SamuraiIdle',Walk:'SamuraiWalk',Run:'SamuraiRun',Attack1H:'SamuraiSlash',Slash:'SamuraiSlash',SlashH:'SamuraiSlash',Attack2H:'SamuraiHeavy',Cheer:'SamuraiCry',Spin:'SamuraiSpin',Hit:'SamuraiHit',HitB:'SamuraiHit',Death:'PilotDeath',DeathB:'PilotDeath'});
// Authored impact/activation keys: Slash .53, Heavy .62, Cry .48, Spin .52.
export const SAMURAI_IMPACT=Object.freeze({Attack1H:.53,Slash:.53,SlashH:.53,Attack2H:.62,Cheer:.48,Spin:.52});
export const samuraiEngineSupports=action=>Object.hasOwn(SAMURAI_ENGINE_CLIPS,action);
export function samuraiPreviewModel(m){
 return {...m,body:SAMURAI_PREVIEW.body,name:'Самурайка',category:'Герої',aliases:[...new Set([...(m.aliases||[]),SAMURAI_PREVIEW.modelId])],kind:'archive',url:'./models/'+SAMURAI_PREVIEW.asset,samuraiRig:true,skins:1,static:false,animations:SAMURAI_PREVIEW.clips,worldLocation:'Створення персонажа · 9 анімацій · візуальна перевірка · не доступна для гри'};
}
export function samuraiGaitQualified(gait){
 return Array.isArray(gait)&&gait.length===2&&[['SamuraiWalk',.105],['SamuraiRun',.16]].every(([name,minimum])=>gait.some(c=>c.name===name&&[c.leftRatio,c.rightRatio].every(v=>Number.isFinite(v)&&v>=minimum)));
}
export function samuraiPreviewQualified(r){
 if(!r?.qualified||r.source!==SAMURAI_PREVIEW.sourceBlob||r.vertices!==SAMURAI_PREVIEW.vertices||Object.keys(r.joints||{}).length!==SAMURAI_PREVIEW.joints||r.animations?.length!==SAMURAI_PREVIEW.clips.length||SAMURAI_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.weaponMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==1560||d.some(x=>!(x.skirtCorrected>100)||!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==SAMURAI_PREVIEW.clips.length||SAMURAI_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 return samuraiGaitQualified(r.gaitMotion)&&w.length===3&&['SamuraiSlash','SamuraiHeavy','SamuraiSpin'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=(n==='SamuraiSpin'?.25:.10)));
}
