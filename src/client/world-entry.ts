import {HeroRepository} from '../persistence/hero-repository.ts';
import {ENGINE_CLASS} from '../profiles.mjs';
import {resolveModel} from './hero-viewer.js';
import {open} from '../main.js';
import {menuUrl} from '../rooms.mjs';
const id=new URLSearchParams(location.search).get('hero');
async function start(){if(!id){location.replace(menuUrl(location.href,undefined,true));return;}const repo=new HeroRepository();const h=await repo.get(id);await repo.close();(window as any).RITM_GAME_MODEL_EXT='.glb';(window as any).RITM_P2P=true;open({hero:{id:h.id,name:h.name,className:({strongman:'Силач',thinker:'Мислитель',longlived:'Довгожитель',ascetic:'Аскет'})[h.classId],model:resolveModel(h.appearance.preset,h.classId),engineClass:ENGINE_CLASS[h.classId],accent:'#e6a23c',stats:[]},onExit(){location.replace(menuUrl(location.href,undefined,true));}});document.getElementById('boot')?.remove();}
start().catch(e=>{const el=document.getElementById('error');if(el)el.textContent=String(e?.message||e);});
