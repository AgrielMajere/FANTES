// Reviewed summon assets; original geometry retained.
export const REVIEW_SUMMONS = [
  {
    "id": "nm_review_puppet",
    "name": "Бойова маріонетка",
    "h": 1.74,
    "modelId": "grab3d-characters:stylized-mannequin:rigged",
    "asset": "review_c8fb7e86a77e7622fef4.glb",
    "sourcePath": "models/c8fb7e86a77e7622fef4.glb",
    "bytes": 11116976,
    "sha256": "c8fb7e86a77e7622fef4091c6c8532cce90245883b8a887ef22b9133558dc4fe",
    "gitBlobSha": "36e6b8b30780ee7541b3aff476b59e6fe43b6578",
    "sourceCommit": "60027d1a419507751e6f6a976da73c2c288b97b2",
    "license": "CC0-1.0",
    "origin": "https://grab3d.com/models/characters/stylized-mannequin/",
    "draftId": "3a6e4b24-091e-4119-bd63-cbb3bc75318f",
    "place": "Маг · навичка «Призов маріонетки» (4)"
  }
];
export const PUPPET_SKILL=Object.freeze({id:'puppet',n:'Призов маріонетки',i:'🪆',mp:26,cd:40,kind:'summon',dur:25,mult:.55,anim:'CastLong',summon:'puppet'});
export const PUPPET_ATTACK_INTERVAL=1.55;

export const MOON_FORM=Object.freeze({
  "id": "nm_review_moon_werewolf",
  "name": "Вовкулака Повного місяця",
  "h": 2.35,
  "modelId": "mint-creatures:werewolf-creature:model",
  "asset": "review_e49595d8b74672426260.glb",
  "sourcePath": "models/e49595d8b74672426260.glb",
  "bytes": 1618492,
  "sha256": "e49595d8b746724262601c5b69c1cac89ec8303fb84f1a9bbdcb11e5993a6a64",
  "gitBlobSha": "935cc82387b11723b0be7ba0496b4133e68d472d",
  "sourceCommit": "dac4da177af913f416a13122d591fcabdcd12da1",
  "license": "CC0-1.0",
  "origin": "https://mint.gg/free-3d-models/werewolf-creature",
  "draftId": "ea983d1f-3dbe-4873-9ca9-30256c829bb4",
  "place": "Маг · заклинання «Повний місяць» (5)",
  "procedural": "archive_werewolf"
});
export const MOON_SKILL=Object.freeze({id:'full_moon',n:'Повний місяць',i:'🌕',mp:35,cd:180,kind:'transform',dur:120,anim:'CastLong'});
export const MOON_COMBAT=Object.freeze({type:'melee',range:2.4,atk:['Attack1H']});
export function moonRemaining(left,dt,valid=true){return valid?Math.max(0,left-Math.max(0,dt)):0;}
