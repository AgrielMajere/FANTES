// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const SORCERESS_PREVIEW=Object.freeze({
 body:'nm_review_mint_female_sorceress',modelId:'mint-creatures:female-sorceress:model',
 sourceAsset:'review_35de869102383ff7fd05.glb',asset:'sorceress-rig-preview.glb',sourceBlob:'2b72a00dea5ad504e6127f74bae4a78250b384f1',
 vertices:15713,joints:22,clips:Object.freeze(["SorceressIdle","SorceressWalk","SorceressRun","SorceressCast","SorceressCastLong","SorceressHit","PilotDeath"])
});
export function sorceressPreviewModel(m){
 return {...m,body:SORCERESS_PREVIEW.body,name:'Чаклунка',category:'Герої',aliases:[...new Set([...(m.aliases||[]),SORCERESS_PREVIEW.modelId])],kind:'archive',url:'./models/'+SORCERESS_PREVIEW.asset,sorceressRig:true,skins:1,static:false,animations:SORCERESS_PREVIEW.clips,worldLocation:'Створення персонажа · 7 анімацій · візуальна перевірка · не доступна для гри'};
}
export function sorceressPreviewQualified(r){
 if(!r?.qualified||r.source!==SORCERESS_PREVIEW.sourceBlob||r.vertices!==SORCERESS_PREVIEW.vertices||Object.keys(r.joints||{}).length!==SORCERESS_PREVIEW.joints||r.animations?.length!==7||SORCERESS_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.castMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==1366||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==7||SORCERESS_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 if(r.staffEmission?.count!==98||!Number.isFinite(r.staffEmission.point?.[1])||r.staffEmission.point[1]<.84)return false;
 return w.length===2&&['SorceressCast','SorceressCastLong'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=.05));
}
