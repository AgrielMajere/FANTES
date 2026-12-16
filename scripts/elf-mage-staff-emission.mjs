// Derive the spell source from the actual rigid staff surface. The supplied
// points must be in the same rest-world coordinate frame as the wrist.
export function staffEmissionPoint(points,wrist,band=.075){
 if(!Array.isArray(points)||points.length===0||!wrist||wrist.length!==3||!wrist.every(Number.isFinite)||!(band>0))throw Error('Invalid staff emission geometry');
 if(points.some(p=>p.length!==3||!p.every(Number.isFinite)))throw Error('Nonfinite staff geometry');
 const top=Math.max(...points.map(p=>p[1]));
 const cap=points.filter(p=>p[1]>=top-band);
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(const p of cap)for(let k=0;k<3;k++){min[k]=Math.min(min[k],p[k]);max[k]=Math.max(max[k],p[k]);}
 const center=min.map((v,i)=>(v+max[i])/2),offset=center.map((v,i)=>v-wrist[i]);
 return {point:center,offset,count:cap.length,top,band,min,max};
}
