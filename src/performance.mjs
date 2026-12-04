// Frame timing uses actual wall time, not the clamped simulation step.
export const frameDelta=seconds=>Math.max(0,Math.min(.05,Number.isFinite(seconds)?seconds:0));
export const fpsFromWindow=(frames,seconds)=>seconds>0?frames/seconds:0;
export function nextQuality(current,fps,windows){return fps<30&&windows>=2?({high:'medium',medium:'low'}[current]||current):current;}
export function pixelRatio(device,width,height,limit){return Math.max(.5,Math.min(device||1,limit,Math.sqrt(2073600/Math.max(1,width*height))));}
