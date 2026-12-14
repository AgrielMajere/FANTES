// Non-destructive component staging. Original GLBs are verified and never modified.
import {createHash} from 'node:crypto';
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const repo='AgrielMajere/FANTES', out=process.argv[2]||'dragon-components';
const curated='b8efad66214dcce4a9b0c5c8f331b6bde73aa525';
const specs=[
 {id:'red-dragon-bust',commit:curated,file:'5fb0f7797ab9deafb5ba',blob:'aa814799ba9481ca98f7c2b505b88e53b6b2dbd2',bytes:2536904,meshes:[0],author:'kln',license:'CC-BY-4.0',origin:'https://sketchfab.com/3d-models/red-dragon-bust-92fefac5f4114b9580fce671db6c7080'},
 {id:'angry-dragon-head',commit:curated,file:'692e761086a6ae926c72',blob:'6ce5afa3462dff3587a94d1f45111b02b5571271',bytes:6765280,meshes:[2,3],author:'ricocilliers',license:'CC-BY-4.0',origin:'https://sketchfab.com/3d-models/one-angery-dragon-boi-e590e148d35e4e589c6aca7d5e87ab9e'}
];
const donors=[
 {id:'red-dragon-body-candidate',commit:'1229ca4e47dffe77088f035bf9e2ec504d409247',file:'914f9019a3af1b695ba5',blob:'bfac24e5ad92b64e77434503a3f51053b600c453',bytes:24048480},
 {id:'black-dragon-body-candidate',commit:'dac4da177af913f416a13122d591fcabdcd12da1',file:'bb46b62d3276170ae7eb',blob:'d7f2488cb6337c17c3ee2064644b68d094bd23b0',bytes:1712580}
];
function parse(b){
 assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);assert.equal(b.readUInt32LE(16),0x4e4f534a);
 const n=b.readUInt32LE(12);assert.ok(n%4===0&&20+n<=b.length);
 return {json:JSON.parse(b.toString('utf8',20,20+n)),tail:b.subarray(20+n)};
}
function pack(json,tail){
 let data=Buffer.from(JSON.stringify(json),'utf8');data=Buffer.concat([data,Buffer.alloc((4-data.length%4)%4,32)]);
 const h=Buffer.alloc(20);h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(20+data.length+tail.length,8);h.writeUInt32LE(data.length,12);h.writeUInt32LE(0x4e4f534a,16);
 return Buffer.concat([h,data,tail]);
}
function isolate(original,indices){
 const {json,tail}=parse(original),selected=new Set(indices);
 const remap=new Map(indices.map((n,i)=>[n,i]));
 assert.equal(selected.size,indices.length);
 assert.ok(!json.skins?.length&&!json.animations?.length,'Only static source busts may use this extraction');
 assert.ok(indices.every(i=>json.meshes[i]?.primitives?.length),'Missing expected source mesh');
 const found=new Set();
 for(const node of json.nodes||[]){if(node.mesh!==undefined){if(selected.has(node.mesh)){found.add(node.mesh);node.mesh=remap.get(node.mesh);}else delete node.mesh;}}
 assert.equal(found.size,indices.length,'Some expected geometry is not in the source nodes');
 json.meshes=indices.map(i=>json.meshes[i]);
 // Preserve all transforms, accessors, textures and the original BIN bytes. Unused buffer ranges remain intentionally.
 const result=pack(json,tail),check=parse(result);
 assert.equal(check.json.meshes.length,indices.length);
 assert.deepEqual(check.tail,tail);
 return result;
}
async function load(s){
 const url='https://api.github.com/repos/'+repo+'/contents/models/'+s.file+'.glb?ref='+s.commit;
 const r=await fetch(url,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github.raw+json','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error(s.id+' HTTP '+r.status);
 const b=Buffer.from(await r.arrayBuffer());
 assert.equal(b.length,s.bytes,s.id);
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),s.blob,s.id);
 parse(b);return b;
}
function describe(j){
 return {meshes:(j.meshes||[]).map((m,i)=>({i,name:m.name,primitives:m.primitives.map(p=>({vertices:j.accessors[p.attributes.POSITION]?.count,min:j.accessors[p.attributes.POSITION]?.min,max:j.accessors[p.attributes.POSITION]?.max,indices:j.accessors[p.indices]?.count,material:p.material}))})),nodes:(j.nodes||[]).filter(n=>n.mesh!==undefined||/neck|head|jaw/i.test(n.name||'')).map(n=>({name:n.name,mesh:n.mesh,skin:n.skin,translation:n.translation,rotation:n.rotation,scale:n.scale,matrix:n.matrix})),skins:j.skins?.length||0,animations:(j.animations||[]).map(a=>a.name)};
}
await mkdir(out,{recursive:true});const report={stage:'source-component-only',warning:'Not a finished boss. Neck cut, body graft, material matching, rigging and game validation remain.',components:[],donorCandidates:[]};
for(const s of specs){
 const original=await load(s),derived=isolate(original,s.meshes),file=s.id+'.glb';
 await writeFile(join(out,file),derived);
 report.components.push({...s,file,sourceFile:s.file+'.glb',derivedSha256:createHash('sha256').update(derived).digest('hex'),selection:describe(parse(derived).json)});
}
for(const s of donors){const b=await load(s);report.donorCandidates.push({...s,geometry:describe(parse(b).json)});}
await writeFile(join(out,'manifest.json'),JSON.stringify(report,null,2));
await writeFile(join(out,'CREDITS.txt'),specs.map(s=>s.id+' — '+s.author+' — '+s.license+' — '+s.origin+' — staging modification: retain selected source meshes, omit unrelated scene decoration.').join('\n')+'\n');
console.log(JSON.stringify(report,null,2));
