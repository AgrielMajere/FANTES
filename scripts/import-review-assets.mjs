import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {textureCompress} from '@gltf-transform/functions';
import {MeshoptDecoder,MeshoptEncoder} from 'meshoptimizer';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,readdir,stat,copyFile,rm} from 'node:fs/promises';
import {join,dirname,basename,relative,extname} from 'node:path';
import {REVIEW_GROUPS} from '../src/review-sources.mjs';
const [id,input,out]=process.argv.slice(2),group=REVIEW_GROUPS.find(g=>g.id===id);
if(!group||!input||!out)throw Error('Usage: import-review-assets GROUP INPUT OUTPUT');
await MeshoptDecoder.ready;await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.decoder':await draco3d.createDecoderModule(),'draco3d.encoder':await draco3d.createEncoderModule(),'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else if(e.isFile())out.push(p);}return out;}
async function json(p){try{return JSON.parse(await readFile(p,'utf8'));}catch{return null;}}
const files=(await walk(input)).sort(),models=files.filter(p=>/\.(glb|gltf)$/i.test(p)),rows=[],errors=[],seen=new Set();
if(!models.length)throw Error('No model files in downloaded archive');
await mkdir(join(out,'models'),{recursive:true});
for(const p of models){
 const rel=relative(input,p),parent=dirname(p),meta=await json(join(parent,'metadata.json'))||await json(join(parent,'source-metadata.json'))||{},rec=meta.record||meta;
 const slug=basename(parent),variant=basename(p,extname(p));
 const key=id+':'+slug+':'+variant;
 try{
  const raw=await readFile(p),hash=createHash('sha256').update(raw).digest('hex');if(seen.has(hash))continue;
  const name=String(rec.name||meta.catalog?.name||rec.slug||slug).replace(/[-_]/g,' ');
  const target=hash.slice(0,20)+'.glb',dest=join(out,'models',target);
  const doc=await io.read(p),root=doc.getRoot();
  if(!root.listMeshes().length)throw Error('No geometry');
  const animations=root.listAnimations().map((a,i)=>({name:a.getName()||'Animation '+(i+1),index:i}));
  const skins=root.listSkins().length;
  let preview=false;
  if(extname(p).toLowerCase()==='.glb'&&raw.length<=6*1024*1024){await copyFile(p,dest);}
  else {
   try{await doc.transform(textureCompress({encoder:sharp,resize:[1024,1024],targetFormat:'webp',quality:86}));await io.write(dest,doc);preview=true;}
   catch(e){if(extname(p).toLowerCase()!=='.glb'||raw.length>=95*1024*1024)throw e;await copyFile(p,dest);}
  }
  const bytes=(await stat(dest)).size;if(bytes>=95*1024*1024){await rm(dest);throw Error('Model exceeds GitHub single file limit; original archive retained');}
  seen.add(hash);
  rows.push({id:key,name,variant,source:group.source,category:group.category,path:'models/'+target,bytes,originalBytes:raw.length,preview,animations,skins,license:String(rec.license||meta.license||''),author:String(rec.author||meta.user?.username||meta.archive?.user?.username||''),origin:String(rec.source||rec.page||meta.viewerUrl||''),sha256:hash});
  console.log('OK',key,bytes,animations.length);
 }catch(e){errors.push({file:rel,error:String(e.message||e)});console.warn('SKIP',rel,String(e.message||e));}
}
await writeFile(join(out,'manifest.json'),JSON.stringify({version:1,group,models:rows,errors,files:models.length},null,2));
for(const p of files.filter(p=>/ASSET_CREDITS\.md$/i.test(p)))await copyFile(p,join(out,'ASSET_CREDITS.md'));
await writeFile(join(out,'README.md'),'# FANTES review previews\nSource: '+group.artifact+' / workflow '+group.run+'\nGeometry and animation clips retained; large textures may be resized. See manifest.json for sources and individual licences. Not automatically imported into the game world.\n');
if(!rows.length)throw Error('No importable models: '+JSON.stringify(errors.slice(0,5)));
console.log('RESULT',group.id,rows.length,errors.length);
