(()=>{var fp=Object.defineProperty;var hp=(a,e,t)=>e in a?fp(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var Bn=(a,e,t)=>hp(a,typeof e!="symbol"?e+"":e,t);function nc(a,e){let t=new URL("./world.html",a);return t.searchParams.set("hero",e),t.href}var If=new Set(["bones","gen_berserker","gen_berserker2","nm_anime_girl","nm_catboy","nm_catfig","nm_mx_ch09"]);var Rf=new Set(["man","nm_bishop","nm_bunnygirl","nm_chiya","nm_dwarf_adv","nm_foxgirl","nm_kobold","nm_kobold2","nm_lich","nm_mx_arissa","nm_mx_brute","nm_mx_ch05","nm_mx_ch30","nm_mx_eve","nm_mx_ganfaul","nm_mx_goblin","nm_mx_heraklios","nm_mx_kachujin","nm_mx_maria","nm_mx_medea","nm_mx_nightshade","nm_mx_paladin","nm_mx_parasite","nm_mx_pirate","nm_mx_prisoner","nm_mx_skelzombie","nm_mx_survivor","nm_mx_uriel","nm_oldwizard","nm_priest","nm_rabbitman","nm_wolfgirl","woman","nm_dwarf"]);var up=Object.freeze({nm_mx_maria:{legacy:"nm_mx_maria_w",gear:{right:{type:"sword"}}},nm_mx_paladin:{legacy:"nm_mx_paladin_w",gear:{right:{type:"sword"},left:{type:"shield"}}}}),pp=Object.fromEntries(Object.entries(up).map(([a,e])=>[e.legacy,a])),mp=a=>pp[a]||a,os=a=>a.filter(e=>mp(e.id)===e.id&&!If.has(e.id)&&!Rf.has(e.id));var aa={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ra={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,Cf=1,bp=2;var $h=1,_p=2,qn=3,Cn=0,Wt=1,Pt=2,vi=0,Da=1,Zi=2,Pf=3,kf=4,xp=5,Yi=100,yp=101,vp=102,wp=103,Mp=104,Sp=200,Ep=201,Tp=202,Ap=203,Bc=204,zc=205,Ip=206,Rp=207,Cp=208,Pp=209,kp=210,Lp=211,Dp=212,Np=213,Up=214,Hc=0,Vc=1,Gc=2,Fa=3,Wc=4,Xc=5,qc=6,jc=7,Jh=0,Op=1,Fp=2,wi=0,Bp=1,zp=2,Hp=3,sd=4,Vp=5,Gp=6,Wp=7,Lf="attached",Xp="detached",Qh=300,Ba=301,za=302,Yc=303,Kc=304,ko=306,Zn=1e3,jn=1001,Rr=1002,Ft=1003,od=1004;var Ra=1005;var Gt=1006,Mr=1007;var Rn=1008;var $n=1009,eu=1010,tu=1011,Cr=1012,cd=1013,$i=1014,vn=1015,Gr=1016,ld=1017,dd=1018,Ha=1020,nu=35902,iu=1021,au=1022,rn=1023,ru=1024,su=1025,Na=1026,Va=1027,fd=1028,hd=1029,ou=1030,ud=1031;var pd=1033,Hs=33776,Vs=33777,Gs=33778,Ws=33779,Zc=35840,$c=35841,Jc=35842,Qc=35843,el=36196,tl=37492,nl=37496,il=37808,al=37809,rl=37810,sl=37811,ol=37812,cl=37813,ll=37814,dl=37815,fl=37816,hl=37817,ul=37818,pl=37819,ml=37820,gl=37821,Xs=36492,bl=36494,_l=36495,cu=36283,xl=36284,yl=36285,vl=36286,md=2200,Lo=2201,qp=2202,Ga=2300,Wa=2301,ic=2302,Ca=2400,Pa=2401,qs=2402,gd=2500,jp=2501,lu=0,Do=1,Wr=2,Yp=3200,Kp=3201;var du=0,Zp=1,In="",xt="srgb",Bt="srgb-linear",No="linear",ot="srgb";var da=7680;var Df=519,$p=512,Jp=513,Qp=514,fu=515,em=516,tm=517,nm=518,im=519,wl=35044;var Nf="300 es",Yn=2e3,js=2001,Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,Sr=Math.PI/180,Xa=180/Math.PI;function sn(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[a&255]+Ut[a>>8&255]+Ut[a>>16&255]+Ut[a>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function vt(a,e,t){return Math.max(e,Math.min(t,a))}function bd(a,e){return(a%e+e)%e}function am(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function rm(a,e,t){return a!==e?(t-a)/(e-a):0}function Er(a,e,t){return(1-t)*a+t*e}function sm(a,e,t,n){return Er(a,e,1-Math.exp(-t*n))}function om(a,e=1){return e-Math.abs(bd(a,e*2)-e)}function cm(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function lm(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function dm(a,e){return a+Math.floor(Math.random()*(e-a+1))}function fm(a,e){return a+Math.random()*(e-a)}function hm(a){return a*(.5-Math.random())}function um(a){a!==void 0&&(Uf=a);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(a){return a*Sr}function mm(a){return a*Xa}function gm(a){return(a&a-1)===0&&a!==0}function bm(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function _m(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function xm(a,e,t,n,i){let r=Math.cos,s=Math.sin,o=r(t/2),c=s(t/2),l=r((e+n)/2),d=s((e+n)/2),f=r((e-n)/2),h=s((e-n)/2),p=r((n-e)/2),g=s((n-e)/2);switch(i){case"XYX":a.set(o*d,c*f,c*h,o*l);break;case"YZY":a.set(c*h,o*d,c*f,o*l);break;case"ZXZ":a.set(c*f,c*h,o*d,o*l);break;case"XZX":a.set(o*d,c*g,c*p,o*l);break;case"YXY":a.set(c*p,o*d,c*g,o*l);break;case"ZYZ":a.set(c*g,c*p,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function st(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}var Uo={DEG2RAD:Sr,RAD2DEG:Xa,generateUUID:sn,clamp:vt,euclideanModulo:bd,mapLinear:am,inverseLerp:rm,lerp:Er,damp:sm,pingpong:om,smoothstep:cm,smootherstep:lm,randInt:dm,randFloat:fm,randFloatSpread:hm,seededRandom:um,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:bm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:xm,normalize:st,denormalize:yn},te=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class a{constructor(e,t,n,i,r,s,o,c,l){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,c,l)}set(e,t,n,i,r,s,o,c,l){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[3],c=n[6],l=n[1],d=n[4],f=n[7],h=n[2],p=n[5],g=n[8],x=i[0],m=i[3],u=i[6],_=i[1],y=i[4],b=i[7],R=i[2],A=i[5],I=i[8];return r[0]=s*x+o*_+c*R,r[3]=s*m+o*y+c*A,r[6]=s*u+o*b+c*I,r[1]=l*x+d*_+f*R,r[4]=l*m+d*y+f*A,r[7]=l*u+d*b+f*I,r[2]=h*x+p*_+g*R,r[5]=h*m+p*y+g*A,r[8]=h*u+p*b+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-n*r*d+n*o*c+i*r*l-i*s*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*s-o*l,h=o*c-d*r,p=l*r-s*c,g=t*f+n*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(i*l-d*n)*x,e[2]=(o*n-i*s)*x,e[3]=h*x,e[4]=(d*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*s+l*o)+s+e,-i*l,i*c,-i*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new We;function hu(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Pr(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ym(){let a=Pr("canvas");return a.style.display="block",a}var Of={};function vr(a){a in Of||(Of[a]=!0,console.warn(a))}function vm(a,e,t){return new Promise(function(n,i){function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wm(a){let e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mm(a){let e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ze={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(a.r=Kn(a.r),a.g=Kn(a.g),a.b=Kn(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(a.r=Ua(a.r),a.g=Ua(a.g),a.b=Ua(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===In?No:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Kn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ua(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Ff=[.64,.33,.3,.6,.15,.06],Bf=[.2126,.7152,.0722],zf=[.3127,.329],Hf=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[Bt]:{primaries:Ff,whitePoint:zf,transfer:No,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:Bf,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:Ff,whitePoint:zf,transfer:ot,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:Bf,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}});var fa,Ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fa===void 0&&(fa=Pr("canvas")),fa.width=e.width,fa.height=e.height;let n=fa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Kn(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(rc(i[s].image)):r.push(rc(i[s]))}else r=rc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(a){return typeof HTMLImageElement!="undefined"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&a instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&a instanceof ImageBitmap?Ml.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Em=0,It=class a extends Pn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=jn,i=jn,r=Gt,s=Rn,o=rn,c=$n,l=a.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=sn(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Qh;It.DEFAULT_ANISOTROPY=1;var tt=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],d=c[4],f=c[8],h=c[1],p=c[5],g=c[9],x=c[2],m=c[6],u=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(p+1)/2,R=(u+1)/2,A=(d+h)/4,I=(f+x)/4,P=(g+m)/4;return y>b&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=I/n):b>R?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=I/r,i=P/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-d)*(h-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(h-d)/_,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Pn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ys(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qe=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let c=n[i+0],l=n[i+1],d=n[i+2],f=n[i+3],h=r[s+0],p=r[s+1],g=r[s+2],x=r[s+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==h||l!==p||d!==g){let m=1-o,u=c*h+l*p+d*g+f*x,_=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,u*_);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let b=o*_;if(c=c*m+h*b,l=l*m+p*b,d=d*m+g*b,f=f*m+x*b,m===1-o){let R=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=R,l*=R,d*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,s){let o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],f=r[s],h=r[s+1],p=r[s+2],g=r[s+3];return e[t]=o*g+d*f+c*p-l*h,e[t+1]=c*g+d*h+l*f-o*p,e[t+2]=l*g+d*p+o*h-c*f,e[t+3]=d*g-o*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),f=o(r/2),h=c(n/2),p=c(i/2),g=c(r/2);switch(s){case"XYZ":this._x=h*d*f+l*p*g,this._y=l*p*f-h*d*g,this._z=l*d*g+h*p*f,this._w=l*d*f-h*p*g;break;case"YXZ":this._x=h*d*f+l*p*g,this._y=l*p*f-h*d*g,this._z=l*d*g-h*p*f,this._w=l*d*f+h*p*g;break;case"ZXY":this._x=h*d*f-l*p*g,this._y=l*p*f+h*d*g,this._z=l*d*g+h*p*f,this._w=l*d*f-h*p*g;break;case"ZYX":this._x=h*d*f-l*p*g,this._y=l*p*f+h*d*g,this._z=l*d*g-h*p*f,this._w=l*d*f+h*p*g;break;case"YZX":this._x=h*d*f+l*p*g,this._y=l*p*f+h*d*g,this._z=l*d*g-h*p*f,this._w=l*d*f-h*p*g;break;case"XZY":this._x=h*d*f-l*p*g,this._y=l*p*f-h*d*g,this._z=l*d*g+h*p*f,this._w=l*d*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(s-i)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(d-c)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(c+d)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(s-i)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+s*o+i*l-r*c,this._y=i*d+s*c+r*o-n*l,this._z=r*d+s*l+n*c-i*o,this._w=s*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,o),f=Math.sin((1-t)*d)/l,h=Math.sin(t*d)/l;return this._w=s*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*i-o*n),d=2*(o*t-r*i),f=2*(r*n-s*t);return this.x=t+c*l+s*f-o*d,this.y=n+c*d+o*l-r*f,this.z=i+c*f+r*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*s-n*c,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new T,Gf=new Qe,kt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,gn):gn.fromBufferAttribute(r,s),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cs.copy(n.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),ls.subVectors(this.max,dr),ha.subVectors(e.a,dr),ua.subVectors(e.b,dr),pa.subVectors(e.c,dr),ui.subVectors(ua,ha),pi.subVectors(pa,ua),Hi.subVectors(ha,pa);let t=[0,-ui.z,ui.y,0,-pi.z,pi.y,0,-Hi.z,Hi.y,ui.z,0,-ui.x,pi.z,0,-pi.x,Hi.z,0,-Hi.x,-ui.y,ui.x,0,-pi.y,pi.x,0,-Hi.y,Hi.x,0];return!oc(t,ha,ua,pa,ls)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,ha,ua,pa,ls))?!1:(ds.crossVectors(ui,pi),t=[ds.x,ds.y,ds.z],oc(t,ha,ua,pa,ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new T,new T,new T,new T,new T,new T,new T,new T],gn=new T,cs=new kt,ha=new T,ua=new T,pa=new T,ui=new T,pi=new T,Hi=new T,dr=new T,ls=new T,ds=new T,Vi=new T;function oc(a,e,t,n,i){for(let r=0,s=a.length-3;r<=s;r+=3){Vi.fromArray(a,r);let o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),c=e.dot(Vi),l=t.dot(Vi),d=n.dot(Vi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Tm=new kt,fr=new T,cc=new T,Qt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(cc)),this.expandByPoint(fr.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new T,lc=new T,fs=new T,mi=new T,dc=new T,hs=new T,fc=new T,Si=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lc.copy(e).add(t).multiplyScalar(.5),fs.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(fs),o=mi.dot(this.direction),c=-mi.dot(fs),l=mi.lengthSq(),d=Math.abs(1-s*s),f,h,p,g;if(d>0)if(f=s*c-o,h=s*o-c,g=r*d,f>=0)if(h>=-g)if(h<=g){let x=1/d;f*=x,h*=x,p=f*(f+s*h+2*o)+h*(s*f+h+2*c)+l}else h=r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-s*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(s*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=s>0?-r:r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(lc).addScaledVector(fs,h),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),d>=0?(r=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,i,r){dc.subVectors(t,e),hs.subVectors(n,e),fc.crossVectors(dc,hs);let s=this.direction.dot(fc),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;mi.subVectors(this.origin,e);let c=o*this.direction.dot(hs.crossVectors(mi,hs));if(c<0)return null;let l=o*this.direction.dot(dc.cross(mi));if(l<0||c+l>s)return null;let d=-o*mi.dot(fc);return d<0?null:this.at(d/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class a{constructor(e,t,n,i,r,s,o,c,l,d,f,h,p,g,x,m){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,c,l,d,f,h,p,g,x,m)}set(e,t,n,i,r,s,o,c,l,d,f,h,p,g,x,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=s,u[9]=o,u[13]=c,u[2]=l,u[6]=d,u[10]=f,u[14]=h,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ma.setFromMatrixColumn(e,0).length(),r=1/ma.setFromMatrixColumn(e,1).length(),s=1/ma.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=s*d,p=s*f,g=o*d,x=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){let h=c*d,p=c*f,g=l*d,x=l*f;t[0]=h+x*o,t[4]=g*o-p,t[8]=s*l,t[1]=s*f,t[5]=s*d,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=s*c}else if(e.order==="ZXY"){let h=c*d,p=c*f,g=l*d,x=l*f;t[0]=h-x*o,t[4]=-s*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*d,t[9]=x-h*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let h=s*d,p=s*f,g=o*d,x=o*f;t[0]=c*d,t[4]=g*l-p,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let h=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*d,t[4]=x-h*f,t[8]=g*f+p,t[1]=f,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=s*c,p=s*l,g=o*c,x=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=h*f+x,t[5]=s*d,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*d,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Im)}lookAt(e,t,n){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),gi.crossVectors(n,$t),gi.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),gi.crossVectors(n,$t)),gi.normalize(),us.crossVectors($t,gi),i[0]=gi.x,i[4]=us.x,i[8]=$t.x,i[1]=gi.y,i[5]=us.y,i[9]=$t.y,i[2]=gi.z,i[6]=us.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[4],c=n[8],l=n[12],d=n[1],f=n[5],h=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],_=n[3],y=n[7],b=n[11],R=n[15],A=i[0],I=i[4],P=i[8],M=i[12],w=i[1],k=i[5],X=i[9],z=i[13],Y=i[2],V=i[6],G=i[10],ie=i[14],q=i[3],ce=i[7],le=i[11],ge=i[15];return r[0]=s*A+o*w+c*Y+l*q,r[4]=s*I+o*k+c*V+l*ce,r[8]=s*P+o*X+c*G+l*le,r[12]=s*M+o*z+c*ie+l*ge,r[1]=d*A+f*w+h*Y+p*q,r[5]=d*I+f*k+h*V+p*ce,r[9]=d*P+f*X+h*G+p*le,r[13]=d*M+f*z+h*ie+p*ge,r[2]=g*A+x*w+m*Y+u*q,r[6]=g*I+x*k+m*V+u*ce,r[10]=g*P+x*X+m*G+u*le,r[14]=g*M+x*z+m*ie+u*ge,r[3]=_*A+y*w+b*Y+R*q,r[7]=_*I+y*k+b*V+R*ce,r[11]=_*P+y*X+b*G+R*le,r[15]=_*M+y*z+b*ie+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*c*f-i*l*f-r*o*h+n*l*h+i*o*p-n*c*p)+x*(+t*c*p-t*l*h+r*s*h-i*s*p+i*l*d-r*c*d)+m*(+t*l*f-t*o*p-r*s*f+n*s*p+r*o*d-n*l*d)+u*(-i*o*d-t*c*f+t*o*h+i*s*f-n*s*h+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],_=f*m*l-x*h*l+x*c*p-o*m*p-f*c*u+o*h*u,y=g*h*l-d*m*l-g*c*p+s*m*p+d*c*u-s*h*u,b=d*x*l-g*f*l+g*o*p-s*x*p-d*o*u+s*f*u,R=g*f*c-d*x*c-g*o*h+s*x*h+d*o*m-s*f*m,A=t*_+n*y+i*b+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=_*I,e[1]=(x*h*r-f*m*r-x*i*p+n*m*p+f*i*u-n*h*u)*I,e[2]=(o*m*r-x*c*r+x*i*l-n*m*l-o*i*u+n*c*u)*I,e[3]=(f*c*r-o*h*r-f*i*l+n*h*l+o*i*p-n*c*p)*I,e[4]=y*I,e[5]=(d*m*r-g*h*r+g*i*p-t*m*p-d*i*u+t*h*u)*I,e[6]=(g*c*r-s*m*r-g*i*l+t*m*l+s*i*u-t*c*u)*I,e[7]=(s*h*r-d*c*r+d*i*l-t*h*l-s*i*p+t*c*p)*I,e[8]=b*I,e[9]=(g*f*r-d*x*r-g*n*p+t*x*p+d*n*u-t*f*u)*I,e[10]=(s*x*r-g*o*r+g*n*l-t*x*l-s*n*u+t*o*u)*I,e[11]=(d*o*r-s*f*r-d*n*l+t*f*l+s*n*p-t*o*p)*I,e[12]=R*I,e[13]=(d*x*i-g*f*i+g*n*h-t*x*h-d*n*m+t*f*m)*I,e[14]=(g*o*i-s*x*i-g*n*c+t*x*c+s*n*m-t*o*m)*I,e[15]=(s*f*i-d*o*i+d*n*c-t*f*c-s*n*h+t*o*h)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,o=e.y,c=e.z,l=r*s,d=r*o;return this.set(l*s+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*s,0,l*c-i*o,d*c+i*s,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,d=s+s,f=o+o,h=r*l,p=r*d,g=r*f,x=s*d,m=s*f,u=o*f,_=c*l,y=c*d,b=c*f,R=n.x,A=n.y,I=n.z;return i[0]=(1-(x+u))*R,i[1]=(p+b)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(p-b)*A,i[5]=(1-(h+u))*A,i[6]=(m+_)*A,i[7]=0,i[8]=(g+y)*I,i[9]=(m-_)*I,i[10]=(1-(h+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ma.set(i[0],i[1],i[2]).length(),s=ma.set(i[4],i[5],i[6]).length(),o=ma.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);let l=1/r,d=1/s,f=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,i,r,s,o=Yn){let c=this.elements,l=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),p,g;if(o===Yn)p=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===js)p=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,s,o=Yn){let c=this.elements,l=1/(t-e),d=1/(n-i),f=1/(s-r),h=(t+e)*l,p=(n+i)*d,g,x;if(o===Yn)g=(s+r)*f,x=-2*f;else if(o===js)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ma=new T,bn=new Fe,Am=new T(0,0,0),Im=new T(1,1,1),gi=new T,us=new T,$t=new T,Wf=new Fe,Xf=new Qe,kn=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],o=i[8],c=i[1],l=i[5],d=i[9],f=i[2],h=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,qf=new T,ga=new Qe,Vn=new Fe,ps=new T,hr=new T,Cm=new T,Pm=new Qe,jf=new T(1,0,0),Yf=new T(0,1,0),Kf=new T(0,0,1),Zf={type:"added"},km={type:"removed"},ba={type:"childadded",child:null},hc={type:"childremoved",child:null},pt=class a extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new T,t=new kn,n=new Qe,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return qf.copy(e).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ps.copy(e):ps.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(hr,ps,this.up):Vn.lookAt(ps,hr,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),ga.setFromRotationMatrix(Vn),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zf),ba.child=e,this.dispatchEvent(ba),ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zf),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),f=s(e.shapes),h=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function s(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pt.DEFAULT_UP=new T(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new T,Gn=new T,uc=new T,Wn=new T,_a=new T,xa=new T,$f=new T,pc=new T,mc=new T,gc=new T,bc=new tt,_c=new tt,xc=new tt,xi=class a{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_n.subVectors(i,t),Gn.subVectors(n,t),uc.subVectors(e,t);let s=_n.dot(_n),o=_n.dot(Gn),c=_n.dot(uc),l=Gn.dot(Gn),d=Gn.dot(uc),f=s*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-o*d)*h,g=(s*d-o*c)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,i,r,s,o,c){return this.getBarycoord(e,t,n,i,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(s,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,s){return bc.setScalar(0),_c.setScalar(0),xc.setScalar(0),bc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),xc.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(bc,r.x),s.addScaledVector(_c,r.y),s.addScaledVector(xc,r.z),s}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),Gn.subVectors(e,t),_n.cross(Gn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,o;_a.subVectors(i,n),xa.subVectors(r,n),pc.subVectors(e,n);let c=_a.dot(pc),l=xa.dot(pc);if(c<=0&&l<=0)return t.copy(n);mc.subVectors(e,i);let d=_a.dot(mc),f=xa.dot(mc);if(d>=0&&f<=d)return t.copy(i);let h=c*f-d*l;if(h<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(n).addScaledVector(_a,s);gc.subVectors(e,r);let p=_a.dot(gc),g=xa.dot(gc);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(xa,o);let m=d*g-p*f;if(m<=0&&f-d>=0&&p-g>=0)return $f.subVectors(r,i),o=(f-d)/(f-d+(p-g)),t.copy(i).addScaledVector($f,o);let u=1/(m+x+h);return s=x*u,o=h*u,t.copy(n).addScaledVector(_a,s).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function yc(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=bd(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=yc(s,r,e+1/3),this.g=yc(s,r,e),this.b=yc(s,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return Ze.fromWorkingColorSpace(Ot.copy(this),e),Math.round(vt(Ot.r*255,0,255))*65536+Math.round(vt(Ot.g*255,0,255))*256+Math.round(vt(Ot.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,r=Ot.b,s=Math.max(n,i,r),o=Math.min(n,i,r),c,l,d=(o+s)/2;if(o===s)c=0,l=0;else{let f=s-o;switch(l=d<=.5?f/(s+o):f/(2-s-o),s){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=xt){Ze.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(ms);let n=Er(bi.h,ms.h,t),i=Er(bi.s,ms.s,t),r=Er(bi.l,ms.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new De;De.NAMES=uu;var Lm=0,Xt=class extends Pn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=sn(),this.name="",this.blending=Da,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==da&&(n.stencilFail=this.stencilFail),this.stencilZFail!==da&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==da&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let o in r){let c=r[o];delete c.metadata,s.push(c)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Xt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new T,gs=new te,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}};var $s=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,an=new Fe,vc=new pt,ya=new T,Jt=new kt,ur=new kt,At=new T,mt=class a extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?Js:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new je(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Jt.min,ur.min),Jt.expandByPoint(At),At.addVectors(Jt.max,ur.max),Jt.expandByPoint(At)):(Jt.expandByPoint(ur.min),Jt.expandByPoint(ur.max))}Jt.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)At.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(At));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)At.fromBufferAttribute(o,l),c&&(ya.fromBufferAttribute(e,l),At.add(ya)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new T,c[P]=new T;let l=new T,d=new T,f=new T,h=new te,p=new te,g=new te,x=new T,m=new T;function u(P,M,w){l.fromBufferAttribute(n,P),d.fromBufferAttribute(n,M),f.fromBufferAttribute(n,w),h.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),d.sub(l),f.sub(l),p.sub(h),g.sub(h);let k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(k),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(k),o[P].add(x),o[M].add(x),o[w].add(x),c[P].add(m),c[M].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,M=_.length;P<M;++P){let w=_[P],k=w.start,X=w.count;for(let z=k,Y=k+X;z<Y;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new T,b=new T,R=new T,A=new T;function I(P){R.fromBufferAttribute(i,P),A.copy(R);let M=o[P];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),b.crossVectors(A,M);let k=b.dot(c[P])<0?-1:1;s.setXYZW(P,y.x,y.y,y.z,k)}for(let P=0,M=_.length;P<M;++P){let w=_[P],k=w.start,X=w.count;for(let z=k,Y=k+X;z<Y;z+=3)I(e.getX(z+0)),I(e.getX(z+1)),I(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new T,r=new T,s=new T,o=new T,c=new T,l=new T,d=new T,f=new T;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),d.subVectors(s,r),f.subVectors(i,r),d.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,r),f.subVectors(i,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,f=o.normalized,h=new l.constructor(c.length*d),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*d;for(let u=0;u<d;u++)h[g++]=l[p++]}return new _t(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){let h=l[d],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];d.push(p.toJSON(e.data))}d.length>0&&(i[c]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],f=r[l];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,d=s.length;l<d;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new Fe,Gi=new Si,bs=new Qt,Qf=new T,_s=new T,xs=new T,ys=new T,wc=new T,vs=new T,eh=new T,ws=new T,Ue=class extends pt{constructor(e=new mt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){vs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],f=r[c];d!==0&&(wc.fromBufferAttribute(f,e),s?vs.addScaledVector(wc,d):vs.addScaledVector(wc.sub(t),d))}t.add(vs)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(bs.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(bs,Qf)===null||Gi.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Jf),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let m=h[g],u=s[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,R=y;b<R;b+=3){let A=o.getX(b),I=o.getX(b+1),P=o.getX(b+2);i=Ms(this,u,e,n,l,d,f,A,I,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);i=Ms(this,s,e,n,l,d,f,_,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let m=h[g],u=s[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,R=y;b<R;b+=3){let A=b,I=b+1,P=b+2;i=Ms(this,u,e,n,l,d,f,A,I,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){let _=m,y=m+1,b=m+2;i=Ms(this,s,e,n,l,d,f,_,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Nm(a,e,t,n,i,r,s,o){let c;if(e.side===Wt?c=n.intersectTriangle(s,r,i,!0,o):c=n.intersectTriangle(i,r,s,e.side===Cn,o),c===null)return null;ws.copy(o),ws.applyMatrix4(a.matrixWorld);let l=t.ray.origin.distanceTo(ws);return l<t.near||l>t.far?null:{distance:l,point:ws.clone(),object:a}}function Ms(a,e,t,n,i,r,s,o,c,l){a.getVertexPosition(o,_s),a.getVertexPosition(c,xs),a.getVertexPosition(l,ys);let d=Nm(a,e,t,n,_s,xs,ys,eh);if(d){let f=new T;xi.getBarycoord(eh,_s,xs,ys,f),i&&(d.uv=xi.getInterpolatedAttribute(i,o,c,l,f,new te)),r&&(d.uv1=xi.getInterpolatedAttribute(r,o,c,l,f,new te)),s&&(d.normal=xi.getInterpolatedAttribute(s,o,c,l,f,new T),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new T,materialIndex:0};xi.getNormal(_s,xs,ys,h.normal),d.face=h,d.barycoord=f}return d}var wt=class a extends mt{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],d=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,s,r,0),g("z","y","x",1,-1,n,t,-e,s,r,1),g("x","z","y",1,1,e,n,t,i,s,2),g("x","z","y",1,-1,e,n,-t,i,s,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function g(x,m,u,_,y,b,R,A,I,P,M){let w=b/I,k=R/P,X=b/2,z=R/2,Y=A/2,V=I+1,G=P+1,ie=0,q=0,ce=new T;for(let le=0;le<G;le++){let ge=le*k-z;for(let D=0;D<V;D++){let U=D*w-X;ce[x]=U*_,ce[m]=ge*y,ce[u]=Y,l.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[u]=A>0?1:-1,d.push(ce.x,ce.y,ce.z),f.push(D/I),f.push(1-le/P),ie+=1}}for(let le=0;le<P;le++)for(let ge=0;ge<I;ge++){let D=h+ge+V*le,U=h+ge+V*(le+1),L=h+(ge+1)+V*(le+1),H=h+(ge+1)+V*le;c.push(D,U,H),c.push(U,L,H),q+=6}o.addGroup(p,q,M),p+=q,h+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qa(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(a){let e={};for(let t=0;t<a.length;t++){let n=qa(a[t]);for(let i in n)e[i]=n[i]}return e}function Um(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function pu(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Om={clone:qa,merge:Ht},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Xt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qs=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Yn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new T,th=new te,nh=new te,Mt=class extends Qs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/c,t-=s.offsetY*n/l,i*=s.width/c,n*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},va=-90,wa=1,Tl=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mt(va,wa,e,t);i.layers=this.layers,this.add(i);let r=new Mt(va,wa,e,t);r.layers=this.layers,this.add(r);let s=new Mt(va,wa,e,t);s.layers=this.layers,this.add(s);let o=new Mt(va,wa,e,t);o.layers=this.layers,this.add(o);let c=new Mt(va,wa,e,t);c.layers=this.layers,this.add(c);let l=new Mt(va,wa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,c]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,c,l,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends It{constructor(e,t,n,i,r,s,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Ba,super(e,t,n,i,r,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new wt(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:qa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:vi});r.uniforms.tEquirect.value=t;let s=new Ue(i,r),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Gt),new Tl(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}},Mc=new T,zm=new T,Hm=new We,xn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Mc.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),i=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Qt,Ss=new T,kr=class{constructor(e=new xn,t=new xn,n=new xn,i=new xn,r=new xn,s=new xn){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn){let n=this.planes,i=e.elements,r=i[0],s=i[1],o=i[2],c=i[3],l=i[4],d=i[5],f=i[6],h=i[7],p=i[8],g=i[9],x=i[10],m=i[11],u=i[12],_=i[13],y=i[14],b=i[15];if(n[0].setComponents(c-r,h-l,m-p,b-u).normalize(),n[1].setComponents(c+r,h+l,m+p,b+u).normalize(),n[2].setComponents(c+s,h+d,m+g,b+_).normalize(),n[3].setComponents(c-s,h-d,m-g,b-_).normalize(),n[4].setComponents(c-o,h-f,m-x,b-y).normalize(),t===Yn)n[5].setComponents(c+o,h+f,m+x,b+y).normalize();else if(t===js)n[5].setComponents(o,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ss.x=i.normal.x>0?e.max.x:e.min.x,Ss.y=i.normal.y>0?e.max.y:e.min.y,Ss.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ss)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let a=null,e=!1,t=null,n=null;function i(r,s){t(r,s),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function Vm(a){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,f=l.byteLength,h=a.createBuffer();a.bindBuffer(c,h),a.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=a.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=a.SHORT;else if(l instanceof Uint32Array)p=a.UNSIGNED_INT;else if(l instanceof Int32Array)p=a.INT;else if(l instanceof Int8Array)p=a.BYTE;else if(l instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let d=c.array,f=c.updateRanges;if(a.bindBuffer(l,o),f.length===0)a.bufferSubData(l,0,d);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];a.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(a.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:s}}var Ei=class a extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,f=e/o,h=t/c,p=[],g=[],x=[],m=[];for(let u=0;u<d;u++){let _=u*h-s;for(let y=0;y<l;y++){let b=y*f-r;g.push(b,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<o;_++){let y=_+l*u,b=_+l*(u+1),R=_+1+l*(u+1),A=_+1+l*u;p.push(y,b,A),p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ng=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Eb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ab=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ub=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ob=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,i0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,o0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,l0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,d0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,b0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,y0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:jm,alphatest_pars_fragment:Ym,aomap_fragment:Km,aomap_pars_fragment:Zm,batching_pars_vertex:$m,batching_vertex:Jm,begin_vertex:Qm,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:ag,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:sg,clipping_planes_vertex:og,color_fragment:cg,color_pars_fragment:lg,color_pars_vertex:dg,color_vertex:fg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:bg,emissivemap_pars_fragment:_g,colorspace_fragment:xg,colorspace_pars_fragment:yg,envmap_fragment:vg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:Eg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Ig,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Lg,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Og,lights_phong_fragment:Fg,lights_phong_pars_fragment:Bg,lights_physical_fragment:zg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Vg,lights_fragment_maps:Gg,lights_fragment_end:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Yg,map_fragment:Kg,map_pars_fragment:Zg,map_particle_fragment:$g,map_particle_pars_fragment:Jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:eb,morphinstance_vertex:tb,morphcolor_vertex:nb,morphnormal_vertex:ib,morphtarget_pars_vertex:ab,morphtarget_vertex:rb,normal_fragment_begin:sb,normal_fragment_maps:ob,normal_pars_fragment:cb,normal_pars_vertex:lb,normal_vertex:db,normalmap_pars_fragment:fb,clearcoat_normal_fragment_begin:hb,clearcoat_normal_fragment_maps:ub,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:bb,premultiplied_alpha_fragment:_b,project_vertex:xb,dithering_fragment:yb,dithering_pars_fragment:vb,roughnessmap_fragment:wb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:Sb,shadowmap_pars_vertex:Eb,shadowmap_vertex:Tb,shadowmask_pars_fragment:Ab,skinbase_vertex:Ib,skinning_pars_vertex:Rb,skinning_vertex:Cb,skinnormal_vertex:Pb,specularmap_fragment:kb,specularmap_pars_fragment:Lb,tonemapping_fragment:Db,tonemapping_pars_fragment:Nb,transmission_fragment:Ub,transmission_pars_fragment:Ob,uv_pars_fragment:Fb,uv_pars_vertex:Bb,uv_vertex:zb,worldpos_vertex:Hb,background_vert:Vb,background_frag:Gb,backgroundCube_vert:Wb,backgroundCube_frag:Xb,cube_vert:qb,cube_frag:jb,depth_vert:Yb,depth_frag:Kb,distanceRGBA_vert:Zb,distanceRGBA_frag:$b,equirect_vert:Jb,equirect_frag:Qb,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:a0,meshlambert_frag:r0,meshmatcap_vert:s0,meshmatcap_frag:o0,meshnormal_vert:c0,meshnormal_frag:l0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:b0,shadow_vert:_0,shadow_frag:x0,sprite_vert:y0,sprite_frag:v0},me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},An={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new De(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new De(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:Ht([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Es={r:0,b:0,g:0},Xi=new kn,w0=new Fe;function M0(a,e,t,n,i,r,s){let o=new De(0),c=r===!0?0:1,l,d,f=null,h=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,b=g(_);b===null?u(o,c):b&&b.isColor&&(u(b,1),y=!0);let R=a.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(a.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(_,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===ko)?(d===void 0&&(d=new Ue(new wt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:qa(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Xi.copy(y.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(Xi)),d.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ot,(f!==b||h!==b.version||p!==a.toneMapping)&&(d.material.needsUpdate=!0,f=b,h=b.version,p=a.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ue(new Ei(2,2),new Ln({name:"BackgroundMaterial",uniforms:qa(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||p!==a.toneMapping)&&(l.material.needsUpdate=!0,f=b,h=b.version,p=a.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function u(_,y){_.getRGB(Es,pu(a)),n.buffers.color.setClear(Es.r,Es.g,Es.b,y,s)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(o,c)},render:x,addToRenderList:m}}function S0(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,s=!1;function o(w,k,X,z,Y){let V=!1,G=f(z,X,k);r!==G&&(r=G,l(r.object)),V=p(w,z,X,Y),V&&g(w,z,X,Y),Y!==null&&e.update(Y,a.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,b(w,k,X,z),Y!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return a.createVertexArray()}function l(w){return a.bindVertexArray(w)}function d(w){return a.deleteVertexArray(w)}function f(w,k,X){let z=X.wireframe===!0,Y=n[w.id];Y===void 0&&(Y={},n[w.id]=Y);let V=Y[k.id];V===void 0&&(V={},Y[k.id]=V);let G=V[z];return G===void 0&&(G=h(c()),V[z]=G),G}function h(w){let k=[],X=[],z=[];for(let Y=0;Y<t;Y++)k[Y]=0,X[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:z,object:w,attributes:{},index:null}}function p(w,k,X,z){let Y=r.attributes,V=k.attributes,G=0,ie=X.getAttributes();for(let q in ie)if(ie[q].location>=0){let le=Y[q],ge=V[q];if(ge===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),le===void 0||le.attribute!==ge||ge&&le.data!==ge.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(w,k,X,z){let Y={},V=k.attributes,G=0,ie=X.getAttributes();for(let q in ie)if(ie[q].location>=0){let le=V[q];le===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(le=w.instanceColor));let ge={};ge.attribute=le,le&&le.data&&(ge.data=le.data),Y[q]=ge,G++}r.attributes=Y,r.attributesNum=G,r.index=z}function x(){let w=r.newAttributes;for(let k=0,X=w.length;k<X;k++)w[k]=0}function m(w){u(w,0)}function u(w,k){let X=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;X[w]=1,z[w]===0&&(a.enableVertexAttribArray(w),z[w]=1),Y[w]!==k&&(a.vertexAttribDivisor(w,k),Y[w]=k)}function _(){let w=r.newAttributes,k=r.enabledAttributes;for(let X=0,z=k.length;X<z;X++)k[X]!==w[X]&&(a.disableVertexAttribArray(X),k[X]=0)}function y(w,k,X,z,Y,V,G){G===!0?a.vertexAttribIPointer(w,k,X,Y,V):a.vertexAttribPointer(w,k,X,z,Y,V)}function b(w,k,X,z){x();let Y=z.attributes,V=X.getAttributes(),G=k.defaultAttributeValues;for(let ie in V){let q=V[ie];if(q.location>=0){let ce=Y[ie];if(ce===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),ce!==void 0){let le=ce.normalized,ge=ce.itemSize,D=e.get(ce);if(D===void 0)continue;let U=D.buffer,L=D.type,H=D.bytesPerElement,Z=L===a.INT||L===a.UNSIGNED_INT||ce.gpuType===cd;if(ce.isInterleavedBufferAttribute){let W=ce.data,se=W.stride,Me=ce.offset;if(W.isInstancedInterleavedBuffer){for(let Ie=0;Ie<q.locationSize;Ie++)u(q.location+Ie,W.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ie=0;Ie<q.locationSize;Ie++)m(q.location+Ie);a.bindBuffer(a.ARRAY_BUFFER,U);for(let Ie=0;Ie<q.locationSize;Ie++)y(q.location+Ie,ge/q.locationSize,L,le,se*H,(Me+ge/q.locationSize*Ie)*H,Z)}else{if(ce.isInstancedBufferAttribute){for(let W=0;W<q.locationSize;W++)u(q.location+W,ce.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let W=0;W<q.locationSize;W++)m(q.location+W);a.bindBuffer(a.ARRAY_BUFFER,U);for(let W=0;W<q.locationSize;W++)y(q.location+W,ge/q.locationSize,L,le,ge*H,ge/q.locationSize*W*H,Z)}}else if(G!==void 0){let le=G[ie];if(le!==void 0)switch(le.length){case 2:a.vertexAttrib2fv(q.location,le);break;case 3:a.vertexAttrib3fv(q.location,le);break;case 4:a.vertexAttrib4fv(q.location,le);break;default:a.vertexAttrib1fv(q.location,le)}}}}_()}function R(){P();for(let w in n){let k=n[w];for(let X in k){let z=k[X];for(let Y in z)d(z[Y].object),delete z[Y];delete k[X]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let k=n[w.id];for(let X in k){let z=k[X];for(let Y in z)d(z[Y].object),delete z[Y];delete k[X]}delete n[w.id]}function I(w){for(let k in n){let X=n[k];if(X[w.id]===void 0)continue;let z=X[w.id];for(let Y in z)d(z[Y].object),delete z[Y];delete X[w.id]}}function P(){M(),s=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function E0(a,e,t){let n;function i(l){n=l}function r(l,d){a.drawArrays(n,l,d),t.update(d,n,1)}function s(l,d,f){f!==0&&(a.drawArraysInstanced(n,l,d,f),t.update(d,n,f))}function o(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];t.update(p,n,1)}function c(l,d,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x]*h[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function T0(a,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(I){return!(I!==rn&&n.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==$n&&n.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==vn&&!P)}function c(I){if(I==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),u=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),b=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:R,maxSamples:A}}function A0(a){let e=this,t=null,n=0,i=!1,r=!1,s=new xn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,u=a.get(f);if(!i||g===null||g.length===0||r&&!m)r?d(null):l();else{let _=r?0:n,y=_*4,b=u.clippingState||null;c.value=b,b=d(g,h,y,p);for(let R=0;R!==y;++R)b[R]=t[R];u.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,h,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let u=p+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,b=p;y!==x;++y,b+=4)s.copy(f[y]).applyMatrix4(_,o),s.normal.toArray(m,b),m[b+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function I0(a){let e=new WeakMap;function t(s,o){return o===Yc?s.mapping=Ba:o===Kc&&(s.mapping=za),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Yc||o===Kc)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(a,s),e.set(s,l),s.addEventListener("dispose",i),t(l.texture,s.mapping)}else return null}}return s}function i(s){let o=s.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ja=class extends Qs{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ka=4,ih=[.125,.215,.35,.446,.526,.582],Ki=20,Sc=new ja,ah=new De,Ec=null,Tc=0,Ac=0,Ic=!1,ji=(1+Math.sqrt(5))/2,Ma=1/ji,rh=[new T(-ji,Ma,0),new T(ji,Ma,0),new T(-Ma,0,ji),new T(Ma,0,ji),new T(0,ji,-Ma),new T(0,ji,Ma),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ec,Tc,Ac),this._renderer.xr.enabled=Ic,e.scissorTest=!1,Ts(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ba||e.mapping===za?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Gr,format:rn,colorSpace:Bt,depthBuffer:!1},i=sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=C0(r,e,t)}return i}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Sc)}_sceneToCubeUV(e,t,n,i){let o=new Mt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(ah),d.toneMapping=wi,d.autoClear=!1;let p=new on({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new Ue(new wt,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(ah),x=!0);for(let u=0;u<6;u++){let _=u%3;_===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):_===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));let y=this._cubeSize;Ts(i,_*y,u>2?y:0,y,y),d.setRenderTarget(i),x&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ba||e.mapping===za;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ts(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,Sc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rh[(i-r-1)%rh.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ue(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),x=r/g,m=isFinite(r)?1+Math.floor(d*x):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let u=[],_=0;for(let I=0;I<Ki;++I){let P=I/x,M=Math.exp(-P*P/2);u.push(M),I===0?_+=M:I<m&&(_+=2*M)}for(let I=0;I<u.length;I++)u[I]=u[I]/_;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;let b=this._sizeLods[i],R=3*b*(i>y-ka?i-y+ka:0),A=4*(this._cubeSize-b);Ts(t,R,A,3*b,2*b),c.setRenderTarget(t),c.render(f,Sc)}};function R0(a){let e=[],t=[],n=[],i=a,r=a-ka+1+ih.length;for(let s=0;s<r;s++){let o=Math.pow(2,i);t.push(o);let c=1/o;s>a-ka?c=ih[s-a+ka-1]:s===0&&(c=0),n.push(c);let l=1/(o-2),d=-l,f=1+l,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,g=6,x=3,m=2,u=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(u*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,P=A>2?0:-1,M=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];_.set(M,x*g*A),y.set(h,m*g*A);let w=[A,A,A,A,A,A];b.set(w,u*g*A)}let R=new mt;R.setAttribute("position",new _t(_,x)),R.setAttribute("uv",new _t(y,m)),R.setAttribute("faceIndex",new _t(b,u)),e.push(R),i>ka&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sh(a,e,t){let n=new Jn(a,e,t);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ts(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function C0(a,e,t){let n=new Float32Array(Ki),i=new T(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function oh(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ch(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function _d(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P0(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Yc||c===Kc,d=c===Ba||c===za;if(l||d){let f=e.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new to(a)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||d&&p&&i(p)?(t===null&&(t=new to(a)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function k0(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function L0(a,e,t,n){let i={},r=new WeakMap;function s(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let m=0,u=x.length;m<u;m++)e.remove(x[m])}h.removeEventListener("dispose",s),delete i[h.id];let p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",s),i[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let g in h)e.update(h[g],a.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let x=p[g];for(let m=0,u=x.length;m<u;m++)e.update(x[m],a.ARRAY_BUFFER)}}function l(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,b=_.length;y<b;y+=3){let R=_[y+0],A=_[y+1],I=_[y+2];h.push(R,A,A,I,I,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,b=_.length/3-1;y<b;y+=3){let R=y+0,A=y+1,I=y+2;h.push(R,A,A,I,I,R)}}else return;let m=new(hu(h)?Js:$s)(h,1);m.version=x;let u=r.get(f);u&&e.remove(u),r.set(f,m)}function d(f){let h=r.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function D0(a,e,t){let n;function i(h){n=h}let r,s;function o(h){r=h.type,s=h.bytesPerElement}function c(h,p){a.drawElements(n,p,r,h*s),t.update(p,n,1)}function l(h,p,g){g!==0&&(a.drawElementsInstanced(n,p,r,h*s,g),t.update(p,n,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function f(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)l(h[u]/s,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=p[_]*x[_];t.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function N0(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case a.TRIANGLES:t.triangles+=o*(r/3);break;case a.LINES:t.lines+=o*(r/2);break;case a.LINE_STRIP:t.lines+=o*(r-1);break;case a.LINE_LOOP:t.lines+=o*r;break;case a.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function U0(a,e,t){let n=new WeakMap,i=new tt;function r(s,o,c){let l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==f){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*R*4*f),I=new Ks(A,b,R,f);I.type=vn,I.needsUpdate=!0;let P=y*4;for(let w=0;w<f;w++){let k=m[w],X=u[w],z=_[w],Y=b*R*4*w;for(let V=0;V<k.count;V++){let G=V*P;p===!0&&(i.fromBufferAttribute(k,V),A[Y+G+0]=i.x,A[Y+G+1]=i.y,A[Y+G+2]=i.z,A[Y+G+3]=0),g===!0&&(i.fromBufferAttribute(X,V),A[Y+G+4]=i.x,A[Y+G+5]=i.y,A[Y+G+6]=i.z,A[Y+G+7]=0),x===!0&&(i.fromBufferAttribute(z,V),A[Y+G+8]=i.x,A[Y+G+9]=i.y,A[Y+G+10]=i.z,A[Y+G+11]=z.itemSize===4?i.w:1)}}h={count:f,texture:I,size:new te(b,R)},n.set(o,h),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(a,"morphTargetBaseInfluence",g),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:r}}function O0(a,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,f=e.get(c,d);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,a.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function s(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var no=class extends It{constructor(e,t,n,i,r,s,o,c,l,d=Na){if(d!==Na&&d!==Va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Na&&(n=$i),n===void 0&&d===Va&&(n=Ha),super(null,i,r,s,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ft,this.minFilter=c!==void 0?c:Ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gu=new It,lh=new no(1,1),bu=new Ks,_u=new El,xu=new eo,dh=[],fh=[],hh=new Float32Array(16),uh=new Float32Array(9),ph=new Float32Array(4);function Qa(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,a[s].toArray(r,o)}return r}function St(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Et(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Oo(a,e){let t=fh[e];t===void 0&&(t=new Int32Array(e),fh[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function F0(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function B0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2fv(this.addr,e),Et(t,e)}}function z0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;a.uniform3fv(this.addr,e),Et(t,e)}}function H0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4fv(this.addr,e),Et(t,e)}}function V0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;ph.set(n),a.uniformMatrix2fv(this.addr,!1,ph),Et(t,n)}}function G0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;uh.set(n),a.uniformMatrix3fv(this.addr,!1,uh),Et(t,n)}}function W0(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;hh.set(n),a.uniformMatrix4fv(this.addr,!1,hh),Et(t,n)}}function X0(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function q0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2iv(this.addr,e),Et(t,e)}}function j0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3iv(this.addr,e),Et(t,e)}}function Y0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4iv(this.addr,e),Et(t,e)}}function K0(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Z0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;a.uniform2uiv(this.addr,e),Et(t,e)}}function $0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;a.uniform3uiv(this.addr,e),Et(t,e)}}function J0(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;a.uniform4uiv(this.addr,e),Et(t,e)}}function Q0(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let r;this.type===a.SAMPLER_2D_SHADOW?(lh.compareFunction=fu,r=lh):r=gu,t.setTexture2D(e||r,i)}function e_(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_u,i)}function t_(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||xu,i)}function n_(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bu,i)}function i_(a){switch(a){case 5126:return F0;case 35664:return B0;case 35665:return z0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return j0;case 35669:case 35673:return Y0;case 5125:return K0;case 36294:return Z0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}function a_(a,e){a.uniform1fv(this.addr,e)}function r_(a,e){let t=Qa(e,this.size,2);a.uniform2fv(this.addr,t)}function s_(a,e){let t=Qa(e,this.size,3);a.uniform3fv(this.addr,t)}function o_(a,e){let t=Qa(e,this.size,4);a.uniform4fv(this.addr,t)}function c_(a,e){let t=Qa(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function l_(a,e){let t=Qa(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function d_(a,e){let t=Qa(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function f_(a,e){a.uniform1iv(this.addr,e)}function h_(a,e){a.uniform2iv(this.addr,e)}function u_(a,e){a.uniform3iv(this.addr,e)}function p_(a,e){a.uniform4iv(this.addr,e)}function m_(a,e){a.uniform1uiv(this.addr,e)}function g_(a,e){a.uniform2uiv(this.addr,e)}function b_(a,e){a.uniform3uiv(this.addr,e)}function __(a,e){a.uniform4uiv(this.addr,e)}function x_(a,e,t){let n=this.cache,i=e.length,r=Oo(t,i);St(n,r)||(a.uniform1iv(this.addr,r),Et(n,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||gu,r[s])}function y_(a,e,t){let n=this.cache,i=e.length,r=Oo(t,i);St(n,r)||(a.uniform1iv(this.addr,r),Et(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||_u,r[s])}function v_(a,e,t){let n=this.cache,i=e.length,r=Oo(t,i);St(n,r)||(a.uniform1iv(this.addr,r),Et(n,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||xu,r[s])}function w_(a,e,t){let n=this.cache,i=e.length,r=Oo(t,i);St(n,r)||(a.uniform1iv(this.addr,r),Et(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||bu,r[s])}function M_(a){switch(a){case 5126:return a_;case 35664:return r_;case 35665:return s_;case 35666:return o_;case 35674:return c_;case 35675:return l_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return b_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return w_}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i_(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function mh(a,e){a.seq.push(e),a.map[e.id]=e}function S_(a,e,t){let n=a.name,i=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),s=Rc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===i){mh(t,l===void 0?new Il(o,a,e):new Rl(o,a,e));break}else{let f=t.map[o];f===void 0&&(f=new Cl(o),mh(t,f)),t=f}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);S_(r,s,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function gh(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var E_=37297,T_=0;function A_(a,e){let t=a.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var bh=new We;function I_(a){Ze._getMatrix(bh,Ze.workingColorSpace,a);let e=`mat3( ${bh.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(a)){case No:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function _h(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+A_(a.getShaderSource(e),s)}else return i}function R_(a,e){let t=I_(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(a,e){let t;switch(e){case Bp:t="Linear";break;case zp:t="Reinhard";break;case Hp:t="Cineon";break;case sd:t="ACESFilmic";break;case Gp:t="AgX";break;case Wp:t="Neutral";break;case Vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var As=new T;function P_(){Ze.getLuminanceCoefficients(As);let a=As.x.toFixed(4),e=As.y.toFixed(4),t=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function L_(a){let e=[];for(let t in a){let n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D_(a,e){let t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=a.getActiveAttrib(e,i),s=r.name,o=1;r.type===a.FLOAT_MAT2&&(o=2),r.type===a.FLOAT_MAT3&&(o=3),r.type===a.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:a.getAttribLocation(e,s),locationSize:o}}return t}function wr(a){return a!==""}function xh(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(a){return a.replace(N_,O_)}var U_=new Map;function O_(a,e){let t=qe[e];if(t===void 0){let n=U_.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pl(t)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(a){return a.replace(F_,B_)}function B_(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wh(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z_(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function H_(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Ba:case za:e="ENVMAP_TYPE_CUBE";break;case ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V_(a){let e="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===za&&(e="ENVMAP_MODE_REFRACTION"),e}function G_(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Jh:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function W_(a){let e=a.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function X_(a,e,t,n){let i=a.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,c=z_(t),l=H_(t),d=V_(t),f=G_(t),h=W_(t),p=k_(t),g=L_(r),x=i.createProgram(),m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),u.length>0&&(u+=`
`)):(m=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),u=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?qe.tonemapping_pars_fragment:"",t.toneMapping!==wi?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),P_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),s=Pl(s),s=xh(s,t),s=yh(s,t),o=Pl(o),o=xh(o,t),o=yh(o,t),s=vh(s),o=vh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=_+m+s,b=_+u+o,R=gh(i,i.VERTEX_SHADER,y),A=gh(i,i.FRAGMENT_SHADER,b);i.attachShader(x,R),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(k){if(a.debug.checkShaderErrors){let X=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(R).trim(),Y=i.getShaderInfoLog(A).trim(),V=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,R,A);else{let ie=_h(i,R,"vertex"),q=_h(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+ie+`
`+q)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||Y==="")&&(G=!1);G&&(k.diagnostics={runnable:V,programLog:X,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:u}})}i.deleteShader(R),i.deleteShader(A),P=new Oa(i,x),M=D_(i,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,E_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var q_=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}};function j_(a,e,t,n,i,r,s){let o=new Zs,c=new kl,l=new Set,d=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,w,k,X,z){let Y=X.fog,V=z.geometry,G=M.isMeshStandardMaterial?X.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),q=ie&&ie.mapping===ko?ie.image.height:null,ce=g[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=le!==void 0?le.length:0,D=0;V.morphAttributes.position!==void 0&&(D=1),V.morphAttributes.normal!==void 0&&(D=2),V.morphAttributes.color!==void 0&&(D=3);let U,L,H,Z;if(ce){let rt=An[ce];U=rt.vertexShader,L=rt.fragmentShader}else U=M.vertexShader,L=M.fragmentShader,c.update(M),H=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);let W=a.getRenderTarget(),se=a.state.buffers.depth.getReversed(),Me=z.isInstancedMesh===!0,Ie=z.isBatchedMesh===!0,Ce=!!M.map,Q=!!M.matcap,oe=!!ie,C=!!M.aoMap,Ee=!!M.lightMap,re=!!M.bumpMap,ye=!!M.normalMap,he=!!M.displacementMap,Re=!!M.emissiveMap,ue=!!M.metalnessMap,E=!!M.roughnessMap,v=M.anisotropy>0,B=M.clearcoat>0,J=M.dispersion>0,ae=M.iridescence>0,ee=M.sheen>0,Se=M.transmission>0,pe=v&&!!M.anisotropyMap,ve=B&&!!M.clearcoatMap,Ke=B&&!!M.clearcoatNormalMap,de=B&&!!M.clearcoatRoughnessMap,Te=ae&&!!M.iridescenceMap,Oe=ae&&!!M.iridescenceThicknessMap,Be=ee&&!!M.sheenColorMap,Ae=ee&&!!M.sheenRoughnessMap,$e=!!M.specularMap,Xe=!!M.specularColorMap,dt=!!M.specularIntensityMap,N=Se&&!!M.transmissionMap,be=Se&&!!M.thicknessMap,$=!!M.gradientMap,ne=!!M.alphaMap,we=M.alphaTest>0,_e=!!M.alphaHash,Ve=!!M.extensions,bt=wi;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(bt=a.toneMapping);let Nt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:U,fragmentShader:L,defines:M.defines,customVertexShaderID:H,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&z._colorsTexture!==null,instancing:Me,instancingColor:Me&&z.instanceColor!==null,instancingMorph:Me&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:W===null?a.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Bt,alphaToCoverage:!!M.alphaToCoverage,map:Ce,matcap:Q,envMap:oe,envMapMode:oe&&ie.mapping,envMapCubeUVHeight:q,aoMap:C,lightMap:Ee,bumpMap:re,normalMap:ye,displacementMap:h&&he,emissiveMap:Re,normalMapObjectSpace:ye&&M.normalMapType===Zp,normalMapTangentSpace:ye&&M.normalMapType===du,metalnessMap:ue,roughnessMap:E,anisotropy:v,anisotropyMap:pe,clearcoat:B,clearcoatMap:ve,clearcoatNormalMap:Ke,clearcoatRoughnessMap:de,dispersion:J,iridescence:ae,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:ee,sheenColorMap:Be,sheenRoughnessMap:Ae,specularMap:$e,specularColorMap:Xe,specularIntensityMap:dt,transmission:Se,transmissionMap:N,thicknessMap:be,gradientMap:$,opaque:M.transparent===!1&&M.blending===Da&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:we,alphaHash:_e,combine:M.combine,mapUv:Ce&&x(M.map.channel),aoMapUv:C&&x(M.aoMap.channel),lightMapUv:Ee&&x(M.lightMap.channel),bumpMapUv:re&&x(M.bumpMap.channel),normalMapUv:ye&&x(M.normalMap.channel),displacementMapUv:he&&x(M.displacementMap.channel),emissiveMapUv:Re&&x(M.emissiveMap.channel),metalnessMapUv:ue&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:pe&&x(M.anisotropyMap.channel),clearcoatMapUv:ve&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(M.sheenRoughnessMap.channel),specularMapUv:$e&&x(M.specularMap.channel),specularColorMapUv:Xe&&x(M.specularColorMap.channel),specularIntensityMapUv:dt&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:be&&x(M.thicknessMap.channel),alphaMapUv:ne&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ye||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Ce||ne),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:se,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:D,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&k.length>0,shadowMapType:a.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:Re&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===Wt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function u(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)w.push(k),w.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(a.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let w=g[M.type],k;if(w){let X=An[w];k=Om.clone(X.uniforms)}else k=M.uniforms;return k}function R(M,w){let k;for(let X=0,z=d.length;X<z;X++){let Y=d[X];if(Y.cacheKey===w){k=Y,++k.usedTimes;break}}return k===void 0&&(k=new X_(a,w,M,r),d.push(k)),k}function A(M){if(--M.usedTimes===0){let w=d.indexOf(M);d[w]=d[d.length-1],d.pop(),M.destroy()}}function I(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:b,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:d,dispose:P}}function Y_(){let a=new WeakMap;function e(s){return a.has(s)}function t(s){let o=a.get(s);return o===void 0&&(o={},a.set(s,o)),o}function n(s){a.delete(s)}function i(s,o,c){a.get(s)[o]=c}function r(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function K_(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Mh(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Sh(){let a=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function s(f,h,p,g,x,m){let u=a[e];return u===void 0?(u={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},a[e]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=m),e++,u}function o(f,h,p,g,x,m){let u=s(f,h,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):t.push(u)}function c(f,h,p,g,x,m){let u=s(f,h,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):t.unshift(u)}function l(f,h){t.length>1&&t.sort(f||K_),n.length>1&&n.sort(h||Mh),i.length>1&&i.sort(h||Mh)}function d(){for(let f=e,h=a.length;f<h;f++){let p=a[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:l}}function Z_(){let a=new WeakMap;function e(n,i){let r=a.get(n),s;return r===void 0?(s=new Sh,a.set(n,[s])):i>=r.length?(s=new Sh,r.push(s)):s=r[i],s}function t(){a=new WeakMap}return{get:e,dispose:t}}function $_(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new De};break;case"SpotLight":t={position:new T,direction:new T,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new T,halfWidth:new T,halfHeight:new T};break}return a[e.id]=t,t}}}function J_(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var Q_=0;function ex(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function tx(a){let e=new $_,t=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let i=new T,r=new Fe,s=new Fe;function o(l){let d=0,f=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,_=0,y=0,b=0,R=0,A=0,I=0;l.sort(ex);for(let M=0,w=l.length;M<w;M++){let k=l[M],X=k.color,z=k.intensity,Y=k.distance,V=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=X.r*z,f+=X.g*z,h+=X.b*z;else if(k.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(k.sh.coefficients[G],z);I++}else if(k.isDirectionalLight){let G=e.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,q=t.get(k);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=k.shadow.matrix,_++}n.directional[p]=G,p++}else if(k.isSpotLight){let G=e.get(k);G.position.setFromMatrixPosition(k.matrixWorld),G.color.copy(X).multiplyScalar(z),G.distance=Y,G.coneCos=Math.cos(k.angle),G.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),G.decay=k.decay,n.spot[x]=G;let ie=k.shadow;if(k.map&&(n.spotLightMap[R]=k.map,R++,ie.updateMatrices(k),k.castShadow&&A++),n.spotLightMatrix[x]=ie.matrix,k.castShadow){let q=t.get(k);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=V,b++}x++}else if(k.isRectAreaLight){let G=e.get(k);G.color.copy(X).multiplyScalar(z),G.halfWidth.set(k.width*.5,0,0),G.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=G,m++}else if(k.isPointLight){let G=e.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity),G.distance=k.distance,G.decay=k.decay,k.castShadow){let ie=k.shadow,q=t.get(k);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=k.shadow.matrix,y++}n.point[g]=G,g++}else if(k.isHemisphereLight){let G=e.get(k);G.skyColor.copy(k.color).multiplyScalar(z),G.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[u]=G,u++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==b||P.numSpotMaps!==R||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=b,P.numSpotMaps=R,P.numLightProbes=I,n.version=Q_++)}function c(l,d){let f=0,h=0,p=0,g=0,x=0,m=d.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let y=l[u];if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),s.identity(),r.copy(y.matrixWorld),r.premultiply(m),s.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),g++}else if(y.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Eh(a){let e=new tx(a),t=[],n=[];function i(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function s(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:s}}function nx(a){let e=new WeakMap;function t(i,r=0){let s=e.get(i),o;return s===void 0?(o=new Eh(a),e.set(i,[o])):r>=s.length?(o=new Eh(a),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dl=class extends Xt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Xt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rx(a,e,t){let n=new kr,i=new te,r=new te,s=new tt,o=new Dl({depthPacking:Kp}),c=new Nl,l={},d=t.maxTextureSize,f={[Cn]:Wt,[Wt]:Cn,[Pt]:Pt},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:ix,fragmentShader:ax}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let u=this.type;this.render=function(A,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=a.getRenderTarget(),w=a.getActiveCubeFace(),k=a.getActiveMipmapLevel(),X=a.state;X.setBlending(vi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=u!==qn&&this.type===qn,Y=u===qn&&this.type!==qn;for(let V=0,G=A.length;V<G;V++){let ie=A[V],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ce=q.getFrameExtents();if(i.multiply(ce),r.copy(q.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ce.x),i.x=r.x*ce.x,q.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ce.y),i.y=r.y*ce.y,q.mapSize.y=r.y)),q.map===null||z===!0||Y===!0){let ge=this.type!==qn?{minFilter:Ft,magFilter:Ft}:{};q.map!==null&&q.map.dispose(),q.map=new Jn(i.x,i.y,ge),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}a.setRenderTarget(q.map),a.clear();let le=q.getViewportCount();for(let ge=0;ge<le;ge++){let D=q.getViewport(ge);s.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),X.viewport(s),q.updateMatrices(ie,ge),n=q.getFrustum(),b(I,P,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&_(q,P),q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,a.setRenderTarget(M,w,k)};function _(A,I){let P=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Jn(i.x,i.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(I,null,P,h,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(I,null,P,p,x,null)}function y(A,I,P,M){let w=null,k=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)w=k;else if(w=P.isPointLight===!0?c:o,a.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let X=w.uuid,z=I.uuid,Y=l[X];Y===void 0&&(Y={},l[X]=Y);let V=Y[z];V===void 0&&(V=w.clone(),Y[z]=V,I.addEventListener("dispose",R)),w=V}if(w.visible=I.visible,w.wireframe=I.wireframe,M===qn?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:f[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let X=a.properties.get(w);X.light=P}return w}function b(A,I,P,M,w){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===qn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let z=e.update(A),Y=A.material;if(Array.isArray(Y)){let V=z.groups;for(let G=0,ie=V.length;G<ie;G++){let q=V[G],ce=Y[q.materialIndex];if(ce&&ce.visible){let le=y(A,ce,M,w);A.onBeforeShadow(a,A,I,P,z,le,q),a.renderBufferDirect(P,null,z,le,A,q),A.onAfterShadow(a,A,I,P,z,le,q)}}}else if(Y.visible){let V=y(A,Y,M,w);A.onBeforeShadow(a,A,I,P,z,V,null),a.renderBufferDirect(P,null,z,V,A,null),A.onAfterShadow(a,A,I,P,z,V,null)}}let X=A.children;for(let z=0,Y=X.length;z<Y;z++)b(X[z],I,P,M,w)}function R(A){A.target.removeEventListener("dispose",R);for(let P in l){let M=l[P],w=A.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var sx={[Hc]:Vc,[Gc]:qc,[Wc]:jc,[Fa]:Xc,[Vc]:Hc,[qc]:Gc,[jc]:Wc,[Xc]:Fa};function ox(a,e){function t(){let N=!1,be=new tt,$=null,ne=new tt(0,0,0,0);return{setMask:function(we){$!==we&&!N&&(a.colorMask(we,we,we,we),$=we)},setLocked:function(we){N=we},setClear:function(we,_e,Ve,bt,Nt){Nt===!0&&(we*=bt,_e*=bt,Ve*=bt),be.set(we,_e,Ve,bt),ne.equals(be)===!1&&(a.clearColor(we,_e,Ve,bt),ne.copy(be))},reset:function(){N=!1,$=null,ne.set(-1,0,0,0)}}}function n(){let N=!1,be=!1,$=null,ne=null,we=null;return{setReversed:function(_e){if(be!==_e){let Ve=e.get("EXT_clip_control");be?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let bt=we;we=null,this.setClear(bt)}be=_e},getReversed:function(){return be},setTest:function(_e){_e?W(a.DEPTH_TEST):se(a.DEPTH_TEST)},setMask:function(_e){$!==_e&&!N&&(a.depthMask(_e),$=_e)},setFunc:function(_e){if(be&&(_e=sx[_e]),ne!==_e){switch(_e){case Hc:a.depthFunc(a.NEVER);break;case Vc:a.depthFunc(a.ALWAYS);break;case Gc:a.depthFunc(a.LESS);break;case Fa:a.depthFunc(a.LEQUAL);break;case Wc:a.depthFunc(a.EQUAL);break;case Xc:a.depthFunc(a.GEQUAL);break;case qc:a.depthFunc(a.GREATER);break;case jc:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ne=_e}},setLocked:function(_e){N=_e},setClear:function(_e){we!==_e&&(be&&(_e=1-_e),a.clearDepth(_e),we=_e)},reset:function(){N=!1,$=null,ne=null,we=null,be=!1}}}function i(){let N=!1,be=null,$=null,ne=null,we=null,_e=null,Ve=null,bt=null,Nt=null;return{setTest:function(rt){N||(rt?W(a.STENCIL_TEST):se(a.STENCIL_TEST))},setMask:function(rt){be!==rt&&!N&&(a.stencilMask(rt),be=rt)},setFunc:function(rt,pn,On){($!==rt||ne!==pn||we!==On)&&(a.stencilFunc(rt,pn,On),$=rt,ne=pn,we=On)},setOp:function(rt,pn,On){(_e!==rt||Ve!==pn||bt!==On)&&(a.stencilOp(rt,pn,On),_e=rt,Ve=pn,bt=On)},setLocked:function(rt){N=rt},setClear:function(rt){Nt!==rt&&(a.clearStencil(rt),Nt=rt)},reset:function(){N=!1,be=null,$=null,ne=null,we=null,_e=null,Ve=null,bt=null,Nt=null}}}let r=new t,s=new n,o=new i,c=new WeakMap,l=new WeakMap,d={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,y=null,b=null,R=null,A=null,I=new De(0,0,0),P=0,M=!1,w=null,k=null,X=null,z=null,Y=null,V=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,q=a.getParameter(a.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=ie>=2);let ce=null,le={},ge=a.getParameter(a.SCISSOR_BOX),D=a.getParameter(a.VIEWPORT),U=new tt().fromArray(ge),L=new tt().fromArray(D);function H(N,be,$,ne){let we=new Uint8Array(4),_e=a.createTexture();a.bindTexture(N,_e),a.texParameteri(N,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(N,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ve=0;Ve<$;Ve++)N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY?a.texImage3D(be,0,a.RGBA,1,1,ne,0,a.RGBA,a.UNSIGNED_BYTE,we):a.texImage2D(be+Ve,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,we);return _e}let Z={};Z[a.TEXTURE_2D]=H(a.TEXTURE_2D,a.TEXTURE_2D,1),Z[a.TEXTURE_CUBE_MAP]=H(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[a.TEXTURE_2D_ARRAY]=H(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Z[a.TEXTURE_3D]=H(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),W(a.DEPTH_TEST),s.setFunc(Fa),re(!1),ye(Cf),W(a.CULL_FACE),C(vi);function W(N){d[N]!==!0&&(a.enable(N),d[N]=!0)}function se(N){d[N]!==!1&&(a.disable(N),d[N]=!1)}function Me(N,be){return f[N]!==be?(a.bindFramebuffer(N,be),f[N]=be,N===a.DRAW_FRAMEBUFFER&&(f[a.FRAMEBUFFER]=be),N===a.FRAMEBUFFER&&(f[a.DRAW_FRAMEBUFFER]=be),!0):!1}function Ie(N,be){let $=p,ne=!1;if(N){$=h.get(be),$===void 0&&($=[],h.set(be,$));let we=N.textures;if($.length!==we.length||$[0]!==a.COLOR_ATTACHMENT0){for(let _e=0,Ve=we.length;_e<Ve;_e++)$[_e]=a.COLOR_ATTACHMENT0+_e;$.length=we.length,ne=!0}}else $[0]!==a.BACK&&($[0]=a.BACK,ne=!0);ne&&a.drawBuffers($)}function Ce(N){return g!==N?(a.useProgram(N),g=N,!0):!1}let Q={[Yi]:a.FUNC_ADD,[yp]:a.FUNC_SUBTRACT,[vp]:a.FUNC_REVERSE_SUBTRACT};Q[wp]=a.MIN,Q[Mp]=a.MAX;let oe={[Sp]:a.ZERO,[Ep]:a.ONE,[Tp]:a.SRC_COLOR,[Bc]:a.SRC_ALPHA,[kp]:a.SRC_ALPHA_SATURATE,[Cp]:a.DST_COLOR,[Ip]:a.DST_ALPHA,[Ap]:a.ONE_MINUS_SRC_COLOR,[zc]:a.ONE_MINUS_SRC_ALPHA,[Pp]:a.ONE_MINUS_DST_COLOR,[Rp]:a.ONE_MINUS_DST_ALPHA,[Lp]:a.CONSTANT_COLOR,[Dp]:a.ONE_MINUS_CONSTANT_COLOR,[Np]:a.CONSTANT_ALPHA,[Up]:a.ONE_MINUS_CONSTANT_ALPHA};function C(N,be,$,ne,we,_e,Ve,bt,Nt,rt){if(N===vi){x===!0&&(se(a.BLEND),x=!1);return}if(x===!1&&(W(a.BLEND),x=!0),N!==xp){if(N!==m||rt!==M){if((u!==Yi||b!==Yi)&&(a.blendEquation(a.FUNC_ADD),u=Yi,b=Yi),rt)switch(N){case Da:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Zi:a.blendFunc(a.ONE,a.ONE);break;case Pf:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case kf:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Da:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Zi:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Pf:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case kf:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,R=null,A=null,I.set(0,0,0),P=0,m=N,M=rt}return}we=we||be,_e=_e||$,Ve=Ve||ne,(be!==u||we!==b)&&(a.blendEquationSeparate(Q[be],Q[we]),u=be,b=we),($!==_||ne!==y||_e!==R||Ve!==A)&&(a.blendFuncSeparate(oe[$],oe[ne],oe[_e],oe[Ve]),_=$,y=ne,R=_e,A=Ve),(bt.equals(I)===!1||Nt!==P)&&(a.blendColor(bt.r,bt.g,bt.b,Nt),I.copy(bt),P=Nt),m=N,M=!1}function Ee(N,be){N.side===Pt?se(a.CULL_FACE):W(a.CULL_FACE);let $=N.side===Wt;be&&($=!$),re($),N.blending===Da&&N.transparent===!1?C(vi):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);let ne=N.stencilWrite;o.setTest(ne),ne&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?W(a.SAMPLE_ALPHA_TO_COVERAGE):se(a.SAMPLE_ALPHA_TO_COVERAGE)}function re(N){w!==N&&(N?a.frontFace(a.CW):a.frontFace(a.CCW),w=N)}function ye(N){N!==gp?(W(a.CULL_FACE),N!==k&&(N===Cf?a.cullFace(a.BACK):N===bp?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):se(a.CULL_FACE),k=N}function he(N){N!==X&&(G&&a.lineWidth(N),X=N)}function Re(N,be,$){N?(W(a.POLYGON_OFFSET_FILL),(z!==be||Y!==$)&&(a.polygonOffset(be,$),z=be,Y=$)):se(a.POLYGON_OFFSET_FILL)}function ue(N){N?W(a.SCISSOR_TEST):se(a.SCISSOR_TEST)}function E(N){N===void 0&&(N=a.TEXTURE0+V-1),ce!==N&&(a.activeTexture(N),ce=N)}function v(N,be,$){$===void 0&&(ce===null?$=a.TEXTURE0+V-1:$=ce);let ne=le[$];ne===void 0&&(ne={type:void 0,texture:void 0},le[$]=ne),(ne.type!==N||ne.texture!==be)&&(ce!==$&&(a.activeTexture($),ce=$),a.bindTexture(N,be||Z[N]),ne.type=N,ne.texture=be)}function B(){let N=le[ce];N!==void 0&&N.type!==void 0&&(a.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{a.compressedTexImage2D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{a.compressedTexImage3D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{a.texSubImage2D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{a.texSubImage3D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(){try{a.texStorage2D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{a.texStorage3D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{a.texImage2D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{a.texImage3D.apply(a,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){U.equals(N)===!1&&(a.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function Ae(N){L.equals(N)===!1&&(a.viewport(N.x,N.y,N.z,N.w),L.copy(N))}function $e(N,be){let $=l.get(be);$===void 0&&($=new WeakMap,l.set(be,$));let ne=$.get(N);ne===void 0&&(ne=a.getUniformBlockIndex(be,N.name),$.set(N,ne))}function Xe(N,be){let ne=l.get(be).get(N);c.get(be)!==ne&&(a.uniformBlockBinding(be,ne,N.__bindingPointIndex),c.set(be,ne))}function dt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),s.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),d={},ce=null,le={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,y=null,b=null,R=null,A=null,I=new De(0,0,0),P=0,M=!1,w=null,k=null,X=null,z=null,Y=null,U.set(0,0,a.canvas.width,a.canvas.height),L.set(0,0,a.canvas.width,a.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:W,disable:se,bindFramebuffer:Me,drawBuffers:Ie,useProgram:Ce,setBlending:C,setMaterial:Ee,setFlipSided:re,setCullFace:ye,setLineWidth:he,setPolygonOffset:Re,setScissorTest:ue,activeTexture:E,bindTexture:v,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:ae,texImage2D:Te,texImage3D:Oe,updateUBOMapping:$e,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:de,texSubImage2D:ee,texSubImage3D:Se,compressedTexSubImage2D:pe,compressedTexSubImage3D:ve,scissor:Be,viewport:Ae,reset:dt}}function Th(a,e,t,n){let i=cx(n);switch(t){case iu:return a*e;case ru:return a*e;case su:return a*e*2;case fd:return a*e/i.components*i.byteLength;case hd:return a*e/i.components*i.byteLength;case ou:return a*e*2/i.components*i.byteLength;case ud:return a*e*2/i.components*i.byteLength;case au:return a*e*3/i.components*i.byteLength;case rn:return a*e*4/i.components*i.byteLength;case pd:return a*e*4/i.components*i.byteLength;case Hs:case Vs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case $c:case Qc:return Math.max(a,16)*Math.max(e,8)/4;case Zc:case Jc:return Math.max(a,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Xs:case bl:case _l:return Math.ceil(a/4)*Math.ceil(e/4)*16;case cu:case xl:return Math.ceil(a/4)*Math.ceil(e/4)*8;case yl:case vl:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(a){switch(a){case $n:case eu:return{byteLength:1,components:1};case Cr:case tu:case Gr:return{byteLength:2,components:1};case ld:case dd:return{byteLength:2,components:4};case $i:case cd:case vn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function lx(a,e,t,n,i,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,d=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):Pr("canvas")}function x(E,v,B){let J=1,ae=ue(E);if((ae.width>B||ae.height>B)&&(J=B/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let ee=Math.floor(J*ae.width),Se=Math.floor(J*ae.height);f===void 0&&(f=g(ee,Se));let pe=v?g(ee,Se):f;return pe.width=ee,pe.height=Se,pe.getContext("2d").drawImage(E,0,0,ee,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Se+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){a.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?a.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(E,v,B,J,ae=!1){if(E!==null){if(a[E]!==void 0)return a[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee=v;if(v===a.RED&&(B===a.FLOAT&&(ee=a.R32F),B===a.HALF_FLOAT&&(ee=a.R16F),B===a.UNSIGNED_BYTE&&(ee=a.R8)),v===a.RED_INTEGER&&(B===a.UNSIGNED_BYTE&&(ee=a.R8UI),B===a.UNSIGNED_SHORT&&(ee=a.R16UI),B===a.UNSIGNED_INT&&(ee=a.R32UI),B===a.BYTE&&(ee=a.R8I),B===a.SHORT&&(ee=a.R16I),B===a.INT&&(ee=a.R32I)),v===a.RG&&(B===a.FLOAT&&(ee=a.RG32F),B===a.HALF_FLOAT&&(ee=a.RG16F),B===a.UNSIGNED_BYTE&&(ee=a.RG8)),v===a.RG_INTEGER&&(B===a.UNSIGNED_BYTE&&(ee=a.RG8UI),B===a.UNSIGNED_SHORT&&(ee=a.RG16UI),B===a.UNSIGNED_INT&&(ee=a.RG32UI),B===a.BYTE&&(ee=a.RG8I),B===a.SHORT&&(ee=a.RG16I),B===a.INT&&(ee=a.RG32I)),v===a.RGB_INTEGER&&(B===a.UNSIGNED_BYTE&&(ee=a.RGB8UI),B===a.UNSIGNED_SHORT&&(ee=a.RGB16UI),B===a.UNSIGNED_INT&&(ee=a.RGB32UI),B===a.BYTE&&(ee=a.RGB8I),B===a.SHORT&&(ee=a.RGB16I),B===a.INT&&(ee=a.RGB32I)),v===a.RGBA_INTEGER&&(B===a.UNSIGNED_BYTE&&(ee=a.RGBA8UI),B===a.UNSIGNED_SHORT&&(ee=a.RGBA16UI),B===a.UNSIGNED_INT&&(ee=a.RGBA32UI),B===a.BYTE&&(ee=a.RGBA8I),B===a.SHORT&&(ee=a.RGBA16I),B===a.INT&&(ee=a.RGBA32I)),v===a.RGB&&B===a.UNSIGNED_INT_5_9_9_9_REV&&(ee=a.RGB9_E5),v===a.RGBA){let Se=ae?No:Ze.getTransfer(J);B===a.FLOAT&&(ee=a.RGBA32F),B===a.HALF_FLOAT&&(ee=a.RGBA16F),B===a.UNSIGNED_BYTE&&(ee=Se===ot?a.SRGB8_ALPHA8:a.RGBA8),B===a.UNSIGNED_SHORT_4_4_4_4&&(ee=a.RGBA4),B===a.UNSIGNED_SHORT_5_5_5_1&&(ee=a.RGB5_A1)}return(ee===a.R16F||ee===a.R32F||ee===a.RG16F||ee===a.RG32F||ee===a.RGBA16F||ee===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(E,v){let B;return E?v===null||v===$i||v===Ha?B=a.DEPTH24_STENCIL8:v===vn?B=a.DEPTH32F_STENCIL8:v===Cr&&(B=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$i||v===Ha?B=a.DEPTH_COMPONENT24:v===vn?B=a.DEPTH_COMPONENT32F:v===Cr&&(B=a.DEPTH_COMPONENT16),B}function R(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==Gt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){let v=E.target;v.removeEventListener("dispose",A),P(v),v.isVideoTexture&&d.delete(v)}function I(E){let v=E.target;v.removeEventListener("dispose",I),w(v)}function P(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,J=h.get(B);if(J){let ae=J[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(E),Object.keys(J).length===0&&h.delete(B)}n.remove(E)}function M(E){let v=n.get(E);a.deleteTexture(v.__webglTexture);let B=E.source,J=h.get(B);delete J[v.__cacheKey],s.memory.textures--}function w(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ae=0;ae<v.__webglFramebuffer[J].length;ae++)a.deleteFramebuffer(v.__webglFramebuffer[J][ae]);else a.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)a.deleteFramebuffer(v.__webglFramebuffer[J]);else a.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&a.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&a.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&a.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&a.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=E.textures;for(let J=0,ae=B.length;J<ae;J++){let ee=n.get(B[J]);ee.__webglTexture&&(a.deleteTexture(ee.__webglTexture),s.memory.textures--),n.remove(B[J])}n.remove(E)}let k=0;function X(){k=0}function z(){let E=k;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),k+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function V(E,v){let B=n.get(E);if(E.isVideoTexture&&he(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(B,E,v);return}}t.bindTexture(a.TEXTURE_2D,B.__webglTexture,a.TEXTURE0+v)}function G(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){L(B,E,v);return}t.bindTexture(a.TEXTURE_2D_ARRAY,B.__webglTexture,a.TEXTURE0+v)}function ie(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){L(B,E,v);return}t.bindTexture(a.TEXTURE_3D,B.__webglTexture,a.TEXTURE0+v)}function q(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){H(B,E,v);return}t.bindTexture(a.TEXTURE_CUBE_MAP,B.__webglTexture,a.TEXTURE0+v)}let ce={[Zn]:a.REPEAT,[jn]:a.CLAMP_TO_EDGE,[Rr]:a.MIRRORED_REPEAT},le={[Ft]:a.NEAREST,[od]:a.NEAREST_MIPMAP_NEAREST,[Ra]:a.NEAREST_MIPMAP_LINEAR,[Gt]:a.LINEAR,[Mr]:a.LINEAR_MIPMAP_NEAREST,[Rn]:a.LINEAR_MIPMAP_LINEAR},ge={[$p]:a.NEVER,[im]:a.ALWAYS,[Jp]:a.LESS,[fu]:a.LEQUAL,[Qp]:a.EQUAL,[nm]:a.GEQUAL,[em]:a.GREATER,[tm]:a.NOTEQUAL};function D(E,v){if(v.type===vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Gt||v.magFilter===Mr||v.magFilter===Ra||v.magFilter===Rn||v.minFilter===Gt||v.minFilter===Mr||v.minFilter===Ra||v.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(E,a.TEXTURE_WRAP_S,ce[v.wrapS]),a.texParameteri(E,a.TEXTURE_WRAP_T,ce[v.wrapT]),(E===a.TEXTURE_3D||E===a.TEXTURE_2D_ARRAY)&&a.texParameteri(E,a.TEXTURE_WRAP_R,ce[v.wrapR]),a.texParameteri(E,a.TEXTURE_MAG_FILTER,le[v.magFilter]),a.texParameteri(E,a.TEXTURE_MIN_FILTER,le[v.minFilter]),v.compareFunction&&(a.texParameteri(E,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(E,a.TEXTURE_COMPARE_FUNC,ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ft||v.minFilter!==Ra&&v.minFilter!==Rn||v.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");a.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function U(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));let J=v.source,ae=h.get(J);ae===void 0&&(ae={},h.set(J,ae));let ee=Y(v);if(ee!==E.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:a.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ae[ee].usedTimes++;let Se=ae[E.__cacheKey];Se!==void 0&&(ae[E.__cacheKey].usedTimes--,Se.usedTimes===0&&M(v)),E.__cacheKey=ee,E.__webglTexture=ae[ee].texture}return B}function L(E,v,B){let J=a.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=a.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=a.TEXTURE_3D);let ae=U(E,v),ee=v.source;t.bindTexture(J,E.__webglTexture,a.TEXTURE0+B);let Se=n.get(ee);if(ee.version!==Se.__version||ae===!0){t.activeTexture(a.TEXTURE0+B);let pe=Ze.getPrimaries(Ze.workingColorSpace),ve=v.colorSpace===In?null:Ze.getPrimaries(v.colorSpace),Ke=v.colorSpace===In||pe===ve?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let de=x(v.image,!1,i.maxTextureSize);de=Re(v,de);let Te=r.convert(v.format,v.colorSpace),Oe=r.convert(v.type),Be=y(v.internalFormat,Te,Oe,v.colorSpace,v.isVideoTexture);D(J,v);let Ae,$e=v.mipmaps,Xe=v.isVideoTexture!==!0,dt=Se.__version===void 0||ae===!0,N=ee.dataReady,be=R(v,de);if(v.isDepthTexture)Be=b(v.format===Va,v.type),dt&&(Xe?t.texStorage2D(a.TEXTURE_2D,1,Be,de.width,de.height):t.texImage2D(a.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Oe,null));else if(v.isDataTexture)if($e.length>0){Xe&&dt&&t.texStorage2D(a.TEXTURE_2D,be,Be,$e[0].width,$e[0].height);for(let $=0,ne=$e.length;$<ne;$++)Ae=$e[$],Xe?N&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Te,Oe,Ae.data):t.texImage2D(a.TEXTURE_2D,$,Be,Ae.width,Ae.height,0,Te,Oe,Ae.data);v.generateMipmaps=!1}else Xe?(dt&&t.texStorage2D(a.TEXTURE_2D,be,Be,de.width,de.height),N&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,de.width,de.height,Te,Oe,de.data)):t.texImage2D(a.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Oe,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Xe&&dt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,be,Be,$e[0].width,$e[0].height,de.depth);for(let $=0,ne=$e.length;$<ne;$++)if(Ae=$e[$],v.format!==rn)if(Te!==null)if(Xe){if(N)if(v.layerUpdates.size>0){let we=Th(Ae.width,Ae.height,v.format,v.type);for(let _e of v.layerUpdates){let Ve=Ae.data.subarray(_e*we/Ae.data.BYTES_PER_ELEMENT,(_e+1)*we/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,_e,Ae.width,Ae.height,1,Te,Ve)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,de.depth,Te,Ae.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,$,Be,Ae.width,Ae.height,de.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?N&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,de.depth,Te,Oe,Ae.data):t.texImage3D(a.TEXTURE_2D_ARRAY,$,Be,Ae.width,Ae.height,de.depth,0,Te,Oe,Ae.data)}else{Xe&&dt&&t.texStorage2D(a.TEXTURE_2D,be,Be,$e[0].width,$e[0].height);for(let $=0,ne=$e.length;$<ne;$++)Ae=$e[$],v.format!==rn?Te!==null?Xe?N&&t.compressedTexSubImage2D(a.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(a.TEXTURE_2D,$,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?N&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Te,Oe,Ae.data):t.texImage2D(a.TEXTURE_2D,$,Be,Ae.width,Ae.height,0,Te,Oe,Ae.data)}else if(v.isDataArrayTexture)if(Xe){if(dt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,be,Be,de.width,de.height,de.depth),N)if(v.layerUpdates.size>0){let $=Th(de.width,de.height,v.format,v.type);for(let ne of v.layerUpdates){let we=de.data.subarray(ne*$/de.data.BYTES_PER_ELEMENT,(ne+1)*$/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ne,de.width,de.height,1,Te,Oe,we)}v.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Oe,de.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Be,de.width,de.height,de.depth,0,Te,Oe,de.data);else if(v.isData3DTexture)Xe?(dt&&t.texStorage3D(a.TEXTURE_3D,be,Be,de.width,de.height,de.depth),N&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Oe,de.data)):t.texImage3D(a.TEXTURE_3D,0,Be,de.width,de.height,de.depth,0,Te,Oe,de.data);else if(v.isFramebufferTexture){if(dt)if(Xe)t.texStorage2D(a.TEXTURE_2D,be,Be,de.width,de.height);else{let $=de.width,ne=de.height;for(let we=0;we<be;we++)t.texImage2D(a.TEXTURE_2D,we,Be,$,ne,0,Te,Oe,null),$>>=1,ne>>=1}}else if($e.length>0){if(Xe&&dt){let $=ue($e[0]);t.texStorage2D(a.TEXTURE_2D,be,Be,$.width,$.height)}for(let $=0,ne=$e.length;$<ne;$++)Ae=$e[$],Xe?N&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Te,Oe,Ae):t.texImage2D(a.TEXTURE_2D,$,Be,Te,Oe,Ae);v.generateMipmaps=!1}else if(Xe){if(dt){let $=ue(de);t.texStorage2D(a.TEXTURE_2D,be,Be,$.width,$.height)}N&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Te,Oe,de)}else t.texImage2D(a.TEXTURE_2D,0,Be,Te,Oe,de);m(v)&&u(J),Se.__version=ee.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function H(E,v,B){if(v.image.length!==6)return;let J=U(E,v),ae=v.source;t.bindTexture(a.TEXTURE_CUBE_MAP,E.__webglTexture,a.TEXTURE0+B);let ee=n.get(ae);if(ae.version!==ee.__version||J===!0){t.activeTexture(a.TEXTURE0+B);let Se=Ze.getPrimaries(Ze.workingColorSpace),pe=v.colorSpace===In?null:Ze.getPrimaries(v.colorSpace),ve=v.colorSpace===In||Se===pe?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,v.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,v.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ke=v.isCompressedTexture||v.image[0].isCompressedTexture,de=v.image[0]&&v.image[0].isDataTexture,Te=[];for(let ne=0;ne<6;ne++)!Ke&&!de?Te[ne]=x(v.image[ne],!0,i.maxCubemapSize):Te[ne]=de?v.image[ne].image:v.image[ne],Te[ne]=Re(v,Te[ne]);let Oe=Te[0],Be=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),$e=y(v.internalFormat,Be,Ae,v.colorSpace),Xe=v.isVideoTexture!==!0,dt=ee.__version===void 0||J===!0,N=ae.dataReady,be=R(v,Oe);D(a.TEXTURE_CUBE_MAP,v);let $;if(Ke){Xe&&dt&&t.texStorage2D(a.TEXTURE_CUBE_MAP,be,$e,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){$=Te[ne].mipmaps;for(let we=0;we<$.length;we++){let _e=$[we];v.format!==rn?Be!==null?Xe?N&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,_e.width,_e.height,Be,_e.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,$e,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?N&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,_e.width,_e.height,Be,Ae,_e.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,$e,_e.width,_e.height,0,Be,Ae,_e.data)}}}else{if($=v.mipmaps,Xe&&dt){$.length>0&&be++;let ne=ue(Te[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,be,$e,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(de){Xe?N&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Te[ne].width,Te[ne].height,Be,Ae,Te[ne].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,$e,Te[ne].width,Te[ne].height,0,Be,Ae,Te[ne].data);for(let we=0;we<$.length;we++){let Ve=$[we].image[ne].image;Xe?N&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Ve.width,Ve.height,Be,Ae,Ve.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,$e,Ve.width,Ve.height,0,Be,Ae,Ve.data)}}else{Xe?N&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Be,Ae,Te[ne]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,$e,Be,Ae,Te[ne]);for(let we=0;we<$.length;we++){let _e=$[we];Xe?N&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Be,Ae,_e.image[ne]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,$e,Be,Ae,_e.image[ne])}}}m(v)&&u(a.TEXTURE_CUBE_MAP),ee.__version=ae.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Z(E,v,B,J,ae,ee){let Se=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),ve=y(B.internalFormat,Se,pe,B.colorSpace),Ke=n.get(v),de=n.get(B);if(de.__renderTarget=v,!Ke.__hasExternalTextures){let Te=Math.max(1,v.width>>ee),Oe=Math.max(1,v.height>>ee);ae===a.TEXTURE_3D||ae===a.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,ve,Te,Oe,v.depth,0,Se,pe,null):t.texImage2D(ae,ee,ve,Te,Oe,0,Se,pe,null)}t.bindFramebuffer(a.FRAMEBUFFER,E),ye(v)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,J,ae,de.__webglTexture,0,re(v)):(ae===a.TEXTURE_2D||ae>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,J,ae,de.__webglTexture,ee),t.bindFramebuffer(a.FRAMEBUFFER,null)}function W(E,v,B){if(a.bindRenderbuffer(a.RENDERBUFFER,E),v.depthBuffer){let J=v.depthTexture,ae=J&&J.isDepthTexture?J.type:null,ee=b(v.stencilBuffer,ae),Se=v.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,pe=re(v);ye(v)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,pe,ee,v.width,v.height):B?a.renderbufferStorageMultisample(a.RENDERBUFFER,pe,ee,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,ee,v.width,v.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Se,a.RENDERBUFFER,E)}else{let J=v.textures;for(let ae=0;ae<J.length;ae++){let ee=J[ae],Se=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),ve=y(ee.internalFormat,Se,pe,ee.colorSpace),Ke=re(v);B&&ye(v)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ke,ve,v.width,v.height):ye(v)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ke,ve,v.width,v.height):a.renderbufferStorage(a.RENDERBUFFER,ve,v.width,v.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function se(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let ae=J.__webglTexture,ee=re(v);if(v.depthTexture.format===Na)ye(v)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0,ee):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,ae,0);else if(v.depthTexture.format===Va)ye(v)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0,ee):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Me(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=J}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");se(v.__webglFramebuffer,E)}else if(B){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=a.createRenderbuffer(),W(v.__webglDepthbuffer[J],E,!1);else{let ae=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer[J];a.bindRenderbuffer(a.RENDERBUFFER,ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,ae,a.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=a.createRenderbuffer(),W(v.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,ae),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,ae)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ie(E,v,B){let J=n.get(E);v!==void 0&&Z(J.__webglFramebuffer,E,E.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),B!==void 0&&Me(E)}function Ce(E){let v=E.texture,B=n.get(E),J=n.get(v);E.addEventListener("dispose",I);let ae=E.textures,ee=E.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=a.createTexture()),J.__version=v.version,s.memory.textures++),ee){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let ve=0;ve<v.mipmaps.length;ve++)B.__webglFramebuffer[pe][ve]=a.createFramebuffer()}else B.__webglFramebuffer[pe]=a.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<v.mipmaps.length;pe++)B.__webglFramebuffer[pe]=a.createFramebuffer()}else B.__webglFramebuffer=a.createFramebuffer();if(Se)for(let pe=0,ve=ae.length;pe<ve;pe++){let Ke=n.get(ae[pe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=a.createTexture(),s.memory.textures++)}if(E.samples>0&&ye(E)===!1){B.__webglMultisampledFramebuffer=a.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let ve=ae[pe];B.__webglColorRenderbuffer[pe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Ke=r.convert(ve.format,ve.colorSpace),de=r.convert(ve.type),Te=y(ve.internalFormat,Ke,de,ve.colorSpace,E.isXRRenderTarget===!0),Oe=re(E);a.renderbufferStorageMultisample(a.RENDERBUFFER,Oe,Te,E.width,E.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+pe,a.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}a.bindRenderbuffer(a.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=a.createRenderbuffer(),W(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ee){t.bindTexture(a.TEXTURE_CUBE_MAP,J.__webglTexture),D(a.TEXTURE_CUBE_MAP,v);for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)Z(B.__webglFramebuffer[pe][ve],E,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else Z(B.__webglFramebuffer[pe],E,v,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(v)&&u(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let pe=0,ve=ae.length;pe<ve;pe++){let Ke=ae[pe],de=n.get(Ke);t.bindTexture(a.TEXTURE_2D,de.__webglTexture),D(a.TEXTURE_2D,Ke),Z(B.__webglFramebuffer,E,Ke,a.COLOR_ATTACHMENT0+pe,a.TEXTURE_2D,0),m(Ke)&&u(a.TEXTURE_2D)}t.unbindTexture()}else{let pe=a.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),D(pe,v),v.mipmaps&&v.mipmaps.length>0)for(let ve=0;ve<v.mipmaps.length;ve++)Z(B.__webglFramebuffer[ve],E,v,a.COLOR_ATTACHMENT0,pe,ve);else Z(B.__webglFramebuffer,E,v,a.COLOR_ATTACHMENT0,pe,0);m(v)&&u(pe),t.unbindTexture()}E.depthBuffer&&Me(E)}function Q(E){let v=E.textures;for(let B=0,J=v.length;B<J;B++){let ae=v[B];if(m(ae)){let ee=_(E),Se=n.get(ae).__webglTexture;t.bindTexture(ee,Se),u(ee),t.unbindTexture()}}}let oe=[],C=[];function Ee(E){if(E.samples>0){if(ye(E)===!1){let v=E.textures,B=E.width,J=E.height,ae=a.COLOR_BUFFER_BIT,ee=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Se=n.get(E),pe=v.length>1;if(pe)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ae|=a.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ae|=a.STENCIL_BUFFER_BIT)),pe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let Ke=n.get(v[ve]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Ke,0)}a.blitFramebuffer(0,0,B,J,0,0,B,J,ae,a.NEAREST),c===!0&&(oe.length=0,C.length=0,oe.push(a.COLOR_ATTACHMENT0+ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(oe.push(ee),C.push(ee),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,C)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),pe)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let Ke=n.get(v[ve]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Se.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ve,a.TEXTURE_2D,Ke,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let v=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[v])}}}function re(E){return Math.min(i.maxSamples,E.samples)}function ye(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function he(E){let v=s.render.frame;d.get(E)!==v&&(d.set(E,v),E.update())}function Re(E,v){let B=E.colorSpace,J=E.format,ae=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Bt&&B!==In&&(Ze.getTransfer(B)===ot?(J!==rn||ae!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function ue(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=Ie,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ye}function dx(a,e){function t(n,i=In){let r,s=Ze.getTransfer(i);if(n===$n)return a.UNSIGNED_BYTE;if(n===ld)return a.UNSIGNED_SHORT_4_4_4_4;if(n===dd)return a.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return a.BYTE;if(n===tu)return a.SHORT;if(n===Cr)return a.UNSIGNED_SHORT;if(n===cd)return a.INT;if(n===$i)return a.UNSIGNED_INT;if(n===vn)return a.FLOAT;if(n===Gr)return a.HALF_FLOAT;if(n===iu)return a.ALPHA;if(n===au)return a.RGB;if(n===rn)return a.RGBA;if(n===ru)return a.LUMINANCE;if(n===su)return a.LUMINANCE_ALPHA;if(n===Na)return a.DEPTH_COMPONENT;if(n===Va)return a.DEPTH_STENCIL;if(n===fd)return a.RED;if(n===hd)return a.RED_INTEGER;if(n===ou)return a.RG;if(n===ud)return a.RG_INTEGER;if(n===pd)return a.RGBA_INTEGER;if(n===Hs||n===Vs||n===Gs||n===Ws)if(s===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===$c||n===Jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return s===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===al||n===rl||n===sl||n===ol||n===cl||n===ll||n===dl||n===fl||n===hl||n===ul||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return s===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xs||n===bl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xs)return s===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===xl||n===yl||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ha?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}var Ul=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},at=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),u=this._getHandJoint(l,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new It,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Pn{constructor(e,t){super();let n=this,i=null,r=1,s=null,o="local-floor",c=1,l=null,d=null,f=null,h=null,p=null,g=null,x=new Ol,m=t.getContextAttributes(),u=null,_=null,y=[],b=[],R=new te,A=null,I=new Mt;I.viewport=new tt;let P=new Mt;P.viewport=new tt;let M=[I,P],w=new Ul,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let H=y[L];return H===void 0&&(H=new Tr,y[L]=H),H.getTargetRaySpace()},this.getControllerGrip=function(L){let H=y[L];return H===void 0&&(H=new Tr,y[L]=H),H.getGripSpace()},this.getHand=function(L){let H=y[L];return H===void 0&&(H=new Tr,y[L]=H),H.getHandSpace()};function z(L){let H=b.indexOf(L.inputSource);if(H===-1)return;let Z=y[H];Z!==void 0&&(Z.update(L.inputSource,L.frame,l||s),Z.dispatchEvent({type:L.type,data:L.inputSource}))}function Y(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",V);for(let L=0;L<y.length;L++){let H=b[L];H!==null&&(b[L]=null,y[L].disconnect(H))}k=null,X=null,x.reset(),e.setRenderTarget(u),p=null,h=null,f=null,i=null,_=null,U.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,H),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Jn(p.framebufferWidth,p.framebufferHeight,{format:rn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let H=null,Z=null,W=null;m.depth&&(W=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=m.stencil?Va:Na,Z=m.stencil?Ha:$i);let se={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(se),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Jn(h.textureWidth,h.textureHeight,{format:rn,type:$n,depthTexture:new no(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await i.requestReferenceSpace(o),U.setContext(i),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(L){for(let H=0;H<L.removed.length;H++){let Z=L.removed[H],W=b.indexOf(Z);W>=0&&(b[W]=null,y[W].disconnect(Z))}for(let H=0;H<L.added.length;H++){let Z=L.added[H],W=b.indexOf(Z);if(W===-1){for(let Me=0;Me<y.length;Me++)if(Me>=b.length){b.push(Z),W=Me;break}else if(b[Me]===null){b[Me]=Z,W=Me;break}if(W===-1)break}let se=y[W];se&&se.connect(Z)}}let G=new T,ie=new T;function q(L,H,Z){G.setFromMatrixPosition(H.matrixWorld),ie.setFromMatrixPosition(Z.matrixWorld);let W=G.distanceTo(ie),se=H.projectionMatrix.elements,Me=Z.projectionMatrix.elements,Ie=se[14]/(se[10]-1),Ce=se[14]/(se[10]+1),Q=(se[9]+1)/se[5],oe=(se[9]-1)/se[5],C=(se[8]-1)/se[0],Ee=(Me[8]+1)/Me[0],re=Ie*C,ye=Ie*Ee,he=W/(-C+Ee),Re=he*-C;if(H.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Re),L.translateZ(he),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),se[10]===-1)L.projectionMatrix.copy(H.projectionMatrix),L.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ue=Ie+he,E=Ce+he,v=re-Re,B=ye+(W-Re),J=Q*Ce/E*ue,ae=oe*Ce/E*ue;L.projectionMatrix.makePerspective(v,B,J,ae,ue,E),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ce(L,H){H===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(H.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let H=L.near,Z=L.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),w.near=P.near=I.near=H,w.far=P.far=I.far=Z,(k!==w.near||X!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),k=w.near,X=w.far),I.layers.mask=L.layers.mask|2,P.layers.mask=L.layers.mask|4,w.layers.mask=I.layers.mask|P.layers.mask;let W=L.parent,se=w.cameras;ce(w,W);for(let Me=0;Me<se.length;Me++)ce(se[Me],W);se.length===2?q(w,I,P):w.projectionMatrix.copy(I.projectionMatrix),le(L,w,W)};function le(L,H,Z){Z===null?L.matrix.copy(H.matrixWorld):(L.matrix.copy(Z.matrixWorld),L.matrix.invert(),L.matrix.multiply(H.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(H.projectionMatrix),L.projectionMatrixInverse.copy(H.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Xa*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(L){c=L,h!==null&&(h.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let ge=null;function D(L,H){if(d=H.getViewerPose(l||s),g=H,d!==null){let Z=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let W=!1;Z.length!==w.cameras.length&&(w.cameras.length=0,W=!0);for(let Me=0;Me<Z.length;Me++){let Ie=Z[Me],Ce=null;if(p!==null)Ce=p.getViewport(Ie);else{let oe=f.getViewSubImage(h,Ie);Ce=oe.viewport,Me===0&&(e.setRenderTargetTextures(_,oe.colorTexture,h.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(_))}let Q=M[Me];Q===void 0&&(Q=new Mt,Q.layers.enable(Me),Q.viewport=new tt,M[Me]=Q),Q.matrix.fromArray(Ie.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ie.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Me===0&&(w.matrix.copy(Q.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),W===!0&&w.cameras.push(Q)}let se=i.enabledFeatures;if(se&&se.includes("depth-sensing")){let Me=f.getDepthInformation(Z[0]);Me&&Me.isValid&&Me.texture&&x.init(e,Me,i.renderState)}}for(let Z=0;Z<y.length;Z++){let W=b[Z],se=y[Z];W!==null&&se!==void 0&&se.update(W,H,l||s)}ge&&ge(L,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let U=new mu;U.setAnimationLoop(D),this.setAnimationLoop=function(L){ge=L},this.dispose=function(){}}},qi=new kn,px=new Fe;function mx(a,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,pu(a)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,_,y,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u)):u.isMeshStandardMaterial?(r(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,b)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,_,y):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Wt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Wt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=e.get(u),y=_.envMap,b=_.envMapRotation;y&&(m.envMap.value=y,qi.copy(b),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(qi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,_,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=y*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Wt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gx(a,e,t,n){let i={},r={},s=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let b=y.program;n.uniformBlockBinding(_,b)}function l(_,y){let b=i[_.id];b===void 0&&(g(_),b=d(_),i[_.id]=b,_.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(_,R);let A=e.render.frame;r[_.id]!==A&&(h(_),r[_.id]=A)}function d(_){let y=f();_.__bindingPointIndex=y;let b=a.createBuffer(),R=_.__size,A=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,b),a.bufferData(a.UNIFORM_BUFFER,R,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,b),b}function f(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let y=i[_.id],b=_.uniforms,R=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let A=0,I=b.length;A<I;A++){let P=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,w=P.length;M<w;M++){let k=P[M];if(p(k,A,M,R)===!0){let X=k.__offset,z=Array.isArray(k.value)?k.value:[k.value],Y=0;for(let V=0;V<z.length;V++){let G=z[V],ie=x(G);typeof G=="number"||typeof G=="boolean"?(k.__data[0]=G,a.bufferSubData(a.UNIFORM_BUFFER,X+Y,k.__data)):G.isMatrix3?(k.__data[0]=G.elements[0],k.__data[1]=G.elements[1],k.__data[2]=G.elements[2],k.__data[3]=0,k.__data[4]=G.elements[3],k.__data[5]=G.elements[4],k.__data[6]=G.elements[5],k.__data[7]=0,k.__data[8]=G.elements[6],k.__data[9]=G.elements[7],k.__data[10]=G.elements[8],k.__data[11]=0):(G.toArray(k.__data,Y),Y+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,X,k.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(_,y,b,R){let A=_.value,I=y+"_"+b;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{let P=R[I];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[I]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){let y=_.uniforms,b=0,R=16;for(let I=0,P=y.length;I<P;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let w=0,k=M.length;w<k;w++){let X=M[w],z=Array.isArray(X.value)?X.value:[X.value];for(let Y=0,V=z.length;Y<V;Y++){let G=z[Y],ie=x(G),q=b%R,ce=q%ie.boundary,le=q+ce;b+=ce,le!==0&&R-le<ie.storage&&(b+=R-le),X.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=b,b+=ie.storage}}}let A=b%R;return A>0&&(b+=R-A),_.__size=b,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let b=s.indexOf(y.__bindingPointIndex);s.splice(b,1),a.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function u(){for(let _ in i)a.deleteBuffer(i[_]);s=[],i={},r={}}return{bind:c,update:l,dispose:u}}var io=class{constructor(e={}){let{canvas:t=ym(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let g=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=wi,this.toneMappingExposure=1;let b=this,R=!1,A=0,I=0,P=null,M=-1,w=null,k=new tt,X=new tt,z=null,Y=new De(0),V=0,G=t.width,ie=t.height,q=1,ce=null,le=null,ge=new tt(0,0,G,ie),D=new tt(0,0,G,ie),U=!1,L=new kr,H=!1,Z=!1,W=new Fe,se=new Fe,Me=new T,Ie=new tt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function oe(){return P===null?q:1}let C=n;function Ee(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",_e,!1),C===null){let O="webgl2";if(C=Ee(O,S),C===null)throw Ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let re,ye,he,Re,ue,E,v,B,J,ae,ee,Se,pe,ve,Ke,de,Te,Oe,Be,Ae,$e,Xe,dt,N;function be(){re=new k0(C),re.init(),Xe=new dx(C,re),ye=new T0(C,re,e,Xe),he=new ox(C,re),ye.reverseDepthBuffer&&h&&he.buffers.depth.setReversed(!0),Re=new N0(C),ue=new Y_,E=new lx(C,re,he,ue,ye,Xe,Re),v=new I0(b),B=new P0(b),J=new Vm(C),dt=new S0(C,J),ae=new L0(C,J,Re,dt),ee=new O0(C,ae,J,Re),Be=new U0(C,ye,E),de=new A0(ue),Se=new j_(b,v,B,re,ye,dt,de),pe=new mx(b,ue),ve=new Z_,Ke=new nx(re),Oe=new M0(b,v,B,he,ee,p,c),Te=new rx(b,ee,ye),N=new gx(C,Re,ye,he),Ae=new E0(C,re,Re),$e=new D0(C,re,Re),Re.programs=Se.programs,b.capabilities=ye,b.extensions=re,b.properties=ue,b.renderLists=ve,b.shadowMap=Te,b.state=he,b.info=Re}be();let $=new Fl(b,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(G,ie,!1))},this.getSize=function(S){return S.set(G,ie)},this.setSize=function(S,O,j=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,ie=O,t.width=Math.floor(S*q),t.height=Math.floor(O*q),j===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(G*q,ie*q).floor()},this.setDrawingBufferSize=function(S,O,j){G=S,ie=O,q=j,t.width=Math.floor(S*j),t.height=Math.floor(O*j),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(k)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,O,j,K){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,O,j,K),he.viewport(k.copy(ge).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(D)},this.setScissor=function(S,O,j,K){S.isVector4?D.set(S.x,S.y,S.z,S.w):D.set(S,O,j,K),he.scissor(X.copy(D).multiplyScalar(q).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(S){he.setScissorTest(U=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){le=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(S=!0,O=!0,j=!0){let K=0;if(S){let F=!1;if(P!==null){let fe=P.texture.format;F=fe===pd||fe===ud||fe===hd}if(F){let fe=P.texture.type,xe=fe===$n||fe===$i||fe===Cr||fe===Ha||fe===ld||fe===dd,Pe=Oe.getClearColor(),ke=Oe.getClearAlpha(),He=Pe.r,Ge=Pe.g,Le=Pe.b;xe?(g[0]=He,g[1]=Ge,g[2]=Le,g[3]=ke,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=He,x[1]=Ge,x[2]=Le,x[3]=ke,C.clearBufferiv(C.COLOR,0,x))}else K|=C.COLOR_BUFFER_BIT}O&&(K|=C.DEPTH_BUFFER_BIT),j&&(K|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ve.dispose(),Ke.dispose(),ue.dispose(),v.dispose(),B.dispose(),ee.dispose(),dt.dispose(),N.dispose(),Se.dispose(),$.dispose(),$.removeEventListener("sessionstart",yf),$.removeEventListener("sessionend",vf),zi.stop()};function ne(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=Re.autoReset,O=Te.enabled,j=Te.autoUpdate,K=Te.needsUpdate,F=Te.type;be(),Re.autoReset=S,Te.enabled=O,Te.autoUpdate=j,Te.needsUpdate=K,Te.type=F}function _e(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ve(S){let O=S.target;O.removeEventListener("dispose",Ve),bt(O)}function bt(S){Nt(S),ue.remove(S)}function Nt(S){let O=ue.get(S).programs;O!==void 0&&(O.forEach(function(j){Se.releaseProgram(j)}),S.isShaderMaterial&&Se.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,j,K,F,fe){O===null&&(O=Ce);let xe=F.isMesh&&F.matrixWorld.determinant()<0,Pe=cp(S,O,j,K,F);he.setMaterial(K,xe);let ke=j.index,He=1;if(K.wireframe===!0){if(ke=ae.getWireframeAttribute(j),ke===void 0)return;He=2}let Ge=j.drawRange,Le=j.attributes.position,et=Ge.start*He,ft=(Ge.start+Ge.count)*He;fe!==null&&(et=Math.max(et,fe.start*He),ft=Math.min(ft,(fe.start+fe.count)*He)),ke!==null?(et=Math.max(et,0),ft=Math.min(ft,ke.count)):Le!=null&&(et=Math.max(et,0),ft=Math.min(ft,Le.count));let ht=ft-et;if(ht<0||ht===1/0)return;dt.setup(F,K,Pe,j,ke);let Vt,nt=Ae;if(ke!==null&&(Vt=J.get(ke),nt=$e,nt.setIndex(Vt)),F.isMesh)K.wireframe===!0?(he.setLineWidth(K.wireframeLinewidth*oe()),nt.setMode(C.LINES)):nt.setMode(C.TRIANGLES);else if(F.isLine){let Ne=K.linewidth;Ne===void 0&&(Ne=1),he.setLineWidth(Ne*oe()),F.isLineSegments?nt.setMode(C.LINES):F.isLineLoop?nt.setMode(C.LINE_LOOP):nt.setMode(C.LINE_STRIP)}else F.isPoints?nt.setMode(C.POINTS):F.isSprite&&nt.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)nt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ne=F._multiDrawStarts,Fn=F._multiDrawCounts,it=F._multiDrawCount,mn=ke?J.get(ke).bytesPerElement:1,la=ue.get(K).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)la.setValue(C,"_gl_DrawID",Zt),nt.render(Ne[Zt]/mn,Fn[Zt])}else if(F.isInstancedMesh)nt.renderInstances(et,ht,F.count);else if(j.isInstancedBufferGeometry){let Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fn=Math.min(j.instanceCount,Ne);nt.renderInstances(et,ht,Fn)}else nt.render(et,ht)};function rt(S,O,j){S.transparent===!0&&S.side===Pt&&S.forceSinglePass===!1?(S.side=Wt,S.needsUpdate=!0,ss(S,O,j),S.side=Cn,S.needsUpdate=!0,ss(S,O,j),S.side=Pt):ss(S,O,j)}this.compile=function(S,O,j=null){j===null&&(j=S),u=Ke.get(j),u.init(O),y.push(u),j.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),S!==j&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let K=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let fe=F.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){let Pe=fe[xe];rt(Pe,j,F),K.add(Pe)}else rt(fe,j,F),K.add(fe)}),y.pop(),u=null,K},this.compileAsync=function(S,O,j=null){let K=this.compile(S,O,j);return new Promise(F=>{function fe(){if(K.forEach(function(xe){ue.get(xe).currentProgram.isReady()&&K.delete(xe)}),K.size===0){F(S);return}setTimeout(fe,10)}re.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let pn=null;function On(S){pn&&pn(S)}function yf(){zi.stop()}function vf(){zi.start()}let zi=new mu;zi.setAnimationLoop(On),typeof self!="undefined"&&zi.setContext(self),this.setAnimationLoop=function(S){pn=S,$.setAnimationLoop(S),S===null?zi.stop():zi.start()},$.addEventListener("sessionstart",yf),$.addEventListener("sessionend",vf),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,O,P),u=Ke.get(S,y.length),u.init(O),y.push(u),se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),L.setFromProjectionMatrix(se),Z=this.localClippingEnabled,H=de.init(this.clippingPlanes,Z),m=ve.get(S,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){let fe=b.xr.getDepthSensingMesh();fe!==null&&tc(fe,O,-1/0,b.sortObjects)}tc(S,O,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ce,le),Q=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Q&&Oe.addToRenderList(m,S),this.info.render.frame++,H===!0&&de.beginShadows();let j=u.state.shadowsArray;Te.render(j,S,O),H===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,F=m.transmissive;if(u.setupLights(),O.isArrayCamera){let fe=O.cameras;if(F.length>0)for(let xe=0,Pe=fe.length;xe<Pe;xe++){let ke=fe[xe];Mf(K,F,S,ke)}Q&&Oe.render(S);for(let xe=0,Pe=fe.length;xe<Pe;xe++){let ke=fe[xe];wf(m,S,ke,ke.viewport)}}else F.length>0&&Mf(K,F,S,O),Q&&Oe.render(S),wf(m,S,O);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(b,S,O),dt.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(u=y[y.length-1],H===!0&&de.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function tc(S,O,j,K){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||L.intersectsSprite(S)){K&&Ie.setFromMatrixPosition(S.matrixWorld).applyMatrix4(se);let xe=ee.update(S),Pe=S.material;Pe.visible&&m.push(S,xe,Pe,j,Ie.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||L.intersectsObject(S))){let xe=ee.update(S),Pe=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ie.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ie.copy(xe.boundingSphere.center)),Ie.applyMatrix4(S.matrixWorld).applyMatrix4(se)),Array.isArray(Pe)){let ke=xe.groups;for(let He=0,Ge=ke.length;He<Ge;He++){let Le=ke[He],et=Pe[Le.materialIndex];et&&et.visible&&m.push(S,xe,et,j,Ie.z,Le)}}else Pe.visible&&m.push(S,xe,Pe,j,Ie.z,null)}}let fe=S.children;for(let xe=0,Pe=fe.length;xe<Pe;xe++)tc(fe[xe],O,j,K)}function wf(S,O,j,K){let F=S.opaque,fe=S.transmissive,xe=S.transparent;u.setupLightsView(j),H===!0&&de.setGlobalState(b.clippingPlanes,j),K&&he.viewport(k.copy(K)),F.length>0&&rs(F,O,j),fe.length>0&&rs(fe,O,j),xe.length>0&&rs(xe,O,j),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Mf(S,O,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Jn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Gr:$n,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let fe=u.state.transmissionRenderTarget[K.id],xe=K.viewport||k;fe.setSize(xe.z,xe.w);let Pe=b.getRenderTarget();b.setRenderTarget(fe),b.getClearColor(Y),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),Q&&Oe.render(j);let ke=b.toneMapping;b.toneMapping=wi;let He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),H===!0&&de.setGlobalState(b.clippingPlanes,K),rs(S,j,K),E.updateMultisampleRenderTarget(fe),E.updateRenderTargetMipmap(fe),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Le=0,et=O.length;Le<et;Le++){let ft=O[Le],ht=ft.object,Vt=ft.geometry,nt=ft.material,Ne=ft.group;if(nt.side===Pt&&ht.layers.test(K.layers)){let Fn=nt.side;nt.side=Wt,nt.needsUpdate=!0,Sf(ht,j,K,Vt,nt,Ne),nt.side=Fn,nt.needsUpdate=!0,Ge=!0}}Ge===!0&&(E.updateMultisampleRenderTarget(fe),E.updateRenderTargetMipmap(fe))}b.setRenderTarget(Pe),b.setClearColor(Y,V),He!==void 0&&(K.viewport=He),b.toneMapping=ke}function rs(S,O,j){let K=O.isScene===!0?O.overrideMaterial:null;for(let F=0,fe=S.length;F<fe;F++){let xe=S[F],Pe=xe.object,ke=xe.geometry,He=K===null?xe.material:K,Ge=xe.group;Pe.layers.test(j.layers)&&Sf(Pe,O,j,ke,He,Ge)}}function Sf(S,O,j,K,F,fe){S.onBeforeRender(b,O,j,K,F,fe),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(b,O,j,K,S,fe),F.transparent===!0&&F.side===Pt&&F.forceSinglePass===!1?(F.side=Wt,F.needsUpdate=!0,b.renderBufferDirect(j,O,K,F,S,fe),F.side=Cn,F.needsUpdate=!0,b.renderBufferDirect(j,O,K,F,S,fe),F.side=Pt):b.renderBufferDirect(j,O,K,F,S,fe),S.onAfterRender(b,O,j,K,F,fe)}function ss(S,O,j){O.isScene!==!0&&(O=Ce);let K=ue.get(S),F=u.state.lights,fe=u.state.shadowsArray,xe=F.state.version,Pe=Se.getParameters(S,F.state,fe,O,j),ke=Se.getProgramCacheKey(Pe),He=K.programs;K.environment=S.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(S.isMeshStandardMaterial?B:v).get(S.envMap||K.environment),K.envMapRotation=K.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",Ve),He=new Map,K.programs=He);let Ge=He.get(ke);if(Ge!==void 0){if(K.currentProgram===Ge&&K.lightsStateVersion===xe)return Tf(S,Pe),Ge}else Pe.uniforms=Se.getUniforms(S),S.onBeforeCompile(Pe,b),Ge=Se.acquireProgram(Pe,ke),He.set(ke,Ge),K.uniforms=Pe.uniforms;let Le=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=de.uniform),Tf(S,Pe),K.needsLights=dp(S),K.lightsStateVersion=xe,K.needsLights&&(Le.ambientLightColor.value=F.state.ambient,Le.lightProbe.value=F.state.probe,Le.directionalLights.value=F.state.directional,Le.directionalLightShadows.value=F.state.directionalShadow,Le.spotLights.value=F.state.spot,Le.spotLightShadows.value=F.state.spotShadow,Le.rectAreaLights.value=F.state.rectArea,Le.ltc_1.value=F.state.rectAreaLTC1,Le.ltc_2.value=F.state.rectAreaLTC2,Le.pointLights.value=F.state.point,Le.pointLightShadows.value=F.state.pointShadow,Le.hemisphereLights.value=F.state.hemi,Le.directionalShadowMap.value=F.state.directionalShadowMap,Le.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Le.spotShadowMap.value=F.state.spotShadowMap,Le.spotLightMatrix.value=F.state.spotLightMatrix,Le.spotLightMap.value=F.state.spotLightMap,Le.pointShadowMap.value=F.state.pointShadowMap,Le.pointShadowMatrix.value=F.state.pointShadowMatrix),K.currentProgram=Ge,K.uniformsList=null,Ge}function Ef(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Tf(S,O){let j=ue.get(S);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function cp(S,O,j,K,F){O.isScene!==!0&&(O=Ce),E.resetTextureUnits();let fe=O.fog,xe=K.isMeshStandardMaterial?O.environment:null,Pe=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bt,ke=(K.isMeshStandardMaterial?B:v).get(K.envMap||xe),He=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ge=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Le=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,ft=!!j.morphAttributes.color,ht=wi;K.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ht=b.toneMapping);let Vt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,nt=Vt!==void 0?Vt.length:0,Ne=ue.get(K),Fn=u.state.lights;if(H===!0&&(Z===!0||S!==w)){let nn=S===w&&K.id===M;de.setState(K,S,nn)}let it=!1;K.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Fn.state.version||Ne.outputColorSpace!==Pe||F.isBatchedMesh&&Ne.batching===!1||!F.isBatchedMesh&&Ne.batching===!0||F.isBatchedMesh&&Ne.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ne.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ne.instancing===!1||!F.isInstancedMesh&&Ne.instancing===!0||F.isSkinnedMesh&&Ne.skinning===!1||!F.isSkinnedMesh&&Ne.skinning===!0||F.isInstancedMesh&&Ne.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ne.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ne.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ne.instancingMorph===!1&&F.morphTexture!==null||Ne.envMap!==ke||K.fog===!0&&Ne.fog!==fe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==de.numPlanes||Ne.numIntersection!==de.numIntersection)||Ne.vertexAlphas!==He||Ne.vertexTangents!==Ge||Ne.morphTargets!==Le||Ne.morphNormals!==et||Ne.morphColors!==ft||Ne.toneMapping!==ht||Ne.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ne.__version=K.version);let mn=Ne.currentProgram;it===!0&&(mn=ss(K,O,F));let la=!1,Zt=!1,cr=!1,ut=mn.getUniforms(),Tn=Ne.uniforms;if(he.useProgram(mn.program)&&(la=!0,Zt=!0,cr=!0),K.id!==M&&(M=K.id,Zt=!0),la||w!==S){he.buffers.depth.getReversed()?(W.copy(S.projectionMatrix),wm(W),Mm(W),ut.setValue(C,"projectionMatrix",W)):ut.setValue(C,"projectionMatrix",S.projectionMatrix),ut.setValue(C,"viewMatrix",S.matrixWorldInverse);let fi=ut.map.cameraPosition;fi!==void 0&&fi.setValue(C,Me.setFromMatrixPosition(S.matrixWorld)),ye.logarithmicDepthBuffer&&ut.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ut.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Zt=!0,cr=!0)}if(F.isSkinnedMesh){ut.setOptional(C,F,"bindMatrix"),ut.setOptional(C,F,"bindMatrixInverse");let nn=F.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ut.setValue(C,"boneTexture",nn.boneTexture,E))}F.isBatchedMesh&&(ut.setOptional(C,F,"batchingTexture"),ut.setValue(C,"batchingTexture",F._matricesTexture,E),ut.setOptional(C,F,"batchingIdTexture"),ut.setValue(C,"batchingIdTexture",F._indirectTexture,E),ut.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(C,"batchingColorTexture",F._colorsTexture,E));let lr=j.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&Be.update(F,j,mn),(Zt||Ne.receiveShadow!==F.receiveShadow)&&(Ne.receiveShadow=F.receiveShadow,ut.setValue(C,"receiveShadow",F.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Tn.envMap.value=ke,Tn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Zt&&(ut.setValue(C,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&lp(Tn,cr),fe&&K.fog===!0&&pe.refreshFogUniforms(Tn,fe),pe.refreshMaterialUniforms(Tn,K,q,ie,u.state.transmissionRenderTarget[S.id]),Oa.upload(C,Ef(Ne),Tn,E)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Oa.upload(C,Ef(Ne),Tn,E),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ut.setValue(C,"center",F.center),ut.setValue(C,"modelViewMatrix",F.modelViewMatrix),ut.setValue(C,"normalMatrix",F.normalMatrix),ut.setValue(C,"modelMatrix",F.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let nn=K.uniformsGroups;for(let fi=0,hi=nn.length;fi<hi;fi++){let Af=nn[fi];N.update(Af,mn),N.bind(Af,mn)}}return mn}function lp(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function dp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,j){ue.get(S.texture).__webglTexture=O,ue.get(S.depthTexture).__webglTexture=j;let K=ue.get(S);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let j=ue.get(S);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,j=0){P=S,A=O,I=j;let K=!0,F=null,fe=!1,xe=!1;if(S){let ke=ue.get(S);if(ke.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),K=!1;else if(ke.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(ke.__hasExternalTextures)E.rebindTextures(S,ue.get(S.texture).__webglTexture,ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Le=S.depthTexture;if(ke.__boundDepthTexture!==Le){if(Le!==null&&ue.has(Le)&&(S.width!==Le.image.width||S.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Ge=ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?F=Ge[O][j]:F=Ge[O],fe=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?F=ue.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[j]:F=Ge,k.copy(S.viewport),X.copy(S.scissor),z=S.scissorTest}else k.copy(ge).multiplyScalar(q).floor(),X.copy(D).multiplyScalar(q).floor(),z=U;if(he.bindFramebuffer(C.FRAMEBUFFER,F)&&K&&he.drawBuffers(S,F),he.viewport(k),he.scissor(X),he.setScissorTest(z),fe){let ke=ue.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,ke.__webglTexture,j)}else if(xe){let ke=ue.get(S.texture),He=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.__webglTexture,j||0,He)}M=-1},this.readRenderTargetPixels=function(S,O,j,K,F,fe,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){he.bindFramebuffer(C.FRAMEBUFFER,Pe);try{let ke=S.texture,He=ke.format,Ge=ke.type;if(!ye.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-K&&j>=0&&j<=S.height-F&&C.readPixels(O,j,K,F,Xe.convert(He),Xe.convert(Ge),fe)}finally{let ke=P!==null?ue.get(P).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,O,j,K,F,fe,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){let ke=S.texture,He=ke.format,Ge=ke.type;if(!ye.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-K&&j>=0&&j<=S.height-F){he.bindFramebuffer(C.FRAMEBUFFER,Pe);let Le=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.bufferData(C.PIXEL_PACK_BUFFER,fe.byteLength,C.STREAM_READ),C.readPixels(O,j,K,F,Xe.convert(He),Xe.convert(Ge),0);let et=P!==null?ue.get(P).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,et);let ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vm(C,ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Le),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,fe),C.deleteBuffer(Le),C.deleteSync(ft),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,j=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let K=Math.pow(2,-j),F=Math.floor(S.image.width*K),fe=Math.floor(S.image.height*K),xe=O!==null?O.x:0,Pe=O!==null?O.y:0;E.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,xe,Pe,F,fe),he.unbindTexture()},this.copyTextureToTexture=function(S,O,j=null,K=null,F=0){S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,S=arguments[1],O=arguments[2],F=arguments[3]||0,j=null);let fe,xe,Pe,ke,He,Ge,Le,et,ft,ht=S.isCompressedTexture?S.mipmaps[F]:S.image;j!==null?(fe=j.max.x-j.min.x,xe=j.max.y-j.min.y,Pe=j.isBox3?j.max.z-j.min.z:1,ke=j.min.x,He=j.min.y,Ge=j.isBox3?j.min.z:0):(fe=ht.width,xe=ht.height,Pe=ht.depth||1,ke=0,He=0,Ge=0),K!==null?(Le=K.x,et=K.y,ft=K.z):(Le=0,et=0,ft=0);let Vt=Xe.convert(O.format),nt=Xe.convert(O.type),Ne;O.isData3DTexture?(E.setTexture3D(O,0),Ne=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Ne=C.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Ne=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let Fn=C.getParameter(C.UNPACK_ROW_LENGTH),it=C.getParameter(C.UNPACK_IMAGE_HEIGHT),mn=C.getParameter(C.UNPACK_SKIP_PIXELS),la=C.getParameter(C.UNPACK_SKIP_ROWS),Zt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge);let cr=S.isDataArrayTexture||S.isData3DTexture,ut=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Tn=ue.get(S),lr=ue.get(O),nn=ue.get(Tn.__renderTarget),fi=ue.get(lr.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,nn.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let hi=0;hi<Pe;hi++)cr&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ue.get(S).__webglTexture,F,Ge+hi),S.isDepthTexture?(ut&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ue.get(O).__webglTexture,F,ft+hi),C.blitFramebuffer(ke,He,fe,xe,Le,et,fe,xe,C.DEPTH_BUFFER_BIT,C.NEAREST)):ut?C.copyTexSubImage3D(Ne,F,Le,et,ft+hi,ke,He,fe,xe):C.copyTexSubImage2D(Ne,F,Le,et,ft+hi,ke,He,fe,xe);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ut?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ne,F,Le,et,ft,fe,xe,Pe,Vt,nt,ht.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Ne,F,Le,et,ft,fe,xe,Pe,Vt,ht.data):C.texSubImage3D(Ne,F,Le,et,ft,fe,xe,Pe,Vt,nt,ht):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,Le,et,fe,xe,Vt,nt,ht.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,Le,et,ht.width,ht.height,Vt,ht.data):C.texSubImage2D(C.TEXTURE_2D,F,Le,et,fe,xe,Vt,nt,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,Fn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,it),C.pixelStorei(C.UNPACK_SKIP_PIXELS,mn),C.pixelStorei(C.UNPACK_SKIP_ROWS,la),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Zt),F===0&&O.generateMipmaps&&C.generateMipmap(Ne),he.unbindTexture()},this.copyTextureToTexture3D=function(S,O,j=null,K=null,F=0){return S.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,S=arguments[2],O=arguments[3],F=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,j,K,F)},this.initRenderTarget=function(S){ue.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){A=0,I=0,P=null,he.reset(),dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var ao=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wl,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new T,Ji=class a{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ti=class extends Xt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sa,pr=new T,Ea=new T,Ta=new T,Aa=new te,mr=new te,yu=new Fe,Is=new T,gr=new T,Rs=new T,Ah=new te,Cc=new te,Ih=new te,Qi=class extends pt{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(t,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new Ji(n,3,0,!1)),Sa.setAttribute("uv",new Ji(n,2,3,!1))}this.geometry=Sa,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ea.setFromMatrixScale(this.matrixWorld),yu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ea.multiplyScalar(-Ta.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let s=this.center;Cs(Is.set(-.5,-.5,0),Ta,s,Ea,i,r),Cs(gr.set(.5,-.5,0),Ta,s,Ea,i,r),Cs(Rs.set(.5,.5,0),Ta,s,Ea,i,r),Ah.set(0,0),Cc.set(1,0),Ih.set(1,1);let o=e.ray.intersectTriangle(Is,gr,Rs,!1,pr);if(o===null&&(Cs(gr.set(-.5,.5,0),Ta,s,Ea,i,r),Cc.set(0,1),o=e.ray.intersectTriangle(Is,Rs,gr,!1,pr),o===null))return;let c=e.ray.origin.distanceTo(pr);c<e.near||c>e.far||t.push({distance:c,point:pr.clone(),uv:xi.getInterpolation(pr,Is,gr,Rs,Ah,Cc,Ih,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cs(a,e,t,n,i,r){Aa.subVectors(a,t).addScalar(.5).multiply(n),i!==void 0?(mr.x=r*Aa.x-i*Aa.y,mr.y=i*Aa.x+r*Aa.y):mr.copy(Aa),a.copy(e),a.x+=mr.x,a.y+=mr.y,a.applyMatrix4(yu)}var Rh=new T,Ch=new tt,Ph=new tt,bx=new T,kh=new Fe,Ps=new T,Pc=new Qt,Lh=new Fe,kc=new Si,ro=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ps),this.boundingBox.expandByPoint(Ps)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ps),this.boundingSphere.expandByPoint(Ps)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pc.copy(this.boundingSphere),Pc.applyMatrix4(i),e.ray.intersectsSphere(Pc)!==!1&&(Lh.copy(i).invert(),kc.copy(e.ray).applyMatrix4(Lh),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ch.fromBufferAttribute(i.attributes.skinIndex,e),Ph.fromBufferAttribute(i.attributes.skinWeight,e),Rh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let s=Ph.getComponent(r);if(s!==0){let o=Ch.getComponent(r);kh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(bx.copy(Rh).applyMatrix4(kh),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},so=class extends It{constructor(e=null,t=1,n=1,i,r,s,o,c,l=Ft,d=Ft,f,h){super(null,s,o,c,l,d,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dh=new Fe,_x=new Fe,oo=class a{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,s=e.length;r<s;r++){let o=e[r]?e[r].matrixWorld:_x;Dh.multiplyMatrices(o,t[r]),Dh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new so(t,e,e,rn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],s=t[r];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),s=new Lr),this.bones.push(s),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let s=t[i];e.bones.push(s.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ea=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ia=new Fe,Nh=new Fe,ks=[],Uh=new kt,xx=new Fe,br=new Ue,_r=new Qt,co=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ia),Uh.copy(e.boundingBox).applyMatrix4(Ia),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ia),_r.copy(e.boundingSphere).applyMatrix4(Ia),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ia),Nh.multiplyMatrices(n,Ia),br.matrixWorld=Nh,br.raycast(e,ks);for(let s=0,o=ks.length;s<o;s++){let c=ks[s];c.instanceId=r,c.object=this,t.push(c)}ks.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(i*this.count),i,this.count,fd,vn));let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<n.length;l++)s+=n[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ta=class extends Xt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new T,fo=new T,Oh=new Fe,xr=new Si,Ls=new Qt,Lc=new T,Fh=new T,Ai=class extends pt{constructor(e=new mt,t=new ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)lo.fromBufferAttribute(t,i-1),fo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=lo.distanceTo(fo);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(i),Ls.radius+=r,e.ray.intersectsSphere(Ls)===!1)return;Oh.copy(i).invert(),xr.copy(e.ray).applyMatrix4(Oh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let p=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let x=p,m=g-1;x<m;x+=l){let u=d.getX(x),_=d.getX(x+1),y=Ds(this,e,xr,c,u,_);y&&t.push(y)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(p),u=Ds(this,e,xr,c,x,m);u&&t.push(u)}}else{let p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let x=p,m=g-1;x<m;x+=l){let u=Ds(this,e,xr,c,x,x+1);u&&t.push(u)}if(this.isLineLoop){let x=Ds(this,e,xr,c,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ds(a,e,t,n,i,r){let s=a.geometry.attributes.position;if(lo.fromBufferAttribute(s,i),fo.fromBufferAttribute(s,r),t.distanceSqToSegment(lo,fo,Lc,Fh)>n)return;Lc.applyMatrix4(a.matrixWorld);let c=e.ray.origin.distanceTo(Lc);if(!(c<e.near||c>e.far))return{distance:c,point:Fh.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}var Bh=new T,zh=new T,ho=class extends Ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Bh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bh.distanceTo(zh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uo=class extends Ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends Xt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hh=new Fe,Bl=new Si,Ns=new Qt,Us=new T,po=class extends pt{constructor(e=new mt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,e.ray.intersectsSphere(Ns)===!1)return;Hh.copy(i).invert(),Bl.copy(e.ray).applyMatrix4(Hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,s.start),p=Math.min(l.count,s.start+s.count);for(let g=h,x=p;g<x;g++){let m=l.getX(g);Us.fromBufferAttribute(f,m),Vh(Us,m,c,i,e,t,this)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let g=h,x=p;g<x;g++)Us.fromBufferAttribute(f,g),Vh(Us,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vh(a,e,t,n,i,r,s){let o=Bl.distanceSqToPoint(a);if(o<t){let c=new T;Bl.closestPointToPoint(a,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var mo=class extends It{constructor(e,t,n,i,r,s,o,c,l){super(e,t,n,i,r,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,s;t?s=t:s=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-s,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===s)return i/(r-1);let d=n[i],h=n[i+1]-d,p=(s-d)/h;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),o=this.getPoint(r),c=t||(s.isVector2?new te:new T);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],r=[],s=[],o=new T,c=new Fe;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new T)}r[0]=new T,s[0]=new T;let l=Number.MAX_VALUE,d=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),s[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}s[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(vt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),s[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends cn{constructor(e=0,t=0,n=1,i=1,r=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*d-p*f+this.aX,l=h*f+p*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zl=class extends Nr{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let a=0,e=0,t=0,n=0;function i(r,s,o,c){a=r,e=o,t=-3*r+3*s-2*o-c,n=2*r-2*s+o+c}return{initCatmullRom:function(r,s,o,c,l){i(s,o,l*(o-r),l*(c-s))},initNonuniformCatmullRom:function(r,s,o,c,l,d,f){let h=(s-r)/l-(o-r)/(l+d)+(o-s)/d,p=(o-s)/d-(c-s)/(d+f)+(c-o)/f;h*=d,p*=d,i(s,o,h,p)},calc:function(r){let s=r*r,o=s*r;return a+e*r+t*s+n*o}}}var Os=new T,Dc=new xd,Nc=new xd,Uc=new xd,Qn=class extends cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=i[(o-1)%r]:(Os.subVectors(i[0],i[1]).add(i[0]),l=Os);let f=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?d=i[(o+2)%r]:(Os.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=Os),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Dc.initNonuniformCatmullRom(l.x,f.x,h.x,d.x,g,x,m),Nc.initNonuniformCatmullRom(l.y,f.y,h.y,d.y,g,x,m),Uc.initNonuniformCatmullRom(l.z,f.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(l.x,f.x,h.x,d.x,this.tension),Nc.initCatmullRom(l.y,f.y,h.y,d.y,this.tension),Uc.initCatmullRom(l.z,f.z,h.z,d.z,this.tension));return n.set(Dc.calc(c),Nc.calc(c),Uc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(a,e,t,n,i){let r=(n-e)*.5,s=(i-t)*.5,o=a*a,c=a*o;return(2*t-2*n+r+s)*c+(-3*t+3*n-2*r-s)*o+r*a+t}function yx(a,e){let t=1-a;return t*t*e}function vx(a,e){return 2*(1-a)*a*e}function wx(a,e){return a*a*e}function Ar(a,e,t,n){return yx(a,e)+vx(a,t)+wx(a,n)}function Mx(a,e){let t=1-a;return t*t*t*e}function Sx(a,e){let t=1-a;return 3*t*t*a*e}function Ex(a,e){return 3*(1-a)*a*a*e}function Tx(a,e){return a*a*a*e}function Ir(a,e,t,n,i){return Mx(a,e)+Sx(a,t)+Ex(a,n)+Tx(a,i)}var go=class extends cn{constructor(e=new te,t=new te,n=new te,i=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ir(e,i.x,r.x,s.x,o.x),Ir(e,i.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends cn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ir(e,i.x,r.x,s.x,o.x),Ir(e,i.y,r.y,s.y,o.y),Ir(e,i.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends cn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends cn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends cn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ar(e,i.x,r.x,s.x),Ar(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends cn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ar(e,i.x,r.x,s.x),Ar(e,i.y,r.y,s.y),Ar(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),o=r-s,c=i[s===0?s:s-1],l=i[s],d=i[s>i.length-2?i.length-1:s+1],f=i[s>i.length-3?i.length-1:s+2];return n.set(Gh(o,c.x,l.x,d.x,f.x),Gh(o,c.y,l.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new te().fromArray(i))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:Qn,CubicBezierCurve:go,CubicBezierCurve3:Hl,EllipseCurve:Nr,LineCurve:bo,LineCurve3:Vl,QuadraticBezierCurve:_o,QuadraticBezierCurve3:xo,SplineCurve:yo}),Gl=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new vo[i.type]().fromJSON(i))}return this}},Ur=class extends Gl{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new _o(this.currentPoint.clone(),new te(e,t),new te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){let o=new go(this.currentPoint.clone(),new te(e,t),new te(n,i),new te(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,i,r,s,o,c),this}absellipse(e,t,n,i,r,s,o,c){let l=new Nr(e,t,n,i,r,s,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wl=class a extends mt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=vt(i,0,Math.PI*2);let r=[],s=[],o=[],c=[],l=[],d=1/t,f=new T,h=new te,p=new T,g=new T,x=new T,m=0,u=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,u=e[_+1].y-e[_].y,p.x=u*1,p.y=-m,p.z=u*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,u=e[_+1].y-e[_].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){let y=n+_*d*i,b=Math.sin(y),R=Math.cos(y);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*b,f.y=e[A].y,f.z=e[A].x*R,s.push(f.x,f.y,f.z),h.x=_/t,h.y=A/(e.length-1),o.push(h.x,h.y);let I=c[3*A+0]*b,P=c[3*A+1],M=c[3*A+0]*R;l.push(I,P,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let b=y+_*e.length,R=b,A=b+e.length,I=b+e.length+1,P=b+1;r.push(R,A,P),r.push(I,P,A)}this.setIndex(r),this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.points,e.segments,e.phiStart,e.phiLength)}},Ka=class a extends Wl{constructor(e=1,t=1,n=4,i=8){let r=new Ur;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new a(e.radius,e.length,e.capSegments,e.radialSegments)}},wo=class a extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],s=[],o=[],c=[],l=new T,d=new te;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let p=n+f/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(s[h]/e+1)/2,d.y=(s[h+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class a extends mt{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let d=[],f=[],h=[],p=[],g=0,x=[],m=n/2,u=0;_(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(p,2));function _(){let b=new T,R=new T,A=0,I=(t-e)/n;for(let P=0;P<=r;P++){let M=[],w=P/r,k=w*(t-e)+e;for(let X=0;X<=i;X++){let z=X/i,Y=z*c+o,V=Math.sin(Y),G=Math.cos(Y);R.x=k*V,R.y=-w*n+m,R.z=k*G,f.push(R.x,R.y,R.z),b.set(V,I,G).normalize(),h.push(b.x,b.y,b.z),p.push(z,1-w),M.push(g++)}x.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){let w=x[M][P],k=x[M+1][P],X=x[M+1][P+1],z=x[M][P+1];(e>0||M!==0)&&(d.push(w,k,z),A+=3),(t>0||M!==r-1)&&(d.push(k,X,z),A+=3)}l.addGroup(u,A,0),u+=A}function y(b){let R=g,A=new te,I=new T,P=0,M=b===!0?e:t,w=b===!0?1:-1;for(let X=1;X<=i;X++)f.push(0,m*w,0),h.push(0,w,0),p.push(.5,.5),g++;let k=g;for(let X=0;X<=i;X++){let Y=X/i*c+o,V=Math.cos(Y),G=Math.sin(Y);I.x=M*G,I.y=m*w,I.z=M*V,f.push(I.x,I.y,I.z),h.push(0,w,0),A.x=V*.5+.5,A.y=G*.5*w+.5,p.push(A.x,A.y),g++}for(let X=0;X<i;X++){let z=R+X,Y=k+X;b===!0?d.push(Y,Y+1,z):d.push(Y+1,Y,z),P+=3}l.addGroup(u,P,b===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ln=class a extends Rt{constructor(e=1,t=1,n=32,i=1,r=!1,s=0,o=Math.PI*2){super(0,e,t,n,i,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new a(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class a extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],s=[];o(i),l(n),d(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new T,b=new T,R=new T;for(let A=0;A<t.length;A+=3)p(t[A+0],y),p(t[A+1],b),p(t[A+2],R),c(y,b,R,_)}function c(_,y,b,R){let A=R+1,I=[];for(let P=0;P<=A;P++){I[P]=[];let M=_.clone().lerp(b,P/A),w=y.clone().lerp(b,P/A),k=A-P;for(let X=0;X<=k;X++)X===0&&P===A?I[P][X]=M:I[P][X]=M.clone().lerp(w,X/k)}for(let P=0;P<A;P++)for(let M=0;M<2*(A-P)-1;M++){let w=Math.floor(M/2);M%2===0?(h(I[P][w+1]),h(I[P+1][w]),h(I[P][w])):(h(I[P][w+1]),h(I[P+1][w+1]),h(I[P+1][w]))}}function l(_){let y=new T;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){let _=new T;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let b=m(_)/2/Math.PI+.5,R=u(_)/Math.PI+.5;s.push(b,1-R)}g(),f()}function f(){for(let _=0;_<s.length;_+=6){let y=s[_+0],b=s[_+2],R=s[_+4],A=Math.max(y,b,R),I=Math.min(y,b,R);A>.9&&I<.1&&(y<.2&&(s[_+0]+=1),b<.2&&(s[_+2]+=1),R<.2&&(s[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function p(_,y){let b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let _=new T,y=new T,b=new T,R=new T,A=new te,I=new te,P=new te;for(let M=0,w=0;M<r.length;M+=9,w+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),A.set(s[w+0],s[w+1]),I.set(s[w+2],s[w+3]),P.set(s[w+4],s[w+5]),R.copy(_).add(y).add(b).divideScalar(3);let k=m(R);x(A,w+0,_,k),x(I,w+2,y,k),x(P,w+4,b,k)}}function x(_,y,b,R){R<0&&_.x===1&&(s[y]=_.x-1),b.x===0&&b.z===0&&(s[y]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.vertices,e.indices,e.radius,e.details)}};var dn=class extends Ur{constructor(e){super(e),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ur().fromJSON(i))}return this}},Ax={triangulate:function(a,e,t=2){let n=e&&e.length,i=n?e[0]*t:a.length,r=vu(a,0,i,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,c,l,d,f,h,p;if(n&&(r=kx(a,e,r,t)),a.length>80*t){o=l=a[0],c=d=a[1];for(let g=t;g<i;g+=t)f=a[g],h=a[g+1],f<o&&(o=f),h<c&&(c=h),f>l&&(l=f),h>d&&(d=h);p=Math.max(l-o,d-c),p=p!==0?32767/p:0}return Or(r,s,t,o,c,p,0),s}};function vu(a,e,t,n,i){let r,s;if(i===Gx(a,e,t,n)>0)for(r=e;r<t;r+=n)s=Wh(r,a[r],a[r+1],s);else for(r=t-n;r>=e;r-=n)s=Wh(r,a[r],a[r+1],s);return s&&Fo(s,s.next)&&(Br(s),s=s.next),s}function na(a,e){if(!a)return a;e||(e=a);let t=a,n;do if(n=!1,!t.steiner&&(Fo(t,t.next)||gt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(a,e,t,n,i,r,s){if(!a)return;!s&&r&&Ox(a,n,i,r);let o=a,c,l;for(;a.prev!==a.next;){if(c=a.prev,l=a.next,r?Rx(a,n,i,r):Ix(a)){e.push(c.i/t|0),e.push(a.i/t|0),e.push(l.i/t|0),Br(a),a=l.next,o=l.next;continue}if(a=l,a===o){s?s===1?(a=Cx(na(a),e,t),Or(a,e,t,n,i,r,2)):s===2&&Px(a,e,t,n,i,r):Or(na(a),e,t,n,i,r,1);break}}}function Ix(a){let e=a.prev,t=a,n=a.next;if(gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,s=n.x,o=e.y,c=t.y,l=n.y,d=i<r?i<s?i:s:r<s?r:s,f=o<c?o<l?o:l:c<l?c:l,h=i>r?i>s?i:s:r>s?r:s,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=f&&g.y<=p&&La(i,o,r,c,s,l,g.x,g.y)&&gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rx(a,e,t,n){let i=a.prev,r=a,s=a.next;if(gt(i,r,s)>=0)return!1;let o=i.x,c=r.x,l=s.x,d=i.y,f=r.y,h=s.y,p=o<c?o<l?o:l:c<l?c:l,g=d<f?d<h?d:h:f<h?f:h,x=o>c?o>l?o:l:c>l?c:l,m=d>f?d>h?d:h:f>h?f:h,u=ql(p,g,e,t,n),_=ql(x,m,e,t,n),y=a.prevZ,b=a.nextZ;for(;y&&y.z>=u&&b&&b.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==s&&La(o,d,c,f,l,h,y.x,y.y)&&gt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==s&&La(o,d,c,f,l,h,b.x,b.y)&&gt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=u;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==s&&La(o,d,c,f,l,h,y.x,y.y)&&gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==i&&b!==s&&La(o,d,c,f,l,h,b.x,b.y)&&gt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cx(a,e,t){let n=a;do{let i=n.prev,r=n.next.next;!Fo(i,r)&&wu(i,n,n.next,r)&&Fr(i,r)&&Fr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Br(n),Br(n.next),n=a=r),n=n.next}while(n!==a);return na(n)}function Px(a,e,t,n,i,r){let s=a;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&zx(s,o)){let c=Mu(s,o);s=na(s,s.next),c=na(c,c.next),Or(s,e,t,n,i,r,0),Or(c,e,t,n,i,r,0);return}o=o.next}s=s.next}while(s!==a)}function kx(a,e,t,n){let i=[],r,s,o,c,l;for(r=0,s=e.length;r<s;r++)o=e[r]*n,c=r<s-1?e[r+1]*n:a.length,l=vu(a,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Bx(l));for(i.sort(Lx),r=0;r<i.length;r++)t=Dx(i[r],t);return t}function Lx(a,e){return a.x-e.x}function Dx(a,e){let t=Nx(a,e);if(!t)return e;let n=Mu(t,a);return na(n,n.next),na(t,t.next)}function Nx(a,e){let t=e,n=-1/0,i,r=a.x,s=a.y;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;let o=i,c=i.x,l=i.y,d=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&La(s<l?r:n,s,c,l,s<l?n:r,s,t.x,t.y)&&(f=Math.abs(s-t.y)/(r-t.x),Fr(t,a)&&(f<d||f===d&&(t.x>i.x||t.x===i.x&&Ux(i,t)))&&(i=t,d=f)),t=t.next;while(t!==o);return i}function Ux(a,e){return gt(a.prev,a,e.prev)<0&&gt(e.next,a,a.next)<0}function Ox(a,e,t,n){let i=a;do i.z===0&&(i.z=ql(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Fx(i)}function Fx(a){let e,t,n,i,r,s,o,c,l=1;do{for(t=a,a=null,r=null,s=0;t;){for(s++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:a=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(s>1);return a}function ql(a,e,t,n,i){return a=(a-t)*i|0,e=(e-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function Bx(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function La(a,e,t,n,i,r,s,o){return(i-s)*(e-o)>=(a-s)*(r-o)&&(a-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(i-s)*(n-o)}function zx(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!Hx(a,e)&&(Fr(a,e)&&Fr(e,a)&&Vx(a,e)&&(gt(a.prev,a,e.prev)||gt(a,e.prev,e))||Fo(a,e)&&gt(a.prev,a,a.next)>0&&gt(e.prev,e,e.next)>0)}function gt(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function Fo(a,e){return a.x===e.x&&a.y===e.y}function wu(a,e,t,n){let i=Bs(gt(a,e,t)),r=Bs(gt(a,e,n)),s=Bs(gt(t,n,a)),o=Bs(gt(t,n,e));return!!(i!==r&&s!==o||i===0&&Fs(a,t,e)||r===0&&Fs(a,n,e)||s===0&&Fs(t,a,n)||o===0&&Fs(t,e,n))}function Fs(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Bs(a){return a>0?1:a<0?-1:0}function Hx(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&wu(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function Fr(a,e){return gt(a.prev,a,a.next)<0?gt(a,e,a.next)>=0&&gt(a,a.prev,e)>=0:gt(a,e,a.prev)<0||gt(a,a.next,e)<0}function Vx(a,e){let t=a,n=!1,i=(a.x+e.x)/2,r=(a.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==a);return n}function Mu(a,e){let t=new jl(a.i,a.x,a.y),n=new jl(e.i,e.x,e.y),i=a.next,r=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wh(a,e,t,n){let i=new jl(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Br(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function jl(a,e,t){this.i=a,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gx(a,e,t,n){let i=0;for(let r=e,s=t-n;r<t;r+=n)i+=(a[s]-a[r])*(a[r+1]+a[s+1]),s=r;return i}var Mi=class a{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Xh(e),qh(n,e);let s=e.length;t.forEach(Xh);for(let c=0;c<t.length;c++)i.push(s),s+=t[c].length,qh(n,t[c]);let o=Ax.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xh(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function qh(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var ei=class a extends mt{constructor(e=new dn([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];s(l)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Wx,y,b=!1,R,A,I,P;u&&(y=u.getSpacedPoints(d),b=!0,h=!1,R=u.computeFrenetFrames(d,!1),A=new T,I=new T,P=new T),h||(m=0,p=0,g=0,x=0);let M=o.extractPoints(l),w=M.shape,k=M.holes;if(!Mi.isClockWise(w)){w=w.reverse();for(let Q=0,oe=k.length;Q<oe;Q++){let C=k[Q];Mi.isClockWise(C)&&(k[Q]=C.reverse())}}let z=Mi.triangulateShape(w,k),Y=w;for(let Q=0,oe=k.length;Q<oe;Q++){let C=k[Q];w=w.concat(C)}function V(Q,oe,C){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(oe,C)}let G=w.length,ie=z.length;function q(Q,oe,C){let Ee,re,ye,he=Q.x-oe.x,Re=Q.y-oe.y,ue=C.x-Q.x,E=C.y-Q.y,v=he*he+Re*Re,B=he*E-Re*ue;if(Math.abs(B)>Number.EPSILON){let J=Math.sqrt(v),ae=Math.sqrt(ue*ue+E*E),ee=oe.x-Re/J,Se=oe.y+he/J,pe=C.x-E/ae,ve=C.y+ue/ae,Ke=((pe-ee)*E-(ve-Se)*ue)/(he*E-Re*ue);Ee=ee+he*Ke-Q.x,re=Se+Re*Ke-Q.y;let de=Ee*Ee+re*re;if(de<=2)return new te(Ee,re);ye=Math.sqrt(de/2)}else{let J=!1;he>Number.EPSILON?ue>Number.EPSILON&&(J=!0):he<-Number.EPSILON?ue<-Number.EPSILON&&(J=!0):Math.sign(Re)===Math.sign(E)&&(J=!0),J?(Ee=-Re,re=he,ye=Math.sqrt(v)):(Ee=he,re=Re,ye=Math.sqrt(v/2))}return new te(Ee/ye,re/ye)}let ce=[];for(let Q=0,oe=Y.length,C=oe-1,Ee=Q+1;Q<oe;Q++,C++,Ee++)C===oe&&(C=0),Ee===oe&&(Ee=0),ce[Q]=q(Y[Q],Y[C],Y[Ee]);let le=[],ge,D=ce.concat();for(let Q=0,oe=k.length;Q<oe;Q++){let C=k[Q];ge=[];for(let Ee=0,re=C.length,ye=re-1,he=Ee+1;Ee<re;Ee++,ye++,he++)ye===re&&(ye=0),he===re&&(he=0),ge[Ee]=q(C[Ee],C[ye],C[he]);le.push(ge),D=D.concat(ge)}for(let Q=0;Q<m;Q++){let oe=Q/m,C=p*Math.cos(oe*Math.PI/2),Ee=g*Math.sin(oe*Math.PI/2)+x;for(let re=0,ye=Y.length;re<ye;re++){let he=V(Y[re],ce[re],Ee);W(he.x,he.y,-C)}for(let re=0,ye=k.length;re<ye;re++){let he=k[re];ge=le[re];for(let Re=0,ue=he.length;Re<ue;Re++){let E=V(he[Re],ge[Re],Ee);W(E.x,E.y,-C)}}}let U=g+x;for(let Q=0;Q<G;Q++){let oe=h?V(w[Q],D[Q],U):w[Q];b?(I.copy(R.normals[0]).multiplyScalar(oe.x),A.copy(R.binormals[0]).multiplyScalar(oe.y),P.copy(y[0]).add(I).add(A),W(P.x,P.y,P.z)):W(oe.x,oe.y,0)}for(let Q=1;Q<=d;Q++)for(let oe=0;oe<G;oe++){let C=h?V(w[oe],D[oe],U):w[oe];b?(I.copy(R.normals[Q]).multiplyScalar(C.x),A.copy(R.binormals[Q]).multiplyScalar(C.y),P.copy(y[Q]).add(I).add(A),W(P.x,P.y,P.z)):W(C.x,C.y,f/d*Q)}for(let Q=m-1;Q>=0;Q--){let oe=Q/m,C=p*Math.cos(oe*Math.PI/2),Ee=g*Math.sin(oe*Math.PI/2)+x;for(let re=0,ye=Y.length;re<ye;re++){let he=V(Y[re],ce[re],Ee);W(he.x,he.y,f+C)}for(let re=0,ye=k.length;re<ye;re++){let he=k[re];ge=le[re];for(let Re=0,ue=he.length;Re<ue;Re++){let E=V(he[Re],ge[Re],Ee);b?W(E.x,E.y+y[d-1].y,y[d-1].x+C):W(E.x,E.y,f+C)}}}L(),H();function L(){let Q=i.length/3;if(h){let oe=0,C=G*oe;for(let Ee=0;Ee<ie;Ee++){let re=z[Ee];se(re[2]+C,re[1]+C,re[0]+C)}oe=d+m*2,C=G*oe;for(let Ee=0;Ee<ie;Ee++){let re=z[Ee];se(re[0]+C,re[1]+C,re[2]+C)}}else{for(let oe=0;oe<ie;oe++){let C=z[oe];se(C[2],C[1],C[0])}for(let oe=0;oe<ie;oe++){let C=z[oe];se(C[0]+G*d,C[1]+G*d,C[2]+G*d)}}n.addGroup(Q,i.length/3-Q,0)}function H(){let Q=i.length/3,oe=0;Z(Y,oe),oe+=Y.length;for(let C=0,Ee=k.length;C<Ee;C++){let re=k[C];Z(re,oe),oe+=re.length}n.addGroup(Q,i.length/3-Q,1)}function Z(Q,oe){let C=Q.length;for(;--C>=0;){let Ee=C,re=C-1;re<0&&(re=Q.length-1);for(let ye=0,he=d+m*2;ye<he;ye++){let Re=G*ye,ue=G*(ye+1),E=oe+Ee+Re,v=oe+re+Re,B=oe+re+ue,J=oe+Ee+ue;Me(E,v,B,J)}}}function W(Q,oe,C){c.push(Q),c.push(oe),c.push(C)}function se(Q,oe,C){Ie(Q),Ie(oe),Ie(C);let Ee=i.length/3,re=_.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);Ce(re[0]),Ce(re[1]),Ce(re[2])}function Me(Q,oe,C,Ee){Ie(Q),Ie(oe),Ie(Ee),Ie(oe),Ie(C),Ie(Ee);let re=i.length/3,ye=_.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);Ce(ye[0]),Ce(ye[1]),Ce(ye[3]),Ce(ye[1]),Ce(ye[2]),Ce(ye[3])}function Ie(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function Ce(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new vo[i.type]().fromJSON(i)),new a(n,e.options)}},Wx={generateTopUV:function(a,e,t,n,i){let r=e[t*3],s=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],d=e[i*3+1];return[new te(r,s),new te(o,c),new te(l,d)]},generateSideWallUV:function(a,e,t,n,i,r){let s=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],d=e[n*3+1],f=e[n*3+2],h=e[i*3],p=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(o-d)<Math.abs(s-l)?[new te(s,1-c),new te(l,1-f),new te(h,1-g),new te(x,1-u)]:[new te(o,1-c),new te(d,1-f),new te(p,1-g),new te(m,1-u)]}};function Xx(a,e,t){if(t.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){let r=a[n];t.shapes.push(r.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mo=class a extends Xl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}};var So=class a extends mt{constructor(e=new dn([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],s=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(o,c,d),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(s,2));function l(d){let f=i.length/3,h=d.extractPoints(t),p=h.shape,g=h.holes;Mi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,u=g.length;m<u;m++){let _=g[m];Mi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Mi.triangulateShape(p,g);for(let m=0,u=g.length;m<u;m++){let _=g[m];p=p.concat(_)}for(let m=0,u=p.length;m<u;m++){let _=p[m];i.push(_.x,_.y,0),r.push(0,0,1),s.push(_.x,_.y)}for(let m=0,u=x.length;m<u;m++){let _=x[m],y=_[0]+f,b=_[1]+f,R=_[2]+f;n.push(y,b,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let s=t[e.shapes[i]];n.push(s)}return new a(n,e.curveSegments)}};function qx(a,e){if(e.shapes=[],Array.isArray(a))for(let t=0,n=a.length;t<n;t++){let i=a[t];e.shapes.push(i.uuid)}else e.shapes.push(a.uuid);return e}var Ct=class a extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(s+o,Math.PI),l=0,d=[],f=new T,h=new T,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){let _=[],y=u/n,b=0;u===0&&s===0?b=.5/t:u===n&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let A=R/t;f.x=-e*Math.cos(i+A*r)*Math.sin(s+y*o),f.y=e*Math.cos(s+y*o),f.z=e*Math.sin(i+A*r)*Math.sin(s+y*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(A+b,1-y),_.push(l++)}d.push(_)}for(let u=0;u<n;u++)for(let _=0;_<t;_++){let y=d[u][_+1],b=d[u][_],R=d[u+1][_],A=d[u+1][_+1];(u!==0||s>0)&&p.push(y,b,A),(u!==n-1||c<Math.PI)&&p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class a extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],c=[],l=[],d=new T,f=new T,h=new T;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*r,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(f,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,u=(i+1)*(p-1)+g,_=(i+1)*p+g;s.push(x,m,_),s.push(m,u,_)}this.setIndex(s),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ii=class a extends mt{constructor(e=new xo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,c=new T,l=new te,d=new T,f=[],h=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(p,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),_(),u()}function m(y){d=e.getPointAt(y/t,d);let b=s.normals[y],R=s.binormals[y];for(let A=0;A<=i;A++){let I=A/i*Math.PI*2,P=Math.sin(I),M=-Math.cos(I);c.x=M*b.x+P*R.x,c.y=M*b.y+P*R.y,c.z=M*b.z+P*R.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,f.push(o.x,o.y,o.z)}}function u(){for(let y=1;y<=t;y++)for(let b=1;b<=i;b++){let R=(i+1)*(y-1)+(b-1),A=(i+1)*y+(b-1),I=(i+1)*y+b,P=(i+1)*(y-1)+b;g.push(R,A,P),g.push(A,I,P)}}function _(){for(let y=0;y<=t;y++)for(let b=0;b<=i;b++)l.x=y/t,l.y=b/i,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new a(new vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ze=class extends Xt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qt=class extends ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function zs(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function jx(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Yx(a){function e(i,r){return a[i]-a[r]}let t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function jh(a,e,t){let n=a.length,i=new a.constructor(n);for(let r=0,s=0;s!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[s++]=a[o+c]}return i}function Su(a,e,t,n){let i=1,r=a[0];for(;r!==void 0&&r[n]===void 0;)r=a[i++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(e.push(r.time),t.push.apply(t,s)),r=a[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=a[i++];while(r!==void 0);else do s=r[n],s!==void 0&&(e.push(r.time),t.push(s)),r=a[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}s=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}s=n,n=0;break n}break e}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,o=i[r],c=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Pa:r=e,o=2*t-n;break;case qs:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pa:s=e,c=2*n-t;break;case qs:s=1,c=n+i[1]-i[0];break;default:s=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=s*d}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,u=-h*m+2*h*x-h*g,_=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let R=0;R!==o;++R)r[R]=u*s[d+R]+_*s[l+R]+y*s[c+R]+b*s[f+R];return r}},Eo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(i-t),f=1-d;for(let h=0;h!==o;++h)r[h]=s[l+h]*f+s[c+h]*d;return r}},Kl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(i!==void 0&&jx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ic,r=e.length-1,s=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{let f=o*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let f=o*n,h=s*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Wa;var Ci=class extends fn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ga;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends fn{};To.prototype.ValueTypeName="color";var ni=class extends fn{};ni.prototype.ValueTypeName="number";var Zl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let d=l+o;l!==d;l+=4)Qe.slerpFlat(r,0,s,l-o,s,l,c);return r}},wn=class extends fn{InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};wn.prototype.ValueTypeName="quaternion";wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends fn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ga;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends fn{};Mn.prototype.ValueTypeName="vector";var ki=class{constructor(e="",t=-1,n=[],i=gd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=sn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Zx(n[s]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,s=n.length;r!==s;++r)t.push(fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,s=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let d=Yx(c);c=jh(c,1,d),l=jh(l,1,d),!i&&c[0]===0&&(c.push(r),l.push(l[0])),s.push(new ni(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],d=l.name.match(r);if(d&&d.length>1){let f=d[1],h=i[f];h||(i[f]=h=[]),h.push(l)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,h,p,g,x){if(p.length!==0){let m=[],u=[];Su(p,m,u,g),m.length!==0&&x.push(new f(h,m,u))}},i=[],r=e.name||"default",s=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)p[h[g].morphTargets[x]]=-1;for(let x in p){let m=[],u=[];for(let _=0;_!==h[g].morphTargets.length;++_){let y=h[g];m.push(y.time),u.push(y.morphTarget===x?1:0)}i.push(new ni(".morphTargetInfluence["+x+"]",m,u))}c=p.length*s}else{let p=".bones["+t[f].name+"]";n(Mn,p+".position",h,"pos",i),n(wn,p+".quaternion",h,"rot",i),n(Mn,p+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kx(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return Mn;case"color":return To;case"quaternion":return wn;case"bool":case"boolean":return Ci;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function Zx(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kx(a.type);if(a.times===void 0){let t=[],n=[];Su(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}var yi={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let i=this,r=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,s,o),r=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}},$x=new $l,ii=class{constructor(e){this.manager=e!==void 0?e:$x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xn={},Jl=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends ii{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:n,onError:i});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let d=Xn[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,x=0,m=new ReadableStream({start(u){_();function _(){f.read().then(({done:y,value:b})=>{if(y)u.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,I=d.length;A<I;A++){let P=d[A];P.onProgress&&P.onProgress(R)}u.enqueue(b),_()}},y=>{u.error(y)})}}});return new Response(m)}else throw new Jl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{yi.add(e,l);let d=Xn[e];delete Xn[e];for(let f=0,h=d.length;f<h;f++){let p=d[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{let d=Xn[e];if(d===void 0)throw this.manager.itemError(e),l;delete Xn[e];for(let f=0,h=d.length;f<h;f++){let p=d[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ql=class extends ii{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=yi.get(e);if(s!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s;let o=Pr("img");function c(){d(),yi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){d(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Za=class extends ii{constructor(e){super(e)}load(e,t,n,i){let r=new It,s=new Ql(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},$a=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ao=class extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new Fe,Yh=new T,Kh=new T,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ed=class extends Hr{constructor(){super(new Mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Xa*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Io=class extends $a{constructor(e,t,n=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zh=new Fe,yr=new T,Fc=new T,td=class extends Hr{constructor(){super(new Mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(yr),Fc.copy(n.position),Fc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fc),n.updateMatrixWorld(),i.makeTranslation(-yr.x,-yr.y,-yr.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}},Ro=class extends $a{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nd=class extends Hr{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Li=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Co=class extends ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=yi.get(e);if(s!==void 0){if(r.manager.itemStart(e),s.then){s.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),yi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(e,c),r.manager.itemStart(e)}};var id=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,s;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[r+o]=n[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,s=i;r!==s;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let s=0;s!==r;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){Qe.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let s=this._workIndex*r;Qe.multiplyQuaternionsFlat(e,s,e,t,e,n),Qe.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,r){let s=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*s+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let s=0;s!==r;++s){let o=t+s;e[o]=e[o]+e[n+s]*i}}},yd="\\[\\]\\.:\\/",Jx=new RegExp("["+yd+"]","g"),vd="[^"+yd+"]",Qx="[^"+yd.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",vd),t1=/(WCOD+)?/.source.replace("WCOD",Qx),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),a1=new RegExp("^"+e1+t1+n1+i1+"$"),r1=["material","materials","bones","map"],ad=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(e){let t=a1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=ad;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rd=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,s=r.length,o=new Array(s),c={endingStart:Ca,endingEnd:Ca};for(let l=0;l!==s;++l){let d=r[l].createInterpolant(null);o[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lo,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,s=r/i,o=i/r;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/s,l[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case jp:for(let d=0,f=c.length;d!==f;++d)c[d].evaluate(s),l[d].accumulateAdditive(o);break;case gd:default:for(let d=0,f=c.length;d!==f;++d)c[d].evaluate(s),l[d].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,s=n===qp;if(e===0)return r===-1?i:s&&(r&1)===1?t-i:i;if(n===md){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Pa,i.endingEnd=Pa):(e?i.endingStart=this.zeroSlopeAtStart?Pa:Ca:i.endingStart=qs,t?i.endingEnd=this.zeroSlopeAtEnd?Pa:Ca:i.endingEnd=qs)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,c=s.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},s1=new Float32Array(1),ia=class extends Pn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,s=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,d=l[c];d===void 0&&(d={},l[c]=d);for(let f=0;f!==r;++f){let h=i[f],p=h.name,g=d[p];if(g!==void 0)++g.referenceCount,s[f]=g;else{if(g=s[f],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,p));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;g=new id(lt.create(n,p,x),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,p),s[f]=g}o[f].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,s=r[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,s=this._actionsByClip,o=s[r],c=o.knownActions,l=c[c.length-1],d=e._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],c.length===0&&delete s[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,s=i[t];s===void 0&&(s={},i[t]=s),s[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,o=s[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete s[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Eo(new Float32Array(2),new Float32Array(2),1,s1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,s=typeof e=="string"?ki.findByName(i,e):e,o=s!==null?s.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(s!==null?n=s.blendMode:n=gd),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],s===null&&(s=l._clip)}if(s===null)return null;let d=new rd(this,s,t,n);return this._bindAction(d,l),this._addInactiveAction(d,o,r),d}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ki.findByName(n,e):e,s=r?r.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),s=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,s);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let s=r.knownActions;for(let o=0,c=s.length;o!==c;++o){let l=s[o];this._deactivateAction(l);let d=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=d,t[d]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let o=n[s].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let s in r){let o=r[s];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Vr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Po=class extends Pn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Eu={type:"change"},Md={type:"start"},Au={type:"end"},Bo=new Si,Tu=new xn,o1=Math.cos(70*Uo.DEG2RAD),Tt=new T,jt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wd=1e-6,zo=class extends Po{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:aa.ROTATE,MIDDLE:aa.DOLLY,RIGHT:aa.PAN},this.touches={ONE:ra.ROTATE,TWO:ra.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Qe,this._lastTargetPosition=new T,this._quat=new Qe().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vr,this._sphericalDelta=new Vr,this._scale=1,this._panOffset=new T,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new T,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l1.bind(this),this._onPointerDown=c1.bind(this),this._onPointerUp=d1.bind(this),this._onContextMenu=b1.bind(this),this._onMouseWheel=u1.bind(this),this._onKeyDown=p1.bind(this),this._onTouchStart=m1.bind(this),this._onTouchMove=g1.bind(this),this._onMouseDown=f1.bind(this),this._onMouseMove=h1.bind(this),this._interceptControlDown=_1.bind(this),this._interceptControlUp=x1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Eu),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=jt:n>Math.PI&&(n-=jt),i<-Math.PI?i+=jt:i>Math.PI&&(i-=jt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=s!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Tt.length();s=this._clampDistance(o*this._scale);let c=o-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new T(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),s=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Bo.origin.copy(this.object.position),Bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bo.direction))<o1?this.object.lookAt(this.target):(Tu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bo.intersectPlane(Tu,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wd||this._lastTargetPosition.distanceToSquared(this.target)>wd?(this.dispatchEvent(Eu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?jt/60*this.autoRotateSpeed*e:jt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Tt.copy(i).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,s=n.width,o=n.height;this._mouse.x=i/s*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function c1(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function l1(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function d1(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Au),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function f1(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case aa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=ct.DOLLY;break;case aa.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=ct.ROTATE}break;case aa.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Md)}function h1(a){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function u1(a){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(a.preventDefault(),this.dispatchEvent(Md),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(Au))}function p1(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function m1(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case ra.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=ct.TOUCH_ROTATE;break;case ra.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case ra.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=ct.TOUCH_DOLLY_PAN;break;case ra.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Md)}function g1(a){switch(this._trackPointer(a),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=ct.NONE}}function b1(a){this.enabled!==!1&&a.preventDefault()}function _1(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x1(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Iu(a){let e=new Map,t=new Map,n=a.clone();return Ru(a,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,s=e.get(i),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ru(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)Ru(a.children[n],e.children[n],t)}function Sd(a,e){if(e===lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===Wr||e===Do){let t=a.getIndex();if(t===null){let s=[],o=a.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)s.push(c);a.setIndex(s),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}let n=t.count-2,i=[];if(e===Wr)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=a.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}var Ho=class extends ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)})}load(e,t,n,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=Li.extractUrlBase(e);s=Li.resolveURL(l,this.path)}else s=Li.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,s,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,s={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Du){try{s[Ye.KHR_BINARY_GLTF]=new qd(e)}catch(f){i&&i(f);return}r=JSON.parse(s[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let f=this.pluginCallbacks[d](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,s[f.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){let f=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(f){case Ye.KHR_MATERIALS_UNLIT:s[f]=new Rd;break;case Ye.KHR_DRACO_MESH_COMPRESSION:s[f]=new jd(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:s[f]=new Yd;break;case Ye.KHR_MESH_QUANTIZATION:s[f]=new Kd;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(s),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function y1(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Id=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,d=new De(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Bt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ja(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ro(d),l.distance=f;break;case"spot":l=new Io(d),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Rd=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Bt),e.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Cd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(o,o)}return Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Bt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,xt)),s.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(r)}},Ud=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(o[0],o[1],o[2],Bt),Promise.all(r)}},Od=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(o[0],o[1],o[2],Bt),s.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,xt)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(r)}},Hd=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},Vd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=i.images[s.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gd=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=i.images[s.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wd=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,d=i.count,f=i.byteStride,h=new Uint8Array(o,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(d,f,h,i.mode,i.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(d*f);return s.decodeGltfBuffer(new Uint8Array(p),d,f,h,i.mode,i.filter),p})})}else return null}},Xd=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==hn.TRIANGLES&&l.mode!==hn.TRIANGLE_STRIP&&l.mode!==hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],c={};for(let l in s)o.push(this.parser.getDependency("accessor",s[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let d=l.pop(),f=d.isGroup?d.children:[d],h=l[0].count,p=[];for(let g of f){let x=new Fe,m=new T,u=new Qe,_=new T(1,1,1),y=new co(g.geometry,g.material,h);for(let b=0;b<h;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,x.compose(m,u,_));for(let b in c)if(b==="_COLOR_0"){let R=c[b];y.instanceColor=new ea(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);pt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}},Du="glTF",qr=12,Cu={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Du)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-qr,r=new DataView(e,qr),s=0;for(;s<i;){let o=r.getUint32(s,!0);s+=4;let c=r.getUint32(s,!0);if(s+=4,c===Cu.JSON){let l=new Uint8Array(e,qr+s,o);this.content=n.decode(l)}else if(c===Cu.BIN){let l=qr+s;this.body=e.slice(l,l+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},c={},l={};for(let d in s){let f=$d[d]||d.toLowerCase();o[f]=s[d]}for(let d in e.attributes){let f=$d[d]||d.toLowerCase();if(s[d]!==void 0){let h=n.accessors[e.attributes[d]],p=er[h.componentType];l[f]=p.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(f,h){i.decodeDracoFile(d,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}f(p)},o,l,Bt,h)})})}},Yd=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kd=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Vo=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[r+s];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=i-t,f=(n-t)/d,h=f*f,p=h*f,g=e*l,x=g-l,m=-2*p+3*h,u=p-h,_=1-m,y=u-h+f;for(let b=0;b!==o;b++){let R=s[x+b+o],A=s[x+b+c]*d,I=s[g+b+o],P=s[g+b]*d;r[b]=_*R+y*A+m*I+u*P}return r}},v1=new Qe,Zd=class extends Vo{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return v1.fromArray(r).normalize().toArray(r),r}},hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pu={9728:Ft,9729:Gt,9984:od,9985:Mr,9986:Ra,9987:Rn},ku={33071:jn,33648:Rr,10497:Zn},Ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},$d={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w1={CUBICSPLINE:void 0,LINEAR:Wa,STEP:Ga},Td={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function M1(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),a.DefaultMaterial}function sa(a,e,t){for(let n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S1(a,e,t){let n=!1,i=!1,r=!1;for(let l=0,d=e.length;l<d;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(a);let s=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):a.attributes.position;s.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):a.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):a.attributes.color;c.push(h)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c)]).then(function(l){let d=l[0],f=l[1],h=l[2];return n&&(a.morphAttributes.position=d),i&&(a.morphAttributes.normal=f),r&&(a.morphAttributes.color=h),a.morphTargetsRelative=!0,a})}function E1(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function T1(a){let e,t=a.extensions&&a.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ad(t.attributes):e=a.indices+":"+Ad(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+Ad(a.targets[n]);return e}function Ad(a){let e="",t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function Jd(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function A1(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var I1=new Fe,Qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new y1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,s=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&s<98?this.textureLoader=new Za(this.options.manager):this.textureLoader=new Co(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return sa(r,o,i),ai(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i].joints;for(let o=0,c=s.length;o<c;o++)e[s[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(s,o)=>{let c=this.associations.get(s);c!=null&&this.associations.set(o,c);for(let[l,d]of s.children.entries())r(d,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){n.load(Li.resolveURL(t.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=Ed[i.type],o=er[i.componentType],c=i.normalized===!0,l=new o(i.count*s);return Promise.resolve(new _t(l,s,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let o=s[0],c=Ed[i.type],l=er[i.componentType],d=l.BYTES_PER_ELEMENT,f=d*c,h=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==f){let u=Math.floor(h/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+u+":"+i.count,y=t.cache.get(_);y||(x=new l(o,u*p,i.count*p/d),y=new Ya(x,p/d),t.cache.add(_,y)),m=new Ji(y,c,h%p/d,g)}else o===null?x=new l(i.count*c):x=new l(o,h,i.count*c),m=new _t(x,c,g);if(i.sparse!==void 0){let u=Ed.SCALAR,_=er[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,R=new _(s[1],y,i.sparse.count*u),A=new l(s[2],b,i.sparse.count*c);o!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,P=R.length;I<P;I++){let M=R[I];if(m.setX(M,A[I*c]),c>=2&&m.setY(M,A[I*c+1]),c>=3&&m.setZ(M,A[I*c+2]),c>=4&&m.setW(M,A[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,s=t.images[r],o=this.textureLoader;if(s.uri){let c=n.manager.getHandler(s.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,s=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=s.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);let h=(r.samplers||{})[s.sampler]||{};return d.magFilter=Pu[h.magFilter]||Gt,d.minFilter=Pu[h.minFilter]||Rn,d.wrapS=ku[h.wrapS]||Zn,d.wrapT=ku[h.wrapT]||Zn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Ft&&d.minFilter!==Gt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=i.images[e],o=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=n.getDependency("bufferView",s.bufferView).then(function(f){l=!0;let h=new Blob([f],{type:s.mimeType});return c=o.createObjectURL(h),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(c).then(function(f){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new It(x);m.needsUpdate=!0,h(m)}),t.load(Li.resolveURL(f,r.path),g,void 0,p)})}).then(function(f){return l===!0&&o.revokeObjectURL(c),ai(f,s),f.userData.mimeType=s.mimeType||A1(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(s);s=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,c)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Dr,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ta,Xt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||s){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),s&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ze}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],s,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let f=i[Ye.KHR_MATERIALS_UNLIT];s=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Bt),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,xt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),s=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Pt);let d=r.alphaMode||Td.OPAQUE;if(d===Td.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Td.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==on&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new te(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&s!==on&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==on){let f=r.emissiveFactor;o.emissive=new De().setRGB(f[0],f[1],f[2],Bt)}return r.emissiveTexture!==void 0&&s!==on&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,xt)),Promise.all(l).then(function(){let f=new s(o);return r.name&&(f.name=r.name),ai(f,r),t.associations.set(f,{materials:e}),r.extensions&&sa(i,f,r),f})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Lu(c,o,t)})}let s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],d=T1(l),f=i[d];if(f)s.push(f.promise);else{let h;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Lu(new mt,l,t),i[d]={primitive:l,promise:h},s.push(h)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],s=r.primitives,o=[];for(let c=0,l=s.length;c<l;c++){let d=s[c].material===void 0?M1(this.cache):this.getDependency("material",s[c].material);o.push(d)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),d=c[c.length-1],f=[];for(let p=0,g=d.length;p<g;p++){let x=d[p],m=s[p],u,_=l[p];if(m.mode===hn.TRIANGLES||m.mode===hn.TRIANGLE_STRIP||m.mode===hn.TRIANGLE_FAN||m.mode===void 0)u=r.isSkinnedMesh===!0?new ro(x,_):new Ue(x,_),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),m.mode===hn.TRIANGLE_STRIP?u.geometry=Sd(u.geometry,Do):m.mode===hn.TRIANGLE_FAN&&(u.geometry=Sd(u.geometry,Wr));else if(m.mode===hn.LINES)u=new ho(x,_);else if(m.mode===hn.LINE_STRIP)u=new Ai(x,_);else if(m.mode===hn.LINE_LOOP)u=new uo(x,_);else if(m.mode===hn.POINTS)u=new po(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(u.geometry.morphAttributes).length>0&&E1(u,r),u.name=t.createUniqueName(r.name||"mesh_"+e),ai(u,r),m.extensions&&sa(i,u,m),t.assignFinalMaterial(u),f.push(u)}for(let p=0,g=f.length;p<g;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&sa(i,f[0],r),f[0];let h=new at;r.extensions&&sa(i,h,r),t.associations.set(h,{meshes:e});for(let p=0,g=f.length;p<g;p++)h.add(f[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mt(Uo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ja(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),s=i,o=[],c=[];for(let l=0,d=s.length;l<d;l++){let f=s[l];if(f){o.push(f);let h=new Fe;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new oo(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,s=[],o=[],c=[],l=[],d=[];for(let f=0,h=i.channels.length;f<h;f++){let p=i.channels[f],g=i.samplers[p.sampler],x=p.target,m=x.node,u=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",_)),l.push(g),d.push(x))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(f){let h=f[0],p=f[1],g=f[2],x=f[3],m=f[4],u=[];for(let _=0,y=h.length;_<y;_++){let b=h[_],R=p[_],A=g[_],I=x[_],P=m[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,R,A,I,P);if(M)for(let w=0;w<M.length;w++)u.push(M[w])}return new ki(r,void 0,u)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let s=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),s=[],o=i.children||[];for(let l=0,d=o.length;l<d;l++)s.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),c]).then(function(l){let d=l[0],f=l[1],h=l[2];h!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(h,I1)});for(let p=0,g=f.length;p<g;p++)d.add(f[p]);return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new Lr:l.length>1?d=new at:l.length===1?d=l[0]:d=new pt,d!==l[0])for(let f=0,h=l.length;f<h;f++)d.add(l[f]);if(r.name&&(d.userData.name=r.name,d.name=s),ai(d,r),r.extensions&&sa(n,d,r),r.matrix!==void 0){let f=new Fe;f.fromArray(r.matrix),d.applyMatrix4(f)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new at;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&sa(t,r,n);let s=n.nodes||[],o=[];for(let c=0,l=s.length;c<l;c++)o.push(i.getDependency("node",s[c]));return Promise.all(o).then(function(c){for(let d=0,f=c.length;d<f;d++)r.add(c[d]);let l=d=>{let f=new Map;for(let[h,p]of i.associations)(h instanceof Xt||h instanceof It)&&f.set(h,p);return d.traverse(h=>{let p=i.associations.get(h);p!=null&&f.set(h,p)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let s=[],o=e.name?e.name:e.uuid,c=[];Di[r.path]===Di.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(o);let l;switch(Di[r.path]){case Di.weights:l=ni;break;case Di.rotation:l=wn;break;case Di.position:case Di.scale:l=Mn;break;default:n.itemSize===1?l=ni:l=Mn;break}let d=i.interpolation!==void 0?w1[i.interpolation]:Wa,f=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){let g=new l(c[h]+"."+Di[r.path],t.array,f,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),s.push(g)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jd(t.constructor),i=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof wn?Zd:Vo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function R1(a,e,t){let n=e.attributes,i=new kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),o.normalized){let d=Jd(er[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new T,c=new T;for(let l=0,d=r.length;l<d;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let x=Jd(er[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;let s=new Qt;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=s}function Lu(a,e,t){let n=e.attributes,i=[];function r(s,o){return t.getDependency("accessor",s).then(function(c){a.setAttribute(o,c)})}for(let s in n){let o=$d[s]||s.toLowerCase();o in a.attributes||i.push(r(n[s],o))}if(e.indices!==void 0&&!a.index){let s=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(s)}return Ze.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),ai(a,e),R1(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?S1(a,e.targets,t):a})}var Nu=(function(){"use strict";var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:a,r,s=WebAssembly.instantiate(o(i),{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var _=new Uint8Array(u.length),y=0;y<u.length;++y){var b=u.charCodeAt(y);_[y]=b>96?b-97:b>64?b-39:b+4}for(var R=0,y=0;y<u.length;++y)_[R++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,R)}function c(u,_,y,b,R,A){var I=r.exports.sbrk,P=y+3&-4,M=I(P*b),w=I(R.length),k=new Uint8Array(r.exports.memory.buffer);k.set(R,w);var X=u(M,y,b,w,R.length);if(X==0&&A&&A(M,P,b),_.set(k.subarray(M,M+y*b)),I(M-I(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function p(u){var _={object:new Worker(u),pending:0,requests:{}};return _.object.onmessage=function(y){var b=y.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function g(u){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),y=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(y),R=0;R<u;++R)f[R]=p(b);URL.revokeObjectURL(b)}function x(u,_,y,b,R){for(var A=f[0],I=1;I<f.length;++I)f[I].pending<A.pending&&(A=f[I]);return new Promise(function(P,M){var w=new Uint8Array(y),k=h++;A.pending+=u,A.requests[k]={resolve:P,reject:M},A.object.postMessage({id:k,count:u,size:_,source:w,mode:b,filter:R},[w.buffer])})}function m(u){s.then(function(){var _=u.data;try{var y=new Uint8Array(_.count*_.size);c(r.exports[_.mode],y,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:y},[y.buffer])}catch(b){self.postMessage({id:_.id,count:_.count,action:"reject",value:b})}})}return{ready:s,supported:!0,useWorkers:function(u){g(u)},decodeVertexBuffer:function(u,_,y,b,R){c(r.exports.meshopt_decodeVertexBuffer,u,_,y,b,r.exports[l[R]])},decodeIndexBuffer:function(u,_,y,b){c(r.exports.meshopt_decodeIndexBuffer,u,_,y,b)},decodeIndexSequence:function(u,_,y,b){c(r.exports.meshopt_decodeIndexSequence,u,_,y,b)},decodeGltfBuffer:function(u,_,y,b,R,A){c(r.exports[d[R]],u,_,y,b,r.exports[l[A]])},decodeGltfBufferAsync:function(u,_,y,b,R){return f.length>0?x(u,_,y,d[b],l[R]):s.then(function(){var A=new Uint8Array(u*_);return c(r.exports[d[b]],A,u,_,y,r.exports[l[R]]),A})}}})();var Uu=()=>window.RITM_GAME_BASE||"",C1=()=>window.RITM_GAME_MODEL_EXT||".wasm",rf=new Ho;rf.setMeshoptDecoder(Nu);var P1=new Za,ef=new Map;function Yr(a){let e=Uu()+"models/"+a+C1();return ef.has(e)||ef.set(e,e.endsWith(".json")?fetch(e).then(t=>{if(!t.ok)throw new Error(t.status+" "+e);return t.json()}).then(t=>new Promise((n,i)=>{let r=atob(t.glb),s=new Uint8Array(r.length);for(let o=0;o<r.length;o++)s[o]=r.charCodeAt(o);rf.parse(s.buffer,"",n,i)})):new Promise((t,n)=>rf.load(e,t,void 0,n))),ef.get(e)}var Ou=8;var tf=new Map;function nf(a,e){e=e||{};let t=a+(e.srgb?":s":"")+":"+(e.repeat||1);if(tf.has(t))return tf.get(t);let n=P1.load(Uu()+"tex/"+a,()=>{jr.n--,jr.cb&&jr.cb()},void 0,()=>{jr.n--});return jr.n++,n.wrapS=n.wrapT=Zn,n.anisotropy=Ou,e.srgb&&(n.colorSpace=xt),e.repeat&&n.repeat.set(e.repeat,e.repeat),tf.set(t,n),n}var jr={n:0,cb:null},af=new Map;function Kr(a,e){e=e||{};let t=a+JSON.stringify(e);if(af.has(t))return af.get(t);let n=1/(e.scale||2),i=nf(a+"_c.jpg",{srgb:!0,repeat:n}),r=nf(a+"_n.jpg",{repeat:n}),s=nf(a+"_r.jpg",{repeat:n}),o=new ze({map:i,normalMap:r,roughnessMap:s,normalScale:new te(e.normal||1,e.normal||1),roughness:e.roughness!=null?e.roughness:1,metalness:e.metalness||0,color:e.color||"#ffffff",envMapIntensity:e.env!=null?e.env:1});return e.emissive&&(o.emissive=new De(e.emissive),o.emissiveIntensity=e.emissiveIntensity||1),af.set(t,o),o}var yy=new T;function k1(a,e,t){let n=document.createElement("canvas");n.width=a,n.height=e,t(n.getContext("2d"),a,e);let i=new mo(n);return i.colorSpace=xt,i.anisotropy=Ou,i}function Dn(){return Dn.t||(Dn.t=k1(128,128,(a,e,t)=>{let n=a.createImageData(e,t);for(let i=0;i<t;i++)for(let r=0;r<e;r++){let s=(r+.5)/e*2-1,o=(i+.5)/t*2-1,c=Math.min(1,Math.sqrt(s*s+o*o)),l=Math.pow(1-c,2.6)*(1-c*c),d=(i*e+r)*4;n.data[d]=n.data[d+1]=n.data[d+2]=255,n.data[d+3]=Math.round(l*255)}a.putImageData(n,0,0)}),Dn.t.colorSpace=In),Dn.t}var Fu=["Hips","Spine","Spine1","Spine2","Neck","Head","LeftShoulder","LeftArm","LeftForeArm","LeftHand","RightShoulder","RightArm","RightForeArm","RightHand","LeftUpLeg","LeftLeg","LeftFoot","LeftToeBase","RightUpLeg","RightLeg","RightFoot","RightToeBase"],L1={Hips:"Spine",Spine:"Spine2",Spine2:"Head",Head:null,LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",RightArm:"RightForeArm",RightForeArm:"RightHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"},D1={Hips:"hips",Spine:"spine",Spine2:"chest",Head:"head",LeftArm:"upperarml",LeftForeArm:"lowerarml",LeftHand:"wristl",RightArm:"upperarmr",RightForeArm:"lowerarmr",RightHand:"wristr",LeftUpLeg:"upperlegl",LeftLeg:"lowerlegl",LeftFoot:"footl",LeftToeBase:"toesl",RightUpLeg:"upperlegr",RightLeg:"lowerlegr",RightFoot:"footr",RightToeBase:"toesr"},N1=(()=>{let a={Hips:["defspine","pelvis","hips","hip","base"],Spine:["defspine001","waist","spine","body","spine1"],Spine1:["defspine002","spine01","spine1","spine2"],Spine2:["defspine003","spine02","spine2","chest","spine3"],Neck:["defspine004","necktwist01","neck","neck1"],Head:["defspine006","head","head1"]},e=(t,n,i)=>({Shoulder:[t+"clavicle",i+"shoulder","defshoulder"+t,"shoulder"+t],Arm:[t+"upperarm",i+"arm","defupperarm"+t,"arm"+t,"arm"+i],ForeArm:[t+"forearm",i+"forearm",i+"elbow","defforearm"+t,"elbow"+t,"elbow"+i],Hand:[t+"hand",i+"hand",i+"wrist","defhand"+t,"hand"+t,"hand"+i],UpLeg:[t+"thigh",i+"upleg",i+"leg","defthigh"+t,"leg"+t,"hip"+t,"thigh"+t,"upleg"+i],Leg:[t+"calf",i+"knee","defshin"+t,"knee"+t,"shin"+t,"calf"+t,"leg"+i],Foot:[t+"foot",i+"ankle",i+"foot","deffoot"+t,"foot"+t,"foot"+i],ToeBase:[t+"toe0",t+"toebase",i+"toe",i+"toebase","deftoe"+t,"toe"+t,"foot1"+t,"toe"+i]});return[["l","Left","left"],["r","Right","right"]].forEach(([t,n,i])=>{let r=e(t,n,i);for(let s in r)a[n+s]=r[s]}),a})();function U1(a){return/scaleCompensation$/i.test(a)?"":(a=a.replace(/_\d+$/,"").replace(/__.*$/,"").toLowerCase().replace(/[^a-z0-9]/g,""),a.replace(/^(mixamorig\d*|bip001|bip01|ccbase|npc|bip)/,""))}function Gu(a){let e=new Map;a.traverse(s=>{s.name&&!e.has(s.name)&&e.set(s.name,s)});let t=new Map;if(e.has("hips")&&e.has("upperarml")){for(let[s,o]of Object.entries(D1))e.has(o)&&t.set(s,e.get(o));return t}for(let s of Fu){let o=null;for(let[c,l]of e)if(c===s||c.replace(/^mixamorig\d*:?/,"")===s){o=l;break}o&&t.set(s,o)}if(t.size>=14)return t;let n=new Map;if(a.traverse(s=>{if(!s.isBone)return;let o=U1(s.name);o&&!n.has(o)&&n.set(o,s)}),n.size<8)return t;let i=new Map,r=new Set;for(let s of Fu)for(let o of N1[s]||[]){let c=n.get(o);if(c&&!r.has(c)){i.set(s,c),r.add(c);break}}return i.size>t.size?i:t}var Zr=new T,Bu=new T,zu=new Qe,Hu=new Qe;function Vu(a){a.updateMatrixWorld(!0);let e=Gu(a),t=new Map;return e.forEach((n,i)=>t.set(i,{o:n,wq:n.getWorldQuaternion(new Qe),wp:n.getWorldPosition(new T)})),t.forEach((n,i)=>{let r=L1[i];if(r&&t.has(r)){let s=t.get(r).wp.clone().sub(n.wp);n.dir=s.lengthSq()>1e-12?s.normalize():null}}),t}function sf(a,e,t,n){n=n||{};let i=n.fps||30,r=Vu(e),s=Vu(t),o=[...s.keys()].filter(V=>r.has(V)),c=new Map;if(n.srcRef&&n.tgtRef){let V=(le,ge,D,U)=>{let L=new ia(le),H=L.clipAction(ge);H.play(),L.setTime(D||0),le.updateMatrixWorld(!0);let Z=new Map;return U.forEach((W,se)=>Z.set(se,{wq:W.o.getWorldQuaternion(new Qe),wp:W.o.getWorldPosition(new T)})),H.stop(),L.uncacheRoot(le),Z},G=tr(e),ie=tr(t),q=V(e,n.srcRef.clip,n.srcRef.time,r);G();let ce=V(t,n.tgtRef.clip,n.tgtRef.time,s);ie(),t.updateMatrixWorld(!0),e.updateMatrixWorld(!0),o.forEach(le=>{r.get(le).wq=q.get(le).wq,c.set(le,ce.get(le).wq)}),r.get("Hips").wp=q.get("Hips").wp,s.get("Hips").wpRef=ce.get("Hips").wp}else o.forEach(V=>{let G=r.get(V),ie=s.get(V),q=ie.wq.clone();G.dir&&ie.dir&&(q=new Qe().setFromUnitVectors(ie.dir,G.dir).multiply(q)),c.set(V,q)});let l=[],d=new Set([...s.values()].map(V=>V.o)),f=new Map([...s.entries()].map(([V,G])=>[G.o,V])),h=s.get("Hips").o;h.traverse(V=>l.push(V));let p=r.get("Hips"),g=s.get("Hips"),x=g.wp.y/Math.max(1e-6,p.wp.y),m=new ia(e),u=m.clipAction(a);u.play();let _=Math.max(2,Math.round(a.duration*i)+1),y=new Float32Array(_),b=new Map;o.forEach(V=>b.set(V,new Float32Array(_*4)));let R=new Float32Array(_*3),A=new Map,I=h.parent.getWorldQuaternion(new Qe);for(let V=0;V<_;V++){let G=Math.min(a.duration,V/i);y[V]=G,m.setTime(G),e.updateMatrixWorld(!0),A.clear();for(let ie of l){let q=ie===h?I:A.get(ie.parent),ce,le=f.get(ie);if(le&&c.has(le)){let ge=r.get(le);ge.o.getWorldQuaternion(zu),Hu.copy(ge.wq).invert(),ce=zu.clone().multiply(Hu).multiply(c.get(le))}else ce=q.clone().multiply(ie.quaternion);A.set(ie,ce),le&&b.has(le)&&q.clone().invert().multiply(ce).toArray(b.get(le),V*4)}p.o.getWorldPosition(Zr),Zr.sub(p.wp).multiplyScalar(x),R[V*3]=Zr.x,R[V*3+1]=Zr.y,R[V*3+2]=Zr.z}u.stop(),m.uncacheRoot(e);let P=R[0],M=R[2],w=R[(_-1)*3],k=R[(_-1)*3+2];h.parent.updateMatrixWorld(!0);let X=new Fe().copy(h.parent.matrixWorld).invert(),z=new Float32Array(_*3);for(let V=0;V<_;V++){let G=V/(_-1),ie=n.keepRoot?R[V*3]:R[V*3]-(P+(w-P)*G),q=n.keepRoot?R[V*3+2]:R[V*3+2]-(M+(k-M)*G),ce=g.wpRef||g.wp;Bu.set(ce.x+ie,ce.y+R[V*3+1]*(n.ySquash||1),ce.z+q).applyMatrix4(X),Bu.toArray(z,V*3)}let Y=[];return b.forEach((V,G)=>Y.push(new wn(s.get(G).o.name+".quaternion",y,V))),Y.push(new Mn(h.name+".position",y,z)),new ki(n.name||a.name,a.duration,Y)}function tr(a){let e=[];return a.traverse(t=>e.push([t,t.position.clone(),t.quaternion.clone(),t.scale.clone()])),()=>e.forEach(([t,n,i,r])=>{t.position.copy(n),t.quaternion.copy(i),t.scale.copy(r)})}function ri(a,e){return Gu(a).get(e)}var en={};function si(){return en.steel||(en.steel=new ze({color:"#cfd3d8",metalness:1,roughness:.26}),en.dsteel=new ze({color:"#6e7076",metalness:1,roughness:.38}),en.rust=new ze({color:"#7a5a44",metalness:.7,roughness:.7}),en.gold=new ze({color:"#e2b552",metalness:1,roughness:.25}),en.bronze=new ze({color:"#b07a3a",metalness:1,roughness:.35}),en.leather=new ze({color:"#4a3020",roughness:.8}),en.wood=Kr("wood",{scale:.5,color:"#9a7a5a"}),en.darkwood=Kr("wood",{scale:.5,color:"#4a3a30"}),en.bone=new ze({color:"#e2d8c0",roughness:.6}),en.string=new ze({color:"#e8e0d0",roughness:.9})),en}function Je(a,e,t,n,i){let r=new Ue(a,e);return r.position.set(t||0,n||0,i||0),r.castShadow=!0,r}function of(a,e){return Je(new Mo(e||.05,1),new ze({color:a,emissive:a,emissiveIntensity:1.6,roughness:.1,metalness:.2}))}function Wu(a,e){let t=new Qi(new Ti({map:Dn(),color:a,transparent:!0,depthWrite:!1,blending:Zi,opacity:.8}));return t.scale.set(e,e,1),t}function Xu(a,e,t,n){n=n||{};let i=new dn;i.moveTo(-e/2,0),i.lineTo(-e/2*(n.taper||.92),a*.82),i.lineTo(0,a),i.lineTo(e/2*(n.taper||.92),a*.82),i.lineTo(e/2,0),i.closePath();let r=new ei(i,{depth:n.thick||.012,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});return r.translate(0,0,-(n.thick||.012)/2),Je(r,t)}var qu={sword(a){let e=si(),t=new at;t.add(Je(new Rt(.018,.02,.2,8),e.leather,0,0,0)),t.add(Je(new Ct(.032,10,8),a.gold?e.gold:e.dsteel,0,-.12,0)),t.add(Je(new wt(.2,.03,.04),a.gold?e.gold:e.dsteel,0,.11,0));let n=Xu(a.len||.82,.055,a.mat||e.steel);return n.position.y=.12,t.add(n),t},greatsword(a){return qu.sword(Object.assign({len:1.25},a))},dagger(a){let e=si(),t=new at;t.add(Je(new Rt(.015,.017,.12,8),e.leather)),t.add(Je(new wt(.1,.02,.03),e.dsteel,0,.07,0));let n=Xu(.28,.04,e.steel,{taper:.7});return n.position.y=.08,t.add(n),t},axe(a){let e=si(),t=new at,n=a.two?1.25:.75;t.add(Je(new Rt(.022,.026,n,8),e.wood,0,n/2-.15,0));let i=new dn;i.moveTo(0,-.09),i.quadraticCurveTo(.12,-.12,.2,-.2),i.quadraticCurveTo(.27,0,.2,.2),i.quadraticCurveTo(.12,.12,0,.09),i.closePath();let r=new ei(i,{depth:.02,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:1});r.translate(0,0,-.01);let s=a.two?1.6:1,o=Je(r,a.mat||e.steel,.02,n-.3,0);if(o.scale.setScalar(s),o.rotation.y=Math.PI/2,t.add(o),a.two){let c=Je(r,a.mat||e.steel,-.02,n-.3,0);c.scale.setScalar(s),c.rotation.y=-Math.PI/2,t.add(c)}return t},mace(a){let e=si(),t=new at;t.add(Je(new Rt(.02,.022,.6,8),e.leather,0,.15,0)),t.add(Je(new Ct(.06,12,10),a.gold?e.gold:e.dsteel,0,.5,0));for(let n=0;n<6;n++){let i=Je(new wt(.018,.14,.08),a.gold?e.gold:e.steel,0,.5,0);i.rotation.y=n/6*Math.PI,i.translateZ(.05),t.add(i)}return t},club(){let a=si(),e=new at,t=new Rt(.06,.025,.6,8);e.add(Je(t,a.darkwood,0,.22,0));for(let n=0;n<5;n++){let i=Je(new ln(.012,.06,5),a.rust,0,.35+n*.04,0);i.rotation.z=Math.PI/2,i.rotation.y=n*1.3,i.translateY(.05),e.add(i)}return e},staff(a){let e=si(),t=new at,n=1.7,i=[];for(let s=0;s<=10;s++){let o=s/10;i.push(new T(Math.sin(o*5)*.012,-.55+o*n,Math.cos(o*4)*.01))}if(t.add(Je(new Ii(new Qn(i),24,.022,7),e.darkwood)),a.skull){let s=Je(new Ct(.07,12,10),e.bone,0,n-.5,0);s.scale.set(1,1.1,1.05),t.add(s),[-1,1].forEach(o=>t.add(Je(new Ct(.016,8,6),new ze({color:"#000",emissive:a.color||"#8a3aff",emissiveIntensity:3}),o*.026,n-.49,.06)))}else{for(let o=0;o<4;o++){let c=Je(new ln(.012,.2,5),e.darkwood,0,n-.58,0);c.rotation.z=.5,c.rotation.y=o*Math.PI/2,c.translateY(.08),t.add(c)}let s=of(a.color||"#5ac8ff",.07);s.position.y=n-.45,t.add(s)}let r=Wu(a.color||"#5ac8ff",.5);return r.position.y=n-.45,t.add(r),t.userData.glow=r,t},scepter(a){let e=si(),t=new at;t.add(Je(new Rt(.016,.02,.55,8),e.gold,0,.12,0)),t.add(Je(new ti(.07,.012,8,20),e.gold,0,.47,0));let n=of(a.color||"#ffe9a0",.045);n.position.y=.47,t.add(n);let i=Wu("#ffe9a0",.4);return i.position.y=.47,t.add(i),t},bow(){let a=si(),e=new at,t=[];for(let c=0;c<=16;c++){let l=c/16*2-1;t.push(new T(0,l*.72,-(1-l*l)*.16+Math.pow(Math.abs(l),6)*.05))}let n=new Qn(t),i=new Ii(n,40,.016,6),r=i.attributes.position;e.add(Je(i,a.darkwood)),e.add(Je(new Rt(.022,.022,.14,8),a.leather));let s=new mt().setFromPoints([t[0],t[16]]),o=new Ai(s,new ta({color:"#ddd5c4"}));return e.add(o),e},shield(a){let e=si(),t=new at;if(a.kite){let n=new dn;n.moveTo(-.25,.3),n.lineTo(.25,.3),n.quadraticCurveTo(.27,-.1,0,-.42),n.quadraticCurveTo(-.27,-.1,-.25,.3);let i=new ei(n,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2});t.add(Je(i,new ze({color:a.color||"#e8e4dc",roughness:.5,metalness:.3})));let r=new ze({color:a.trim||"#c9a040",metalness:1,roughness:.3});t.add(Je(new wt(.06,.5,.02),r,0,-.02,.05),Je(new wt(.32,.06,.02),r,0,.1,.05))}else{let n=Je(new Rt(.33,.33,.035,28),Kr("wood",{scale:.4,color:a.color||"#8a6a4a"}));n.rotation.x=Math.PI/2,t.add(n);let i=Je(new ti(.33,.02,8,32),e.dsteel);t.add(i),t.add(Je(new Ct(.07,14,10,0,Math.PI*2,0,Math.PI/2),e.steel,0,0,.02)).children,t.children[t.children.length-1].rotation.x=Math.PI/2}return t}};function cf(a,e){let t=qu[a];return t?t(e||{}):null}function ju(a,e){let t=e||1.1,n=new Ei(.46,t,6,10),i=n.attributes.position;for(let d=0;d<i.count;d++){let f=i.getY(d),h=i.getX(d),p=Math.max(0,Math.min(1,(t/2-f)/t));i.setX(d,h*(1+p*.45)),i.setZ(d,-Math.pow(p,1.5)*.12-Math.cos(h*5)*.02*p),i.setY(d,f-t/2)}n.computeVertexNormals();let r=Kr("plaster",{scale:.6,color:a}),s=new De(a),o={};s.getHSL(o),o.l>.55&&s.setHSL(o.h,o.s,.55);let c=new ze({color:s,roughness:1,side:Pt,normalMap:r.normalMap,normalScale:new te(.8,.8),envMapIntensity:.5}),l=new Ue(n,c);return l.castShadow=!0,l}function Yu(a){let e=new at,t=new ze({color:a,roughness:.85,side:Pt});e.add(Je(new Rt(.3,.3,.015,28),t));let n=[];for(let s=0;s<=12;s++){let o=s/12;n.push(new T(Math.sin(o*1.4)*.08,o*.42,0))}let i=new ln(.14,.45,20,6,!0),r=i.attributes.position;for(let s=0;s<r.count;s++){let o=r.getY(s)+.225;r.setX(s,r.getX(s)-Math.pow(o/.45,2.2)*.09)}return i.computeVertexNormals(),e.add(Je(i,t,0,.225,0)),e.add(Je(new ti(.135,.018,6,24),new ze({color:"#c9a040",metalness:.8,roughness:.35}),0,.03,0)).children,e.children[e.children.length-1].rotation.x=Math.PI/2,e}function Ku(a){let e=new at,t=new ze({color:a||"#e2b552",metalness:1,roughness:.25});e.add(Je(new Rt(.13,.12,.07,24,1,!0),t));for(let i=0;i<8;i++){let r=i/8*Math.PI*2,s=Je(new ln(.022,.09,6),t,Math.cos(r)*.125,.07,Math.sin(r)*.125);e.add(s)}let n=of("#ff3a4a",.025);return n.position.set(0,.01,.125),e.add(n),e}var Ni={man:{file:"man",height:1.8,yaw:0,walk:["x","walk"],run:["x","run"]},woman:{file:"woman",height:1.68,yaw:0,walk:["x","walk"],run:["x","run"]},soldier:{file:"soldier",height:1.86,yaw:Math.PI,walk:["s","Walk"],run:["s","Run"],idle:["s","Idle"]},bones:{file:"anims_x",height:1.78,yaw:0,walk:["x","walk"],run:["x","run"]},gen_berserker:{file:"gen_berserker",height:1.95,yaw:0,walk:["x","walk"],run:["x","run"],gen:!0},gen_berserker2:{file:"gen_berserker2",height:1.95,yaw:0,walk:["x","walk"],run:["x","run"],gen:!0}},hf={Attack1H:"1H_Melee_Attack_Chop",Slash:"1H_Melee_Attack_Slice_Diagonal",SlashH:"1H_Melee_Attack_Slice_Horizontal",Stab:"1H_Melee_Attack_Stab",Attack2H:"2H_Melee_Attack_Chop",Slice2H:"2H_Melee_Attack_Slice",Spin:"2H_Melee_Attack_Spin",Shoot:"1H_Ranged_Shoot",Bow:"2H_Ranged_Shoot",Aim:"2H_Ranged_Aiming",Cast:"Spellcast_Shoot",CastLong:"Spellcast_Long",Raise:"Spellcast_Raise",Dual:"Dualwield_Melee_Attack_Chop",DualStab:"Dualwield_Melee_Attack_Stab",DualSlice:"Dualwield_Melee_Attack_Slice",Throw:"Throw",Block:"Block",Blocking:"Blocking",Hit:"Hit_A",HitB:"Hit_B",Death:"Death_A",DeathB:"Death_B",Dodge:"Dodge_Backward",DodgeF:"Dodge_Forward",Cheer:"Cheer",PickUp:"PickUp",Use:"Use_Item",Interact:"Interact",Jump:"Jump_Full_Short",Kick:"Unarmed_Melee_Attack_Kick",Punch:"Unarmed_Melee_Attack_Punch_A",Sit:"Sit_Floor_Idle",Lie:"Lie_Idle",CombatIdle:"2H_Melee_Idle"},O1={Walking_A:"Walk",Running_A:"Run","2H_Melee_Idle":"Idle",Talk:"Shake"},lf=null;function F1(){return lf||(lf=Promise.all([Yr("anims_x"),Yr("anims_s"),Yr("anims_k")]).then(([a,e,t])=>({x:a,s:e,k:t,rest:{x:tr(a.scene),s:tr(e.scene),k:tr(t.scene)}}))),lf}var df=new Map;async function B1(a){if(df.has(a))return df.get(a);let e=(async()=>{let t=Ni[a],n=await F1(),i=a==="bones"?{scene:n.x.scene.clone(!0)}:await Yr(t.file);i.scene.updateMatrixWorld(!0);let r=0,s=0,o=0;if(i.scene.traverse(l=>{/HeadTop_End$/.test(l.name)&&(r=l.getWorldPosition(new T).y),/Head$/.test(l.name)&&!/Top/.test(l.name)&&(s=l.getWorldPosition(new T).y)}),t.gen||t.bbox){let l=new kt().setFromObject(i.scene,!0),d=l.getSize(new T);r=t.fit==="max"?Math.max(d.x,d.y,d.z):d.y,o=l.min.y}return{g:i,A:n,clips:{},h:r||s*1.09||1.8,y0:o,def:t,body:a}})();return df.set(a,e),e}function Go(a,e){if(a.clips[e]!==void 0)return a.clips[e];let{A:t,g:n,def:i}=a,r=null;if(i.static)return a.clips[e]=null,null;if(i.own&&!i.npcNative)return a.clips[e]=z1(n.animations||[],e),a.clips[e];if(i.npcNative&&(e==="Walk"||e==="Run"))return a.clips[e]=(n.animations||[]).find(o=>o.name.toLowerCase()===e.toLowerCase())||null,a.clips[e];let s=(o,c)=>{let l=t[o],d=l.animations.find(f=>f.name===c);if(!d)return null;if(a.body==="bones"&&o==="x")return d;if(i.npcNative&&!["Hips","LeftArm","RightArm","LeftUpLeg","RightUpLeg","Head"].every(f=>ri(n.scene,f)))return null;try{return sf(d,l.scene,n.scene,{name:e})}finally{t.rest[o]()}};if(e==="Idle")r=i.idle?s(...i.idle):s("x","idle");else if(e==="Walk")r=s(...i.walk);else if(e==="Run")r=s(...i.run);else if(e==="Nod")r=s("x","agree");else if(e==="Shake")r=s("x","headShake");else if(e==="Sad")r=s("x","sad_pose");else if(e==="Sneak")r=s("x","sneak_pose");else if(hf[e]&&!i.npcNative){let o=t.k.animations.find(d=>d.name===hf[e]),c=t.k.animations.find(d=>d.name==="Unarmed_Idle"),l=Go(a,"Idle");o&&c&&l&&(r=sf(o,t.k.scene,n.scene,{name:e,srcRef:{clip:c,time:0},tgtRef:{clip:l,time:0}}),t.rest.k())}return a.clips[e]=r,r}var Zu={Idle:/idle|stand|breath|look|howl|sit/i,Walk:/walk|move|crawl|swim/i,Run:/run|gallop|trot|sprint|fly|charge/i,Death:/death|die|dead/i,Hit:/hit|recoil|damage|hurt/i,Cheer:/howl|roar|cheer|taunt|intimid|dance/i,Attack:/attack|bite|claw|swipe|strike|slash|combo|punch/i};function z1(a,e){if(!a.length)return null;let t=/Attack|Slash|Stab|Spin|Kick|Punch|Dual|Bow|Shoot|Cast|Throw|Slice/.test(e)?"Attack":Zu[e]?e:null,n=a.filter(s=>s.duration>.2&&!/t-?pose|startpose|^pose|bind/i.test(s.name)),i=n.length?n:a,r=t&&Zu[t];return r&&i.find(s=>r.test(s.name))||(e==="Idle"?i[0]:null)||i[0]}var ff=null;function H1(a,e){ff=ff||new ze({color:"#ddd3bc",roughness:.62,metalness:0});let t=e.boneColor?new ze({color:e.boneColor,roughness:.62}):ff,n=new ze({color:"#0a0806",roughness:1}),i=d=>ri(a,d),r=(d,f,h)=>{let p=i(d),g=i(f);if(!p||!g)return;let x=g.position.clone(),m=x.length();if(m<.001)return;let u=new Ka(h,Math.max(.01,m-h*2),4,8),_=new Ue(u,t);_.castShadow=!0,_.position.copy(x).multiplyScalar(.5),_.quaternion.setFromUnitVectors(new T(0,1,0),x.clone().normalize()),p.add(_);let y=new Ue(new Ct(h*1.35,8,6),t);y.castShadow=!0,p.add(y)};["Left","Right"].forEach(d=>{r(d+"Shoulder",d+"Arm",1.2),r(d+"Arm",d+"ForeArm",2.1),r(d+"ForeArm",d+"Hand",1.4),r(d+"UpLeg",d+"Leg",2.7),r(d+"Leg",d+"Foot",2.1),r(d+"Foot",d+"ToeBase",1.8);let f=i(d+"Hand");if(f){let h=new Ue(new wt(4,7,1.8),t);h.position.y=4,h.castShadow=!0,f.add(h)}}),r("Hips","Spine",1.6),r("Spine","Spine1",1.6),r("Spine1","Spine2",1.6),r("Spine2","Neck",1.4),r("Neck","Head",1.3);let s=i("Spine1"),o=i("Spine2");if([[s,2,11,7],[s,7,12,8],[o,0,12.5,8.5],[o,5,12,8],[o,10,10.5,7.2],[o,14,8.5,6]].forEach(([d,f,h,p])=>{if(!d)return;let g=new Ue(new ti(1,.09,5,20,Math.PI*1.72),t);g.rotation.x=Math.PI/2,g.rotation.z=Math.PI/2+Math.PI*.14,g.scale.set(h,p,h*.9),g.position.set(0,f,1.5),g.castShadow=!0,d.add(g)}),o){let d=new Ue(new wt(2.2,16,1.4),t);d.position.set(0,6,9.4),o.add(d)}let c=i("Hips");if(c){let d=new Ue(new ti(8,2.2,8,20),t);d.rotation.x=Math.PI/2-.3,d.scale.set(1,.8,1),d.position.y=-3,d.castShadow=!0,c.add(d)}let l=i("Head");if(l){let d=new at;d.position.set(0,8.5,1.2),l.add(d);let f=new Ue(new Ct(9.6,20,16),t);f.scale.set(.95,1.08,1.12),f.castShadow=!0,d.add(f);let h=new Ue(new Ct(7.4,16,12),t);h.position.set(0,-4.2,4.2),h.scale.set(1,.9,.85),d.add(h),[-1,1].forEach(u=>{let _=new Ue(new Ct(2.7,12,10),n);_.position.set(u*3.6,-1.2,8.4),d.add(_)});let p=new Ue(new ln(1.2,2.6,3),n);p.position.set(0,-4.6,10.2),p.rotation.x=Math.PI,d.add(p);let g=new Ue(new wt(9,3,7),t);g.position.set(0,-10.2,5.6),g.castShadow=!0,d.add(g);let x=new Ue(new wt(7,1.4,1),new ze({color:"#efe6cf",roughness:.4}));x.position.set(0,-8.2,9.2),d.add(x);let m=e.eyes||"#ff5a2a";[-1,1].forEach(u=>{let _=new Qi(new Ti({map:Dn(),color:m,transparent:!0,depthWrite:!1,blending:Zi}));_.scale.set(5,5,1),_.position.set(u*3.6,-1.2,9),d.add(_);let y=new Ue(new Ct(.9,8,6),new on({color:m}));y.position.set(u*3.6,-1.2,9.6),d.add(y)})}}async function $u(a){a=a||{};let e=a.body||"man",t=await B1(e),n=t.def,i=e==="bones"?t.g.scene.clone(!0):Iu(t.g.scene),r=a.look||{},s=[];e==="bones"&&H1(i,r),i.traverse(D=>{if(!D.isMesh||(D.castShadow=!0,D.receiveShadow=!0,D.frustumCulled=!1,e==="bones"))return;let L=(Array.isArray(D.material)?D.material:[D.material]).map(H=>{let Z=H.clone(),W=(H.name||"")+" "+(D.name||"");return/Outfit_Top/.test(W)&&r.top&&Z.color.set(r.top),/Outfit_Bottom/.test(W)&&r.bottom&&Z.color.set(r.bottom),/Footwear/.test(W)&&r.shoes&&Z.color.set(r.shoes),/Headwear/.test(W)&&(r.hat===!1?D.visible=!1:r.hat&&Z.color.set(r.hat)),/Beard/.test(W)&&r.beard===!1&&(D.visible=!1),/Beard|Hair/.test(W)&&r.hair&&Z.color.set(r.hair),/Wolf3D_Skin|Wolf3D_Body|Ch03/.test(W)&&r.skin&&Z.color.set(r.skin),/Eye/.test(W)&&r.eyes&&(Z.color.set(r.eyes),Z.emissive=new De(r.eyes),Z.emissiveIntensity=.6),/Vanguard/.test(W)&&r.armor&&Z.color.set(r.armor),/Vanguard/.test(W)&&!/Visor/.test(W)&&r.metal&&(Z.metalness=.92,Z.roughness=.3,Z.onBeforeCompile=se=>{se.fragmentShader=se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l = dot(diffuseColor.rgb, vec3(.3,.59,.11)); diffuseColor.rgb = vec3(clamp(.35 + l*1.1, 0., 1.))*diffuse; }`)},Z.customProgramCacheKey=()=>"metalArmor"),/Vanguard_Visor/.test(W)&&r.visor&&(Z.emissive=new De(r.visor),Z.emissiveIntensity=1.5),n.gen&&(Z.metalness=Math.min(Z.metalness||0,.2),Z.roughness=Math.min(Z.roughness==null?.6:Z.roughness,.62)),Z.envMapIntensity=.9,e==="woman"&&!r.raw&&(Z.onBeforeCompile=se=>{se.fragmentShader=se.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { float l = dot(diffuseColor.rgb, vec3(.3,.59,.11)); vec3 tint = vec3(l)*vec3(1.0,.93,.82); float sat = smoothstep(.25,.6, max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b) - min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b)); diffuseColor.rgb = mix(diffuseColor.rgb, tint*.8, .75*sat); }`)},Z.customProgramCacheKey=()=>"womanTone"),Z.roughness!=null&&/Skin|Body|Head/.test(W)&&(Z.roughness=Math.max(Z.roughness,.55)),Z});if(D.material=Array.isArray(D.material)?L:L[0],D.morphTargetDictionary&&D.morphTargetInfluences){let H=D.morphTargetDictionary.mouthOpen,Z=D.morphTargetDictionary.mouthSmile;(H!=null||Z!=null)&&s.push({m:D,open:H,smile:Z})}});let o=a.height||n.height,c=o/t.h,l=new at;l.add(i),l.scale.set(c*(a.width||1),c,c*(a.width||1)),l.rotation.y=n.yaw,t.y0&&(l.position.y=-t.y0*c);let d=new at;d.add(l),d.updateMatrixWorld(!0);let f=a.build;if(f&&e!=="bones"){let D=W=>ri(i,W),U=new T,L=()=>{let W=D("LeftFoot")||D("LeftToeBase");return W?W.getWorldPosition(U).y:0},H=L();if(f.head&&D("Head")&&D("Head").scale.multiplyScalar(f.head),f.neck&&D("Neck")&&D("Neck").scale.multiplyScalar(f.neck),f.shoulders&&["LeftShoulder","RightShoulder"].forEach(W=>{let se=D(W);se&&(se.position.x*=f.shoulders)}),f.arms&&["LeftArm","RightArm"].forEach(W=>{let se=D(W);se&&se.scale.multiplyScalar(f.arms)}),f.legs&&["LeftUpLeg","RightUpLeg"].forEach(W=>{let se=D(W);se&&se.scale.multiplyScalar(f.legs)}),f.torso&&D("Spine1")){let W=D("Spine1");W.scale.set(W.scale.x*f.torso,W.scale.y,W.scale.z*f.torso),["LeftShoulder","RightShoulder","Neck"].forEach(se=>{let Me=D(se);Me&&Me.parent&&Me.parent})}d.updateMatrixWorld(!0);let Z=H-L();l.position.y+=Z,d.updateMatrixWorld(!0)}let h=new ia(i),p={},g=null,x="",m=null,u=0;function _(D){if(p[D])return p[D];let U=Go(t,D);return U?p[D]=h.clipAction(U):null}function y(D,U){U=U||{},D=O1[D]||D;let L=_(D);return L||(L=_("Idle"),D="Idle"),L?L===g&&!U.restart?(U.speed&&L.setEffectiveTimeScale(U.speed),L):(L.reset(),L.enabled=!0,L.setEffectiveWeight(1),L.setEffectiveTimeScale(U.speed||1),L.setLoop(U.once?md:Lo,1/0),L.clampWhenFinished=!!U.once,g&&g!==L&&L.crossFadeFrom(g,U.fade==null?.2:U.fade,!0),L.play(),g=L,x=D,L):null}let b=a.gear||{},R={},A=new T;function I(D,U,L,H,Z){let W=ri(i,D);if(!W)return null;let se=new at;W.add(se),W.updateMatrixWorld(!0),W.getWorldScale(A);let Me=1/A.x*(Z||1);return se.scale.set(Me,Me*A.x/A.y,Me*A.x/A.z),L&&se.position.set(L[0]/A.x,L[1]/A.y,L[2]/A.z),H&&se.rotation.set(H[0],H[1],H[2]),se.add(U),U.traverse(Ie=>{Ie.isMesh&&(Ie.castShadow=!0)}),se}function P(D,U,L,H,Z){let W=ri(i,D+"Hand"),se=W&&W.children.filter(E=>/Hand(Middle|Index)1$/.test(E.name));if(!W)return null;let Me=W.getWorldPosition(new T),Ce=(se&&se.length?se[0].getWorldPosition(new T):Me.clone().add(new T(D==="Right"?-.08:.08,0,0))).clone().sub(Me).normalize(),Q=new T(0,L||0,1).applyAxisAngle(new T(0,1,0),n.yaw).normalize(),oe,C;M[U.userData.type]?(C=Q.clone(),oe=Ce.clone().sub(C.clone().multiplyScalar(Ce.dot(C))).normalize()):(C=Q.clone().sub(Ce.clone().multiplyScalar(Q.dot(Ce))).normalize(),oe=Ce.clone());let Ee=new T().crossVectors(oe,C),re=new Qe().setFromRotationMatrix(new Fe().makeBasis(oe,C,Ee));H&&re.multiply(new Qe().setFromAxisAngle(new T(0,1,0),H));let ye=new T().crossVectors(D==="Right"?Q:Ce,D==="Right"?Ce:Q).normalize(),he=Me.clone().addScaledVector(Ce,.085).addScaledVector(ye,(Z==null?.03:Z)*o/1.8),Re=new at;W.add(Re);let ue=W.getWorldQuaternion(new Qe);return Re.quaternion.copy(ue.clone().invert().multiply(re)),Re.position.copy(W.worldToLocal(he)),W.getWorldScale(A),Re.scale.setScalar(1/A.x*Math.max(1,o/1.8)),Re.add(U),U.traverse(E=>{E.isMesh&&(E.castShadow=!0)}),Re}if(y(a.idle||"Idle",{fade:0}),h.update(0),d.updateMatrixWorld(!0),n.own){let D=new kt().setFromObject(i,!0);if(!D.isEmpty()){let U=D.getCenter(new T);l.position.y-=D.min.y,l.position.x-=U.x,l.position.z-=U.z,d.updateMatrixWorld(!0)}}let M={staff:1,scepter:1,bow:1},w={staff:4,scepter:.6,sword:-.15,greatsword:-.1,axe:-.1,mace:-.1,club:-.1,dagger:-.3,bow:5};if(b.right){let D=cf(b.right.type,b.right);D&&(D.userData.type=b.right.type,R.right=P("Right",D,w[b.right.type]),R.rightObj=D)}if(b.left){let D=cf(b.left.type,b.left);if(D){if(D.userData.type=b.left.type,b.left.type==="shield"){let U=(b.left.kite?.85:.9)*Math.max(1,o/1.8);D.scale.setScalar(U),R.left=I("LeftForeArm",D,[0,0,0],[0,0,0]);let L=ri(i,"LeftForeArm"),H=L.getWorldQuaternion(new Qe),Z=new T(.35,0,1).applyAxisAngle(new T(0,1,0),n.yaw).normalize(),W=new T(0,1,0),se=new T().crossVectors(W,Z).normalize(),Me=new T().crossVectors(Z,se),Ie=new Qe().setFromRotationMatrix(new Fe().makeBasis(se,Me,Z));R.left.quaternion.copy(H.clone().invert().multiply(Ie));let Ce=ri(i,"LeftHand"),Q=L.getWorldPosition(new T).lerp(Ce.getWorldPosition(new T),.55).addScaledVector(Z,.07*o/1.8);R.left.position.copy(L.worldToLocal(Q))}else R.left=P("Left",D,w[b.left.type],b.left.type==="bow"?Math.PI/2:0,b.left.type==="bow"?.02:.03);R.leftObj=D}}if(b.cape){let D=ju(b.cape,b.capeLen||o*.52);R.cape=I("Spine2",D,[0,.16,-.16],[.08,0,0]),R.capeMesh=D}if(b.hat==="wizard"&&I("Head",Yu(b.hatColor||"#2a3a6a"),[0,.16,.01],[-.12,0,0]),b.crest){let D=new ze({color:b.crest,metalness:1,roughness:.28}),U=new dn;U.moveTo(0,0),U.quadraticCurveTo(.02,.11,.1,.14),U.quadraticCurveTo(.16,.07,.18,-.05),U.lineTo(.12,-.06),U.quadraticCurveTo(.1,.04,0,.04),U.closePath();let L=new ei(U,{depth:.022,bevelEnabled:!0,bevelThickness:.006,bevelSize:.006,bevelSegments:1});L.translate(-.08,0,-.011);let H=new Ue(L,D);H.rotation.y=-Math.PI/2,I("Head",H,[0,.2,.02])}if(b.tabard){let D=b.tabard,U=o/1.8,L=new ze({color:D.color||"#7a1a14",roughness:.85,side:Pt}),H=new ze({color:D.trim||"#c9a040",metalness:.8,roughness:.35});[1,-1].forEach(Z=>{let W=new at,se=new Ue(new Ei(.26*U,.62*U,1,6),L);se.position.y=-.31*U,W.add(se),[-1,1].forEach(Ie=>{let Ce=new Ue(new wt(.025*U,.62*U,.01),H);Ce.position.set(Ie*.115*U,-.31*U,.006*Z),W.add(Ce)});let Me=new Ue(new wt(.07*U,.3*U,.012),H);Me.position.set(0,-.3*U,.008*Z),W.add(Me),Z<0&&(W.rotation.y=Math.PI),I("Hips",W,[0,-.02,Z*.17*U],[Z*.06,0,0])})}if(b.crown&&I("Head",Ku(b.crown),e==="bones"?[0,.2,.01]:[0,.19,0],[0,0,0]),a.hairStyle&&e!=="bones"&&e!=="soldier"){let D=a.hairStyle,U=new ze({color:r.hair||"#3a2a1e",roughness:.62});D!=="model"&&i.traverse(H=>{H.isMesh&&/Hair/.test((H.name||"")+" "+(H.material&&H.material.name||""))&&(H.visible=!1)});let L=()=>{let H=new Ue(new Ct(.105,20,14,0,Math.PI*2,0,Math.PI*.55),U);return H.scale.set(1,1.05,1.12),H};if(D==="long"){I("Head",L(),[0,.095,-.005]);let H=new Ue(new Ka(.075,.2,6,14),U);H.scale.set(1.25,1,.45),I("Head",H,[0,-.02,-.075])}if(D==="ponytail"){I("Head",L(),[0,.095,-.005]),I("Head",new Ue(new Ct(.035,12,10),U),[0,.12,-.1]);let H=new Ue(new Ka(.03,.2,5,10),U);I("Head",H,[0,0,-.135],[.25,0,0])}if(D==="bun"&&(I("Head",L(),[0,.095,-.005]),I("Head",new Ue(new Ct(.055,16,12),U),[0,.19,-.06])),D==="mohawk"){let H=new Ue(new wt(.03,.1,.21),U);I("Head",H,[0,.135,-.01])}D==="short"&&I("Head",L(),[0,.097,-.004])}if(b.ears){let D=new ze({color:r.skin||"#6a8a3a",roughness:.6});[-1,1].forEach(U=>{let L=new Ue(new ln(.035,.16,8),D);L.scale.set(1,1,.35),I("Head",L,[U*.085,.085,-.005],[0,0,-U*1.25])})}if(b.tusks){let D=new ze({color:"#efe4c8",roughness:.35});[-1,1].forEach(U=>I("Head",new Ue(new ln(.012,.06,8),D),[U*.028,.02,.085],[-.4,0,U*.25]))}if(b.horns){let D=new ze({color:b.horns,roughness:.45,metalness:.05}),U=o/1.8*(e==="soldier"?.95:1.1);[-1,1].forEach(L=>{let H=new Qn([new T(L*.07,.1,0),new T(L*.19,.13,.03),new T(L*.28,.23,.07),new T(L*.27,.35,.04)].map(Ce=>Ce.multiplyScalar(U))),Z=new Ii(H,14,.034*U,8,!1),W=Z.attributes.position,se=new T,Me=new T;for(let Ce=0;Ce<W.count;Ce++){let Q=Math.floor(Ce/9)/14;H.getPointAt(Math.min(1,Q),se),Me.fromBufferAttribute(W,Ce).sub(se).multiplyScalar(1-Q*.88).add(se),W.setXYZ(Ce,Me.x,Me.y,Me.z)}Z.computeVertexNormals();let Ie=new Ue(Z,D);I("Head",Ie,[0,.02*U,0],[0,0,0])})}let k=null;if(b.beast){let D=b.beast,U=o/1.8,L=new ze({color:D.color||"#8a5a3a",roughness:.85}),H=new ze({color:D.inner||"#e8b8a8",roughness:.7}),Z=new ze({color:D.tip||"#f2ede4",roughness:.85}),W=ue=>{let E=new at,v=(D.kind==="rabbit"?.3:D.kind==="fox"?.2:D.kind==="wolf"?.18:.15)*U,B=(D.kind==="rabbit"?.055:D.kind==="fox"?.09:.085)*U,J=new dn;J.moveTo(-B,0),J.quadraticCurveTo(-B*.9,v*.6,0,v),J.quadraticCurveTo(B*.9,v*.6,B,0),J.closePath();let ae=new ei(J,{depth:.018*U,bevelEnabled:!0,bevelSize:.008*U,bevelThickness:.008*U,bevelSegments:2,curveSegments:8});ae.translate(0,0,-.009*U);let ee=new Ue(ae,L);E.add(ee);let Se=new dn;Se.moveTo(-B*.6,v*.08),Se.quadraticCurveTo(-B*.5,v*.55,0,v*.85),Se.quadraticCurveTo(B*.5,v*.55,B*.6,v*.08),Se.closePath();let pe=new Ue(new So(Se,6),H);if(pe.position.z=.02*U,E.add(pe),D.kind==="fox"){let ve=new Ue(new ln(B*.45,v*.25,8),D.tipEar?Z:new ze({color:"#2a1a14",roughness:.8}));ve.position.y=v*.9,E.add(ve)}return E.rotation.set(-.15,0,-ue*(D.kind==="rabbit"?.15:.32)),E};D.ears!==!1&&[-1,1].forEach(ue=>I("Head",W(ue),[ue*.07*U,.16*U,-.015*U],[0,0,0]));let se=(D.kind==="cat"?.62:D.kind==="rabbit"?.1:.55)*U,Me=(D.kind==="cat"?.022:D.kind==="rabbit"?.05:.055)*U,Ie=D.kind==="fox"||D.kind==="wolf",Ce=new Qn([new T(0,0,0),new T(0,-se*.25,-se*.35),new T(0,-se*.3,-se*.7),new T(0,-se*.05,-se)]),Q=new Ii(Ce,18,Me,10,!1),oe=Q.attributes.position,C=new T,Ee=new T,re=new Float32Array(oe.count*3),ye=new De(D.color||"#8a5a3a"),he=new De(D.tip||"#f2ede4");for(let ue=0;ue<oe.count;ue++){let E=Math.floor(ue/11)/18;Ce.getPointAt(Math.min(1,E),C);let v=D.kind==="rabbit"?1:Ie?(.6+Math.sin(Math.min(1,E*1.15)*Math.PI)*1.5)*(1-Math.pow(E,6)*.9):1-E*.5;Ee.fromBufferAttribute(oe,ue).sub(C).multiplyScalar(v).add(C),oe.setXYZ(ue,Ee.x,Ee.y,Ee.z);let B=D.kind==="fox"&&E>.78||D.kind==="cat"&&D.tip&&E>.9?he:ye;re[ue*3]=B.r,re[ue*3+1]=B.g,re[ue*3+2]=B.b}Q.setAttribute("color",new _t(re,3)),Q.computeVertexNormals();let Re=new Ue(Q,new ze({vertexColors:!0,roughness:.9}));D.kind==="rabbit"&&(Re.geometry=new Ct(.07*U,12,10),Re.material=Z),k=I("Hips",Re,[0,.02*U,-.1*U],[.2,0,0])}if(b.robe){let D=new Rt(.2,.42,1.15,18,6,!0),U=D.attributes.position;for(let Z=0;Z<U.count;Z++){let W=U.getY(Z);W<-.4&&U.setY(Z,W+Math.sin(Math.atan2(U.getX(Z),U.getZ(Z))*9)*.05)}D.computeVertexNormals();let L=new Ue(D,new ze({color:b.robe,roughness:.95,side:Pt}));I("Hips",L,[0,-.38,0],[0,0,0]);let H=new Ue(new Rt(.16,.21,.55,16,1,!0),L.material);I("Spine1",H,[0,.05,0],[0,0,0])}if(b.aura){let D=new Qi(new Ti({map:Dn(),color:b.aura,transparent:!0,opacity:.45,depthWrite:!1,blending:Zi}));D.scale.set(o*1.6,o*1.6,1),D.position.y=o*.55,d.add(D)}function X(D,U){U=U||{};let L=y(D,{once:!0,fade:U.fade==null?.12:U.fade,speed:U.speed,restart:!0});if(!L)return U.onHit&&U.onHit(),U.onDone&&U.onDone(),0;let H=L.getClip().duration/(U.speed||1);return u=H*(U.lockFrac||.92),m={t:0,dur:H,hitAt:H*(U.hitAt==null?.45:U.hitAt),hit:U.onHit,done:U.onDone,hitFired:!1,back:U.back,keep:U.keep},H}let z=new Qe,Y=new Qe,V=new Qe,G=new T;function ie(D){i.updateMatrixWorld(!0),G.set(0,0,1).applyQuaternion(i.getWorldQuaternion(Y)),[["LeftArm",-1],["RightArm",1]].forEach(([U,L])=>{let H=ri(i,U);!H||!H.parent||(H.parent.getWorldQuaternion(Y),H.getWorldQuaternion(V),z.setFromAxisAngle(G,L*D),V.premultiply(z),H.quaternion.copy(Y.invert().multiply(V)))})}let q=0,ce=0,le=Math.random()*10,ge={obj:d,inner:l,body:e,mixer:h,play:y,oneShot:X,attached:R,height:o,reviewAnimations(){let D=[];if(n.npcNative)for(let U of["Idle","Walk","Run","Nod","Shake"])Go(t,U)&&D.push({id:"game:"+U,name:U,source:"\u0406\u0433\u0440\u043E\u0432\u0430"});if(!n.static&&!n.own){let U=["Idle","Walk","Run","Nod","Shake","Sad","Sneak",...Object.keys(hf)];for(let L of U)D.push({id:"game:"+L,name:L,source:"\u0406\u0433\u0440\u043E\u0432\u0430"})}for(let[U,L]of(t.g.animations||[]).entries())D.push({id:"raw:"+U,name:L.name||"Animation "+(U+1),source:"\u041E\u0440\u0438\u0433\u0456\u043D\u0430\u043B\u044C\u043D\u0430"});return D},reviewPlay(D){let U=D.startsWith("raw:")?(t.g.animations||[])[Number(D.slice(4))]:D.startsWith("game:")?Go(t,D.slice(5)):null;if(!U)return null;h.stopAllAction(),m=null,u=0,g=null,x=D;let L=h.clipAction(U);return L.reset(),L.enabled=!0,L.setEffectiveWeight(1),L.setEffectiveTimeScale(1),L.setLoop(Lo,1/0),L.play(),g=L,h.update(0),L},current:()=>x,busy:()=>u>0,talk(D){q=D},smile(D){ce=D},update(D,U){if(h.update(D),n.armOut&&ie(n.armOut),u>0&&(u-=D),m&&(m.t+=D,!m.hitFired&&m.t>=m.hitAt&&(m.hitFired=!0,m.hit&&m.hit()),m.t>=m.dur)){let L=m;m=null,L.keep||y(L.back||"Idle",{fade:.25}),L.done&&L.done()}if(k&&(le+=0,k.rotation.y=Math.sin(performance.now()*.0021+1.3)*(U?.45:.28),k.rotation.x=.2+(U?.35:0)+Math.sin(performance.now()*.0013)*.08),R.cape&&(le+=D,R.cape.rotation.x=.08+(U?.35:0)+Math.sin(le*2.1)*.04),s.length){q=Math.max(0,q-D);let L=performance.now()/1e3,H=q>0?Math.max(0,Math.sin(L*14)*.5+Math.sin(L*23)*.3+.15)*.55:0;s.forEach(Z=>{Z.open!=null&&(Z.m.morphTargetInfluences[Z.open]+=(H-Z.m.morphTargetInfluences[Z.open])*Math.min(1,D*18)),Z.smile!=null&&(Z.m.morphTargetInfluences[Z.smile]+=(ce-Z.m.morphTargetInfluences[Z.smile])*Math.min(1,D*4))})}},flash(D){i.traverse(U=>{U.isMesh&&U.material&&U.material.emissive&&(U.userData.e0||(U.userData.e0=U.material.emissive.clone(),U.userData.ei0=U.material.emissiveIntensity),U.material.emissive.set(D||"#ff3a2a"),U.material.emissiveIntensity=.6)}),ge._flash=.12},tick(D){ge._flash>0&&(ge._flash-=D,ge._flash<=0&&i.traverse(U=>{U.isMesh&&U.userData.e0&&(U.material.emissive.copy(U.userData.e0),U.material.emissiveIntensity=U.userData.ei0)}))},setOpacity(D){d.traverse(U=>{U.material&&(Array.isArray(U.material)?U.material:[U.material]).forEach(H=>{H.transparent=D<1,H.opacity=D,H.depthWrite=D>=1})})}};return h.setTime(Math.random()*3),ge}var Ju=[{id:"nm_statue_ariadne",modelId:"sketchfab-curated:4fec8a5871284a21a44c202ac97a433b:model",n:"\u0421\u043F\u043B\u044F\u0447\u0430 \u0410\u0440\u0456\u0430\u0434\u043D\u0430",asset:"review_d2072630d108b68be118.glb",sourcePath:"models/d2072630d108b68be118.glb",bytes:15669488,sha256:"d2072630d108b68be11842c16bb7a519ecc83f9771366381d29bb6c6993b6d09",license:"http://creativecommons.org/licenses/by/4.0/",origin:"https://sketchfab.com/3d-models/sleeping-ariadne-arianna-dormiente-4fec8a5871284a21a44c202ac97a433b",author:"davide100",title:"Sleeping Ariadne / Arianna dormiente",draftId:"9f93d8f7-9de1-459f-800c-a1b47dc786d5",sourceCommit:"b8efad66214dcce4a9b0c5c8f331b6bde73aa525",h:2.4,fit:"max",building:"temple2",side:2.1,gitBlobSha:"fd356c0ac5cf85ff95f7463e414a738093270cb3"},{id:"nm_statue_stone_griffin",modelId:"sketchfab-curated:d94638d6c6ad4119b868567cf8e9fe2b:model",n:"\u041A\u0430\u043C'\u044F\u043D\u0438\u0439 \u0433\u0440\u0438\u0444\u043E\u043D",asset:"review_674cfd473184656acb76.glb",sourcePath:"models/674cfd473184656acb76.glb",bytes:4227900,sha256:"674cfd473184656acb7678b1e506a39bc455ab81d8a632fc22ce5185f2e5bbe7",license:"http://creativecommons.org/licenses/by/4.0/",origin:"https://sketchfab.com/3d-models/stone-griffin-downing-college-cambridge-d94638d6c6ad4119b868567cf8e9fe2b",author:"nebulousflynn",title:"Stone Griffin, Downing College, Cambridge",draftId:"55b42d7f-a94b-4aa0-80ce-0f9d01412030",sourceCommit:"b8efad66214dcce4a9b0c5c8f331b6bde73aa525",h:1.9,fit:"max",building:"guild2",side:2,gitBlobSha:"645ef3f75ce9c59fd8a2e606e6e8a881fb0ddc97"}];var Wo=[{id:"nm_review_chef_woman",modelId:"grab3d-characters:chef-woman:rigged",n:"\u041A\u0443\u0445\u0430\u0440\u043A\u0430-\u043F\u0435\u043A\u0430\u0440\u043A\u0430",npcId:"cz7",name:"\u041F\u0435\u043A\u0430\u0440\u043A\u0430 \u0421\u043E\u043B\u043E\u043C\u0456\u044F",h:1.68,fallback:"woman",place:"\u0421\u043E\u043D\u0446\u0435\u0433\u0440\u0430\u0434",asset:"review_e3ddd591521f15f6f3ab.glb",sourcePath:"models/e3ddd591521f15f6f3ab.glb",bytes:12734960,sha256:"e3ddd591521f15f6f3ab4c131176ba1a956e6f13a6914b6a85f9bc44a98a1b08",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/chef-woman/",draftId:"e2723b42-5bc0-4bdd-bbf1-83619867c755",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"f34653c3292138acf96502b2c79854092e856512"},{id:"nm_review_elderly_man",modelId:"grab3d-characters:elderly-man:rigged",n:"\u0421\u0442\u0430\u0440\u0438\u0439 \u0442\u043E\u0440\u0433\u043E\u0432\u0435\u0446\u044C",npcId:"merchant2",name:"\u0421\u0442\u0430\u0440\u0438\u0439 \u043A\u0443\u043F\u0435\u0446\u044C \u041C\u0438\u0440\u043E\u0441\u043B\u0430\u0432",h:1.72,fallback:"man",place:"\u0421\u043E\u043D\u0446\u0435\u0433\u0440\u0430\u0434",asset:"review_b81dc0c7ca87e38fafdf.glb",sourcePath:"models/b81dc0c7ca87e38fafdf.glb",bytes:12852688,sha256:"b81dc0c7ca87e38fafdfaa1a0493b3ab0aa644f330652560bee59127e2bb9842",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/elderly-man/",draftId:"66a20192-0d23-4cbb-a6d2-d203790c8628",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"480badf65afbc6b24028496f93ac35220bd99e63"},{id:"nm_review_farmer",modelId:"grab3d-characters:farmer:rigged",n:"\u0424\u0435\u0440\u043C\u0435\u0440",npcId:"farmer",name:"\u0424\u0435\u0440\u043C\u0435\u0440 \u041F\u0435\u0442\u0440\u043E",h:1.78,fallback:"man",place:"\u0425\u0443\u0442\u0456\u0440 \u0412\u0435\u0440\u0431\u0456\u0432\u043A\u0430",asset:"review_a60c5563acfa385500ac.glb",sourcePath:"models/a60c5563acfa385500ac.glb",bytes:12355404,sha256:"a60c5563acfa385500ac59b4f696414c1ee0c29a13372e7c2b796abbfdcd711b",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/farmer/",draftId:"65427032-b049-40cd-8dc5-92ee9e52fb21",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"7780abdd115181b82cc347fe5992e9957fbd4172"},{id:"nm_review_farmer_woman",modelId:"grab3d-characters:farmer-woman:rigged",n:"\u0424\u0435\u0440\u043C\u0435\u0440\u043A\u0430",npcId:"r_farmer_woman",name:"\u0424\u0435\u0440\u043C\u0435\u0440\u043A\u0430 \u0413\u0430\u043D\u043D\u0430",h:1.67,fallback:"woman",place:"\u0425\u0443\u0442\u0456\u0440 \u0412\u0435\u0440\u0431\u0456\u0432\u043A\u0430",asset:"review_df055742bed19ab308a2.glb",sourcePath:"models/df055742bed19ab308a2.glb",bytes:14030268,sha256:"df055742bed19ab308a2a1492de3001ec6dd6cf01b6422858a2b47ac7ea3ebce",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/farmer-woman/",draftId:"223e71ab-a228-4de0-aabd-a107e5f2e43d",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"e36a30fee69e6ce31215eddc673f18c2e62a642a"},{id:"nm_review_fisherman",modelId:"grab3d-characters:fisherman:rigged",n:"\u0414\u0456\u0434",npcId:"fisher",name:"\u0414\u0456\u0434 \u041E\u0441\u0442\u0430\u043F",h:1.7,fallback:"man",place:"\u0422\u0438\u0445\u0435 \u043E\u0437\u0435\u0440\u043E",asset:"review_3986f102ad6828cd1b54.glb",sourcePath:"models/3986f102ad6828cd1b54.glb",bytes:13779332,sha256:"3986f102ad6828cd1b54c24cfda640dbab4b55d577f2c13eb4967bf8830b387a",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/fisherman/",draftId:"68d821d5-6672-4d90-9f81-ab1afeea939a",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"bf56b3c6add91c82de1b67c85b205a983e72ba9b"},{id:"nm_review_guitarist",modelId:"grab3d-characters:guitarist:rigged",n:"\u0411\u0430\u0440\u0434",npcId:"bard",name:"\u0411\u0430\u0440\u0434 \u042F\u0440\u0435\u043C\u0430",h:1.77,fallback:"man",place:"\u0421\u043E\u043D\u0446\u0435\u0433\u0440\u0430\u0434",asset:"review_da08615c9870bcf786c9.glb",sourcePath:"models/da08615c9870bcf786c9.glb",bytes:13621768,sha256:"da08615c9870bcf786c9d1db357faa2c646e0f3a469a01a01830cefd3a15778f",license:"CC0-1.0",origin:"https://grab3d.com/models/characters/guitarist/",draftId:"cc8a21a7-e332-4747-8f9e-c63dc8c4c043",sourceCommit:"60027d1a419507751e6f6a976da73c2c288b97b2",gitBlobSha:"47861de38ff699e10aeb9fcb05af08f579c7a018"}],Ly=Object.fromEntries(Wo.map(a=>[a.npcId,a])),Dy=new Set(Wo.map(a=>a.id));var V1=[{id:"nm_mx_akai",n:"\u0410\u043A\u0430\u0439 (\u0432\u043E\u0457\u043D \u0443 \u043C\u0430\u0441\u0446\u0456)",g:"hero",h:1.75,yaw:0,note:""},{id:"nm_mx_arissa",n:"\u0410\u0440\u0456\u0441\u0441\u0430 (\u043D\u0430\u0439\u043C\u0430\u043D\u043A\u0430)",g:"hero",h:1.72,yaw:0,note:""},{id:"nm_mx_brute",n:"\u0413\u0440\u043E\u043C\u0438\u043B\u043E",g:"hero",h:2,yaw:0,note:"\u041A\u0440\u0435\u043C\u0435\u0437\u043D\u0438\u0439 \u0433\u043E\u043B\u0438\u0439 \u043F\u043E \u043F\u043E\u044F\u0441 \u0431\u043E\u0454\u0446\u044C."},{id:"nm_mx_ch05",n:"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 Ch05",g:"hero",h:1.85,yaw:0,note:"\u0414\u0443\u0436\u0435 \u0441\u0445\u043E\u0436\u0438\u0439 \u043D\u0430 \u041A\u0440\u0430\u0442\u043E\u0441\u0430 \u0437 God of War \u2014 \u0442\u0438 \u043F\u0440\u043E\u0441\u0438\u0432 \u043D\u0435 \u0431\u0440\u0430\u0442\u0438 \u0432\u0456\u0434\u043E\u043C\u0438\u0445 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456\u0432; \u0440\u0430\u0434\u0436\u0443 \u{1F44E}."},{id:"nm_mx_dreyar",n:"\u0414\u0440\u0435\u044F\u0440 (\u0441\u0442\u0430\u0440\u0438\u0439 \u0432\u043E\u0457\u043D)",g:"hero",h:1.85,yaw:0,note:""},{id:"nm_mx_erika",n:"\u0415\u0440\u0456\u043A\u0430 (\u043B\u0443\u0447\u043D\u0438\u0446\u044F)",g:"hero",h:1.72,yaw:0,note:""},{id:"nm_mx_eve",n:"\u0404\u0432\u0430",g:"hero",h:1.72,yaw:0,note:""},{id:"nm_mx_ganfaul",n:"\u0413\u0430\u043D\u0444\u0430\u0443\u043B (\u0447\u0430\u0440\u0456\u0432\u043D\u0438\u043A)",g:"hero",h:1.9,yaw:0,note:""},{id:"nm_mx_heraklios",n:"\u0413\u0435\u0440\u0430\u043A\u043B\u0456\u0439 (\u043B\u0438\u0446\u0430\u0440)",g:"hero",h:1.85,yaw:0,note:"\u041C\u0430\u043D\u0434\u0440\u0456\u0432\u043D\u0438\u043A \u0443 \u0448\u043A\u0456\u0440\u044F\u043D\u043E\u043C\u0443 \u043F\u043B\u0430\u0449\u0456 \u0439 \u043C\u0430\u0441\u0446\u0456."},{id:"nm_mx_kachujin",n:"\u041A\u0430\u0447\u0443\u0434\u0436\u0438\u043D (\u043C\u0435\u0447\u043D\u0438\u0446\u044F)",g:"hero",h:1.72,yaw:0,note:""},{id:"nm_mx_maria",n:"\u041C\u0430\u0440\u0456\u044F (\u0432\u043E\u0457\u0442\u0435\u043B\u044C\u043A\u0430)",g:"hero",h:1.75,yaw:0,note:""},{id:"nm_mx_maria_w",n:"\u041C\u0430\u0440\u0456\u044F \u0437\u0456 \u0437\u0431\u0440\u043E\u0454\u044E",g:"hero",h:1.75,yaw:0,note:"\u0422\u0430 \u0441\u0430\u043C\u0430 \u041C\u0430\u0440\u0456\u044F, \u0430\u043B\u0435 \u0437 \u043C\u0435\u0447\u0435\u043C \u0443 \u0440\u0443\u0446\u0456."},{id:"nm_mx_medea",n:"\u041C\u0435\u0434\u0435\u044F (\u0432\u0456\u0434\u044C\u043C\u0430)",g:"hero",h:1.72,yaw:0,note:"\u041E\u0434\u044F\u0433 \u0442\u0440\u043E\u0445\u0438 \u0441\u0443\u0447\u0430\u0441\u043D\u0438\u0439 \u043D\u0430 \u0432\u0438\u0433\u043B\u044F\u0434."},{id:"nm_mx_nightshade",n:"\u041D\u0430\u0439\u0442\u0448\u0435\u0439\u0434 (\u0432\u0431\u0438\u0432\u0446\u044F)",g:"hero",h:1.75,yaw:0,note:""},{id:"nm_mx_paladin",n:"\u041F\u0430\u043B\u0430\u0434\u0438\u043D",g:"hero",h:1.9,yaw:0,note:""},{id:"nm_mx_paladin_w",n:"\u041F\u0430\u043B\u0430\u0434\u0438\u043D \u0437\u0456 \u0437\u0431\u0440\u043E\u0454\u044E",g:"hero",h:1.9,yaw:0,note:"\u0422\u043E\u0439 \u0441\u0430\u043C\u0438\u0439 \u043F\u0430\u043B\u0430\u0434\u0438\u043D \u0437\u0456 \u0449\u0438\u0442\u043E\u043C \u0456 \u043C\u0435\u0447\u0435\u043C."},{id:"nm_mx_pirate",n:"\u041F\u0456\u0440\u0430\u0442",g:"hero",h:1.75,yaw:0,note:"\u0421\u0442\u0438\u043B\u044C \u0442\u0440\u043E\u0445\u0438 \xAB\u043D\u0430\u0443\u043A\u043E\u0432\u043E-\u0444\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u0447\u043D\u0438\u0439\xBB."},{id:"nm_mx_uriel",n:"\u0423\u0440\u0456\u0435\u043B\u044C (\u0430\u043D\u0433\u0435\u043B-\u0432\u043E\u0457\u0442\u0435\u043B\u044C)",g:"hero",h:1.95,yaw:0,note:""},{id:"nm_priest",n:"\u0416\u0440\u0435\u0446\u044C",g:"hero",h:1.85,yaw:0,note:"\u041F\u043E\u0440\u0443\u0447 \u0441\u0442\u043E\u044F\u0442\u044C \u043C\u0435\u0447 \u0456 \u043A\u043D\u0438\u0433\u0430 \u2014 \u0432\u043E\u043D\u0438 \u043F\u0440\u0438\u0432'\u044F\u0437\u0430\u043D\u0456 \u0434\u043E \u043C\u043E\u0434\u0435\u043B\u0456."},{id:"nm_druid",n:"\u0414\u0440\u0443\u0457\u0434",g:"hero",h:1.85,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_kyra",n:"\u041A\u0430\u0439\u0440\u0430",g:"hero",h:1.75,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456; \u0434\u043E\u0432\u0433\u0438\u0439 \u043E\u0434\u044F\u0433 \u043C\u043E\u0436\u0435 \u0433\u043D\u0443\u0442\u0438\u0441\u044F \u043D\u0435\u043F\u0440\u0438\u0440\u043E\u0434\u043D\u043E."},{id:"nm_monk",n:"\u041C\u043E\u043D\u0430\u0445",g:"hero",h:1.8,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456; \u0448\u0438\u0440\u043E\u043A\u0456 \u0440\u0443\u043A\u0430\u0432\u0438.",static:!0},{id:"nm_oldwizard",n:"\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u0430\u0440\u0456\u0432\u043D\u0438\u043A",g:"hero",h:1.8,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_catfig",n:"\u0424\u0456\u0433\u0443\u0440\u043A\u0430 \u0432 \u043A\u043E\u0442\u044F\u0447\u0456\u0439 \u0448\u0430\u043F\u0446\u0456",g:"hero",h:1.6,yaw:0,note:"\u0422\u0432\u043E\u044F \u0444\u0456\u0433\u0443\u0440\u043A\u0430 \u0437 \u0430\u0440\u0442\u0435\u0444\u0430\u043A\u0442\u0443 \u2014 \u0442\u0435\u043F\u0435\u0440 \u0437 \u043A\u0456\u0441\u0442\u043A\u0430\u043C\u0438, \u043C\u043E\u0436\u043D\u0430 \u0433\u0440\u0430\u0442\u0438 \u043D\u0435\u044E.",armOut:.22},{id:"nm_anime_girl",n:"\u0410\u043D\u0456\u043C\u0435-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",g:"race",h:1.6,yaw:0,note:"\u0410\u043D\u0456\u043C\u0435-\u0434\u0456\u0432\u0447\u0438\u043D\u0430 \u0437 \u0440\u0456\u0436\u043A\u0430\u043C\u0438; \u0433\u043E\u043B\u043E\u0432\u0430 \u0437\u0430\u0432\u0435\u043B\u0438\u043A\u0430 \u2014 \u043C\u043E\u0436\u043B\u0438\u0432\u043E, \u0437\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0443\u043B\u044C\u0442\u044F\u0448\u043D\u0430."},{id:"nm_dwarf_adv",n:"\u0413\u043D\u043E\u043C-\u0448\u0443\u043A\u0430\u0447 \u043F\u0440\u0438\u0433\u043E\u0434",g:"race",h:1.35,yaw:0,note:"\u041C\u0443\u043B\u044C\u0442\u044F\u0448\u043D\u0438\u0439 \u0441\u0442\u0438\u043B\u044C.",own:!0},{id:"nm_kobold2",n:"\u041A\u043E\u0431\u043E\u043B\u044C\u0434 2",g:"race",h:1.4,yaw:0,note:"\u0414\u0456\u0432\u0447\u0438\u043D\u0430-\u043A\u043E\u0431\u043E\u043B\u044C\u0434 (\u044F\u0449\u0456\u0440\u043A\u0430).",own:!0},{id:"nm_rabbitman",n:"\u0417\u0430\u0439\u0446\u0435\u043B\u044E\u0434",g:"race",h:1.7,yaw:0,note:"\u041C\u0443\u043B\u044C\u0442\u044F\u0448\u043D\u0456 \u043F\u0440\u043E\u043F\u043E\u0440\u0446\u0456\u0457 \u2014 \u0432\u0435\u043B\u0438\u043A\u0430 \u0433\u043E\u043B\u043E\u0432\u0430.",static:!0},{id:"nm_mermaid",n:"\u0420\u0443\u0441\u0430\u043B\u043A\u0430",g:"race",h:2,yaw:0,note:"\u0410\u043D\u0456\u043C\u0430\u0446\u0456\u044F \u0432 \u043E\u0440\u0438\u0433\u0456\u043D\u0430\u043B\u0456 \u043B\u0430\u043C\u0430\u0454 \u043C\u043E\u0434\u0435\u043B\u044C \u2014 \u043F\u043E\u043A\u0430\u0437\u0443\u044E \u0431\u0435\u0437 \u0440\u0443\u0445\u0443.",static:!0},{id:"nm_bunnygirl",n:"\u0414\u0456\u0432\u0447\u0438\u043D\u0430-\u043A\u0440\u043E\u043B\u0438\u0446\u044F",g:"race",h:1.6,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0456 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u043E."},{id:"nm_catboy",n:"\u041A\u043E\u0442\u043E\u043B\u044E\u0434",g:"race",h:1.7,yaw:0,note:"\u041F\u0443\u0445\u043D\u0430\u0441\u0442\u0438\u0439 \u0441\u0442\u0438\u043B\u044C, \u0442\u0440\u043E\u0445\u0438 \u043C\u0443\u043B\u044C\u0442\u044F\u0448\u043D\u0438\u0439. \u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_chiya",n:"\u0427\u0456\u044F",g:"race",h:1.65,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_dwarf",n:"\u0413\u043D\u043E\u043C",g:"race",h:1.4,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_foxgirl",n:"\u041B\u0438\u0441\u0438\u0446\u044F-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",g:"race",h:1.65,yaw:0,note:"\u0410\u043D\u0456\u043C\u0435-\u043B\u0438\u0441\u0438\u0446\u044F \u0437 \u0434\u0435\u0432'\u044F\u0442\u044C\u043C\u0430 \u0445\u0432\u043E\u0441\u0442\u0430\u043C\u0438. \u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_wolfgirl",n:"\u0412\u043E\u0432\u0447\u0438\u0446\u044F-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",g:"race",h:1.7,yaw:0,note:"\u0423\u0432\u0430\u0433\u0430: \u043A\u0430\u0448\u043A\u0435\u0442 \u0456 \u0447\u0435\u0440\u0432\u043E\u043D\u0430 \u043F\u043E\u0432'\u044F\u0437\u043A\u0430 \u043D\u0430 \u0440\u0443\u043A\u0430\u0432\u0456 \u0441\u0445\u043E\u0436\u0456 \u043D\u0430 \u043D\u0430\u0446\u0438\u0441\u0442\u0441\u044C\u043A\u0443 \u0444\u043E\u0440\u043C\u0443 \u2014 \u0440\u0430\u0434\u0436\u0443 \u{1F44E}."},{id:"nm_mx_ch09",n:"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 Ch09",g:"npc",h:1.15,yaw:0,note:"\u041C\u0443\u043B\u044C\u0442\u044F\u0448\u043D\u0438\u0439 \u0445\u043B\u043E\u043F\u0447\u0438\u043A \u2014 \u0433\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u043B\u0438\u0448\u0435 \u0434\u043B\u044F \u0434\u0438\u0442\u0438\u043D\u0438-NPC (\u044F\u043A \u0422\u0456\u043C\u043C\u0456)."},{id:"nm_mx_peasant_f",n:"\u0421\u0435\u043B\u044F\u043D\u043A\u0430",g:"npc",h:1.68,yaw:0,note:""},{id:"nm_mx_peasant_m",n:"\u0421\u0435\u043B\u044F\u043D\u0438\u043D",g:"npc",h:1.72,yaw:0,note:""},{id:"nm_mx_prisoner",n:"\u0412'\u044F\u0437\u0435\u043D\u044C",g:"npc",h:1.8,yaw:0,note:"\u0421\u043C\u0443\u0433\u0430\u0441\u0442\u0430 \u0442\u044E\u0440\u0435\u043C\u043D\u0430 \u0440\u043E\u0431\u0430 \u2014 \u0441\u0443\u0447\u0430\u0441\u043D\u0430."},{id:"nm_bishop",n:"\u0404\u043F\u0438\u0441\u043A\u043E\u043F",g:"npc",h:2.2,yaw:0,note:"\u0426\u0435 \u0441\u0442\u0430\u0442\u0443\u044F \u043D\u0430 \u043F\u043E\u0441\u0442\u0430\u043C\u0435\u043D\u0442\u0456 \u2014 \u0434\u043B\u044F \u043C\u0456\u0441\u0442\u0430 \u044F\u043A \u043F\u0440\u0438\u043A\u0440\u0430\u0441\u0430, \u043D\u0435 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.",static:!0},{id:"nm_mx_ch30",n:"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 Ch30",g:"monster",h:2,yaw:0,note:"\u0411\u0435\u0437\u0448\u043A\u0456\u0440\u0438\u0439 \u2014 \u0447\u0443\u0434\u043E\u0432\u0438\u0441\u044C\u043A\u043E \u0437 \u043E\u0433\u043E\u043B\u0435\u043D\u0438\u043C\u0438 \u043C'\u044F\u0437\u0430\u043C\u0438."},{id:"nm_mx_demon",n:"\u0414\u0435\u043C\u043E\u043D",g:"monster",h:2.2,yaw:0,note:""},{id:"nm_mx_goblin",n:"\u0413\u043E\u0431\u043B\u0456\u043D",g:"monster",h:1.15,yaw:0,note:""},{id:"nm_mx_maw",n:"\u041C\u0430\u0443 (\u0447\u0443\u0434\u043E\u0432\u0438\u0441\u044C\u043A\u043E)",g:"monster",h:2.6,yaw:0,note:""},{id:"nm_mx_mutant",n:"\u041C\u0443\u0442\u0430\u043D\u0442",g:"monster",h:2.3,yaw:0,note:"\u0423 \u0434\u0436\u0438\u043D\u0441\u0430\u0445 \u2014 \u0434\u043B\u044F \u0444\u0435\u043D\u0442\u0435\u0437\u0456 \u0432\u0438\u0433\u043B\u044F\u0434\u0430\u0454 \u043D\u0435\u0434\u043E\u0440\u0435\u0447\u043D\u043E."},{id:"nm_mx_parasite",n:"\u041F\u0430\u0440\u0430\u0437\u0438\u0442",g:"monster",h:1.9,yaw:0,note:"\u0423 \u0434\u0436\u0438\u043D\u0441\u043E\u0432\u0438\u0445 \u0448\u043E\u0440\u0442\u0430\u0445 \u2014 \u0441\u0443\u0447\u0430\u0441\u043D\u0438\u0439 \u043E\u0434\u044F\u0433."},{id:"nm_wraith",n:"\u041F\u0440\u0438\u0432\u0438\u0434",g:"monster",h:2.4,yaw:0,note:"\u0421\u0432\u043E\u044F \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u044F \u043F\u043E\u043B\u044C\u043E\u0442\u0443.",own:!0},{id:"nm_kobold",n:"\u041A\u043E\u0431\u043E\u043B\u044C\u0434",g:"monster",h:1.3,yaw:0,note:"\u0413\u0440\u0430\u0454 \u0432\u043B\u0430\u0441\u043D\u0443 \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u044E \u0441\u043F\u043E\u043A\u043E\u044E.",own:!0},{id:"nm_golem",n:"\u0413\u043E\u043B\u0435\u043C",g:"monster",h:2.8,yaw:0,note:"\u041D\u0430\u0448\u0456 \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u0457 \u0439\u043E\u0433\u043E \u043B\u0430\u043C\u0430\u044E\u0442\u044C \u2014 \u043F\u043E\u043A\u0438 \u0431\u0435\u0437 \u0440\u0443\u0445\u0443.",own:!0},{id:"nm_lizardman",n:"\u042F\u0449\u0435\u0440\u043E\u043B\u044E\u0434",g:"monster",h:2,yaw:0,note:"\u0421\u0432\u043E\u044F \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u044F + \u043D\u0430\u0448\u0456."},{id:"nm_werewolf",n:"\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u0442\u0435\u043D\u044C",g:"monster",h:2.4,yaw:0,note:"29 \u0432\u043B\u0430\u0441\u043D\u0438\u0445 \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u0439 \u0430\u0442\u0430\u043A.",own:!0},{id:"nm_dark_orc",n:"\u0422\u0435\u043C\u043D\u0438\u0439 \u043E\u0440\u043A",g:"monster",h:1.95,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_orc_shaman",n:"\u041E\u0440\u043A-\u0448\u0430\u043C\u0430\u043D",g:"monster",h:1.8,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_orc_warrior",n:"\u041E\u0440\u043A-\u0432\u043E\u0457\u043D",g:"monster",h:1.9,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_urukhai",n:"\u0423\u0440\u0443\u043A-\u0445\u0430\u0439",g:"monster",h:2,yaw:0,note:"\u0426\u0435 \u0441\u0446\u0435\u043D\u043A\u0430: \u0434\u0432\u043E\u0454 \u0431\u0456\u0439\u0446\u0456\u0432 \u043D\u0430 \u043F\u0456\u0434\u0441\u0442\u0430\u0432\u0446\u0456. \u041D\u0435 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.",static:!0},{id:"nm_mx_skelzombie",n:"\u0421\u043A\u0435\u043B\u0435\u0442-\u0437\u043E\u043C\u0431\u0456",g:"undead",h:1.85,yaw:0,note:""},{id:"nm_mx_survivor",n:"\u0412\u0438\u0436\u0438\u0432\u0430\u043B\u044C\u043D\u0438\u0446\u044F",g:"undead",h:1.8,yaw:0,note:""},{id:"nm_mx_warzombie",n:"\u0417\u043E\u043C\u0431\u0456-\u0432\u043E\u0457\u043D",g:"undead",h:1.85,yaw:0,note:"\u0421\u043E\u043B\u0434\u0430\u0442\u0441\u044C\u043A\u0430 \u0444\u043E\u0440\u043C\u0430 XX \u0441\u0442\u043E\u043B\u0456\u0442\u0442\u044F \u2014 \u0434\u043B\u044F \u0444\u0435\u043D\u0442\u0435\u0437\u0456 \u043D\u0435\u0434\u043E\u0440\u0435\u0447\u043D\u043E."},{id:"nm_mx_zombiegirl",n:"\u0417\u043E\u043C\u0431\u0456-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",g:"undead",h:1.7,yaw:0,note:""},{id:"nm_lich",n:"\u041B\u0456\u0447",g:"undead",h:1.9,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_demon_dragon",n:"\u0414\u0435\u043C\u043E\u043D\u0456\u0447\u043D\u0438\u0439 \u0434\u0440\u0430\u043A\u043E\u043D",g:"boss",h:6,yaw:0,note:"\u041C\u0430\u0454 \u0441\u0432\u043E\u0457 \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u0457 \u043F\u043E\u043B\u044C\u043E\u0442\u0443, \u0430\u043B\u0435 \u0432\u043E\u043D\u0438 \u0437\u0441\u0443\u0432\u0430\u044E\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u044C \u2014 \u043F\u043E\u043A\u0438 \u043F\u043E\u043A\u0430\u0437\u0443\u044E \u043D\u0435\u0440\u0443\u0445\u043E\u043C\u043E.",static:!0},{id:"nm_dark_wraith",n:"\u0422\u0435\u043C\u043D\u0438\u0439 \u043F\u0440\u0438\u0432\u0438\u0434 (\u0431\u043E\u0441)",g:"boss",h:3.2,yaw:0,note:"\u0426\u0435 \u0441\u0446\u0435\u043D\u043A\u0430: \u0432\u0435\u0440\u0448\u043D\u0438\u043A \u043D\u0430 \u043A\u043E\u043D\u0456 \u0440\u0430\u0437\u043E\u043C \u0437\u0456 \u0448\u043C\u0430\u0442\u043A\u043E\u043C \u0437\u0435\u043C\u043B\u0456. \u041D\u0435 \u0440\u0443\u0445\u0430\u0454\u0442\u044C\u0441\u044F.",static:!0},{id:"nm_gravok",n:"\u0413\u0440\u0430\u0432\u043E\u043A (\u0431\u043E\u0441)",g:"boss",h:2.4,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_lich_king",n:"\u041A\u043E\u0440\u043E\u043B\u044C-\u043B\u0456\u0447 (\u0431\u043E\u0441)",g:"boss",h:2.4,yaw:0,note:"\u0411\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440 (\u0442\u0430\u043A \u0432 \u043E\u0440\u0438\u0433\u0456\u043D\u0430\u043B\u0456). \u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_magma_golem",n:"\u041C\u0430\u0433\u043C\u043E\u0432\u0438\u0439 \u0433\u043E\u043B\u0435\u043C (\u0431\u043E\u0441)",g:"boss",h:3.4,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_minotaur_boss",n:"\u041C\u0456\u043D\u043E\u0442\u0430\u0432\u0440-\u0431\u043E\u0441",g:"boss",h:3,yaw:0,note:"\u0412 \u043E\u0440\u0438\u0433\u0456\u043D\u0430\u043B\u0456 \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440 \u2014 \u044F \u043F\u0435\u0440\u0435\u0431\u0443\u0434\u0443\u0432\u0430\u0432 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u044E \u0439 \u0434\u0430\u0432 \u043A\u043E\u043B\u0456\u0440 \u0448\u043A\u0456\u0440\u0438. \u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_stone_monster",n:"\u041A\u0430\u043C'\u044F\u043D\u0435 \u0447\u0443\u0434\u043E\u0432\u0438\u0441\u044C\u043A\u043E (\u0431\u043E\u0441)",g:"boss",h:3.4,yaw:0,note:"\u041A\u0456\u0441\u0442\u043A\u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0456."},{id:"nm_alpha_wolf",n:"\u0412\u043E\u0432\u043A-\u0432\u043E\u0436\u0430\u043A",g:"animal",h:1.9,yaw:0,note:"",own:!0,fit:"max"},{id:"nm_bear",n:"\u0412\u0435\u0434\u043C\u0456\u0434\u044C",g:"animal",h:2.2,yaw:-1.570796325,note:"",own:!0,fit:"max"},{id:"nm_cat",n:"\u041A\u0456\u0442",g:"animal",h:.7,yaw:0,note:"",own:!0,fit:"max"},{id:"nm_crow",n:"\u0412\u043E\u0440\u043E\u043D\u0430",g:"animal",h:.55,yaw:0,note:"",own:!0,fit:"max"},{id:"nm_dire_wolf",n:"\u041B\u044E\u0442\u043E\u0432\u043E\u0432\u043A",g:"animal",h:1.9,yaw:0,note:"13 \u0432\u043B\u0430\u0441\u043D\u0438\u0445 \u0430\u043D\u0456\u043C\u0430\u0446\u0456\u0439.",own:!0,fit:"max"},{id:"nm_fox",n:"\u041B\u0438\u0441",g:"animal",h:.9,yaw:0,note:"\u0410\u043D\u0456\u043C\u0430\u0446\u0456\u044F \xAB\u043F\u0440\u043E\u043A\u0438\u0434\u0430\u0454\u0442\u044C\u0441\u044F\xBB.",own:!0,fit:"max"},{id:"nm_horse",n:"\u041A\u0456\u043D\u044C",g:"animal",h:2.4,yaw:0,note:"\u0414\u043B\u044F \u043A\u0456\u043D\u043D\u043E\u0457 \u0457\u0437\u0434\u0438.",own:!0,fit:"max"},{id:"nm_rabbit",n:"\u041A\u0440\u043E\u043B\u0438\u043A",g:"animal",h:.45,yaw:0,note:"",own:!0,fit:"max"},{id:"nm_wolf",n:"\u0412\u043E\u0432\u043A",g:"animal",h:1.6,yaw:0,note:"",own:!0,fit:"max"},{id:"nm_deer",n:"\u041E\u043B\u0435\u043D\u044C",g:"animal",h:2,yaw:-1.570796325,note:"",own:!0,fit:"max"}];V1.forEach(a=>{Ni[a.id]={file:a.id,height:a.h,yaw:a.yaw||0,walk:["x","walk"],run:["x","run"],bbox:!0,own:!!a.own,static:!!a.static,fit:a.fit,armOut:a.armOut}});for(let a of Ju)Ni[a.id]={file:a.asset.replace(/\.glb$/,""),height:a.h,yaw:0,bbox:!0,static:!0,fit:a.fit};for(let a of Wo)Ni[a.id]={file:a.asset.replace(/\.glb$/,""),height:a.h,yaw:0,bbox:!0,own:!0,npcNative:!0,walk:["x","walk"],run:["x","run"]};var Qu="fantes-world-v1",$r=a=>Qu+":hero:"+encodeURIComponent(a);var uf={strongman:"soldier",thinker:"nm_mx_ganfaul",longlived:"nm_druid",ascetic:"nm_priest"};function G1(a,e=localStorage){try{let t=e.getItem($r(a));return t?JSON.parse(t):null}catch{return null}}function ep(a){var e;return((e=G1(a))==null?void 0:e.rpg)||null}async function tp(a,e=localStorage){var h,p,g,x,m;let t="fantes-legacy-import-v1";if(e.getItem(t))return;let n=e.getItem(Qu);if(!n){e.setItem(t,"none");return}let i;try{i=JSON.parse(n)}catch{return}if(!i||typeof i!="object"||!i.rpg&&!i.look3d&&!i.heroName)return;let r="legacy-world-v1",s=(h=i.rpg)==null?void 0:h.cls,o={mage:"thinker",necro:"thinker",archer:"longlived",cleric:"longlived",paladin:"ascetic"}[s]||"strongman",c=new Date().toISOString(),l=Array.from(String(i.heroName||"\u041C\u0430\u043D\u0434\u0440\u0456\u0432\u043D\u0438\u043A").normalize("NFC").replace(/[\p{Cc}\p{Cf}]/gu,"").trim()).slice(0,24).join("")||"\u041C\u0430\u043D\u0434\u0440\u0456\u0432\u043D\u0438\u043A",d=((p=i.look3d)==null?void 0:p.kind)||uf[o],f=null;try{f=await a.get(r)}catch(u){if((u==null?void 0:u.name)!=="HeroNotFoundError")throw u}e.getItem($r(r))||e.setItem($r(r),JSON.stringify(i)),f||await a.add({schemaVersion:1,id:r,revision:0,name:l,classId:o,createdAt:c,updatedAt:c,appearance:{preset:d,palette:"original"},progression:{level:Math.max(1,((g=i.rpg)==null?void 0:g.lvl)||1),experience:Math.max(0,((x=i.rpg)==null?void 0:x.xp)||0)},gold:Math.max(0,((m=i.rpg)==null?void 0:m.gold)||0),inventory:[],quests:{},checkpoint:{regionId:"starting-settlement",spawnId:"arrival",position:null}}),e.setItem(t,r)}var nr=[{id:"man",name:"\u0427\u043E\u043B\u043E\u0432\u0456\u043A",group:"\u041E\u0441\u043D\u043E\u0432\u043D\u0456"},{id:"woman",name:"\u0416\u0456\u043D\u043A\u0430",group:"\u041E\u0441\u043D\u043E\u0432\u043D\u0456"},{id:"soldier",name:"\u041B\u0438\u0446\u0430\u0440",group:"\u041E\u0441\u043D\u043E\u0432\u043D\u0456"},{id:"gen_berserker",name:"\u0411\u0435\u0440\u0441\u0435\u0440\u043A",group:"\u041E\u0441\u043D\u043E\u0432\u043D\u0456"},{id:"gen_berserker2",name:"\u0411\u0435\u0440\u0441\u0435\u0440\u043A II",group:"\u041E\u0441\u043D\u043E\u0432\u043D\u0456"},{id:"nm_mx_akai",name:"\u0410\u043A\u0430\u0439 (\u0432\u043E\u0457\u043D \u0443 \u043C\u0430\u0441\u0446\u0456)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_arissa",name:"\u0410\u0440\u0456\u0441\u0441\u0430 (\u043D\u0430\u0439\u043C\u0430\u043D\u043A\u0430)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_brute",name:"\u0413\u0440\u043E\u043C\u0438\u043B\u043E",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_ch05",name:"\u0412\u0435\u0442\u0435\u0440\u0430\u043D",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_dreyar",name:"\u0414\u0440\u0435\u044F\u0440 (\u0441\u0442\u0430\u0440\u0438\u0439 \u0432\u043E\u0457\u043D)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_erika",name:"\u0415\u0440\u0456\u043A\u0430 (\u043B\u0443\u0447\u043D\u0438\u0446\u044F)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_eve",name:"\u0404\u0432\u0430",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_ganfaul",name:"\u0413\u0430\u043D\u0444\u0430\u0443\u043B (\u0447\u0430\u0440\u0456\u0432\u043D\u0438\u043A)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_heraklios",name:"\u0413\u0435\u0440\u0430\u043A\u043B\u0456\u0439 (\u043B\u0438\u0446\u0430\u0440)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_kachujin",name:"\u041A\u0430\u0447\u0443\u0434\u0436\u0438\u043D (\u043C\u0435\u0447\u043D\u0438\u0446\u044F)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_maria",name:"\u041C\u0430\u0440\u0456\u044F (\u0432\u043E\u0457\u0442\u0435\u043B\u044C\u043A\u0430)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_maria_w",name:"\u041C\u0430\u0440\u0456\u044F \u0437\u0456 \u0437\u0431\u0440\u043E\u0454\u044E",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_medea",name:"\u041C\u0435\u0434\u0435\u044F (\u0432\u0456\u0434\u044C\u043C\u0430)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_nightshade",name:"\u041D\u0430\u0439\u0442\u0448\u0435\u0439\u0434 (\u0432\u0431\u0438\u0432\u0446\u044F)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_paladin",name:"\u041F\u0430\u043B\u0430\u0434\u0438\u043D",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_paladin_w",name:"\u041F\u0430\u043B\u0430\u0434\u0438\u043D \u0437\u0456 \u0437\u0431\u0440\u043E\u0454\u044E",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_pirate",name:"\u041F\u0456\u0440\u0430\u0442",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_mx_uriel",name:"\u0423\u0440\u0456\u0435\u043B\u044C (\u0430\u043D\u0433\u0435\u043B-\u0432\u043E\u0457\u0442\u0435\u043B\u044C)",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_priest",name:"\u0416\u0440\u0435\u0446\u044C",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_druid",name:"\u0414\u0440\u0443\u0457\u0434",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_kyra",name:"\u041A\u0430\u0439\u0440\u0430",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_oldwizard",name:"\u0421\u0442\u0430\u0440\u0438\u0439 \u0447\u0430\u0440\u0456\u0432\u043D\u0438\u043A",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_catfig",name:"\u0424\u0456\u0433\u0443\u0440\u043A\u0430 \u0432 \u043A\u043E\u0442\u044F\u0447\u0456\u0439 \u0448\u0430\u043F\u0446\u0456",group:"\u0413\u0435\u0440\u043E\u0457"},{id:"nm_anime_girl",name:"\u0410\u043D\u0456\u043C\u0435-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",group:"\u0420\u0430\u0441\u0438"},{id:"nm_dwarf_adv",name:"\u0413\u043D\u043E\u043C-\u0448\u0443\u043A\u0430\u0447 \u043F\u0440\u0438\u0433\u043E\u0434",group:"\u0420\u0430\u0441\u0438"},{id:"nm_kobold2",name:"\u041A\u043E\u0431\u043E\u043B\u044C\u0434 2",group:"\u0420\u0430\u0441\u0438"},{id:"nm_bunnygirl",name:"\u0414\u0456\u0432\u0447\u0438\u043D\u0430-\u043A\u0440\u043E\u043B\u0438\u0446\u044F",group:"\u0420\u0430\u0441\u0438"},{id:"nm_catboy",name:"\u041A\u043E\u0442\u043E\u043B\u044E\u0434",group:"\u0420\u0430\u0441\u0438"},{id:"nm_chiya",name:"\u0427\u0456\u044F",group:"\u0420\u0430\u0441\u0438"},{id:"nm_dwarf",name:"\u0413\u043D\u043E\u043C",group:"\u0420\u0430\u0441\u0438"},{id:"nm_foxgirl",name:"\u041B\u0438\u0441\u0438\u0446\u044F-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",group:"\u0420\u0430\u0441\u0438"},{id:"nm_wolfgirl",name:"\u0412\u043E\u0432\u0447\u0438\u0446\u044F-\u0434\u0456\u0432\u0447\u0438\u043D\u0430",group:"\u0420\u0430\u0441\u0438"},{id:"nm_mx_ch09",name:"\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 Ch09",group:"\u041C\u0435\u0448\u043A\u0430\u043D\u0446\u0456"},{id:"nm_mx_peasant_f",name:"\u0421\u0435\u043B\u044F\u043D\u043A\u0430",group:"\u041C\u0435\u0448\u043A\u0430\u043D\u0446\u0456"},{id:"nm_mx_peasant_m",name:"\u0421\u0435\u043B\u044F\u043D\u0438\u043D",group:"\u041C\u0435\u0448\u043A\u0430\u043D\u0446\u0456"},{id:"nm_mx_prisoner",name:"\u0412'\u044F\u0437\u0435\u043D\u044C",group:"\u041C\u0435\u0448\u043A\u0430\u043D\u0446\u0456"}];var Qr=a=>{var n;let e=os(nr),t=uf[a];return e.some(i=>i.id===t)?t:a==="thinker"&&e.some(i=>i.id==="nm_kyra")?"nm_kyra":a==="ascetic"&&e.some(i=>i.id==="nm_mx_dreyar")?"nm_mx_dreyar":((n=e[0])==null?void 0:n.id)||"soldier"},Jr=(a,e)=>Ni[a]?a:Qr(e);function np(a,e){var m;let t;try{t=new io({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return(m=a.parentElement)==null||m.classList.add("viewer-failed"),a.textContent="3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0435 \u0432 \u0446\u044C\u043E\u043C\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456",()=>{}}t.setPixelRatio(Math.min(1.5,devicePixelRatio||1)),t.setClearColor(0,0),t.toneMapping=sd,t.toneMappingExposure=1.25,a.append(t.domElement);let n=new ao,i=new Mt(36,1,.01,60),r=new zo(i,t.domElement);i.position.set(2.6,1.65,4.8),r.target.set(0,.95,0),r.enablePan=!1,r.enableDamping=!0,r.minDistance=2,r.maxDistance=8,r.maxPolarAngle=Math.PI*.86,r.minPolarAngle=.22,r.update(),r.saveState(),n.add(new Ao(16772832,7830671,2.2));for(let[u,_,y,b,R]of[[3,5,4,3,16768951],[-3,2,1,1.7,12243967],[0,3,-4,2,16769979]]){let A=new Ja(R,b);A.position.set(u,_,y),n.add(A)}let s=new Ue(new wo(1.12,64),new ze({color:4800821,roughness:.95,transparent:!0,opacity:.8}));s.rotation.x=-Math.PI/2,s.position.y=-.025,n.add(s);let o=document.createElement("div");o.className="viewer-status",o.textContent="\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F 3D-\u043C\u043E\u0434\u0435\u043B\u0456\u2026",a.append(o);let c=document.createElement("div");c.className="viewer-controls",c.innerHTML='<button data-angle="0">\u0421\u043F\u0435\u0440\u0435\u0434\u0443</button><button data-angle="1.57">\u0417\u0431\u043E\u043A\u0443</button><button data-angle="3.14">\u0417\u0437\u0430\u0434\u0443</button><button data-spin>360\xB0</button><button data-reset>\u0421\u043A\u0438\u043D\u0443\u0442\u0438</button>',a.append(c),c.addEventListener("click",u=>{let _=u.target.closest("button");if(_){if(_.hasAttribute("data-spin"))r.autoRotate=!r.autoRotate,_.setAttribute("aria-pressed",String(r.autoRotate));else if(_.hasAttribute("data-reset"))r.autoRotate=!1,r.reset();else if(_.dataset.angle!==void 0){r.autoRotate=!1;let y=+_.dataset.angle,b=i.position.distanceTo(r.target);i.position.set(Math.sin(y)*b,1.45,Math.cos(y)*b),r.update()}}});let l=!0,d=null,f=0,h=performance.now(),p=()=>{let u=Math.max(1,a.clientWidth),_=Math.max(1,a.clientHeight);t.setSize(u,_,!1),i.aspect=u/_,i.updateProjectionMatrix()},g=new ResizeObserver(p);g.observe(a),p(),$u({body:Jr(e),height:Ni[Jr(e)].height,look:{hat:!1},gear:{}}).then(u=>{if(!l)return;d=u,n.add(u.obj),u.play("Idle"),u.obj.updateMatrixWorld(!0);let _=new kt().setFromObject(u.obj,!0),y=_.getSize(new T),b=_.getCenter(new T);if(Number.isFinite(y.y)&&y.y>.1){r.target.set(b.x,b.y,b.z);let R=Math.max(y.y,y.x/Math.max(.5,i.aspect),y.z)*1.65;i.position.set(b.x+R*.45,b.y+R*.15,b.z+R),r.minDistance=R*.45,r.maxDistance=R*2.2,r.update(),r.saveState()}o.textContent="\u041E\u0431\u0435\u0440\u043D\u0456\u0442\u044C \u043C\u0438\u0448\u0435\u044E \xB7 \u043A\u043E\u043B\u0435\u0441\u043E \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431"}).catch(u=>{var _;l&&(o.textContent="\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043C\u043E\u0434\u0435\u043B\u044C",(_=a.parentElement)==null||_.classList.add("viewer-failed"),console.error(u))});function x(u){if(!l)return;let _=Math.min(.05,(u-h)/1e3);h=u,d==null||d.update(_,!1),r.update(),t.render(n,i),f=requestAnimationFrame(x)}return f=requestAnimationFrame(x),()=>{l=!1,cancelAnimationFrame(f),g.disconnect(),r.dispose(),s.geometry.dispose(),s.material.dispose(),t.dispose(),t.forceContextLoss()}}var es=[{id:"strongman",name:"\u0421\u0438\u043B\u0430\u0447",role:"\u0417\u0431\u0440\u043E\u044F \u0442\u0430 \u0449\u0438\u0442",reference:"1. \u0421\u0438\u043B\u0430\u0447.png"},{id:"thinker",name:"\u041C\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C",role:"\u041C\u0430\u0433\u0456\u044F \u0442\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C",reference:"1. \u041C\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C.png"},{id:"longlived",name:"\u0414\u043E\u0432\u0433\u043E\u0436\u0438\u0442\u0435\u043B\u044C",role:"\u041F\u0440\u0438\u0440\u043E\u0434\u0430, \u0432\u0456\u0434\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F \u0442\u0430 \u0432\u0438\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C",reference:"1. \u0414\u043E\u0432\u0433\u043E\u0436\u0438\u0442\u0435\u043B\u044C.png"},{id:"ascetic",name:"\u0410\u0441\u043A\u0435\u0442",role:"\u0414\u0443\u0445\u043E\u0432\u043D\u0456 \u0442\u0435\u0445\u043D\u0456\u043A\u0438 \u0442\u0430 \u0431\u043B\u0438\u0436\u043D\u0456\u0439 \u0431\u0456\u0439",reference:"1. \u0410\u0441\u043A\u0435\u0442.png"}];function Ui(a){return es.some(e=>e.id===a)}var ip=1,W1={regionId:"starting-settlement",spawnId:"arrival"},oi=class extends Error{constructor(e){super(e),this.name="InvalidHeroError"}},Oi=a=>a!==null&&typeof a=="object"&&!Array.isArray(a),Nn=a=>typeof a=="string"&&a.trim().length>0,ts=a=>typeof a=="number"&&Number.isSafeInteger(a)&&a>=0;function Xo(a){let e=a.normalize("NFC").trim().replace(/\s+/gu," ");if(!e||Array.from(e).length>24||/[\p{Cc}\p{Cf}]/u.test(e))throw new oi("\u0406\u043C\u2019\u044F \u043C\u0430\u0454 \u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u0432\u0456\u0434 1 \u0434\u043E 24 \u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432 \u0431\u0435\u0437 \u043F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u0438\u0445 \u043A\u0435\u0440\u0456\u0432\u043D\u0438\u0445 \u0437\u043D\u0430\u043A\u0456\u0432.");return e}function X1(a){if(!Oi(a)||!Nn(a.regionId)||!Nn(a.spawnId))throw new oi("\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0435 \u043C\u0456\u0441\u0446\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u0433\u0435\u0440\u043E\u044F.");let e=a.position;if(e!==null&&(!Oi(e)||!["x","y","z"].every(t=>typeof e[t]=="number"&&Number.isFinite(e[t]))))throw new oi("\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0456 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0438 \u0433\u0435\u0440\u043E\u044F.")}function ci(a){if(!Oi(a)||a.schemaVersion!==ip||!Nn(a.id)||!Ui(a.classId)||!ts(a.revision)||typeof a.name!="string"||Xo(a.name)!==a.name||!Nn(a.createdAt)||!Number.isFinite(Date.parse(a.createdAt))||!Nn(a.updatedAt)||!Number.isFinite(Date.parse(a.updatedAt))||!Oi(a.appearance)||!Nn(a.appearance.preset)||!Nn(a.appearance.palette)||!Oi(a.progression)||!ts(a.progression.level)||a.progression.level<1||!ts(a.progression.experience)||!ts(a.gold)||!Array.isArray(a.inventory)||!Oi(a.quests))throw new oi("\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u0433\u0435\u0440\u043E\u044F \u043C\u0430\u0454 \u043D\u0435\u0432\u0456\u0434\u043E\u043C\u0438\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0430\u0431\u043E \u043D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0456 \u0434\u0430\u043D\u0456.");let e=new Set;for(let t of a.inventory){if(!Oi(t)||!Nn(t.instanceId)||!Nn(t.definitionId)||!ts(t.quantity)||t.quantity<1||e.has(t.instanceId))throw new oi("\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0432 \u0456\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0456 \u0433\u0435\u0440\u043E\u044F.");e.add(t.instanceId)}for(let t of Object.values(a.quests))if(!Oi(t)||!Nn(t.stepId)||typeof t.completed!="boolean")throw new oi("\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u0439 \u0441\u0442\u0430\u043D \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0433\u0435\u0440\u043E\u044F.");X1(a.checkpoint)}function ap(a,e={}){var i,r;if(!Ui(a.classId))throw new oi("\u041D\u0435\u0432\u0456\u0434\u043E\u043C\u0438\u0439 \u043A\u043B\u0430\u0441 \u0433\u0435\u0440\u043E\u044F.");let t=(i=e.now)!=null?i:new Date().toISOString(),n={schemaVersion:ip,id:(r=e.id)!=null?r:crypto.randomUUID(),revision:0,name:Xo(a.name),classId:a.classId,createdAt:t,updatedAt:t,appearance:{preset:a.classId,palette:"original"},progression:{level:1,experience:0},gold:0,inventory:[],quests:{},checkpoint:{...W1,position:null}};return ci(n),n}var ir=class extends Error{constructor(){super("\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."),this.name="HeroNotFoundError"}},qo=class extends Error{constructor(){super("\u0413\u0435\u0440\u043E\u044F \u0432\u0436\u0435 \u0437\u043C\u0456\u043D\u0435\u043D\u043E \u0432 \u0456\u043D\u0448\u0456\u0439 \u0432\u043A\u043B\u0430\u0434\u0446\u0456. \u041F\u043E\u0442\u0440\u0456\u0431\u043D\u043E \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0442\u0438 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F."),this.name="SaveConflictError"}},jo=class{constructor(e={}){Bn(this,"factory");Bn(this,"name");Bn(this,"connection",null);var t,n;if(this.factory=(t=e.factory)!=null?t:globalThis.indexedDB,this.name=(n=e.name)!=null?n:"fantes-saves",!this.factory)throw new Error("\u0426\u0435\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043D\u0430\u0434\u0430\u0454 IndexedDB \u0434\u043B\u044F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u0433\u0440\u0438.")}open(){return this.connection||(this.connection=new Promise((e,t)=>{let n=this.factory.open(this.name,1),i=!1;n.onupgradeneeded=()=>{let r=n.result;r.objectStoreNames.contains("heroes")||r.createObjectStore("heroes",{keyPath:"id"}),r.objectStoreNames.contains("metadata")||r.createObjectStore("metadata")},n.onsuccess=()=>{let r=n.result;if(i){r.close();return}r.onversionchange=()=>{r.close(),this.connection=null},e(r)},n.onerror=()=>{this.connection=null,t(n.error)},n.onblocked=()=>{i=!0,this.connection=null,t(new Error("\u0406\u043D\u0448\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u0431\u043B\u043E\u043A\u0443\u0454 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u044C. \u0417\u0430\u043A\u0440\u0438\u0439 \u0457\u0457 \u0439 \u043F\u043E\u0432\u0442\u043E\u0440\u0438 \u0434\u0456\u044E."))}})),this.connection}async transaction(e,t){let n=await this.open();return new Promise((i,r)=>{let s=n.transaction(["heroes","metadata"],e),o,c;s.oncomplete=()=>i(o),s.onerror=()=>{var d;return r((d=c!=null?c:s.error)!=null?d:new Error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F."))},s.onabort=()=>{var d;return r((d=c!=null?c:s.error)!=null?d:new Error("\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u043F\u0435\u0440\u0435\u0440\u0432\u0430\u043D\u043E."))};let l=d=>{c=d,s.abort()};try{t({heroes:s.objectStore("heroes"),metadata:s.objectStore("metadata")},d=>{o=d},l)}catch(d){l(d)}})}async close(){let e=this.connection;this.connection=null,e&&(await e).close()}async list(){return this.transaction("readonly",({heroes:e},t,n)=>{let i=e.getAll();i.onsuccess=()=>{try{let r=i.result;for(let s of r)ci(s);t(r.sort((s,o)=>o.updatedAt.localeCompare(s.updatedAt)||s.id.localeCompare(o.id)))}catch(r){n(r)}}})}async get(e){return this.transaction("readonly",({heroes:t},n,i)=>{let r=t.get(e);r.onsuccess=()=>{try{if(!r.result)throw new ir;ci(r.result),n(r.result)}catch(s){i(s)}}})}async add(e){if(ci(e),e.revision!==0)throw new qo;await this.transaction("readwrite",({heroes:t,metadata:n},i)=>{t.add(structuredClone(e)),n.put(e.id,"selectedHeroId"),i(void 0)})}async mutate(e,t,n){return this.transaction("readwrite",({heroes:i},r,s)=>{let o=i.get(e);o.onsuccess=()=>{try{let c=o.result;if(!c)throw new ir;if(ci(c),c.revision!==t)throw new qo;n(c),c.revision++,c.updatedAt=new Date().toISOString(),ci(c),i.put(c),r(structuredClone(c))}catch(c){s(c)}}})}async updateAppearance(e,t,n){let i=structuredClone(n);return this.mutate(e,t,r=>{r.appearance=i})}async updateJourney(e,t,n){let i=structuredClone(n);return this.mutate(e,t,r=>{r.progression=i.progression,r.gold=i.gold,r.inventory=i.inventory,r.quests=i.quests,r.checkpoint=i.checkpoint})}async select(e){await this.transaction("readwrite",({heroes:t,metadata:n},i,r)=>{let s=t.get(e);s.onsuccess=()=>{try{if(!s.result)throw new ir;ci(s.result),n.put(e,"selectedHeroId"),i(void 0)}catch(o){r(o)}}})}async selected(){return this.transaction("readonly",({heroes:e,metadata:t},n,i)=>{let r=t.get("selectedHeroId");r.onsuccess=()=>{if(r.result===void 0){n(null);return}if(typeof r.result!="string"){i(new Error("\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u0439 \u0437\u0430\u043F\u0438\u0441 \u0432\u0438\u0431\u0440\u0430\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F."));return}let s=e.get(r.result);s.onsuccess=()=>{try{if(!s.result)throw new ir;ci(s.result),n(s.result)}catch(o){i(o)}}}})}};var Yo=class{constructor(e){Bn(this,"repository");this.repository=e}async chooseSavedHero(e){return await this.repository.select(e),this.repository.get(e)}async createAndChooseHero(e){let t=ap(e);return e.model&&(t.appearance={preset:e.model,palette:"original"}),await this.repository.add(t),t}async prepareWorldEntry(){let e=await this.repository.selected();if(!e)throw new Error("\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u0432\u0438\u0431\u0435\u0440\u0438 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F \u0430\u0431\u043E \u0441\u0442\u0432\u043E\u0440\u0438 \u043D\u043E\u0432\u043E\u0433\u043E.");return{hero:e,checkpoint:structuredClone(e.checkpoint)}}};var pf={brightness:100,scale:100,volume:35,muted:!1,motion:!matchMedia("(prefers-reduced-motion: reduce)").matches},Ko=class{constructor(){Bn(this,"value",{...pf});Bn(this,"audio",null);try{let e=JSON.parse(localStorage.getItem("fantes.preferences")||"null");if(e&&typeof e=="object")for(let t of Object.keys(pf)){let n=e[t];typeof n==typeof pf[t]&&(typeof n!="number"||Number.isFinite(n))&&Object.assign(this.value,{[t]:n})}}catch{}this.value.brightness=Math.min(120,Math.max(80,this.value.brightness)),this.value.scale=Math.min(115,Math.max(85,this.value.scale)),this.value.volume=Math.min(100,Math.max(0,this.value.volume)),this.apply()}set(e,t){this.value[e]=t,this.apply();try{localStorage.setItem("fantes.preferences",JSON.stringify(this.value))}catch{}}apply(){document.documentElement.style.setProperty("--brightness",`${this.value.brightness/100}`),document.documentElement.style.fontSize=`${16*this.value.scale/100}px`,document.documentElement.dataset.motion=this.value.motion?"on":"off"}click(){var e;if(!(this.value.muted||!this.value.volume))try{(e=this.audio)!=null||(this.audio=new AudioContext),this.audio.resume();let t=this.audio.createOscillator(),n=this.audio.createGain(),i=this.audio.currentTime;t.type="sine",t.frequency.setValueAtTime(440,i),t.frequency.exponentialRampToValueAtTime(220,i+.08),n.gain.setValueAtTime(.035*this.value.volume/100,i),n.gain.exponentialRampToValueAtTime(.001,i+.09),t.connect(n),n.connect(this.audio.destination),t.start(i),t.stop(i+.1)}catch{}}};var Zo={strongman:{title:"\u0421\u0438\u043B\u0430, \u0449\u043E \u0442\u0440\u0438\u043C\u0430\u0454 \u0443\u0434\u0430\u0440",description:"\u0417\u0443\u0441\u0442\u0440\u0456\u0447\u0430\u0454 \u043D\u0435\u0431\u0435\u0437\u043F\u0435\u043A\u0443 \u0432\u0456\u0447-\u043D\u0430-\u0432\u0456\u0447. \u041C\u0430\u0439\u0441\u0442\u0435\u0440 \u0437\u0431\u0440\u043E\u0457 \u0442\u0430 \u0449\u0438\u0442\u0430, \u044F\u043A\u0438\u0439 \u043F\u043E\u043A\u043B\u0430\u0434\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u0438\u043B\u0443, \u0440\u0456\u0448\u0443\u0447\u0456\u0441\u0442\u044C \u0456 \u043D\u0430\u0434\u0456\u0439\u043D\u0438\u0439 \u0437\u0430\u0445\u0438\u0441\u0442.",tags:["\u0417\u0431\u0440\u043E\u044F \u0442\u0430 \u0449\u0438\u0442","\u0411\u043B\u0438\u0436\u043D\u0456\u0439 \u0431\u0456\u0439"],attribute:"\u0421\u0438\u043B\u0430",color:"#c99a62",portrait:"strongman.webp",focus:"50% 24%"},thinker:{title:"\u0420\u043E\u0437\u0443\u043C \u0437\u043C\u0456\u043D\u044E\u0454 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",description:"\u0420\u043E\u0437\u0443\u043C\u0456\u0454 \u043F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u0435 \u0442\u0430 \u043E\u0431\u0435\u0440\u0442\u0430\u0454 \u0437\u043D\u0430\u043D\u043D\u044F \u043D\u0430 \u0441\u0438\u043B\u0443. \u041A\u0435\u0440\u0443\u0454 \u043C\u0430\u0433\u0456\u0454\u044E \u0456 \u043F\u0435\u0440\u0435\u0431\u0456\u0433\u043E\u043C \u0431\u043E\u044E, \u0437\u043D\u0430\u0445\u043E\u0434\u044F\u0447\u0438 \u043F\u0435\u0440\u0435\u0432\u0430\u0433\u0443 \u0442\u0430\u043C, \u0434\u0435 \u0456\u043D\u0448\u0456 \u0431\u0430\u0447\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0448\u043A\u043E\u0434\u0443.",tags:["\u041C\u0430\u0433\u0456\u044F","\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u044C"],attribute:"\u0406\u043D\u0442\u0435\u043B\u0435\u043A\u0442",color:"#9ba9d6",portrait:"thinker.webp",focus:"50% 35%"},longlived:{title:"\u0416\u0438\u0442\u0442\u044F \u0437\u0430\u0432\u0436\u0434\u0438 \u0437\u043D\u0430\u0445\u043E\u0434\u0438\u0442\u044C \u0448\u043B\u044F\u0445",description:"\u0417\u043D\u0430\u0454 \u043C\u043E\u0432\u0443 \u043F\u0440\u0438\u0440\u043E\u0434\u0438 \u0439 \u0446\u0456\u043D\u0443 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u0438\u0445\u0443. \u0412\u0456\u0434\u043D\u043E\u0432\u043B\u044E\u0454 \u0441\u0438\u043B\u0438 \u0442\u0430 \u0432\u0438\u0442\u0440\u0438\u043C\u0443\u0454 \u0434\u043E\u0432\u0433\u0456 \u0432\u0438\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u0430\u0432\u0434\u044F\u043A\u0438 \u0434\u043E\u0441\u0432\u0456\u0434\u0443 \u0456 \u0437\u0432\u2019\u044F\u0437\u043A\u0443 \u0437 \u0436\u0438\u0432\u0438\u043C \u0441\u0432\u0456\u0442\u043E\u043C.",tags:["\u041F\u0440\u0438\u0440\u043E\u0434\u0430","\u0412\u0456\u0434\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F","\u0412\u0438\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C"],attribute:"\u0416\u0438\u0432\u0443\u0447\u0456\u0441\u0442\u044C",color:"#b0bd83",portrait:"longlived.webp",focus:"50% 23%"},ascetic:{title:"\u0421\u0438\u043B\u0430 \u043D\u0430\u0440\u043E\u0434\u0436\u0443\u0454\u0442\u044C\u0441\u044F \u0432\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456",description:"\u0417\u0430\u0433\u0430\u0440\u0442\u043E\u0432\u0443\u0454 \u0442\u0456\u043B\u043E \u0439 \u0434\u0443\u0445 \u0449\u043E\u0434\u0435\u043D\u043D\u043E\u044E \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u043E\u044E. \u041F\u043E\u0454\u0434\u043D\u0443\u0454 \u0434\u0443\u0445\u043E\u0432\u043D\u0456 \u0442\u0435\u0445\u043D\u0456\u043A\u0438 \u0437 \u0431\u043B\u0438\u0436\u043D\u0456\u043C \u0431\u043E\u0454\u043C, \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0447\u0438 \u0437\u043E\u0441\u0435\u0440\u0435\u0434\u0436\u0435\u043D\u0456\u0441\u0442\u044C \u043F\u0435\u0440\u0435\u0434 \u043D\u0435\u0431\u0435\u0437\u043F\u0435\u043A\u043E\u044E.",tags:["\u0414\u0443\u0445\u043E\u0432\u043D\u0456 \u0442\u0435\u0445\u043D\u0456\u043A\u0438","\u0411\u043B\u0438\u0436\u043D\u0456\u0439 \u0431\u0456\u0439"],attribute:"\u0414\u0443\u0445",color:"#d4c3a4",portrait:"ascetic.webp",focus:"50% 27%"}};var Lt=a=>a.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),q1={shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="M12 7v10M8 12h8"/>',spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',leaf:'<path d="M20 3C7 2 2 9 5 16s16 3 15-13Z"/><path d="M4 21 16 8M10 14l-1-5M10 14l6 1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',sound:'<path d="m11 4-5 5H2v6h4l5 5Z"/><path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="m11 4-5 5H2v6h4l5 5ZM16 9l6 6m0-6-6 6"/>',full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',plus:'<path d="M12 4v16M4 12h16"/>',check:'<path d="m5 12 4 4L19 6"/>',book:'<path d="M12 5C8 2 4 3 2 4v16c3-2 7-2 10 0 3-2 7-2 10 0V4c-3-1-7-2-10 1Zm0 0v15"/>'},Sn=a=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${q1[a]}</svg>`,ns=a=>Sn({strongman:"shield",thinker:"spark",longlived:"leaf",ascetic:"sun"}[a]);var rr=document.querySelector("#app"),li=document.querySelector("#modal"),mf=document.querySelector("#notifications"),En=new Ko,Yt=null,di=null,Dt=[],ca=null,oa=null,Fi=Qr("strongman"),is=null,Kt="strongman",un="",tn=!1,Bi="",rp,sr=a=>es.find(e=>e.id===a).name,bf=()=>Dt.find(a=>a.id===ca),_f=(a,e="",t=sr(a))=>`<span class="class-glyph ${e}" aria-label="${Lt(t)}">${ns(a)}</span>`,or='<span class="ornament" aria-hidden="true"><i></i><b></b><i></i></span>',sp=()=>`<div class="tools"><button class="icon-button" data-action="sound" aria-label="${En.value.muted?"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A\u0438":"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A\u0438"}" title="\u0417\u0432\u0443\u043A\u0438 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443">${Sn(En.value.muted?"mute":"sound")}</button><button class="icon-button fullscreen" data-action="fullscreen" aria-label="\u041F\u043E\u0432\u043D\u0438\u0439 \u0435\u043A\u0440\u0430\u043D" title="\u041F\u043E\u0432\u043D\u0438\u0439 \u0435\u043A\u0440\u0430\u043D">${Sn("full")}</button></div>`;function as(a){clearTimeout(rp),mf.textContent=a,mf.classList.add("visible"),rp=setTimeout(()=>mf.classList.remove("visible"),3500)}function ar(a){let e=`#/${a}`;location.hash!==e&&history.pushState(null,"",e),Un()}function $o(){return Bi?`<div class="storage-error" role="alert"><p>${Lt(Bi)}</p><button class="text-button" data-action="retry">\u0421\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0449\u0435 \u0440\u0430\u0437</button></div>`:""}function j1(){let a=bf();return`<main class="main-menu screen">
    <div class="menu-atmosphere" aria-hidden="true"><div class="menu-sigil">\u25C7</div></div>
    <div class="menu-shade"></div><div class="embers" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    ${sp()}
    <div class="menu-content"><div class="brand"><span class="brand-crown" aria-hidden="true">\u25C7</span><h1>FANTES</h1>${or}<p>\u0427\u043E\u0442\u0438\u0440\u0438 \u0448\u043B\u044F\u0445\u0438. \u041E\u0434\u0438\u043D \u0441\u0432\u0456\u0442.</p></div>
    <nav class="menu-nav" aria-label="\u0413\u043E\u043B\u043E\u0432\u043D\u0435 \u043C\u0435\u043D\u044E"><button class="menu-item primary-menu-item" data-action="play"><span class="menu-mark">\u25C7</span>\u0413\u0440\u0430\u0442\u0438</button><button class="menu-item" data-action="heroes">\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456</button><button class="menu-item" data-action="settings">\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F</button><button class="menu-item" data-action="diagnostics">\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430</button><button class="menu-item" data-action="about">\u041F\u0440\u043E \u0433\u0440\u0443</button></nav>
    ${a?`<button class="continue-hero" data-action="heroes">${_f(a.classId)}<span><small>\u041E\u0431\u0440\u0430\u043D\u0438\u0439 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436</small><strong>${Lt(a.name)}</strong><span>${sr(a.classId)} \xB7 \u0420\u0456\u0432\u0435\u043D\u044C ${a.progression.level}</span></span>${Sn("check")}</button>`:'<div class="first-step"><span></span><p>\u0422\u0432\u0456\u0439 \u0448\u043B\u044F\u0445 \u043F\u043E\u0447\u0438\u043D\u0430\u0454\u0442\u044C\u0441\u044F \u0437 \u0432\u0438\u0431\u043E\u0440\u0443 \u0433\u0435\u0440\u043E\u044F.</p></div>'}
    ${$o()}</div>
    <footer class="menu-footer"><span>FANTES</span><span>\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u043D\u0430 \u0446\u044C\u043E\u043C\u0443 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457</span><span>\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430</span></footer>
  </main>`}function gf(a,e){return`<header class="screen-header"><button class="back-button" data-action="menu">\u0413\u043E\u043B\u043E\u0432\u043D\u0435 \u043C\u0435\u043D\u044E</button><div><p class="eyebrow">${e}</p><h1>${a}</h1></div>${sp()}</header>`}var Jo=os(nr);function Y1(){return`<nav class="model-catalog" aria-label="3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456">${[...new Set(Jo.map(a=>a.group))].map(a=>`<div class="model-group">${Lt(a)}</div>${Jo.filter(e=>e.group===a).map(e=>`<button class="model-option ${Fi===e.id?"active":""}" data-action="model" data-model="${Lt(e.id)}" aria-pressed="${Fi===e.id}">${Lt(e.name)}</button>`).join("")}`).join("")}</nav>`}function op(a,e=""){return`<div class="portrait-stage" style="--class-color:${Zo[a].color}"><div class="portrait-light"></div><div class="portrait-border"></div><div class="hero-viewer" aria-label="\u0406\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0438\u0439 3D-\u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434"></div><span class="stage-sigil" aria-hidden="true">${ns(a)}</span>${e}</div>`}function K1(){var e;let a=Zo[Kt];return`<main class="character-screen screen" style="--class-color:${a.color}">${gf("\u0421\u0442\u0432\u043E\u0440\u0435\u043D\u043D\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430","\u041E\u0431\u0435\u0440\u0456\u0442\u044C \u0441\u0432\u0456\u0439 \u0448\u043B\u044F\u0445")}
    <div class="character-grid"><aside class="class-sidebar"><p class="side-label">3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456 \xB7 ${Jo.length}</p>${Y1()}<button class="text-button saved-link" data-action="heroes">\u041C\u043E\u0457 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456${Dt.length?` <span>${Dt.length}</span>`:""}</button></aside>
    ${op(Kt)}
    <section class="character-info" aria-label="\u041E\u043F\u0438\u0441 \u043A\u043B\u0430\u0441\u0443"><div class="class-heading"><span class="class-emblem">${ns(Kt)}</span><span class="eyebrow">${a.attribute}</span></div><h2 class="model-title">${Lt(((e=nr.find(t=>t.id===Fi))==null?void 0:e.name)||"\u0413\u0435\u0440\u043E\u0439")}</h2><p class="class-motto">${a.title}</p>${or}<p class="class-description">${a.description}</p><div class="class-tags">${a.tags.map(t=>`<span>${t}</span>`).join("")}</div>
    <label class="model-field">\u0411\u043E\u0439\u043E\u0432\u0438\u0439 \u043A\u043B\u0430\u0441<select id="combat-class">${es.map(t=>`<option value="${Lt(t.id)}" ${Kt===t.id?"selected":""}>${Lt(t.name)}</option>`).join("")}</select></label><form id="create-form" class="create-form"><label for="hero-name">\u0406\u043C\u2019\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430</label><div class="name-field"><input id="hero-name" name="heroName" autocomplete="off" spellcheck="false" maxlength="48" placeholder="\u0412\u0432\u0435\u0434\u0438 \u0456\u043C\u2019\u044F \u0433\u0435\u0440\u043E\u044F" value="${Lt(un)}" aria-describedby="name-hint" ${tn?"disabled":""}><span id="name-count">${Array.from(un).length}/24</span></div><p id="name-hint" class="field-hint">\u0412\u0456\u0434 1 \u0434\u043E 24 \u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432</p><button type="submit" class="gold-button" id="create-submit" ${tn||!Qo(un)||Bi?"disabled":""}>${tn?"\u0417\u0431\u0435\u0440\u0456\u0433\u0430\u0454\u043C\u043E\u2026":"\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u0439 \u0433\u0440\u0430\u0442\u0438"}</button></form>${$o()}
    <p class="quiet-note">\u0423 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F \u2014 \u0432\u043B\u0430\u0441\u043D\u0438\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441.</p></section></div>
    <footer class="character-footer"><span>${Sn("book")} \u041A\u043D\u0438\u0433\u0430 \u0433\u0435\u0440\u043E\u0457\u0432</span><span>\u0421\u0438\u043B\u0430\u0447 \xB7 \u041C\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C \xB7 \u0414\u043E\u0432\u0433\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xB7 \u0410\u0441\u043A\u0435\u0442</span></footer></main>`}function Z1(){var n,i,r;let a=(i=(n=Dt.find(s=>s.id===oa))!=null?n:bf())!=null?i:Dt[0];if(!a)return`<main class="character-screen screen">${gf("\u0412\u0430\u0448\u0456 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456","\u041A\u043D\u0438\u0433\u0430 \u0433\u0435\u0440\u043E\u0457\u0432")}<section class="empty-roster"><h2>\u041F\u043E\u0447\u043D\u0438 \u0441\u0432\u043E\u044E \u0456\u0441\u0442\u043E\u0440\u0456\u044E</h2><p>\u041E\u0431\u0435\u0440\u0438 3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430, \u0431\u043E\u0439\u043E\u0432\u0438\u0439 \u043A\u043B\u0430\u0441 \u0442\u0430 \u0456\u043C\u2019\u044F.</p><button class="gold-button" data-action="create">\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430</button>${$o()}</section></main>`;let e=Zo[a.classId],t=a.id===ca;return`<main class="character-screen screen" style="--class-color:${e.color}">${gf("\u0412\u0430\u0448\u0456 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456","\u041A\u043D\u0438\u0433\u0430 \u0433\u0435\u0440\u043E\u0457\u0432")}
    <div class="character-grid roster-grid"><aside class="roster-sidebar"><div class="sidebar-label"><span class="side-label">\u0412\u0430\u0448\u0456 \u0433\u0435\u0440\u043E\u0457</span><span>${Dt.length}</span></div><div class="hero-list">${Dt.map(s=>`<button class="hero-slot ${s.id===a.id?"active":""}" data-action="preview" data-id="${Lt(s.id)}" aria-pressed="${s.id===a.id}"><span class="slot-image">${_f(s.classId)}</span><span><strong>${Lt(s.name)}</strong><small>${sr(s.classId)} \xB7 \u0420\u0456\u0432\u0435\u043D\u044C ${s.progression.level}</small></span>${s.id===ca?Sn("check"):""}</button>`).join("")}</div><button class="new-hero-button" data-action="create">${Sn("plus")}\u041D\u043E\u0432\u0438\u0439 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436</button></aside>
    ${op(a.classId,`<div class="portrait-caption"><span>${sr(a.classId)}</span><strong>${Lt(a.name)}</strong></div>`)}
    <section class="character-info saved-info"><span class="eyebrow">${sr(a.classId)}</span><h2 class="saved-hero-name">${Lt(a.name)}</h2><p class="class-motto">${e.title}</p>${or}<div class="saved-stats"><div><span>\u0420\u0456\u0432\u0435\u043D\u044C</span><strong>${a.progression.level}</strong></div><div><span>\u0414\u043E\u0441\u0432\u0456\u0434</span><strong>${a.progression.experience}</strong></div><div><span>\u0417\u043E\u043B\u043E\u0442\u043E</span><strong>${a.gold}</strong></div></div><div class="class-tags">${e.tags.map(s=>`<span>${s}</span>`).join("")}</div><p class="class-description">${e.description}</p>
    <button class="gold-button select-button" data-action="select" data-id="${Lt(a.id)}" ${tn?"disabled":""}>${t?"\u0423\u0432\u0456\u0439\u0442\u0438 \u0443 \u0441\u0432\u0456\u0442":"\u041E\u0431\u0440\u0430\u0442\u0438 \u0439 \u0433\u0440\u0430\u0442\u0438"}</button><p class="selection-note">${t?"\u0426\u0435\u0439 \u0433\u0435\u0440\u043E\u0439 \u043E\u0431\u0440\u0430\u043D\u0438\u0439 \u0434\u043B\u044F \u0442\u0432\u043E\u0454\u0457 \u043F\u043E\u0434\u043E\u0440\u043E\u0436\u0456.":"\u0412\u0438\u0431\u0456\u0440 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u0442\u044C\u0441\u044F \u043D\u0430 \u0446\u044C\u043E\u043C\u0443 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457."}</p><p class="quiet-note">\u041E\u0431\u0440\u0430\u0437: ${Lt(((r=nr.find(s=>s.id===Jr(a.appearance.preset,a.classId)))==null?void 0:r.name)||"\u0413\u0435\u0440\u043E\u0439")} \xB7 \u043D\u0435\u0437\u043C\u0456\u043D\u043D\u0438\u0439</p>${$o()}</section></div>
    <footer class="character-footer"><span>${Sn("book")} \u041A\u043D\u0438\u0433\u0430 \u0433\u0435\u0440\u043E\u0457\u0432</span><span>\u041F\u0440\u043E\u0433\u0440\u0435\u0441 \u043A\u043E\u0436\u043D\u043E\u0433\u043E \u0433\u0435\u0440\u043E\u044F \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454\u0442\u044C\u0441\u044F \u043E\u043A\u0440\u0435\u043C\u043E</span></footer></main>`}function Qo(a){try{return Xo(a),!0}catch{return!1}}function Un(){var t,n;is==null||is(),is=null;let a=location.hash.replace(/^#\//,"");if(a.startsWith("create")){let i=a.split("/")[1];Ui(i)&&(Kt=i),rr.innerHTML=K1()}else a==="heroes"?rr.innerHTML=Z1():rr.innerHTML=j1();let e=rr.querySelector(".hero-viewer");if(e){let i=(n=(t=Dt.find(s=>s.id===oa))!=null?t:bf())!=null?n:Dt[0],r=a.startsWith("create")?Fi:Jr(i==null?void 0:i.appearance.preset,i==null?void 0:i.classId);is=np(e,r)}document.title=`FANTES${a.startsWith("create")?" \xB7 \u0421\u0442\u0432\u043E\u0440\u0435\u043D\u043D\u044F \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430":a==="heroes"?" \xB7 \u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456":""}`}async function xf(a=!1){Bi="";try{Yt!=null||(Yt=new jo),di!=null||(di=new Yo(Yt)),await tp(Yt),[Dt,ca]=await Promise.all([Yt.list(),Yt.selected().then(e=>{var t;return(t=e==null?void 0:e.id)!=null?t:null})]),Dt=Dt.map(e=>{let t=ep(e.id);return t?{...e,progression:{level:t.lvl||1,experience:t.xp||0},gold:t.gold||0}:e}),(!oa||!Dt.some(e=>e.id===oa))&&(oa=ca)}catch(e){Bi=e instanceof Error?e.message:"\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F."}(!a||!location.hash.startsWith("#/create"))&&Un()}function ec(a,e="panel"){li.className=e,li.innerHTML=`<button class="modal-close icon-button" data-action="close" aria-label="\u0417\u0430\u043A\u0440\u0438\u0442\u0438">${Sn("close")}</button>${a}`,li.showModal()}function $1(){let a=En.value;ec(`<p class="eyebrow">\u0422\u0432\u0456\u0439 \u043A\u043E\u043C\u0444\u043E\u0440\u0442</p><h2 id="modal-title">\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F</h2>${or}
    <label class="setting-row"><span>\u042F\u0441\u043A\u0440\u0430\u0432\u0456\u0441\u0442\u044C <output id="brightness-value">${a.brightness}%</output></span><input type="range" min="80" max="120" value="${a.brightness}" data-setting="brightness" aria-label="\u042F\u0441\u043A\u0440\u0430\u0432\u0456\u0441\u0442\u044C"></label>
    <label class="setting-row"><span>\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443 <output id="scale-value">${a.scale}%</output></span><input type="range" min="85" max="115" value="${a.scale}" data-setting="scale" aria-label="\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443"></label>
    <label class="setting-row"><span>\u0417\u0432\u0443\u043A\u0438 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443 <output id="volume-value">${a.volume}%</output></span><input type="range" min="0" max="100" value="${a.volume}" data-setting="volume" aria-label="\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u0456\u0432 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443"></label>
    <label class="toggle-row"><span>\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A</span><input type="checkbox" data-setting="muted" ${a.muted?"":"checked"}></label>
    <label class="toggle-row"><span>\u0410\u043D\u0456\u043C\u0430\u0446\u0456\u0457 \u0456\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0443</span><input type="checkbox" data-setting="motion" ${a.motion?"checked":""}></label>
    <button class="gold-button" data-action="model-review" style="margin-bottom:12px">\u041F\u0435\u0440\u0435\u0433\u043B\u044F\u0434 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0456\u0432</button><button class="gold-button" data-action="close">\u0413\u043E\u0442\u043E\u0432\u043E</button>`)}async function J1(){var a;ec(`<p class="eyebrow">\u0421\u0442\u0430\u043D \u0433\u0440\u0438</p><h2 id="modal-title">\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430</h2>${or}<dl class="diagnostics"><div><dt>\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0456 \u0433\u0435\u0440\u043E\u0457</dt><dd>${Dt.length}</dd></div><div><dt>\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0456 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F</dt><dd>${Bi?"\u041F\u043E\u043C\u0438\u043B\u043A\u0430":"\u041F\u0440\u0430\u0446\u044E\u044E\u0442\u044C"}</dd></div><div><dt>\u0420\u043E\u0437\u043C\u0456\u0440 \u0432\u0456\u043A\u043D\u0430</dt><dd>${innerWidth} \xD7 ${innerHeight}</dd></div><div><dt>\u0414\u0430\u043D\u0456 \u0446\u044C\u043E\u0433\u043E \u0441\u0430\u0439\u0442\u0443</dt><dd id="storage-size">\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u0454\u043C\u043E\u2026</dd></div></dl><p class="modal-copy">\u0413\u0435\u0440\u043E\u0457 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F \u0443 \u0446\u044C\u043E\u043C\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456. \u041C\u043E\u0436\u043D\u0430 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E \u0441\u0432\u043E\u0457\u0445 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u044C.</p><button class="gold-button" data-action="export" ${Dt.length?"":"disabled"}>\u0415\u043A\u0441\u043F\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0433\u0435\u0440\u043E\u0457\u0432</button>`);try{let e=await((a=navigator.storage)==null?void 0:a.estimate()),t=document.querySelector("#storage-size");t&&(t.textContent=(e==null?void 0:e.usage)===void 0?"\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E":`${(e.usage/1024/1024).toFixed(2)} \u041C\u0411`)}catch{let e=document.querySelector("#storage-size");e&&(e.textContent="\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E")}}async function Q1(a){var t,n;let e=a.dataset.action;if(!(tn&&["class","new-class","create","preview","select","menu","heroes","play"].includes(e!=null?e:""))){if(En.click(),e==="play"&&ar(Dt.length?"heroes":`create/${Kt}`),e==="menu"&&ar(""),e==="heroes"&&ar("heroes"),e==="create"&&(un="",Fi=Qr(Kt),ar(`create/${Kt}`)),(e==="new-class"||e==="class")&&Ui(a.dataset.class)&&(Kt=a.dataset.class,Fi=Qr(Kt),ar(`create/${Kt}`)),e==="model"&&Jo.some(i=>i.id===a.dataset.model)){Fi=a.dataset.model;let i=((t=rr.querySelector(".model-catalog"))==null?void 0:t.scrollTop)||0;Un();let r=rr.querySelector(".model-catalog");r&&(r.scrollTop=i)}if(e==="preview"&&(oa=(n=a.dataset.id)!=null?n:null,Un()),e==="select"&&di&&a.dataset.id){tn=!0;try{let i=await di.chooseSavedHero(a.dataset.id);ca=i.id,location.href=nc(location.href,i.id)}catch(i){as(i instanceof Error?i.message:"\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043E\u0431\u0440\u0430\u0442\u0438 \u0433\u0435\u0440\u043E\u044F.")}finally{tn=!1,Un()}}if(e==="settings"&&$1(),e==="model-review"&&(location.href=new URL("./review.html",location.href).href),e==="diagnostics"&&await J1(),e==="about"&&ec(`<p class="eyebrow">\u0427\u043E\u0442\u0438\u0440\u0438 \u0448\u043B\u044F\u0445\u0438. \u0422\u0432\u043E\u044F \u0456\u0441\u0442\u043E\u0440\u0456\u044F.</p><h2 id="modal-title">FANTES</h2>${or}<p class="modal-copy">\u0424\u0435\u043D\u0442\u0435\u0437\u0456\u0439\u043D\u0430 Action RPG \u043F\u0440\u043E \u0441\u0438\u043B\u0443, \u0437\u043D\u0430\u043D\u043D\u044F, \u0436\u0438\u0442\u0442\u0454\u0441\u0442\u0456\u0439\u043A\u0456\u0441\u0442\u044C \u0456 \u0434\u0443\u0445.</p><p class="modal-copy">\u041E\u0431\u0435\u0440\u0438 \u0421\u0438\u043B\u0430\u0447\u0430, \u041C\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044F, \u0414\u043E\u0432\u0433\u043E\u0436\u0438\u0442\u0435\u043B\u044F \u0430\u0431\u043E \u0410\u0441\u043A\u0435\u0442\u0430. \u041A\u043E\u0436\u0435\u043D \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u043C\u0430\u0454 \u0432\u043B\u0430\u0441\u043D\u0435 \u0456\u043C\u2019\u044F \u0442\u0430 \u043D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0438\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441.</p><div class="about-classes">${es.map(i=>`<span>${ns(i.id)}${i.name}</span>`).join("")}</div>`),e==="close"&&li.close(),e==="sound"&&(En.set("muted",!En.value.muted),Un()),e==="fullscreen")try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{as("\u041F\u043E\u0432\u043D\u0438\u0439 \u0435\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u0443 \u0446\u044C\u043E\u043C\u0443 \u0432\u0456\u043A\u043D\u0456.")}if(e==="retry"&&(await(Yt==null?void 0:Yt.close()),Yt=null,di=null,await xf()),e==="portrait"&&Ui(a.dataset.class)&&ec(`<h2 id="modal-title" class="sr-only">${sr(a.dataset.class)} \u2014 \u043E\u0431\u0440\u0430\u0437</h2>${_f(a.dataset.class,"large-portrait")}`,"portrait-modal"),e==="export")try{let i=await Yt.list(),r=new Blob([JSON.stringify({format:"fantes-heroes",version:1,exportedAt:new Date().toISOString(),heroes:i.map(c=>({...c,worldSave:JSON.parse(localStorage.getItem($r(c.id))||"null")}))},null,2)],{type:"application/json"}),s=URL.createObjectURL(r),o=document.createElement("a");o.href=s,o.download="FANTES-heroes.json",o.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3),as("\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E.")}catch{as("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0435\u043A\u0441\u043F\u043E\u0440\u0442\u0443\u0432\u0430\u0442\u0438 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F.")}}}document.addEventListener("click",a=>{let e=a.target.closest("[data-action]");e&&!e.hasAttribute("disabled")&&Q1(e)});li.addEventListener("click",a=>{if(a.target===li){let e=li.getBoundingClientRect();(a.clientX<e.left||a.clientX>e.right||a.clientY<e.top||a.clientY>e.bottom)&&li.close()}});document.addEventListener("input",a=>{let e=a.target;if(e.id==="hero-name"){un=e.value;let n=document.querySelector("#name-count");n&&(n.textContent=`${Array.from(un).length}/24`);let i=document.querySelector("#create-submit");i&&(i.disabled=tn||!Qo(un)||!!Bi),e.setAttribute("aria-invalid",String(!!un&&!Qo(un)))}let t=e.dataset.setting;if(t&&e.type==="range"){En.set(t,Number(e.value));let n=document.querySelector(`#${t}-value`);n&&(n.textContent=`${e.value}%`)}});document.addEventListener("change",a=>{let e=a.target;if(e.id==="combat-class"&&Ui(e.value)){Kt=e.value,history.replaceState(null,"",`#/create/${Kt}`),Un();return}e.dataset.setting==="muted"&&(En.set("muted",!e.checked),document.querySelectorAll('[data-action="sound"]').forEach(t=>{t.innerHTML=Sn(En.value.muted?"mute":"sound"),t.setAttribute("aria-label",En.value.muted?"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A\u0438":"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A\u0438")})),e.dataset.setting==="motion"&&En.set("motion",e.checked)});document.addEventListener("submit",a=>{a.target.id==="create-form"&&(a.preventDefault(),!(tn||!di||!Qo(un)||Bi)&&(tn=!0,Un(),(async()=>{try{let e=await di.createAndChooseHero({name:un,classId:Kt,model:Fi});Dt=await Yt.list(),ca=e.id,oa=e.id,un="",tn=!1,location.href=nc(location.href,e.id)}catch(e){tn=!1,Un(),as(e instanceof Error?e.message:"\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u0433\u0435\u0440\u043E\u044F.")}})()))});addEventListener("hashchange",()=>Un());addEventListener("keydown",a=>{a.key==="Escape"&&!li.open&&location.hash&&location.hash!=="#/"&&ar("")});document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&!tn&&xf(!0)});xf();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
