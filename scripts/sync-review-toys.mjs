import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {TOYS,TOY_SOURCE} from '../src/review-toys.mjs';
import {REVIEW_STATUES,REVIEW_BUILDINGS} from '../src/review-statues.mjs';
import {REVIEW_NPCS,REVIEW_NPC_OUTFITS} from '../src/review-npcs.mjs';
import {REVIEW_CREATURES} from '../src/review-creatures.mjs';
import {REVIEW_EQUIPMENT} from '../src/review-equipment.mjs';
import {REVIEW_RELICS} from '../src/review-relics.mjs';
import {REVIEW_HEROES,REVIEW_HERO_CANDIDATES} from '../src/review-heroes.mjs';
import {REVIEW_SUMMONS,MOON_FORM} from '../src/review-summons.mjs';
import {REVIEW_INTERIOR_DECOR} from '../src/review-interior-decor.mjs';
import {REVIEW_EVENTS} from '../src/review-events.mjs';
import {REVIEW_MINOTAUR} from '../src/review-minotaur.mjs';
import {verifyReviewAsset} from './verify-review-asset.mjs';
// Archive manifest sha256 describes the original before texture optimization.
// gitBlobSha pins the actual optimized bytes from the immutable archive tree.
// Stagger concurrent CI downloads during transient archive/CDN failures, while
// preserving exact length and Git-blob verification. Permanent failures fail fast.
export async function downloadVerifiedReviewAsset(t,{request=fetch,sleep=ms=>new Promise(r=>setTimeout(r,ms)),jitter=()=>Math.random()*500}={}){
 const maxAttempts=5;
 for(let attempt=0;attempt<maxAttempts;attempt++){
  let response,bytes,error;
  try{
   response=await request(TOY_SOURCE+t.sourceCommit+'/'+t.sourcePath,{signal:AbortSignal.timeout(60000)});
   if(response.ok)bytes=Buffer.from(await response.arrayBuffer());
   else error=Error('HTTP '+response.status);
  }catch(e){error=e;}
  if(bytes){
   if(!verifyReviewAsset(bytes,t))throw Error('GLB archive blob mismatch: '+bytes.length+' bytes; expected '+t.bytes+', blob '+t.gitBlobSha);
   return bytes;
  }
  const status=response?.status,transient=status==null||response?.ok||status===408||status===429||status>=500;
  if(!transient||attempt===maxAttempts-1)throw error||Error('Empty archive response');
  await sleep(1000*2**attempt+jitter());
 }
}
export async function syncReviewToys(){
 await mkdir('public/models',{recursive:true});
 for(const t of [...TOYS,...REVIEW_STATUES,...REVIEW_BUILDINGS,...REVIEW_NPCS,...REVIEW_NPC_OUTFITS,...REVIEW_CREATURES,...REVIEW_EQUIPMENT,...REVIEW_RELICS,...REVIEW_HEROES,...REVIEW_HERO_CANDIDATES,...REVIEW_SUMMONS,MOON_FORM,...REVIEW_INTERIOR_DECOR,...REVIEW_EVENTS,REVIEW_MINOTAUR]){
  const dest='public/models/'+t.asset;
  const existing=await readFile(dest).catch(()=>null); if(existing&&verifyReviewAsset(existing,t))continue;
  try{const bytes=await downloadVerifiedReviewAsset(t);await writeFile(dest+'.tmp',bytes);await rename(dest+'.tmp',dest);}
  catch(e){throw Error('Reviewed asset '+t.id+': '+e.message,{cause:e});}

 }
}
