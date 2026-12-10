// Local cutaway on world-space fragments, keeping physical collision unchanged.
// Shared uniforms also work for batched geometry; no per-frame material traversal.
export function installTownOcclusion(materials,cut){
  for(const m of new Set(materials)){
    if(!m?.isMeshStandardMaterial||m.userData.fantesTownCut)continue;
    m.userData.fantesTownCut=true;
    const prev=m.onBeforeCompile,cache=m.customProgramCacheKey();
    m.onBeforeCompile=function(shader,renderer){
      prev.call(this,shader,renderer);
      shader.uniforms.uTownCam=cut.cam;shader.uniforms.uTownHero=cut.hero;shader.uniforms.uTownCutActive=cut.active;
      shader.vertexShader='varying vec3 vTownWorld;\n'+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 townP=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\n townP=instanceMatrix*townP;\n#endif\n vTownWorld=(modelMatrix*townP).xyz;');
      shader.fragmentShader='varying vec3 vTownWorld; uniform vec3 uTownCam; uniform vec3 uTownHero; uniform float uTownCutActive;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if(uTownCutActive>0.5 && vTownWorld.y>uTownHero.y-0.55){
          vec3 ab=uTownHero-uTownCam; float t=dot(vTownWorld-uTownCam,ab)/max(dot(ab,ab),0.001);
          if(t>0.03 && t<0.995){
            float d=length(vTownWorld-(uTownCam+ab*t));
            float r=mix(0.9,2.7,t);
            float edge=smoothstep(r-0.5,r+0.45,d);
            vec2 px=mod(floor(gl_FragCoord.xy),4.0);
            float threshold=mod(px.x*3.0+px.y*5.0,16.0)/16.0;
            if(edge<threshold || edge<0.02)discard;
          }
        }`);
    };
    m.customProgramCacheKey=()=>cache+'|fantes-town-cut-v1';m.needsUpdate=true;
  }
}
export function interactionProxyBounds(size,center,door,minY){
  // Buildings use a real entrance-sized interaction target; small props keep their own bounds.
  if(door&&Number.isFinite(door.x)&&Number.isFinite(door.z)&&Math.max(size.x,size.y,size.z)>5){
    return {size:[2.1,2.8,1.7],center:[door.x, minY+1.4, door.z],entrance:true};
  }
  return {size:[size.x,size.y,size.z],center:[center.x,center.y,center.z],entrance:false};
}
