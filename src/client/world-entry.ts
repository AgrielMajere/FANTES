import {HeroRepository} from '../persistence/hero-repository.ts';
import {ENGINE_CLASS} from '../profiles.mjs';
import {resolveModel} from './hero-viewer.js';
import {open} from '../main.js';
import {createNet} from '../net.js';
import {menuUrl} from '../rooms.mjs';
const id=new URLSearchParams(location.search).get('hero');
async function start(){
 if(!id){location.replace(menuUrl(location.href,true));return;}
 (window as any).RITM_GAME_MODEL_EXT='.glb';
 (window as any).RITM_P2P=true;
 // Join the single world while IndexedDB and the 3D world load, not after them.
 const net=createNet();
 const networkReady=net.start();
 try{
  const repo=new HeroRepository();
  const h=await repo.get(id).finally(()=>repo.close());
  open({net,networkReady,hero:{id:h.id,name:h.name,className:({strongman:'Силач',thinker:'Мислитель',longlived:'Довгожитель',ascetic:'Аскет'})[h.classId],model:resolveModel(h.appearance.preset,h.classId),engineClass:ENGINE_CLASS[h.classId],accent:'#e6a23c',stats:[]},onExit(){location.replace(menuUrl(location.href,true));}});
  document.getElementById('boot')?.remove();
 }catch(e){net.close();throw e;}
}
start().catch(e=>{const el=document.getElementById('error');if(el)el.textContent=String(e?.message||e);});
