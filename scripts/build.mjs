import {HUNTER_PREVIEW,hunterPreviewQualified} from '../src/hunter-preview.mjs';
import {APPRENTICE_PREVIEW,apprenticePreviewQualified} from '../src/apprentice-preview.mjs';
import {VIKING_PREVIEW,vikingPreviewQualified} from '../src/viking-preview.mjs';
import {SORCERESS_PREVIEW,sorceressPreviewQualified} from '../src/sorceress-preview.mjs';
import {SAMURAI_PREVIEW,samuraiPreviewQualified} from '../src/samurai-preview.mjs';
import {ELF_WARRIOR_PREVIEW,elfWarriorDiagnosticQualified} from '../src/elf-warrior-preview.mjs';
import {clubHeadQualified} from '../src/giant-club-contact.mjs';
import {GIANT_PREVIEW,giantPreviewQualified} from '../src/giant-preview.mjs';
import {ELF_MAGE_PREVIEW} from '../src/elf-mage-preview.mjs';
import {ASTERIUS_PREVIEW} from '../src/asterius-preview.mjs';
import {build} from 'esbuild';
import {syncReviewToys} from './sync-review-toys.mjs';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {cpSync,rmSync,mkdirSync,writeFileSync,existsSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {PILOT_HERO} from '../src/review-heroes.mjs';
import {execFileSync} from 'node:child_process';
if(!existsSync('public/models/man.glb')||!existsSync('public/tex/grass.jpg'))throw Error('Run npm run assets first');
const menuRev='087ad9b8eb5544c13afe8075941806ec59488d4a';
execFileSync('git',['fetch','--depth=1','origin',menuRev],{stdio:'inherit'});
const tar=execFileSync('git',['archive',menuRev,'public/fonts','public/favicon.svg'],{maxBuffer:20*1024*1024});
execFileSync('tar',['-xf','-'],{input:tar});
await syncReviewToys();
// Build from the already hash-verified local archive. The pilot's own audit must pass before publication.
const pilotDir=mkdtempSync(join(tmpdir(),'fantes-hero-pilot-'));
try{execFileSync(process.execPath,['scripts/build-hero-rig-pilot.mjs',pilotDir,'public/models/'+PILOT_HERO.sourceAsset],{stdio:'inherit'});cpSync(join(pilotDir,'dark-elf-warrior-pilot.glb'),'public/models/'+PILOT_HERO.asset);execFileSync(process.execPath,['scripts/prepare-hero-equipment-body.mjs',pilotDir,join(pilotDir,'equipment')],{stdio:'inherit'});cpSync(join(pilotDir,'equipment','dark-elf-equipment-body.glb'),'public/models/'+PILOT_HERO.equipmentAsset);}finally{rmSync(pilotDir,{recursive:true,force:true});}
// Reproduce the isolated boss preview from the pinned original source.
const asteriusDir=mkdtempSync(join(tmpdir(),'fantes-asterius-'));
try{
 execFileSync(process.execPath,['scripts/build-asterius-rig-pilot.mjs',asteriusDir,'public/models/'+ASTERIUS_PREVIEW.sourceAsset],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(asteriusDir,'report.json'),'utf8'));
 const file=join(asteriusDir,'asterius-pilot.glb');
 if(!report.qualified||report.influencedJoints!==ASTERIUS_PREVIEW.joints||report.diffusion.some(d=>!d.rigidCount||d.rigidError>1e-6)||report.animations.length!==ASTERIUS_PREVIEW.clips.length||ASTERIUS_PREVIEW.clips.some(n=>!report.animations.includes(n))||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Asterius preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+ASTERIUS_PREVIEW.asset);
}finally{rmSync(asteriusDir,{recursive:true,force:true});}
const elfMageDir=mkdtempSync(join(tmpdir(),'fantes-elf-mage-'));
try{
 execFileSync(process.execPath,['scripts/build-elf-mage-rig-pilot.mjs',elfMageDir,'public/models/'+ELF_MAGE_PREVIEW.sourceAsset],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(elfMageDir,'report.json'),'utf8')),file=join(elfMageDir,'elf-mage-pilot.glb');
 if(!report.qualified||report.influencedJoints!==ELF_MAGE_PREVIEW.activeJoints||Object.keys(report.joints).length!==ELF_MAGE_PREVIEW.joints||report.animations.length!==ELF_MAGE_PREVIEW.clips.length||ELF_MAGE_PREVIEW.clips.some(n=>!report.animations.includes(n))||report.selection.some(s=>s.scale!==1)||report.staffEmission?.count!==153||report.faceTexture?.outputSize?.join('x')!=='4096x4096'||report.faceTexture?.painted<10000||!(report.faceTexture?.lowerFacePixels>=1000)||!(report.faceTexture?.normalRepair?.changed>=100)||!(report.faceTexture?.ormRepair?.changed>=100)||report.diffusion.some(d=>d.rigidCount!==1452||d.rigidError>1e-6)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Elf mage preview failed audit');
 cpSync(file,'public/models/'+ELF_MAGE_PREVIEW.asset);
}finally{rmSync(elfMageDir,{recursive:true,force:true});}
// Publish the isolated giant gallery preview only after an independent GLB audit.
const giantDir=mkdtempSync(join(tmpdir(),'fantes-giant-'));
try{
 execFileSync(process.execPath,['scripts/build-giant-rig-pilot.mjs',giantDir,'public/models/'+GIANT_PREVIEW.sourceAsset],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(giantDir,'report.json'),'utf8')),file=join(giantDir,'giant-pilot.glb');
 if(!giantPreviewQualified(report)||!clubHeadQualified(report.clubHead)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Giant preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+GIANT_PREVIEW.asset);
}finally{rmSync(giantDir,{recursive:true,force:true});}
// Geometry-certified diagnostic preview only; full combat qualification is separate.
const elfWarriorDir=mkdtempSync(join(tmpdir(),'fantes-elf-warrior-'));
try{
 execFileSync(process.execPath,['scripts/build-elf-warrior-rig-pilot.mjs',elfWarriorDir,'public/models/'+ELF_WARRIOR_PREVIEW.sourceAsset],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(elfWarriorDir,'report.json'),'utf8')),file=join(elfWarriorDir,'elf-warrior-pilot.glb');
 if(!elfWarriorDiagnosticQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Elf warrior diagnostic integrity gate');
 cpSync(file,'public/models/'+ELF_WARRIOR_PREVIEW.asset);
}finally{rmSync(elfWarriorDir,{recursive:true,force:true});}
// Publish only the single qualified samurai clip set, not diagnostic alternatives.
const samuraiDir=mkdtempSync(join(tmpdir(),'fantes-samurai-'));
try{
 execFileSync(process.execPath,['scripts/build-samurai-rig-pilot.mjs',samuraiDir,'public/models/'+SAMURAI_PREVIEW.sourceAsset,'--qualified'],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(samuraiDir,'report.json'),'utf8')),file=join(samuraiDir,'samurai-pilot.glb');
 if(!samuraiPreviewQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Samurai preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+SAMURAI_PREVIEW.asset);
}finally{rmSync(samuraiDir,{recursive:true,force:true});}
// Publish only the single qualified sorceress clip set, not diagnostic alternatives.
const sorceressDir=mkdtempSync(join(tmpdir(),'fantes-sorceress-'));
try{
 execFileSync(process.execPath,['scripts/build-sorceress-rig-pilot.mjs',sorceressDir,'public/models/'+SORCERESS_PREVIEW.sourceAsset,'--qualified'],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(sorceressDir,'report.json'),'utf8')),file=join(sorceressDir,'sorceress-pilot.glb');
 if(!sorceressPreviewQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Sorceress preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+SORCERESS_PREVIEW.asset);
}finally{rmSync(sorceressDir,{recursive:true,force:true});}
// Publish only the single qualified viking clip set, not diagnostic alternatives.
const vikingDir=mkdtempSync(join(tmpdir(),'fantes-viking-'));
try{
 execFileSync(process.execPath,['scripts/build-viking-rig-pilot.mjs',vikingDir,'public/models/'+VIKING_PREVIEW.sourceAsset,'--qualified'],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(vikingDir,'report.json'),'utf8')),file=join(vikingDir,'viking-pilot.glb');
 if(!vikingPreviewQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Viking preview failed numerical or artifact integrity gate');
 const fittedDir=join(vikingDir,'fitted');
 execFileSync(process.execPath,['scripts/prepare-viking-weapon.mjs',vikingDir,fittedDir,'--fit'],{stdio:'inherit'});
 const fit=JSON.parse(readFileSync(join(fittedDir,'report.json'),'utf8')),fitted=join(fittedDir,'viking-weapon-staging.glb');
 if(fit.stage!=='grip-fitted-preview-not-playable'||fit.gripFit?.degrees!==25||fit.sourceSha256!==report.outputSha256||fit.outputSha256!==createHash('sha256').update(readFileSync(fitted)).digest('hex')||fit.deformation?.clips?.length!==VIKING_PREVIEW.clips.length||fit.deformation.clips.some(c=>c.samples!==121||c.maxOverDouble!==0||c.maxUnderHalf!==0))throw Error('Viking fitted weapon integrity gate');
 cpSync(fitted,'public/models/'+VIKING_PREVIEW.asset);
}finally{rmSync(vikingDir,{recursive:true,force:true});}
// Publish only the single qualified hunter clip set, not diagnostic alternatives.
const hunterDir=mkdtempSync(join(tmpdir(),'fantes-hunter-'));
try{
 execFileSync(process.execPath,['scripts/build-hunter-rig-pilot.mjs',hunterDir,'public/models/'+HUNTER_PREVIEW.sourceAsset,'--qualified'],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(hunterDir,'report.json'),'utf8')),file=join(hunterDir,'hunter-pilot.glb');
 if(!hunterPreviewQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Hunter preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+HUNTER_PREVIEW.asset);
}finally{rmSync(hunterDir,{recursive:true,force:true});}
// Publish only the single qualified apprentice clip set, not diagnostic alternatives.
const apprenticeDir=mkdtempSync(join(tmpdir(),'fantes-apprentice-'));
try{
 execFileSync(process.execPath,['scripts/build-apprentice-rig-pilot.mjs',apprenticeDir,'public/models/'+APPRENTICE_PREVIEW.sourceAsset,'--qualified'],{stdio:'inherit'});
 const report=JSON.parse(readFileSync(join(apprenticeDir,'report.json'),'utf8')),file=join(apprenticeDir,'apprentice-pilot.glb');
 if(!apprenticePreviewQualified(report)||createHash('sha256').update(readFileSync(file)).digest('hex')!==report.outputSha256)throw Error('Apprentice preview failed numerical or artifact integrity gate');
 cpSync(file,'public/models/'+APPRENTICE_PREVIEW.asset);
}finally{rmSync(apprenticeDir,{recursive:true,force:true});}
rmSync('dist',{recursive:true,force:true});mkdirSync('dist',{recursive:true});
const sourceCommit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const opts={bundle:true,format:'iife',loader:{'.jpg':'file','.png':'file'},assetNames:'assets/[name]-[hash]',publicPath:'./',target:'es2019',minify:true,define:{__FANTES_BUILD_COMMIT__:JSON.stringify(sourceCommit),__FANTES_TEST_WORLD__:JSON.stringify(process.env.FANTES_TEST_WORLD||''),__FANTES_RELAY_URL__:JSON.stringify(process.env.FANTES_RELAY_URL||'')},external:['./fonts/*']};
await build({...opts,entryPoints:['src/client/main.ts'],outfile:'dist/menu.js'});
await build({...opts,entryPoints:['src/client/world-entry.ts'],outfile:'dist/world.js'});
await build({...opts,entryPoints:['src/client/review-entry.js'],outfile:'dist/review.js'});
mkdirSync('dist/decoders',{recursive:true});
cpSync('node_modules/three/examples/jsm/libs/draco/gltf','dist/decoders/draco',{recursive:true});
cpSync('node_modules/three/examples/jsm/libs/basis','dist/decoders/basis',{recursive:true});
for(const n of ['models','tex','fonts','hud','cursors'])cpSync('public/'+n,'dist/'+n,{recursive:true});
for(const n of ['index.html','world.html','review.html','favicon.svg'])cpSync('public/'+n,'dist/'+n);
// Content-specific script URLs prevent old game code from joining the old namespace.
for(const [html,js] of [['index.html','menu.js'],['world.html','world.js'],['review.html','review.js']]){
 const hash=createHash('sha256').update(readFileSync('dist/'+js)).digest('hex').slice(0,16);
 const page=readFileSync('dist/'+html,'utf8').replace(new RegExp(js.replace('.','\\.')+'(?:\\?v=[^" ]*)?','g'),js+'?v='+hash);
 writeFileSync('dist/'+html,page);
}
writeFileSync('dist/.nojekyll','');
writeFileSync('dist/build-version.json',JSON.stringify({sourceCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),builtAt:new Date().toISOString()}));

