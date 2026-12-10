// NFoodia: deterministic daily trade board, independent of render/reload.
export const NFOODIA_PROFILE=Object.freeze({charisma:95,luck:98});
export const NFOODIA_ORDERS=Object.freeze([
  Object.freeze({item:'perch',q:5,gold:55,rep:24}),
  Object.freeze({item:'carp',q:4,gold:65,rep:24}),
  Object.freeze({item:'pike',q:3,gold:78,rep:24}),
  Object.freeze({item:'chamomile',q:8,gold:64,rep:24})
]);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
export function tradeDay(date){const order=NFOODIA_ORDERS[hash('order:'+date)%NFOODIA_ORDERS.length];const lucky=hash('luck:'+date)%100<NFOODIA_PROFILE.luck;const item=hash('stock:'+date)%2?'hp2':'mp2';return {date,order,lucky,special:lucky?{use:item,price:40}:null};}
export function tradeRep(base){return Math.max(1,Math.round(base*(1+NFOODIA_PROFILE.charisma/100)));}
export function canDeliver(date,claimed,available,need){return claimed!==date&&Number.isFinite(available)&&available>=need;}
