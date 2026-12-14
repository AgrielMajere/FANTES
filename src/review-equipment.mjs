// Reviewed equipment: exact archived geometry for inventory previews; standard equipment rules.
export const REVIEW_EQUIPMENT = [
  {
    "id": "review_elf_hat",
    "modelId": "mint-creatures:elf-hat:model",
    "n": "Ельфійський капелюх",
    "kind": "helm",
    "i": "🎩",
    "tier": 1,
    "rar": 1,
    "price": 145,
    "asset": "review_ac3764f96f565350c373.glb",
    "sourcePath": "models/ac3764f96f565350c373.glb",
    "bytes": 1480188,
    "sha256": "ac3764f96f565350c373f9972081c31e87aaa35b988e0f92155bf4a4fec563f8",
    "gitBlobSha": "48b8be5afeca58222b4fc4f052ed1483bb05c9f8",
    "sourceCommit": "dac4da177af913f416a13122d591fcabdcd12da1",
    "license": "CC0-1.0",
    "author": "",
    "origin": "https://mint.gg/free-3d-models/elf-hat",
    "draftId": "a1fd1e2f-53d4-4c64-a7d4-bd3ff0201db0"
  },
  {
    "id": "review_iron_sword",
    "modelId": "sketchfab-curated:4c8be666fe584087bfd51b8c63b9487c:model",
    "n": "Залізний меч",
    "kind": "sword",
    "i": "🗡️",
    "tier": 1,
    "rar": 0,
    "price": 120,
    "asset": "review_c1fae0ac3bd61c751b09.glb",
    "sourcePath": "models/c1fae0ac3bd61c751b09.glb",
    "bytes": 1392272,
    "sha256": "c1fae0ac3bd61c751b09cf1173273bca34e8f927a7fffea23b4caae2ad151a6c",
    "gitBlobSha": "d994ae3890296bf87343e203e5d68d0a3cfdb8d5",
    "sourceCommit": "b8efad66214dcce4a9b0c5c8f331b6bde73aa525",
    "license": "http://creativecommons.org/licenses/by/4.0/",
    "author": "Seregajohn",
    "origin": "https://sketchfab.com/3d-models/iron-sword-4c8be666fe584087bfd51b8c63b9487c",
    "draftId": "4cbf97ac-f4ea-4af0-ae21-52c2acc5bcc0"
  },
  {
    "id": "review_spartan_helmet",
    "n": "Спартанський шолом",
    "kind": "helm",
    "i": "⛑️",
    "tier": 2,
    "rar": 2,
    "price": 330,
    "place": "Місто Шляху · Кузня Назара",
    "modelId": "sketchfab-curated:f3ec64abe2684145a328dbb13bf15434:model",
    "asset": "review_6e3ee745336b84d5768c.glb",
    "sourcePath": "models/6e3ee745336b84d5768c.glb",
    "bytes": 10544860,
    "sha256": "6e3ee745336b84d5768c56bfcbe4b0032b617e29472664649ce8e3b8dc85c547",
    "gitBlobSha": "a033fcdb5537bd796d6821680dd8e8fc6daedae8",
    "sourceCommit": "b8efad66214dcce4a9b0c5c8f331b6bde73aa525",
    "license": "http://creativecommons.org/licenses/by/4.0/",
    "author": "pjmartinez712",
    "origin": "https://sketchfab.com/3d-models/spartan-helmet-f3ec64abe2684145a328dbb13bf15434",
    "draftId": "9c166563-17ca-4c28-8c08-1d39b30a6e2c",
    "title": "Spartan Helmet"
  },
  {
    "id": "review_goblin_pauldrons",
    "modelId": "sketchfab-selected:animated-goblin:model",
    "n": "Наплічники гоблінів",
    "kind": "shoulders",
    "i": "🛡️",
    "tier": 1,
    "rar": 1,
    "price": 180,
    "asset": "review_69074228e33e10592821.glb",
    "sourcePath": "models/69074228e33e10592821.glb",
    "bytes": 2326224,
    "sha256": "69074228e33e1059282183d696d7338293a3effe1a0e1f817a32f4613f3666fa",
    "gitBlobSha": "d6cc53ff6673a7e2c2c353a27528481c911133a8",
    "sourceCommit": "024ffb5475a68793bd91ebbc6f32658269628f38",
    "license": "CC-BY-4.0",
    "author": "bagatir",
    "origin": "https://sketchfab.com/3d-models/be36443ae66e487aaca4f84c014bff5a",
    "draftId": "eca53773-238e-49b5-b8fb-461ea6f50fc9",
    "components": [
      {
        "node": "Object_17",
        "vertices": 560
      },
      {
        "node": "Object_21",
        "vertices": 560
      }
    ]
  }
];
export const REVIEW_EQUIPMENT_BY_ID=Object.fromEntries(REVIEW_EQUIPMENT.map(x=>[x.id,x]));
export const REVIEW_EQUIPMENT_GOODS=REVIEW_EQUIPMENT.map(x=>({kind:x.kind,n:x.n,i:x.i,tier:x.tier,rar:x.rar,price:x.price,reviewAsset:x.id,bonus:x.id==='review_spartan_helmet'?{vit:3,str:2}:x.kind==='helm'?{agi:2,mp:15}:x.kind==='shoulders'?{vit:2}:{}}));
