// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const APPRENTICE_PREVIEW=Object.freeze({
 body:'nm_review_mint_wizard_apprentice_character',modelId:'mint-creatures:wizard-apprentice-character:model',
 sourceAsset:'review_2e558ff127f95259967e.glb',asset:'apprentice-rig-preview.glb',sourceBlob:'486648524c3487cb37f1dc96173216e0e692d0ce',
 vertices:13746,joints:22,clips:Object.freeze(["ApprenticeIdle","ApprenticeWalk","ApprenticeRun","ApprenticeCast","ApprenticeCastLong","ApprenticeHit","PilotDeath"])
});
// Public hero uses the same qualified native controller; the alternate
// audit identity remains restricted to test builds.
export const APPRENTICE_ENGINE_BODY='nm_review_mint_wizard_apprentice_engine_pilot';
export const APPRENTICE_PLAYABLE=Object.freeze({id:APPRENTICE_PREVIEW.body,name:'Учень чарівника',group:'Герої',classId:'thinker',engineClass:'mage'});
export const apprenticeClassCompatible=(body,cls)=>body!==APPRENTICE_PLAYABLE.id||cls==='thinker';
export const apprenticeEngineClassCompatible=(body,cls)=>![APPRENTICE_PLAYABLE.id,APPRENTICE_ENGINE_BODY].includes(body)||cls==='mage';
export const APPRENTICE_STAFF_SOCKET='FANTES_ApprenticeStaffEmission';
export const APPRENTICE_ENGINE_CLIPS=Object.freeze({Idle:'ApprenticeIdle',Walk:'ApprenticeWalk',Run:'ApprenticeRun',Cast:'ApprenticeCast',CastLong:'ApprenticeCastLong',Raise:'ApprenticeCastLong',Hit:'ApprenticeHit',HitB:'ApprenticeHit',Death:'PilotDeath',DeathB:'PilotDeath',Interact:'ApprenticeCast',Cheer:'ApprenticeIdle'});
export const APPRENTICE_IMPACT=Object.freeze({Cast:.56,CastLong:.65,Raise:.65});
// 113 vertices comprise the actual rigid cap, above the original grip.
export function apprenticeStaffQualified(s){
 return s?.count===113&&Array.isArray(s.point)&&s.point.length===3&&s.point.every(Number.isFinite)&&Array.isArray(s.offset)&&s.offset.length===3&&s.offset.every(Number.isFinite)&&Math.abs(s.point[0]+.40950888)<.003&&Math.abs(s.point[1]-.7592566)<.003&&Math.abs(s.point[2]-.29391825)<.003&&Math.abs(s.offset[0]+.05550888)<.003&&Math.abs(s.offset[1]-.6142566)<.003&&Math.abs(s.offset[2]-.04191825)<.003;
}
export function apprenticePreviewModel(m){
 return {...m,body:APPRENTICE_PREVIEW.body,name:'Учень чарівника',category:'Герої',aliases:[...new Set([...(m.aliases||[]),APPRENTICE_PREVIEW.modelId])],kind:'archive',url:'./models/'+APPRENTICE_PREVIEW.asset,apprenticeRig:true,skins:1,static:false,animations:APPRENTICE_PREVIEW.clips,worldLocation:'Створення персонажа · Мислитель · оригінальний посох',integrated:true};
}
export function apprenticePreviewQualified(r){
 if(!r?.qualified||!apprenticeStaffQualified(r.staffEmission)||r.source!==APPRENTICE_PREVIEW.sourceBlob||r.vertices!==APPRENTICE_PREVIEW.vertices||Object.keys(r.joints||{}).length!==APPRENTICE_PREVIEW.joints||r.animations?.length!==7||APPRENTICE_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.castMotion||[],l=r.gaitMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==1500||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==7||APPRENTICE_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 return w.length===2&&['ApprenticeCast','ApprenticeCastLong'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=.05))&&l.length===2&&['ApprenticeWalk','ApprenticeRun'].every(n=>l.some(x=>x.name===n&&Number.isFinite(x.ratio)&&Number.isFinite(x.rightRatio)&&x.ratio>=(n==='ApprenticeWalk'?.085:.10)&&x.rightRatio>=(n==='ApprenticeWalk'?.07:.085)));
}


