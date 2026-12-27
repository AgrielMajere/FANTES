// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const SORCERESS_PREVIEW=Object.freeze({
 body:'nm_review_mint_female_sorceress',modelId:'mint-creatures:female-sorceress:model',
 sourceAsset:'review_35de869102383ff7fd05.glb',asset:'sorceress-rig-preview.glb',sourceBlob:'2b72a00dea5ad504e6127f74bae4a78250b384f1',
 vertices:15713,joints:22,clips:Object.freeze(["SorceressIdle","SorceressWalk","SorceressRun","SorceressCast","SorceressCastLong","SorceressHit","PilotDeath"])
});
// Native test body is never exposed to hero creation or persistence.
export const SORCERESS_ENGINE_BODY='nm_review_mint_female_sorceress_engine_pilot';
export const SORCERESS_PLAYABLE=Object.freeze({id:SORCERESS_PREVIEW.body,name:'Чаклунка',group:'Герої',classId:'thinker',engineClass:'mage'});
export const sorceressClassCompatible=(body,cls)=>body!==SORCERESS_ENGINE_BODY&&(body!==SORCERESS_PLAYABLE.id||cls==='thinker');
export const sorceressEngineClassCompatible=(body,cls)=>![SORCERESS_PLAYABLE.id,SORCERESS_ENGINE_BODY].includes(body)||cls==='mage';
export const SORCERESS_STAFF_SOCKET='FANTES_SorceressStaffEmission';
export const SORCERESS_ENGINE_CLIPS=Object.freeze({Idle:'SorceressIdle',Walk:'SorceressWalk',Run:'SorceressRun',Cast:'SorceressCast',CastLong:'SorceressCastLong',Raise:'SorceressCastLong',Hit:'SorceressHit',HitB:'SorceressHit',Death:'PilotDeath',DeathB:'PilotDeath',Interact:'SorceressCast',Cheer:'SorceressIdle'});
export const SORCERESS_IMPACT=Object.freeze({Cast:.56,CastLong:.65,Raise:.65});
export function sorceressStaffQualified(s){
 const point=[-.473894909,.907298148,.346670300],offset=[-.0272185875,.587298148,.0337433756];
 return s?.count===98&&Array.isArray(s.point)&&s.point.length===3&&s.point.every((v,i)=>Number.isFinite(v)&&Math.abs(v-point[i])<.0005)&&Array.isArray(s.offset)&&s.offset.length===3&&s.offset.every((v,i)=>Number.isFinite(v)&&Math.abs(v-offset[i])<.0005);
}
export function sorceressPreviewModel(m){
 return {...m,body:SORCERESS_PREVIEW.body,name:'Чаклунка',category:'Герої',aliases:[...new Set([...(m.aliases||[]),SORCERESS_PREVIEW.modelId])],kind:'archive',url:'./models/'+SORCERESS_PREVIEW.asset,sorceressRig:true,skins:1,static:false,animations:SORCERESS_PREVIEW.clips,worldLocation:'Створення персонажа · Мислитель · оригінальний посох',integrated:true};
}
export function sorceressGaitQualified(gait){
 return Array.isArray(gait)&&gait.length===2&&[['SorceressWalk',.075],['SorceressRun',.10]].every(([name,minimum])=>gait.some(c=>c.name===name&&[c.leftRatio,c.rightRatio].every(v=>Number.isFinite(v)&&v>=minimum)));
}
export function sorceressPreviewQualified(r){
 if(!r?.qualified||r.source!==SORCERESS_PREVIEW.sourceBlob||r.vertices!==SORCERESS_PREVIEW.vertices||Object.keys(r.joints||{}).length!==SORCERESS_PREVIEW.joints||r.animations?.length!==7||SORCERESS_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.castMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==2012||d.reduce((s,x)=>s+x.calibratedRigidCount,0)!==1366||d.some(x=>!(x.locomotionCorrected>1000))||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==7||SORCERESS_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 if(!sorceressStaffQualified(r.staffEmission)||!sorceressGaitQualified(r.gaitMotion))return false;
 return w.length===2&&['SorceressCast','SorceressCastLong'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=.05));
}
