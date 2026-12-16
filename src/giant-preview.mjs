// Numerically audited library-only preview; never a playable hero registration.
export const GIANT_PREVIEW=Object.freeze({
 body:'nm_review_mint_fantasy_giant_with_club',modelId:'mint-creatures:fantasy-giant-with-club:model',
 sourceAsset:'review_bdb54c1b895058b26fc7.glb',asset:'giant-club-rig-preview-v2.glb',
 joints:22,vertices:17801,rigidVertices:586,
 clips:Object.freeze(['GiantIdle','GiantWalk','GiantRun','GiantSwing','GiantSlam','GiantHit','PilotDeath'])
});
export function giantPreviewModel(model){
 return {...model,body:GIANT_PREVIEW.body,name:'Велетень із палицею',category:'Герої',
 aliases:[...new Set([...(model.aliases||[]),GIANT_PREVIEW.modelId])],
 kind:'archive',url:'./models/'+GIANT_PREVIEW.asset,giantRig:true,skins:1,static:false,animations:GIANT_PREVIEW.clips,worldLocation:'Пробний перегляд · не доступний для гри'};
}
export function giantPreviewQualified(report){
 if(!report?.qualified||report.vertices!==GIANT_PREVIEW.vertices||Object.keys(report.joints||{}).length!==GIANT_PREVIEW.joints||report.animations?.length!==GIANT_PREVIEW.clips.length||GIANT_PREVIEW.clips.some(n=>!report.animations.includes(n)))return false;
 const d=report.diffusion||[],c=report.deformation?.clips||[],s=report.selection||[];
 if(!d.length||d.reduce((sum,x)=>sum+x.rigidCount,0)!==GIANT_PREVIEW.rigidVertices||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==7||GIANT_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(report.deformation?.restMaxDrift)||report.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||!Number.isFinite(x.minRatio)||x.maxStretch>2||x.minRatio<.5))return false;
 if(s.length!==6||GIANT_PREVIEW.clips.slice(0,6).some(n=>!s.some(x=>x.name===n))||s.some(x=>!Array.isArray(x.trackScales)||!x.trackScales.length||!Number.isFinite(x.scale)||x.scale<=0||x.trackScales.some(v=>!Number.isFinite(v)||v<x.scale||v>1)))return false;
 return true;
}
