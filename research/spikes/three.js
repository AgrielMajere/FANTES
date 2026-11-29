import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export async function run(canvas,report){
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(640,480,false);
  const scene=new THREE.Scene();scene.background=new THREE.Color('#333944');
  const camera=new THREE.PerspectiveCamera(45,4/3,0.1,100);camera.position.set(2,1.7,3);camera.lookAt(0,.8,0);
  scene.add(new THREE.HemisphereLight(0xffffff,0x555566,3));
  const gltf=await new GLTFLoader().loadAsync('/CesiumMan.glb');scene.add(gltf.scene);
  report.meshes=0;report.skeletons=0;
  gltf.scene.traverse(o=>{if(o.isMesh)report.meshes++;if(o.isSkinnedMesh)report.skeletons++;});
  report.animationClips=gltf.animations.length;
  if(!report.skeletons || !report.animationClips)throw Error('Missing skin/animation');
  const mixer=new THREE.AnimationMixer(gltf.scene);mixer.clipAction(gltf.animations[0]).play();
  const pose=()=>{const values=[];gltf.scene.traverse(o=>{if(o.isBone)values.push(o.position.toArray(),o.quaternion.toArray());});return JSON.stringify(values);};
  const initialPose=pose();
  for(let i=0;i<12;i++){mixer.update(1/30);renderer.render(scene,camera);}
  report.drawCalls=renderer.info.render.calls;
  report.skinAnimationChanged=pose()!==initialPose;
  if(!report.skinAnimationChanged)throw Error('Skin pose did not change');
  report.webglVersion=2;
  const gl=renderer.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info');
  report.renderer=debug?gl.getParameter(debug.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);
  renderer.setAnimationLoop(()=>{mixer.update(1/60);renderer.render(scene,camera);});
}
