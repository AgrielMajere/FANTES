import * as THREE from 'three';
const axes=[new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1)];
function perpendicular(a,b){
 const v=a.clone().addScaledVector(b,-a.dot(b));
 if(v.lengthSq()>1e-8)return v.normalize();
 const basis=axes.reduce((best,x)=>Math.abs(x.dot(b))<Math.abs(best.dot(b))?x:best,axes[0]);
 return basis.clone().addScaledVector(b,-basis.dot(b)).normalize();
}
export function weaponGripFrame({wrist,finger,elbow,forward,height,vertical=false,side='Right',off=.03}){
 const h=Number.isFinite(height)&&height>0?height:1.8;
 let along=finger?.clone().sub(wrist),length=along?.length()||0;
 if(!along||length<.005*h){
  along=elbow?wrist.clone().sub(elbow):new THREE.Vector3(side==='Right'?-1:1,0,0);length=0;
 }
 if(along.lengthSq()<1e-8)along.set(side==='Right'?-1:1,0,0);
 along.normalize();const fwd=forward.clone().normalize();
 if(fwd.lengthSq()<1e-8)fwd.set(0,0,1);
 let x,y;
 if(vertical){y=fwd;x=perpendicular(along,y);}else{x=along;y=perpendicular(fwd,x);}
 const z=new THREE.Vector3().crossVectors(x,y).normalize();y.crossVectors(z,x).normalize();
 const palm=side==='Right'?z.clone().negate():z.clone();
 const palmLength=length>0?THREE.MathUtils.clamp(length*.85,h*.023,h*.064):h*.047;
 const position=wrist.clone().addScaledVector(along,palmLength).addScaledVector(palm,off*h/1.8);
 return {position,quaternion:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)).normalize(),palmLength};
}
