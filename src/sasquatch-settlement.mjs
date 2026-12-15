export const SASQUATCH_ZONE=Object.freeze({"id":"sasquatch","x":-108,"z":-493,"r":48,"n":"Північний притулок сасквочів","rank":"безпечно","safe":true});
export const SASQUATCH_LAND=Object.freeze({x:SASQUATCH_ZONE.x,z:SASQUATCH_ZONE.z,r:63});
export const SASQUATCH_PASS=Object.freeze([[7,-462],[-50,-482],22]);
export const SASQUATCH_ROAD=Object.freeze([[60,-440],[7,-462],[-50,-482],[-108,-493]]);
export const SASQUATCH_BUILDINGS=Object.freeze([{"dx":29,"dz":16,"kind":"home"},{"dx":17,"dz":29,"kind":"home"},{"dx":0,"dz":33,"kind":"hall"},{"dx":-16,"dz":29,"kind":"home"},{"dx":-29,"dz":16,"kind":"home"},{"dx":-33,"dz":0,"kind":"workshop"},{"dx":-29,"dz":-16,"kind":"home"},{"dx":-17,"dz":-29,"kind":"home"},{"dx":0,"dz":-33,"kind":"store"},{"dx":17,"dz":-29,"kind":"home"},{"dx":29,"dz":-17,"kind":"home"}]);
export const SASQUATCH_RESIDENTS=Object.freeze([["r_sasquatch_elder","Старійшина Бору",0,-9,3.15,"Люди тут бажані гості, якщо приходять із миром.","Наші родини живуть у цих горах багато поколінь. Залізний Кряж — наш сусід."],["r_sasquatch_guard","Вартовий Гром",24,7,3,"Ми охороняємо шлях до поселення.","Не бійся нашого зросту. Ми захищаємо подорожніх, а не полюємо на них."],["r_sasquatch_builder","Будівничий Тор",-16,-7,2.9,"Зводимо оселі з дерева й каменю.","Наші будинки вищі за людські, але біля вогнища є місце для всіх."],["r_sasquatch_healer","Знахарка Айра",-9,15,2.65,"Відпочинь, мандрівнику.","Гірські трави допомагають переживати холод."],["r_sasquatch_hunter","Мисливець Аргун",15,-14,2.95,"Я шукаю їжу далеко від поселення.","Ми не нападаємо на людей. Полюємо тільки для прожитку."],["r_sasquatch_trader","Караванник Рун",8,13,2.8,"Ми підтримуємо мирну торгівлю з гномами.","Каравани привозять інструменти, а ми ділимося запасами та деревиною."]]);

// Subtle per-resident coloration; shared geometry and original textures remain untouched.
export const SASQUATCH_TONES=Object.freeze(Object.fromEntries(Object.entries({"r_sasquatch_elder":[0.89,0.92,0.97],"r_sasquatch_guard":[0.73,0.67,0.6],"r_sasquatch_builder":[0.95,0.82,0.7],"r_sasquatch_healer":[1,0.96,0.89],"r_sasquatch_hunter":[0.83,0.74,0.66],"r_sasquatch_trader":[0.94,0.88,0.82]}).map(([id,rgb])=>[id,Object.freeze(rgb)])));
export function sasquatchToneRGB(rgb,tone){return rgb.map((v,i)=>v*tone[i]);}

// Public interiors retain the exterior footprint; private dwellings are not public services.
export const SASQUATCH_INTERIORS=Object.freeze({
 hall:Object.freeze({id:'sasquatch_hall',n:'Громадська зала сасквочів',w:11,d:8,music:'town',h:5.6,fixtures:['council-table','hearth','benches']}),
 workshop:Object.freeze({id:'sasquatch_workshop',n:'Майстерня сасквочів',w:9,d:6,music:'town',h:4.3,fixtures:['workbench','tool-rack','timber']}),
 store:Object.freeze({id:'sasquatch_store',n:'Караванний склад сасквочів',w:7,d:6,music:'town',h:4.3,fixtures:['crates','shelves','barrels']})
});
export function sasquatchDoor(x,z,yaw,depth){
 const offset=depth/2+1.7;
 return {x:x+Math.sin(yaw)*offset,z:z+Math.cos(yaw)*offset};
}
