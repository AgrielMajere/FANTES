export const ATTRS=['str','agi','int','vit'];
export const MAX_SKILL_RANK=5;
const safeInt=(n,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(n)?Math.min(max,Math.max(0,Math.floor(n))):0;
export function allocations(P,skills=[]){
 const p=P.training||{},attributes=Object.fromEntries(ATTRS.map(k=>[k,safeInt(p.attributes?.[k])]));
 const ranks=Object.fromEntries(skills.map(s=>[s.id,1+safeInt((p.skills?.[s.id]||1)-1,MAX_SKILL_RANK-1)]));
 const lv=Math.max(1,safeInt(P.lvl)),statBudget=(lv-1)*2,skillBudget=lv-1;
 return {attributes,ranks,statLeft:Math.max(0,statBudget-Object.values(attributes).reduce((a,b)=>a+b,0)),skillLeft:Math.max(0,skillBudget-Object.values(ranks).reduce((a,b)=>a+b-1,0))};
}
export function investAttribute(P,k,skills=[]){const a=allocations(P,skills);if(!ATTRS.includes(k)||a.statLeft<1)return false;P.training={...(P.training||{}),attributes:{...a.attributes,[k]:a.attributes[k]+1}};return true;}
export function investSkill(P,id,skills){const a=allocations(P,skills);if(!skills.some(s=>s.id===id)||a.skillLeft<1||a.ranks[id]>=MAX_SKILL_RANK)return false;P.training={...(P.training||{}),skills:{...a.ranks,[id]:a.ranks[id]+1}};return true;}
export function effectiveSkill(P,s){if(!s)return s;const rank=1+safeInt((P.training?.skills?.[s.id]||1)-1,MAX_SKILL_RANK-1),k=rank-1;return {...s,rank,cd:Math.max(.5,s.cd*(1-.05*k)),...(Number.isFinite(s.mult)?{mult:s.mult*(1+.08*k)}:{}),...(Number.isFinite(s.heal)?{heal:Math.min(1,s.heal*(1+.08*k))}:{})};}
