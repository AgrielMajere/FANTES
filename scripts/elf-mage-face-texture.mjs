// Asset-specific front-projection restoration on the source UV atlas.
// Coordinates are from a direct textured orthographic render of the actual
// v2 GLB. Preserve geometry, UVs, hair and silhouette; refine the lower-face material locally.
// Hand-painted features are an authored refinement, not recovered detail.
import sharp from 'sharp';
import {createHash} from 'node:crypto';
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const g=(dx,dy,rx,ry)=>Math.exp(-.5*((dx/rx)**2+(dy/ry)**2));
// Smooth elliptical patch includes the baked nose, philtrum and mouth, not hair.
export function lowerFaceMask(x,y){
 const d=Math.hypot((x-300)/77,(y-382)/70);
 return smooth((1-d)/.32);
}
export function repairMageMaterialPixel(rgb,alpha,kind){
 alpha=clamp(alpha);if(!alpha)return Array.from(rgb);
 if(kind==='normal'){
  // Blend decoded tangent-space direction with a neutral tangent normal.
  // Preserve a small amount of original detail rather than amplifying JPEG noise.
  const a=.95*alpha,v=[(rgb[0]/127.5-1)*(1-a),(rgb[1]/127.5-1)*(1-a),(rgb[2]/127.5-1)*(1-a)+a],len=Math.hypot(...v)||1;
  return v.map(q=>Math.round(127.5*(clamp((q/len+1)/2)*2)));
 }
 if(kind==='orm'){
  const target=[255,176,0],strength=[.82,.85,.95];
  return Array.from(rgb,(q,i)=>Math.round(q+(target[i]-q)*alpha*strength[i]));
 }
 throw Error('Unknown facial material');
}
export function paintMageFace(rgb,x,y){
 const c=Array.from(rgb);
 const blend=(v,a)=>{a=clamp(a);for(let k=0;k<3;k++)c[k]=c[k]*(1-a)+v[k]*a;};
 for(const [cx,cy,sign] of [[246,282,1],[361,282,-1]]){
  const dx=x-cx,dy=y-cy;
  if(Math.abs(dx)>64||Math.abs(dy)>48)continue;
  // Broader, feathered replacement removes the baked ghost eyes.
  blend([201,159,142],.98*smooth((45-Math.abs(dx))/15)*smooth((23-Math.abs(dy))/9));
  blend([185,140,126],.38*g(dx,dy+7,25,8));
  const ey=dy-sign*dx*.065,half=7*Math.pow(Math.max(0,1-(dx/23)**2),.65);
  const edge=smooth((half-Math.abs(ey)+.6)/1.5)*smooth((23-Math.abs(dx)+.5)/1.5);
  blend([198,190,178],edge*.97);blend([177,167,157],edge*.28*smooth((-ey+2)/6));
  const ix=dx+sign*1.1,iy=ey+.55,iris=Math.hypot(ix,iy);
  blend([46,65,58],edge*smooth((7.3-iris+.4)/1.1));
  blend([73,96,77],edge*smooth((6.3-iris)/1.1)*smooth((iris-2.3)/1.4));
  blend([25,31,30],edge*smooth((2.9-iris+.4)/.8));
  blend([240,237,223],edge*g(ix+2,iy+2.4,1.35,1.15)*.92);
  blend([69,45,40],.90*Math.exp(-.5*((ey+half)/1.2)**2)*smooth((23-Math.abs(dx))/3));
  blend([136,91,79],.52*Math.exp(-.5*((ey-half)/1.5)**2)*smooth((23-Math.abs(dx))/4));
  const brow=dy+21+4*Math.max(0,1-(dx/27)**2);
  blend([203,162,145],.90*g(dx,dy+21,30,8));
  blend([111,86,76],.63*Math.exp(-.5*(brow/2.2)**2)*smooth((28-Math.abs(dx))/7));
 }
 // Replace the whole contaminated region before adding restrained features.
 const mask=lowerFaceMask(x,y),cheek=g(x-300,y-364,55,42),jaw=smooth((y-395)/55);
 const tone=[202+7*cheek-9*jaw,158+7*cheek-8*jaw,141+6*cheek-7*jaw];
 blend(tone,mask*.995);
 blend([183,141,126],mask*.19*(g(x-281,y-355,7,15)+g(x-319,y-355,7,15)));
 blend([222,181,163],mask*.27*g(x-300,y-343,7,20));
 blend([161,116,102],mask*.30*(g(x-289,y-366,5,3)+g(x-311,y-366,5,3)));
 blend([116,77,67],mask*.77*(g(x-290,y-368,2.7,1.6)+g(x-310,y-368,2.7,1.6)));
 blend([185,136,122],mask*.20*g(x-300,y-382,4,7));
 const dx=x-300,dy=y-405,shape=smooth((25-Math.abs(dx))/6),mid=1.5*Math.cos(dx/5)*Math.exp(-((dx/13)**2));
 blend([165,107,101],mask*.62*shape*Math.exp(-.5*((dy+2.8-mid)/3)**2));
 blend([181,120,113],mask*.64*shape*Math.exp(-.5*((dy-4.1)/3)**2));
 blend([118,74,71],mask*.77*shape*Math.exp(-.5*((dy-mid)/1.05)**2));
 blend([220,158,143],mask*.31*shape*g(dx,dy-4.2,12,1.5));
 return c.map(v=>Math.max(0,Math.min(255,Math.round(v))));
}

