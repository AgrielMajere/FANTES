import * as THREE from 'three';
// The pinned source contains two separate animated sibling nodes. Work on a clone,
// never mutate the shared cached GLTF. Keep the entire transform ancestry.
export function isolateElemental(g,keep,remove){
 const scene=g.scene.clone(true),selected=scene.getObjectByName(keep),other=scene.getObjectByName(remove);
 if(!selected||!other||selected.parent!==other.parent)throw Error('Elemental source nodes do not match');
 other.removeFromParent();
 const names=new Set();selected.traverse(n=>names.add(n.name));
 const animations=(g.animations||[]).map(c=>new THREE.AnimationClip(c.name,c.duration,c.tracks.filter(t=>names.has(THREE.PropertyBinding.parseTrackName(t.name).nodeName)).map(t=>t.clone()))).filter(c=>c.tracks.length);
 if(!animations.some(c=>c.name==='Hover'))throw Error('Elemental hover animation missing');
 scene.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(scene,true);if(bounds.isEmpty())throw Error('Empty elemental');
 return {...g,scene,animations};
}
