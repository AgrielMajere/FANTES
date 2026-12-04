import {build} from 'esbuild';
import {cpSync,rmSync,mkdirSync,writeFileSync,existsSync} from 'node:fs';
if(!existsSync('public/models/man.glb')||!existsSync('public/tex/grass.jpg'))throw Error('Run npm run assets first');
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
await build({entryPoints:['src/main.js'],bundle:true,format:'iife',globalName:'FantesGame',loader:{'.jpg':'file','.png':'file'},assetNames:'assets/[name]-[hash]',publicPath:'./',target:'es2019',minify:true,outfile:'dist/game.js'});
for(const n of ['models','tex'])cpSync('public/'+n,'dist/'+n,{recursive:true});
cpSync('public/index.html','dist/index.html');writeFileSync('dist/.nojekyll','');
