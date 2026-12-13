// Source meshes and texture maps remain intact. Only cloned materials are modified.
export const REVIEW_PALETTES=Object.freeze({
 beetle:{base:[.022,.016,.011],highlight:[.11,.075,.038],texture:[.55,.43,.32],roughness:.43,metalness:.08},
 infernal:{base:[.072,.023,.018],highlight:[.42,.13,.072],texture:[.85,.49,.38],roughness:.76,metalness:.02}
});
export function paletteRGB(id,r,g,b,textured=false){
 const p=REVIEW_PALETTES[id];if(!p)return [r,g,b];
 if(textured)return [r*p.texture[0],g*p.texture[1],b*p.texture[2]];
 const l=Math.min(1,Math.max(0,.2126*r+.7152*g+.0722*b)),t=Math.pow(l,.75);return p.base.map((v,i)=>v+(p.highlight[i]-v)*t);
}
export function applyReviewPalette(m,id){
 const p=REVIEW_PALETTES[id];if(!p||!m?.color)return false;
 const c=m.color;const rgb=paletteRGB(id,c.r,c.g,c.b,!!m.map);c.setRGB(...rgb);
 if(Number.isFinite(m.roughness))m.roughness=p.roughness;
 if(Number.isFinite(m.metalness))m.metalness=p.metalness;
 m.userData={...m.userData,reviewPalette:id};m.needsUpdate=true;return true;
}
