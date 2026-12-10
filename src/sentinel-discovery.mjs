export const SENTINEL_IDS=Object.freeze(['r_ancient_sentinel','r_rock_sentinel']);
export function discoverSentinel(life,id){
 if(!life||!SENTINEL_IDS.includes(id))return false;
 life.sentinelDiscoveries=life.sentinelDiscoveries&&typeof life.sentinelDiscoveries==='object'&&!Array.isArray(life.sentinelDiscoveries)?life.sentinelDiscoveries:{};
 if(life.sentinelDiscoveries[id]===true)return false;
 life.sentinelDiscoveries[id]=true;return true;
}
export function sentinelCount(life){return SENTINEL_IDS.filter(id=>life?.sentinelDiscoveries?.[id]===true).length;}
