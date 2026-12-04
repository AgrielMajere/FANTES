import {execFileSync} from 'node:child_process';
import {mkdtempSync,cpSync,mkdirSync,rmSync,existsSync,writeFileSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join} from 'node:path';
const source='https://github.com/AgrielMajere/-.git',commit='2877fa9954dc3c6c47e6cced4b1724e29c93e9aa',stamp='public/.source-revision';
if(existsSync(stamp)&&readFileSync(stamp,'utf8')===commit&&existsSync('public/models/man.glb')&&existsSync('public/tex/grass.jpg')&&!process.argv.includes('--refresh'))process.exit(0);
const tmp=mkdtempSync(join(tmpdir(),'fantes-world-'));const git=(...args)=>execFileSync('git',['-C',tmp,...args],{stdio:'inherit'});
try{git('init','--quiet');git('remote','add','origin',source);git('fetch','--depth=1','origin',commit);git('checkout',commit,'--','public/models','public/tex');
mkdirSync('public',{recursive:true});for(const name of ['models','tex']){rmSync('public/'+name,{recursive:true,force:true});cpSync(join(tmp,'public',name),'public/'+name,{recursive:true});}writeFileSync(stamp,commit);}finally{rmSync(tmp,{recursive:true,force:true});}
