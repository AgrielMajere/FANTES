export const AZIMUTH=Math.PI/4,ELEVATION=55*Math.PI/180,DEFAULT_DISTANCE=30,MIN_DISTANCE=19,MAX_DISTANCE=47;
export const clampZoom=d=>Math.max(MIN_DISTANCE,Math.min(MAX_DISTANCE,Number.isFinite(d)?d:DEFAULT_DISTANCE));
export function cameraOffset(d){d=clampZoom(d);return [Math.sin(AZIMUTH)*Math.cos(ELEVATION)*d,Math.sin(ELEVATION)*d,Math.cos(AZIMUTH)*Math.cos(ELEVATION)*d];}
export function screenMovement(x,z){const c=Math.cos(AZIMUTH),s=Math.sin(AZIMUTH);return [x*c+z*s,-x*s+z*c];}
export function cameraFov(a){return a<1?Math.min(65,2*Math.atan(Math.tan(35*Math.PI/360)/Math.max(.5,a))*180/Math.PI):35;}
