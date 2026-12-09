// Reviewed rare trade goods, not toys or hatchable pets.
export const REVIEW_RELICS = [
  {
    "id": "relic_flural_dragon_egg",
    "n": "Яйце квіткового дракона",
    "i": "🥚",
    "price": 120,
    "buyPrice": 280,
    "place": "Пухнасті Пагорби · міняйло Фіра",
    "modelId": "sketchfab-curated:2caf82bd829f483a8bab5bb8913fd285:model",
    "asset": "review_fd2fba8053f06c079b7e.glb",
    "sourcePath": "models/fd2fba8053f06c079b7e.glb",
    "bytes": 2717916,
    "sha256": "fd2fba8053f06c079b7e90387a162f5345726238791078cd7c7c409489bffee2",
    "gitBlobSha": "557c446e9770c938b3c4ab12b342d44f484a1623",
    "sourceCommit": "b8efad66214dcce4a9b0c5c8f331b6bde73aa525",
    "license": "http://creativecommons.org/licenses/by/4.0/",
    "author": "Shoshkaboom",
    "origin": "https://sketchfab.com/3d-models/flural-dragon-egg-2caf82bd829f483a8bab5bb8913fd285",
    "draftId": "33b38da8-6c16-4f86-8c72-b0d15e23db77",
    "title": "Flural Dragon Egg"
  }
];
export const RELIC_MATERIALS=Object.fromEntries(REVIEW_RELICS.map(x=>[x.id,{n:x.n,i:x.i,price:x.price,collectible:true,description:'Рідкісна реліквія. Вилуплення дракона поки не передбачене.',model:x.asset}]));
export const RELIC_GOODS=REVIEW_RELICS.map(x=>({mat:x.id,q:1,price:x.buyPrice}));
