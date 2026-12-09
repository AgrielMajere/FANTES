import {createHash} from 'node:crypto';
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {TOYS,TOY_SOURCE} from '../src/review-toys.mjs';
import {REVIEW_STATUES} from '../src/review-statues.mjs';
import {REVIEW_NPCS} from '../src/review-npcs.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
export async function syncReviewToys(){
 await mkdir('public/models',{recursive:true});
 for(const t of [...TOYS,...REVIEW_STATUES,...REVIEW_NPCS]){
  const dest='public/models/'+t.asset;
  const existing=await readFile(dest).catch(()=>null); if(existing&&existing.length===t.bytes&&hash(existing)===t.sha256)continue;
  let error; for(let attempt=0;attempt<3;attempt++)try{const res=await fetch(TOY_SOURCE+t.sourceCommit+'/'+t.sourcePath,{signal:AbortSignal.timeout(60000)}); if(!res.ok)throw Error('HTTP '+res.status);const bytes=Buffer.from(await res.arrayBuffer()); if(bytes.length!==t.bytes||hash(bytes)!==t.sha256||bytes.toString('ascii',0,4)!=='glTF')throw Error('GLB integrity mismatch'); await writeFile(dest+'.tmp',bytes); await rename(dest+'.tmp',dest);error=null;break;}catch(e){error=e;}
  if(error)throw Error('Reviewed asset '+t.id+': '+error.message);
 }
}
