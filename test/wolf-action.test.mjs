import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';import {wolfAction} from '../src/wolf-action.mjs';
test('wolf never uses howl as attack, run, hit or death',()=>{
 const root=new THREE.Group(),hip=new THREE.Bone();hip.name='Hips';root.add(hip);
 const walk=new THREE.AnimationClip('Armature|Intimidation Walk',1,[new THREE.QuaternionKeyframeTrack('Hips.quaternion',[0,1],[0,0,0,1,0,0,0,1])]),howl=new THREE.AnimationClip('Armature|Howl',2,walk.tracks);
 const clips=[howl,walk];for(const name of ['Idle','Walk','Run','Attack1H','Hit','Death']){const c=wolfAction(clips,root,hip,2,name);assert.ok(c,name);assert.notEqual(c.name,howl.name);}
 assert.equal(wolfAction(clips,root,hip,2,'Cheer'),howl);const death=wolfAction(clips,root,hip,2,'Death');assert.ok(death.tracks.some(t=>t.name==='.quaternion'));assert.ok(death.tracks.some(t=>t.name==='.position'));assert.ok(wolfAction(clips,root,hip,2,'Run').duration<walk.duration);
 const attack=new THREE.AnimationClip('Bite Attack',.6,walk.tracks);assert.equal(wolfAction([...clips,attack],root,hip,2,'Attack1H'),attack);
});
