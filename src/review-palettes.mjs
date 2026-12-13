// Source meshes and texture maps remain intact. Only cloned materials are modified.
export const REVIEW_PALETTES=Object.freeze({
 beetle:{base:[.022,.016,.011],highlight:[.11,.075,.038],texture:[.55,.43,.32],roughness:.43,metalness:.08},
 infernal:{base:[.072,.023,.018],highlight:[.42,.13,.072],texture:[.85,.49,.38],roughness:.76,metalness:.02},
 elf_warrior:{base:[.13,.12,.10],highlight:[.66,.68,.59],texture:[.93,.98,.90],roughness:.61,metalness:.08},
 jungle_king:{base:[.085,.047,.024],highlight:[.55,.36,.18],texture:[.98,.83,.64],roughness:.75,metalness:.02},
 werewolf_fur:{base:[.043,.035,.03],highlight:[.45,.37,.29],texture:[.92,.84,.76],roughness:.92,metalness:0}
});
export function paletteRGB(id,r,g,b,textured=false){
 const p=REVIEW_PALETTES[id];if(!p)return [r,g,b];
 if(textured)return [r*p.texture[0],g*p.texture[1],b*p.texture[2]];
 // For color-bearing source materials retain their existing hue on these two figures.
 if((id==='elf_warrior'||id==='jungle_king'||id==='werewolf_fur')&&Math.max(r,g,b)-Math.min(r,g,b)>.08)return [r*p.texture[0],g*p.texture[1],b*p.texture[2]];
 const l=Math.min(1,Math.max(0,.2126*r+.7152*g+.0722*b)),t=Math.pow(l,.75);return p.base.map((v,i)=>v+(p.highlight[i]-v)*t);
}
export function applyReviewPalette(m,id){
 const p=REVIEW_PALETTES[id];if(!p||!m?.color)return false;
 const c=m.color;const rgb=paletteRGB(id,c.r,c.g,c.b,!!m.map);c.setRGB(...rgb);
 if(Number.isFinite(m.roughness))m.roughness=p.roughness;
 if(Number.isFinite(m.metalness))m.metalness=p.metalness;
 m.userData={...m.userData,reviewPalette:id};m.needsUpdate=true;return true;
}
