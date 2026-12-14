import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REPLACEMENT_AUDIT,evaluateReplacement} from '../src/review-replacement-audit.mjs';
test('all twenty replacement records preserve assigned bodies',()=>{
 const src=readFileSync(new URL('../src/rpg.js',import.meta.url),'utf8');
 assert.equal(Object.keys(REPLACEMENT_AUDIT).length,20);
 for(const [id,body] of Object.entries(REPLACEMENT_AUDIT)){
  const row=src.split('\n').find(l=>l.startsWith('  '+id+':'));
  assert.ok(row?.includes("body: '"+body+"'"),id);
 }
});
test('clip audit distinguishes missing, repeated and procedural actions',()=>{
 const fake={reviewAnimations:()=>[],reviewPlay:n=>n==='game:Hit'?null:n==='game:Death'?{procedural:true}:{getClip:()=>({name:'only-idle',tracks:[1]})}};
 const x=evaluateReplacement(fake,['Attack1H']);
 assert.deepEqual(x.missing,['Hit']);assert.equal(x.sameLocomotion,true);assert.equal(x.procedural,true);
});
