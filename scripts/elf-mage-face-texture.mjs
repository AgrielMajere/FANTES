// Asset-specific front-projection restoration on the source UV atlas.
// Coordinates are from a direct textured orthographic render of the actual
// v2 GLB. Keep geometry, UVs, hair, silhouette, normal and ORM unchanged.
// Hand-painted features are an authored refinement, not recovered detail.
import sharp from 'sharp';
import {createHash} from 'node:crypto';
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const g=(dx,dy,rx,ry)=>Math.exp(-.5*((dx/rx)**2+(dy/ry)**2));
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
 // Replace the original compressed nose/lip smears, not just overlay marks.
 blend([203,161,143],.99*smooth((43-Math.abs(x-300))/15)*smooth((28-Math.abs(y-366))/10));
 blend([181,137,123],.32*g(x-283,y-354,5,14)+.32*g(x-317,y-354,5,14));
 blend([230,189,169],.38*g(x-300,y-344,6,21)+.18*g(x-300,y-360,9,5));
 blend([152,104,91],.42*(g(x-289,y-366,5.5,3.7)+g(x-311,y-366,5.5,3.7)));
 blend([115,76,65],.8*(g(x-290,y-368,3.1,1.55)+g(x-310,y-368,3.1,1.55)));
 blend([195,148,134],.35*g(x-300,y-382,3.5,8));
 const dx=x-300,dy=y-405,shape=smooth((25-Math.abs(dx))/6),mid=1.5*Math.cos(dx/5)*Math.exp(-((dx/13)**2));
 blend([203,160,143],.99*smooth((46-Math.abs(dx))/14)*smooth((23-Math.abs(dy))/10));
 blend([164,101,94],.71*shape*Math.exp(-.5*((dy+2.8-mid)/3)**2));
 blend([181,116,107],.74*shape*Math.exp(-.5*((dy-4.1)/3)**2));
 blend([119,74,69],.83*shape*Math.exp(-.5*((dy-mid)/1.05)**2));
 blend([223,158,141],.42*shape*g(dx,dy-4.2,12,1.5));
 blend([155,101,91],.35*(g(dx-24,dy,2,2)+g(dx+24,dy,2,2)));
 return c.map(v=>Math.max(0,Math.min(255,Math.round(v))));
}

const sha=b=>createHash('sha256').update(b).digest('hex');
export async function refineMageFaceTexture(doc,node){
 const prim=node.getMesh().listPrimitives()[0],mat=prim.getMaterial(),base=mat?.getBaseColorTexture();
 if(!base||!base.getImage()||base.getSize()?.join('x')!=='2048x2048')throw Error('Unexpected original mage diffuse');
 const input=Buffer.from(base.getImage()),normal=mat.getNormalTexture(),orm=mat.getMetallicRoughnessTexture(),normalHash=sha(normal.getImage()),ormHash=sha(orm.getImage());
 const {data,info}=await sharp(input).resize(4096,4096,{kernel:'lanczos3'}).sharpen({sigma:1.25,m1:.5,m2:1.5,x1:3,y2:8,y3:8}).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
 if(info.channels!==3)throw Error('Mage diffuse must be RGB');
 const P=prim.getAttribute('POSITION').getArray(),N=prim.getAttribute('NORMAL').getArray(),UV=prim.getAttribute('TEXCOORD_0').getArray(),I=prim.getIndices().getArray();
 const W=info.width,H=info.height,touched=new Uint8Array(W*H);let painted=0,triangles=0;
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
   const at=ix*3,old=[data[at],data[at+1],data[at+2]],v=paintMageFace(old,x,y);
   if(v.some((q,k)=>q!==old[k])){data.set(v,at);painted++;}
  }
 }
 if(painted<10000||triangles<30)throw Error('Insufficient actual face UV coverage: '+painted+'/'+triangles);
 const output=await sharp(data,{raw:{width:W,height:H,channels:3}}).png({compressionLevel:9}).toBuffer();
 base.setImage(output).setMimeType('image/png');
 if(sha(normal.getImage())!==normalHash||sha(orm.getImage())!==ormHash)throw Error('Mage normal/ORM changed');
 return {sourceSize:[2048,2048],outputSize:[W,H],painted,triangles,sourceHash:sha(input),outputHash:sha(output),normalHash,ormHash,bytes:output.length};
}
