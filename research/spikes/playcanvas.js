import * as pc from 'playcanvas';
export async function run(canvas,report){
  const app=new pc.Application(canvas,{graphicsDeviceOptions:{deviceTypes:['webgl2'],preserveDrawingBuffer:true}});
  app.setCanvasResolution(pc.RESOLUTION_FIXED,640,480);app.start();
  const camera=new pc.Entity('camera');camera.addComponent('camera',{clearColor:new pc.Color(.2,.23,.28)});
  camera.setPosition(2,1.7,3);camera.lookAt(0,.8,0);app.root.addChild(camera);
  app.scene.ambientLight=new pc.Color(.8,.8,.8);
  const asset=await new Promise((resolve,reject)=>app.assets.loadFromUrl('/CesiumMan.glb','container',(err,a)=>err?reject(err):resolve(a)));
  const model=asset.resource.instantiateRenderEntity();app.root.addChild(model);
  report.meshes=model.findComponents('render').reduce((n,c)=>n+c.meshInstances.length,0);
  report.skeletons=model.findComponents('render').reduce((n,c)=>n+c.meshInstances.filter(m=>m.skinInstance).length,0);
  const animations=asset.resource.animations;report.animationClips=animations.length;
  if(!report.skeletons || !report.animationClips)throw Error('Missing skin/animation');
  model.addComponent('anim',{activate:true});
  model.anim.assignAnimation('Run',animations[0].resource);
  const pose=()=>JSON.stringify(model.findComponents('render').flatMap(c=>c.meshInstances.flatMap(m=>m.skinInstance?.bones?.map(b=>[b.getLocalPosition().toString(),b.getLocalRotation().toString()]) || [])));
  const initialPose=pose();
  await new Promise(resolve=>{let n=0;app.on('update',()=>{if(++n===12)resolve();});});
  report.webglVersion=app.graphicsDevice.isWebGL2?2:null;
  report.skinAnimationChanged=pose()!==initialPose;
  if(!report.skinAnimationChanged)throw Error('Skin pose did not change');
  report.drawCalls=app.stats.drawCalls.total;
  report.renderer=app.graphicsDevice.unmaskedRenderer;
}
