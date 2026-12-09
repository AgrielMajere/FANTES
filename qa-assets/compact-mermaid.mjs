import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const [input,output]=process.argv.slice(2);
assert(input&&output,'Usage: node compact-mermaid.mjs input.glb output.glb');
const src=readFileSync(input);
assert.equal(src.readUInt32LE(0),0x46546c67);
assert.equal(src.readUInt32LE(4),2);
assert.equal(src.readUInt32LE(8),src.length);
const jl=src.readUInt32LE(12),start=28+jl;
assert.equal(src.readUInt32LE(16),0x4e4f534a);
assert.equal(src.readUInt32LE(start-4),0x004e4942);
const j=JSON.parse(src.toString('utf8',20,20+jl));
assert.equal(j.buffers.length,1);
const bin=src.subarray(start);
assert.equal(bin.length,src.readUInt32LE(start-8));
const chunks=[bin];let size=bin.length;
const report=[],seen=new Set();
const types={5121:1,5123:2,5125:4,5126:4},arity={VEC4:4,MAT4:16};
function accessor(id){
 const a=j.accessors[id],v=j.bufferViews[a.bufferView],s=types[a.componentType];
 assert(s&&arity[a.type]&&!a.sparse&&v.buffer===0&&!v.extensions,'Unsupported accessor '+id);
 return {a,v,s,stride:v.byteStride||s*arity[a.type],offset:(v.byteOffset||0)+(a.byteOffset||0)};
}
function read(id,row,col){
 const {a,s,stride,offset}=accessor(id),o=offset+row*stride+col*s;
 assert(o>=0&&o+s<=bin.length,'Accessor overflow');
 return a.componentType===5121?bin.readUInt8(o):a.componentType===5123?bin.readUInt16LE(o):a.componentType===5125?bin.readUInt32LE(o):bin.readFloatLE(o);
}
function append(data,componentType,type,count,target){
 const pad=(4-size%4)%4;if(pad){chunks.push(Buffer.alloc(pad));size+=pad}
 const v={buffer:0,byteOffset:size,byteLength:data.length};if(target)v.target=target;
 const id=j.bufferViews.push(v)-1;chunks.push(data);size+=data.length;
 return j.accessors.push({bufferView:id,componentType,count,type})-1;
}
for(let si=0;si<j.skins.length;si++){
 const skin=j.skins[si],old=skin.joints.slice(),used=new Set(),prims=[];
 for(const node of j.nodes.filter(n=>n.skin===si)){
  assert(node.mesh!==undefined&&!seen.has(node.mesh),'Shared skinned mesh requires independent remap');seen.add(node.mesh);
  for(const p of j.meshes[node.mesh].primitives){
   assert(p.attributes.JOINTS_1===undefined&&p.attributes.WEIGHTS_1===undefined,'Multiple influence sets unsupported');
   const ji=p.attributes.JOINTS_0,wi=p.attributes.WEIGHTS_0,ja=j.accessors[ji],wa=j.accessors[wi];
   assert(ja.type==='VEC4'&&wa.type==='VEC4'&&ja.count===wa.count&&!ja.normalized);
   prims.push({p,ji,wi,count:ja.count});
   for(let v=0;v<ja.count;v++)for(let c=0;c<4;c++){
    const index=read(ji,v,c),w=read(wi,v,c);
    assert(Number.isInteger(index)&&index>=0&&index<old.length&&Number.isFinite(w)&&w>=0,'Invalid influence');
    if(w>0)used.add(index);
   }
  }
 }
 assert(used.size>0,'Empty skin');
 const keep=[...used].sort((a,b)=>a-b),mapping=new Map(keep.map((v,i)=>[v,i])),type=keep.length<=256?5121:5123,s=type===5121?1:2;
 const ma=accessor(skin.inverseBindMatrices);
 assert(ma.a.type==='MAT4'&&ma.a.componentType===5126&&ma.a.count===old.length);
 const mats=Buffer.alloc(keep.length*64);
 keep.forEach((oi,ni)=>{
  const offset=ma.offset+oi*ma.stride;assert(offset+64<=bin.length);
  bin.copy(mats,ni*64,offset,offset+64);
  assert(mats.subarray(ni*64,ni*64+64).equals(bin.subarray(offset,offset+64)));
 });
 skin.joints=keep.map(i=>old[i]);skin.inverseBindMatrices=append(mats,5126,'MAT4',keep.length);
 let vertices=0;
 for(const {p,ji,wi,count} of prims){
  const data=Buffer.alloc(count*4*s);
  for(let v=0;v<count;v++)for(let c=0;c<4;c++){
   const oi=read(ji,v,c),w=read(wi,v,c),ni=w>0?mapping.get(oi):0;
   assert(ni!==undefined&&(!w||skin.joints[ni]===old[oi]),'Changed weighted bone');
   const o=(v*4+c)*s;if(s===1)data.writeUInt8(ni,o);else data.writeUInt16LE(ni,o);
  }
  p.attributes.JOINTS_0=append(data,type,'VEC4',count,34962);vertices+=count;
 }
 report.push({skin:si,before:old.length,after:keep.length,vertices});
}
j.buffers[0].byteLength=size;
const json=Buffer.from(JSON.stringify(j)),jp=(4-json.length%4)%4,bp=(4-size%4)%4;
const header=Buffer.alloc(20),bh=Buffer.alloc(8);
header.writeUInt32LE(0x46546c67,0);header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+jp+size+bp,8);header.writeUInt32LE(json.length+jp,12);header.writeUInt32LE(0x4e4f534a,16);
bh.writeUInt32LE(size+bp,0);bh.writeUInt32LE(0x004e4942,4);
const result=Buffer.concat([header,json,Buffer.alloc(jp,32),bh,...chunks,Buffer.alloc(bp)]);
writeFileSync(output,result);
console.log(JSON.stringify({report,originalBytes:src.length,outputBytes:result.length,weightedInfluencesPreserved:true,animationChannelsUnchanged:true,visualApproval:false},null,2));
