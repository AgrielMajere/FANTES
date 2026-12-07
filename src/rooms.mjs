// One public world for every player. Legacy ?w= invitations do not split the game.
export const WORLD_ID='fantes-public-v1';
export function roomId(){return WORLD_ID;}
export function menuUrl(url,heroes=false){const u=new URL('./',url);if(heroes)u.hash='/heroes';return u.href;}
export function heroUrl(url,id){const u=new URL('./world.html',url);u.searchParams.set('hero',id);return u.href;}