const sha=b=>createHash('sha256').update(b).digest('hex');
async function refineMaterialMap(texture,mask,W,H,kind){
 const source=Buffer.from(texture.getImage()),size=texture.getSize();
 if(!size||size.length!==2)throw Error('Missing mage '+kind+' dimensions');
 const [width,height]=size;
 const {data,info}=await sharp(source).removeAlpha().raw().toBuffer({resolveWithObject:true});
 if(info.channels!==3||info.width!==width||info.height!==height)throw Error('Unexpected '+kind+' map');
 // Transfer the mask in normalized UV space, using the exact same rasterized
 // face triangle coverage as the diffuse. No edits to unrelated texels.
 const target=new Uint8Array(width*height);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const a=mask[y*W+x];if(!a)continue;
  const ix=Math.min(width-1,Math.round(x*(width-1)/(W-1))),iy=Math.min(height-1,Math.round(y*(height-1)/(H-1))),i=iy*width+ix;
  target[i]=Math.max(target[i],a);
 }
 let changed=0,covered=0;
 for(let i=0;i<target.length;i++){
  if(!target[i])continue;covered++;
  const at=i*3,old=Array.from(data.subarray(at,at+3)),v=repairMageMaterialPixel(old,target[i]/255,kind);
  if(v.some((q,k)=>q!==old[k])){data.set(v,at);changed++;}
 }
 if(changed<100)throw Error('Insufficient '+kind+' correction: '+changed);
 const output=await sharp(data,{raw:{width,height,channels:3}}).png({compressionLevel:9}).toBuffer();
 texture.setImage(output).setMimeType('image/png');
 return {size,covered,changed,sourceHash:sha(source),outputHash:sha(output),bytes:output.length};
}
export async function refineMageFaceTexture(doc,node){
 const prim=node.getMesh().listPrimitives()[0],mat=prim.getMaterial(),base=mat?.getBaseColorTexture();
 if(!base||!base.getImage()||base.getSize()?.join('x')!=='2048x2048')throw Error('Unexpected original mage diffuse');
 const input=Buffer.from(base.getImage()),normal=mat.getNormalTexture(),orm=mat.getMetallicRoughnessTexture();
 if(!normal?.getImage()||!orm?.getImage()||normal===orm||normal===base||orm===base)throw Error('Unexpected mage material maps');
 const {data,info}=await sharp(input).resize(4096,4096,{kernel:'lanczos3'}).sharpen({sigma:1.25,m1:.5,m2:1.5,x1:3,y2:8,y3:8}).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
 if(info.channels!==3)throw Error('Mage diffuse must be RGB');
 const P=prim.getAttribute('POSITION').getArray(),N=prim.getAttribute('NORMAL').getArray(),UV=prim.getAttribute('TEXCOORD_0').getArray(),I=prim.getIndices().getArray();
 const W=info.width,H=info.height,touched=new Uint8Array(W*H),materialMask=new Uint8Array(W*H);let painted=0,triangles=0,lowerFacePixels=0;
 for(let i=0;i<I.length;i+=3){
  const ids=[I[i],I[i+1],I[i+2]],p=ids.map(j=>Array.from(P.subarray(j*3,j*3+3)));
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),zs=p.map(q=>q[2]);
  if(Math.max(...ys)<.645||Math.min(...ys)>.82||Math.max(...xs)<-.045||Math.min(...xs)>.11||Math.max(...zs)<.045||ids.reduce((s,j)=>s+N[j*3+2],0)/3<.18)continue;
  const [a,b,c]=ids.map(j=>[UV[j*2]*(W-1),UV[j*2+1]*(H-1)]);
  const vx=b[0]-a[0],vy=b[1]-a[1],wx=c[0]-a[0],wy=c[1]-a[1],det=vx*wy-vy*wx;
  if(Math.abs(det)<1e-8)continue;
  triangles++;
  const loX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),hiX=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0])));
  const loY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),hiY=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));
  for(let yy=loY;yy<=hiY;yy++)for(let xx=loX;xx<=hiX;xx++){
   const X=xx-a[0],Y=yy-a[1],u=(X*wy-Y*wx)/det,t=(vx*Y-vy*X)/det,r=1-u-t;
   if(r<0||u<0||t<0||r*p[0][2]+u*p[1][2]+t*p[2][2]<=.045)continue;
   const ix=yy*W+xx;if(touched[ix])continue;touched[ix]=1;
   const x=(r*p[0][0]+u*p[1][0]+t*p[2][0]-.025)*1550+300,y=(.75-r*p[0][1]-u*p[1][1]-t*p[2][1])*1550+300;
   const alpha=lowerFaceMask(x,y);if(alpha>0){materialMask[ix]=Math.round(alpha*255);lowerFacePixels++;}
   const at=ix*3,old=[data[at],data[at+1],data[at+2]],v=paintMageFace(old,x,y);
   if(v.some((q,k)=>q!==old[k])){data.set(v,at);painted++;}
  }
 }
 if(painted<10000||triangles<30)throw Error('Insufficient actual face UV coverage: '+painted+'/'+triangles);
 const output=await sharp(data,{raw:{width:W,height:H,channels:3}}).png({compressionLevel:9}).toBuffer();
 base.setImage(output).setMimeType('image/png');
 if(lowerFacePixels<1000)throw Error('Insufficient lower-face UV mask');
 const normalRepair=await refineMaterialMap(normal,materialMask,W,H,'normal'),ormRepair=await refineMaterialMap(orm,materialMask,W,H,'orm');
 return {sourceSize:[2048,2048],outputSize:[W,H],painted,triangles,lowerFacePixels,sourceHash:sha(input),outputHash:sha(output),normalHash:normalRepair.outputHash,ormHash:ormRepair.outputHash,normalRepair,ormRepair,bytes:output.length};
}
