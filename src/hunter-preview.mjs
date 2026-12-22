// Single qualified geometry preview; visual and native gameplay acceptance remain separate.
export const HUNTER_PREVIEW=Object.freeze({
 body:'nm_review_mint_vampire_hunter',modelId:'mint-creatures:vampire-hunter:model',
 sourceAsset:'review_a749bd9a811c52807036.glb',asset:'hunter-rig-preview.glb',sourceBlob:'d20611811f07e4a4013153bb1124517ab10de70b',
 vertices:16057,joints:22,clips:Object.freeze(["HunterIdle","HunterWalk","HunterRun","HunterAim","HunterShot","HunterHit","PilotDeath"])
});
// Test-only native controller. The original candidate cannot be selected or persisted.
export const HUNTER_ENGINE_BODY='nm_review_mint_vampire_hunter_engine_pilot';
export const HUNTER_BOLT_SOCKET='FANTES_HunterBoltEmission';
export const HUNTER_ENGINE_CLIPS=Object.freeze({Idle:'HunterIdle',Walk:'HunterWalk',Run:'HunterRun',Bow:'HunterShot',Aim:'HunterAim',Cheer:'HunterAim',Interact:'HunterAim',Hit:'HunterHit',HitB:'HunterHit',Death:'PilotDeath',DeathB:'PilotDeath'});
export const HUNTER_IMPACT=Object.freeze({Bow:.39,Cheer:.60});
export function hunterBoltQualified(s){
 const expected=[-.36165184,-.20943898,.36529216],offset=[-.11765184,-.22943898,.48029216];
 return s?.count===39&&Array.isArray(s.point)&&s.point.length===3&&s.point.every((v,i)=>Number.isFinite(v)&&Math.abs(v-expected[i])<.0005)&&Array.isArray(s.offset)&&s.offset.length===3&&s.offset.every((v,i)=>Number.isFinite(v)&&Math.abs(v-offset[i])<.0005);
}
export function hunterPreviewModel(m){
 return {...m,body:HUNTER_PREVIEW.body,name:'Мисливець на вампірів',category:'Герої',aliases:[...new Set([...(m.aliases||[]),HUNTER_PREVIEW.modelId])],kind:'archive',url:'./models/'+HUNTER_PREVIEW.asset,hunterRig:true,skins:1,static:false,animations:HUNTER_PREVIEW.clips,worldLocation:'Створення персонажа · 7 анімацій · візуальна перевірка · не доступна для гри'};
}
export function hunterPreviewQualified(r){
 if(!r?.qualified||!hunterBoltQualified(r.boltEmission)||r.source!==HUNTER_PREVIEW.sourceBlob||r.vertices!==HUNTER_PREVIEW.vertices||Object.keys(r.joints||{}).length!==HUNTER_PREVIEW.joints||r.animations?.length!==7||HUNTER_PREVIEW.clips.some(n=>!r.animations.includes(n)))return false;
 const d=r.diffusion||[],c=r.deformation?.clips||[],w=r.weaponMotion||[],l=r.gaitMotion||[];
 if(!d.length||d.reduce((s,x)=>s+x.rigidCount,0)!==2426||d.some(x=>!Number.isFinite(x.rigidError)||x.rigidError>1e-6||!Number.isFinite(x.finalWeightError)||x.finalWeightError>1e-5||!Number.isFinite(x.maxWeightError)||x.maxWeightError>1e-5))return false;
 if(c.length!==7||HUNTER_PREVIEW.clips.some(n=>!c.some(x=>x.name===n))||!Number.isFinite(r.deformation.restMaxDrift)||r.deformation.restMaxDrift>1e-5||c.some(x=>x.samples!==121||x.maxOverDouble!==0||x.maxUnderHalf!==0||!Number.isFinite(x.maxStretch)||x.maxStretch>2||!Number.isFinite(x.minRatio)||x.minRatio<.5||(x.name!=='PilotDeath'&&(!Number.isFinite(x.minFloorError)||!Number.isFinite(x.maxFloorError)||Math.abs(x.minFloorError)>=.002||Math.abs(x.maxFloorError)>=.002))))return false;
 return w.length===2&&['HunterAim','HunterShot'].every(n=>w.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=.08))&&l.length===2&&['HunterWalk','HunterRun'].every(n=>l.some(x=>x.name===n&&Number.isFinite(x.ratio)&&x.ratio>=.02));
}

