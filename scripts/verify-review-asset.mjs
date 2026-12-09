import {createHash} from 'node:crypto';
export function gitBlobSha(bytes){return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');}
export function verifyReviewAsset(bytes,t){
 return Buffer.isBuffer(bytes)&&bytes.length===t.bytes&&bytes.length>=20&&bytes.toString('ascii',0,4)==='glTF'&&bytes.readUInt32LE(4)===2&&bytes.readUInt32LE(8)===bytes.length&&/^[a-f0-9]{40}$/.test(t.gitBlobSha)&&gitBlobSha(bytes)===t.gitBlobSha;
}
