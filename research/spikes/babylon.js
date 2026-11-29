import {Engine,Scene,ArcRotateCamera,Vector3,HemisphericLight,ImportMeshAsync,SceneInstrumentation} from '@babylonjs/core';
import '@babylonjs/loaders/glTF/2.0';
export async function run(canvas,report){
  const renderer = new Engine(canvas,true,{preserveDrawingBuffer:true});
  const scene = new Scene(renderer);
  const instrumentation = new SceneInstrumentation(scene);
  new ArcRotateCamera('camera',Math.PI/2,Math.PI/2.7,3.5,new Vector3(0,0.9,0),scene);
  new HemisphericLight('light',new Vector3(0,1,0),scene);
  const asset = await ImportMeshAsync('/CesiumMan.glb',scene);
  report.meshes = asset.meshes.filter(m=>m.getTotalVertices()>0).length;
  report.skeletons = asset.skeletons.length;
  report.animationClips = asset.animationGroups.length;
  if (!report.skeletons || !report.animationClips) throw Error('Missing skin/animation');
  const animation = asset.animationGroups[0]; animation.start(true);
  await scene.whenReadyAsync();
  animation.goToFrame(0);scene.render();
  const pose=()=>JSON.stringify(asset.skeletons[0].bones.map(b=>b.getLocalMatrix().asArray()));
  const initialPose=pose();
  for(let i=0;i<12;i++){animation.goToFrame(i*2);scene.render();}
  report.skinAnimationChanged=pose()!==initialPose;
  if(!report.skinAnimationChanged)throw Error('Skin pose did not change');
  report.drawCalls = instrumentation.drawCallsCounter.current;
  report.webglVersion = renderer.webGLVersion;
  report.renderer = renderer.getGlInfo();
  renderer.runRenderLoop(()=>scene.render());
}
