import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Test the actual shipped adapter, not a copy of its implementation.
const world = readFileSync(new URL('../world.js', import.meta.url), 'utf8');
const adapter = readFileSync(new URL('./minotaur-rig-adapter.js', import.meta.url), 'utf8').split('export {')[0].trim();
assert.ok(world.includes(adapter), 'Game bundle and standalone adapter diverged');
const { fantesMinotaurBoneNames: names, fantesMinotaurLinks: links, fantesMinotaurBoneMap: map, fantesAdaptMinotaurRig: adapt } =
  vm.runInNewContext(adapter + '\n;({fantesMinotaurBoneNames,fantesMinotaurLinks,fantesMinotaurBoneMap,fantesAdaptMinotaurRig})');

const glb = readFileSync(new URL('../models/nm_minotaur_warrior_test.glb', import.meta.url));
assert.equal(glb.toString('ascii', 0, 4), 'glTF');
assert.equal(glb.readUInt32LE(4), 2);
assert.equal(glb.readUInt32LE(8), glb.length);
const jsonSize = glb.readUInt32LE(12);
assert.equal(glb.toString('ascii', 16, 20), 'JSON');
const model = JSON.parse(glb.toString('utf8', 20, 20 + jsonSize));
const binStart = 28 + jsonSize;
assert.equal(glb.toString('ascii', binStart - 4, binStart), 'BIN\0');
assert.equal(binStart + glb.readUInt32LE(binStart - 8), glb.length);
assert.equal(model.skins.length, 1);
assert.equal(model.skins[0].joints.length, 46);
assert.equal(model.accessors[model.skins[0].inverseBindMatrices].count, 46);

// Reconstruct the real GLB hierarchy. This mock verifies parenting only;
// visual pose preservation and bind-space deformation still require Three.js.
class Node {
  constructor(name, isBone = false) { this.name = name; this.isBone = isBone; this.children = []; this.parent = null; }
  add(o) { if (o.parent) o.parent.children = o.parent.children.filter(x => x !== o); this.children.push(o); o.parent = this; }
  attach(o) { this.add(o); }
  traverse(fn) { fn(this); for (const c of this.children) c.traverse(fn); }
  updateMatrixWorld() {}
}
const jointIds = new Set(model.skins[0].joints);
const nodes = model.nodes.map((n, i) => new Node(n.name, jointIds.has(i)));
const root = new Node('scene');
model.nodes.forEach((n, i) => (n.children || []).forEach(c => nodes[i].add(nodes[c])));
model.scenes[model.scene || 0].nodes.forEach(i => root.add(nodes[i]));
const byName = new Map(nodes.map(n => [n.name, n]));
assert.equal(map(root).size, 22);
// GLTFLoader sanitizes binding-reserved punctuation from runtime bone names.
for(const n of nodes)n.name=(n.name||'').replace(/\s/g,'_').replace(/[\[\].:\/]/g,'');
assert.equal(map(root).size, 22);
assert.equal(adapt(root).size, 22);
for (const [p, c] of links) assert.equal(byName.get(c).parent, byName.get(p));
assert.equal(adapt(root).size, 22);
assert.equal(map(new Node('empty')), null);
assert.throws(() => adapt(new Node('empty')), /missing expected deform bones/);

// Audit every real vertex influence, including accessory/eye geometry.
const componentBytes = {5121: 1, 5123: 2, 5125: 4, 5126: 4};
const arity = {SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16};
function read(id, row, col) {
  const a = model.accessors[id], view = model.bufferViews[a.bufferView], size = componentBytes[a.componentType];
  assert.ok(size && !a.sparse && view.buffer === 0, 'Unsupported accessor');
  const offset = binStart + (view.byteOffset || 0) + (a.byteOffset || 0) + row * (view.byteStride || size * arity[a.type]) + col * size;
  assert.ok(offset >= binStart && offset + size <= glb.length);
  if (a.componentType === 5121) return glb.readUInt8(offset);
  if (a.componentType === 5123) return glb.readUInt16LE(offset);
  if (a.componentType === 5125) return glb.readUInt32LE(offset);
  return glb.readFloatLE(offset);
}
const weighted = new Set();
let vertices = 0, triangles = 0, maxError = 0;
for (const node of model.nodes.filter(n => n.skin !== undefined)) {
  const skin = model.skins[node.skin];
  for (const p of model.meshes[node.mesh].primitives) {
    const ji = p.attributes.JOINTS_0, wi = p.attributes.WEIGHTS_0, count = model.accessors[ji].count;
    assert.equal(model.accessors[ji].type, 'VEC4');
    assert.equal(model.accessors[wi].type, 'VEC4');
    assert.equal(model.accessors[wi].componentType, 5126);
    assert.equal(model.accessors[wi].count, count);
    assert.equal(model.accessors[p.attributes.POSITION].count, count);
    assert.equal(p.mode ?? 4, 4);
    triangles += model.accessors[p.indices].count / 3;
    for (let i = 0; i < count; i++) {
      vertices++;
      let sum = 0;
      for (let c = 0; c < 4; c++) {
        const joint = read(ji, i, c), weight = read(wi, i, c);
        assert.ok(Number.isInteger(joint) && joint >= 0 && joint < skin.joints.length);
        assert.ok(Number.isFinite(weight) && weight >= 0 && weight <= 1.000001);
        sum += weight;
        if (weight > 1e-6) weighted.add(nodes[skin.joints[joint]]);
      }
      maxError = Math.max(maxError, Math.abs(sum - 1));
      assert.ok(Math.abs(sum - 1) < 1e-5, 'Unnormalized vertex weights');
    }
  }
}
const descendants = new Set();
byName.get(names.Hips).traverse(n => descendants.add(n));
assert.ok([...weighted].every(n => descendants.has(n)), 'Weighted joints outside animated hips tree');
assert.equal(vertices, 14764);
assert.equal(triangles, 21088);
assert.equal(weighted.size, 38);
console.log(JSON.stringify({vertices, triangles, joints: jointIds.size, weightedJoints: weighted.size, maxWeightError: maxError, repairedLinks: links.length, canonicalBones: map(root).size, weightedOrphans: 0}));
console.log('PASS: actual asset and shipped adapter; mock hierarchy only, not rendered animation QA.');
