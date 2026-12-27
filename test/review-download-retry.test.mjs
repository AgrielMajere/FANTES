import test from 'node:test';
import assert from 'node:assert/strict';
import {downloadVerifiedReviewAsset} from '../scripts/sync-review-toys.mjs';
import {gitBlobSha} from '../scripts/verify-review-asset.mjs';
const bytes=Buffer.alloc(20);bytes.write('glTF');bytes.writeUInt32LE(2,4);bytes.writeUInt32LE(20,8);
const record={sourceCommit:'test',sourcePath:'asset.glb',bytes:bytes.length,gitBlobSha:gitBlobSha(bytes)};
test('archive 503s are retried with staggered backoff and exact verified bytes',async()=>{
 let calls=0;const waits=[];const result=await downloadVerifiedReviewAsset(record,{request:async()=>++calls<=2?new Response(null,{status:503}):new Response(bytes),sleep:async ms=>waits.push(ms),jitter:()=>0});
 assert.deepEqual(result,bytes);assert.deepEqual(waits,[1000,2000]);assert.equal(calls,3);
});
test('archive permission and integrity failures are not retried or accepted',async()=>{
 let calls=0;const request=async()=>{calls++;return new Response(null,{status:403});};
 await assert.rejects(downloadVerifiedReviewAsset(record,{request,sleep:async()=>{throw Error('unexpected retry')}}),/403/);assert.equal(calls,1);
 await assert.rejects(downloadVerifiedReviewAsset(record,{request:async()=>new Response(Buffer.alloc(20)),sleep:async()=>{throw Error('unexpected retry')}}),/blob mismatch/);
});
