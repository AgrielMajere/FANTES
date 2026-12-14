import {Float32BufferAttribute} from 'three';

export const TILT_WEREWOLF_ID='sketchfab-curated:ad1288ecf1e54e86a39f487eed4b38f7:model';
export function isTiltWerewolf(m){return m.id===TILT_WEREWOLF_ID||m.aliases?.includes(TILT_WEREWOLF_ID);}
export function furTone(r,g,b){
 const lum=Math.max(0,Math.min(1,.2126*r+.7152*g+.0722*b)),t=Math.pow(lum,.82);
 return [.028+.43*t,.023+.36*t,.019+.29*t];
}
// Tilt Brush uses per-vertex paint and alpha, not conventional fur materials.
// Change RGB only; keep brush opacity, topology, UVs, maps and source archive intact.
export function recolorTiltWerewolf(root){
 const seen=new Set();let meshes=0,vertices=0;
 root.traverse(m=>{
  if(!m.isMesh||!m.geometry?.attributes.color)return;
  meshes++;const geo=m.geometry;if(seen.has(geo))return;seen.add(geo);
  const color=geo.attributes.color;
  if(color.itemSize!==3&&color.itemSize!==4)throw Error('Unexpected brush color layout');
  const data=new Float32Array(color.count*color.itemSize);
  for(let i=0;i<color.count;i++){
   const rgb=furTone(color.getX(i),color.getY(i),color.getZ(i)),o=i*color.itemSize;
   data.set(rgb,o);if(color.itemSize===4)data[o+3]=color.getW(i);
  }
  geo.setAttribute('color',new Float32BufferAttribute(data,color.itemSize));
  vertices+=color.count;
 });
 if(!meshes||!vertices)throw Error('No source brush colors found');
 return {meshes,vertices};
}
