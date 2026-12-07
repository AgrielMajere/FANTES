export function roomName(value){return String(value||'').normalize('NFC').toLowerCase().replace(/[^a-z0-9а-яіїєґ_-]/gi,'').slice(0,32);}
export function roomFromUrl(url){return roomName(new URL(url).searchParams.get('w'));}
export function roomId(url){const w=roomFromUrl(url);return w?'w-'+w:'world';}
export function menuUrl(url,room=roomFromUrl(url),heroes=false){const u=new URL('./index.html',url);const w=roomName(room);if(w)u.searchParams.set('w',w);if(heroes)u.hash='/heroes';return u.href;}
export function heroUrl(url,id){const u=new URL('./world.html',url);u.searchParams.set('hero',id);const w=roomFromUrl(url);if(w)u.searchParams.set('w',w);return u.href;}
