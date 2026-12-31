import test from 'node:test';
import assert from 'node:assert/strict';
import {samuraiSkirtWeights,samuraiBladeAnchor} from '../scripts/samurai-rig.mjs';
import {SAMURAI_PREVIEW,SAMURAI_IMPACT,samuraiEngineSupports,samuraiGaitQualified} from '../src/samurai-preview.mjs';
import {SAMURAI_QUALIFIED_MOTION} from '../scripts/samurai-qualified-motion.mjs';
test('central armor redirects knee influence to pelvis and thighs, not the pole',()=>{
 const w=samuraiSkirtWeights([-.03,-.18,-.10],[14,15,18,19],[.35,.15,.35,.15]);
 assert(w);assert(Math.abs(w.weights.reduce((s,x)=>s+x,0)-1)<1e-9);
 assert(w.indices.includes(0));assert(!w.indices.includes(13));
 const pole=[-.351,-.18,.342];assert.equal(samuraiBladeAnchor(pole).amount,1);
 assert.equal(samuraiSkirtWeights(pole,[13,14,15,19],[1,0,0,0]),null);
 assert.equal(samuraiSkirtWeights([.16,-.8,-.1],[14,15,16,17],[.25,.25,.25,.25]),null);
});
test('gait gate rejects one frozen foot or weak run',()=>{
 const a=[{name:'SamuraiWalk',leftRatio:.114,rightRatio:.113},{name:'SamuraiRun',leftRatio:.174,rightRatio:.172}];
 assert(samuraiGaitQualified(a));
 assert(!samuraiGaitQualified([a[0],{...a[1],rightRatio:.09}]));
 assert(!samuraiGaitQualified([{...a[0],leftRatio:NaN},a[1]]));
 assert(!samuraiGaitQualified([a[0]]));
});
test('single run has matched leg cycle and outward pole clearance rotation',()=>{
 const run=SAMURAI_QUALIFIED_MOTION.find(c=>c.name==='SamuraiRun').selectedProfile;
 const r=run.tracks.find(t=>t.joint==='RightHand');
 assert.deepEqual(r.axis,[0,0,1]);assert.deepEqual(r.angles,[0,-.07,0,-.07,0]);
 for(const t of run.tracks){assert.equal(t.angles[0],0);assert.equal(t.angles.at(-1),0);}
});

test('all warrior actions have a distinct authored skill and exact impact key',()=>{
 const profiles=SAMURAI_QUALIFIED_MOTION.map(x=>x.selectedProfile);
 assert.deepEqual([...profiles.map(x=>x.name),'PilotDeath'],SAMURAI_PREVIEW.clips);
 assert.equal(SAMURAI_PREVIEW.clips.length,9);
 for(const a of ['Attack1H','Slash','SlashH','Attack2H','Cheer','Spin'])assert(samuraiEngineSupports(a));
 for(const a of ['Cast','Block','Raise'])assert(!samuraiEngineSupports(a));
 const cry=profiles.find(p=>p.name==='SamuraiCry'),spin=profiles.find(p=>p.name==='SamuraiSpin');
 assert(cry.times.includes(SAMURAI_IMPACT.Cheer));assert(spin.times.includes(SAMURAI_IMPACT.Spin));
 const turn=spin.tracks.find(t=>t.joint==='Hips');
 assert.equal(turn.angles[0],0);assert.equal(turn.angles.at(-1),2*Math.PI);
 assert.equal(turn.angles[spin.times.indexOf(SAMURAI_IMPACT.Spin)],Math.PI);
 assert(turn.angles.every((v,i)=>!i||Math.abs(v-turn.angles[i-1])<Math.PI));
});
