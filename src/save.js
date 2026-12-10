import {profileKey,LEGACY_KEY} from './profiles.mjs';
import {migrateRetiredAppearance} from './model-variants.mjs';
let KEY=LEGACY_KEY,data=null;
function def(){return {sparks:0,last:{},solved:{},t:0};}
function load(){try{const raw=localStorage.getItem(KEY);data=raw?Object.assign(def(),JSON.parse(raw)):def();}catch{data=def();}}
export function configureHero(hero){KEY=profileKey(hero.id);data=null;const S=get();S.heroName=hero.name;S.lockedHero=true;S.look3d={...(S.look3d||{}),kind:hero.model};S.engineClass=hero.engineClass;commit();}
export function get(){if(!data){load();if(migrateRetiredAppearance(data)){try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){console.warn('FANTES appearance migration persistence failed',e);}}}return data;}
export function commit(){const S=get();S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));return true;}catch(e){console.error('FANTES save failed',e);return false;}}
export async function cloudInit(){return false;}
export function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
export function addSparks(n){const d=get();d.sparks=Math.max(0,(d.sparks||0)+n);commit();}
