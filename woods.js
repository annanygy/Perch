"use strict";(()=>{var De={offset:3163644,length:2178068,total:6242068,ranges:[[6580,5805,3,4],[76240,5805,3,4],[145900,5805,2,4],[192340,27e3,1,2],[311888,49512,3,4],[906032,49512,3,4],[1500176,49512,2,4],[1896272,49512,1,2],[1995388,26788,3,4],[2316844,26788,3,4],[2638300,26788,2,4],[2852604,155520,1,2],[6092804,2624,3,4],[6124292,2624,3,4],[6155780,2624,2,4],[6176772,12528,1,2],[6201828,950,3,4],[6213228,950,3,4],[6224628,950,2,4],[6232228,4920,1,2]]};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qp=0,rf=1,em=2;var ms=1,tm=2,go=3,di=0,Pn=1,Lt=2,gs=0,vo=1,vs=2,sf=3,of=4,nm=5;var ys=100,im=101,rm=102,sm=103,om=104,am=200,lm=201,cm=202,hm=203,af=204,lf=205,um=206,fm=207,dm=208,pm=209,mm=210,gm=211,vm=212,ym=213,xm=214,kl=0,zl=1,Hl=2,Ys=3,Vl=4,Gl=5,Wl=6,Xl=7,cf=0,bm=1,_m=2,Vi=0,hf=1,uf=2,ff=3,df=4,pf=5,mf=6,Aa=7,zu="attached",wm="detached",gf=300,xs=301,yo=302,uc=303,fc=304,kr=1e3,ui=1001,Zs=1002,Zt=1003,dc=1004;var bs=1005;var yn=1006,xo=1007;var pi=1008,vf=1008,Bn=1009,yf=1010,xf=1011,bo=1012,pc=1013,ri=1014,si=1015,xn=1016,mc=1017,gc=1018,_s=1020,bf=35902,_f=35899,wf=1021,Mf=1022,In=1023,lr=1026,gr=1027,_o=1028,vc=1029,mi=1030,yc=1031;var xc=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,bc=35840,_c=35841,wc=35842,Mc=35843,Sc=36196,Ec=37492,Tc=37496,Ac=37488,Rc=37489,La=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Fc=37811,Nc=37812,Dc=37813,Uc=37814,Bc=37815,Oc=37816,kc=37817,zc=37818,Hc=37819,Vc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Fa=36285,Kc=36286;var ss=2300,os=2301,Bl=2302,Hu=2303,Vu=2400,Gu=2401,Wu=2402,Mm=2500;var Sf=0,Na=1,wo=2,Sm=3200;var $c=0,Em=1,vr="",Yt="srgb",Rn="srgb-linear",jo="linear",kt="srgb";var Ol=7680;var Tm=519,Am=512,Rm=513,Cm=514,Ef=515,Pm=516,Im=517,Tf=518,Af=519,Rf=35044,yr=35048;var Cf="300 es",fi=2e3,Ks=2001;function Av(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Rv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lm(){let r=$s("canvas");return r.style.display="block",r}var sp={},Js=null;function Qo(...r){let e="THREE."+r.shift();Js?Js("log",e,...r):console.log(e,...r)}function Fm(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ot(...r){r=Fm(r);let e="THREE."+r.shift();if(Js)Js("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function vt(...r){r=Fm(r);let e="THREE."+r.shift();if(Js)Js("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function rs(...r){let e=r.join(" ");e in sp||(sp[e]=!0,ot(...r))}function Nm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Dm={[kl]:kl,[Hl]:Wl,[Vl]:Vl,[Ys]:Gl,[zl]:zl,[Wl]:Hl,[Xl]:Xl,[Gl]:Ys},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,Zo=Math.PI/180,as=180/Math.PI;function Ii(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Et(r,e,t){return Math.max(e,Math.min(t,r))}function Pf(r,e){return(r%e+e)%e}function Cv(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Pv(r,e,t){return r!==e?(t-r)/(e-r):0}function Ko(r,e,t){return(1-t)*r+t*e}function Iv(r,e,t,n){return Ko(r,e,1-Math.exp(-t*n))}function Lv(r,e=1){return e-Math.abs(Pf(r,e*2)-e)}function Fv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Nv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Dv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Uv(r,e){return r+Math.random()*(e-r)}function Bv(r){return r*(.5-Math.random())}function Ov(r){r!==void 0&&(op=r);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kv(r){return r*Zo}function zv(r){return r*as}function Hv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Vv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function If(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gv(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(r,e){if(e.constructor===Float32Array)return r;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Ff(r,e){if(e.constructor===Float32Array)return r;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ut={DEG2RAD:Zo,RAD2DEG:as,generateUUID:Ii,clamp:Et,euclideanModulo:Pf,mapLinear:Cv,inverseLerp:Pv,lerp:Ko,damp:Iv,pingpong:Lv,smoothstep:Fv,smootherstep:Nv,randInt:Dv,randFloat:Uv,randFloatSpread:Bv,seededRandom:Ov,degToRad:kv,radToDeg:zv,isPowerOfTwo:Hv,ceilPowerOfTwo:Vv,floorPowerOfTwo:If,setQuaternionFromProperEuler:Gv,normalize:Ff,denormalize:Lf},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(u!==v||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),w=Math.sin(x);m=Math.sin(m*x)/w,a=Math.sin(a*x)/w,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+v*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new b,ap=new at,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],x=i[1],w=i[4],y=i[7],M=i[2],S=i[5],_=i[8];return s[0]=o*v+a*x+l*M,s[3]=o*g+a*w+l*S,s[6]=o*m+a*y+l*_,s[1]=c*v+h*x+u*M,s[4]=c*g+h*w+u*S,s[7]=c*m+h*y+u*_,s[2]=d*v+f*x+p*M,s[5]=d*g+f*w+p*S,s[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(e,t)),this}rotate(e){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new ht,lp=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cp=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wv(){let r={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vr?jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Rn]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:lp,fromXYZ:cp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:lp,fromXYZ:cp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),r}var Tt=Wv();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Is,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=$s("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ar(t[n]/255)*255):t[n]=ar(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xv=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(pu(i[o].image)):s.push(pu(i[o]))}else s=pu(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function pu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ql.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var qv=0,mu=new b,cn=class r extends Oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=ui,i=ui,s=yn,o=pi,a=In,l=Bn,c=r.DEFAULT_ANISOTROPY,h=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Ii(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=gf;cn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,M=(m+1)/2,S=(h+d)/4,_=(u+v)/4,E=(p+g)/4;return w>y&&w>M?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=S/n,s=_/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=S/i,s=E/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=_/s,i=E/s),this.set(n,i,s,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new js(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,v,g)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yv,e,Zv)}lookAt(e,t,n){let i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Lr.crossVectors(n,Qn),Lr.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Lr.crossVectors(n,Qn)),Lr.normalize(),cl.crossVectors(Qn,Lr),i[0]=Lr.x,i[4]=cl.x,i[8]=Qn.x,i[1]=Lr.y,i[5]=cl.y,i[9]=Qn.y,i[2]=Lr.z,i[6]=cl.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],w=n[7],y=n[11],M=n[15],S=i[0],_=i[4],E=i[8],N=i[12],P=i[1],D=i[5],C=i[9],I=i[13],T=i[2],L=i[6],A=i[10],O=i[14],V=i[3],U=i[7],k=i[11],W=i[15];return s[0]=o*S+a*P+l*T+c*V,s[4]=o*_+a*D+l*L+c*U,s[8]=o*E+a*C+l*A+c*k,s[12]=o*N+a*I+l*O+c*W,s[1]=h*S+u*P+d*T+f*V,s[5]=h*_+u*D+d*L+f*U,s[9]=h*E+u*C+d*A+f*k,s[13]=h*N+u*I+d*O+f*W,s[2]=p*S+v*P+g*T+m*V,s[6]=p*_+v*D+g*L+m*U,s[10]=p*E+v*C+g*A+m*k,s[14]=p*N+v*I+g*O+m*W,s[3]=x*S+w*P+y*T+M*V,s[7]=x*_+w*D+y*L+M*U,s[11]=x*E+w*C+y*A+M*k,s[15]=x*N+w*I+y*O+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],x=l*f-c*d,w=a*f-c*u,y=a*d-l*u,M=o*f-c*h,S=o*d-l*h,_=o*u-a*h;return t*(v*x-g*w+m*y)-n*(p*x-g*M+m*S)+i*(p*w-v*M+m*_)-s*(p*y-v*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],x=t*a-n*o,w=t*l-i*o,y=t*c-s*o,M=n*l-i*a,S=n*c-s*a,_=i*c-s*l,E=h*v-u*p,N=h*g-d*p,P=h*m-f*p,D=u*g-d*v,C=u*m-f*v,I=d*m-f*g,T=x*I-w*C+y*D+M*P-S*N+_*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return e[0]=(a*I-l*C+c*D)*L,e[1]=(i*C-n*I-s*D)*L,e[2]=(v*_-g*S+m*M)*L,e[3]=(d*S-u*_-f*M)*L,e[4]=(l*P-o*I-c*N)*L,e[5]=(t*I-i*P+s*N)*L,e[6]=(g*y-p*_-m*w)*L,e[7]=(h*_-d*y+f*w)*L,e[8]=(o*C-a*P+c*E)*L,e[9]=(n*P-t*C-s*E)*L,e[10]=(p*S-v*y+m*x)*L,e[11]=(u*y-h*S-f*x)*L,e[12]=(a*N-o*D-l*E)*L,e[13]=(t*D-n*N+i*E)*L,e[14]=(v*w-p*M-g*x)*L,e[15]=(h*M-u*w+d*x)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,v=o*h,g=o*u,m=a*u,x=l*c,w=l*h,y=l*u,M=n.x,S=n.y,_=n.z;return i[0]=(1-(v+m))*M,i[1]=(f+y)*M,i[2]=(p-w)*M,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+m))*S,i[6]=(g+x)*S,i[7]=0,i[8]=(p+w)*_,i[9]=(g-x)*_,i[10]=(1-(d+v))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ls.set(i[0],i[1],i[2]).length(),a=Ls.set(i[4],i[5],i[6]).length(),l=Ls.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=fi,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,v;if(l)p=s/(o-s),v=o*s/(o-s);else if(a===fi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ks)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=fi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,v;if(l)p=1/(o-s),v=o/(o-s);else if(a===fi)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ks)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new b,Mi=new $e,Yv=new b(0,0,0),Zv=new b(1,1,1),Lr=new b,cl=new b,Qn=new b,hp=new $e,up=new at,Cn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return up.setFromEuler(this),this.setFromQuaternion(up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kv=0,fp=new b,Fs=new at,tr=new $e,hl=new b,Oo=new b,$v=new b,Jv=new at,dp=new b(1,0,0),pp=new b(0,1,0),mp=new b(0,0,1),gp={type:"added"},jv={type:"removed"},Ns={type:"childadded",child:null},gu={type:"childremoved",child:null},Kt=class r extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new b,t=new Cn,n=new at,i=new b(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new ht}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(dp,e)}rotateY(e){return this.rotateOnAxis(pp,e)}rotateZ(e){return this.rotateOnAxis(mp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dp,e)}translateY(e){return this.translateOnAxis(pp,e)}translateZ(e){return this.translateOnAxis(mp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hl.copy(e):hl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Oo,hl,this.up):tr.lookAt(hl,Oo,this.up),this.quaternion.setFromRotationMatrix(tr),i&&(tr.extractRotation(i.matrixWorld),Fs.setFromRotationMatrix(tr),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gp),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jv),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gp),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,$v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new b(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qv={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function vu(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Tt.workingColorSpace){if(e=Pf(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=vu(o,s,e+1/3),this.g=vu(o,s,e),this.b=vu(o,s,e-1/3)}return Tt.colorSpaceToWorking(this,i),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Tt.workingToColorSpace(Nn.copy(this),e),Math.round(Et(Nn.r*255,0,255))*65536+Math.round(Et(Nn.g*255,0,255))*256+Math.round(Et(Nn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,i=Nn.g,s=Nn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Yt){Tt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,i=Nn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(ul);let n=Ko(Fr.h,ul.h,t),i=Ko(Fr.s,ul.s,t),s=Ko(Fr.l,ul.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ye;ye.NAMES=Um;var ki=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new b,nr=new b,yu=new b,ir=new b,Ds=new b,Us=new b,vp=new b,xu=new b,bu=new b,_u=new b,wu=new Nt,Mu=new Nt,Su=new Nt,Ui=class r{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Si.subVectors(e,t),i.cross(Si);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Si.subVectors(i,t),nr.subVectors(n,t),yu.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(nr),l=Si.dot(yu),c=nr.dot(nr),h=nr.dot(yu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return wu.setScalar(0),Mu.setScalar(0),Su.setScalar(0),wu.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),Su.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(wu,s.x),o.addScaledVector(Mu,s.y),o.addScaledVector(Su,s.z),o}static isFrontFacing(e,t,n,i){return Si.subVectors(n,t),nr.subVectors(e,t),Si.cross(nr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Si.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ds.subVectors(i,n),Us.subVectors(s,n),xu.subVectors(e,n);let l=Ds.dot(xu),c=Us.dot(xu);if(l<=0&&c<=0)return t.copy(n);bu.subVectors(e,i);let h=Ds.dot(bu),u=Us.dot(bu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ds,o);_u.subVectors(e,s);let f=Ds.dot(_u),p=Us.dot(_u);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Us,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return vp.subVectors(s,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(vp,a);let m=1/(g+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),dl.subVectors(this.max,ko),Bs.subVectors(e.a,ko),Os.subVectors(e.b,ko),ks.subVectors(e.c,ko),Nr.subVectors(Os,Bs),Dr.subVectors(ks,Os),es.subVectors(Bs,ks);let t=[0,-Nr.z,Nr.y,0,-Dr.z,Dr.y,0,-es.z,es.y,Nr.z,0,-Nr.x,Dr.z,0,-Dr.x,es.z,0,-es.x,-Nr.y,Nr.x,0,-Dr.y,Dr.x,0,-es.y,es.x,0];return!Eu(t,Bs,Os,ks,dl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Bs,Os,ks,dl))?!1:(pl.crossVectors(Nr,Dr),t=[pl.x,pl.y,pl.z],Eu(t,Bs,Os,ks,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new b,new b,new b,new b,new b,new b,new b,new b],Ei=new b,fl=new Hn,Bs=new b,Os=new b,ks=new b,Nr=new b,Dr=new b,es=new b,ko=new b,dl=new b,pl=new b,ts=new b;function Eu(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ts.fromArray(r,s);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new b,ml=new xe,ey=0,xt=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ey++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.array)}},ta=class extends xt{constructor(e,t,n){super(new Int8Array(e),t,n)}};var Ti=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ls=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ty=new Hn,zo=new b,Tu=new b,Sn=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ty.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Tu)),this.expandByPoint(zo.copy(e.center).sub(Tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ny=0,hi=new $e,Au=new Kt,zs=new b,ei=new Hn,Ho=new Hn,Mn=new b,dt=class r extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Av(e)?ls:Ti)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ei.min,Ho.min),ei.expandByPoint(Mn),Mn.addVectors(ei.max,Ho.max),ei.expandByPoint(Mn)):(ei.expandByPoint(Ho.min),ei.expandByPoint(Ho.max))}ei.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),Mn.add(zs)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new b,l[N]=new b;let h=new b,u=new b,d=new b,f=new xe,p=new xe,v=new xe,g=new b,m=new b;function x(N,P,D){c[N]=c[P]=c[D]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,D),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,P),v.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(C),a[N].add(g),a[P].add(g),a[D].add(g),l[N].add(m),l[P].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,P=w.length;N<P;++N){let D=w[N],C=D.start,I=D.count;for(let T=C,L=C+I;T<L;T+=3)x(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let y=new b,M=new b,S=new b,_=new b;function E(N){S.fromBufferAttribute(i,N),_.copy(S);let P=a[N];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(_,P);let C=M.dot(l[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,C)}for(let N=0,P=n.count;N<P;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new b,s=new b,o=new b,a=new b,l=new b,c=new b,h=new b,u=new b;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new xt(d,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Ii()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var zn=new b,no=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Qo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.data.array)}},Ru=new b,iy=new b,ry=new ht,Dn=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ru.subVectors(n,t).cross(iy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ru),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ry.getNormalMatrix(e),i=this.coplanarPoint(Ru).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sy=0,qn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=vo,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var sr=new b,Cu=new b,gl=new b,vl=new b,zr=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cu.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(Cu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(gl),a=vl.dot(this.direction),l=-vl.dot(gl),c=vl.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cu).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),i=sr.dot(sr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=n.x-o.x,x=n.y-o.y,w=n.z-o.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(h),_,E,N,P,D,C,I,T,L,A,O,V;if(y>=M&&y>=S?(N=l,C=u,L=p,V=m,l>=0?(_=c,E=h,P=d,D=f,I=v,T=g,A=x,O=w):(_=h,E=c,P=f,D=d,I=g,T=v,A=w,O=x)):M>=S?(N=c,C=d,L=v,V=x,c>=0?(_=h,E=l,P=f,D=u,I=g,T=p,A=w,O=m):(_=l,E=h,P=u,D=f,I=p,T=g,A=m,O=w)):(N=h,C=f,L=g,V=w,h>=0?(_=l,E=c,P=u,D=d,I=p,T=v,A=m,O=x):(_=c,E=l,P=d,D=u,I=v,T=p,A=x,O=m)),N===0)return null;let U=_/N,k=E/N,W=1/N,K=P-U*C,Z=D-k*C,z=I-U*L,J=T-k*L,H=A-U*V,ue=O-k*V,ee=H*J-ue*z,we=K*ue-Z*H,Ge=z*Z-J*K;if(i){if(ee<0||we<0||Ge<0)return null}else if((ee<0||we<0||Ge<0)&&(ee>0||we>0||Ge>0))return null;let ce=ee+we+Ge;if(ce===0)return null;let _e=W*(ee*C+we*L+Ge*V);return(ce>0?_e<0:_e>0)?null:this.at(_e/ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xp=new $e,ns=new zr,yl=new Sn,bp=new b,xl=new b,bl=new b,_l=new b,Pu=new b,wl=new b,_p=new b,Ml=new b,rt=class extends Kt{constructor(e=new dt,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){wl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Pu.fromBufferAttribute(u,e),o?wl.addScaledVector(Pu,h):wl.addScaledVector(Pu.sub(t),h))}t.add(wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(yl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(yl,bp)===null||ns.origin.distanceToSquared(bp)>(e.far-e.near)**2))&&(xp.copy(s).invert(),ns.copy(e.ray).applyMatrix4(xp),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=w;y<M;y+=3){let S=a.getX(y),_=a.getX(y+1),E=a.getX(y+2);i=Sl(this,m,e,n,c,h,u,S,_,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);i=Sl(this,o,e,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=w;y<M;y+=3){let S=y,_=y+1,E=y+2;i=Sl(this,m,e,n,c,h,u,S,_,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,w=g+1,y=g+2;i=Sl(this,o,e,n,c,h,u,x,w,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function oy(r,e,t,n,i,s,o,a){let l;if(e.side===Pn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===di,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Ml);return c<t.near||c>t.far?null:{distance:c,point:Ml.clone(),object:r}}function Sl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,xl),r.getVertexPosition(l,bl),r.getVertexPosition(c,_l);let h=oy(r,e,t,n,xl,bl,_l,_p);if(h){let u=new b;Ui.getBarycoord(_p,xl,bl,_l,u),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,l,c,u,new xe)),s&&(h.uv1=Ui.getInterpolatedAttribute(s,a,l,c,u,new xe)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new b,materialIndex:0};Ui.getNormal(xl,bl,_l,d.normal),h.face=d,h.barycoord=u}return h}var Vo=new Nt,wp=new Nt,Mp=new Nt,ay=new Nt,Sp=new $e,El=new b,Iu=new Sn,Ep=new $e,Lu=new zr,Un=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Iu.copy(this.boundingSphere),Iu.applyMatrix4(i),e.ray.intersectsSphere(Iu)!==!1&&(Ep.copy(i).invert(),Lu.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&Lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ot("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wp.fromBufferAttribute(i.attributes.skinIndex,e),Mp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Vo.copy(t),t.set(0,0,0,0)):(Vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Mp.getComponent(s);if(o!==0){let a=wp.getComponent(s);Sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ay.copy(Vo).applyMatrix4(Sp),o)}}return t.isVector4&&(t.w=Vo.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},io=class extends cn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Zt,h=Zt,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new $e,ly=new $e,cs=class r{constructor(e=[],t=[]){this.uuid=Ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ot("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ly;Tp.multiplyMatrices(a,t[s]),Tp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new io(t,e,e,In,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(ot("Skeleton: No bone found with UUID:",s),o=new Hr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},cr=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new $e,Ap=new $e,Tl=[],Rp=new Hn,cy=new $e,Go=new rt,Wo=new Sn,na=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Rp.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Rp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Wo.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hs),Ap.multiplyMatrices(n,Hs),Go.matrixWorld=Ap,Go.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){let l=Tl[o];l.instanceId=s,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(i*this.count),i,this.count,_o,si));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new Sn,hy=new xe(.5,.5),Al=new b,Vr=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,s=new Dn,o=new Dn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],v=s[9],g=s[10],m=s[11],x=s[12],w=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-o,f-h,m-p,M-x).normalize(),i[1].setComponents(c+o,f+h,m+p,M+x).normalize(),i[2].setComponents(c+a,f+u,m+v,M+w).normalize(),i[3].setComponents(c-a,f-u,m-v,M-w).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(c-l,f-d,m-g,M-y).normalize();else if(i[4].setComponents(c-l,f-d,m-g,M-y).normalize(),t===fi)i[5].setComponents(c+l,f+d,m+g,M+y).normalize();else if(t===Ks)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=hy.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Al.x=i.normal.x>0?e.max.x:e.min.x,Al.y=i.normal.y>0?e.max.y:e.min.y,Al.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cp=new $e,Kl=class r{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Cp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vr),n[i].setFromProjectionMatrix(Cp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Vr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Ai=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new b,Jl=new b,Pp=new $e,Xo=new zr,Rl=new Sn,Fu=new b,Ip=new b,hs=class extends Kt{constructor(e=new dt,t=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$l.fromBufferAttribute(t,i-1),Jl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$l.distanceTo(Jl);e.setAttribute("lineDistance",new Je(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(i),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;Pp.copy(i).invert(),Xo.copy(e.ray).applyMatrix4(Pp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=h.getX(v),x=h.getX(v+1),w=Cl(this,e,Xo,l,m,x,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=Cl(this,e,Xo,l,v,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=Cl(this,e,Xo,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Cl(this,e,Xo,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if($l.fromBufferAttribute(a,i),Jl.fromBufferAttribute(a,s),t.distanceSqToSegment($l,Jl,Fu,Ip)>n)return;Fu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Fu);if(!(c<e.near||c>e.far))return{distance:c,point:Ip.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Lp=new b,Fp=new b,Ri=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Lp.fromBufferAttribute(t,i),Fp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lp.distanceTo(Fp);e.setAttribute("lineDistance",new Je(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ro=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new $e,Xu=new zr,Pl=new Sn,Il=new b,ti=class extends Kt{constructor(e=new dt,t=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(i),Pl.radius+=s,e.ray.intersectsSphere(Pl)===!1)return;Np.copy(i).invert(),Xu.copy(e.ray).applyMatrix4(Np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);Il.fromBufferAttribute(u,g),Dp(Il,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Il.fromBufferAttribute(u,p),Dp(Il,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dp(r,e,t,n,i,s,o){let a=Xu.distanceSqToPoint(r);if(a<t){let l=new b;Xu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends cn{constructor(e=[],t=xs,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ci=class extends cn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends cn{constructor(e,t,n=ri,i,s,o,a=Zt,l=Zt,c,h=lr,u=1){if(h!==lr&&h!==gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends Pi{constructor(e,t=ri,n=xs,i,s,o=Zt,a=Zt,l,c=lr){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},so=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(v,g,m,x,w,y,M,S,_,E,N){let P=y/_,D=M/E,C=y/2,I=M/2,T=S/2,L=_+1,A=E+1,O=0,V=0,U=new b;for(let k=0;k<A;k++){let W=k*D-I;for(let K=0;K<L;K++){let Z=K*P-C;U[v]=Z*x,U[g]=W*w,U[m]=T,c.push(U.x,U.y,U.z),U[v]=0,U[g]=0,U[m]=S>0?1:-1,h.push(U.x,U.y,U.z),u.push(K/_),u.push(1-k/E),O+=1}}for(let k=0;k<E;k++)for(let W=0;W<_;W++){let K=d+W+L*k,Z=d+W+L*(k+1),z=d+(W+1)+L*(k+1),J=d+(W+1)+L*k;l.push(K,Z,J),l.push(Z,z,J),V+=6}a.addGroup(f,V,N),f+=V,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var aa=class r extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new b,h=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oo=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;x(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function x(){let y=new b,M=new b,S=0,_=(t-e)/n;for(let E=0;E<=s;E++){let N=[],P=E/s,D=P*(t-e)+e;for(let C=0;C<=i;C++){let I=C/i,T=I*l+a,L=Math.sin(T),A=Math.cos(T);M.x=D*L,M.y=-P*n+g,M.z=D*A,u.push(M.x,M.y,M.z),y.set(L,_,A).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-P),N.push(p++)}v.push(N)}for(let E=0;E<i;E++)for(let N=0;N<s;N++){let P=v[N][E],D=v[N+1][E],C=v[N+1][E+1],I=v[N][E+1];(e>0||N!==0)&&(h.push(P,D,I),S+=3),(t>0||N!==s-1)&&(h.push(D,C,I),S+=3)}c.addGroup(m,S,0),m+=S}function w(y){let M=p,S=new xe,_=new b,E=0,N=y===!0?e:t,P=y===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let C=0;C<=i;C++){let T=C/i*l+a,L=Math.cos(T),A=Math.sin(T);_.x=N*A,_.y=g*P,_.z=N*L,u.push(_.x,_.y,_.z),d.push(0,P,0),S.x=L*.5+.5,S.y=A*.5*P+.5,f.push(S.x,S.y),p++}for(let C=0;C<i;C++){let I=M+C,T=D+C;y===!0?h.push(T,T+1,I):h.push(T+1,T,I),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new xe:new b);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new b,i=[],s=[],o=[],a=new b,l=new $e;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new b)}s[0]=new b,o[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Et(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Et(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ao=class extends ni{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends ao{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Up=new b,Bp=new b,Nu=new Nf,Du=new Nf,Uu=new Nf,us=class extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Bp.subVectors(i[0],i[1]).add(i[0]),c=Bp);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Up.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Up),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Nu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Du.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Uu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Du.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Nu.calc(l),Du.calc(l),Uu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Op(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function uy(r,e){let t=1-r;return t*t*e}function fy(r,e){return 2*(1-r)*r*e}function dy(r,e){return r*r*e}function $o(r,e,t,n){return uy(r,e)+fy(r,t)+dy(r,n)}function py(r,e){let t=1-r;return t*t*t*e}function my(r,e){let t=1-r;return 3*t*t*r*e}function gy(r,e){return 3*(1-r)*r*r*e}function vy(r,e){return r*r*r*e}function Jo(r,e,t,n,i){return py(r,e)+my(r,t)+gy(r,n)+vy(r,i)}var la=class extends ni{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,s.x,o.x,a.x),Jo(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends ni{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jo(e,i.x,s.x,o.x,a.x),Jo(e,i.y,s.y,o.y,a.y),Jo(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends ni{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ni{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends ni{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set($o(e,i.x,s.x,o.x),$o(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends ni{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set($o(e,i.x,s.x,o.x),$o(e,i.y,s.y,o.y),$o(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Op(a,l.x,c.x,h.x,u.x),Op(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}},qu=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:us,CubicBezierCurve:la,CubicBezierCurve3:lo,EllipseCurve:ao,LineCurve:ca,LineCurve3:Ql,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Gr,SplineCurve:ua}),ec=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fa=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ha(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new la(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new ao(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},co=class extends fa{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fa().fromJSON(i))}return this}};function yy(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Bm(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=My(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return da(s,o,t,a,l,c,0),o}function Bm(r,e,t,n,i){let s;if(i===Ny(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=kp(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=kp(o/n|0,r[o],r[o+1],s);return s&&ho(s,s.next)&&(ma(s),s=s.next),s}function fs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Ry(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?by(r,n,i,s):xy(r)){e.push(l.i,r.i,c.i),ma(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=_y(fs(r),e),da(r,e,t,n,i,s,2)):o===2&&wy(r,e,t,n,i,s):da(fs(r),e,t,n,i,s,1);break}}}function xy(r){let e=r.prev,t=r,n=r.next;if(Jt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&qo(i,a,s,l,o,c,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function by(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Jt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),v=Math.max(a,l,c),g=Math.max(h,u,d),m=Yu(f,p,e,t,n),x=Yu(v,g,e,t,n),w=r.prevZ,y=r.nextZ;for(;w&&w.z>=m&&y&&y.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&qo(a,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&qo(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&qo(a,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&qo(a,h,l,u,c,d,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _y(r,e){let t=r;do{let n=t.prev,i=t.next.next;!ho(n,i)&&km(n,t,t.next,i)&&pa(n,i)&&pa(i,n)&&(e.push(n.i,t.i,i.i),ma(t),ma(t.next),t=r=i),t=t.next}while(t!==r);return fs(t)}function wy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Iy(o,a)){let l=zm(o,a);o=fs(o,o.next),l=fs(l,l.next),da(o,e,t,n,i,s,0),da(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function My(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Bm(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Py(c))}i.sort(Sy);for(let s=0;s<i.length;s++)t=Ey(i[s],t);return t}function Sy(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Ey(r,e){let t=Ty(r,e);if(!t)return e;let n=zm(t,r);return fs(n,n.next),fs(t,t.next)}function Ty(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(ho(r,t))return t;do{if(ho(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Om(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);pa(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ay(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ay(r,e){return Jt(r.prev,r,e.prev)<0&&Jt(e.next,r,r.next)<0}function Ry(r,e,t,n){let i=r;do i.z===0&&(i.z=Yu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Cy(i)}function Cy(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Yu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Py(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Om(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function qo(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Om(r,e,t,n,i,s,o,a)}function Iy(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Ly(r,e)&&(pa(r,e)&&pa(e,r)&&Fy(r,e)&&(Jt(r.prev,r,e.prev)||Jt(r,e.prev,e))||ho(r,e)&&Jt(r.prev,r,r.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ho(r,e){return r.x===e.x&&r.y===e.y}function km(r,e,t,n){let i=Fl(Jt(r,e,t)),s=Fl(Jt(r,e,n)),o=Fl(Jt(t,n,r)),a=Fl(Jt(t,n,e));return!!(i!==s&&o!==a||i===0&&Ll(r,t,e)||s===0&&Ll(r,n,e)||o===0&&Ll(t,r,n)||a===0&&Ll(t,e,n))}function Ll(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Fl(r){return r>0?1:r<0?-1:0}function Ly(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function pa(r,e){return Jt(r.prev,r,r.next)<0?Jt(r,e,r.next)>=0&&Jt(r,r.prev,e)>=0:Jt(r,e,r.prev)<0||Jt(r,r.next,e)<0}function Fy(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function zm(r,e){let t=Zu(r.i,r.x,r.y),n=Zu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function kp(r,e,t,n){let i=Zu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ny(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Ku=class{static triangulate(e,t,n=2){return yy(e,t,n)}},qs=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];zp(e),Hp(n,e);let o=e.length;t.forEach(zp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Hp(n,t[l]);let a=Ku.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function zp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Hp(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ii=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let x=m*d-o;for(let w=0;w<c;w++){let y=w*u-s;p.push(y,-x,0),v.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let w=x+c*m,y=x+c*(m+1),M=x+1+c*(m+1),S=x+1+c*m;f.push(w,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ga=class r extends dt{constructor(e=new co([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Je(i,3)),this.setAttribute("normal",new Je(s,3)),this.setAttribute("uv",new Je(o,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;qs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];qs.isClockWise(x)===!0&&(p[g]=x.reverse())}let v=qs.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];i.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=v.length;g<m;g++){let x=v[g],w=x[0]+u,y=x[1]+u,M=x[2]+u;n.push(w,y,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Dy(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function Dy(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var En=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new b,d=new b,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let x=[],w=m/n,y=o+w*a,M=e*Math.cos(y),S=Math.sqrt(e*e-M*M),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let N=E/t,P=i+N*s;u.x=-S*Math.cos(P),u.y=M,u.z=S*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(N+_,1-w),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let w=h[m][x+1],y=h[m][x],M=h[m+1][x],S=h[m+1][x+1];(m!==0||o>0)&&f.push(w,y,S),(m!==n-1||l<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wr=class r extends dt{constructor(e=new Gr(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new b,l=new b,c=new xe,h=new b,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function v(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),x(),m()}function g(w){h=e.getPointAt(w/t,h);let y=o.normals[w],M=o.binormals[w];for(let S=0;S<=i;S++){let _=S/i*Math.PI*2,E=Math.sin(_),N=-Math.cos(_);l.x=N*y.x+E*M.x,l.y=N*y.y+E*M.y,l.z=N*y.z+E*M.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=t;w++)for(let y=1;y<=i;y++){let M=(i+1)*(w-1)+(y-1),S=(i+1)*w+(y-1),_=(i+1)*w+y,E=(i+1)*(w-1)+y;p.push(M,S,E),p.push(S,_,E)}}function x(){for(let w=0;w<=t;w++)for(let y=0;y<=i;y++)c.x=w/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new qu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ws(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Vp(i))i.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Vp(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function On(r){let e={};for(let t=0;t<r.length;t++){let n=ws(r[t]);for(let i in n)e[i]=n[i]}return e}function Vp(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Uy(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Df(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Hm={clone:ws,merge:On},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=Oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Uy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(i.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new b().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var uo=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Or(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Yo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function ky(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function zy(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:s=e,a=2*t-n;break;case Wu:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,l=2*n-t;break;case Wu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let M=0;M!==a;++M)s[M]=m*o[h+M]+x*o[c+M]+w*o[l+M]+y*o[u+M];return s}},rc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},sc=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends zi{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),v=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*v+o[l+g]*p;return s}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],g=o[l+p],m=f*d+p*2,x=u[m],w=u[m+1],y=e*d+p*2,M=h[y],S=h[y+1],_=Vy(n,t,x,M,i);s[p]=Vm(_,v,w,S,g)}return s}};function Vm(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Hy(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Vy(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Vm(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Hy(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Yn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Yo(e.settings)&&(n.settings={inTangents:Or(e.settings.inTangents,Array),outTangents:Or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ss:t=this.InterpolantFactoryMethodDiscrete;break;case os:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return os;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Yo(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Yo(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){vt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Rv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Yo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Xp(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=os;var hr=class extends Yn{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ss;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}};va.prototype.ValueTypeName="color";var ur=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}};ur.prototype.ValueTypeName="number";var ac=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)at.slerpFlat(s,0,o,c-a,o,c,l);return s}},fr=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends Yn{constructor(e,t,n){super(e,t,n)}};dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ss;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}};Xr.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],i=Mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Wy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Yn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=ky(l);l=Gp(l,1,h),c=Gp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ur(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ur;case"vector":case"vector2":case"vector3":case"vector4":return Xr;case"color":return va;case"quaternion":return fr;case"bool":case"boolean":return hr;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Wy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gy(r.type);if(r.times===void 0){let n=[],i=[];zy(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Yo(r.settings)&&(t.settings={inTangents:Or(r.settings.inTangents,Float32Array),outTangents:Or(r.settings.outTangents,Float32Array)}),t}var Bi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(qp(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!qp(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function qp(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lc=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new lc,Hi=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},$u=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Bi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(or[e]!==void 0){or[e].push({onLoad:t,onProgress:n,onError:i});return}or[e]=[],or[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=or[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:w,value:y})=>{if(w)m.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let S=0,_=h.length;S<_;S++){let E=h[S];E.onProgress&&E.onProgress(M)}m.enqueue(y),x()}},w=>{m.error(w)})}}});return new Response(g)}else throw new $u(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Bi.add(`file:${e}`,c);let h=or[e];delete or[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=or[e];if(h===void 0)throw this.manager.itemError(e),c;delete or[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vs=new WeakMap,cc=class extends Hi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Vs.get(o);u===void 0&&(u=[],Vs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=$s("img");function l(){h(),t&&t(this);let u=Vs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Vs.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),Bi.remove(`image:${e}`);let d=Vs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Vs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bi.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var xa=class extends Hi{constructor(e){super(e)}load(e,t,n,i){let s=new cn,o=new cc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ds=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ba=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bu=new $e,Yp=new b,Zp=new b,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nl=new b,Dl=new at,Di=new b,_a=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Dl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Dl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Nl,Dl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Dl,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ur=new b,Kp=new xe,$p=new xe,ln=class extends _a{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,$p),t.subVectors($p,Kp)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ju=class extends po{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wa=class extends ds{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ju=class extends po{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends ds{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pr=class extends _a{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qu=class extends po{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ou=new WeakMap,Sa=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ot("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ot("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Bi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Ou.has(o)===!0?(i&&i(Ou.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ou.set(l,c),Bi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Bi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=-90,Ws=1,mo=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Gs,Ws,e,t);i.layers=this.layers,this.add(i);let s=new ln(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new ln(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new ln(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let l=new ln(Gs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new ln(Gs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uf="\\[\\]\\.:\\/",Xy=new RegExp("["+Uf+"]","g"),Bf="[^"+Uf+"]",qy="[^"+Uf.replace("\\.","")+"]",Yy=/((?:WC+[\/:])*)/.source.replace("WC",Bf),Zy=/(WCOD+)?/.source.replace("WCOD",qy),Ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bf),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bf),Jy=new RegExp("^"+Yy+Zy+Ky+$y+"$"),jy=["material","materials","bones","map"],ef=class{constructor(e,t,n){let i=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xy,"")}static parseTrackName(e){let t=Jy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);jy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=ef;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FS=new Float32Array(1);var Jp=new $e,ps=class{constructor(e,t,n=0,i=1/0){this.ray=new zr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jp),this}intersectObject(e,t=!0,n=[]){return tf(e,this,n,t),n.sort(jp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)tf(e[i],this,n,t);return n.sort(jp),n}};function jp(r,e){return r.distance-e.distance}function tf(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)tf(s[o],e,t,!0)}}var Ea=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};var Br=new b,Ul=new $e,ku=new $e,Ta=class extends Ri{constructor(e){let t=Wm(e),n=new dt,i=[],s=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new Je(i,3)),n.setAttribute("color",new Je(s,3));let o=new Ai({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ye(255),l=new ye(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");ku.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(Ul.multiplyMatrices(ku,a.matrixWorld),Br.setFromMatrixPosition(Ul),i.setXYZ(o,Br.x,Br.y,Br.z),Ul.multiplyMatrices(ku,a.parent.matrixWorld),Br.setFromMatrixPosition(Ul),i.setXYZ(o+1,Br.x,Br.y,Br.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Wm(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...Wm(r.children[t]));return e}function Of(r,e,t,n){let i=Qy(n);switch(t){case wf:return r*e;case _o:return r*e/i.components*i.byteLength;case vc:return r*e/i.components*i.byteLength;case mi:return r*e*2/i.components*i.byteLength;case yc:return r*e*2/i.components*i.byteLength;case Mf:return r*e*3/i.components*i.byteLength;case In:return r*e*4/i.components*i.byteLength;case xc:return r*e*4/i.components*i.byteLength;case Ra:case Ca:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _c:case Mc:return Math.max(r,16)*Math.max(e,8)/4;case bc:case wc:return Math.max(r,8)*Math.max(e,8)/2;case Sc:case Ec:case Ac:case Rc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tc:case La:case Cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Yc:case Zc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Fa:case Kc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qy(r){switch(r){case Bn:case yf:return{byteLength:1,components:1};case bo:case xf:case xn:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ri:case pc:case si:return{byteLength:4,components:1};case bf:case _f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function f0(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function tx(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Yx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Qx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eb=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ib=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ub=`#if defined( USE_POINTS_UV )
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
#endif`,fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_NORMALMAP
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
#endif`,Eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ab=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,kb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,zb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vb=`#ifdef USE_SKINNING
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
#endif`,Gb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,Xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,x1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,w1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,C1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,F1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:rx,alphamap_pars_fragment:sx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:bx,color_fragment:_x,color_pars_fragment:wx,color_pars_vertex:Mx,color_vertex:Sx,common:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Fx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:Yx,envmap_vertex:Bx,fog_vertex:Ox,fog_pars_vertex:kx,fog_fragment:zx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Kx,lights_phong_fragment:$x,lights_phong_pars_fragment:Jx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:eb,lights_fragment_maps:tb,lights_fragment_end:nb,lightprobes_pars_fragment:ib,logdepthbuf_fragment:rb,logdepthbuf_pars_fragment:sb,logdepthbuf_pars_vertex:ob,logdepthbuf_vertex:ab,map_fragment:lb,map_pars_fragment:cb,map_particle_fragment:hb,map_particle_pars_fragment:ub,metalnessmap_fragment:fb,metalnessmap_pars_fragment:db,morphinstance_vertex:pb,morphcolor_vertex:mb,morphnormal_vertex:gb,morphtarget_pars_vertex:vb,morphtarget_vertex:yb,normal_fragment_begin:xb,normal_fragment_maps:bb,normal_pars_fragment:_b,normal_pars_vertex:wb,normal_vertex:Mb,normalmap_pars_fragment:Sb,clearcoat_normal_fragment_begin:Eb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Ab,iridescence_pars_fragment:Rb,opaque_fragment:Cb,packing:Pb,premultiplied_alpha_fragment:Ib,project_vertex:Lb,dithering_fragment:Fb,dithering_pars_fragment:Nb,roughnessmap_fragment:Db,roughnessmap_pars_fragment:Ub,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:Ob,shadowmap_vertex:kb,shadowmask_pars_fragment:zb,skinbase_vertex:Hb,skinning_pars_vertex:Vb,skinning_vertex:Gb,skinnormal_vertex:Wb,specularmap_fragment:Xb,specularmap_pars_fragment:qb,tonemapping_fragment:Yb,tonemapping_pars_fragment:Zb,transmission_fragment:Kb,transmission_pars_fragment:$b,uv_pars_fragment:Jb,uv_pars_vertex:jb,uv_vertex:Qb,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:r1,cube_vert:s1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:v1,meshlambert_frag:y1,meshmatcap_vert:x1,meshmatcap_frag:b1,meshnormal_vert:_1,meshnormal_frag:w1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:E1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:I1,shadow_frag:L1,sprite_vert:F1,sprite_frag:N1},ke={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Wi={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ye(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Wi.physical={uniforms:On([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var jc={r:0,b:0,g:0},D1=new $e,d0=new ht;d0.set(-1,0,0,0,1,0,0,0,1);function U1(r,e,t,n,i,s){let o=new ye(0),a=i===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let y=x.backgroundBlurriness>0;w=e.get(w,y)}return w}function p(x){let w=!1,y=f(x);y===null?g(o,a):y&&y.isColor&&(g(y,1),w=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(x,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new rt(new so(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ws(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(d0),c.material.toneMapped=Tt.getTransfer(y.colorSpace)!==kt,(h!==y||u!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new rt(new ii(2,2),new Xt({name:"BackgroundMaterial",uniforms:ws(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,w){x.getRGB(jc,Df(r)),t.buffers.color.setClear(jc.r,jc.g,jc.b,w,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,w=1){o.set(x),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:v,dispose:m}}function B1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(D,C,I,T,L){let A=!1,O=u(D,T,I,C);s!==O&&(s=O,c(s.object)),A=f(D,T,I,L),A&&p(D,T,I,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,y(D,C,I,T),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,C,I,T){let L=T.wireframe===!0,A=n[C.id];A===void 0&&(A={},n[C.id]=A);let O=D.isInstancedMesh===!0?D.id:0,V=A[O];V===void 0&&(V={},A[O]=V);let U=V[I.id];U===void 0&&(U={},V[I.id]=U);let k=U[L];return k===void 0&&(k=d(l()),U[L]=k),k}function d(D){let C=[],I=[],T=[];for(let L=0;L<t;L++)C[L]=0,I[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:T,object:D,attributes:{},index:null}}function f(D,C,I,T){let L=s.attributes,A=C.attributes,O=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let W=L[U],K=A[U];if(K===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;O++}return s.attributesNum!==O||s.index!==T}function p(D,C,I,T){let L={},A=C.attributes,O=0,V=I.getAttributes();for(let U in V)if(V[U].location>=0){let W=A[U];W===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));let K={};K.attribute=W,W&&W.data&&(K.data=W.data),L[U]=K,O++}s.attributes=L,s.attributesNum=O,s.index=T}function v(){let D=s.newAttributes;for(let C=0,I=D.length;C<I;C++)D[C]=0}function g(D){m(D,0)}function m(D,C){let I=s.newAttributes,T=s.enabledAttributes,L=s.attributeDivisors;I[D]=1,T[D]===0&&(r.enableVertexAttribArray(D),T[D]=1),L[D]!==C&&(r.vertexAttribDivisor(D,C),L[D]=C)}function x(){let D=s.newAttributes,C=s.enabledAttributes;for(let I=0,T=C.length;I<T;I++)C[I]!==D[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function w(D,C,I,T,L,A,O){O===!0?r.vertexAttribIPointer(D,C,I,L,A):r.vertexAttribPointer(D,C,I,T,L,A)}function y(D,C,I,T){v();let L=T.attributes,A=I.getAttributes(),O=C.defaultAttributeValues;for(let V in A){let U=A[V];if(U.location>=0){let k=L[V];if(k===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let W=k.normalized,K=k.itemSize,Z=e.get(k);if(Z===void 0)continue;let z=Z.buffer,J=Z.type,H=Z.bytesPerElement,ue=J===r.INT||J===r.UNSIGNED_INT||k.gpuType===pc;if(k.isInterleavedBufferAttribute){let ee=k.data,we=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ge=k.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let ce=0;ce<U.locationSize;ce++)m(U.location+ce,ee.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ce=0;ce<U.locationSize;ce++)g(U.location+ce);r.bindBuffer(r.ARRAY_BUFFER,z);for(let ce=0;ce<U.locationSize;ce++)w(U.location+ce,K/U.locationSize,J,W,we*H,(Ge+K/U.locationSize*ce)*H,ue)}else{if(k.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)m(U.location+ee,k.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ee=0;ee<U.locationSize;ee++)g(U.location+ee);r.bindBuffer(r.ARRAY_BUFFER,z);for(let ee=0;ee<U.locationSize;ee++)w(U.location+ee,K/U.locationSize,J,W,K*H,K/U.locationSize*ee*H,ue)}}else if(O!==void 0){let W=O[V];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(U.location,W);break;case 3:r.vertexAttrib3fv(U.location,W);break;case 4:r.vertexAttrib4fv(U.location,W);break;default:r.vertexAttrib1fv(U.location,W)}}}}x()}function M(){N();for(let D in n){let C=n[D];for(let I in C){let T=C[I];for(let L in T){let A=T[L];for(let O in A)h(A[O].object),delete A[O];delete T[L]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let C=n[D.id];for(let I in C){let T=C[I];for(let L in T){let A=T[L];for(let O in A)h(A[O].object),delete A[O];delete T[L]}}delete n[D.id]}function _(D){for(let C in n){let I=n[C];for(let T in I){let L=I[T];if(L[D.id]===void 0)continue;let A=L[D.id];for(let O in A)h(A[O].object),delete A[O];delete L[D.id]}}}function E(D){for(let C in n){let I=n[C],T=D.isInstancedMesh===!0?D.id:0,L=I[T];if(L!==void 0){for(let A in L){let O=L[A];for(let V in O)h(O[V].object),delete O[V];delete L[A]}delete I[T],Object.keys(I).length===0&&delete n[C]}}}function N(){P(),o=!0,s!==i&&(s=i,c(s.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function O1(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function k1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==In&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==si&&!E&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,maxSamples:M,samples:S}}function z1(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Dn,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let x=s?0:n,w=x*4,y=m.clippingState||null;l.value=y,y=h(p,d,w,f);for(let M=0;M!==w;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=f;w!==v;++w,y+=4)o.copy(u[w]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ba=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ra(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new so(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:gs});s.uniforms.tEquirect.value=t;let o=new rt(i,s),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=yn),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Xm=256,H1=3,V1=20,p0=256,m0=16,G1=3,W1=new b,X1=new ye,So=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new rt(new so(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=W1}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(X1));let g=new mo(n,i,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xm,If(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===yo?this._setSize(e.image.length===0?Xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qm(e,!1,!1),n=Math.log2(e)-H1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xs||e.mapping===yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ym()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=Y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/m0);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-G1)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(p0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function qm(r,e,t){return new Ba(r,{minFilter:pi,generateMipmaps:e,type:xn,colorSpace:Rn,depthBuffer:t})}function Oa(r,e,t){return new Xt({name:r,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Pn,blending:gs,depthTest:!1,depthWrite:!1})}function q1(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Y1(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z1(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ym(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zm(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function K1(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===uc||f===fc)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Ba(p.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===uc||f===fc,v=f===xs||f===yo;if(p||v){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new So(r)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new So(r)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===uc?d.mapping=xs:f===fc&&(d.mapping=yo),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function $1(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&rs("WebGLRenderer: "+n+" extension not supported."),i}}}function J1(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],r.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.array.length:g.array.length/3-1,w=g.count>=65535?ls:Ti,y=new w(Math.ceil(x/3)*6,1),M=y.array;if(v!==null){let _=v.array;m=v.version;for(let E=0,N=0;E<x;E+=3){let P=_[E+0],D=_[E+1],C=_[E+2];M[N++]=P,M[N++]=D,M[N++]=D,M[N++]=C,M[N++]=C,M[N++]=P}}else{m=g.version;for(let _=0,E=0;_<x;_+=3){let N=_+0,P=_+1,D=_+2;M[E++]=N,M[E++]=P,M[E++]=P,M[E++]=D,M[E++]=D,M[E++]=N}}y.version=m;let S=s.get(p);S&&e.remove(S),s.set(p,y)}function d(p){let v=s.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function j1(r,e,t){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function e_(r,e,t){let n=new WeakMap,i=new Nt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*u),_=new ea(S,y,M,u);_.type=si,_.needsUpdate=!0;let E=w*4;for(let P=0;P<u;P++){let D=g[P],C=m[P],I=x[P],T=y*M*4*P;for(let L=0;L<D.count;L++){let A=L*E;f===!0&&(i.fromBufferAttribute(D,L),S[T+A+0]=i.x,S[T+A+1]=i.y,S[T+A+2]=i.z,S[T+A+3]=0),p===!0&&(i.fromBufferAttribute(C,L),S[T+A+4]=i.x,S[T+A+5]=i.y,S[T+A+6]=i.z,S[T+A+7]=0),v===!0&&(i.fromBufferAttribute(I,L),S[T+A+8]=i.x,S[T+A+9]=i.y,S[T+A+10]=i.z,S[T+A+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new xe(y,M)},n.set(a,d),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function t_(r,e,t,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var n_={[hf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[df]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[Aa]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function i_(r,e,t,n,i,s){let o=new gn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new dt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new rt(h,u),f=new pr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,w=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let _=0;_<w.length;_++){let E=w[_];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let S=o.width,_=o.height;w.length>0&&a===null&&(a=new gn(S,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(S,_,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&w.some(N=>N.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Pi(S,_),s===!0&&(c.format=gr,c.type=_s)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let N=0;N<w.length;N++){let P=w[N];P.setSize&&P.setSize(S,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,S){if(g||M.toneMapping===Vi&&w.length===0)return!1;if(x=S,S!==null){let _=S.width,E=S.height;(o.width!==_||o.height!==E)&&this.setSize(_,E)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Vi,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,g=!0;let _=o,E=a;for(let N=0;N<w.length;N++){let P=w[N];P.enabled!==!1&&(P.render(M,E,_,S),P.needsSwap!==!1&&(_=E,E=E===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},Tt.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");let N=n_[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var g0=new cn,v0=new Pi(1,1),y0=new sa(1),x0=new ea,b0=new Zl,_0=new ra,Km=[],$m=[],Jm=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function Eo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Km[i];if(s===void 0&&(s=new Float32Array(i),Km[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function bn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function _n(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function th(r,e){let t=$m[e];t===void 0&&(t=new Int32Array(e),$m[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function r_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function s_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;r.uniform2fv(this.addr,e),_n(t,e)}}function o_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;r.uniform3fv(this.addr,e),_n(t,e)}}function a_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;r.uniform4fv(this.addr,e),_n(t,e)}}function l_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(bn(t,n))return;Qm.set(n),r.uniformMatrix2fv(this.addr,!1,Qm),_n(t,n)}}function c_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(bn(t,n))return;jm.set(n),r.uniformMatrix3fv(this.addr,!1,jm),_n(t,n)}}function h_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(bn(t,n))return;Jm.set(n),r.uniformMatrix4fv(this.addr,!1,Jm),_n(t,n)}}function u_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function f_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;r.uniform2iv(this.addr,e),_n(t,e)}}function d_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;r.uniform3iv(this.addr,e),_n(t,e)}}function p_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;r.uniform4iv(this.addr,e),_n(t,e)}}function m_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function g_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;r.uniform2uiv(this.addr,e),_n(t,e)}}function v_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;r.uniform3uiv(this.addr,e),_n(t,e)}}function y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;r.uniform4uiv(this.addr,e),_n(t,e)}}function nh(r){return r.version===0&&(r.compareFunction=Af,r.needsUpdate=!0),r}function x_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=nh(v0):s=g0,t.setTexture2D(e||s,i)}function b_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||b0,i)}function __(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=nh(y0):s=_0,t.setTextureCube(e||s,i)}function w_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||x0,i)}function M_(r){switch(r){case 5126:return r_;case 35664:return s_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return w_}}function S_(r,e){r.uniform1fv(this.addr,e)}function E_(r,e){let t=Eo(e,this.size,2);r.uniform2fv(this.addr,t)}function T_(r,e){let t=Eo(e,this.size,3);r.uniform3fv(this.addr,t)}function A_(r,e){let t=Eo(e,this.size,4);r.uniform4fv(this.addr,t)}function R_(r,e){let t=Eo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function C_(r,e){let t=Eo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function P_(r,e){let t=Eo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function I_(r,e){r.uniform1iv(this.addr,e)}function L_(r,e){r.uniform2iv(this.addr,e)}function F_(r,e){r.uniform3iv(this.addr,e)}function N_(r,e){r.uniform4iv(this.addr,e)}function D_(r,e){r.uniform1uiv(this.addr,e)}function U_(r,e){r.uniform2uiv(this.addr,e)}function B_(r,e){r.uniform3uiv(this.addr,e)}function O_(r,e){r.uniform4uiv(this.addr,e)}function k_(r,e,t){let n=this.cache,i=e.length,s=th(t,i);bn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=nh(v0):o=g0;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function z_(r,e,t){let n=this.cache,i=e.length,s=th(t,i);bn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||b0,s[o])}function H_(r,e,t){let n=this.cache,i=e.length,s=th(t,i);bn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=nh(y0):o=_0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function V_(r,e,t){let n=this.cache,i=e.length,s=th(t,i);bn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||x0,s[o])}function G_(r){switch(r){case 5126:return S_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return F_;case 35669:case 35673:return N_;case 5125:return D_;case 36294:return U_;case 36295:return B_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}var Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},Vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},Gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},kf=/(\w+)(\])?(\[|\.)?/g;function e0(r,e){r.seq.push(e),r.map[e.id]=e}function W_(r,e,t){let n=r.name,i=n.length;for(kf.lastIndex=0;;){let s=kf.exec(n),o=kf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){e0(t,c===void 0?new Hf(a,r,e):new Vf(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Gf(a),e0(t,u)),t=u}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);W_(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function t0(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var X_=37297,q_=0;function Y_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var n0=new ht;function Z_(r){Tt._getMatrix(n0,Tt.workingColorSpace,r);let e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(r)){case jo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function i0(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Y_(r.getShaderSource(e),a)}else return s}function K_(r,e){let t=Z_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $_={[hf]:"Linear",[uf]:"Reinhard",[ff]:"Cineon",[df]:"ACESFilmic",[mf]:"AgX",[Aa]:"Neutral",[pf]:"Custom"};function J_(r,e){let t=$_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new b;function j_(){Tt.getLuminanceCoefficients(Qc);let r=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function ew(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tw(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ua(r){return r!==""}function r0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(r){return r.replace(nw,iw)}function iw(r,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wf(t)}var rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(r){return r.replace(rw,sw)}function sw(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function a0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ow={[ms]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function aw(r){return ow[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lw={[yo]:"ENVMAP_MODE_REFRACTION"};function cw(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":lw[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hw={[cf]:"ENVMAP_BLENDING_MULTIPLY",[bm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};function uw(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":hw[r.combine]||"ENVMAP_BLENDING_NONE"}function fw(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=aw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cw(t),u=uw(t),d=Q_(t),f=ew(s),p=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ua).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(v=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),g=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?St.tonemapping_pars_fragment:"",t.toneMapping!==Vi?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),o=Wf(o),o=r0(o,t),o=s0(o,t),a=Wf(a),a=r0(a,t),a=s0(a,t),o=o0(o),a=o0(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+o,w=m+g+a,y=t0(i,i.VERTEX_SHADER,x),M=t0(i,i.FRAGMENT_SHADER,w);i.attachShader(p,y),i.attachShader(p,M),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(P){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",C=i.getShaderInfoLog(y)||"",I=i.getShaderInfoLog(M)||"",T=D.trim(),L=C.trim(),A=I.trim(),O=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,M);else{let U=i0(i,y,"vertex"),k=i0(i,M,"fragment");vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+U+`
`+k)}else T!==""?ot("WebGLProgram: Program Info Log:",T):(L===""||A==="")&&(V=!1);V&&(P.diagnostics={runnable:O,programLog:T,vertexShader:{log:L,prefix:v},fragmentShader:{log:A,prefix:g}})}i.deleteShader(y),i.deleteShader(M),_=new Mo(i,p),E=tw(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(p,X_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var dw=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qf(e),t.set(e,n)),n}},qf=class{constructor(e){this.id=dw++,this.code=e,this.usedTimes=0}};function pw(r){return r===mi||r===La||r===Fa}function mw(r,e,t,n,i,s){let o=new Qs,a=new Xf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,N,P,D,C){let I=P.fog,T=D.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,A=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||L,A),V=d[_.type],U=n.precision;_.precision!==null&&(U=n.getMaxPrecision(_.precision),U!==_.precision&&ot("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));let k=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,W=k!==void 0?k.length:0,K=0;T.morphAttributes.position!==void 0&&(K=1),T.morphAttributes.normal!==void 0&&(K=2),T.morphAttributes.color!==void 0&&(K=3);let Z,z,J,H;if(V){let be=Wi[V];Z=be.vertexShader,z=be.fragmentShader}else{Z=_.vertexShader,z=_.fragmentShader;let be=a.getVertexShaderStage(_),Dt=a.getFragmentShaderStage(_);a.update(_,be,Dt),J=be.id,H=Dt.id}let ue=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),we=D.isInstancedMesh===!0,Ge=D.isBatchedMesh===!0,ce=!!_.map,_e=!!_.matcap,We=!!O,Ue=We&&O.isPMREMTexture===!0,wt=!!_.aoMap,et=!!_.lightMap,st=!!_.bumpMap&&_.wireframe===!1,Be=!!_.normalMap,pe=!!_.displacementMap,lt=!!_.emissiveMap,fe=!!_.metalnessMap,Xe=!!_.roughnessMap,ct=_.anisotropy>0,Y=_.clearcoat>0,yt=_.diffuseRoughness>0,gt=_.dispersion>0,ie=_.retroreflectivity>0,oe=_.iridescence>0,ft=_.sheen>0,Fe=_.transmission>0,qe=ct&&!!_.anisotropyMap,B=Y&&!!_.clearcoatMap,R=Y&&!!_.clearcoatNormalMap,$=Y&&!!_.clearcoatRoughnessMap,ge=yt&&!!_.diffuseRoughnessMap,de=oe&&!!_.iridescenceMap,Se=oe&&!!_.iridescenceThicknessMap,Le=ft&&!!_.sheenColorMap,se=ft&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Pe=!!_.specularColorMap,G=!!_.specularIntensityMap,ne=Fe&&!!_.transmissionMap,re=Fe&&!!_.thicknessMap,Ee=!!_.gradientMap,Me=!!_.alphaMap,Re=_.alphaTest>0,tt=!!_.alphaHash,_t=!!_.extensions,ve=Vi;_.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ve=r.toneMapping);let nt=Ue?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,bt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:z,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:Ge,batchingColor:Ge&&D._colorsTexture!==null,instancing:we,instancingColor:we&&D.instanceColor!==null,instancingMorph:we&&D.morphTexture!==null,outputColorSpace:ue===null?r.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ce,matcap:_e,envMap:We,envMapMode:We&&O.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?nt.length-1:null,envMapSize:Ue?nt[0].width:null,aoMap:wt,lightMap:et,bumpMap:st,normalMap:Be,displacementMap:pe,emissiveMap:lt,normalMapObjectSpace:Be&&_.normalMapType===Em,normalMapTangentSpace:Be&&_.normalMapType===$c,packedNormalMap:Be&&_.normalMapType===$c&&pw(_.normalMap.format),metalnessMap:fe,roughnessMap:Xe,anisotropy:ct,anisotropyMap:qe,clearcoat:Y,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:yt,diffuseRoughnessMap:ge,dispersion:gt,retroreflection:ie,iridescence:oe,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:ft,sheenColorMap:Le,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Pe,specularIntensityMap:G,transmission:Fe,transmissionMap:ne,thicknessMap:re,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===vo&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Re,alphaHash:tt,combine:_.combine,mapUv:ce&&f(_.map.channel),aoMapUv:wt&&f(_.aoMap.channel),lightMapUv:et&&f(_.lightMap.channel),bumpMapUv:st&&f(_.bumpMap.channel),normalMapUv:Be&&f(_.normalMap.channel),displacementMapUv:pe&&f(_.displacementMap.channel),emissiveMapUv:lt&&f(_.emissiveMap.channel),metalnessMapUv:fe&&f(_.metalnessMap.channel),roughnessMapUv:Xe&&f(_.roughnessMap.channel),anisotropyMapUv:qe&&f(_.anisotropyMap.channel),clearcoatMapUv:B&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:ae&&f(_.specularMap.channel),specularColorMapUv:Pe&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:ne&&f(_.transmissionMap.channel),thicknessMapUv:re&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Be||ct),vertexNormals:!!T.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!T.attributes.uv&&(ce||Me),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||T.attributes.normal===void 0&&Be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:C.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&N.length>0,shadowMapType:r.shadowMap.type,toneMapping:ve,decodeVideoTexture:ce&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_t&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&_.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(r.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let E=d[_.type],N;if(E){let P=Wi[E];N=Hm.clone(P.uniforms)}else N=_.uniforms;return N}function w(_,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new fw(r,E,_,i),c.push(N),h.set(E,N)),N}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function gw(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function vw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function l0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function c0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,v,g,m){let x=r[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},r[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=o(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let w=a(d,f,p,v,g,m);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):t.push(w)}function c(d,f,p,v,g,m){let x=a(d,f,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||vw),n.length>1&&n.sort(f||l0),i.length>1&&i.sort(f||l0)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function yw(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new c0,r.set(n,[o])):i>=s.length?(o=new c0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function xw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new ye};break;case"SpotLight":t={position:new b,direction:new b,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new b,halfWidth:new b,halfHeight:new b};break}return r[e.id]=t,t}}}function bw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var _w=0;function ww(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Mw(r){let e=new xw,t=bw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new b);let i=new b,s=new $e,o=new $e;function a(c){let h=0,u=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,w=0,y=0,M=0,S=0,_=0,E=0,N=0,P=0;c.sort(ww);for(let C=0,I=c.length;C<I;C++){let T=c[C],L=T.color,A=T.intensity,O=T.distance,V=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===mi?V=T.shadow.map.texture:V=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=L.r*A,u+=L.g*A,d+=L.b*A;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],A);P++}else if(T.isSunLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,W=t.get(T);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=V;let K=k.getViewportCount();for(let Z=0;Z<K;Z++)n.sunShadowMatrix[v+Z]=k.getMatrix(Z),n.sunShadowCascade[v+Z]=k._cascadeData[Z];v+=K,p++}n.sun[f]=U,f++}else if(T.isDirectionalLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,W=t.get(T);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=T.shadow.matrix,M++}n.directional[g]=U,g++}else if(T.isSpotLight){let U=e.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(L).multiplyScalar(A),U.distance=O,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[x]=U;let k=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,k.updateMatrices(T),T.castShadow&&N++),n.spotLightMatrix[x]=k.matrix,T.castShadow){let W=t.get(T);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=V,_++}x++}else if(T.isRectAreaLight){let U=e.get(T);U.color.copy(L).multiplyScalar(A),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[w]=U,w++}else if(T.isPointLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let k=T.shadow,W=t.get(T);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=U,m++}else if(T.isHemisphereLight){let U=e.get(T);U.skyColor.copy(T.color).multiplyScalar(A),U.groundColor.copy(T.groundColor).multiplyScalar(A),n.hemi[y]=U,y++}}w>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==w||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-N,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=x,D.rectAreaLength=w,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=P,n.version=_w++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let y=c[x];if(y.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function h0(r){let e=new Mw(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Sw(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new h0(r),e.set(i,[a])):s>=o.length?(a=new h0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Aw=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],Rw=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],u0=new $e,Da=new b,zf=new b;function Cw(r,e,t){let n=new Vr,i=new xe,s=new xe,o=new Nt,a=new uo,l=new nc,c={},h=t.maxTextureSize,u={[di]:Pn,[Pn]:di,[Lt]:Lt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Ew,fragmentShader:Tw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let m=this.type;this.render=function(S,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===tm&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let N=r.getRenderTarget(),P=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),C=r.state;C.setBlending(gs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(L=>L.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,L=S.length;T<L;T++){let A=S[T],O=A.shadow;if(O===void 0){ot("WebGLShadowMap:",A,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let V=O.getFrameExtents();i.multiply(V),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/V.x),i.x=s.x*V.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/V.y),i.y=s.y*V.y,O.mapSize.y=s.y));let U=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===go){if(A.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(i.x,i.y,{format:mi,type:xn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),O.map.texture.name=A.name+".shadowMap",O.map.depthTexture=new Pi(i.x,i.y,si),O.map.depthTexture.name=A.name+".shadowMapDepth",O.map.depthTexture.format=lr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt}else A.isPointLight?(O.map=new Ba(i.x),O.map.depthTexture=new sa(i.x,ri)):(O.map=new gn(i.x,i.y),O.map.depthTexture=new Pi(i.x,i.y,ri)),O.map.depthTexture.name=A.name+".shadowMap",O.map.depthTexture.format=lr,this.type===ms?(O.map.depthTexture.compareFunction=U?Tf:Ef,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let k=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();A.isPointLight!==!0&&O.updateMatrices(A,E);let W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let K=0;K<k;K++){let Z=O.getCamera(K);if(A.isPointLight){let z=O.camera,J=O.matrix,H=A.distance||z.far;H!==z.far&&(z.far=H,z.updateProjectionMatrix()),Da.setFromMatrixPosition(A.matrixWorld),z.position.copy(Da),zf.copy(z.position),zf.add(Aw[K]),z.up.copy(Rw[K]),z.lookAt(zf),z.updateMatrixWorld(),J.makeTranslation(-Da.x,-Da.y,-Da.z),u0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(u0,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,K),r.clear();else{K===0&&(r.setRenderTarget(O.map),r.clear());let z=O.getViewport(K);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),C.viewport(o)}n=O.getFrustum(K),y(_,E,Z,A,W,this.type)}O.isPointLightShadow!==!0&&this.type===go&&x(O,E),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(N,P,D)};function x(S,_){let E=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(i.x,i.y,{format:mi,type:xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(_,null,E,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(_,null,E,f,v,null)}function w(S,_,E,N){let P=null,D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=E.isPointLight===!0?l:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=P.uuid,I=_.uuid,T=c[C];T===void 0&&(T={},c[C]=T);let L=T[I];L===void 0&&(L=P.clone(),T[I]=L,_.addEventListener("dispose",M)),P=L}if(P.visible=_.visible,P.wireframe=_.wireframe,N===go?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:u[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=r.properties.get(P);C.light=E}return P}function y(S,_,E,N,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===go)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let T=e.update(S),L=S.material;if(Array.isArray(L)){let A=T.groups;for(let O=0,V=A.length;O<V;O++){let U=A[O],k=L[U.materialIndex];if(k&&k.visible){let W=w(S,k,N,D);S.onBeforeShadow(r,S,_,E,T,W,U),r.renderBufferDirect(E,null,T,W,S,U),S.onAfterShadow(r,S,_,E,T,W,U)}}}else if(L.visible){let A=w(S,L,N,D);S.onBeforeShadow(r,S,_,E,T,A,null),r.renderBufferDirect(E,null,T,A,S,null),S.onAfterShadow(r,S,_,E,T,A,null)}}let I=S.children;for(let T=0,L=I.length;T<L;T++)y(I[T],_,E,N,P,D)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let N=c[E],P=S.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Pw(r,e){function t(){let G=!1,ne=new Nt,re=null,Ee=new Nt(0,0,0,0);return{setMask:function(Me){re!==Me&&!G&&(r.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){G=Me},setClear:function(Me,Re,tt,_t,ve){ve===!0&&(Me*=_t,Re*=_t,tt*=_t),ne.set(Me,Re,tt,_t),Ee.equals(ne)===!1&&(r.clearColor(Me,Re,tt,_t),Ee.copy(ne))},reset:function(){G=!1,re=null,Ee.set(-1,0,0,0)}}}function n(){let G=!1,ne=!1,re=null,Ee=null,Me=null;return{setReversed:function(Re){if(ne!==Re){let tt=e.get("EXT_clip_control");Re?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ne=Re;let _t=Me;Me=null,this.setClear(_t)}},getReversed:function(){return ne},setTest:function(Re){Re?ee(r.DEPTH_TEST):we(r.DEPTH_TEST)},setMask:function(Re){re!==Re&&!G&&(r.depthMask(Re),re=Re)},setFunc:function(Re){if(ne&&(Re=Dm[Re]),Ee!==Re){switch(Re){case kl:r.depthFunc(r.NEVER);break;case zl:r.depthFunc(r.ALWAYS);break;case Hl:r.depthFunc(r.LESS);break;case Ys:r.depthFunc(r.LEQUAL);break;case Vl:r.depthFunc(r.EQUAL);break;case Gl:r.depthFunc(r.GEQUAL);break;case Wl:r.depthFunc(r.GREATER);break;case Xl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ee=Re}},setLocked:function(Re){G=Re},setClear:function(Re){Me!==Re&&(Me=Re,ne&&(Re=1-Re),r.clearDepth(Re))},reset:function(){G=!1,re=null,Ee=null,Me=null,ne=!1}}}function i(){let G=!1,ne=null,re=null,Ee=null,Me=null,Re=null,tt=null,_t=null,ve=null;return{setTest:function(nt){G||(nt?ee(r.STENCIL_TEST):we(r.STENCIL_TEST))},setMask:function(nt){ne!==nt&&!G&&(r.stencilMask(nt),ne=nt)},setFunc:function(nt,bt,be){(re!==nt||Ee!==bt||Me!==be)&&(r.stencilFunc(nt,bt,be),re=nt,Ee=bt,Me=be)},setOp:function(nt,bt,be){(Re!==nt||tt!==bt||_t!==be)&&(r.stencilOp(nt,bt,be),Re=nt,tt=bt,_t=be)},setLocked:function(nt){G=nt},setClear:function(nt){ve!==nt&&(r.clearStencil(nt),ve=nt)},reset:function(){G=!1,ne=null,re=null,Ee=null,Me=null,Re=null,tt=null,_t=null,ve=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,w=null,y=null,M=null,S=null,_=null,E=new ye(0,0,0),N=0,P=!1,D=null,C=null,I=null,T=null,L=null,A=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=V>=2);let k=null,W={},K=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),z=new Nt().fromArray(K),J=new Nt().fromArray(Z);function H(G,ne,re,Ee){let Me=new Uint8Array(4),Re=r.createTexture();r.bindTexture(G,Re),r.texParameteri(G,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(G,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let tt=0;tt<re;tt++)G===r.TEXTURE_3D||G===r.TEXTURE_2D_ARRAY?r.texImage3D(ne,0,r.RGBA,1,1,Ee,0,r.RGBA,r.UNSIGNED_BYTE,Me):r.texImage2D(ne+tt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Me);return Re}let ue={};ue[r.TEXTURE_2D]=H(r.TEXTURE_2D,r.TEXTURE_2D,1),ue[r.TEXTURE_CUBE_MAP]=H(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[r.TEXTURE_2D_ARRAY]=H(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ue[r.TEXTURE_3D]=H(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(r.DEPTH_TEST),o.setFunc(Ys),st(!1),Be(rf),ee(r.CULL_FACE),wt(gs);function ee(G){h[G]!==!0&&(r.enable(G),h[G]=!0)}function we(G){h[G]!==!1&&(r.disable(G),h[G]=!1)}function Ge(G,ne){return d[G]!==ne?(r.bindFramebuffer(G,ne),d[G]=ne,G===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ne),G===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ne),!0):!1}function ce(G,ne){let re=p,Ee=!1;if(G){re=f.get(ne),re===void 0&&(re=[],f.set(ne,re));let Me=G.textures;if(re.length!==Me.length||re[0]!==r.COLOR_ATTACHMENT0){for(let Re=0,tt=Me.length;Re<tt;Re++)re[Re]=r.COLOR_ATTACHMENT0+Re;re.length=Me.length,Ee=!0}}else re[0]!==r.BACK&&(re[0]=r.BACK,Ee=!0);Ee&&r.drawBuffers(re)}function _e(G){return v!==G?(r.useProgram(G),v=G,!0):!1}let We={[ys]:r.FUNC_ADD,[im]:r.FUNC_SUBTRACT,[rm]:r.FUNC_REVERSE_SUBTRACT};We[sm]=r.MIN,We[om]=r.MAX;let Ue={[am]:r.ZERO,[lm]:r.ONE,[cm]:r.SRC_COLOR,[af]:r.SRC_ALPHA,[mm]:r.SRC_ALPHA_SATURATE,[dm]:r.DST_COLOR,[um]:r.DST_ALPHA,[hm]:r.ONE_MINUS_SRC_COLOR,[lf]:r.ONE_MINUS_SRC_ALPHA,[pm]:r.ONE_MINUS_DST_COLOR,[fm]:r.ONE_MINUS_DST_ALPHA,[gm]:r.CONSTANT_COLOR,[vm]:r.ONE_MINUS_CONSTANT_COLOR,[ym]:r.CONSTANT_ALPHA,[xm]:r.ONE_MINUS_CONSTANT_ALPHA};function wt(G,ne,re,Ee,Me,Re,tt,_t,ve,nt){if(G===gs){g===!0&&(we(r.BLEND),g=!1);return}if(g===!1&&(ee(r.BLEND),g=!0),G!==nm){if(G!==m||nt!==P){if((x!==ys||M!==ys)&&(r.blendEquation(r.FUNC_ADD),x=ys,M=ys),nt)switch(G){case vo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vs:r.blendFunc(r.ONE,r.ONE);break;case sf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case of:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:vt("WebGLState: Invalid blending: ",G);break}else switch(G){case vo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case sf:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",G);break}w=null,y=null,S=null,_=null,E.set(0,0,0),N=0,m=G,P=nt}return}Me=Me||ne,Re=Re||re,tt=tt||Ee,(ne!==x||Me!==M)&&(r.blendEquationSeparate(We[ne],We[Me]),x=ne,M=Me),(re!==w||Ee!==y||Re!==S||tt!==_)&&(r.blendFuncSeparate(Ue[re],Ue[Ee],Ue[Re],Ue[tt]),w=re,y=Ee,S=Re,_=tt),(_t.equals(E)===!1||ve!==N)&&(r.blendColor(_t.r,_t.g,_t.b,ve),E.copy(_t),N=ve),m=G,P=!1}function et(G,ne){G.side===Lt?we(r.CULL_FACE):ee(r.CULL_FACE);let re=G.side===Pn;ne&&(re=!re),st(re),G.blending===vo&&G.transparent===!1?wt(gs):wt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Ee=G.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),lt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ee(r.SAMPLE_ALPHA_TO_COVERAGE):we(r.SAMPLE_ALPHA_TO_COVERAGE)}function st(G){D!==G&&(G?r.frontFace(r.CW):r.frontFace(r.CCW),D=G)}function Be(G){G!==Qp?(ee(r.CULL_FACE),G!==C&&(G===rf?r.cullFace(r.BACK):G===em?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):we(r.CULL_FACE),C=G}function pe(G){G!==I&&(O&&r.lineWidth(G),I=G)}function lt(G,ne,re){G?(ee(r.POLYGON_OFFSET_FILL),(T!==ne||L!==re)&&(T=ne,L=re,o.getReversed()&&(ne=-ne,re=-re),r.polygonOffset(ne,re))):we(r.POLYGON_OFFSET_FILL)}function fe(G){G?ee(r.SCISSOR_TEST):we(r.SCISSOR_TEST)}function Xe(G){G===void 0&&(G=r.TEXTURE0+A-1),k!==G&&(r.activeTexture(G),k=G)}function ct(G,ne,re){re===void 0&&(k===null?re=r.TEXTURE0+A-1:re=k);let Ee=W[re];Ee===void 0&&(Ee={type:void 0,texture:void 0},W[re]=Ee),(Ee.type!==G||Ee.texture!==ne)&&(k!==re&&(r.activeTexture(re),k=re),r.bindTexture(G,ne||ue[G]),Ee.type=G,Ee.texture=ne)}function Y(){let G=W[k];G!==void 0&&G.type!==void 0&&(r.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function yt(){try{r.compressedTexImage2D(...arguments)}catch(G){vt("WebGLState:",G)}}function gt(){try{r.compressedTexImage3D(...arguments)}catch(G){vt("WebGLState:",G)}}function ie(){try{r.texSubImage2D(...arguments)}catch(G){vt("WebGLState:",G)}}function oe(){try{r.texSubImage3D(...arguments)}catch(G){vt("WebGLState:",G)}}function ft(){try{r.compressedTexSubImage2D(...arguments)}catch(G){vt("WebGLState:",G)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(G){vt("WebGLState:",G)}}function qe(){try{r.texStorage2D(...arguments)}catch(G){vt("WebGLState:",G)}}function B(){try{r.texStorage3D(...arguments)}catch(G){vt("WebGLState:",G)}}function R(){try{r.texImage2D(...arguments)}catch(G){vt("WebGLState:",G)}}function $(){try{r.texImage3D(...arguments)}catch(G){vt("WebGLState:",G)}}function ge(G){return u[G]!==void 0?u[G]:r.getParameter(G)}function de(G,ne){u[G]!==ne&&(r.pixelStorei(G,ne),u[G]=ne)}function Se(G){z.equals(G)===!1&&(r.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function Le(G){J.equals(G)===!1&&(r.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function se(G,ne){let re=c.get(ne);re===void 0&&(re=new WeakMap,c.set(ne,re));let Ee=re.get(G);Ee===void 0&&(Ee=r.getUniformBlockIndex(ne,G.name),r.uniformBlockBinding(ne,Ee,Ee),re.set(G,Ee))}function ae(G,ne,re){let Me=c.get(ne).get(G);l[Me]!==re&&(r.bindBufferBase(r.UNIFORM_BUFFER,Me,re),l[Me]=re)}function Pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,W={},d={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,w=null,y=null,M=null,S=null,_=null,E=new ye(0,0,0),N=0,P=!1,D=null,C=null,I=null,T=null,L=null,z.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:we,bindFramebuffer:Ge,drawBuffers:ce,useProgram:_e,setBlending:wt,setMaterial:et,setFlipSided:st,setCullFace:Be,setLineWidth:pe,setPolygonOffset:lt,setScissorTest:fe,activeTexture:Xe,bindTexture:ct,unbindTexture:Y,compressedTexImage2D:yt,compressedTexImage3D:gt,texImage2D:R,texImage3D:$,pixelStorei:de,getParameter:ge,updateUBOMapping:se,uniformBlockBinding:ae,texStorage2D:qe,texStorage3D:B,texSubImage2D:ie,texSubImage3D:oe,compressedTexSubImage2D:ft,compressedTexSubImage3D:Fe,scissor:Se,viewport:Le,reset:Pe}}function Iw(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,R){return g?new OffscreenCanvas(B,R):$s("canvas")}function x(B,R,$){let ge=1,de=qe(B);if((de.width>$||de.height>$)&&(ge=$/Math.max(de.width,de.height)),ge<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Se=Math.floor(ge*de.width),Le=Math.floor(ge*de.height);d===void 0&&(d=m(Se,Le));let se=R?m(Se,Le):d;return se.width=Se,se.height=Le,se.getContext("2d").drawImage(B,0,0,Se,Le),ot("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Se+"x"+Le+")."),se}else return"data"in B&&ot("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),B;return B}function w(B){return B.generateMipmaps}function y(B){r.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(B,R,$,ge,de,Se=!1){if(B!==null){if(r[B]!==void 0)return r[B];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Le;ge&&(Le=e.get("EXT_texture_norm16"),Le||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=R;if(R===r.RED&&($===r.FLOAT&&(se=r.R32F),$===r.HALF_FLOAT&&(se=r.R16F),$===r.UNSIGNED_BYTE&&(se=r.R8),$===r.UNSIGNED_SHORT&&Le&&(se=Le.R16_EXT),$===r.SHORT&&Le&&(se=Le.R16_SNORM_EXT)),R===r.RED_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.R8UI),$===r.UNSIGNED_SHORT&&(se=r.R16UI),$===r.UNSIGNED_INT&&(se=r.R32UI),$===r.BYTE&&(se=r.R8I),$===r.SHORT&&(se=r.R16I),$===r.INT&&(se=r.R32I)),R===r.RG&&($===r.FLOAT&&(se=r.RG32F),$===r.HALF_FLOAT&&(se=r.RG16F),$===r.UNSIGNED_BYTE&&(se=r.RG8),$===r.UNSIGNED_SHORT&&Le&&(se=Le.RG16_EXT),$===r.SHORT&&Le&&(se=Le.RG16_SNORM_EXT)),R===r.RG_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RG8UI),$===r.UNSIGNED_SHORT&&(se=r.RG16UI),$===r.UNSIGNED_INT&&(se=r.RG32UI),$===r.BYTE&&(se=r.RG8I),$===r.SHORT&&(se=r.RG16I),$===r.INT&&(se=r.RG32I)),R===r.RGB_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RGB8UI),$===r.UNSIGNED_SHORT&&(se=r.RGB16UI),$===r.UNSIGNED_INT&&(se=r.RGB32UI),$===r.BYTE&&(se=r.RGB8I),$===r.SHORT&&(se=r.RGB16I),$===r.INT&&(se=r.RGB32I)),R===r.RGBA_INTEGER&&($===r.UNSIGNED_BYTE&&(se=r.RGBA8UI),$===r.UNSIGNED_SHORT&&(se=r.RGBA16UI),$===r.UNSIGNED_INT&&(se=r.RGBA32UI),$===r.BYTE&&(se=r.RGBA8I),$===r.SHORT&&(se=r.RGBA16I),$===r.INT&&(se=r.RGBA32I)),R===r.RGB&&($===r.UNSIGNED_SHORT&&Le&&(se=Le.RGB16_EXT),$===r.SHORT&&Le&&(se=Le.RGB16_SNORM_EXT),$===r.UNSIGNED_INT_5_9_9_9_REV&&(se=r.RGB9_E5),$===r.UNSIGNED_INT_10F_11F_11F_REV&&(se=r.R11F_G11F_B10F)),R===r.RGBA){let ae=Se?jo:Tt.getTransfer(de);$===r.FLOAT&&(se=r.RGBA32F),$===r.HALF_FLOAT&&(se=r.RGBA16F),$===r.UNSIGNED_BYTE&&(se=ae===kt?r.SRGB8_ALPHA8:r.RGBA8),$===r.UNSIGNED_SHORT&&Le&&(se=Le.RGBA16_EXT),$===r.SHORT&&Le&&(se=Le.RGBA16_SNORM_EXT),$===r.UNSIGNED_SHORT_4_4_4_4&&(se=r.RGBA4),$===r.UNSIGNED_SHORT_5_5_5_1&&(se=r.RGB5_A1)}return(se===r.R16F||se===r.R32F||se===r.RG16F||se===r.RG32F||se===r.RGBA16F||se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(B,R){let $;return B?R===null||R===ri||R===_s?$=r.DEPTH24_STENCIL8:R===si?$=r.DEPTH32F_STENCIL8:R===bo&&($=r.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ri||R===_s?$=r.DEPTH_COMPONENT24:R===si?$=r.DEPTH_COMPONENT32F:R===bo&&($=r.DEPTH_COMPONENT16),$}function E(B,R){return w(B)===!0||B.isFramebufferTexture&&B.minFilter!==Zt&&B.minFilter!==yn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function N(B){let R=new WeakRef(B);n.get(B).__ref=R,p.add(R),v.register(B,R,R)}function P(B){let R=n.get(B).__ref;R!==void 0&&(p.delete(R),v.unregister(R))}function D(B){I(B.target)}function C(B){T(B.target)}function I(B){B.removeEventListener("dispose",D),P(B),A(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function T(B){B.removeEventListener("dispose",C),P(B),V(B)}function L(){for(let B of p){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?T(R):I(R))}p.clear(),u.clear()}function A(B){let R=n.get(B);if(R.__webglInit===void 0)return;let $=B.source,ge=f.get($);if(ge){let de=ge[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&O(B),Object.keys(ge).length===0&&f.delete($)}n.remove(B)}function O(B){let R=n.get(B);r.deleteTexture(R.__webglTexture);let $=B.source,ge=f.get($);delete ge[R.__cacheKey],o.memory.textures--}function V(B){let R=n.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=B.depthTexture;if($&&$.renderTarget===B&&I($),B.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Se=0;Se<R.__webglFramebuffer[de].length;Se++)r.deleteFramebuffer(R.__webglFramebuffer[de][Se]);else r.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)r.deleteFramebuffer(R.__webglFramebuffer[de]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ge=B.textures;for(let de=0,Se=ge.length;de<Se;de++){let Le=n.get(ge[de]);Le.__webglTexture&&(r.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(ge[de])}n.remove(B)}let U=0;function k(){U=0}function W(){return U}function K(B){U=B}function Z(){let B=U;return B>=i.maxTextures&&ot("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,B}function z(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function J(B,R){let $=n.get(B);if(B.isVideoTexture&&ft(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&$.__version!==B.version){let ge=B.image;if(ge===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{et($,B,R);return}}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,$.__webglTexture,r.TEXTURE0+R)}function H(B,R){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){et($,B,R);return}else B.isExternalTexture&&($.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,$.__webglTexture,r.TEXTURE0+R)}function ue(B,R){let $=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){et($,B,R);return}t.bindTexture(r.TEXTURE_3D,$.__webglTexture,r.TEXTURE0+R)}function ee(B,R){let $=n.get(B);if(B.version>0&&$.__version!==B.version){st($,B,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture,r.TEXTURE0+R)}let we={[kr]:r.REPEAT,[ui]:r.CLAMP_TO_EDGE,[Zs]:r.MIRRORED_REPEAT},Ge={[Zt]:r.NEAREST,[dc]:r.NEAREST_MIPMAP_NEAREST,[bs]:r.NEAREST_MIPMAP_LINEAR,[yn]:r.LINEAR,[xo]:r.LINEAR_MIPMAP_NEAREST,[pi]:r.LINEAR_MIPMAP_LINEAR},ce={[Am]:r.NEVER,[Af]:r.ALWAYS,[Rm]:r.LESS,[Ef]:r.LEQUAL,[Cm]:r.EQUAL,[Tf]:r.GEQUAL,[Pm]:r.GREATER,[Im]:r.NOTEQUAL};function _e(B,R){if(R.type===si&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===yn||R.magFilter===xo||R.magFilter===bs||R.magFilter===pi||R.minFilter===yn||R.minFilter===xo||R.minFilter===bs||R.minFilter===pi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(B,r.TEXTURE_WRAP_S,we[R.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,we[R.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,we[R.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,Ge[R.magFilter]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,Ge[R.minFilter]),R.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,ce[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Zt||R.minFilter!==bs&&R.minFilter!==pi||R.type===si&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function We(B,R){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",D),N(R));let ge=R.source,de=f.get(ge);de===void 0&&(de={},f.set(ge,de));let Se=z(R);if(Se!==B.__cacheKey){de[Se]===void 0&&(de[Se]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,$=!0),de[Se].usedTimes++;let Le=de[B.__cacheKey];Le!==void 0&&(de[B.__cacheKey].usedTimes--,Le.usedTimes===0&&O(R)),B.__cacheKey=Se,B.__webglTexture=de[Se].texture}return $}function Ue(B,R,$){return Math.floor(Math.floor(B/$)/R)}function wt(B,R,$,ge){let Se=B.updateRanges;if(Se.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,$,ge,R.data);else{Se.sort((G,ne)=>G.start-ne.start);let Le=0;for(let G=1;G<Se.length;G++){let ne=Se[Le],re=Se[G],Ee=ne.start+ne.count,Me=Ue(re.start,R.width,4),Re=Ue(ne.start,R.width,4);re.start<=Ee+1&&Me===Re&&Ue(re.start+re.count-1,R.width,4)===Me?ne.count=Math.max(ne.count,re.start+re.count-ne.start):(++Le,Se[Le]=re)}Se.length=Le+1;let se=t.getParameter(r.UNPACK_ROW_LENGTH),ae=t.getParameter(r.UNPACK_SKIP_PIXELS),Pe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let G=0,ne=Se.length;G<ne;G++){let re=Se[G],Ee=Math.floor(re.start/4),Me=Math.ceil(re.count/4),Re=Ee%R.width,tt=Math.floor(Ee/R.width),_t=Me,ve=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(r.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(r.TEXTURE_2D,0,Re,tt,_t,ve,$,ge,R.data)}B.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,se),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(r.UNPACK_SKIP_ROWS,Pe)}}function et(B,R,$){let ge=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ge=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ge=r.TEXTURE_3D);let de=We(B,R),Se=R.source;t.bindTexture(ge,B.__webglTexture,r.TEXTURE0+$);let Le=n.get(Se);if(Se.version!==Le.__version||de===!0){if(t.activeTexture(r.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=Tt.getPrimaries(Tt.workingColorSpace),nt=R.colorSpace===vr?null:Tt.getPrimaries(R.colorSpace),bt=R.colorSpace===vr||ve===nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let ae=x(R.image,!1,i.maxTextureSize);ae=Fe(R,ae);let Pe=s.convert(R.format,R.colorSpace),G=s.convert(R.type),ne=S(R.internalFormat,Pe,G,R.normalized,R.colorSpace,R.isVideoTexture);_e(ge,R);let re,Ee=R.mipmaps,Me=R.isVideoTexture!==!0,Re=Le.__version===void 0||de===!0,tt=Se.dataReady,_t=E(R,ae);if(R.isDepthTexture)ne=_(R.format===gr,R.type),Re&&(Me?t.texStorage2D(r.TEXTURE_2D,1,ne,ae.width,ae.height):t.texImage2D(r.TEXTURE_2D,0,ne,ae.width,ae.height,0,Pe,G,null));else if(R.isDataTexture)if(Ee.length>0){Me&&Re&&t.texStorage2D(r.TEXTURE_2D,_t,ne,Ee[0].width,Ee[0].height);for(let ve=0,nt=Ee.length;ve<nt;ve++)re=Ee[ve],Me?tt&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,re.width,re.height,Pe,G,re.data):t.texImage2D(r.TEXTURE_2D,ve,ne,re.width,re.height,0,Pe,G,re.data);R.generateMipmaps=!1}else Me?(Re&&t.texStorage2D(r.TEXTURE_2D,_t,ne,ae.width,ae.height),tt&&wt(R,ae,Pe,G)):t.texImage2D(r.TEXTURE_2D,0,ne,ae.width,ae.height,0,Pe,G,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Me&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_t,ne,Ee[0].width,Ee[0].height,ae.depth);for(let ve=0,nt=Ee.length;ve<nt;ve++)if(re=Ee[ve],R.format!==In)if(Pe!==null)if(Me){if(tt)if(R.layerUpdates.size>0){let bt=Of(re.width,re.height,R.format,R.type);for(let be of R.layerUpdates){let Dt=re.data.subarray(be*bt/re.data.BYTES_PER_ELEMENT,(be+1)*bt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,be,re.width,re.height,1,Pe,Dt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Pe,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,ne,re.width,re.height,ae.depth,0,re.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?tt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,re.width,re.height,ae.depth,Pe,G,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,ne,re.width,re.height,ae.depth,0,Pe,G,re.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Me&&Re&&t.texStorage2D(r.TEXTURE_2D,_t,ne,Ee[0].width,Ee[0].height);for(let ve=0,nt=Ee.length;ve<nt;ve++)re=Ee[ve],R.format!==In?Pe!==null?Me?tt&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,re.width,re.height,Pe,re.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,ne,re.width,re.height,0,re.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?tt&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,re.width,re.height,Pe,G,re.data):t.texImage2D(r.TEXTURE_2D,ve,ne,re.width,re.height,0,Pe,G,re.data)}else if(R.isDataArrayTexture)if(Me){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,_t,ne,ae.width,ae.height,ae.depth),tt)if(R.layerUpdates.size>0){let ve=Of(ae.width,ae.height,R.format,R.type);for(let nt of R.layerUpdates){let bt=ae.data.subarray(nt*ve/ae.data.BYTES_PER_ELEMENT,(nt+1)*ve/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,ae.width,ae.height,1,Pe,G,bt)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Pe,G,ae.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ne,ae.width,ae.height,ae.depth,0,Pe,G,ae.data);else if(R.isData3DTexture)Me?(Re&&t.texStorage3D(r.TEXTURE_3D,_t,ne,ae.width,ae.height,ae.depth),tt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Pe,G,ae.data)):t.texImage3D(r.TEXTURE_3D,0,ne,ae.width,ae.height,ae.depth,0,Pe,G,ae.data);else if(R.isFramebufferTexture){if(Re)if(Me)t.texStorage2D(r.TEXTURE_2D,_t,ne,ae.width,ae.height);else{let ve=ae.width,nt=ae.height;for(let bt=0;bt<_t;bt++)t.texImage2D(r.TEXTURE_2D,bt,ne,ve,nt,0,Pe,G,null),ve>>=1,nt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in r){let ve=r.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),ae.parentNode!==ve){ve.appendChild(ae),u.add(R),ve.onpaint=nt=>{let bt=nt.changedElements;for(let be of u)bt.includes(be.image)&&(be.needsUpdate=!0)},ve.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ae);else{let bt=r.RGBA,be=r.RGBA,Dt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,bt,be,Dt,ae)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Me&&Re){let ve=qe(Ee[0]);t.texStorage2D(r.TEXTURE_2D,_t,ne,ve.width,ve.height)}for(let ve=0,nt=Ee.length;ve<nt;ve++)re=Ee[ve],Me?tt&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,Pe,G,re):t.texImage2D(r.TEXTURE_2D,ve,ne,Pe,G,re);R.generateMipmaps=!1}else if(Me){if(Re){let ve=qe(ae);t.texStorage2D(r.TEXTURE_2D,_t,ne,ve.width,ve.height)}tt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Pe,G,ae)}else t.texImage2D(r.TEXTURE_2D,0,ne,Pe,G,ae);w(R)&&R.mipmapsAutoUpdate===!0&&y(ge),Le.__version=Se.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function st(B,R,$){if(R.image.length!==6)return;let ge=We(B,R),de=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+$);let Se=n.get(de);if(de.version!==Se.__version||ge===!0){t.activeTexture(r.TEXTURE0+$);let Le=Tt.getPrimaries(Tt.workingColorSpace),se=R.colorSpace===vr?null:Tt.getPrimaries(R.colorSpace),ae=R.colorSpace===vr||Le===se?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Pe=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,ne=[];for(let be=0;be<6;be++)!Pe&&!G?ne[be]=x(R.image[be],!0,i.maxCubemapSize):ne[be]=G?R.image[be].image:R.image[be],ne[be]=Fe(R,ne[be]);let re=ne[0],Ee=s.convert(R.format,R.colorSpace),Me=s.convert(R.type),Re=S(R.internalFormat,Ee,Me,R.normalized,R.colorSpace),tt=R.isVideoTexture!==!0,_t=Se.__version===void 0||ge===!0,ve=de.dataReady,nt=E(R,re);_e(r.TEXTURE_CUBE_MAP,R);let bt;if(R.isDepthTexture){if(Re=_(R.format===gr,R.type),_t)if(tt)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Re,re.width,re.height);else for(let be=0;be<6;be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Re,re.width,re.height,0,Ee,Me,null)}else if(Pe){tt&&_t&&t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,Re,re.width,re.height);for(let be=0;be<6;be++){bt=ne[be].mipmaps;for(let Dt=0;Dt<bt.length;Dt++){let rn=bt[Dt];R.format!==In?Ee!==null?tt?ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt,0,0,rn.width,rn.height,Ee,rn.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt,Re,rn.width,rn.height,0,rn.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt,0,0,rn.width,rn.height,Ee,Me,rn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt,Re,rn.width,rn.height,0,Ee,Me,rn.data)}}}else{if(bt=R.mipmaps,tt&&_t){bt.length>0&&nt++;let be=qe(ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,Re,be.width,be.height)}for(let be=0;be<6;be++)if(G){tt?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne[be].width,ne[be].height,Ee,Me,ne[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Re,ne[be].width,ne[be].height,0,Ee,Me,ne[be].data);for(let Dt=0;Dt<bt.length;Dt++){let Zn=bt[Dt].image[be].image;tt?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt+1,0,0,Zn.width,Zn.height,Ee,Me,Zn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt+1,Re,Zn.width,Zn.height,0,Ee,Me,Zn.data)}}else{tt?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ee,Me,ne[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Re,Ee,Me,ne[be]);for(let Dt=0;Dt<bt.length;Dt++){let rn=bt[Dt];tt?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt+1,0,0,Ee,Me,rn.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Dt+1,Re,Ee,Me,rn.image[be])}}}w(R)&&R.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),Se.__version=de.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function Be(B,R,$,ge,de,Se){let Le=s.convert($.format,$.colorSpace),se=s.convert($.type),ae=S($.internalFormat,Le,se,$.normalized,$.colorSpace),Pe=n.get(R),G=n.get($);if(G.__renderTarget=R,!Pe.__hasExternalTextures){let ne=Math.max(1,R.width>>Se),re=Math.max(1,R.height>>Se);de===r.TEXTURE_3D||de===r.TEXTURE_2D_ARRAY?t.texImage3D(de,Se,ae,ne,re,R.depth,0,Le,se,null):t.texImage2D(de,Se,ae,ne,re,0,Le,se,null)}t.bindFramebuffer(r.FRAMEBUFFER,B),oe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,de,G.__webglTexture,0,ie(R)):(de===r.TEXTURE_2D||de>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ge,de,G.__webglTexture,Se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function pe(B,R,$){if(r.bindRenderbuffer(r.RENDERBUFFER,B),R.depthBuffer){let ge=R.depthTexture,de=ge&&ge.isDepthTexture?ge.type:null,Se=_(R.stencilBuffer,de),Le=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;oe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie(R),Se,R.width,R.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie(R),Se,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Se,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Le,r.RENDERBUFFER,B)}else{let ge=R.textures;for(let de=0;de<ge.length;de++){let Se=ge[de],Le=s.convert(Se.format,Se.colorSpace),se=s.convert(Se.type),ae=S(Se.internalFormat,Le,se,Se.normalized,Se.colorSpace);oe(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie(R),ae,R.width,R.height):$?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie(R),ae,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ae,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function lt(B,R,$){let ge=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(R.depthTexture);de.__renderTarget=R;let Se=ge?R.depthTexture.image[0]:R.depthTexture.image;(!de.__webglTexture||Se.width!==R.width||Se.height!==R.height)&&(Se.width=R.width,Se.height=R.height,R.depthTexture.needsUpdate=!0),ge?ee(R.depthTexture,0):J(R.depthTexture,0);let Le=de.__webglTexture,se=ie(R),ae=ge?r.TEXTURE_CUBE_MAP_POSITIVE_X+$:r.TEXTURE_2D,Pe=R.depthTexture.format===gr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===lr)oe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Pe,ae,Le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,Pe,ae,Le,0);else if(R.depthTexture.format===gr)oe(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Pe,ae,Le,0,se):r.framebufferTexture2D(r.FRAMEBUFFER,Pe,ae,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(B){let R=n.get(B),$=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let ge=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ge){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ge.removeEventListener("dispose",de)};ge.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=ge}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ge=0;ge<6;ge++)lt(R.__webglFramebuffer[ge],B,ge);else B.texture.mipmaps.length>0?lt(R.__webglFramebuffer[0],B,0):lt(R.__webglFramebuffer,B,0);else if($){R.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[ge]),R.__webglDepthbuffer[ge]===void 0)R.__webglDepthbuffer[ge]=r.createRenderbuffer(),pe(R.__webglDepthbuffer[ge],B,!1);else{let de=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=R.__webglDepthbuffer[ge];r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Se)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),pe(R.__webglDepthbuffer,B,!1);else{let de=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Se)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(B,R,$){let ge=n.get(B);R!==void 0&&Be(ge.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),$!==void 0&&fe(B)}function ct(B){let R=B.texture,$=n.get(B),ge=n.get(R);B.addEventListener("dispose",C),N(B);let de=B.textures,Se=B.isWebGLCubeRenderTarget===!0,Le=de.length>1;if(Le||(ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture()),ge.__version=R.version,o.memory.textures++),Se){$.__webglFramebuffer=[];for(let se=0;se<6;se++)if(R.mipmaps.length>0){$.__webglFramebuffer[se]=[];for(let ae=0;ae<R.mipmaps.length;ae++)$.__webglFramebuffer[se][ae]=r.createFramebuffer()}else $.__webglFramebuffer[se]=r.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let se=0;se<R.mipmaps.length;se++)$.__webglFramebuffer[se]=r.createFramebuffer()}else $.__webglFramebuffer=r.createFramebuffer();if(Le)for(let se=0,ae=de.length;se<ae;se++){let Pe=n.get(de[se]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(B.samples>0&&oe(B)===!1){$.__webglMultisampledFramebuffer=r.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let se=0;se<de.length;se++){let ae=de[se];$.__webglColorRenderbuffer[se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,$.__webglColorRenderbuffer[se]);let Pe=s.convert(ae.format,ae.colorSpace),G=s.convert(ae.type),ne=S(ae.internalFormat,Pe,G,ae.normalized,ae.colorSpace,B.isXRRenderTarget===!0),re=ie(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,ne,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,$.__webglColorRenderbuffer[se])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=r.createRenderbuffer(),pe($.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Se){t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),_e(r.TEXTURE_CUBE_MAP,R);for(let se=0;se<6;se++)if(R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Be($.__webglFramebuffer[se][ae],B,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else Be($.__webglFramebuffer[se],B,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);w(R)?y(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let se=0,ae=de.length;se<ae;se++){let Pe=de[se],G=n.get(Pe),ne=r.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ne=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ne,G.__webglTexture),_e(ne,Pe),Be($.__webglFramebuffer,B,Pe,r.COLOR_ATTACHMENT0+se,ne,0),w(Pe)&&y(ne)}t.unbindTexture()}else{let se=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(se=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,ge.__webglTexture),_e(se,R),R.mipmaps.length>0)for(let ae=0;ae<R.mipmaps.length;ae++)Be($.__webglFramebuffer[ae],B,R,r.COLOR_ATTACHMENT0,se,ae);else Be($.__webglFramebuffer,B,R,r.COLOR_ATTACHMENT0,se,0);w(R)?y(se):R.mipmaps.length>0&&r.texParameteri(se,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&fe(B)}function Y(B){let R=B.textures;for(let $=0,ge=R.length;$<ge;$++){let de=R[$];if(w(de)&&de.mipmapsAutoUpdate===!0){let Se=M(B),Le=n.get(de).__webglTexture;t.bindTexture(Se,Le),y(Se),t.unbindTexture()}}}let yt=[];function gt(B){if(B.samples>0){if(oe(B)===!1){let R=B.textures,$=B.width,ge=B.height,de=r.COLOR_BUFFER_BIT,Se=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=n.get(B),se=R.length>1;if(se)for(let Pe=0;Pe<R.length;Pe++)t.bindFramebuffer(r.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<R.length;Pe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(de|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(de|=r.STENCIL_BUFFER_BIT)),se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let G=n.get(R[Pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,G,0)}r.blitFramebuffer(0,0,$,ge,0,0,$,ge,de,r.NEAREST),(l===!0||B.storeMultisampledDepthBuffer===!1)&&(yt.length=0,yt.push(r.COLOR_ATTACHMENT0+Pe),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&yt.push(Se),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),se)for(let Pe=0;Pe<R.length;Pe++){t.bindFramebuffer(r.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let G=n.get(R[Pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,G,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function ie(B){return Math.min(i.maxSamples,B.samples)}function oe(B){let R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ft(B){let R=o.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function Fe(B,R){let $=B.colorSpace,ge=B.format,de=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==Rn&&$!==vr&&(Tt.getTransfer($)===kt?(ge!==In||de!==Bn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",$)),R}function qe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=K,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=ue,this.setTextureCube=ee,this.rebindTextures=Xe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=oe,this.dispose=L}function Lw(r,e){function t(n,i=vr){let s,o=Tt.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===mc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return r.BYTE;if(n===xf)return r.SHORT;if(n===bo)return r.UNSIGNED_SHORT;if(n===pc)return r.INT;if(n===ri)return r.UNSIGNED_INT;if(n===si)return r.FLOAT;if(n===xn)return r.HALF_FLOAT;if(n===wf)return r.ALPHA;if(n===Mf)return r.RGB;if(n===In)return r.RGBA;if(n===lr)return r.DEPTH_COMPONENT;if(n===gr)return r.DEPTH_STENCIL;if(n===_o)return r.RED;if(n===vc)return r.RED_INTEGER;if(n===mi)return r.RG;if(n===yc)return r.RG_INTEGER;if(n===xc)return r.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===_c||n===wc||n===Mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===La||n===Cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Sc||n===Ec)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return s.COMPRESSED_R11_EAC;if(n===Rc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===La)return s.COMPRESSED_RG11_EAC;if(n===Cc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Fc||n===Nc||n===Dc||n===Uc||n===Bc||n===Oc||n===kc||n===zc||n===Hc||n===Vc||n===Gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Pc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Wc)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Fa||n===Kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nw=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:Fw,fragmentShader:Nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Oi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Yf,m={},x=t.getContextAttributes(),w=null,y=null,M=[],S=[],_=new xe,E=null,N=null,P=new ln;P.viewport=new Nt;let D=new ln;D.viewport=new Nt;let C=[P,D],I=new hc,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let J=M[z];return J===void 0&&(J=new eo,M[z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(z){let J=M[z];return J===void 0&&(J=new eo,M[z]=J),J.getGripSpace()},this.getHand=function(z){let J=M[z];return J===void 0&&(J=new eo,M[z]=J),J.getHandSpace()};function A(z){let J=S.indexOf(z.inputSource);if(J===-1)return;let H=M[J];H!==void 0&&(H.update(z.inputSource,z.frame,c||o),H.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let z=0;z<M.length;z++){let J=S[z];J!==null&&(S[z]=null,M[z].disconnect(J))}T=null,L=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(w),f=null,d=null,u=null,i=null,y=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),N!==null){let z=N.camera;z.fov=N.fov,z.zoom=N.zoom,z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ue=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=x.stencil?gr:lr,ue=x.stencil?_s:ri);let we={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(we),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:In,type:Bn,depthTexture:new Pi(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,H),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(z){for(let J=0;J<z.removed.length;J++){let H=z.removed[J],ue=S.indexOf(H);ue>=0&&(S[ue]=null,M[ue].disconnect(H))}for(let J=0;J<z.added.length;J++){let H=z.added[J],ue=S.indexOf(H);if(ue===-1){for(let we=0;we<M.length;we++)if(we>=S.length){S.push(H),ue=we;break}else if(S[we]===null){S[we]=H,ue=we;break}if(ue===-1)break}let ee=M[ue];ee&&ee.connect(H)}}function U(z,J){J===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(J.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let J=z.near,H=z.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(H=g.depthFar)),I.near=D.near=P.near=J,I.far=D.far=P.far=H,(T!==I.near||L!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),T=I.near,L=I.far),I.layers.mask=z.layers.mask|6,P.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let ue=z.parent,ee=I.cameras;U(I,ue);for(let we=0;we<ee.length;we++)U(ee[we],ue);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&z.isPerspectiveCamera&&(N={camera:z,fov:z.fov,zoom:z.zoom}),k(z,I,ue)};function k(z,J,H){H===null?z.matrix.copy(J.matrixWorld):(z.matrix.copy(H.matrixWorld),z.matrix.invert(),z.matrix.multiply(J.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(J.projectionMatrix),z.projectionMatrixInverse.copy(J.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=as*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(z){return m[z]};let W=null;function K(z,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let H=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;H.length!==I.cameras.length&&(I.cameras.length=0,ue=!0);for(let ce=0;ce<H.length;ce++){let _e=H[ce],We=null;if(f!==null)We=f.getViewport(_e);else{let wt=u.getViewSubImage(d,_e);We=wt.viewport,ce===0&&(e.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(y))}let Ue=C[ce];Ue===void 0&&(Ue=new ln,Ue.layers.enable(ce),Ue.viewport=new Nt,C[ce]=Ue),Ue.matrix.fromArray(_e.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(_e.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(We.x,We.y,We.width,We.height),ce===0&&(I.matrix.copy(Ue.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ue===!0&&I.cameras.push(Ue)}let ee=i.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ce=u.getDepthInformation(H[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,i.renderState)}if(ee&&ee.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<H.length;ce++){let _e=H[ce].camera;if(_e){let We=m[_e];We||(We=new oa,m[_e]=We);let Ue=u.getCameraImage(_e);We.sourceTexture=Ue}}}}for(let H=0;H<M.length;H++){let ue=S[H],ee=M[H];ue!==null&&ee!==void 0&&ee.update(ue,J,c||o)}W&&W(z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let Z=new f0;Z.setAnimationLoop(K),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}},Dw=new $e,w0=new ht;w0.set(-1,0,0,0,1,0,0,0,1);function Uw(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Df(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),w=x.envMap,y=x.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(w0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bw(r,e,t,n){let i={},s={};function o(x,w){let y=w.program;n.uniformBlockBinding(x,y,i[x.id])}function a(x,w){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",g));let M=w.program;n.updateUBOMapping(x,M);let S=e.render.frame;s[x.id]!==S&&(c(x),s[x.id]=S)}function l(x){let w=r.createBuffer(),y=x.__size,M=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,y,M),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(x){let w=i[x.id],y=x.uniforms,M=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let S=0,_=y.length;S<_;S++){let E=y[S];if(Array.isArray(E))for(let N=0,P=E.length;N<P;N++)h(E[N],S,N,M);else h(E,S,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(x,w,y,M){if(d(x,w,y,M)===!0){let S=x.__offset,_=x.value;if(Array.isArray(_)){let E=0;for(let N=0;N<_.length;N++){let P=_[N],D=v(P,!0);u(P,x.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,x.__data)}}function u(x,w,y){typeof x=="number"||typeof x=="boolean"?w[y]=x:x.isMatrix3?(w[y]=x.elements[0],w[y+1]=x.elements[1],w[y+2]=x.elements[2],w[y+3]=0,w[y+4]=x.elements[3],w[y+5]=x.elements[4],w[y+6]=x.elements[5],w[y+7]=0,w[y+8]=x.elements[6],w[y+9]=x.elements[7],w[y+10]=x.elements[8],w[y+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-y),y):x.toArray(w,y)}function d(x,w,y,M){let S=x.value,_=w+"_"+y;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);let E=M[_],N=!1;for(let P=0;P<S.length;P++)f(S[P],E,P)===!0&&(N=!0);return N}return f(S,M,_)}function f(x,w,y){if(w[y]===void 0)return typeof x=="number"||typeof x=="boolean"?w[y]=x:ArrayBuffer.isView(x)?w[y]=x.slice():w[y]=x.clone(),!0;{let M=w[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return w[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){let w=x.uniforms,y=0,M=16;for(let _=0,E=w.length;_<E;_++){let N=Array.isArray(w[_])?w[_]:[w[_]];for(let P=0,D=N.length;P<D;P++){let C=N[P],I=Array.isArray(C.value)?C.value:[C.value],T=Array.isArray(w[_])||Array.isArray(C.value),L=y;for(let O=0,V=I.length;O<V;O++){let U=I[O],k=v(U,T),W=y%M,K=W%k.boundary,Z=W+K;y+=K,Z!==0&&M-Z<k.storage&&(y+=M-Z),O===0&&(L=y),y+=k.storage}let A=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new A((y-L)/Float32Array.BYTES_PER_ELEMENT),C.__offset=L}}let S=y%M;return S>0&&(y+=M-S),x.__size=y,x.__cache={},this}function v(x,w){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let w=x.target;w.removeEventListener("dispose",g),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function m(){for(let x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:o,update:a,dispose:m}}var Ow=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function kw(){return Gi===null&&(Gi=new io(Ow,16,16,mi,xn),Gi.name="DFG_LUT",Gi.minFilter=yn,Gi.magFilter=yn,Gi.wrapS=ui,Gi.wrapT=ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var eh=class{constructor(e={}){let{canvas:t=Lm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,g=new Set([xc,yc,vc]),m=new Set([Bn,ri,bo,_s,mc,gc]),x=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,_=[],E=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,C=null,I=null,T=null,L=null;this._outputColorSpace=Yt;let A=0,O=0,V=null,U=-1,k=null,W=new Nt,K=new Nt,Z=null,z=new ye(0),J=0,H=t.width,ue=t.height,ee=1,we=null,Ge=null,ce=new Nt(0,0,H,ue),_e=new Nt(0,0,H,ue),We=!1,Ue=new Vr,wt=new Kl,et=!1,st=!1,Be=new $e,pe=new b,lt=new Nt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ct(){return V===null?ee:1}let Y=n;function yt(F,q){return t.getContext(F,q)}let gt,ie,oe,ft,Fe,qe,B,R,$,ge,de,Se,Le,se,ae,Pe,G,ne,re,Ee,Me,Re,tt;try{let F={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",be,!1),Y===null){let q="webgl2";if(Y=yt(q,F),Y===null)throw yt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(F){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),vt("WebGLRenderer: "+F.message),F}function _t(){gt=new $1(Y),gt.init(),Me=new Lw(Y,gt),ie=new k1(Y,gt,e,Me),oe=new Pw(Y,gt),ie.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),I=Y.createFramebuffer(),T=Y.createFramebuffer(),L=Y.createFramebuffer(),ft=new Q1(Y),Fe=new gw,qe=new Iw(Y,gt,oe,Fe,ie,Me,ft),B=new K1(P),R=new tx(Y),Re=new B1(Y,R),$=new J1(Y,R,ft,Re),ge=new t_(Y,$,R,Re,ft),ne=new e_(Y,ie,qe),ae=new z1(Fe),de=new mw(P,B,gt,ie,Re,ae),Se=new Uw(P,Fe),Le=new yw,se=new Sw(gt),G=new U1(P,B,oe,ge,p,l),Pe=new Cw(P,ge,ie),tt=new Bw(Y,ft,ie,oe),re=new O1(Y,gt,ft),Ee=new j1(Y,gt,ft),ft.programs=de.programs,P.capabilities=ie,P.extensions=gt,P.properties=Fe,P.renderLists=Le,P.shadowMap=Pe,P.state=oe,P.info=ft}v!==Bn&&(N=new i_(v,t.width,t.height,a,i,s));let ve=new Zf(P,Y);this.xr=ve,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let F=gt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=gt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(F){F!==void 0&&(ee=F,this.setSize(H,ue,!1))},this.getSize=function(F){return F.set(H,ue)},this.setSize=function(F,q,te=!0){if(ve.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}H=F,ue=q,t.width=Math.floor(F*ee),t.height=Math.floor(q*ee),te===!0&&(t.style.width=F+"px",t.style.height=q+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,F,q)},this.getDrawingBufferSize=function(F){return F.set(H*ee,ue*ee).floor()},this.setDrawingBufferSize=function(F,q,te){H=F,ue=q,ee=te,t.width=Math.floor(F*te),t.height=Math.floor(q*te),this.setViewport(0,0,F,q)},this.setEffects=function(F){if(v===Bn){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let q=0;q<F.length;q++)if(F[q].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(W)},this.getViewport=function(F){return F.copy(ce)},this.setViewport=function(F,q,te,j){F.isVector4?ce.set(F.x,F.y,F.z,F.w):ce.set(F,q,te,j),oe.viewport(W.copy(ce).multiplyScalar(ct()).round())},this.getScissor=function(F){return F.copy(_e)},this.setScissor=function(F,q,te,j){F.isVector4?_e.set(F.x,F.y,F.z,F.w):_e.set(F,q,te,j),oe.scissor(K.copy(_e).multiplyScalar(ct()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(F){oe.setScissorTest(We=F)},this.setOpaqueSort=function(F){we=F},this.setTransparentSort=function(F){Ge=F},this.getClearColor=function(F){return F.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(F=!0,q=!0,te=!0){let j=0;if(F){let Q=!1;if(V!==null){let Ce=V.texture.format;Q=g.has(Ce)}if(Q){let Ce=V.texture.type,He=m.has(Ce),Ie=G.getClearColor(),Oe=G.getClearAlpha(),je=Ie.r,pt=Ie.g,mt=Ie.b;He?(x[0]=je,x[1]=pt,x[2]=mt,x[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,x)):(w[0]=je,w[1]=pt,w[2]=mt,w[3]=Oe,Y.clearBufferiv(Y.COLOR,0,w))}else j|=Y.COLOR_BUFFER_BIT}q&&(j|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Y.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),C=F},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),G.dispose(),Le.dispose(),se.dispose(),qe.dispose(),Fe.dispose(),B.dispose(),ge.dispose(),$.dispose(),Re.dispose(),tt.dispose(),de.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",qt),ve.removeEventListener("sessionend",Sr),xi.stop()};function nt(F){F.preventDefault(),Qo("WebGLRenderer: Context Lost."),D=!0}function bt(){Qo("WebGLRenderer: Context Restored."),D=!1;let F=ft.autoReset,q=Pe.enabled,te=Pe.autoUpdate,j=Pe.needsUpdate,Q=Pe.type;_t(),ft.autoReset=F,Pe.enabled=q,Pe.autoUpdate=te,Pe.needsUpdate=j,Pe.type=Q}function be(F){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Dt(F){let q=F.target;q.removeEventListener("dispose",Dt),rn(q)}function rn(F){Zn(F),Fe.remove(F)}function Zn(F){let q=Fe.get(F).programs;q!==void 0&&(q.forEach(function(te){de.releaseProgram(te)}),F.isShaderMaterial&&de.releaseShaderCache(F))}this.renderBufferDirect=function(F,q,te,j,Q,Ce){q===null&&(q=fe);let He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ie=Rr(F,q,te,j,Q);oe.setMaterial(j,He);let Oe=te.index,je=1;if(j.wireframe===!0){if(Oe=$.getWireframeAttribute(te),Oe===void 0)return;je=2}let pt=te.drawRange,mt=te.attributes.position,Ze=pt.start*je,Mt=(pt.start+pt.count)*je;Ce!==null&&(Ze=Math.max(Ze,Ce.start*je),Mt=Math.min(Mt,(Ce.start+Ce.count)*je)),Oe!==null?(Ze=Math.max(Ze,0),Mt=Math.min(Mt,Oe.count)):mt!=null&&(Ze=Math.max(Ze,0),Mt=Math.min(Mt,mt.count));let Ht=Mt-Ze;if(Ht<0||Ht===1/0)return;Re.setup(Q,j,Ie,te,Oe);let Vt,Ot=re;if(Oe!==null&&(Vt=R.get(Oe),Ot=Ee,Ot.setIndex(Vt)),Q.isMesh)j.wireframe===!0?(oe.setLineWidth(j.wireframeLinewidth*ct()),Ot.setMode(Y.LINES)):Ot.setMode(Y.TRIANGLES);else if(Q.isLine){let Ct=j.linewidth;Ct===void 0&&(Ct=1),oe.setLineWidth(Ct*ct()),Q.isLineSegments?Ot.setMode(Y.LINES):Q.isLineLoop?Ot.setMode(Y.LINE_LOOP):Ot.setMode(Y.LINE_STRIP)}else Q.isPoints?Ot.setMode(Y.POINTS):Q.isSprite&&Ot.setMode(Y.TRIANGLES);if(Q.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ct=Q._multiDrawStarts,Ke=Q._multiDrawCounts,wn=Q._multiDrawCount,It=Oe?R.get(Oe).bytesPerElement:1,_i=Fe.get(j).currentProgram.getUniforms();for(let dn=0;dn<wn;dn++)_i.setValue(Y,"_gl_DrawID",dn),Ot.render(Ct[dn]/It,Ke[dn])}else if(Q.isInstancedMesh)Ot.renderInstances(Ze,Ht,Q.count);else if(te.isInstancedBufferGeometry){let Ct=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ke=Math.min(te.instanceCount,Ct);Ot.renderInstances(Ze,Ht,Ke)}else Ot.render(Ze,Ht)};function As(F,q,te,j){C!==null&&F.isNodeMaterial&&C.setObject(j,F),et===!0&&ae.setState(F,te,!1),F.transparent===!0&&F.side===Lt&&F.forceSinglePass===!1?(F.side=Pn,F.needsUpdate=!0,ji(F,q,j),F.side=di,F.needsUpdate=!0,ji(F,q,j),F.side=Lt):ji(F,q,j)}this.compile=function(F,q,te=null){te===null&&(te=F),C!==null&&C.renderStart(F,q,te),S=se.get(te),S.init(q),E.push(S),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),F!==te&&F.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),st=this.localClippingEnabled,et=ae.init(this.clippingPlanes,st),et===!0&&ae.setGlobalState(this.clippingPlanes,q),C!==null&&Pe.render(S.state.shadowsArray,te,q);let j=new Set;return F.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ce=Q.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let Ie=Ce[He];As(Ie,te,q,Q),j.add(Ie)}else As(Ce,te,q,Q),j.add(Ce)}),S=E.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(F,q,te=null){let j=this.compile(F,q,te);return new Promise(Q=>{function Ce(){if(j.forEach(function(He){let Oe=Fe.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&j.delete(He)}),j.size===0){Q(F);return}setTimeout(Ce,10)}gt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ji=null;function Mr(F){Ji&&Ji(F)}function qt(){xi.stop()}function Sr(){xi.start()}let xi=new f0;xi.setAnimationLoop(Mr),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(F){Ji=F,ve.setAnimationLoop(F),F===null?xi.stop():xi.start()},ve.addEventListener("sessionstart",qt),ve.addEventListener("sessionend",Sr),this.render=function(F,q){if(q!==void 0&&q.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;C!==null&&C.renderStart(F,q);let te=ve.enabled===!0&&ve.isPresenting===!0,j=N!==null&&(V===null||te)&&N.begin(P,V);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(q),q=ve.getCamera()),F.isScene===!0&&F.onBeforeRender(P,F,q,V),S=se.get(F,E.length),S.init(q),S.state.textureUnits=qe.getTextureUnits(),E.push(S),Be.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?wt.setFromArrayCamera(q):Ue.setFromProjectionMatrix(Be,fi,q.reversedDepth),st=this.localClippingEnabled,et=ae.init(this.clippingPlanes,st),M=Le.get(F,_.length),M.init(),_.push(M),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let He=P.xr.getDepthSensingMesh();He!==null&&Er(He,q,-1/0,P.sortObjects)}Er(F,q,0,P.sortObjects),M.finish(),C!==null&&C.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(we,Ge),Xe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Xe&&G.addToRenderList(M,F),this.info.autoReset===!0&&this.info.reset(),et===!0&&ae.beginShadows();let Q=S.state.shadowsArray;if(Pe.render(Q,F,q),et===!0&&ae.endShadows(),(j&&N.hasRenderPass())===!1){let He=M.opaque,Ie=M.transmissive;if(S.setupLights(),q.isArrayCamera){let Oe=q.cameras;if(Ie.length>0)for(let je=0,pt=Oe.length;je<pt;je++){let mt=Oe[je];$r(He,Ie,F,mt)}Xe&&G.render(F);for(let je=0,pt=Oe.length;je<pt;je++){let mt=Oe[je];Tr(M,F,mt,mt.viewport)}}else Ie.length>0&&$r(He,Ie,F,q),Xe&&G.render(F),Tr(M,F,q)}V!==null&&O===0&&(qe.updateMultisampleRenderTarget(V),qe.updateRenderTargetMipmap(V)),j&&N.end(P),F.isScene===!0&&F.onAfterRender(P,F,q),Re.resetDefaultState(),U=-1,k=null,E.pop(),E.length>0?(S=E[E.length-1],qe.setTextureUnits(S.state.textureUnits),et===!0&&ae.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,C!==null&&C.renderEnd()};function Er(F,q,te,j){if(F.visible===!1)return;if(F.layers.test(q.layers)){if(F.isGroup)te=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(q);else if(F.isLight)S.pushLight(F),F.castShadow&&S.pushShadow(F);else if(F.isSprite){let He=q.isArrayCamera?wt:Ue;if(!F.frustumCulled||F.intersectsFrustum(He)){j&&lt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Be);let Ie=ge.update(F),Oe=F.material;Oe.visible&&M.push(F,Ie,Oe,te,lt.z,null,q)}}else if(F.isMesh||F.isLine||F.isPoints){let He=q.isArrayCamera?wt:Ue;if(!F.frustumCulled||F.intersectsFrustum(He)){let Ie=ge.update(F),Oe=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),lt.copy(F.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),lt.copy(Ie.boundingSphere.center)),lt.applyMatrix4(F.matrixWorld).applyMatrix4(Be)),Array.isArray(Oe)){let je=Ie.groups;for(let pt=0,mt=je.length;pt<mt;pt++){let Ze=je[pt],Mt=Oe[Ze.materialIndex];Mt&&Mt.visible&&M.push(F,Ie,Mt,te,lt.z,Ze,q)}}else Oe.visible&&M.push(F,Ie,Oe,te,lt.z,null,q)}}}let Ce=F.children;for(let He=0,Ie=Ce.length;He<Ie;He++)Er(Ce[He],q,te,j)}function Tr(F,q,te,j){let{opaque:Q,transmissive:Ce,transparent:He}=F;S.setupLightsView(te),et===!0&&ae.setGlobalState(P.clippingPlanes,te),j&&oe.viewport(W.copy(j)),Q.length>0&&Jr(Q,q,te),Ce.length>0&&Jr(Ce,q,te),He.length>0&&Jr(He,q,te),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function $r(F,q,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Ze=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new gn(1,1,{generateMipmaps:!0,type:Ze?xn:Bn,minFilter:pi,samples:Math.max(4,ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[j.id],He=j.viewport||W;Ce.setSize(He.z*P.transmissionResolutionScale,He.w*P.transmissionResolutionScale);let Ie=P.getRenderTarget(),Oe=P.getActiveCubeFace(),je=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(z),J=P.getClearAlpha(),J<1&&P.setClearColor(16777215,.5),P.clear(),Xe&&G.render(te);let pt=P.toneMapping;P.toneMapping=Vi;let mt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),et===!0&&ae.setGlobalState(P.clippingPlanes,j),Jr(F,te,j),qe.updateMultisampleRenderTarget(Ce),qe.updateRenderTargetMipmap(Ce),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Mt=0,Ht=q.length;Mt<Ht;Mt++){let Vt=q[Mt],{object:Ot,geometry:Ct,material:Ke,group:wn}=Vt;if(Ke.side===Lt&&Ot.layers.test(j.layers)){let It=Ke.side;Ke.side=Pn,Ke.needsUpdate=!0,No(Ot,te,j,Ct,Ke,wn),Ke.side=It,Ke.needsUpdate=!0,Ze=!0}}Ze===!0&&(qe.updateMultisampleRenderTarget(Ce),qe.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Ie,Oe,je),P.setClearColor(z,J),mt!==void 0&&(j.viewport=mt),P.toneMapping=pt}function Jr(F,q,te){let j=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Ce=F.length;Q<Ce;Q++){let He=F[Q],{object:Ie,geometry:Oe,group:je}=He,pt=He.material;pt.allowOverride===!0&&j!==null&&(pt=j),Ie.layers.test(te.layers)&&No(Ie,q,te,Oe,pt,je)}}function No(F,q,te,j,Q,Ce){C!==null&&Q.isNodeMaterial&&C.setObject(F,Q),F.onBeforeRender(P,q,te,j,Q,Ce),F.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Q.onBeforeRender(P,q,te,j,F,Ce),Q.transparent===!0&&Q.side===Lt&&Q.forceSinglePass===!1?(Q.side=Pn,Q.needsUpdate=!0,P.renderBufferDirect(te,q,j,Q,F,Ce),Q.side=di,Q.needsUpdate=!0,P.renderBufferDirect(te,q,j,Q,F,Ce),Q.side=Lt):P.renderBufferDirect(te,q,j,Q,F,Ce),F.onAfterRender(P,q,te,j,Q,Ce)}function Ar(F){let q=0;for(let te of F)te.texture!==null&&q++;return q}function ji(F,q,te){q.isScene!==!0&&(q=fe);let j=Fe.get(F),Q=S.state.lights,Ce=S.state.shadowsArray,He=Q.state.version,Ie=de.getParameters(F,Q.state,Ce,q,te,S.state.lightProbeGridArray),Oe=de.getProgramCacheKey(Ie),je=j.programs;j.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;let pt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;j.envMap=B.get(F.envMap||j.environment,pt),j.envMapRotation=j.environment!==null&&F.envMap===null?q.environmentRotation:F.envMapRotation,je===void 0&&(F.addEventListener("dispose",Dt),je=new Map,j.programs=je,j.programVariants=new Map);let mt=je.get(Oe);if(mt!==void 0){if(j.currentProgram===mt&&j.lightsStateVersion===He)return Kn(F,Ie),mt}else Ie.uniforms=de.getUniforms(F),C!==null&&F.isNodeMaterial&&C.build(F,te,Ie),F.onBeforeCompile(Ie,P),mt=de.acquireProgram(Ie,Oe),je.set(Oe,mt),j.uniforms=Ie.uniforms;let Ze=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ze.clippingPlanes=ae.uniform),Kn(F,Ie),j.needsLights=bi(F),j.lightsStateVersion=He,j.needsLights&&(Ze.ambientLightColor.value=Q.state.ambient,Ze.lightProbe.value=Q.state.probe,Ze.sunLights.value=Q.state.sun,Ze.sunLightShadows.value=Q.state.sunShadow,Ze.directionalLights.value=Q.state.directional,Ze.directionalLightShadows.value=Q.state.directionalShadow,Ze.spotLights.value=Q.state.spot,Ze.spotLightShadows.value=Q.state.spotShadow,Ze.rectAreaLights.value=Q.state.rectArea,Ze.ltc_1.value=Q.state.rectAreaLTC1,Ze.ltc_2.value=Q.state.rectAreaLTC2,Ze.pointLights.value=Q.state.point,Ze.pointLightShadows.value=Q.state.pointShadow,Ze.hemisphereLights.value=Q.state.hemi,Ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ze.sunShadowCascade.value=Q.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Q.state.spotLightMatrix,Ze.spotLightMap.value=Q.state.spotLightMap,Ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Ar(S.state.lightProbeGridArray),j.currentProgram=mt,j.uniformsList=null,mt}function su(F,q,te,j,Q){let Ce=Fe.get(F),He=Ce.currentProgram.id+","+j+","+Q,Ie=Ce.programVariants.get(He);return Ie===void 0?(Ie=ji(F,q,te),Ce.programVariants.set(He,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=j,Ce.toneMapping=Q),Ie}function Rs(F){if(F.uniformsList===null){let q=F.currentProgram.getUniforms();F.uniformsList=Mo.seqWithValue(q.seq,F.uniforms)}return F.uniformsList}function Kn(F,q){let te=Fe.get(F);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function Rr(F,q,te,j,Q){q.isScene!==!0&&(q=fe),qe.resetTextureUnits();let Ce=q.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,Ie=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Tt.workingColorSpace,Oe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,je=B.get(j.envMap||He,Oe),pt=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,mt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ze=!!te.morphAttributes.position,Mt=!!te.morphAttributes.normal,Ht=!!te.morphAttributes.color,Vt=Vi;j.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Vt=P.toneMapping);let Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ct=Ot!==void 0?Ot.length:0,Ke=Fe.get(j),wn=S.state.lights;if(et===!0&&(st===!0||F!==k)){let Gt=F===k&&j.id===U;ae.setState(j,F,Gt)}let It=!1,_i=!1;j.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==wn.state.version||Q.isBatchedMesh&&Ke.batching===!1||!Q.isBatchedMesh&&Ke.batching===!0||Q.isBatchedMesh&&Ke.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ke.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ke.instancing===!1||!Q.isInstancedMesh&&Ke.instancing===!0||Q.isSkinnedMesh&&Ke.skinning===!1||!Q.isSkinnedMesh&&Ke.skinning===!0||Q.isInstancedMesh&&Ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ke.instancingMorph===!1&&Q.morphTexture!==null||Ke.envMap!==je||j.fog===!0&&Ke.fog!==Ce||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ae.numPlanes||Ke.numIntersection!==ae.numIntersection)||Ke.vertexAlphas!==pt||Ke.vertexTangents!==mt||Ke.morphTargets!==Ze||Ke.morphNormals!==Mt||Ke.morphColors!==Ht||Ke.morphTargetsCount!==Ct||Ke.numLightProbeGrids!==Ar(S.state.lightProbeGridArray)?It=!0:(Ke.outputColorSpace!==Ie||Ke.toneMapping!==Vt)&&(_i=!0):(It=!0,Ke.__version=j.version);let dn=Ke.currentProgram;(It===!0||_i===!0)&&(dn=_i===!0?su(j,q,Q,Ie,Vt):ji(j,q,Q),C&&j.isNodeMaterial&&C.onUpdateProgram(j,dn,Ke));let wi=!1,Vn=!1,Gn=!1,Rt=dn.getUniforms(),pn=Ke.uniforms;if(oe.useProgram(dn.program)&&(wi=!0,Vn=!0,Gn=!0),j.id!==U&&(U=j.id,Vn=!0),wi||k!==F){oe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Rt.setValue(Y,"projectionMatrix",F.projectionMatrix),Rt.setValue(Y,"viewMatrix",F.matrixWorldInverse);let on=Rt.map.cameraPosition;on!==void 0&&on.setValue(Y,pe.setFromMatrixPosition(F.matrixWorld)),ie.logarithmicDepthBuffer&&Rt.setValue(Y,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(Y,"isOrthographic",F.isOrthographicCamera===!0),k!==F&&(k=F,Vn=!0,Gn=!0)}if(Ke.needsLights&&(wn.state.sunShadowMap.length>0&&Rt.setValue(Y,"sunShadowMap",wn.state.sunShadowMap,qe),wn.state.directionalShadowMap.length>0&&Rt.setValue(Y,"directionalShadowMap",wn.state.directionalShadowMap,qe),wn.state.spotShadowMap.length>0&&Rt.setValue(Y,"spotShadowMap",wn.state.spotShadowMap,qe),wn.state.pointShadowMap.length>0&&Rt.setValue(Y,"pointShadowMap",wn.state.pointShadowMap,qe)),Q.isSkinnedMesh){Rt.setOptional(Y,Q,"bindMatrix"),Rt.setOptional(Y,Q,"bindMatrixInverse");let Gt=Q.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Rt.setValue(Y,"boneTexture",Gt.boneTexture,qe))}Q.isBatchedMesh&&(Rt.setOptional(Y,Q,"batchingTexture"),Rt.setValue(Y,"batchingTexture",Q._matricesTexture,qe),Rt.setOptional(Y,Q,"batchingIdTexture"),Rt.setValue(Y,"batchingIdTexture",Q._indirectTexture,qe),Rt.setOptional(Y,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Rt.setValue(Y,"batchingColorTexture",Q._colorsTexture,qe));let Wn=te.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ne.update(Q,te,dn),(Vn||Ke.receiveShadow!==Q.receiveShadow)&&(Ke.receiveShadow=Q.receiveShadow,Rt.setValue(Y,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=kw()),Vn){if(Rt.setValue(Y,"toneMappingExposure",P.toneMappingExposure),Ke.needsLights&&sn(pn,Gn),Ce&&j.fog===!0&&Se.refreshFogUniforms(pn,Ce),Se.refreshMaterialUniforms(pn,j,ee,ue,S.state.transmissionRenderTarget[F.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Gt=y,on=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(Gt.textures[on]=ci.texture,Gt.min[on]=ci.boundingBox.min,Gt.max[on]=ci.boundingBox.max,Gt.resolution[on]=ci.resolution,on++);for(let ci in Gt)Gt[ci].length=on;pn.probesSH.value=Gt.textures,pn.probesMin.value=Gt.min,pn.probesMax.value=Gt.max,pn.probesResolution.value=Gt.resolution}Mo.upload(Y,Rs(Ke),pn,qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Mo.upload(Y,Rs(Ke),pn,qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(Y,"center",Q.center),Rt.setValue(Y,"modelViewMatrix",Q.modelViewMatrix),Rt.setValue(Y,"normalMatrix",Q.normalMatrix),Rt.setValue(Y,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Gt=j.uniformsGroups;for(let on=0,ci=Gt.length;on<ci;on++){let il=Gt[on];tt.update(il,dn),tt.bind(il,dn)}}return dn}function sn(F,q){F.ambientLightColor.needsUpdate=q,F.lightProbe.needsUpdate=q,F.sunLights.needsUpdate=q,F.sunLightShadows.needsUpdate=q,F.directionalLights.needsUpdate=q,F.directionalLightShadows.needsUpdate=q,F.pointLights.needsUpdate=q,F.pointLightShadows.needsUpdate=q,F.spotLights.needsUpdate=q,F.spotLightShadows.needsUpdate=q,F.rectAreaLights.needsUpdate=q,F.hemisphereLights.needsUpdate=q}function bi(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(F,q,te){let j=Fe.get(F);j.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Fe.get(F.texture).__webglTexture=q,Fe.get(F.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,q){let te=Fe.get(F);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(F,q=0,te=0){V=F,A=q,O=te;let j=null,Q=!1,Ce=!1;if(F){let Ie=Fe.get(F);if(Ie.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(Y.FRAMEBUFFER,Ie.__webglFramebuffer),W.copy(F.viewport),K.copy(F.scissor),Z=F.scissorTest,oe.viewport(W),oe.scissor(K),oe.setScissorTest(Z),U=-1;return}else if(Ie.__webglFramebuffer===void 0)qe.setupRenderTarget(F);else if(Ie.__hasExternalTextures)qe.rebindTextures(F,Fe.get(F.texture).__webglTexture,Fe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let pt=F.depthTexture;if(Ie.__boundDepthTexture!==pt){if(pt!==null&&Fe.has(pt)&&(F.width!==pt.image.width||F.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(F)}}let Oe=F.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ce=!0);let je=Fe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(je[q])?j=je[q][te]:j=je[q],Q=!0):F.samples>0&&qe.useMultisampledRTT(F)===!1?j=Fe.get(F).__webglMultisampledFramebuffer:Array.isArray(je)?j=je[te]:j=je,W.copy(F.viewport),K.copy(F.scissor),Z=F.scissorTest}else W.copy(ce).multiplyScalar(ee).floor(),K.copy(_e).multiplyScalar(ee).floor(),Z=We;if(te!==0&&(j=I),oe.bindFramebuffer(Y.FRAMEBUFFER,j)&&oe.drawBuffers(F,j),oe.viewport(W),oe.scissor(K),oe.setScissorTest(Z),Q){let Ie=Fe.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ie.__webglTexture,te)}else if(Ce){let Ie=q;for(let Oe=0;Oe<F.textures.length;Oe++){let je=Fe.get(F.textures[Oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Oe,je.__webglTexture,te,Ie)}}else if(F!==null&&te!==0){let Ie=Fe.get(F.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ie.__webglTexture,te)}U=-1};function Qi(F){let q=Fe.get(F);return(q.__readFormat!==F.format||q.__readType!==F.type)&&(q.__readFormat=F.format,q.__readType=F.type,q.__formatReadable=ie.textureFormatReadable(F.format),q.__typeReadable=ie.textureTypeReadable(F.type)),q}this.readRenderTargetPixels=function(F,q,te,j,Q,Ce,He,Ie=0){if(!(F&&F.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){oe.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{let je=F.textures[Ie],pt=je.format,mt=je.type;F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ie);let Ze=Qi(je);if(Ze.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=F.width-j&&te>=0&&te<=F.height-Q&&Y.readPixels(q,te,j,Q,Me.convert(pt),Me.convert(mt),Ce)}finally{let je=V!==null?Fe.get(V).__webglFramebuffer:null;oe.bindFramebuffer(Y.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(F,q,te,j,Q,Ce,He,Ie=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(q>=0&&q<=F.width-j&&te>=0&&te<=F.height-Q){oe.bindFramebuffer(Y.FRAMEBUFFER,Oe);let je=F.textures[Ie],pt=je.format,mt=je.type;F.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ie);let Ze=Qi(je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Mt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ce.byteLength,Y.STREAM_READ),Y.readPixels(q,te,j,Q,Me.convert(pt),Me.convert(mt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Ht=V!==null?Fe.get(V).__webglFramebuffer:null;oe.bindFramebuffer(Y.FRAMEBUFFER,Ht);let Vt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Nm(Y,Vt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Mt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ce),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Mt),Y.deleteSync(Vt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,q=null,te=0){let j=Math.pow(2,-te),Q=Math.floor(F.image.width*j),Ce=Math.floor(F.image.height*j),He=q!==null?q.x:0,Ie=q!==null?q.y:0;qe.setTexture2D(F,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,te,0,0,He,Ie,Q,Ce),oe.unbindTexture()},this.copyTextureToTexture=function(F,q,te=null,j=null,Q=0,Ce=0){let He,Ie,Oe,je,pt,mt,Ze,Mt,Ht,Vt=F.isCompressedTexture?F.mipmaps[Ce]:F.image;if(te!==null)He=te.max.x-te.min.x,Ie=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,je=te.min.x,pt=te.min.y,mt=te.isBox3?te.min.z:0;else{let Rt=Math.pow(2,-Q);He=Math.floor(Vt.width*Rt),Ie=Math.floor(Vt.height*Rt),F.isDataArrayTexture?Oe=Vt.depth:F.isData3DTexture?Oe=Math.floor(Vt.depth*Rt):Oe=1,je=0,pt=0,mt=0}j!==null?(Ze=j.x,Mt=j.y,Ht=j.z):(Ze=0,Mt=0,Ht=0);let Ot=Me.convert(q.format),Ct=Me.convert(q.type),Ke;q.isData3DTexture?(qe.setTexture3D(q,0),Ke=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(qe.setTexture2DArray(q,0),Ke=Y.TEXTURE_2D_ARRAY):(qe.setTexture2D(q,0),Ke=Y.TEXTURE_2D),oe.activeTexture(Y.TEXTURE0),oe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),oe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),oe.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let wn=oe.getParameter(Y.UNPACK_ROW_LENGTH),It=oe.getParameter(Y.UNPACK_IMAGE_HEIGHT),_i=oe.getParameter(Y.UNPACK_SKIP_PIXELS),dn=oe.getParameter(Y.UNPACK_SKIP_ROWS),wi=oe.getParameter(Y.UNPACK_SKIP_IMAGES);oe.pixelStorei(Y.UNPACK_ROW_LENGTH,Vt.width),oe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Vt.height),oe.pixelStorei(Y.UNPACK_SKIP_PIXELS,je),oe.pixelStorei(Y.UNPACK_SKIP_ROWS,pt),oe.pixelStorei(Y.UNPACK_SKIP_IMAGES,mt);let Vn=F.isDataArrayTexture||F.isData3DTexture,Gn=q.isDataArrayTexture||q.isData3DTexture;if(F.isDepthTexture){let Rt=Fe.get(F),pn=Fe.get(q),Wn=Fe.get(Rt.__renderTarget),Gt=Fe.get(pn.__renderTarget);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,Wn.__webglFramebuffer),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let on=0;on<Oe;on++)Vn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,Q,mt+on),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(q).__webglTexture,Ce,Ht+on)),Y.blitFramebuffer(je,pt,je+He,pt+Ie,Ze,Mt,Ze+He,Mt+Ie,Y.DEPTH_BUFFER_BIT,Y.NEAREST);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Q!==0||F.isRenderTargetTexture||Fe.has(F)){let Rt=Fe.get(F),pn=Fe.get(q);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,T),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,L);for(let Wn=0;Wn<Oe;Wn++)Vn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Rt.__webglTexture,Q,mt+Wn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Rt.__webglTexture,Q),Gn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pn.__webglTexture,Ce,Ht+Wn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pn.__webglTexture,Ce),Q!==0?Y.blitFramebuffer(je,pt,je+He,pt+Ie,Ze,Mt,Ze+He,Mt+Ie,Y.COLOR_BUFFER_BIT,Y.NEAREST):Gn?Y.copyTexSubImage3D(Ke,Ce,Ze,Mt,Ht+Wn,je,pt,He,Ie):Y.copyTexSubImage2D(Ke,Ce,Ze,Mt,je,pt,He,Ie);oe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),oe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Gn?F.isDataTexture||F.isData3DTexture?Y.texSubImage3D(Ke,Ce,Ze,Mt,Ht,He,Ie,Oe,Ot,Ct,Vt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ke,Ce,Ze,Mt,Ht,He,Ie,Oe,Ot,Vt.data):Y.texSubImage3D(Ke,Ce,Ze,Mt,Ht,He,Ie,Oe,Ot,Ct,Vt):F.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ce,Ze,Mt,He,Ie,Ot,Ct,Vt.data):F.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ce,Ze,Mt,Vt.width,Vt.height,Ot,Vt.data):Y.texSubImage2D(Y.TEXTURE_2D,Ce,Ze,Mt,He,Ie,Ot,Ct,Vt);oe.pixelStorei(Y.UNPACK_ROW_LENGTH,wn),oe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,It),oe.pixelStorei(Y.UNPACK_SKIP_PIXELS,_i),oe.pixelStorei(Y.UNPACK_SKIP_ROWS,dn),oe.pixelStorei(Y.UNPACK_SKIP_IMAGES,wi),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ke),oe.unbindTexture()},this.initRenderTarget=function(F){Fe.get(F).__webglFramebuffer===void 0&&qe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?qe.setTextureCube(F,0):F.isData3DTexture?qe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?qe.setTexture2DArray(F,0):qe.setTexture2D(F,0),oe.unbindTexture()},this.resetState=function(){A=0,O=0,V=null,oe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function M0(r,e){let t=null,n=new b;return{set(i){t=i},get reserve(){return!!t?.reserve},get glint(){return t?.glint??0},aim(){t&&(e.angle=t.angle,e.tilt=t.tilt,e.zoom=t.zoom)},compose(i,s){let o=r.view;o.offsetX=-(t?.x??0)*o.fullWidth,o.offsetY=-(.08+(t?.y??0))*o.fullHeight,t?.orbit&&(n.subVectors(s,i).multiplyScalar(t.orbit),r.position.add(n),i.add(n))}}}var S0={graphics:null,palette:0,rear:!1,viewer:!1,study:"scene",light:"auto",quality:"balanced",framing:.5,follow:!0,feed:!0,subtle:!1,familiar:0},E0={economy:{pixels:104e4,active:30,still:15,sleep:6},balanced:{pixels:2073600,active:60,still:30,sleep:8},fine:{pixels:414e4,active:60,still:60,sleep:12}};function Ve(r,e=0,t=1){return Math.max(e,Math.min(t,r))}function it(r){let e=Ve(r);return e*e*(3-2*e)}function ka(r=new Date){return r.getHours()+r.getMinutes()/60+r.getSeconds()/3600}function sh(r,e){let t=r==="auto"?e:{dawn:6.5,day:12,dusk:18.45,night:23}[r],n=it((t-5)/2.8)*(1-it((t-17)/3)),i=it(1-Math.abs(t-18.45)/2.3),s=it(1-Math.abs(t-6.5)/2.4),o=1-it(n/.48),a=t<5||t>=20?"night":t<8?"dawn":t>=17?"dusk":"day";return{sun:n,amber:i,mist:s,dark:o,phase:a,t}}function zw(r,e,t,n){let i=Math.min(t,Math.sqrt(E0[n].pixels/(r*e)),4096/Math.max(r,e));return{w:Math.max(1,Math.floor(r*i)),h:Math.max(1,Math.floor(e*i)),scale:i}}function T0(r,e,t,n,i,s=8192,o=[4,2]){let a=Math.max(r,e),l=Math.min(r,e),c=i?.panel?Math.min(Math.max(...i.panel)/a,Math.min(...i.panel)/l):t,h=Math.min(3840/a,Math.sqrt(3840*2160/(r*e))),u=!i||i.resolution==="auto"?zw(r,e,t,i?.base??n).scale:Math.min(c,h,i.resolution==="native"?1/0:Number(i.resolution)/l),d=Math.min(u,s/a),f=Math.max(1,Math.floor(r*d+1e-7)),p=Math.max(1,Math.floor(e*d+1e-7)),v=i?.resolution==="2160"?Math.min(h,2160/l)/d:1,g=Math.min(v*(i?.supersample??1),s/Math.max(f,p)),m=Math.round(f*g),x=Math.round(p*g),w=i?.samples??4,y=w===0?0:o.includes(w)?w:o.includes(4)?4:o.includes(2)?2:0,M=i?.full??n!=="economy",S=i?.depth??(n==="economy"?0:2),_=Ve(55*(p/1e3),35,95)*[0,.48,1,1.6][S]*g;return{width:f,height:p,innerWidth:m,innerHeight:x,samples:y,full:M,depth:S,aperture:_,factor:g}}function oh(r,e,t,n=null,i=!1){if(i)return 60;let s=E0[n?.base??r],o=n?Math.min(n.active,n.idle):s.still;return t?Math.min(o,s.sleep):e?n?.active??s.active:o}var ih=class{side=0;x=0;y=0;at=-10;near=-1;watching=!1;reset(){this.at=-10,this.near=-1,this.watching=!1}sample(e,t,n,i,s,o,a,l){let c=e-this.at,h=t-this.x,u=n-this.y;this.x=t,this.y=n,this.at=e;let d=c<=0||c>.18,f=Math.hypot(h,u),p=d?0:f/Math.max(.012,c),v=Math.hypot(t-i,n-s);this.side=Math.sign(i-t+h)||1;let g=d||!f?0:(Math.hypot(t-h-i,n-u-s)-v)/f;if((o>.48||c>1)&&(this.near=-1,this.watching=!1),o>.65)return"ignore";if(!l&&g>.45&&o<.46){let m=p*g*(1-.55*o);if(m>4.5+a*3)return"escape";if(m>1.85+a*1.65)return"startle"}if(o<.32&&p<1.1){if(this.near<0&&(this.near=e),!this.watching&&e-this.near>.32+.3*(1-a))return this.watching=!0,"watch"}else this.near=-1;return"notice"}},rh=class{t=0;trust=0;alert=0;hunger=.46;drowsy=0;night=!1;protein=.42;fatigue=.12;upkeep=.31;curiosity=.27;stress=0;lastMeal=-100;lastTouch=0;napUntil=0;nextStartle=0;restAt=0;calmAt=0;random;constructor(e,t=Math.random){this.trust=Ve(e),this.random=t}get quietTime(){return this.t-this.lastTouch}get recovering(){return this.t<this.calmAt}get available(){return!this.night&&this.t>=this.napUntil&&this.drowsy<.08&&!this.recovering}get state(){return this.recovering?"alert":this.drowsy>.65&&(this.night||this.t<this.napUntil)?"sleep":this.night||this.t<this.napUntil?"settling":this.drowsy>=.08?"waking":"awake"}lighting(e){let t=e>=(this.night?.38:.65);t!==this.night&&(this.night=t,this.nextStartle=0,this.napUntil=0,this.restAt=this.t+6+6*this.random(),t||(this.fatigue=Math.min(.22,this.fatigue)))}disturb(e){this.lastTouch=this.t,this.napUntil=0,this.alert=Ve(this.alert+e)}alarm(e){return e&&this.t<this.nextStartle?!1:(this.nextStartle=this.t+(this.night?35:14),this.withdraw(),e&&!this.night&&(this.trust=Ve(this.trust-.025)),!0)}withdraw(){this.calmAt=this.t+(this.night?3:2.2),this.restAt=this.calmAt+3,this.stress=Ve(this.stress+.62),this.disturb(1)}eat(e,t=.16,n="prey"){!(t>0)||!Number.isFinite(t)||(this.hunger=Ve(this.hunger-t),n==="prey"&&(this.protein=Ve(this.protein-.44)),e&&(this.trust=Ve(this.trust+.085)),this.lastMeal=this.t)}nap(e){this.available&&(this.napUntil=this.t+Ve(e,4,24))}step(e,t,n,i,s=!1){this.lighting(t),this.t+=e;let o=1-this.drowsy,a=i?1:0,l=s?Ve((.58-this.hunger)/.22):1;this.hunger=Ve(this.hunger+e*((this.night?5e-5:.0032)*o*l+.012*a)),this.protein=Ve(this.protein+e*o/420),this.fatigue=Ve(this.fatigue+e*(.065*a+.005*this.stress+(n?.003:-.004)-.04*this.drowsy)),this.upkeep=Ve(this.upkeep+e*(.0032*o+.022*a)),this.curiosity=Ve(this.curiosity+e*(.008*o-.014*this.stress)),this.stress*=Math.exp(-e/42),this.alert*=Math.exp(-e/6);let c=!n&&(this.t<this.napUntil||this.night&&this.t>=this.restAt),h=c?1:this.night&&!n&&!this.recovering?.24:0,u=this.recovering?5:c?.68:1.15;this.drowsy+=(h-this.drowsy)*(1-Math.exp(-e*u))}};function Hw(){let r=new zt;r.name="hoverfly";let e=new En(1,12,8),t=new Pt({color:2431248,roughness:.4}),n=new Pt({color:16757558,emissive:7682048,roughness:.58}),i=new hn({color:16774850,transparent:!0,opacity:.66,depthWrite:!1});function s(a,l,c,h,u,d,f){let p=new rt(e,a);return p.position.set(l,c,h),p.scale.set(u,d,f),r.add(p),p}s(t,0,0,.022,.014,.014,.012),s(n,0,0,.004,.015,.014,.013),s(t,0,0,-.014,.014,.013,.018),s(n,0,0,-.022,.013,.012,.006);let o=[-1,1].map(a=>{let l=s(i,0,.009,.005,.029,.0017,.011);return l.geometry=e.clone().translate(a,0,0),l});return r.visible=!1,{body:r,wings:o}}var xr=(r,e,t)=>ut.smootherstep(r,e,t);function A0(r,e,t){let{body:n,wings:i}=Hw();r.add(n);let s=new b,o=new b,a=new b,l=new b,c=!1,h=0,u=0,d=0,f=-1,p=0;function v(m,x){let w=xr(m,.67,1.38),y=xr(m,1.42,1.91),M=xr(m,1.93,2.51);return x.set(1.065+.28*w-.26*y+.39*M,1.01+.25*w-.28*y+.31*M,.84-.18*w+.32*y-.24*M)}function g(m,x,w,y,M){d=m;let S=m-.15;v(S,M);let _=xr(m,.68,1.62)-xr(m,1.66,2.15)+xr(m,2.17,2.74),E=1.08+.36*_;if(y.set(Math.sin(E),-.04+.1*_,Math.cos(E)).normalize(),M.addScaledVector(y,-.135),o.copy(n.position).negate(),w&&f<0&&x<2.52&&(f=x,l.copy(n.position)),f>=0)n.position.copy(l);else{v(x,n.position);let T=1-xr(x,0,.62);n.position.x+=.36*T,n.position.z-=.87*T,n.position.y+=.14*Math.sin(x*5.1)*T+.018*Math.sin(x*15),n.position.x+=.01*Math.sin(x*21)}let N=f<0?xr(x,2.52,3.53):xr(x-f,0,.55);n.position.x+=2.1*N,n.position.y+=1.6*N,n.position.z-=.81*N,n.visible=N<1,n.scale.setScalar(1.17*it(d*7)),o.add(n.position);let P=Math.atan2(o.x,o.z)-n.rotation.y,D=n.rotation.y+Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-11*(x-p)));p=x,n.rotation.set(-.17*Math.sin(7*x),D,0,"YXZ");let C=.57+.49*Math.sin(x*213),I=.22*Math.cos(x*213);i[0].rotation.set(I,-.45,-C,"ZXY"),i[1].rotation.set(I,.45,C,"ZXY")}return{get active(){return c},get target(){return n.position},begin(){h++,c=!0,d=p=0,f=-1,n.rotation.y=-.75,n.position.set(1.425,1.01,-.03)},finish(){u++,c=!1,n.visible=!1},track:g,explain(){t.billTip(a);let m=a.distanceTo(n.position);s.copy(n.position).project(e),a.project(e);let x=c?f>=0||d>=2.52?"return":d<.34?"watch":d<1.42?"follow":d<1.93?"dodge":"dash":"idle";return{active:c,started:h,finished:u,phase:x,t:d,visible:n.visible,x:(s.x+1)/2,y:(1-s.y)/2,position:n.position.toArray(),billX:(a.x+1)/2,billY:(1-a.y)/2,distance:m}}}}var R0={round:1,cup:.5,fine:!0,spacing:.8,fuzz:0},Ms={name:"Lampornis calolaemus",seed:1207,sections:[{y:-.07,z:-.32,a:60,w:.035,rd:.03,rv:.035},{y:.04,z:-.245,a:60,w:.15,rd:.105,rv:.13},{y:.17,z:-.165,a:63,w:.225,rd:.16,rv:.2},{y:.34,z:-.09,a:68,w:.262,rd:.185,rv:.25},{y:.52,z:-.035,a:76,w:.258,rd:.185,rv:.245},{y:.67,z:-.005,a:84,w:.236,rd:.185,rv:.212},{y:.775,z:.008,a:80,w:.205,rd:.182,rv:.19},{y:.887,z:.052,a:62,w:.15,rd:.17,rv:.17},{y:.926,z:.116,a:38,w:.117,rd:.14,rv:.14},{y:.925,z:.195,a:18,w:.066,rd:.09,rv:.07},{y:.905,z:.245,a:8,w:.03,rd:.032,rv:.028}],throat:[4.5,7.3],spine:{tail:.3,hips:1.9,spine:3,chest:4.1,neck1:5.3,neck2:5.95,head:6.55},eye:{s:7.8,phi:.535,radius:.037,inset:.84},bill:{length:.44,radius:.02,droop:.022,color:460551},skin:1840662,shading:{flank:.6,under:.6,patch:.3,gold:5921324,goldAmount:.22},looks:{body:{width:.03,aspect:2.1,rowStep:.3,tilt:13,lift:1,cup:.3,round:.7,loose:.55,fuzz:.3,base:2104356,tip:5195350,iri:4885036,iriGraze:9071132,iriStrength:.12,iriPower:6,iriAlign:0,jitter:.5,sparkle:.6},belly:{width:.033,aspect:2.5,rowStep:.24,tilt:11,lift:1.2,cup:.25,round:.65,loose:.75,base:2630191,tip:6970485,iri:6982186,iriGraze:9071146,iriStrength:.1,iriPower:5,iriAlign:0,jitter:.5,sparkle:.6},flank:{width:.036,aspect:2.8,rowStep:.24,tilt:12,lift:1.3,cup:.2,round:.55,loose:.9,base:2301226,tip:6313066,iri:5925434,iriGraze:6965802,iriStrength:.06,iriPower:4,iriAlign:0,jitter:.5,sparkle:.7},down:{width:.04,aspect:2.6,rowStep:.24,tilt:26,lift:1.4,cup:.15,round:.5,loose:1,base:1840664,tip:4207930,iri:16777215,iriGraze:16777215,iriStrength:0,iriPower:2,iriAlign:0,jitter:.3},back:{width:.03,aspect:2,rowStep:.31,tilt:11,lift:.9,cup:.35,round:.75,loose:.45,fuzz:.3,base:2039078,tip:4867669,iri:3840570,iriGraze:9071128,iriStrength:.24,iriPower:7,iriAlign:0,jitter:.5,sparkle:.45},scapular:{width:.042,aspect:3.3,rowStep:.24,tilt:21,lift:.8,cup:.3,round:.6,loose:.6,fuzz:.4,base:2170408,tip:5327964,iri:3836474,iriGraze:9071128,iriStrength:.2,iriPower:6,iriAlign:0,jitter:.5,sparkle:.5},collar:{width:.027,aspect:1.45,rowStep:.36,tilt:12,lift:.8,cup:.35,round:1,loose:.3,spacing:.7,fuzz:.12,base:1184536,tip:2369580,iri:2072672,iriGraze:678490,iriStrength:.32,iriPower:12,iriAlign:.3,iriAim:[0,.1,1],jitter:.55,sparkle:.6},head:{width:.017,aspect:1.8,rowStep:.34,tilt:12,lift:.45,cup:.35,round:.9,loose:.4,fuzz:.22,base:1184279,tip:2763315,iri:1866320,iriGraze:5263386,iriStrength:.28,iriPower:7,iriAlign:0,jitter:.45,sparkle:.4},mask:{width:.012,aspect:1.7,rowStep:.36,tilt:10,lift:.2,cup:.3,round:.9,loose:.35,fuzz:.25,base:263173,tip:789517,iri:1054752,iriGraze:0,iriStrength:.04,iriPower:4,iriAlign:0,jitter:.2},velvet:{width:.015,aspect:1.6,rowStep:.28,tilt:6,lift:.15,cup:.2,round:.7,loose:.8,fuzz:.7,base:262915,tip:985865,iri:0,iriGraze:0,iriStrength:0,iriPower:2,iriAlign:0,jitter:.2},stripe:{width:.012,aspect:2.6,rowStep:.24,tilt:6,lift:.2,cup:.15,round:.5,loose:.95,fuzz:1,base:11841962,tip:15526885,iri:16777215,iriGraze:16777215,iriStrength:0,iriPower:2,iriAlign:0,jitter:.2},covert:{width:.046,aspect:2.6,rowStep:.33,tilt:9,lift:.7,cup:.3,round:.7,loose:.4,base:2170151,tip:5129816,iri:3832400,iriGraze:5917226,iriStrength:.18,iriPower:6,iriAlign:0,jitter:.4,sparkle:.5},undertail:{width:.04,aspect:2.9,rowStep:.26,tilt:10,lift:.8,cup:.2,round:.6,loose:.8,base:7827564,tip:13617342,iri:16777215,iriGraze:16777215,iriStrength:0,iriPower:2,iriAlign:0,jitter:.3},wingCovert:{width:.03,aspect:2.3,rowStep:.4,tilt:7,lift:0,cup:.3,round:.8,loose:.22,fuzz:0,base:1512732,tip:4012104,iri:4872824,iriGraze:5917242,iriStrength:.06,iriPower:6,iriAlign:0,jitter:.4,sparkle:.6},gorget:{...R0,width:.052,aspect:1,rowStep:.3,tilt:8,lift:.5,spacing:.6,base:1706510,tip:4527900,iri:8007935,iriGraze:12595338,iriStrength:2,iriPower:4.2,iriAlign:.74,iriAim:[0,-.5,.87],jitter:.34,channel:"gorget"},crown:{...R0,width:.019,aspect:1.3,rowStep:.34,tilt:10,lift:.4,fuzz:.45,sparkle:.5,loose:.12,base:330507,tip:662554,iri:1368772,iriGraze:1726680,iriStrength:2.3,iriPower:5,iriAlign:.8,iriAim:[0,-.24,1],jitter:.55,channel:"crown"}},tracts:[{name:"belly",look:"belly",region:{kind:"band",s:[0,3.7],phi:[0,.45],soft:.6}},{name:"flank",look:"flank",region:{kind:"band",s:[1.2,4.2],phi:[.3,.52],soft:.5}},{name:"back",look:"back",region:{kind:"band",s:[.9,6.2],phi:[.55,1]}},{name:"scapular",look:"scapular",region:{kind:"band",s:[3.7,5.6],phi:[.56,.84],soft:.3}},{name:"wingPit",look:"down",region:{kind:"blob",at:[3.8,.44],r:[.3,.035],soft:.5}},{name:"tailCoverts",look:"covert",region:{kind:"band",s:[0,1.15],phi:[0,1]}},{name:"undertail",look:"undertail",region:{kind:"band",s:[0,1.35],phi:[0,.4],soft:.3}},{name:"collar",look:"collar",region:{kind:"blob",at:[4.5,0],r:[.72,.44],soft:.6}},{name:"head",look:"head",region:{kind:"band",s:[6,11],phi:[0,1]}},{name:"velvet",look:"velvet",region:{kind:"blob",at:[8,0],r:[2.25,.63],pow:3,soft:.2}},{name:"mask",look:"mask",region:{kind:"blob",at:[8.3,.5],r:[1,.11]}},{name:"gorget",look:"gorget",region:{kind:"blob",at:[6.35,0],r:[1.4,.27],pow:3}},{name:"chin",look:"gorget",region:{kind:"blob",at:[7.7,0],r:[1.05,.17]}},{name:"crown",look:"crown",region:{kind:"blob",at:[8.5,1],r:[1.3,.4]}},{name:"postocular",look:"stripe",region:{kind:"streak",from:[7.5,.57],to:[6.3,.6],r:[.12,.025]}}],wing:{shoulder:[.185,.64,-.06],upper:.1,fore:.13,hand:.17,primaries:10,secondaries:6,primaryLen:[.34,.9],secondaryLen:[.27,.2],primaryWidth:.062,secondaryWidth:.064,rest:{from:[5.1,93],to:[.6,147],width:[.05,.105,.04],height:.034,cross:[.8,-.02]},color:3878193,sheen:8021618},tail:{rectrices:5,length:[.61,.66],width:.13,droop:62,restFan:.35,maxFan:11,color:1909292},legs:{spread:.075,hip:[.085,.11,-.05],toe:.085,perchRadius:.0405,color:1446159},behaviour:{breathHz:[3.4,5.2],holdCalm:[.4,1.8],holdAlert:[.22,.9],saccade:[.038,42e-5],neckShare:[.22,.3],blinkEvery:[1.8,5.5],ruffleEvery:[60,110],tailEvery:[3,9],wingEvery:[9,22],billUp:14}};var ah=.0085,za=[{start:-.12,arc:.95,x:-.03},{start:-.12,arc:1.1,x:.002},{start:-.12,arc:.98,x:.034},{start:.05,arc:-.96,x:-.006}];function Kf(r,e){return r.arc*e.toe/(e.perchRadius+ah)}function C0(r,e,t,n){let i=n.perchRadius+ah*.9;za.forEach((s,o)=>{let a="toe."+e+"."+(o+1),l=(s.start+Kf(s,n))/2,c=new b(Math.sign(t.x)*s.x/2,i*Math.cos(l)-n.perchRadius,i*Math.sin(l));r(a,"foot."+e,t),r("distal."+a,a,c.add(t))})}function P0(r,e){let t=r.getAttribute("position").count;if(t%e)throw Error("Unexpected toe topology");let n=new Float32Array(t);for(let i=0;i<e;i++){let s=Math.max(0,Math.min(1,(i/(e-1)-.31)/.38));n.fill(s*s*(3-2*s),i*t/e,(i+1)*t/e)}return r.setAttribute("curl",new Je(n,1))}function tn(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ze=(r,e,t)=>r<e?e:r>t?t:r,Vw=r=>ze(r,0,1),he=(r,e,t)=>r+(e-r)*t,Ne=Math.PI/180;function le(r,e,t){let n=Vw((t-r)/(e-r));return n*n*(3-2*n)}function oi(r,e){let t=r.length,n=ze(e,0,t-1),i=Math.min(Math.floor(n),t-2),s=n-i,o=r[Math.max(i-1,0)],a=r[i],l=r[i+1],c=r[Math.min(i+2,t-1)];return .5*(2*a+(-o+l)*s+(2*o-5*a+4*l-c)*s*s+(-o+3*a-3*l+c)*s*s*s)}function un(r,e,t,n){return he(r,e,1-Math.exp(-t*n))}function lh(r,e,t,n){return r+Math.atan2(Math.sin(e-r),Math.cos(e-r))*(1-Math.exp(-t*n))}function I0(r,e){let t=r*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function jt(r,e=0){let t=Math.floor(r),n=r-t,i=n*n*(3-2*n);return he(I0(t,e),I0(t+1,e),i)*2-1}var Ae=(r,e,t)=>e+(t-e)*r();function L0(r,e,t,n=2){return e+(t-e)*Math.pow(r(),n)}var kn=class{constructor(e=6,t=.5){this.freq=e;this.zeta=t}x=0;v=0;step(e,t){let n=this.freq*Math.PI*2,i=Math.max(1,Math.ceil(t*this.freq*8)),s=t/i;for(let o=0;o<i;o++)this.v+=(-n*n*(this.x-e)-2*this.zeta*n*this.v)*s,this.x+=this.v*s;return this.x}kick(e){this.v+=e}};var ch=["tail","hips","spine","chest","neck1","neck2","head"],hh=class{constructor(e){this.species=e;let t=e.sections;this.count=t.length,this.ys=t.map(n=>n.y),this.zs=t.map(n=>n.z),this.as=t.map(n=>n.a*Ne),this.ws=t.map(n=>n.w),this.rds=t.map(n=>n.rd),this.rvs=t.map(n=>n.rv)}count;ys;zs;as;ws;rds;rvs;a=new b;b=new b;c=new b;get sMax(){return this.count-1}center(e,t){return t.set(0,oi(this.ys,e),oi(this.zs,e))}axis(e,t){let n=oi(this.as,e);return t.set(0,Math.sin(n),Math.cos(n))}point(e,t,n){let i=oi(this.as,e),s=Math.max(oi(this.ws,e),.004),o=Math.max(oi(this.rds,e),.004),a=Math.max(oi(this.rvs,e),.004),l=Math.cos(t),c=Math.sin(t),h=1+.06*Math.sin(t*2)**2,u=-l*(l>0?a:o)*h,d=oi(this.ys,e),f=oi(this.zs,e);n.set(c*s*h,d+Math.cos(i)*u,f-Math.sin(i)*u);let p=this.wingBulge(e,t);if(p>0){let v=Math.hypot(n.x,n.y-d,n.z-f)||1,g=1+p/v;n.set(n.x*g,d+(n.y-d)*g,f+(n.z-f)*g)}return n}surface(e,t,n){let s=ze(e,0,this.sMax);this.point(s,t,n.p);let o=Math.max(s-.01,0),a=Math.min(s+.01,this.sMax);return this.point(a,t,this.a).sub(this.point(o,t,this.b)),this.point(s,t+.01,this.b).sub(this.point(s,t-.01,this.c)),n.n.crossVectors(this.b,this.a).normalize(),n.t.copy(this.a).multiplyScalar(-1),n.t.addScaledVector(n.n,-n.t.dot(n.n)).normalize(),n}wingHalfWidth(e){let[t,n,i]=this.species.wing.rest.width;return e<.35?he(t,n,le(0,.35,e)):he(n,i,le(.35,1,e))}wingHalfAngle(e,t){let n=(oi(this.ws,e)+(oi(this.rds,e)+oi(this.rvs,e))/2)/2;return this.wingHalfWidth(t)/Math.max(n,.03)}wingUV(e,t){let n=this.species.wing.rest,i=Math.PI*2,s=(t%i+i)%i;s>Math.PI&&(s=i-s);let o=(n.from[0]-e)/(n.from[0]-n.to[0]),a=ze(o,0,1),l=he(n.from[1],n.to[1],a)*Ne;return{u:o,v:(s-l)/this.wingHalfAngle(e,a)}}wingAt(e,t,n){let i=this.species.wing.rest,s=he(i.from[0],i.to[0],e),o=he(i.from[1],i.to[1],ze(e,0,1))*Ne+t*this.wingHalfAngle(ze(s,0,this.sMax),ze(e,0,1));return{s,ang:n>0?o:Math.PI*2-o}}wingBulge(e,t){let{u:n,v:i}=this.wingUV(e,t);if(n<=0||n>=1||Math.abs(i)>=1)return 0;let s=1-i*i;return this.species.wing.rest.height*le(0,.1,n)*(1-le(.8,1,n))*s*s}front=null;frontLength(e){if(!this.front){this.front=[0];for(let s=1;s<=this.sMax*20;s++)this.front.push(this.front[s-1]+this.point(s/20,0,this.a).distanceTo(this.point((s-1)/20,0,this.b)))}let n=ze(e,0,this.sMax)*20,i=Math.min(Math.floor(n),this.front.length-2);return he(this.front[i],this.front[i+1],n-i)}frontAt(e){this.frontLength(0);let t=this.front,n=0,i=t.length-1;if(e<=0)return 0;if(e>=t[i])return this.sMax;for(;i-n>1;){let s=n+i>>1;t[s]<=e?n=s:i=s}return(n+(e-t[n])/Math.max(t[i]-t[n],1e-9))/20}weights(e){let t=this.species.spine;for(let n=0;n<ch.length-1;n++){let i=ch[n],s=ch[n+1];if(e<=t[s]||n===ch.length-2){let o=le(t[i],t[s],e);return[i,1-o,s,o]}}return["head",1,"head",0]}skin(e,t){let n=this.species.spine,i=.5+.5*Math.cos(t),s=this.weights(e),a=.6*(le(n.hips-.4,n.spine,e)*(1-le(n.chest+.2,n.neck1+.3,e)))*(.35+.65*i),[l,c]=this.species.throat,h=le(.25,.85,i)*le(l-.9,l,e),u=ze((this.frontLength(e)-this.frontLength(l))/(this.frontLength(c)-this.frontLength(l)),0,1),d=new Map,f=(g,m)=>d.set(g,(d.get(g)??0)+m);f(s[0],s[1]*(1-a)*(1-h)),f(s[2],s[3]*(1-a)*(1-h)),f("sternum",a*(1-h*u*(2-u))),f("throat",(1-a)*h*(1-u)*(1-u)),f("gular",h*2*u*(1-u)),f("head",h*u*u);let p=[...d].sort((g,m)=>m[1]-g[1]).slice(0,4);for(;p.length<4;)p.push(["root",0]);let v=p.reduce((g,m)=>g+m[1],0);return{bones:p.map(g=>g[0]),weights:p.map(g=>g[1]/v)}}bodyCoord(e){return 1-ze(e/this.sMax,0,1)}};var fn=["L","R"],Tn=r=>r==="L"?1:-1,Gw=r=>new b(r[0],r[1],r[2]),$f=new b,F0=new b,uh=new b,Ww=new $e;function Xi(r,e,t=new at){return uh.copy(r).normalize(),$f.crossVectors(e,uh).normalize(),F0.crossVectors(uh,$f),t.setFromRotationMatrix(Ww.makeBasis($f,F0,uh))}var Ha=(r,e)=>new b(r.x*e,r.y,r.z);function N0(r){let e=new hh(r),t={},n=[],i={};function s(C,I,T,L=new at){let A=new Hr;A.name=C;let O={pos:new b,quat:new at,worldPos:T.clone(),worldQuat:L.clone()};if(I){let V=i[I],U=V.worldQuat.clone().invert();O.pos.copy(T).sub(V.worldPos).applyQuaternion(U),O.quat.copy(U).multiply(L),t[I].add(A)}else O.pos.copy(T),O.quat.copy(L);return A.position.copy(O.pos),A.quaternion.copy(O.quat),t[C]=A,i[C]=O,n.push(A),A}let o=C=>e.center(C,new b),a=r.spine,l=s("root",null,new b);s("hips","root",o(a.hips)),s("spine","hips",o(a.spine)),s("chest","spine",o(a.chest)),s("neck1","chest",o(a.neck1)),s("neck2","neck1",o(a.neck2)),s("head","neck2",o(a.head)),s("throat","chest",o(a.head)),s("gular","chest",e.point((r.throat[0]+r.throat[1])/2,0,new b)),s("sternum","chest",e.point(a.spine+.4,0,new b));let c=o(e.sMax),h=e.axis(e.sMax,new b),u=Xi(h,new b(0,1,0));s("bill","head",c,u),s("jaw","head",c.clone().add(new b(0,-.012,-.04)),u);let d=new b(0,0,1).applyQuaternion(u),f=new b(0,1,0).applyQuaternion(u),p=r.bill.length,v=C=>c.clone().addScaledVector(d,C*p).addScaledVector(f,-.004-r.bill.droop*C*C);s("tongue.1","jaw",v(.06),u),s("tongue.2","tongue.1",v(.5),u),s("tongue.3","tongue.2",v(.7),u);let g={},m={p:new b,n:new b,t:new b};for(let C of fn){let I=Tn(C);e.surface(r.eye.s,r.eye.phi*Math.PI,m);let T=m.n.clone().multiplyScalar(.7).add(new b(.3,.02,.04)).normalize(),L=m.p.clone().addScaledVector(T,-r.eye.radius*r.eye.inset);T.x*=I,L.x*=I;let A=Xi(T,new b(0,1,0));g[C]={side:C,center:L,out:T,eye:s(`eye.${C}`,"head",L,A),lidUpper:s(`lidUpper.${C}`,"head",L,A),lidLower:s(`lidLower.${C}`,"head",L,A),nict:s(`nict.${C}`,"head",L,A)}}let x=r.wing,w={};{let C=Gw(x.shoulder),I={p:new b,n:new b,t:new b},T=(ce,_e,We)=>{let Ue=e.wingAt(ce,_e,1);return e.surface(Ue.s,Ue.ang,I),I.p.clone().addScaledVector(I.n,-We)},L=r.tail.droop*Ne,A=new b(0,-Math.sin(L),-Math.cos(L)),O=new b(0,Math.cos(L),-Math.sin(L)),V=o(a.tail).addScaledVector(A,r.tail.length[1]*x.rest.cross[0]).addScaledVector(O,.03);V.x=x.rest.cross[1];let U=T(.03,.4,.02),k=T(.2,-.35,.014),W=I.n.clone(),K=V.clone().sub(k).normalize();W.addScaledVector(K,-W.dot(K)).normalize();let Z=new b().crossVectors(W,K),z=e.axis(a.spine,new b).multiplyScalar(-1),J=new b(0,-z.z,z.y);J.z>0&&J.multiplyScalar(-1);let H=new b(1,0,0),ue=(ce,_e,We)=>ce.clone().applyAxisAngle(_e,We),ee=[];ee.push({name:"shoulder",parent:"chest",pos:C,dir:U.clone().sub(C),n:W,sDir:H.clone().multiplyScalar(.85).addScaledVector(z,.5)}),ee.push({name:"forearm",parent:"shoulder",pos:U,dir:k.clone().sub(U),n:W,sDir:H.clone().multiplyScalar(.9).addScaledVector(z,-.35)}),ee.push({name:"hand",parent:"forearm",pos:k,dir:K,n:W,sDir:H.clone()});let we=x.primaries;for(let ce=0;ce<we;ce++){let _e=ce/(we-1),We=k.clone().addScaledVector(K,x.hand*(ce+.4)/we).addScaledVector(Z,(1-_e)*.04).addScaledVector(W,(1-_e)*.004),Ue=V.clone().addScaledVector(Z,(1-_e)*.05).sub(We).normalize();ee.push({name:`primary#${ce+1}`,parent:"hand",pos:We,dir:Ue,n:W,sDir:ue(H,J,he(58,-4,Math.pow(_e,.62))*Ne)})}let Ge=x.secondaries;for(let ce=0;ce<Ge;ce++){let _e=ce/(Ge-1),We=k.clone().lerp(U,(ce+.7)/(Ge+.4)).addScaledVector(Z,.03+_e*.015);ee.push({name:`secondary#${ce+1}`,parent:"forearm",pos:We,dir:ue(K,W,he(7,16,_e)*Ne),n:W,sDir:ue(H,J,he(82,97,_e)*Ne)})}for(let ce of fn){let _e=Tn(ce),We=et=>et.includes("#")?et.replace("#",`.${ce}.`):`${et}.${ce}`,Ue={side:ce,bones:[],folded:[],spread:[],primaries:[],secondaries:[]},wt={chest:new at};for(let et of ee){let st=We(et.name),Be=et.parent==="chest"?"chest":We(et.parent),pe=Xi(Ha(et.dir,_e),Ha(et.n,_e)),lt=s(st,Be,Ha(et.pos,_e),pe),fe=Xi(Ha(et.sDir,_e),Ha(J,_e));wt[st]=fe,Ue.bones.push(lt),Ue.folded.push(i[st].quat.clone()),Ue.spread.push(wt[Be].clone().invert().multiply(fe)),et.name.startsWith("primary")&&Ue.primaries.push(lt),et.name.startsWith("secondary")&&Ue.secondaries.push(lt)}w[ce]=Ue}}let y=r.tail,M=[];{let C=y.droop*Ne,I=new b(0,-Math.sin(C),-Math.cos(C)),T=new b(0,Math.cos(C),-Math.sin(C)),L=Xi(I,T),A=o(a.tail);s("tail","hips",A,L);let O=new b(1,0,0).applyQuaternion(L);for(let V of fn)for(let U=0;U<y.rectrices;U++){let k=(U+.5)*(V==="L"?-1:1),W=A.clone().addScaledVector(O,k*.006).addScaledVector(T,-U*.004-(V==="L"?.002:0)).addScaledVector(I,.02),K=L.clone().multiply(new at().setFromAxisAngle(new b(0,1,0),k*y.restFan*Ne));M.push({bone:s(`rectrix.${V}.${U+1}`,"tail",W,K),k})}}let S=r.legs,_={},E={},N=.1;for(let C of fn){let I=Tn(C),T=new b(S.spread*I,0,0);s(`foot.${C}`,"root",T);let L=T.clone().add(new b(0,.014,-.012)),A=new b(S.hip[0]*I,S.hip[1],S.hip[2]);E[C]=L,_[C]=A.clone().sub(i.hips.worldPos),N=A.distanceTo(L),s(`tarsus.${C}`,`foot.${C}`,L,Xi(A.clone().sub(L),new b(1,0,0))),C0(s,C,T,S)}l.updateMatrixWorld(!0);let P=new cs(n),D=new Map(n.map((C,I)=>[C.name,I]));return{species:r,loft:e,rootBone:l,bones:t,list:n,rest:i,skeleton:P,index:C=>{let I=D.get(C);if(I===void 0)throw new Error(`no bone ${C}`);return I},wings:w,rectrices:M,eyes:g,hipSocket:_,ankle:E,tarsusLength:N}}var Li=Ms,gi=(r,e)=>({...Li.looks[r],...e});function Jf(r,e,t,n){let{belly:i,flank:s,collar:o}=r.looks;if(e!==i&&e!==s&&e!==o)return e;let a=Math.max(ut.smoothstep(n,.12,.45),ut.smoothstep(t,3,4.2)),l=e===o?.75*(1-ut.smoothstep(t,3.7,4.55)):e===i?a:1-a;if(l===0)return e;let c=e===s?i:s,h=(u,d)=>new ye(u).lerp(new ye(d),l).getHex();return{...e,base:h(e.base,c.base),tip:h(e.tip,c.tip),iri:h(e.iri,c.iri),iriGraze:h(e.iriGraze,c.iriGraze),iriStrength:ut.lerp(e.iriStrength,c.iriStrength,l)}}var D0={...Li,bill:{...Li.bill,length:.405,radius:.0188,droop:.015},eye:{...Li.eye,inset:.78},sections:Li.sections.map((r,e)=>e===2?{...r,w:.217,rv:.188}:e===3?{...r,w:.254,rv:.234}:e===4?{...r,rv:.249}:r),legs:{...Li.legs,color:3747891},tail:{...Li.tail,color:1581875,length:[.596,.66]},wing:{...Li.wing,color:3747372,sheen:6575697,primaryWidth:.102,secondaryWidth:.078,secondaryLen:[.31,.217]},shading:{...Li.shading,under:.76,flank:.74,goldAmount:.16},looks:{...Li.looks,body:gi("body",{base:1516577,tip:4608842,iri:5542733,iriStrength:.19}),belly:gi("belly",{base:4736598,tip:9471642,iri:7501685,iriGraze:8617064,iriStrength:.016,vaneSoftness:.94,toneVariation:.085}),flank:gi("flank",{base:3357499,tip:6514261,iri:6584642,iriGraze:8938546,iriStrength:.08,vaneSoftness:.97,toneVariation:.08}),down:gi("down",{base:2434085,tip:4999751}),back:gi("back",{base:1386786,tip:4350528,iri:4238965,iriGraze:9079100,iriStrength:.46,iriPower:8,jitter:.4}),scapular:gi("scapular",{base:1516833,tip:4216378,iri:4830331,iriGraze:8945734,iriStrength:.38,jitter:.42}),covert:gi("covert",{base:1450012,tip:3493437,iriStrength:.32}),wingCovert:gi("wingCovert",{base:2171682,tip:4409406,iri:5280865,iriStrength:.21}),collar:gi("collar",{base:1056286,tip:3164470,iri:3709270,iriGraze:5794876,iriStrength:.245,iriPower:9,jitter:.55,sparkle:.42}),head:gi("head",{base:923413,tip:2702390,iriStrength:.32}),gorget:gi("gorget",{base:1117971,tip:3548978,iri:8860927,iriGraze:11544946,iriAlign:.76,iriAim:[0,-.14,1],jitter:.34,iriStrength:1.7,iriPower:8.4}),crown:gi("crown",{base:595480,tip:1260093,iri:2542267,iriGraze:2388670,iriAlign:.7,iriAim:[0,.25,1],jitter:.38,iriStrength:1.38,iriPower:8,sparkle:.35})},tracts:Li.tracts.map(r=>r.name==="belly"?{...r,region:{kind:"band",s:[0,3.92],phi:[0,.43],soft:.8}}:r.name==="collar"?{...r,region:{kind:"blob",at:[4.64,0],r:[.77,.44],soft:.85}}:r.name==="gorget"?{...r,region:{kind:"blob",at:[6.38,0],r:[1.34,.26],pow:2.55,soft:.17}}:r)};var Xw=0,qw=1,Yw=2,Qf=3,Zw=4,Kw=2,$w=3,U0=4,B0=5,Va=class{pos=[];nor=[];uv=[];root=[];hinge=[];data=[];iriN=[];cBase=[];cTip=[];cIri=[];cIri2=[];si=[];sw=[];idx=[];S=new b;H=new b;P=new b;Nv=new b;In=new b;add(e){let{cols:t,rows:n}=e,i=this.S.crossVectors(e.normal,e.dir).normalize(),s=this.H.crossVectors(e.dir,e.normal).normalize(),o=this.pos.length/3,a=e.width/2;for(let l=0;l<n;l++){let c=l===n-1,h=e.scallop?l/(n-1):n===4?[0,.5,.82,.965][l]:Math.pow(l/(n-1),.9),u=he(1.25,2.1,e.round),d=ze((h-.5)/.5,0,1),f=Math.pow(Math.max(1-Math.pow(d,u),0),1/u),p=e.scallop?1:n===4?he(.5,1,le(0,.5,h))*f:he(.4,1,le(0,e.widen??.12,h))*(c?.42:Math.pow(Math.max(1-Math.pow(ze((h-.8)/.2,0,1),2.2),0),.45));for(let v=0;v<t;v++){let g=t===1?0:v/(t-1)*2-1,m=g<0?1-e.asym:1+e.asym,x=g*a*p*m,w=c&&!e.scallop?h+(1-h)*(1-g*g):h,y=w*e.length;if(e.scallop){let _=ze((h-.5)/.5,0,1),E=g*Math.PI/2;x=he(g*a*he(.72,1,Math.min(h/.5,1)),Math.sin(E)*a,_),y=he(Math.min(h,.5)*e.length,.5*e.length+Math.cos(E)*.5*e.length,_)}let M=e.cup*a*(g*p)*(g*p)+e.curl*e.length*w*w;this.P.copy(e.root).addScaledVector(i,x).addScaledVector(e.dir,y).addScaledVector(e.normal,-M),this.Nv.copy(e.normal).addScaledVector(i,2*e.cup*g*p).addScaledVector(e.dir,2*e.curl*w),this.In.copy(e.iriNormal).addScaledVector(i,.3*e.cup*g*p).addScaledVector(e.dir,.1*(w-.6)).normalize(),e.skinNormal&&this.Nv.normalize().lerp(e.skinNormal,he(.45,.8,Math.min(e.loose*2,1))),this.Nv.normalize(),this.pos.push(this.P.x,this.P.y,this.P.z),this.nor.push(this.Nv.x,this.Nv.y,this.Nv.z),e.scallop?this.uv.push(x/a,y/e.length):this.uv.push(g,w),this.root.push(e.root.x,e.root.y,e.root.z),this.hinge.push(s.x,s.y,s.z),this.data.push(e.rand,e.coord,e.gain,e.channel),this.iriN.push(this.In.x,this.In.y,this.In.z),this.cBase.push(e.base.r,e.base.g,e.base.b,e.iriStrength/4),this.cTip.push(e.tip.r,e.tip.g,e.tip.b,e.loose),this.cIri.push(e.iri.r,e.iri.g,e.iri.b,e.iriPower/32),this.cIri2.push(e.iri2.r,e.iri2.g,e.iri2.b,e.cover);let S=e.skinAt?e.skinAt(this.P):e;this.si.push(...S.bones),this.sw.push(...S.weights)}}for(let l=0;l<n-1;l++)for(let c=0;c<t-1;c++){let h=o+l*t+c,u=h+t;this.idx.push(h,u,h+1,u,u+1,h+1)}}build(){let e=new dt,t=(s,o)=>new xt(new Float32Array(s),o),n=(s,o)=>{let a=new Uint16Array(s.length);for(let l=0;l<s.length;l++)a[l]=Math.round(ze(s[l],0,1)*65535);return new xt(a,o,!0)},i=(s,o)=>{let a=new Int16Array(s.length);for(let l=0;l<s.length;l++)a[l]=Math.round(ze(s[l],-1,1)*32767);return new xt(a,o,!0)};return e.setAttribute("position",t(this.pos,3)),e.setAttribute("normal",i(this.nor,3)),e.setAttribute("uv",t(this.uv,2)),e.setAttribute("aRoot",t(this.root,3)),e.setAttribute("aHinge",i(this.hinge,3)),e.setAttribute("aData",t(this.data,4)),e.setAttribute("aIriN",i(this.iriN,3)),e.setAttribute("aBase",n(this.cBase,4)),e.setAttribute("aTip",n(this.cTip,4)),e.setAttribute("aIri",n(this.cIri,4)),e.setAttribute("aIri2",n(this.cIri2,4)),e.setAttribute("skinIndex",new xt(new Uint16Array(this.si),4)),e.setAttribute("skinWeight",n(this.sw,4)),e.setIndex(new xt(new Uint32Array(this.idx),1)),e.boundingSphere=new Sn(new b(0,.4,-.1),2.5),e.boundingBox=new Hn(new b(-2,-2,-2),new b(2,3,2)),e}};function Jw(r,e,t,n){if(r.kind==="band"){let f=e+(r.soft??0)*(n*2-1);return f>=r.s[0]&&f<=r.s[1]&&t>=r.phi[0]&&t<=r.phi[1]}if(r.kind==="blob"){let f=(e-r.at[0])/r.r[0],p=(t-r.at[1])/r.r[1],v=r.pow??2;return Math.pow(Math.abs(f),v)+Math.pow(Math.abs(p),v)<=1+(r.soft??0)*(n*2-1)}let i=r.from[0]/r.r[0],s=r.from[1]/r.r[1],o=r.to[0]/r.r[0],a=r.to[1]/r.r[1],l=e/r.r[0],c=t/r.r[1],h=o-i,u=a-s,d=ze(((l-i)*h+(c-s)*u)/(h*h+u*u),0,1);return Math.hypot(l-i-h*d,c-s-u*d)<=1}function br(r,e,t,n=.5){let i="body";for(let s of r.tracts)Jw(s.region,e,t,n)&&(i=s.look);return r.looks[i]}var ai=r=>new ye(r),Ss=(r,e)=>e.map(t=>r.index(t)),jw=new b;function ed(r,e,t,n){return r.copy(e),t.iriAim&&r.lerp(jw.set(t.iriAim[0],t.iriAim[1],t.iriAim[2]).normalize(),t.iriAlign).normalize(),n?(r.x+=(n()-.5)*t.jitter,r.y+=(n()-.5)*t.jitter,r.z+=(n()-.5)*t.jitter,r.normalize()):r}function O0(r,e,t){let{u:n,v:i}=r.wingUV(e,t);if(n<.08||n>1.05)return 1;let s=le(.08,.3,n)*(1-le(.9,1.05,n)),o=le(-2,-1.05,i)*(1-le(-.75,-.55,i)),a=le(1.6,1,i)*(1-le(.7,.9,-i+1.6));return 1-s*Math.max(.62*o,i>.8?.25*a:0)}function k0(r,e,t,n){let i=r.shading,s=1+i.patch*(.6*jt(t*2.7,5)+.6*jt(n*8+t*1.3,6)),o=0,a=e.fine?1:he(.12,1.7,le(-.25,.45,.7*jt(t*6.1+n*9,41)+.6*jt(n*21-t*3.3,42)));if(!e.fine){o=e.iriStrength>0&&t<6?le(.05,.6,.7*jt(t*3.4+n*5,31)+.5*jt(n*13-t*2,32))*i.goldAmount:0;let l=1-le(4.6,5.6,t);s*=he(1,i.flank,l*le(.2,.55,n)*(1-le(.72,.95,n))),s*=he(1,i.under,le(2.6,.5,t)*(1-le(.4,.7,n)))}return{shade:s,gold:o,glit:a}}function Ao(r,e,t=1,n=0,i=6972448,s=1){let o=r.toneVariation??.2,a=(1-o+e()*(2*o))*t,l=ai(r.iri).lerp(ai(r.iriGraze),e()*e()*.45);return{base:ai(r.base).multiplyScalar(a),tip:ai(r.tip).lerp(ai(i),n*e()).multiplyScalar(a),iri:l,iri2:ai(r.iriGraze),iriStrength:r.iriStrength*he(.75+e()*.5,2.6*Math.pow(e(),2.5),r.sparkle??0)*(1+n*1.5)*s,iriPower:r.iriPower*(.8+e()*.5),loose:r.vaneSoftness??r.loose??0,round:r.round,cup:r.cup,channel:r.vaneSoftness!=null?-1:r.channel==="gorget"?qw:r.channel==="crown"?Yw:Xw}}var fh=new b,jf=new b,To=new b;function z0(r,e,t,n){let{loft:i}=r;if(e<i.species.throat[0]-1.1||Math.cos(t)<-.5&&(e<4.1||e>7.4))return;let s=Math.min(e+.02,i.sMax);i.point(s,t,fh).sub(i.point(e-.02,t,To)).multiplyScalar(1/(s-e+.02)),i.point(e,t+.02,jf).sub(i.point(e,t-.02,To)).multiplyScalar(1/.04);let o=fh.clone().multiplyScalar(1/fh.lengthSq()),a=jf.clone().multiplyScalar(1/jf.lengthSq()),l=n.clone(),c=fh.clone().normalize(),h=i.frontLength(e);return u=>{To.copy(u).sub(l);let d=To.dot(o),f=i.frontAt(h+To.dot(c))-e,p=i.skin(ze(e+(Math.abs(f)<Math.abs(d)?f:d),0,i.sMax),t+To.dot(a));return{bones:Ss(r,p.bones),weights:p.weights}}}function Qw(r,e,t){let{loft:n,species:i}=e,s={p:new b,n:new b,t:new b},o={p:new b,n:new b,t:new b},a=new b,l=new b,c=new b,h=new b,u=new b,d=new b,f=new b,p=i.eye.radius,v=Math.PI*2,g=I=>{let T=(I%v+v)%v;return T<=Math.PI?T/Math.PI:(v-T)/Math.PI},m=(I,T,L=.5)=>{let A=br(i,I,T,L),O=A.width;if(!A.fine){let V=br(i,I-.45,T),U=br(i,I+.45,T);O=(O*2+(V.fine?O:V.width)+(U.fine?O:U.width))/4}return{look:A,width:O}},x=240,w=40,y=new Float32Array(x).fill(1),M=new Uint16Array(x),S=[],_=new Float32Array(w+1),E=.001,N=n.sMax-.015;for(;N>.03;){let I=0;for(let L=0;L<=w;L++){let A=L/w*v;_[L]=n.point(Math.min(N+.01,n.sMax),A,l).distanceTo(n.point(N-.01,A,c))/.02,I=Math.max(I,_[L])}let T=E/I;for(let L=0;L<x;L++){let A=L/x*w,O=Math.min(Math.floor(A),w-1),{look:V,width:U}=m(N,g(L/x*v)),k=U*V.aspect*V.rowStep;if(y[L]+=he(_[O],_[O+1],A-O)*T,y[L]>=k){y[L]=Math.min(y[L]-k,k*.5);let W=M[L]++;(S[W]??=new Float32Array(x).fill(NaN))[L]=N}}N-=T}let P=new b,D=new b,C=(I,T)=>{n.surface(I,T,s);for(let oe of fn)if(s.p.distanceTo(e.eyes[oe].center)<p*1.02)return;let L=n.wingUV(I,T),A=L.u>.04&&L.u<.97&&Math.abs(L.v)<.9,O=A&&L.v<-.3&&L.u<.5&&.5+.5*jt(I*53+T*91,77)<.75*le(-.3,-.75,L.v)*(1-le(.32,.5,L.u));if(A&&!O)return;let V=g(T),U=m(I+(t()-.5)*.06,ze(V+(t()-.5)*.012,0,1),t()),k=U.width,W=Math.pow(1-le(7.1,9,I),1.4),K=le(.56,.86,V)*W*le(6.25,7,I),Z=le(.5,.8,V)*le(8.5,9.2,I),z=O?i.looks.flank:U.look===i.looks.crown&&I<8.5&&t()<.5*le(.7,.9,V)?i.looks.head:U.look,J=z.fine?0:K,H=z.fine||z===i.looks.stripe?0:le(6,6.7,I)*le(.35,.6,V)*(.35+.65*W),ue=jt(I*11+V*37,51);if(H>0&&ue>.45&&t()<.4*H||z===i.looks.gorget)return;let ee=i.looks.gorget,we=I>4.6&&I<8.2&&V<.5?br(i,I,Math.max(V-.035,0))===ee?2:br(i,I,Math.max(V-.08,0))===ee?1:0:0;if(we===2)return;let Ge=we===0&&I>4.2&&I<5.6&&V<.4&&br(i,I+.5,V)===ee,ce=i.shading,_e=k0(i,z,I,V),{gold:We,glit:Ue}=_e,wt=_e.shade*O0(n,I,T),et=z.loose??0,st=jt(I*4.3+V*17,21),Be=jt(I*3.1-V*23,22),pe=1+(t()-.5)*he(.26,.65,et),lt=k*z.aspect*pe*(1+J*(.3+1.3*t()*t())+H*(t()-.5)*.5),fe=t()<.035*et+.14*J?1:0,Xe=(z.tilt+(t()-.5)*he(6,17,et)+Be*7*et+fe*(8+t()*10))*Ne,ct=(t()-.5)*he(.17,.72,et)+st*.4*et+fe*(t()-.5)*.9+((t()-.5)*.9+ue*.45)*H,Y=((t()-.5)*.7+Be*.3)*et+((t()-.5)*1.1+ue*.5)*H;if((we||Ge)&&(Xe*=.35),O)Xe+=9*Ne;else if(L.u>0&&L.u<1&&Math.abs(L.v)<1.7&&!fe){let oe=1-le(.9,1.7,Math.abs(L.v));Xe*=1-.6*oe}let yt=z.lift+J*.9;Xe=Xe*(1-.55*Z)+J*(14+30*t()*t()+9*ue)*Ne;let gt=n.point(Math.min(I+.01,n.sMax),T,l).distanceTo(n.point(Math.max(I-.01,0),T,c))/.02;f.copy(s.p),a.copy(s.n),n.surface(Math.max(I-lt*.85/Math.max(gt,.02),0),T,o),h.copy(o.p).addScaledVector(o.n,lt*Math.sin(Xe)).sub(f),h.lengthSq()<1e-8&&h.copy(s.t),h.normalize(),u.copy(a).add(o.n).addScaledVector(h,-a.dot(h)-o.n.dot(h)).normalize(),h.applyAxisAngle(u,ct),u.applyAxisAngle(h,Y),ed(d,u,z,t);let ie=n.skin(I,T);r.add({...Ao(Jf(i,z,I,V),t,wt,We,ce.gold,Ue),root:f,dir:h,normal:u,skinNormal:a,iriNormal:d,width:k*pe,length:lt,cols:z.fine?5:3,rows:4,curl:he(.1,.02+t()*.22,et),asym:0,bones:Ss(e,ie.bones),weights:ie.weights,skinAt:z0(e,I,T,f),rand:t(),coord:n.bodyCoord(I)*.8,gain:yt,cover:ze(1-z.rowStep,.1,.9)})};for(let I=0;I<S.length;I++){let T=S[I];for(let L of[1,-1]){let A=I&1?.5:L>0?1:0,O=!1;for(let V=0;V<x/2;V++){let U=(L*V%x+x)%x,k=(L*(V+1)%x+x)%x,W=T[U],K=T[k];if(Number.isNaN(W)||Number.isNaN(K)){O=!0;continue}O&&(A=t(),O=!1);let Z=L*V*v/x,z=L*(V+1)*v/x;n.point(W,Z,P),n.point(K,z,D);let{look:J,width:H}=m((W+K)/2,g((Z+z)/2)),ue=P.distanceTo(D)/(H*(J.spacing??.6));for(;A+ue>=1;){let ee=(1-A)/ue,we=(t()-.5)*.25*H*J.aspect*J.rowStep/.11,Ge=he(.12,.5,J.loose??0)*(J.fine?1:1+1.8*le(6,6.7,(W+K)/2));C(ze(he(W,K,ee)+we*(1+2*(J.loose??0)),.02,n.sMax),he(Z,z,ee)+(t()-.5)*Ge*H/.15),A-=1}A+=ue}}}}function eM(r,e,t){let{loft:n,species:i}=e,s=i.looks.gorget;if(!s)return;let o={p:new b,n:new b,t:new b},a=[],l=new b,c=new b,h=n.sMax;for(;h>4.3&&br(i,h,0)!==s;)h-=.02;let u=Math.min(h+.5,n.sMax-.3),d=0,f=1/0,p=.02,v=.02,g=new Map;{let C=0;for(let I=0;;I++){let T=u-I*p;if(T<4.3)break;I>0&&(C+=n.point(T,0,l).distanceTo(n.point(T+p,0,c))),g.set(I,C)}C=0;for(let I=-1;;I--){let T=u-I*p;if(T>n.sMax-.05)break;C-=n.point(T,0,l).distanceTo(n.point(T-p,0,c)),g.set(I,C)}}for(let[C,I]of g){let T=u-C*p,L=0;for(let A=0;A*v<=1.3;A++){let O=A*v;if(A>0&&(L+=n.point(T,O,l).distanceTo(n.point(T,O-v,c))),br(i,T,O/Math.PI)===s){for(let V of A===0?[1]:[1,-1])a.push({s:T,a:O*V,x:L*V,y:I});d=Math.max(d,Math.hypot(L,I)),f=Math.min(f,Math.hypot(L,I))}}}if(!a.length)return;let m=(C,I)=>{let T=a[0],L=1/0;for(let A of a){let O=(A.x-C)*(A.x-C)+(A.y-I)*(A.y-I);O<L&&(L=O,T=A)}return{q:T,miss:Math.sqrt(L)}},x=new b,w=new b,y=new b,M=new b,S=new b,_=new ye(3814655),E=new ye(14036168),N=s.spacing??.8,P=Math.max(f,s.width*.3),D=0;for(;P<=d+s.width*.3;){let C=ze((P-f)/(d-f),0,1),I=s.width*he(.6,1.3,C),T=I*s.aspect,L=Math.max(1,Math.round(Math.PI*2*P/(I*N)));for(let A=0;A<L;A++){let O=(A+(D%2?.5:0))/L*Math.PI*2-Math.PI+(t()-.5)*.12*(I/Math.max(P,I)),{q:V,miss:U}=m(P*Math.sin(O),P*Math.cos(O));if(U>.03)continue;let k=m(P*Math.sin(O),P*Math.cos(O)-T*.7).miss>.02;n.surface(V.s,V.a,o);let W=Math.sign(O)*Math.min(Math.abs(O)*.5,.6)+(t()-.5)*.14,K=(s.tilt+(t()-.5)*3)*Ne;w.copy(o.p),x.crossVectors(o.n,o.t),x.x<0&&x.multiplyScalar(-1),y.copy(o.t).multiplyScalar(Math.cos(W)).addScaledVector(x,Math.sin(W)).normalize(),M.copy(o.n).multiplyScalar(Math.cos(K)).addScaledVector(y,-Math.sin(K)),y.multiplyScalar(Math.cos(K)).addScaledVector(o.n,Math.sin(K)),ed(S,M,s,t);let Z=Ao(s,t),z=ze(C+(t()-.5)*.16,0,1);z<.45?Z.iri.lerp(_,(1-z/.45)*.85):Z.iri.lerp(E,(z-.45)/.55*.8);let J=z0(e,V.s,V.a,w),H=n.skin(V.s,V.a),ue=.94+t()*.12;r.add({...Z,root:w,dir:y,normal:M,skinNormal:o.n,iriNormal:S,width:I*ue,length:T*ue,cols:9,rows:6,scallop:!0,cup:.16,curl:.05,asym:0,bones:Ss(e,H.bones),weights:H.weights,skinAt:J,rand:t(),coord:n.bodyCoord(V.s)*.8,gain:s.lift,cover:k?.25:ze(1-s.rowStep,.1,.9)})}P+=I*s.aspect*s.rowStep,D++}}function tM(r,e,t,n){let i=e.species.wing,s=e.wings[t],o=Tn(t),a=ai(i.color),l=ai(i.sheen),c=new b,h=new b,u=new b,d=(E,N,P,D)=>{let C=e.rest[E.name];new $e().makeRotationFromQuaternion(C.worldQuat).extractBasis(c,h,u),u.applyAxisAngle(h,(n()-.5)*.02),h.applyAxisAngle(u,(n()-.5)*.12);let I=e.index(E.name),T=.7+n()*.6;r.add({root:C.worldPos,dir:u,normal:h,skinNormal:null,iriNormal:h,width:P,length:N,cols:3,rows:9,round:.75,cup:.12,curl:.012,asym:D*o,base:a.clone().multiplyScalar(T),tip:a.clone().multiplyScalar(T*.8),iri:l,iri2:l,iriStrength:.22,iriPower:2.5,loose:0,widen:.3,bones:[I,0,0,0],weights:[1,0,0,0],rand:n(),coord:o>0?U0:B0,gain:0,cover:o>0?.2:.8,channel:Qf})};s.primaries.forEach((E,N)=>{let P=N/(s.primaries.length-1);d(E,he(i.primaryLen[0],i.primaryLen[1],Math.pow(P,.75)),i.primaryWidth*he(1.15,.8,P),he(.2,.5,P))}),s.secondaries.forEach((E,N)=>{let P=N/(s.secondaries.length-1);d(E,he(i.secondaryLen[0],i.secondaryLen[1],P),i.secondaryWidth,.15)});let f=e.species.looks.covert,p=e.rest[`hand.${t}`],v=e.rest[`forearm.${t}`];new $e().makeRotationFromQuaternion(p.worldQuat).extractBasis(c,h,u);let g=c.clone().multiplyScalar(o),m=h.clone(),x=u.clone(),w=p.worldPos.clone().addScaledVector(x,i.hand),y=[{off:-.02,len:.075,w:.034,lift:.006,n:15},{off:0,len:.1,w:.04,lift:.008,n:14},{off:.024,len:.13,w:.046,lift:.01,n:14},{off:.05,len:.17,w:.05,lift:.012,n:13}],M=new b,S=new b,_=new b;for(let E of y)for(let N=0;N<E.n;N++){let P=he(-.55,.9,(N+n()*.7)/E.n);P<0?M.copy(p.worldPos).lerp(v.worldPos,-P/.5):M.copy(p.worldPos).lerp(w,P),M.addScaledVector(g,E.off+(n()-.5)*.016).addScaledVector(m,E.lift);let D=.06+n()*.08;S.copy(x).applyAxisAngle(m,o*(.1+n()*.3+(P<0?.25:0))),_.copy(m).multiplyScalar(Math.cos(D)).addScaledVector(S,-Math.sin(D)),S.multiplyScalar(Math.cos(D)).addScaledVector(m,Math.sin(D));let C=e.index(P<0?`forearm.${t}`:`hand.${t}`),I=.8+n()*.4;r.add({...Ao(f,n,.8+.3*n()),root:M,dir:S,normal:_,skinNormal:m,iriNormal:_,width:E.w*I,length:E.len*I,cols:3,rows:4,curl:.04+n()*.1,asym:0,bones:[C,0,0,0],weights:[1,0,0,0],rand:n(),coord:o>0?U0:B0,gain:0,cover:.55})}}function nM(r,e,t,n){let{loft:i,species:s}=e,o=s.wing,a=Tn(t),l=a>0?Kw:$w,c={p:new b,n:new b,t:new b},h={p:new b,n:new b,t:new b},u=(A,O,V)=>{let U=i.wingAt(A,O,a);return i.surface(ze(U.s,.02,i.sMax),U.ang,V),U};u(0,0,c),u(1,0,h);let d=c.p.distanceTo(h.p),f=new b,p=new b,v=new b,g=ai(o.color),m=ai(o.sheen),x=s.looks.wingCovert,w=(A,O,V,U,k,W)=>{let K=u(A,O,c);u(A+V/d,O+U,h),f.copy(c.p).addScaledVector(c.n,k),p.copy(h.p).addScaledVector(h.n,k+V*Math.sin(W*Ne)).sub(f).normalize(),v.copy(c.n).add(h.n).addScaledVector(p,-c.n.dot(p)-h.n.dot(p)).normalize();let Z=i.skin(ze(K.s,.02,i.sMax),K.ang);return{bones:Ss(e,Z.bones),weights:Z.weights}},y=7;for(let A=0;A<y;A++){let O=A/(y-1),V=he(.03,.3,O*O*.4+O*.6),U=he(.024,.05,O),k=U*he(2.2,3.4,O),W=he(o.rest.width[0],o.rest.width[1],le(0,.35,V)),K=Math.max(3,Math.round(2*W/(U*.62)));for(let Z=0;Z<K;Z++){let z=ze(-.98+2*(Z+(A%2?.5:0)+(n()-.5)*.3)/K,-1.02,1.02),J=.85+n()*.3,H=w(V+(n()-.5)*.012,z,k*J,-z*.12+(n()-.5)*.1,.004+O*.004,7+n()*5);r.add({...Ao(x,n,.8+.4*n()),root:f,dir:p,normal:v,skinNormal:c.n,iriNormal:v,width:U*J,length:k*J,cols:3,rows:4,curl:.05+n()*.08,asym:0,...H,rand:n(),coord:l,gain:0,cover:ze(1-x.rowStep,.1,.9)})}}for(let A=.42;A<.98;A+=.04)for(let O of[-.82,-.3,.3,.82]){let V=.85+n()*.3,U=w(A+(n()-.5)*.02,O+(n()-.5)*.2,.085*V,-O*.1,.002,4);r.add({...Ao(x,n,.7+.3*n()),root:f,dir:p,normal:v,skinNormal:c.n,iriNormal:v,width:.05*V,length:.085*V,cols:3,rows:4,curl:.04,asym:0,...U,rand:n(),coord:l,gain:0,cover:.5})}let M=[];for(let A=0;A<=26;A++)for(let O=0;O<=14;O++)u(A/20,he(-2.2,2.2,O/14),c),M.push({p:c.p.clone(),n:c.n.clone()});let S=new b,_=A=>{let O=M[0],V=1/0;for(let U of M){let k=U.p.distanceToSquared(A);k<V&&(V=k,O=U)}return S.copy(A).sub(O.p).dot(O.n)},E=s.tail,N=E.droop*Ne,P=new b(0,-Math.sin(N),-Math.cos(N)),D=new b(0,Math.cos(N),-Math.sin(N)),C=i.center(s.spine.tail,new b).addScaledVector(P,E.length[1]*o.rest.cross[0]).addScaledVector(D,.035);C.x=o.rest.cross[1]*a,a>0&&C.addScaledVector(D,.014);let I=new b,T=new b,L=[];for(let A=0;A<o.secondaries;A++){let O=A/(o.secondaries-1);L.push({u:he(.2,.3,O),v:he(.82,.3,O),w:.066,reach:1,to:null,len:he(.19,.27,O),dv:-.3,asym:.15})}for(let A=0;A<o.primaries;A++){let O=A/(o.primaries-1);L.push({u:he(.3,.42,O),v:he(.25,-.8,O),w:he(.068,.05,O),reach:he(.52,1,Math.pow(O,.8)),to:C.clone().addScaledVector(D,(1-O)*.05).addScaledVector(P,-(1-O)*.02),len:0,dv:0,asym:he(.2,.45,O)})}L.forEach((A,O)=>{let V=u(A.u,A.v,c),U=.016-O*7e-4;f.copy(c.p).addScaledVector(c.n,U),T.copy(c.n);let k=A.len;A.to?(I.copy(A.to),k=I.distanceTo(f)*A.reach):(u(A.u+k/d,A.v+A.dv,h),I.copy(h.p).addScaledVector(h.n,U),T.add(h.n).normalize());let W=.035;for(let z=0;z<60;z++){p.copy(I).sub(f).normalize(),v.copy(T).addScaledVector(p,-T.dot(p)).normalize();let J=!0;for(let H of[.25,.45,.65,.85,1])if(S.copy(f).addScaledVector(p,H*k).addScaledVector(v,-W*k*H*H),_(S.clone())<.005+.012*H-O*3e-4){J=!1;break}if(J)break;I.addScaledVector(T,.005)}let K=i.skin(ze(V.s,.02,i.sMax),V.ang),Z=.75+n()*.5;r.add({root:f,dir:p,normal:v,skinNormal:null,iriNormal:v,width:A.w,length:k,cols:3,rows:9,round:.75,cup:.1,curl:W,asym:A.asym*a,base:g.clone().multiplyScalar(Z),tip:g.clone().multiplyScalar(Z*.8),iri:m,iri2:m,iriStrength:.22,iriPower:2.5,loose:0,widen:.2,bones:Ss(e,K.bones),weights:K.weights,rand:n(),coord:l,gain:0,cover:a>0?.2:.8,channel:Qf})})}function iM(r,e,t){let n=e.species.tail,i=ai(n.color),s=ai(4609132),o=new b,a=new b,l=new b;for(let c of e.rectrices){let h=e.rest[c.bone.name];new $e().makeRotationFromQuaternion(h.worldQuat).extractBasis(o,a,l);let u=(Math.abs(c.k)-.5)/Math.max(n.rectrices-1,1),d=.85+t()*.3;r.add({root:h.worldPos,dir:l,normal:a,skinNormal:null,iriNormal:a,width:n.width,length:he(n.length[0],n.length[1],Math.pow(u,1.4)),cols:5,rows:14,round:1,cup:.06,curl:.01,asym:.12*Math.sign(c.k),base:i.clone().multiplyScalar(d),tip:i.clone().multiplyScalar(d*.8),iri:u<.1?ai(2058840):s,iri2:s,iriStrength:u<.1?.13:.2,iriPower:3,loose:0,widen:.45,bones:[e.index(c.bone.name),0,0,0],weights:[1,0,0,0],rand:t(),coord:1,gain:0,cover:c.k>0?.8:.2,channel:Qf})}}function rM(r,e=3,t=120,n=80){let{loft:i,species:s}=r,o=new Va,a={p:new b,n:new b,t:new b},l=new b,c=new Float32Array(n+1),h=Array.from({length:n+1},()=>new b),u=new b,d=tn(s.seed+99),f=560,p=i.sMax-.12,v=[];for(let g=0;g<=t;g++){let m=p-g/t*(p-.05);for(let x=0;x<=n;x++){let w=x/n*Math.PI*2;i.surface(m,w,a),g>0&&(c[x]+=h[x].distanceTo(a.p)),h[x].copy(a.p),v.push({p:a.p.clone(),n:a.n.clone(),d:c[x],s:m,a:w})}}for(let g=0;g<e;g++){let m=e>1?g/(e-1):0,x=he(.008,.03,m),w=o.pos.length/3;for(let y=0;y<v.length;y++){let M=v[y],S=y%(n+1),_=M.a<=Math.PI?M.a/Math.PI:(2*Math.PI-M.a)/Math.PI,E=Jf(s,br(s,M.s,_),M.s,_),N=k0(s,E,M.s,_),{gold:P,glit:D}=N,C=N.shade*O0(i,M.s,M.a),I=E.fuzz??Math.min(.55+(E.loose??0)*.6,1);for(let A of fn)I*=le(s.eye.radius*1.25,s.eye.radius*2.1,M.p.distanceTo(r.eyes[A].center));I*=1-le(i.sMax-.7,i.sMax-.2,M.s);{let A=i.wingUV(M.s,M.a);A.u>.02&&A.u<.99&&(I*=le(.85,1.15,Math.abs(A.v)))}let T=Ao(E,d,C,P,s.shading.gold,D);ed(u,M.n,E),l.copy(M.p).addScaledVector(M.n,x*(.5+.5*Math.min(I*2,1))*ze(E.width/.03,.4,1));let L=i.skin(M.s,M.a);o.pos.push(l.x,l.y,l.z),o.nor.push(M.n.x,M.n.y,M.n.z),o.uv.push(S/n*f,M.d),o.root.push(l.x,l.y,l.z),o.hinge.push(1,0,0),o.data.push(m,i.bodyCoord(M.s)*.8,E.lift,Zw),o.iriN.push(u.x,u.y,u.z),o.cBase.push(T.base.r,T.base.g,T.base.b,E.fine?0:E.iriStrength*D*(1+P)/4),o.cTip.push(T.tip.r,T.tip.g,T.tip.b,I),o.cIri.push(T.iri.r,T.iri.g,T.iri.b,E.iriPower/32),o.cIri2.push(T.iri2.r,T.iri2.g,T.iri2.b,m),o.si.push(...Ss(r,L.bones)),o.sw.push(...L.weights)}for(let y=0;y<t;y++)for(let M=0;M<n;M++){let S=w+y*(n+1)+M,_=S+n+1;o.idx.push(S,_,S+1,_,_+1,S+1)}}return o}function H0(r){let e=tn(r.species.seed),t=new Va;Qw(t,r,e),eM(t,r,e);let n=new Va;for(let s of fn)tM(n,r,s,e),nM(n,r,s,e);iM(n,r,e);let i=rM(r);return{contour:t.build(),flight:n.build(),fuzz:i.build()}}function V0(r,e=64,t=36,n=.007){let i={p:new b,n:new b,t:new b},{loft:s}=r,o=[],a=[],l=[],c=[],h=new b;for(let d=0;d<=e;d++){let f=d/e*s.sMax;for(let p=0;p<=t;p++){let v=p/t*Math.PI*2,g=s.skin(f,v);s.surface(f,v,i);let m=le(4.5,5.8,f)*(1-le(6.9,7.7,f))*le(.24,.78,-Math.cos(v));h.copy(i.p).addScaledVector(i.n,-n-.009*m),o.push(h.x,h.y,h.z),a.push(...Ss(r,g.bones)),l.push(...g.weights)}}for(let d=0;d<e;d++)for(let f=0;f<t;f++){let p=(d+.5)/e*s.sMax;if(p>4.3&&p<9&&Math.cos((f+.5)/t*Math.PI*2)>-.25)continue;let v=d*(t+1)+f,g=v+t+1;c.push(v,v+1,g,g,v+1,g+1)}let u=new dt;return u.setAttribute("position",new Je(o,3)),u.setAttribute("skinIndex",new Ti(a,4)),u.setAttribute("skinWeight",new Je(l,4)),u.setIndex(c),u.computeVertexNormals(),u}var G0=`
attribute vec3 aRoot;
attribute vec3 aHinge;
attribute vec4 aData; // rand, body coord, lift gain, channel
uniform float uFluff;
uniform float uLift[8];
uniform float uGorget;
uniform float uCrest;
uniform vec2 uWingSpread;
uniform vec2 uWingLift;
uniform vec4 uWingOut;
uniform vec3 uWingPivot;
uniform vec3 uWingSpan;
uniform vec3 uWingChord;
vec3 rotAxis(vec3 v, vec3 k, float c, float s) { return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
// the resting wing swung off the flank: twist about its length, then out about its chord
vec3 wingSwing(vec3 v, bool right) {
  vec2 a = right ? vec2(uWingOut.z, -uWingOut.w) : vec2(-uWingOut.x, uWingOut.y);
  vec3 m = vec3(right ? -1.0 : 1.0, 1.0, 1.0);
  v = rotAxis(v, uWingSpan * m, cos(a.y), sin(a.y));
  return rotAxis(v, uWingChord * m, cos(a.x), sin(a.x));
}`,W0=`
float fCoord = clamp(aData.y, 0.0, 1.0) * 7.0;
float fI = floor(min(fCoord, 6.0));
float fWave = mix(uLift[int(fI)], uLift[int(fI) + 1], fCoord - fI);
float fAng = aData.z * (uFluff + fWave) * (0.6 + 0.8 * aData.x);
fAng += (aData.w > 0.5 && aData.w < 1.5 ? uGorget : 0.0) + (aData.w > 1.5 && aData.w < 2.5 ? uCrest : 0.0);
// wings: ids 2/3 = the resting wing on the body (left/right), 4/5 = the real blades
bool fRest = aData.y > 1.5 && aData.y < 3.5;
bool fReal = aData.y > 3.5;
bool fRight = aData.y > 2.5 && aData.y < 3.5 || aData.y > 4.5;
float fSpread = fRight ? uWingSpread.y : uWingSpread.x;
float fUnfold = smoothstep(0.03, 0.35, fSpread);
// past fully spread the wing is beating too fast to see: the blades go, a blur fan stands in
float fBeat = 1.0 - smoothstep(1.2, 1.6, fSpread);
if (fRest) fAng += (fRight ? uWingLift.y : uWingLift.x) * (0.5 + aData.x);
float fC = cos(fAng), fS = sin(fAng);`,X0=`
vec3 transformed = aData.w > 3.5 ? position + normal * max(fAng, -0.1) * 0.05 : aRoot + rotAxis(position - aRoot, aHinge, fC, fS);
// as the wing spreads the resting wing sinks into the body and the real blades grow out of it
if (fRest) {
  vec3 fPivot = vec3(fRight ? -uWingPivot.x : uWingPivot.x, uWingPivot.yz);
  transformed = fPivot + wingSwing(transformed - fPivot, fRight);
  transformed = mix(transformed, aRoot - normal * 0.03, fUnfold);
}
if (fReal) transformed = mix(aRoot, transformed, fUnfold * fBeat);
`;function q0(){let r={uFluff:{value:0},uLift:{value:new Float32Array(8)},uGorget:{value:0},uCrest:{value:0},uWingSpread:{value:new xe},uWingLift:{value:new xe},uWingOut:{value:new Nt},uWingPivot:{value:new b},uWingSpan:{value:new b(0,0,-1)},uWingChord:{value:new b(0,1,0)},uFlash:{value:1},uGlint:{value:1},uPal:{value:[new ht,new ht,new ht,new ht]}},e=new Pt({color:16777215,roughness:.6,metalness:0,side:Lt,alphaToCoverage:!0});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
${G0}
attribute vec3 aIriN;
attribute vec4 aBase;
attribute vec4 aTip;
attribute vec4 aIri;
attribute vec4 aIri2;
uniform mat3 uPal[4];
varying vec2 vFUv;
varying vec3 vFData;
varying vec4 vBase;
varying vec4 vTip;
varying vec4 vIri;
varying vec4 vIri2;
varying vec3 vIriN;`).replace("#include <beginnormal_vertex>",`${W0}
vec3 objectNormal = rotAxis(normal, aHinge, fC, fS);
vec3 fIriN = rotAxis(aIriN, aHinge, fC, fS);
if (fRest) { objectNormal = wingSwing(objectNormal, fRight); fIriN = wingSwing(fIriN, fRight); }
vFUv = uv; vFData = vec3(aData.x, aData.w, fAng);
vBase = aBase; vTip = aTip; vIri = aIri; vIri2 = aIri2;
// the palette: per vertex, so it costs nothing in the fragment shader
if (aData.w > 0.5 && aData.w < 2.5) {
  mat3 m = aData.w < 1.5 ? uPal[0] : uPal[1];
  vIri.rgb = max(m * vIri.rgb, 0.0); vIri2.rgb = max(m * vIri2.rgb, 0.0);
  vBase.rgb = max(m * vBase.rgb, 0.0); vTip.rgb = max(m * vTip.rgb, 0.0);
}
else {
  vBase.rgb = max(uPal[2] * vBase.rgb, 0.0); vTip.rgb = max(uPal[2] * vTip.rgb, 0.0);
  vIri.rgb = max(uPal[3] * vIri.rgb, 0.0); vIri2.rgb = max(uPal[3] * vIri2.rgb, 0.0);
}`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
#ifdef USE_SKINNING
  fIriN = (skinMatrix * vec4(fIriN, 0.0)).xyz;
#endif
vIriN = normalize(normalMatrix * fIriN);`).replace("#include <begin_vertex>",X0),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlash;
uniform float uGlint;
varying vec2 vFUv;
varying vec3 vFData;
varying vec4 vBase;
varying vec4 vTip;
varying vec4 vIri;
varying vec4 vIri2;
varying vec3 vIriN;
float fIriMask;
float fBarb;
float fEdge;
float fBarbRand;
float fBarbHue;
float fSoft;
float fTilt;
float fFuzz;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  fFuzz = vFData.y > 3.5 ? 1.0 : 0.0;
  if (fFuzz > 0.5) {
    // hairs: thin tapered dashes in columns that run the way the feathers lie, two
    // sets of columns over each other so no grid shows
    float layer = vIri2.a;
    float density = vTip.a * mix(1.0, 0.55, layer);
    // hairs wander together in slow waves, so the coat has locks, not a comb pattern
    float sway = sin(vFUv.y * 11.0 + floor(vFUv.x * 0.07) * 2.1) * 1.3 + sin(vFUv.y * 4.3 + vFUv.x * 0.021) * 2.2;
    float alpha = 0.0, tone = 0.5, dash = 0.0, pick = 0.5;
    // the plushest tracts (belly, flanks, the velvet face): hairs nearly of one tone
    float plush = smoothstep(0.82, 1.0, vTip.a);
    for (int o = 0; o < 2; o++) {
      float fo = float(o);
      float cx = (vFUv.x + sway) * (1.0 + 0.63 * fo) + fo * 17.3 + layer * 5.7;
      float colId = floor(cx);
      float hc = fract(sin(colId * 12.9898 + fo * 4.1 + layer * 9.7) * 43758.5453);
      float len = mix(0.018, 0.045, hc);
      float sy = vFUv.y / len + hc * 13.0;
      float seg = floor(sy), fy = fract(sy);
      float hs = fract(sin((colId + seg * 57.0) * 78.233 + fo * 1.7) * 24634.6345);
      float fx = fract(cx) - 0.5 + (hs - 0.5) * 0.5 * fy + sin(vFUv.y * 70.0 + hc * 40.0) * 0.12;
      float w = 1.0 - smoothstep(0.14, 0.36, abs(fx));
      float taper = smoothstep(0.0, 0.12, fy) * (1.0 - smoothstep(0.5, 1.0, fy));
      float a = step(1.0 - density, hs) * w * taper;
      if (a > alpha) { alpha = a; tone = fract(hs * 7.31); dash = smoothstep(0.25, 0.5, fy) * (1.0 - smoothstep(0.5, 0.8, fy)) * w; pick = fract(hs * 3.17 + hc); }
    }
    // too far to resolve single hairs: their average
    float lodF = clamp(fwidth(vFUv.x) * 1.3, 0.0, 1.0);
    alpha = mix(alpha, density * 0.45, lodF);
    // seen edge-on a shell is a film, not hairs: let it go, the frayed feathers make the outline
    alpha *= smoothstep(0.34, 0.74, abs(dot(normalize(vNormal), normalize(vViewPosition))));
    diffuseColor.rgb = mix(vBase.rgb, vTip.rgb, 0.75) * mix(mix(0.55, 0.75, plush) + mix(0.9, 0.4, plush) * tone, mix(1.0, 0.95, plush), lodF);
    // break up the coverage steps with a little screen noise, or they show as dotted bands
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    diffuseColor.a = clamp(alpha + (ign - 0.5) * 0.3 * min(alpha * 3.0, 1.0), 0.0, 1.0);
    fBarb = 0.0; fEdge = 0.0; fSoft = 1.0; fTilt = 0.35;
    fBarbRand = mix(pick, 0.5, lodF);
    fBarbHue = mix(tone, 0.5, lodF);
    // glints are short dashes on some hairs, not tiles
    fIriMask = mix(step(0.62, pick) * dash * 2.6, 0.4, lodF);
  } else {
  float u = vFUv.x, v = vFUv.y, au = abs(vFUv.x);
  float rnd = vFData.x;
  bool flight = vFData.y > 2.5;
  bool scale = vFData.y > 0.5 && !flight; // gorget, crown: crisp closed vanes
  // gorget scales are scallops whose uv is their true shape: u across, v along, the free
  // edge a semicircle of radius 1 about (0, 0.5)
  bool scallop = scale && vFData.y < 1.5;
  float loose = flight ? 0.0 : vTip.a;
  // the plush underparts (belly, flanks, down): one soft surface, the feathers only just told apart
  float plush = scale ? 0.0 : smoothstep(0.62, 0.85, loose);
  fEdge = 0.0;
  fBarbRand = 0.5;
  // barbs, one per 2 PI of arg. On a blade they run diagonally off the shaft. On contour
  // feathers and scales they are a fan: fine parallel strands that splay from behind the
  // root, like the teeth of a comb or the ribs of a scallop, the outer ones running off
  // the side of the vane before the tip.
  float outline = mix(0.5, 1.0, smoothstep(0.0, 0.5, v)) * pow(max(1.0 - pow(clamp((v - 0.5) / 0.5, 0.0, 1.0), 1.9), 0.0), 0.53);
  float fanX = u * outline / (v + 0.4) * 1.4;
  // a scallop's ridges are its barbs: they fan out a little from the root, the whole comb
  // bends to one side, the spacing is uneven and every scale has its own count
  float sFan = u / (0.5 + 0.6 * v);
  sFan += (fract(rnd * 23.7) - 0.5) * 0.5 * v * v;
  sFan += 0.035 * sin(sFan * 9.0 + rnd * 40.0 + v * 2.5) + 0.018 * sin(sFan * 23.0 + rnd * 91.0 - v * 4.0);
  float arg = scallop ? sFan * mix(8.0, 12.5, fract(rnd * 57.3)) * 6.2832 + rnd * 6.28 : flight ? v * 520.0 - au * 38.0 + rnd * 6.28 : fanX * (scale ? 7.0 : mix(8.5, 6.5, loose)) * 6.2832 + rnd * 6.28;
  float fw = fwidth(arg);
  float lod = smoothstep(1.2, 3.0, fw); // 0 = barbs resolved, 1 = sub-pixel
  float id = floor(arg / 6.2832 + 0.5);
  // a thin bright strand with a dark gap either side
  float h = fract(sin(id * 12.9898 + rnd * 78.233) * 43758.5453);
  float h2 = fract(sin(id * 39.3468 + rnd * 11.135) * 24634.6345);
  // on a scallop the barbs are broad with a thin groove between, each a little wider or narrower
  float strand = scallop ? smoothstep(0.03 + 0.14 * h, 0.3 + 0.3 * h, 0.5 + 0.5 * cos(arg)) : smoothstep(0.3, 0.78, 0.5 + 0.5 * cos(arg));
  float ridge = 0.5 + 0.5 * cos(arg); // 1 on the barb, 0 in the gap between two
  fBarb = (ridge * 2.0 - 1.0) * (1.0 - lod);
  fBarbRand = mix(h2, 0.5, lod);
  float shaft = 1.0 - smoothstep(0.0, flight ? 0.07 : 0.09, au);
  vec3 pig = mix(vBase.rgb, vTip.rgb, flight ? 0.5 : mix(smoothstep(0.3, 1.0, v), 0.62 + 0.3 * v, plush));
  // overlap shadow at the root, where the next feather up covers this one
  // (a lifted feather shows more of itself)
  float cover = vIri2.a * (1.0 - clamp(vFData.z * 1.6, 0.0, 0.8));
  float bare = smoothstep(cover - 0.3, cover + 0.12, v + 0.1 * (1.0 - au));
  float occ = flight ? mix(0.5, 1.0, smoothstep(0.0, 0.25, v)) : mix(scale ? 0.42 : mix(0.74, 0.96, plush), 1.0, bare);
  float edge = scallop ? (v > 0.5 ? length(vec2(u, (v - 0.5) * 2.0)) : au * 0.85) : max(au, (v - 0.55) / 0.45);
  // scales carry a paler fringe on the free edge; soft feathers just vary barb by barb
  float rim = scale ? -smoothstep(0.8, 1.0, edge) * 0.45 : 0.0;
  pig *= occ * (1.0 + (flight ? 0.26 : scale ? 0.35 : 0.0) * fBarb) * (1.0 + rim);
  // soft feathers: the strands carry the colour, between them it is nearly dark
  // (plush feathers: hardly darker between the strands, so no row of them casts a line)
  if (!flight && !scale) pig *= mix(mix(mix(0.3, 0.74, plush), mix(1.3, 1.08, plush), strand), 0.86, lod) * (0.88 + 0.24 * mix(h, 0.5, lod));
  fBarbHue = flight || scale ? 0.5 : mix(0.55 * fract(rnd * 5.31) + 0.45 * fract(h2 * 3.7 + h), 0.5, lod * 0.6);
  if (!flight && !scale) {
    // per feather, subtle: a touch warmer or cooler, lighter or darker,
    // and now and then a worn pale tip
    float r1 = fract(rnd * 17.13);
    float r2 = fract(rnd * 41.71);
    pig *= mix(vec3(1.05, 0.98, 0.93), vec3(0.95, 0.98, 1.06), r1);
    pig *= mix(0.87 + 0.26 * r2, 0.76 + 0.08 * r2, plush);
    pig *= 1.0 + 0.2 * step(0.95, fract(rnd * 7.73)) * smoothstep(0.6, 1.0, v);
  }
  if (flight) {
    // blades lie in a stack: each shows a strip along one edge. Shade across that strip
    // (dark where the neighbour sits on it, a paler line on the free edge) so the stack
    // reads as separate feathers. Seen from underneath the other edge is the free one.
    float lead = u * sign(vIri2.a - 0.5) * (gl_FrontFacing ? 1.0 : -1.0);
    float strip = smoothstep(-0.5, 1.0, lead);
    // each feather its own tone, a touch warmer or cooler than the next
    pig *= mix(vec3(1.12, 0.96, 0.9), vec3(0.9, 0.96, 1.12), rnd);
    pig *= mix(0.42, 1.25, strip * strip);
    // rachis: a pale quill line, fading out toward the tip, with a dark groove beside it
    float quill = 1.0 - smoothstep(0.012, 0.05, au);
    float groove = smoothstep(0.03, 0.07, au) * (1.0 - smoothstep(0.07, 0.16, au));
    pig *= 1.0 - 0.3 * groove;
    pig = mix(pig, vBase.rgb * 2.6 + 0.004, quill * (1.0 - smoothstep(0.55, 0.95, v)) * 0.85);
    // paler worn edge
    pig += vBase.rgb * 1.2 * smoothstep(0.8, 0.98, lead) + vBase.rgb * 0.5 * smoothstep(0.88, 1.0, au);
    // the underside of a blade is paler and catches the light from below
    if (!gl_FrontFacing) pig = pig * 2.0 + vec3(0.006, 0.006, 0.008) * (0.4 + strip);
    fEdge = (smoothstep(0.8, 0.97, lead) + 0.35 * smoothstep(0.9, 1.0, au)) * (gl_FrontFacing ? 0.3 : 1.0);
  } else {
    pig *= mix(1.0, 0.72, shaft * (scallop ? 0.0 : 0.7 - 0.5 * plush));
    if (!scale) {
      // dust: on a few feathers a white speck, a short thread of lint lying any which way,
      // or a wisp of pale down; commoner on the dark upper parts. Each fades out before it
      // gets thinner than a pixel, so it never sparkles.
      float dark = 1.0 - smoothstep(0.004, 0.02, dot(vBase.rgb, vec3(0.3, 0.5, 0.2)));
      float pick = fract(rnd * 91.7);
      float px = fwidth(v) + 1e-5;
      vec2 sc = vec2(fract(rnd * 13.3) * 1.1 - 0.55, 0.45 + 0.4 * fract(rnd * 29.1));
      vec2 d = vec2((u - sc.x) * 0.55, v - sc.y);
      float speck = step(1.0 - mix(0.006, 0.02, dark), pick) * (1.0 - smoothstep(0.035, 0.085, length(d))) * clamp(0.06 / px - 0.4, 0.0, 1.0);
      float la = fract(rnd * 47.3) * 3.1416;
      vec2 ld = vec2(cos(la), sin(la));
      float along = dot(d, ld), across = dot(d, vec2(-ld.y, ld.x)) + 0.05 * sin(along * 9.0 + rnd * 20.0);
      float lint = step(pick, mix(0.004, 0.016, dark)) * (1.0 - smoothstep(0.012, 0.03, abs(across))) * (1.0 - smoothstep(0.2, 0.3, abs(along))) * clamp(0.022 / px - 0.4, 0.0, 1.0);
      float tuft = step(0.5, pick) * step(pick, 0.5 + mix(0.001, 0.004, dark)) * (1.0 - smoothstep(0.1, 0.3, length(d))) * (0.4 + 0.6 * strand) * clamp(0.15 / px - 0.4, 0.0, 1.0);
      pig = mix(pig, vec3(0.5, 0.5, 0.48), max(speck, lint) * 0.9);
      pig = mix(pig, vec3(0.3, 0.27, 0.27), tuft * 0.8);
    }
  }
  diffuseColor.rgb = pig;
  #ifdef ALPHA_TO_COVERAGE
  if (!flight) {
    float aa = max(fwidth(edge), 1e-4);
    // every barb ends at its own length, and now and then the vane splits
    float cut = mix(scale ? 0.7 : mix(0.62, 0.45, loose), 1.03, h * h) - (h2 < 0.05 + 0.1 * loose ? 0.45 : 0.0);
    // a scallop's rim is a comb: each barb stops at its own length, the grooves open between them
    if (scallop) cut = 1.0 - 0.13 * h2 * h2 - (h < 0.07 ? 0.12 : 0.0);
    float alive = 1.0 - smoothstep(cut - aa, cut + aa, edge);
    if (scallop) alive *= 1.0 - (1.0 - strand) * smoothstep(0.78, 0.93, edge);
    // toward the edge of a soft feather the barbs stand apart: you see between them
    float open = scale ? 0.0 : smoothstep(mix(0.55, 0.1, loose), mix(0.95, 0.7, loose), max(edge, v * 0.9)) * mix(0.75, 1.0, loose);
    float gap = (1.0 - strand) * open;
    float fine = alive * (1.0 - gap);
    // too far to resolve barbs: the same thing on average, a soft feathered outline
    float far = 1.0 - smoothstep(mix(0.82, 0.5, loose), 1.06, edge) * mix(0.35, 0.8, loose);
    diffuseColor.a = mix(fine, far, lod);
  } else {
    // a few barbs have come unzipped near the edge of the vane
    float notch = step(h2, 0.035) * smoothstep(0.55, 0.75, au) * (1.0 - lod);
    diffuseColor.a = 1.0 - notch * smoothstep(0.2, 0.5, 1.0 - ridge);
  }
  #endif
  // structural colour: on scales the whole exposed disc; on soft feathers it sits on the
  // barbs, so it glitters in streaks rather than tiling
  // every strand shines, some much more than others; too far to tell them apart, their
  // average, with the odd single-feather sparkle so velvet still glints
  float streak = mix(strand * (0.25 + 2.3 * h * h), 0.55 * (1.0 + 1.6 * step(0.9, fract(rnd * 3.77))), lod);
  // scales: the flash runs in fine ridges with dark lines between, still a hint of them when tiny,
  // and a dark line where the scale's free edge lies over the next
  float scaleEdge = 1.0 - 0.6 * smoothstep(0.8, 1.0, edge);
  // (a scallop's covered root still glows a little, so a gap in the row above is not a black hole)
  fIriMask = flight ? 1.0 : scale ? (scallop ? mix(0.3, 1.0, bare) : bare) * mix((0.3 + 0.95 * strand) * (scallop ? 0.62 + 0.85 * h * h : 1.0), 0.62 + 0.18 * ridge, lod) * (1.0 - (scallop ? 0.0 : 0.3) * shaft) * scaleEdge : bare * streak;
  fSoft = (flight || scale) ? 0.0 : 1.0;
  // every barb of a scallop is its own little mirror too, if a steadier one
  fTilt = scallop ? 0.16 : fSoft * 0.35;
  }
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp((vFData.y > 3.5 ? 0.95 : vFData.y > 2.5 ? 0.8 : vFData.y > 0.5 ? 0.55 : 0.92) + 0.06 * fBarb, 0.08, 1.0);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{
  vec3 nI = normalize(vIriN + vec3(0.0, 0.0, 1e-5));
  vec3 V = geometryViewDir;
  // on soft feathers every barb is its own little mirror, tilted a bit differently
  float c = clamp(dot(nI, V) + (fBarbRand - 0.5) * fTilt, 0.0, 1.0);
  float power = vIri.a * 32.0;
  float strength = vBase.a * 4.0;
  // hue slides with the angle of incidence
  vec3 colV = mix(vIri2.rgb, vIri.rgb, smoothstep(0.3, 0.8, c));
  // strand by strand the green leans gold or teal
  float fGold = fSoft * clamp((0.4 - fBarbHue) / 0.4, 0.0, 1.0) * 0.85;
  float fTeal = fSoft * clamp((fBarbHue - 0.68) / 0.32, 0.0, 1.0) * 0.6;
  colV = mix(colV, vec3(colV.g * 1.15, colV.g * 1.05, colV.b * 0.25), fGold);
  colV = mix(colV, vec3(colV.r * 0.5, colV.g * 0.95, colV.g * 0.95), fTeal);
  float lobeV = pow(c, power);
  vec3 ambient = (irradiance + iblIrradiance) * RECIPROCAL_PI;
  vec3 flash = colV * lobeV * (ambient * 2.2 + 0.05) * uFlash;
  #if NUM_DIR_LIGHTS > 0
  for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
    vec3 H = normalize(directionalLights[i].direction + V);
    float nh = max(dot(nI, H), 0.0);
    float cl = max(dot(nI, directionalLights[i].direction), 0.0);
    vec3 colL = mix(vIri2.rgb, vIri.rgb, smoothstep(0.3, 0.8, nh));
    colL = mix(colL, vec3(colL.g * 1.15, colL.g * 1.05, colL.b * 0.25), fGold);
    colL = mix(colL, vec3(colL.r * 0.5, colL.g * 0.95, colL.g * 0.95), fTeal);
    flash += colL * pow(nh, power * 8.0) * cl * directionalLights[i].color * 0.35 * uGlint;
  }
  #endif
  // structural colour saturates, it never goes white: a soft ceiling on the
  // brightest channel, all three scaled alike so the hue holds
  // (the ceiling on the flash itself, the ridge and edge mask after it, so the ridges keep their contrast)
  vec3 fl = max(flash * strength, vec3(0.0));
  float fm = max(max(fl.r, fl.g), fl.b);
  fl *= 1.0 / (1.0 + fm / 0.55);
  totalEmissiveRadiance += fl * fIriMask;
  // the free edge of a blade is thin and a little translucent: it picks up the sky
  totalEmissiveRadiance += vec3(0.55, 0.6, 0.75) * fEdge * (ambient * 0.22 + 0.003);
  // downy edge light: thin barbs scatter at grazing angles
  // (clamped: a dot product a hair over 1 would feed pow a negative base, and one NaN
  // pixel becomes a dotted disc once a depth-of-field pass smears it)
  float fres = pow(clamp(1.0 - dot(normal, V), 0.0, 1.0), 3.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * ambient * fres * mix(2.5, 1.6, fSoft);
  // matte coat: soft feathers keep almost no mirror highlight
  bool blade = vFData.y > 2.5 && vFData.y < 3.5;
  // even the show scales only flash through their structural colour, not as mirrors
  reflectedLight.directSpecular *= blade ? 0.18 : fSoft > 0.5 ? 0.06 : 0.22;
  reflectedLight.indirectSpecular *= blade ? 0.12 : fSoft > 0.5 ? 0.06 : 0.3;
}`)},e.customProgramCacheKey=()=>"plumage-v47",{material:e,uniforms:r}}function Y0(r){let e=new uo({side:Lt});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>${G0}`).replace("#include <begin_vertex>",W0+X0)},e.customProgramCacheKey=()=>"plumage-depth-v5",e}var Es=class{constructor(e){this.rig=e}pos=[];nor=[];col=[];uv=[];si=[];sw=[];idx=[];add(e,t,n,i,s){let o=this.rig.rest[t],a=new $e().compose(o.worldPos,o.worldQuat,new b(1,1,1)),l=e.index?e.toNonIndexed():e.clone(),c=l.getAttribute("position").clone();l.applyMatrix4(a);let h=l.getAttribute("position"),u=l.getAttribute("normal"),d=l.getAttribute("uv"),f=this.pos.length/3,p=this.rig.index(t),v=l.getAttribute("curl"),g=v?this.rig.index("distal."+t):0,m=new b;for(let x=0;x<h.count;x++){m.fromBufferAttribute(c,x);let w=s?.(m)??n;this.pos.push(h.getX(x),h.getY(x),h.getZ(x)),this.nor.push(u.getX(x),u.getY(x),u.getZ(x)),this.col.push(w.r,w.g,w.b),this.uv.push(d?d.getX(x):0,d?d.getY(x):0),this.si.push(i?this.rig.index(i(m)):p,g,0,0);let y=v?v.getX(x):0;this.sw.push(1-y,y,0,0),this.idx.push(f+x)}l.dispose(),e.dispose()}build(){let e=new dt;return e.setAttribute("position",new Je(this.pos,3)),e.setAttribute("normal",new Je(this.nor,3)),e.setAttribute("color",new Je(this.col,3)),e.setAttribute("uv",new Je(this.uv,2)),e.setAttribute("skinIndex",new Ti(this.si,4)),e.setAttribute("skinWeight",new Je(this.sw,4)),e.setIndex(this.idx),e.boundingSphere=new Sn(new b(0,.4,0),2.5),e}};function Ga(r,e,t,n=10){let i=[],s=[],o=r.length,a=new b,l=new b,c=new b;for(let u=0;u<o;u++){a.copy(r[Math.min(u+1,o-1)]).sub(r[Math.max(u-1,0)]).normalize(),l.crossVectors(t,a).normalize(),c.crossVectors(a,l);let[d,f]=e(u/(o-1));for(let p=0;p<=n;p++){let v=p/n*Math.PI*2;i.push(r[u].x+l.x*Math.cos(v)*d+c.x*Math.sin(v)*f,r[u].y+l.y*Math.cos(v)*d+c.y*Math.sin(v)*f,r[u].z+l.z*Math.cos(v)*d+c.z*Math.sin(v)*f)}}for(let u=0;u<o-1;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d,p=f+n+1;s.push(f,f+1,p,p,f+1,p+1)}let h=new dt;return h.setAttribute("position",new Je(i,3)),h.setIndex(s),h.computeVertexNormals(),h}function td(r,e,t,n,i=!1){let a=[],l=[],c=[];for(let u=0;u<=12;u++){let d=he(e,t,u/12);for(let f=0;f<=12;f++){let p=he(-n,n,f/12),v=Math.sin(p),g=Math.cos(p)*Math.sin(d),m=Math.cos(p)*Math.cos(d);if(i){let x=v;v=g,g=x}a.push(v*r,g*r,m*r),l.push(v,g,m)}}for(let u=0;u<12;u++)for(let d=0;d<12;d++){let f=u*13+d,p=f+12+1;i?c.push(f,p,f+1,p,p+1,f+1):c.push(f,f+1,p,p,f+1,p+1)}let h=new dt;return h.setAttribute("position",new Je(a,3)),h.setAttribute("normal",new Je(l,3)),h.setIndex(c),h}var dh={upperOpen:62*Ne,lowerOpen:-72*Ne,nictOpen:150*Ne};function Z0(r){let e=r.species,t=e.eye.radius,n=new ye(e.skin),i=new b(0,1,0),s=new Es(r),o=new ye(2369067),a=new ye(5395031),l=new ye(526346);for(let U of fn){let k=U==="L"?-1:1,W=96,K=7,Z=[],z=[],J=[],H=new ye;for(let ce=0;ce<=W;ce++){let _e=ce/W*Math.PI*2,We=Math.cos(_e),Ue=Math.sin(_e),wt=We*k>0?1.3:1.6,et=1/Math.pow(Math.pow(Math.abs(We)/(43*Ne),wt)+Math.pow(Math.abs(Ue)/(29*Ne),wt),1/wt),st=56*Ne;for(let Be=0;Be<=K;Be++){let pe=Be/K,lt=he(et,st,pe),fe=Math.pow(Math.sin(Math.PI*Math.min(pe/.5,1)),.6),Xe=Math.max(0,Math.sin(_e*38))*le(.12,.2,pe)*(1-le(.22,.32,pe)),ct=t*(1.05+.02*fe+.004*Xe-.035*le(.5,1,pe));Z.push(Math.sin(lt)*We*ct,Math.sin(lt)*Ue*ct,Math.cos(lt)*ct),H.copy(a).multiplyScalar(.55+.5*fe).lerp(l,Math.max(Xe*.35,le(.4,.6,pe))),z.push(H.r,H.g,H.b)}}for(let ce=0;ce<W;ce++)for(let _e=0;_e<K;_e++){let We=ce*(K+1)+_e,Ue=We+K+1;J.push(We,Ue,We+1,Ue,Ue+1,We+1)}let ue=new dt;ue.setAttribute("position",new Je(Z,3)),ue.setAttribute("color",new Je(z,3)),ue.setIndex(J),ue.computeVertexNormals();let ee=ue.toNonIndexed(),we=ee.getAttribute("color"),Ge=0;s.add(ee,`eye.${U}`,a,null,()=>H.fromBufferAttribute(we,Ge++).clone()),s.add(td(t*1.04,12*Ne,112*Ne,78*Ne),`lidUpper.${U}`,o),s.add(td(t*1.036,-106*Ne,16*Ne,78*Ne),`lidLower.${U}`,o)}let c=new ye(e.legs.color),h=e.legs.perchRadius;for(let U of fn){let k=Tn(U),W=r.tarsusLength;s.add(Ga([0,.25,.5,.75,1,1.15].map(z=>new b(0,0,z*W)),z=>[he(.011,.017,z),he(.011,.017,z)],i,8),`tarsus.${U}`,c);let K=ah,Z=(z,J,H,ue,ee)=>{let we=[];for(let ce=0;ce<=14;ce++){let _e=ce/14,We=he(J,H,_e),Ue=le(.76,1,_e)*.0072,wt=(1-le(0,.2,_e))*.012,et=h+K*.9-Ue+wt;we.push(new b(he(ue,ee,_e),-h+et*Math.cos(We),et*Math.sin(We)))}s.add(P0(Ga(we,ce=>{let _e=ce>.72?he(.61,.05,(ce-.72)/.28):(1+.12*Math.sin(ce*28))*(1-.3*ce);return[K*_e,K*_e*.9]},new b(1,0,0),7),we.length),`toe.${U}.${z}`,c.clone().multiplyScalar(1-z%2*.12))};za.forEach((z,J)=>Z(J+1,z.start,Kf(z,e.legs),0,z.x*k))}let u=V0(r),d=new Pt({color:16777215,vertexColors:!0,roughness:.9,envMapIntensity:.4,side:Lt}),f=new Pt({color:n.clone().multiplyScalar(.5),roughness:1,envMapIntensity:.15,side:Lt}),p=new Un(u,f);p.name="bird.skin";let v=new Un(s.build(),d);v.name="bird.bare";let g=new Es(r),m=e.bill,x=new ye(m.color),w=new ye(2493968),y=U=>he(1,.17,Math.pow(U,.8))*(U>.95?he(1,.05,(U-.95)/.05):1),M=(U,k,W,K)=>{let Z=[];for(let J=0;J<=26;J++){let H=he(-.07,m.length*K,J/26),ue=Math.max(H/m.length,0);Z.push(new b(0,U*m.radius*y(ue)-m.droop*ue*ue,H))}return Ga(Z,J=>{let H=Math.max((J*(m.length*K+.07)-.07)/m.length,0);return[m.radius*W*y(H),m.radius*k*y(H)]},i,12)},S=U=>{let k=Math.max(U/m.length,0);return-m.droop*k*k};g.add(M(.4,.58,1,1),"bill",x,null,U=>U.y<S(U.z)+.1*m.radius*y(Math.max(U.z/m.length,0))?w:null),g.add(M(-.36,.5,.9,.985),"bill",x,()=>"jaw",U=>U.y>S(U.z)-.1*m.radius*y(Math.max(U.z/m.length,0))?w:null);for(let U of[1,-1]){let k=new dt,W=U*m.radius*.8,K=U*m.radius*.72;k.setAttribute("position",new Je([W,2e-4,-.05,K,2e-4,.09,W,-2e-4,-.05,K,2e-4,.09,K,-2e-4,.09,W,-2e-4,-.05],3)),k.setAttribute("normal",new Je([U,0,0,U,0,0,U,0,0,U,0,0,U,0,0,U,0,0],3)),g.add(k,"bill",new ye(393731),Z=>Z.y>0?"bill":"jaw")}let _=new Es(r);{let U=new ye(15979474),k=.04,W=m.length*.8,K=z=>z.z<m.length*.5?"tongue.1":z.z<m.length*.7?"tongue.2":"tongue.3",Z=(z,J,H,ue)=>{let ee=[];for(let we=0;we<=14;we++){let Ge=he(H,ue,we/14),ce=Ge/m.length,_e=Math.max((ce-.55)/.25,0);ee.push(new b(he(z,J,we/14),-8e-4*(1-ce*.7)-m.droop*ce*ce-.0028*_e*_e,Ge))}return ee};_.add(Ga(Z(0,0,k,W-.012),z=>[he(.0036,.0027,z),he(.0024,.002,z)],i,8),"bill",U,K);for(let z of[1,-1])_.add(Ga(Z(z*.0011,z*.0015,W-.02,W),J=>[.0015*Math.sqrt(1-J*J*.92),.0014*Math.sqrt(1-J*J*.92)],i,6),"bill",U,K)}let E=new vn({color:16777215,vertexColors:!0,roughness:.22,clearcoat:1,clearcoatRoughness:.12,sheen:.4,sheenColor:16770272,emissive:4863540,envMapIntensity:1.1,side:Lt}),N=new Un(_.build(),E);N.name="bird.tongue";let P=new Pt({color:16777215,vertexColors:!0,roughness:.68,envMapIntensity:.35,side:Lt}),D=new Un(g.build(),P);D.name="bird.bill";let C=new Es(r);for(let U of fn){let k=new En(t,40,28);k.rotateX(Math.PI/2);let W=k.getAttribute("position");for(let Z=0;Z<W.count;Z++){let z=W.getZ(Z)/t,J=1+.028*le(.55,1,z);W.setXYZ(Z,W.getX(Z)*J,W.getY(Z)*J,W.getZ(Z)*J)}k.computeVertexNormals();let K=k.getAttribute("uv");for(let Z=0;Z<W.count;Z++)K.setXY(Z,W.getZ(Z)/t,0);C.add(k,`eye.${U}`,new ye(1,1,1))}let I=new vn({color:0,roughness:.35,metalness:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.1,specularIntensity:.12,ior:1.4});I.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying float vEyeCos;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vEyeCos = uv.x;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying float vEyeCos;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  // a near-black eye: pupil, a very dark umber iris you only catch in strong light, dark limbus
  float iris = (1.0 - smoothstep(0.86, 0.93, vEyeCos)) * smoothstep(0.55, 0.7, vEyeCos);
  diffuseColor.rgb = mix(vec3(0.0006, 0.0007, 0.0012), vec3(0.012, 0.0065, 0.003), iris);
}`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{
  // What a wet black eye shows is the world: mostly the environment map, plus the canopy
  // overhead as a few pale irregular gaps of sky between leaves (the env map is too soft to
  // carry those), bent by the cornea. No painted catchlight.
  vec3 R = reflect(-geometryViewDir, normal);
  vec3 Rw = normalize((vec4(R, 0.0) * viewMatrix).xyz);
  vec2 q = Rw.xz / max(Rw.y + 0.45, 0.1) * 2.6 + vec2(1.7, 0.4);
  vec2 qi = floor(q), qf = fract(q);
  float gaps = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 h = fract(sin(vec2(dot(qi + g, vec2(127.1, 311.7)), dot(qi + g, vec2(269.5, 183.3)))) * 43758.5453);
    vec2 d = (g + h - qf) * vec2(1.0, 0.6 + 0.8 * h.y);
    gaps = max(gaps, (1.0 - smoothstep(0.08, 0.3 * h.x + 0.12, length(d))) * step(0.45, h.x));
  }
  float up = smoothstep(0.15, 0.6, Rw.y);
  reflectedLight.indirectSpecular += (irradiance + iblIrradiance) * RECIPROCAL_PI * gaps * up * 0.24;
  // a mirror-sharp highlight of the sun is thousands of nits on one pixel; a depth-of-field
  // pass turns that into a dotted disc. Keep the glints bright but finite.
  reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(1.6));
  #ifdef USE_CLEARCOAT
  clearcoatSpecularDirect = min(clearcoatSpecularDirect, vec3(2.2));
  clearcoatSpecularIndirect = min(clearcoatSpecularIndirect, vec3(2.2));
  #endif
}`)};let T=new Un(C.build(),I);T.name="bird.eyes";let L=new Es(r);for(let U of fn)L.add(td(t*1.045,-100*Ne,100*Ne,80*Ne,!0),`nict.${U}`,new ye(9348296));let A=new vn({color:16777215,vertexColors:!0,roughness:.45,transparent:!0,opacity:.3,clearcoat:.2,side:Lt,depthWrite:!1}),O=new Un(L.build(),A);O.name="bird.nict",O.renderOrder=2;let V=[p,v,D,N,T,O];for(let U of V)U.frustumCulled=!1,U.bind(r.skeleton,new $e);return p.castShadow=!0,D.castShadow=!0,v.castShadow=!0,v.receiveShadow=!0,D.receiveShadow=!0,{meshes:V,dispose(){for(let U of V)U.geometry.dispose(),U.material.dispose()}}}var nd={spread:0,lift:0,droop:0,sweep:0,raise:0,out:0,twist:0},Ro=class{headYaw=0;headPitch=0;headRoll=0;headShift=new b;headStabil=.85;reachTarget=new b;reachWeight=0;reachDir=new b(0,0,1);reachPin=0;reachRoll=0;groomTurn=0;bodyYaw=0;bodyPitch=0;bodyRoll=0;bodyShift=new b;chestPitch=0;breath=0;fluff=0;lift=new Float32Array(8);gorget=0;crest=0;lidUpper=0;lidLower=0;nict=0;feetSlope=0;feetScale=1;grip=1;jaw=0;tongueOut=0;tongueCurl=0;carryAt=1;tailPitch=0;tailYaw=0;tailRoll=0;tailFan=0;wing={L:{...nd},R:{...nd}};reset(){Object.assign(this,sM),this.headShift.set(0,0,0),this.bodyShift.set(0,0,0),this.lift.fill(0);for(let e of fn)Object.assign(this.wing[e],nd)}addLift(e,t,n){for(let i=0;i<8;i++){let s=(i/7-e)/t;this.lift[i]+=n*Math.exp(-s*s)}}},sM=Object.fromEntries(Object.entries(new Ro).filter(([,r])=>typeof r=="number")),qi=new b(1,0,0),Wa=new b(0,1,0),id=new b(0,0,1),ph=new at;function K0(r,e){let{bones:t,rest:n,species:i}=r,s=new Cn,o=new at,a=new at,l=new at,c=new at,h=new at,u=new at,d=new at,f=new at,p=new b,v=new b,g=new b,m=new b,[x,w]=i.behaviour.neckShare,y={};for(let Be of fn){let pe=n[`hand.${Be}`].quat;y[Be]={out:qi.clone().applyQuaternion(pe),fan:Wa.clone().applyQuaternion(pe)}}{let Be={p:new b,n:new b,t:new b},pe=(ct,Y)=>{let yt=r.loft.wingAt(ct,Y,1);return r.loft.surface(yt.s,yt.ang,Be)},lt=pe(.03,.3).p.clone(),fe=pe(.95,0).p.clone().sub(lt).normalize(),Xe=pe(.4,0).n.clone();Xe.addScaledVector(fe,-Xe.dot(fe)).normalize(),e.uWingPivot.value.copy(lt),e.uWingSpan.value.copy(fe),e.uWingChord.value.crossVectors(Xe,fe)}let M=n.bill,S=new b(0,-i.bill.droop,i.bill.length).applyQuaternion(M.worldQuat).add(M.worldPos).sub(n.head.worldPos),_=S.length(),E=Math.atan2(S.y,S.z),N=.34,P=.24,D=new b,C=new b,I=i.bill.length*.65,T=["tongue.1","tongue.2","tongue.3"],L=[.06,.5,.7].map(Be=>Be*i.bill.length),A=[0,.3,.7],O=(Be,pe)=>{let lt=i.bill.length,fe=Math.min(Be,lt),Xe=-2*i.bill.droop*fe/(lt*lt);return pe.set(0,-i.bill.droop*(fe/lt)*(fe/lt)+Xe*(Be-fe),Be),-Math.atan(Xe)},V=L.map(()=>new b),U=L.map(()=>new b),k=L.map((Be,pe)=>O(Be,V[pe])),W=new b,K=new at,Z=new $e,z=new b,J=new b,H=(()=>{let[Be,pe]=i.throat,lt={p:new b,n:new b,t:new b},fe=n.head.worldPos,Xe=r.loft.point(pe,0,new b).sub(fe),ct=r.loft.point(Be,0,new b).sub(fe),Y=r.loft.surface((Be+pe)/2,0,lt).p.clone().sub(fe),yt=lt.n.clone(),gt=r.loft.surface(Be,0,lt).t.clone();return{chin:Xe,rim:ct,mid:Y,out:yt,down:gt,span:Xe.distanceTo(ct),pivot:fe.clone().sub(n.chest.worldPos)}})(),ue=.12,ee=new at,we=new b,Ge=new b,ce=new b,_e=new b,We=n.sternum.worldPos.clone().sub(n.chest.worldPos).setX(0).normalize(),Ue=fn.map(Be=>({s:Be,foot:t[`foot.${Be}`],footRest:n[`foot.${Be}`],toes:[1,2,3,4].map(pe=>t[`toe.${Be}.${pe}`]),tarsus:t[`tarsus.${Be}`]})),wt=Be=>{h.copy(l).invert().multiply(c),u.copy(ph).slerp(h,x+.34*Be),d.copy(ph).slerp(h,w-.08*Be)};function et(Be,pe,lt,fe,Xe,ct){return ct.copy(n.head.pos).applyQuaternion(Xe).add(n.neck2.pos),ct.applyQuaternion(fe).add(n.neck1.pos),ct.applyQuaternion(lt).add(n.chest.pos),ct.add(n.spine.pos),ct.applyQuaternion(pe).add(Be),ct}let st=function(pe){s.set(pe.bodyPitch,pe.bodyYaw,pe.bodyRoll,"YXZ"),o.setFromEuler(s),t.hips.quaternion.copy(o),t.hips.position.copy(n.hips.pos).add(pe.bodyShift),a.setFromAxisAngle(qi,pe.chestPitch),t.chest.quaternion.copy(a),l.copy(o).multiply(a),t.sternum.position.copy(n.sternum.pos).addScaledVector(We,pe.breath*.011),t.sternum.scale.set(1+pe.breath*.028,1,1+pe.breath*.012),s.set(-pe.headPitch,pe.headYaw,pe.headRoll,"YXZ"),c.setFromEuler(s),wt(pe.groomTurn),et(t.hips.position,o,a,u,d,g),et(n.hips.pos,ph,ph,u,d,m),p.copy(m).sub(g).multiplyScalar(ze(pe.headStabil,0,1)).add(pe.headShift);let lt=ze(pe.reachWeight,0,1);if(lt>0){W.copy(g).add(p),v.copy(pe.reachTarget).sub(W);let ft=v.length()||1e-6,Fe=ze(ft-_,-P,N);W.addScaledVector(v,Fe/ft);let qe=ze(pe.reachPin,0,1);qe>0&&W.lerp(v.copy(pe.reachDir).multiplyScalar(-_).add(pe.reachTarget),qe),v.copy(pe.reachTarget).sub(W).normalize();let B=ze(Math.atan2(v.x,v.z),-2.2,2.2),R=ze(Math.asin(ze(v.y,-1,1))-E,-1.1,1.25);s.set(-R,B,pe.headRoll*(1-lt),"YXZ"),K.setFromEuler(s),qe>0&&(z.crossVectors(Wa,v).normalize(),J.crossVectors(v,z),d.setFromRotationMatrix(Z.makeBasis(z,J,v)),d.multiply(u.setFromAxisAngle(id,pe.reachRoll)).multiply(u.setFromAxisAngle(qi,E)),K.slerp(d,qe)),c.slerp(K,lt),wt(pe.groomTurn),et(t.hips.position,o,a,u,d,g),p.lerp(W.sub(g),lt)}t.neck1.quaternion.copy(u),t.neck2.quaternion.copy(d),f.copy(u).multiply(d).invert().multiply(h),t.head.quaternion.copy(f),D.copy(g).add(p),f.copy(l).invert(),t.neck1.position.copy(n.neck1.pos).add(v.copy(p).multiplyScalar(.22+.38*pe.groomTurn).applyQuaternion(f)),f.copy(l).multiply(u).invert(),t.neck2.position.copy(n.neck2.pos).add(v.copy(p).multiplyScalar(.3-.12*pe.groomTurn).applyQuaternion(f)),f.copy(l).multiply(u).multiply(d).invert(),t.head.position.copy(n.head.pos).add(v.copy(p).multiplyScalar(.48-.26*pe.groomTurn).applyQuaternion(f)),ee.set(0,h.y,0,h.w),ee.lengthSq()<1e-6&&ee.set(0,0,0,1),ee.normalize(),t.throat.quaternion.copy(ee),p.copy(t.head.position).applyQuaternion(t.neck2.quaternion).add(t.neck2.position).applyQuaternion(t.neck1.quaternion).add(t.neck1.position),we.copy(H.chin).applyQuaternion(h).add(p).sub(Ge.copy(H.rim).applyQuaternion(ee).add(H.pivot));let fe=H.span*.5-we.length(),Xe=.5*(fe+Math.sqrt(fe*fe+1e-4));_e.copy(H.down).applyQuaternion(ee).multiplyScalar(Xe),t.throat.position.copy(n.throat.pos).add(_e),f.copy(ee).slerp(h,.5),t.gular.quaternion.copy(f),v.copy(H.mid).applyQuaternion(f);let ct=ze(ue*(H.span-we.length()),-.006,.03);ce.copy(H.out).applyQuaternion(f),t.gular.position.copy(p).add(H.pivot).add(_e).multiplyScalar(.5).add(v).addScaledVector(ce,ct),D.add(v.copy(S).applyQuaternion(c)),t.jaw.quaternion.copy(n.jaw.quat).multiply(u.setFromAxisAngle(qi,ze(pe.jaw,0,1.1)*.31));let Y=ze(pe.tongueOut,0,1)*I,yt=0;for(let ft=0;ft<3;ft++){let Fe=O(L[ft]+Y,U[ft])-k[ft],qe=t[T[ft]];qe.quaternion.setFromAxisAngle(qi,Fe-yt+pe.tongueCurl*A[ft]),ft===0?qe.position.copy(n[T[0]].pos).add(U[0]).sub(V[0]):qe.position.copy(U[ft]).sub(U[ft-1]).sub(V[ft]).add(V[ft-1]).add(n[T[ft]].pos).applyQuaternion(u.setFromAxisAngle(qi,-yt)),yt=Fe}let gt=Math.max(pe.carryAt,0);C.set(0,-i.bill.droop*Math.min(gt,1)*Math.min(gt,1)-(gt<1?.003*(1-gt):0),gt*i.bill.length).applyQuaternion(M.worldQuat).add(M.worldPos).sub(n.head.worldPos),C.applyQuaternion(c).add(D).sub(v.copy(S).applyQuaternion(c));for(let ft of fn){let Fe=r.eyes[ft],qe=he(dh.upperOpen,0,le(0,1,pe.lidUpper)),B=he(dh.lowerOpen,0,le(0,1,pe.lidLower));Fe.lidUpper.quaternion.copy(n[Fe.lidUpper.name].quat).multiply(u.setFromAxisAngle(qi,-qe)),Fe.lidLower.quaternion.copy(n[Fe.lidLower.name].quat).multiply(u.setFromAxisAngle(qi,-B));let R=-Tn(ft)*dh.nictOpen*(1-ze(pe.nict,0,1));Fe.nict.quaternion.copy(n[Fe.nict.name].quat).multiply(u.setFromAxisAngle(Wa,R)),Fe.nict.scale.setScalar(pe.nict>.002?1:.001),Fe.lidUpper.scale.setScalar(he(.93,1,le(0,.5,pe.lidUpper))),Fe.lidLower.scale.setScalar(he(.93,1,le(0,.5,pe.lidLower)))}s.set(-pe.tailPitch,pe.tailYaw,pe.tailRoll,"YXZ"),t.tail.quaternion.copy(n.tail.quat).multiply(u.setFromEuler(s));let ie=he(i.tail.restFan,i.tail.maxFan,ze(pe.tailFan,-.5,1))*Ne;for(let ft of r.rectrices)ft.bone.quaternion.setFromAxisAngle(Wa,ft.k*ie);for(let ft of fn){let Fe=r.wings[ft],qe=pe.wing[ft],B=le(0,1,qe.spread);for(let $=0;$<Fe.bones.length;$++)Fe.bones[$].quaternion.copy(Fe.folded[$]).slerp(Fe.spread[$],B);B>0&&(qe.sweep!==0||qe.raise!==0)&&(u.setFromAxisAngle(Wa,-Tn(ft)*qe.sweep*B),d.setFromAxisAngle(id,Tn(ft)*qe.raise*B),Fe.bones[0].quaternion.premultiply(d).premultiply(u));let R=1-B;if(R>0){let $=y[ft],ge=Fe.bones[1];ge.quaternion.multiply(u.setFromAxisAngle($.out,-qe.lift*.3*R)),ge.quaternion.multiply(u.setFromAxisAngle($.fan,-Tn(ft)*qe.droop*R))}}u.setFromAxisAngle(id,pe.feetSlope);let oe=(1-ze(pe.grip,0,1))*.6;for(let{s:ft,foot:Fe,footRest:qe,toes:B,tarsus:R}of Ue){Fe.position.copy(qe.pos).applyQuaternion(u),Fe.quaternion.copy(u),Fe.scale.setScalar(pe.feetScale);for(let ge=0;ge<4;ge++)B[ge].quaternion.setFromAxisAngle(qi,ge===3?oe:-oe);v.copy(r.ankle[ft]).sub(qe.worldPos).multiplyScalar(pe.feetScale).applyQuaternion(u).add(Fe.position),p.copy(r.hipSocket[ft]).applyQuaternion(o).add(t.hips.position).sub(v);let $=p.length();p.applyQuaternion(d.copy(u).invert()),Xi(p,qi,R.quaternion),R.scale.set(1,1,$/r.tarsusLength/pe.feetScale)}e.uFluff.value=pe.fluff,e.uLift.value.set(pe.lift),e.uLift.value[0]+=pe.crest*.9,e.uLift.value[1]+=pe.crest*.7,e.uGorget.value=pe.gorget,e.uCrest.value=pe.crest,e.uWingSpread.value.set(pe.wing.L.spread,pe.wing.R.spread),e.uWingOut.value.set(pe.wing.L.out,pe.wing.L.twist,pe.wing.R.out,pe.wing.R.twist),e.uWingLift.value.set(pe.wing.L.lift,pe.wing.R.lift)};return st.tip=D,st.carry=C,st.billReach=_,st}var mh=class{constructor(e,t=7){this.species=e;this.rng=tn(t)}t=0;dt=0;rng;arousal=.3;baseline=.32;attention=null;attentionSpeed=0;freeze=0;saccading=!1;food=[];focus=null;focusId=0;eating=!1;gazeLock=!1;pinGaze=null;quiet=!1;handlers={};lastDir=new b;dir=new b;hasLast=!1;on(e,t){(this.handlers[e]??=[]).push(t)}emit(e,t){for(let n of this.handlers[e]??[])n(t)}excite(e){this.arousal=ze(this.arousal+e,0,1)}step(e,t){if(this.dt=e,this.t+=e,this.freeze=Math.max(0,this.freeze-e),this.attention&&e>0){if(this.dir.copy(this.attention).sub(t).normalize(),this.hasLast){let n=this.dir.angleTo(this.lastDir)/e;this.attentionSpeed=un(this.attentionSpeed,Math.min(n,6),6,e)}this.lastDir.copy(this.dir),this.hasLast=!0}else this.hasLast=!1,this.attentionSpeed=un(this.attentionSpeed,0,4,e);this.excite(Math.max(this.attentionSpeed-.25,0)*.5*e),this.arousal=un(this.arousal,this.baseline,.14,e)}};var gh=class{name="posture";a=.3;yaw=new kn(3.2,.5);follow=0;pitch=new kn(5,.45);headYaw=0;constructor(e){e.on("saccade",t=>{this.yaw.kick(-t.dyaw*.5),this.pitch.kick(-t.dpitch*.4)}),e.on("fixate",t=>this.headYaw=t.yaw)}update(e,t){this.a=un(this.a,e.arousal,2.5,e.dt);let n=this.a;t.fluff+=he(.2,-.06,n),t.headShift.y+=he(-.032,.03,n),t.headShift.z+=he(-.014,.012,n),t.bodyPitch+=he(-.04,.05,n),t.bodyShift.y+=he(-.012,.008,n),t.crest+=he(0,.22,n),t.wing.L.droop+=he(.05,0,n),t.wing.R.droop+=he(.05,0,n);let i=e.t;t.bodyRoll+=jt(i*.17,1)*.022,t.bodyShift.x+=jt(i*.13,2)*.006,t.bodyPitch+=jt(i*.21,3)*.012,this.follow=un(this.follow,this.headYaw*.14,.9,e.dt),t.bodyYaw+=this.follow+this.yaw.step(0,e.dt)+jt(i*.11,4)*.025,t.chestPitch+=this.pitch.step(0,e.dt)}};var vh=class{name="breath";phase=0;update(e,t){let[n,i]=e.species.behaviour.breathHz;this.phase+=e.dt*he(n,i,e.arousal)*Math.PI*2;let s=Math.sin(this.phase+.45*Math.sin(this.phase))*he(.75,1.1,e.arousal);t.breath+=s,t.addLift(.42,.2,s*.014),t.tailPitch+=s*.011,t.bodyShift.y+=s*.0012,t.wing.L.lift+=s*.005,t.wing.R.lift+=s*.005}};var oM=r=>r*r*r*(10+r*(-15+6*r)),yh=class{name="gaze";maxYaw=70*Ne;interest=.5;billOn=.46;pursuit=0;minPitch=-45*Ne;minPitchFood=-50*Ne;cur;from;to;moving=!1;t0=0;dur=.06;amp=0;nextAt=.8;settle=10;burst=0;attYaw=0;attPitch=0;seenYaw=0;seenPitch=0;lastStart=-10;focusSeen=-1;focusAt=0;head=new b(0,.9,.05);d=new b;constructor(e){let t=e.species.behaviour.billUp*Ne;this.cur={yaw:.9,pitch:t,roll:0},this.from={...this.cur},this.to={...this.cur},e.on("startle",()=>{this.nextAt=e.t+.04+e.rng()*.04,this.burst=-1})}moveOn(e){this.burst=0,this.nextAt=Math.min(this.nextAt,e.t+Ae(e.rng,.12,.4))}lookAtAttention(e){let t=e.focus??e.attention;return t?(this.d.copy(t).sub(this.head),this.attYaw=Math.atan2(this.d.x,this.d.z),this.attPitch=Math.atan2(this.d.y,Math.hypot(this.d.x,this.d.z)),!0):!1}pick(e,t=!1){let n=e.rng,i=e.species.behaviour.billUp*Ne,s=this.lookAtAttention(e),o=this.cur,a;if(!t&&this.burst>0)this.burst--,a={yaw:o.yaw+Ae(n,-1,1)*13*Ne,pitch:o.pitch+Ae(n,-1,1)*8*Ne,roll:o.roll*.5+Ae(n,-1,1)*9*Ne};else if(s&&(t||n()<this.interest+.4*e.arousal)){if(this.seenYaw=this.attYaw,this.seenPitch=this.attPitch,(t?0:n())<this.billOn)a={yaw:this.attYaw+Ae(n,-5,5)*Ne,pitch:this.attPitch*.8+i+Ae(n,-4,14)*Ne,roll:n()<.25?Ae(n,-18,18)*Ne:Ae(n,-5,5)*Ne};else{let c=Ae(n,60,84)*Ne,h=Math.abs(o.yaw-(this.attYaw+c))<Math.abs(o.yaw-(this.attYaw-c))?1:-1,u=n()<.6?h:-h;Math.abs(this.attYaw+u*c)>this.maxYaw&&(u=-u),a={yaw:this.attYaw+u*c,pitch:i*.6+Ae(n,-8,12)*Ne,roll:u*(this.attPitch*.5+Ae(n,-4,10)*Ne)}}n()<.35&&(this.burst=1+Math.floor(n()*2))}else{let l=ze(Ae(n,-1,1)*105*Ne,o.yaw-140*Ne,o.yaw+140*Ne);Math.abs(l-o.yaw)<22*Ne&&(l+=Math.sign(l-o.yaw||1)*30*Ne),a={yaw:l,pitch:i*.5+Ae(n,-14,24)*Ne,roll:Ae(n,-9,9)*Ne},n()<.3&&(this.burst=1+Math.floor(n()*2))}return a.yaw=ze(a.yaw,-this.maxYaw,this.maxYaw),a.pitch=ze(a.pitch,this.minPitch,52*Ne),a.roll=ze(a.roll,-26*Ne,26*Ne),a}begin(e,t){let[n,i]=e.species.behaviour.saccade;this.from={...this.cur},this.to=t;let s=t.yaw-this.from.yaw,o=t.pitch-this.from.pitch,a=t.roll-this.from.roll;this.amp=Math.hypot(s*Math.cos((t.pitch+this.from.pitch)/2),o,a*.5),this.dur=Math.min(n+i*this.amp/Ne,.095),this.t0=e.t,this.moving=!0,this.lastStart=e.t,e.saccading=!0,e.emit("saccade",{amp:this.amp,dur:this.dur,dyaw:s,dpitch:o})}update(e,t){let n=e.species.behaviour;if(e.pinGaze){t.headYaw+=e.pinGaze[0]*Ne,t.headPitch+=e.pinGaze[1]*Ne,t.headRoll+=e.pinGaze[2]*Ne;return}if(e.focus&&!this.moving&&!e.gazeLock&&this.lookAtAttention(e)){let a=Math.hypot((this.attYaw-this.cur.yaw)*Math.cos(this.attPitch),this.attPitch-this.cur.pitch),l=this.focusSeen!==e.focusId;l&&!this.focusAt&&(this.focusAt=e.t+Ae(e.rng,.09,.24)),(l&&e.t>=this.focusAt||!l&&a>6*Ne&&e.t-this.lastStart>.16&&e.rng()<e.dt*9)&&(this.focusSeen=e.focusId,this.focusAt=0,this.burst=0,this.begin(e,{yaw:ze(this.attYaw,-this.maxYaw,this.maxYaw),pitch:ze(this.attPitch+(l?Ae(e.rng,-3,3)*Ne:0),this.minPitchFood,65*Ne),roll:l?Ae(e.rng,-8,8)*Ne:this.cur.roll*.6}))}else if(!this.moving&&!e.quiet&&!e.focus&&!e.gazeLock)if(e.t>=this.nextAt&&(e.freeze<=0||this.burst<0)){let a=this.burst<0;a&&(this.burst=0),this.begin(e,this.pick(e,a))}else e.freeze<=0&&e.t-this.lastStart>.22&&this.lookAtAttention(e)&&Math.hypot((this.attYaw-this.seenYaw)*Math.cos(this.attPitch),this.attPitch-this.seenPitch)>13*Ne&&e.rng()<e.dt*he(3,9,e.arousal)&&(this.burst=0,this.begin(e,this.pick(e,e.rng()<.5)),this.seenYaw=this.attYaw,this.seenPitch=this.attPitch);if(!this.moving&&this.pursuit>0&&!e.focus&&!e.gazeLock&&e.freeze<=0&&this.lookAtAttention(e)){let a=n.billUp*Ne,l=ze(this.attYaw,-this.maxYaw,this.maxYaw),c=ze(this.attPitch*.8+a*.6,this.minPitch,52*Ne),h=Math.hypot((l-this.cur.yaw)*Math.cos(c),c-this.cur.pitch),u=h>14*Ne&&e.t-this.lastStart>.3&&e.rng()<e.dt*5;if(h<28*Ne&&!u){let d=1-Math.exp(-e.dt*3.2*this.pursuit*(.75+.35*jt(e.t*3.1,31)));this.cur={yaw:this.cur.yaw+(l-this.cur.yaw)*d,pitch:this.cur.pitch+(c-this.cur.pitch)*d,roll:this.cur.roll*(1-d*.5)},this.from={...this.cur},this.to={...this.cur},this.seenYaw=this.attYaw,this.seenPitch=this.attPitch,h>3*Ne&&(this.nextAt=Math.max(this.nextAt,e.t+.25))}else(u||e.t-this.lastStart>.16&&e.rng()<e.dt*10)&&(this.burst=0,this.begin(e,this.pick(e,!0)))}let i,s,o;if(this.moving){let a=(e.t-this.t0)/this.dur;if(a>=1){this.moving=!1,e.saccading=!1,this.cur={...this.to},this.settle=0;let h=Math.abs(this.cur.yaw-this.attYaw)<15*Ne,[u,d]=[he(n.holdCalm[0],n.holdAlert[0],e.arousal),he(n.holdCalm[1],n.holdAlert[1],e.arousal)];this.nextAt=e.t+(this.burst<0?.05:this.burst>0?Ae(e.rng,.14,.42):L0(e.rng,u,d,1.8)*(h?1.15:1)),e.emit("fixate",{yaw:this.cur.yaw,pitch:this.cur.pitch})}let l=oM(ze(a,0,1)),c=Math.sin(Math.PI*ze(a,0,1));i=he(this.from.yaw,this.to.yaw,l),s=he(this.from.pitch,this.to.pitch,l)-c*this.amp*.09,o=he(this.from.roll,this.to.roll,l),t.headShift.y-=c*Math.min(this.amp,1.6)*.012}else{this.settle+=e.dt;let a=Math.exp(-this.settle/.032)*Math.cos(this.settle*24*Math.PI*2)*.04;i=this.cur.yaw+(this.to.yaw-this.from.yaw)*a,s=this.cur.pitch+(this.to.pitch-this.from.pitch)*a,o=this.cur.roll+(this.to.roll-this.from.roll)*a}i+=jt(e.t*11,11)*.0028+jt(e.t*.6,12)*.008,s+=jt(e.t*12,13)*.0028+jt(e.t*.5,14)*.007,o+=jt(e.t*.7,15)*.008,t.headYaw+=i,t.headPitch+=s,t.headRoll+=o,t.headShift.x+=Math.sin(i)*.014,t.headShift.z+=(Math.cos(i)-1)*.01-Math.max(s,0)*.018}};var xh=class{name="blink";t0=-10;full=!1;nextAt=1.5;constructor(e){e.on("saccade",t=>{t.amp>.6&&e.rng()<.45&&e.t-this.t0>.5&&this.start(e,!1)}),e.on("startle",()=>{this.nextAt=e.t+1.2+e.rng()})}start(e,t){this.t0=e.t,this.full=t;let[n,i]=e.species.behaviour.blinkEvery;this.nextAt=e.t+Ae(e.rng,n,i)*he(1.3,.8,e.arousal)}update(e,t){!e.quiet&&e.t>=this.nextAt&&e.freeze<=0&&this.start(e,e.rng()<he(.3,.08,e.arousal));let n=this.full?1.7:1,i=(e.t-this.t0)/n,s=i<0?0:i<.045?le(0,.045,i):i<.07?1:1-le(.07,.165,i);t.nict+=s,t.lidLower+=s*(this.full?1:.3),t.lidUpper+=s*(this.full?.75:.08);let o=le(.3,.05,e.arousal);t.lidUpper+=o*.22,t.lidLower+=o*.18}};var bh=class{name="ruffle";kind="puff";t0=-100;nextAt;amp=.6;last=-1e9;constructor(e){let[t,n]=e.species.behaviour.ruffleEvery;this.nextAt=Ae(e.rng,t*.5,n*.6),e.on("startle",()=>{this.t0=-100,this.nextAt=Math.max(e.t+Ae(e.rng,2.8,5),this.last+e.species.behaviour.ruffleEvery[0])})}trigger(e,t,n){let i=e.rng();this.kind=t??(i<.45?"puff":i<.7?"shake":"throat"),this.t0=e.t,this.last=e.t,this.amp=n??Ae(e.rng,.45,.75);let[s,o]=e.species.behaviour.ruffleEvery;this.nextAt=e.t+Ae(e.rng,s,o),e.emit("ruffle",{kind:this.kind})}update(e,t){!e.quiet&&e.t>=this.nextAt&&e.freeze<=0&&!e.saccading&&(e.arousal<.7?this.trigger(e,"throat"):this.nextAt=e.t+1);let n=e.t-this.t0;if(n<0||n>3)return;let i=this.amp;if(this.kind==="throat"){let l=le(0,.12,n)*(1-le(.7,1.25,n));t.gorget+=l*.42*i,t.crest+=l*.38*i,t.addLift(.12,.14,l*.25*i),t.headShift.y+=l*.01;return}for(let l=0;l<8;l++){let c=n-l/7*.2;if(c<=0)continue;let h=le(0,.13,c),u=1-le(.62,1.5,c),d=c>.62?.14*Math.sin((c-.62)*13)*Math.exp(-(c-.62)*3.5):0;t.lift[l]+=i*(h*u+d)*he(.75,1,l/7)}t.crest+=i*.25*le(0,.1,n)*(1-le(.5,1.1,n));let s=le(.14,.24,n)*(1-le(.55,.85,n)),o=(n-.14)*14*Math.PI*2,a=Math.sin(o)*s;t.bodyRoll+=a*.05*i,t.bodyYaw+=Math.cos(o)*s*.035*i,t.tailYaw+=Math.sin(o-1.2)*s*.16*i,t.tailFan+=s*.55*i+le(0,.2,n)*(1-le(.6,1.4,n))*.25*i;for(let l of["L","R"])t.wing[l].lift+=(s*.11+Math.abs(a)*.05)*i+le(0,.2,n)*(1-le(.7,1.5,n))*.06*i,t.wing[l].droop+=s*.07*i;if(t.bodyShift.y+=s*.008,this.kind==="shake"){let l=le(.1,.2,n)*(1-le(.5,.75,n));t.headRoll+=Math.sin(o*1.15+.8)*l*.3*i,t.headYaw+=Math.cos(o*1.15)*l*.16*i,t.nict+=l,t.lidLower+=l*.6,t.headStabil-=l*.5}}};var _h=class{name="tail";pitch=new kn(6.5,.28);fan=new kn(4.5,.5);yaw=new kn(5,.4);nextAt;pumps=0;pumpAt=0;constructor(e){let[t,n]=e.species.behaviour.tailEvery;this.nextAt=Ae(e.rng,t*.4,n*.5),e.on("startle",i=>{this.pitch.kick(-5*i.strength),this.fan.kick(14*i.strength)}),e.on("saccade",i=>{i.amp>.9&&this.yaw.kick(-i.dyaw*.5)})}flick(e,t=1){this.pitch.kick(-Ae(e.rng,3,5.5)*t),this.fan.kick(Ae(e.rng,5,11)*t),this.yaw.kick(Ae(e.rng,-1.5,1.5)*t)}update(e,t){if(!e.quiet&&e.t>=this.nextAt&&e.freeze<=0){let[n,i]=e.species.behaviour.tailEvery;this.nextAt=e.t+Ae(e.rng,n,i),this.pumps=e.rng()<.4?1+Math.floor(e.rng()*2):0,this.pumpAt=e.t+.16,this.flick(e)}this.pumps>0&&e.t>=this.pumpAt&&(this.pumps--,this.pumpAt=e.t+Ae(e.rng,.13,.2),this.flick(e,.7)),t.tailPitch+=this.pitch.step(0,e.dt),t.tailFan+=Math.max(this.fan.step(0,e.dt),-.3),t.tailYaw+=this.yaw.step(0,e.dt)}};var wh=class{name="wings";t0=-100;nextAt;lead=1;amp=1;constructor(e){let[t,n]=e.species.behaviour.wingEvery;this.nextAt=Ae(e.rng,t*.5,n*.6)}shuffle(e){this.t0=e.t,this.lead=e.rng()<.5?1:-1,this.amp=Ae(e.rng,.7,1.2);let[t,n]=e.species.behaviour.wingEvery;this.nextAt=e.t+Ae(e.rng,t,n)}update(e,t){!e.quiet&&e.t>=this.nextAt&&e.freeze<=0&&this.shuffle(e);let n=e.t-this.t0;if(n<0||n>1.2)return;for(let s of["L","R"]){let o=n-((s==="L"?1:-1)*this.lead>0?0:.07);if(o<=0)continue;let a=le(0,.07,o)*(1-le(.22,.6,o)),l=Math.sin(o*12*Math.PI*2)*le(.05,.1,o)*(1-le(.2,.42,o));t.wing[s].lift+=(a*.2+l*.06)*this.amp,t.wing[s].droop+=a*.1*this.amp}let i=le(0,.08,n)*(1-le(.15,.5,n));t.bodyShift.y+=i*.006,t.addLift(.5,.25,i*.12)}};var Mh=class{constructor(e){this.mind=e}name="startle";crouch=new kn(4.2,.42);t0=-100;strength=0;fire(e){let t=this.mind;this.strength=e,this.t0=t.t,t.arousal=Math.max(t.arousal,.6+.4*e),t.freeze=.45+t.rng()*.55,this.crouch.kick(-.9*e),t.emit("startle",{strength:e})}update(e,t){let n=this.crouch.step(0,e.dt);t.bodyShift.y+=n,t.bodyPitch+=-n*2.2,t.headShift.y+=n*.6;let i=e.t-this.t0;if(i<0||i>8)return;let s=this.strength,o=Math.exp(-i/1.6)*Math.min(i/.05,1);t.fluff-=.13*o*s;let a=Math.min(1,2*o*s);t.headShift.y-=Math.max(0,t.headShift.y-.009)*a,t.headStabil*=1-.7*a;let l=Math.exp(-i/.09)*Math.min(i/.03,1);t.wing.L.lift+=l*.42*s,t.wing.R.lift+=l*.42*s,t.lidUpper-=.2*o,t.lidLower-=.2*o}};var $0=r=>r*r*r*(10+r*(-15+6*r)),Sh=.06,Eh=class{constructor(e,t,n,i,s,o=null){this.mind=e;this.solver=t;this.headRest=n;this.pick=i;this.swallowed=s;this.hop=o;e.on("startle",()=>{this.carried>=0&&this.swallowed(this.carried),this.carried=-1,this.release(this.mind,"idle"),this.readyAt=this.mind.t+1.5})}name="forage";reachOut=.3;reachIn=.2;catchRadius=.05;state="idle";id=-1;t0=0;dur=.15;decideAt=0;watchUntil=0;readyAt=0;retried=!1;ignore=new Map;target=new b;w=0;wFrom=0;lean=0;yaw=0;rel=new b;focus=new b;licks=3;carried=-1;hopAt=0;moved=new b;seed(e){return e.food.find(t=>t.id===this.id)}slideFor(e){let t=this.rel.copy(e).sub(this.headRest),n=t.length(),i=Math.atan2(t.x,t.z),s=Math.asin(ze(t.y/Math.max(n,1e-6),-1,1));if(Math.abs(i)>2||s<-.95||s>1.3||e.y<-.12)return null;let o=n-this.solver.billReach;return o>this.reachOut||o<-this.reachIn?null:o}inView(e){let t=this.rel.copy(e).sub(this.headRest);return Math.abs(Math.atan2(t.x,t.z))<2.2&&t.length()<2.2&&e.y>-.9}release(e,t){this.state=t,this.t0=e.t,this.wFrom=this.w,t==="idle"&&(e.focus=null,e.gazeLock=!1,this.id=-1)}begin(e,t,n){this.state=t,this.t0=e.t,this.dur=n,this.wFrom=this.w}update(e,t){let n=e.t,i=ze((n-this.t0)/this.dur,0,1);for(let[o,a]of this.ignore)a<=n&&this.ignore.delete(o);let s=this.seed(e);switch(e.eating=this.state!=="idle"&&this.state!=="watch",this.state){case"idle":{if(this.w=un(this.w,0,22,e.dt),n<this.readyAt)break;let o=null,a=1/0;for(let l of e.food){if(!this.inView(l.pos)||(this.ignore.get(l.id)??0)>n&&this.slideFor(l.pos)===null||l.vel.lengthSq()<Sh*Sh&&this.slideFor(l.pos)===null)continue;let c=l.pos.distanceTo(this.headRest)-(this.slideFor(l.pos)!==null?1:0);c<a&&(a=c,o=l)}o&&(this.id=o.id,this.state="watch",this.decideAt=0,this.watchUntil=n+Ae(e.rng,.7,1.5),e.focus=this.focus.copy(o.pos),e.focusId++,e.excite(.25));break}case"watch":{if(this.w=un(this.w,0,22,e.dt),!s||!this.inView(s.pos)){this.release(e,"idle");break}if(e.focus=this.focus.copy(s.pos),this.hop?.busy)break;if(this.slideFor(s.pos)===null){if(this.decideAt=0,this.hop&&e.freeze<=0&&(this.hopAt||(this.hopAt=n+Ae(e.rng,.45,1.1)),n>=this.hopAt)){let o=s.pos,a=this.hop.spotFor(l=>this.slideFor(this.moved.copy(o).sub(l))!==null);if(this.hopAt=n+Ae(e.rng,.5,.9),a!==null&&this.hop.go(e,a)){this.watchUntil=Math.max(this.watchUntil,n+3);break}}s.vel.lengthSq()<Sh*Sh&&(this.watchUntil=Math.min(this.watchUntil,n+.25)),n>this.watchUntil&&(this.ignore.set(s.id,n+Ae(e.rng,25,45)),this.release(e,"idle"),this.readyAt=n+Ae(e.rng,.3,1));break}this.hopAt=0,this.decideAt||(this.decideAt=n+Ae(e.rng,.35,1.1)),n>=this.decideAt&&!e.saccading&&e.freeze<=0&&(e.gazeLock=!0,this.retried=!1,this.begin(e,"windup",Ae(e.rng,.09,.13)),e.emit("strike",{id:s.id}));break}case"windup":{if(!s){this.release(e,"idle");break}let o=Math.sin(i*Math.PI*.5);if(this.rel.copy(s.pos).sub(this.headRest).normalize(),t.headShift.addScaledVector(this.rel,-.03*o),t.bodyShift.y-=.006*o,i>=1){let a=this.slideFor(s.pos)??0;this.lean=a,this.yaw=Math.atan2(s.pos.x-this.headRest.x,s.pos.z-this.headRest.z),this.begin(e,"strike",ze(.13+Math.abs(a)*.2,.12,.2))}break}case"strike":{if(!s){this.begin(e,"retract",.2);break}this.target.copy(s.pos).addScaledVector(s.vel,(1-i)*this.dur),this.w=this.wFrom+(1-this.wFrom)*(1-Math.pow(1-i,3)),t.jaw+=le(.2,.7,i)*(1-le(.92,1,i)*.88)*.95,i>=1&&(this.solver.tip.distanceTo(s.pos)<this.catchRadius?(this.pick(s.id),this.carried=s.id,e.excite(.1),this.begin(e,"hold",Ae(e.rng,.06,.1))):!this.retried&&this.slideFor(s.pos)!==null?(this.retried=!0,this.begin(e,"strike",.1)):(this.ignore.set(s.id,n+Ae(e.rng,3,5)),this.begin(e,"retract",.22)));break}case"hold":this.w=1,t.jaw+=.1,i>=1&&(e.focus=null,this.licks=2,this.begin(e,"eat",this.licks*.13+.04));break;case"retract":this.w=this.wFrom*(1-$0(i)),i>=1&&(this.release(e,"idle"),this.readyAt=n+Ae(e.rng,.3,.9));break;case"eat":{this.w=this.wFrom*(1-$0(ze((n-this.t0)/.2,0,1)));let o=ze((n-this.t0)/(this.dur-.04)*this.licks,0,this.licks),a=Math.min(Math.floor(o),this.licks-1),l=o>=this.licks?1:o-a,c=1-a/this.licks,h=1-(a+1)/this.licks,u=Math.sin(Math.PI*le(0,.55,l));t.tongueOut+=ze((c-.72)/.65*u+.04*u,0,1),t.carryAt=he(c,h+.04,le(.35,1,l)),t.jaw+=.12+.3*Math.sin(Math.PI*le(0,.7,l))-.08*le(.75,1,l),t.headPitch+=.03*Math.sin(Math.PI*l),i>=1&&this.begin(e,"swallow",Ae(e.rng,.36,.44));break}case"swallow":{this.w=0,t.carryAt=.04;let o=Math.sin(Math.PI*le(0,.55,i))*.26;t.headPitch+=o,t.headShift.y+=o*.03,t.jaw+=Math.sin(Math.PI*le(.1,.5,i))*.45;let a=Math.sin(Math.PI*le(.35,.95,i));t.gorget+=a*.16,t.addLift(.2,.12,a*.12),i>.18&&this.carried>=0&&(this.swallowed(this.carried),e.emit("ate",{id:this.carried}),this.carried=-1),i>=1&&(this.release(e,"idle"),this.readyAt=n+Ae(e.rng,.4,1.3));break}}this.w>.001&&(t.reachTarget.copy(this.target),t.reachWeight=this.w,t.bodyPitch+=this.w*ze(this.lean*.75,-.16,.24),t.bodyYaw+=this.w*this.yaw*.14,t.bodyShift.y-=this.w*.008,t.headStabil*=1-this.w)}};var Th=class{name="mouth";lickEvery=[14,36];singEvery=[30,80];blocked=()=>!1;flicks=[];nextLick;singFrom=-10;singFor=0;bursts=[];nextSing;pump=0;constructor(e){this.nextLick=Ae(e.rng,5,14),this.nextSing=Ae(e.rng,14,34),e.on("ate",()=>{e.rng()<.7&&(this.nextLick=e.t+Ae(e.rng,.25,.6))}),e.on("startle",()=>{this.singFor=0,this.flicks.length=0,this.nextLick=e.t+Ae(e.rng,8,16),this.nextSing=Math.max(this.nextSing,e.t+Ae(e.rng,12,30))})}lick(e,t=Ae(e.rng,.56,.68),n=e.rng()<.45?1:e.rng()<.6?2:3){this.flicks.length=0;let i=e.t;for(let s=0;s<n;s++)this.flicks.push({at:i,amp:s===0?t:t*Ae(e.rng,.8,1.05)}),i+=Ae(e.rng,.21,.3);this.nextLick=e.t+Ae(e.rng,this.lickEvery[0],this.lickEvery[1])}sing(e,t=1.6){this.singFrom=e.t,this.bursts.length=0;let n=.06;for(;n<t-.2||this.bursts.length===0;){let s=3+Math.floor(e.rng()*3),o=Ae(e.rng,13,16.5);this.bursts.push({at:n,notes:s,hz:o,amp:Ae(e.rng,.26,.4)}),n+=s/o+(e.rng()<.25?Ae(e.rng,.32,.5):Ae(e.rng,.1,.22))}let i=this.bursts[this.bursts.length-1];this.singFor=i.at+i.notes/i.hz+.25,this.nextSing=e.t+this.singFor+Ae(e.rng,this.singEvery[0],this.singEvery[1]),this.flicks.length=0,this.nextLick=Math.max(this.nextLick,e.t+this.singFor+Ae(e.rng,1.5,5))}get singing(){return this.singFor>0}update(e,t){!e.quiet&&!e.gazeLock&&!e.focus&&!e.eating&&e.freeze<=0&&!this.blocked()&&e.t>=this.nextLick&&e.arousal<.6&&!this.singing&&this.lick(e);let i=0;for(let h of this.flicks){let u=(e.t-h.at)/.19;u>=0&&u<=1&&(i=Math.max(i,h.amp*Math.sin(Math.PI*Math.pow(le(0,1,u),.8))))}this.flicks.length&&e.t>this.flicks[this.flicks.length-1].at+.2&&(this.flicks.length=0),i>0&&(t.tongueOut+=Math.min(i,.7),t.tongueCurl+=.16*le(.3,.6,i),t.jaw+=.02*le(0,.3,i));let s=0,o=0,a=0,l=e.t-this.singFrom;if(this.singFor>0)if(l>this.singFor||this.blocked())this.singFor=0;else for(let h of this.bursts){let u=l-h.at,d=h.notes/h.hz;u<0||u>d||(s=le(0,.03,u)*(1-le(d-.03,d,u)),o=.5-.5*Math.cos(u*h.hz*Math.PI*2),a=h.amp)}this.pump=un(this.pump,s,s>this.pump?30:11,e.dt);let c=this.pump;c<.002&&s===0||(t.jaw+=s*a*(.1+.9*o),t.gorget+=c*.2+s*o*.05,t.addLift(.2,.07,c*.16),t.crest-=c*.14,t.addLift(0,.07,-c*.14),t.addLift(.4,.09,-c*.3),t.breath-=c*.7,t.headPitch+=c*.035+s*o*.012,t.headShift.y-=c*.004,t.headShift.z-=c*.003,t.tailPitch-=c*.03)}};var Ah=()=>({point:new b,up:new b(0,1,0),tangent:new b(1,0,0),radius:.0405}),Rh=class{constructor(e,t){this.mind=e;this.ground=t;e.on("startle",n=>{if(this.hold||this.phase!=="stand"||e.eating||e.rng()>.55*n.strength)return;let i=Ae(e.rng,.1,.2)*(e.rng()<.5?-1:1),s=this.clampX(this.x+i);Math.abs(s-this.x)>.06&&this.go(e,s,.05)})}name="hop";maxHop=.35;homeAfter=[14,30];home=0;hold=!1;x=0;phase="stand";t0=0;dur=.1;x0=0;x1=0;apex=.05;from=Ah();to=Ah();here=Ah();tmp=Ah();legs=new kn(5.5,.4);lag=new b;anchor=new b;off=new b;slope=0;scale=1;placed=!1;homeAt=20;lastFood=0;get supportX(){return this.phase==="air"&&this.mind.t-this.t0>=this.dur/2?this.x1:this.x}get busy(){return this.phase!=="stand"}clampX(e){return ze(e,this.ground.range[0],this.ground.range[1])}frame(e,t){return(this.ground.at?.(e,t)??null)||(t.point.set(e,this.ground.root.position.y,this.ground.root.position.z),t.up.set(0,1,0),t.tangent.set(1,0,0),t.radius=this.ground.restRadius),t}reseat(){this.placed=!1}spotFor(e){if(!this.ground.at)return null;let t=this.ground.range[1]-this.ground.range[0];for(let n=.1;n<=t+1e-6;n+=.05)for(let i of[1,-1]){let s=this.x+i*n;if(s<this.ground.range[0]||s>this.ground.range[1])continue;let o=this.ground.at(s,this.tmp);if(o&&e(this.off.copy(o.point).sub(this.here.point)))return this.x+i*Math.min(n,this.maxHop)}return null}place(e,t){return this.x=this.clampX(e),this.frame(this.x,this.here),this.slope=Math.atan2(this.here.tangent.y,this.here.tangent.x),this.scale=this.here.radius/this.ground.restRadius,t.copy(this.here.point),this.x}landed(){this.legs.kick(-1.1),this.follow()}follow(){this.anchor.copy(this.ground.root.position)}go(e,t,n=Ae(e.rng,.07,.11)){if(this.hold||this.phase!=="stand"||(t=this.clampX(ze(t,this.x-this.maxHop,this.x+this.maxHop)),Math.abs(t-this.x)<.03))return!1;this.x0=this.x,this.x1=t,this.frame(this.x0,this.from),this.frame(this.x1,this.to);let i=this.from.point.distanceTo(this.to.point);return this.apex=ze(.035+i*.13,.04,.08),this.phase="crouch",this.t0=e.t,this.dur=n,e.excite(.15),!0}update(e,t){let n=this.ground.root;this.placed||(this.placed=!0,this.x=this.clampX(n.position.x),this.frame(this.x,this.here),n.position.copy(this.here.point),this.anchor.copy(n.position),this.slope=Math.atan2(this.here.tangent.y,this.here.tangent.x),this.scale=this.here.radius/this.ground.restRadius);let i=e.t,s=ze((i-this.t0)/this.dur,0,1),o=1;switch(e.food.length&&(this.lastFood=i),this.phase==="stand"&&!this.hold&&this.homeAfter[1]>0&&!e.quiet&&!e.eating&&e.freeze<=0&&Math.abs(this.x-this.home)>.12&&i-this.lastFood>4&&i>this.homeAt&&(this.go(e,this.home+(this.x-this.home)*.3),this.homeAt=i+Ae(e.rng,this.homeAfter[0],this.homeAfter[1])),this.phase){case"crouch":{let l=Math.sin(s*Math.PI*.5);t.bodyShift.y-=.022*l,t.bodyPitch+=.07*l,t.wing.L.lift+=.1*l,t.wing.R.lift+=.1*l,s>=1&&(e.emit("perch",{x:this.x0,push:.45,on:!1,side:0}),this.phase="air",this.t0=i,this.dur=ze(.12+this.from.point.distanceTo(this.to.point)*.38,.12,.25));break}case"air":{n.position.copy(this.from.point).lerp(this.to.point,s),n.position.y+=4*this.apex*s*(1-s),this.slope=he(Math.atan2(this.from.tangent.y,this.from.tangent.x),Math.atan2(this.to.tangent.y,this.to.tangent.x),s),this.scale=he(this.from.radius,this.to.radius,s)/this.ground.restRadius;let l=Math.sin(Math.PI*s);o=1-le(0,.2,s)*(1-le(.75,1,s)),t.bodyShift.y+=.014*(1-s)-.012*l+.008*le(.7,1,s),t.bodyPitch+=.07*(1-s)-.04*l;let c=Math.sign(this.x1-this.x0);t.bodyRoll+=-c*.07*l,t.wing.L.lift+=.1+.3*l,t.wing.R.lift+=.1+.3*l,t.wing.L.droop+=.12*l,t.wing.R.droop+=.12*l,t.tailFan+=.5*l,t.tailPitch+=.12*l,t.fluff-=.05*l,s>=1&&(this.x=this.x1,this.frame(this.x,this.here),n.position.copy(this.here.point),this.phase="land",this.t0=i,this.dur=.28,this.legs.kick(-.75),e.emit("perch",{x:this.x1,push:.55,on:!0,side:0}));break}case"land":{let l=1-le(0,1,s);t.wing.L.lift+=.1*l,t.wing.R.lift+=.1*l,t.tailFan+=.3*l,t.tailPitch-=.1*Math.sin(Math.PI*s)*.8,t.addLift(.55,.3,.14*Math.sin(Math.PI*le(0,.8,s))),s>=1&&(this.phase="stand");break}default:break}let a=this.legs.step(0,e.dt);t.bodyShift.y+=a,t.bodyPitch+=-a*1.6,this.anchor.x=un(this.anchor.x,n.position.x,this.phase==="air"?9:16,e.dt),this.anchor.y=un(this.anchor.y,n.position.y,this.phase==="air"?9:16,e.dt),this.anchor.z=un(this.anchor.z,n.position.z,16,e.dt),this.lag.copy(this.anchor).sub(n.position).clampLength(0,.16),t.headShift.add(this.lag),t.feetSlope=this.slope,t.feetScale=this.scale,t.grip=o,t.bodyRoll+=this.slope*.12}};var Ch=class{constructor(e,t,n,i,s,o){this.mind=e;this.rig=t;this.root=n;this.hop=i;this.ruffle=s;this.tail=o;this.nextAt=Ae(e.rng,this.every[0],this.every[1])}name="flee";awayFor=[2,5];every=[70,200];phase="idle";t0=0;dur=.4;side=1;from=new b;out=new b;hover=new b;landAt=new b;far=new b;landX=0;nextAt;get wingLead(){return this.phase==="ready"?this.mind.t-this.t0-this.dur:0}get wingLanding(){return this.phase==="land"?this.mind.t-this.t0:0}get coasting(){return this.gone&&this.t0+this.dur-this.mind.t>.24}pushOff=new b;launchSlope=1.8;get lateral(){if(this.phase==="ready")return this.side*le(-.15,-.035,this.wingLead);let e=(this.mind.t-this.t0)/this.dur;return this.phase==="takeoff"?this.side*(1-le(.12,.68,e)):this.phase==="approach"?-this.side*(1-le(.1,.82,e)):0}get freedom(){return this.phase==="brake"?1-le(.79,1,(this.mind.t-this.t0)/this.dur):this.phase==="takeoff"||this.phase==="approach"?1:0}shakeAt=-1;get active(){return this.phase!=="idle"}get perched(){return this.phase==="idle"||this.phase==="ready"||this.phase==="land"}get gone(){return this.phase==="away"}start(){let e=this.mind;return this.active||this.hop.busy?!1:(this.hop.hold=!0,e.emit("startle",{strength:1}),e.arousal=1,e.freeze=0,this.phase="ready",this.t0=e.t,this.dur=Ae(e.rng,.3,.48),this.side=this.escapeSide||(e.rng()<.5?1:-1),this.nextAt=e.t+Ae(e.rng,this.every[0],this.every[1]),!0)}go(e,t){this.phase=e,this.t0=this.mind.t,this.dur=t}update(e,t){if(this.phase==="idle"&&(this.shakeAt>0&&e.t>=this.shakeAt&&(this.shakeAt=-1,this.ruffle.trigger(e,"shake",.7)),this.phase==="idle"))return;let n=this.root,i=ze((e.t-this.t0)/this.dur,0,1);switch(e.gazeLock=this.phase!=="land",this.phase){case"ready":{let s=Math.sin(i*Math.PI*.5);t.bodyShift.y-=.04*s,t.bodyShift.z+=.02*s,t.bodyPitch+=.34*s,t.headShift.y-=.012*s,t.fluff-=.12*s,t.tailFan+=.35*s,t.tailPitch-=.12*s,t.grip=1-le(-.035,0,this.wingLead),i>=1&&(this.from.copy(n.position),this.out.set(this.side*.55,1,.12).normalize(),e.emit("perch",{x:this.from.x,push:1,on:!1,side:.4}),this.go("takeoff",.27),this.pushOff.copy(this.out).multiplyScalar(this.launchSlope/this.dur));break}case"takeoff":{n.position.copy(this.from).addScaledVector(this.out,this.launchSlope*i+4.4*i*i),t.grip=0;let s=le(0,.3,i);t.bodyShift.y+=he(-.04,.03,s),t.bodyShift.z+=.02*(1-s),t.headShift.y-=.012*(1-s),t.bodyPitch+=he(.34,.1,le(0,.6,i)),t.bodyRoll+=-this.side*.25*i,t.tailFan+=he(.35,.8,s),t.tailPitch-=he(.12,.25,s),t.fluff-=.14,i>=1&&(n.visible=!1,this.go("away",Ae(e.rng,this.awayFor[0],this.awayFor[1])));break}case"away":if(t.grip=0,i>=1)this.landX=this.hop.home+Ae(e.rng,-.12,.12),this.landX=this.hop.place(this.landX,this.landAt),this.hover.copy(this.landAt),this.hover.y+=.2,this.far.copy(this.hover).add(new b(-this.side*Ae(e.rng,3.2,4.4),Ae(e.rng,1.8,3),Ae(e.rng,-1.2,-.3))),this.go("approach",Ae(e.rng,.42,.55)),i=0;else break;case"approach":{let s=1-Math.pow(1-i,2.35);n.position.copy(this.far).lerp(this.hover,s),t.grip=0,t.bodyPitch+=he(.5,-.32,le(.35,1,i)),t.bodyRoll+=this.side*.3*(1-s),t.tailFan+=he(.3,1,le(.4,1,i)),t.tailPitch-=.3*le(.4,1,i),t.fluff-=.1,n.visible=!0,i>=1&&this.go("brake",Ae(e.rng,.45,.62));break}case"brake":{let s=le(.45,.98,i);n.position.copy(this.hover).lerp(this.landAt,s),t.grip=le(.8,1,i)*.5,t.bodyPitch-=he(.32,.05,s),t.bodyShift.y+=.02*(1-s),t.tailFan+=1,t.tailPitch-=he(.3,.1,s),i>=1&&(n.position.copy(this.landAt),this.hop.landed(),e.emit("perch",{x:this.landAt.x,push:.85,on:!0,side:Ae(e.rng,-1,1)}),this.tail.flick(e,1.2),this.go("land",.5));break}case"land":{n.position.copy(this.landAt),t.grip=.5+.5*le(0,.25,i),t.tailFan+=.8*(1-le(0,.8,i)),i>=1&&(this.phase="idle",this.hop.hold=!1,e.gazeLock=!1,this.shakeAt=e.t+Ae(e.rng,.25,.6),e.freeze=.3);break}default:break}this.hop.follow()}dispose(){}};var J0=[[.633,-1.15],[.648,-1.065],[.619,-1.2]];function j0(r,e,t){return r.set(e.x-.275*t,e.y-.748,e.z-.144).normalize()}function Ph(r,e){r.groomTurn=e,r.crest*=1-.85*e,r.addLift(.32,.15,-.08*e)}var aM=J0,Ih=class{constructor(e,t,n){this.billReach=n;this.nextAt=Ae(e.rng,this.every[0]*.6,this.every[1]*.7);let i={p:new b,n:new b,t:new b};for(let s of["L","R"])for(let[o,a]of aM){let l=t.loft.wingAt(o,a,Tn(s));t.loft.surface(l.s,l.ang,i),this.spots[s].push(i.p.clone().addScaledVector(i.n,this.tipOff))}this.coord=t.loft.bodyCoord(3.4),this.hips=t.rest.hips.worldPos.clone(),this.headRest=t.rest.head.worldPos.clone(),e.on("startle",()=>{this.active&&(e.gazeLock=!1),this.active=!1})}name="preen";auto=!1;every=[22,55];blocked=()=>!1;onDone=null;active=!1;wingOut=.44;wingTwist=.42;billDir=new b(.12,-.86,-.5).normalize();billOut=new b(.3,-.92,.05).normalize();tipOff=.024;bodyYaw=.22;bodyRoll=.1;bodyPitch=.06;headRoll=1.33;t0=0;dur=4;side="L";nextAt;coord;hips;headRest;spots={L:[],R:[]};spot=new b;seed=0;tBreak=0;order=[0,1,2];q=new at;e=new Cn;d=new b;a=new b;b=new b;start(e,t){return this.active||this.blocked()||e.eating?!1:(this.active=!0,this.t0=e.t,this.dur=Ae(e.rng,4,5),this.side=t??(e.rng()<.5?"L":"R"),this.seed=e.rng()*100,this.tBreak=Ae(e.rng,.42,.58),this.order=e.rng()<.5?[0,1,2]:[2,0,1],this.spot.copy(this.spots[this.side][this.order[0]]),this.nextAt=e.t+this.dur+Ae(e.rng,this.every[0],this.every[1]),!0)}update(e,t){if(!this.active&&(this.auto&&!e.quiet&&e.t>=this.nextAt&&(e.arousal<.5&&e.freeze<=0&&!e.focus&&!e.saccading?this.start(e):this.nextAt=e.t+2),!this.active))return;let n=e.t-this.t0,i=this.dur;if(n>=i||this.blocked()){this.active=!1,e.gazeLock=!1,n>=i&&this.onDone?.(e);return}e.gazeLock=!0;let s=Tn(this.side),o=(L,A)=>le(L,A,n),a=i-1.3,l=o(0,.42)*(1-o(i-.6,i-.1)),c=o(.12,.7)*(1-o(i-.95,i-.25)),h=o(.22,.8)*(1-o(a+.2,a+.9)),u=o(.5,.95)*(1-o(a+.18,a+.65)),d=.95,f=he(d+.3,a,this.tBreak),p=o(d-.1,d+.22)*(1-o(a,a+.24));p*=1-.75*o(f-.16,f)*(1-o(f+.08,f+.3));let v=he(f,a,.55),g=this.order[n<f?0:n<v?1:2];this.spot.lerp(this.spots[this.side][g],1-Math.exp(-e.dt*(n<f+.3?14:7)));let m=le(.8,1,p),x=n*9.5*Math.PI*2+this.seed,w=le(-.15,.35,Math.sin(n*5.1+this.seed)+.6*Math.sin(n*2.3+this.seed*1.7)),y=Math.sin(x)*m*w,M=Math.sin(x*.5+1.3)*m*w,S=s*this.bodyYaw*c,_=s*this.bodyRoll*c,E=this.bodyPitch*c;t.bodyYaw+=S,t.bodyRoll+=_,t.bodyPitch+=E,t.bodyShift.x+=s*.012*c,t.tailYaw+=-s*.14*c,t.tailFan+=.12*c,this.e.set(t.bodyPitch,t.bodyYaw,t.bodyRoll,"YXZ"),this.q.setFromEuler(this.e);let N=L=>L.sub(this.hips).applyQuaternion(this.q).add(this.hips).add(t.bodyShift),P=t.wing[this.side];P.out+=l*this.wingOut+y*.012+.03*m*Math.sin(n*3.1+this.seed),P.twist+=l*this.wingTwist+M*.015,P.lift+=l*.05,t.wing[this.side==="L"?"R":"L"].lift+=.05*c;let D=this.d.copy(j0(this.billDir,this.spot,s)),C=this.a.copy(this.spot).addScaledVector(D,-this.billReach);this.b.copy(this.billOut),this.b.x*=s,D.lerp(this.b,1-p).normalize(),C.addScaledVector(D,this.billReach+y*.008);let I=(.04+.07*(.5+.5*Math.sin(x+.6)))*m*w;C.x+=s*.065*I,C.z+=M*.006,C.y+=M*.005,N(C),D.applyQuaternion(this.q),t.reachTarget.copy(C),t.reachDir.copy(D),t.reachPin=1,t.reachRoll=s*(this.headRoll+.05*M),t.reachWeight=u,t.headYaw=he(t.headYaw,s*100*Ne+t.bodyYaw,h),t.headPitch=he(t.headPitch,-52*Ne,h),t.headRoll=he(t.headRoll,s*.15,h);let T=this.b.copy(this.spot).addScaledVector(this.billDir,-this.billReach);N(T).sub(this.headRest),t.headShift.addScaledVector(T,h*.58),t.headStabil=he(t.headStabil,.3,h),t.jaw+=I,t.nict+=.16*m,t.lidLower+=.3*m,t.lidUpper+=.15*m,t.addLift(this.coord,.09,m*(.08+.04*Math.abs(y))),t.fluff+=.02*c,Ph(t,h)}};function Q0(r={}){let e=r.species??Ms,t=new zt;t.name="bird";let n=N0(e);t.add(n.rootBone);let i=H0(n),{material:s,uniforms:o}=q0(),a=new Un(i.contour,s);a.name="bird.contour";let l=new Un(i.flight,s);l.name="bird.flight";let c=new Un(i.fuzz,s);c.name="bird.fuzz",c.frustumCulled=!1,c.bind(n.skeleton,new $e),c.receiveShadow=!0;let h=Y0(o);for(let U of[a,l])U.customDepthMaterial=h,U.castShadow=!0,U.frustumCulled=!1,U.bind(n.skeleton,new $e),U.receiveShadow=!0;let u=Z0(n);t.add(a,l,c,...u.meshes);let d=new Ro,f=K0(n,o),p=new mh(e,r.seed??e.seed),v=new Mh(p),g={root:t,at:null,range:[0,0],restRadius:e.legs.perchRadius},m=new Rh(p,g),x=new Eh(p,f,n.rest.head.worldPos.clone(),U=>O.onPick?.(U),U=>O.onSwallow?.(U),m),w=new Th(p),y=new bh(p),M=new _h(p),S=new Ch(p,n,t,m,y,M),_=new wh(p),E=new Ih(p,n,f.billReach);w.blocked=()=>S.active||m.busy||E.active;let N=()=>w.blocked()||x.state!=="idle";E.blocked=()=>S.active||m.busy||p.eating||x.state!=="idle",E.onDone=U=>{_.shuffle(U),U.rng()<.5&&y.trigger(U,"puff",.35)};let P=[new gh(p),new vh,new yh(p),new xh(p),y,M,_,x,w,E,m,v,S],D=[],C=[],I=n.rest.head.worldPos.clone(),T=new b,L=new $e,A=null,O={root:t,species:e,rig:n,pose:d,mind:p,layers:P,layer:U=>{let k=P.find(W=>W.name===U);if(!k)throw new Error(`no layer ${U}`);return k},plumage:o,feathers:{contour:a,flight:l,fuzz:c},headPosition:U=>n.bones.head.getWorldPosition(U),onPose:null,flee:()=>S.start(),preen:U=>E.start(p,U),get preening(){return E.active},get fleeing(){return S.active},get away(){return S.gone},get perched(){return S.perched},sing:U=>!N()&&(w.sing(p,U),!0),get singing(){return w.singing},lick:(U,k)=>!N()&&(w.lick(p,U,k),!0),hopTo:U=>!N()&&m.go(p,U),hopBy:U=>O.hopTo(m.x+U),get busy(){return N()},ruffle:(U,k)=>y.trigger(p,U,k),update(U){t.updateWorldMatrix(!0,!1),L.copy(t.matrixWorld).invert(),p.attention=A?T.copy(A).applyMatrix4(L):null,p.food.length=0;for(let k=0;k<(S.active||E.active?0:D.length);k++){let W=C[k]??={id:0,pos:new b,vel:new b};W.id=D[k].id,W.pos.copy(D[k].position).applyMatrix4(L),W.vel.copy(D[k].velocity).transformDirection(L).multiplyScalar(D[k].velocity.length()),p.food.push(W)}p.step(U,I),d.reset();for(let k of P)k.update(p,d);O.onPose?.(d,p),f(d)},setAttention(U){A=U},setFood(U){D=U},setPerch(U,k){g.at=U,g.range=k,m.reseat()},onPick:null,onSwallow:null,billTip(U){return U.copy(f.carry).applyMatrix4(t.matrixWorld)},startle(U=1){S.active||(v.fire(Math.min(Math.max(U,0),1)),U>=.9&&!p.quiet&&p.rng()<.22&&S.start())},dispose(){i.contour.dispose(),i.flight.dispose(),i.fuzz.dispose(),s.dispose(),h.dispose(),S.dispose(),u.dispose(),n.skeleton.dispose(),V?.()}},V=lM(O);return O.update(0),O}function lM(r){if(typeof window>"u")return null;let e=new URLSearchParams(window.location.search);window.__bird=r;let t=p=>e.has(p)?Number(e.get(p)):null,n={front:[0,22,0],profile:[88,16,0],up:[10,40,8],back:[-110,10,0],three:[38,20,-4]},i=e.get("pose");i&&n[i]&&(r.mind.pinGaze=n[i]);let s=e.get("gaze");if(s){let[p=0,v=0,g=0]=s.split(",").map(Number);r.mind.pinGaze=[p,v,g]}if(e.has("quiet")&&(r.mind.quiet=!0),e.has("sing")){let p=r.onPose,v=1;r.onPose=(g,m)=>{p?.(g,m),m.t>v&&!r.singing&&r.sing(1.8)&&(v=m.t+4)}}let o=t("jaw"),a=t("tongue"),l=t("arousal"),c=t("fluff"),h=t("spread"),u=t("fan"),d=t("blink");if(l!==null||c!==null||h!==null||u!==null||d!==null||o!==null||a!==null){let p=r.onPose;r.onPose=(v,g)=>{p?.(v,g),o!==null&&(v.jaw=o),a!==null&&(v.tongueOut=a),l!==null&&(g.arousal=g.baseline=l),c!==null&&(v.fluff=c),h!==null&&(v.wing.L.spread=v.wing.R.spread=h),u!==null&&(v.tailFan=u),d!==null&&(v.nict=v.lidLower=v.lidUpper=d)}}e.has("nofuzz")&&r.root.traverse(p=>p.name==="bird.fuzz"&&(p.visible=!1)),e.has("noflash")&&(r.plumage.uFlash.value=r.plumage.uGlint.value=0),e.has("skin")&&r.root.traverse(p=>p.name.match(/contour|flight|fuzz/)&&(p.visible=!1)),e.has("wire")&&r.root.traverse(p=>{let v=p.material;p.name==="bird.skin"&&v&&(v.wireframe=!0,v.color.set(16777215),v.emissive.set(8947848))});let f=null;return e.has("bones")&&(f=new Ta(r.rig.rootBone),f.material.depthTest=!1,f.renderOrder=10,r.root.add(f)),()=>{f?.dispose()}}var cM=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`,hM=`
precision highp float;
varying vec3 vDir;
uniform float uTime;
uniform float uEnv;      // 1 when baking the env map: brighter top, no grain
uniform vec3 uBlobs[48];  // xyz dir
uniform vec2 uBlobR[48];  // radius, brightness
uniform float uBlobCos[48]; // cos(radius): outside it a disc adds nothing

float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float n = mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  return n;
}

void main() {
  vec3 d = normalize(vDir);
  // Large soft value structure: leaves and gaps, way out of focus.
  float n = noise(d * 2.2 + vec3(0.0, 0.0, uTime * 0.01)) * 0.6 + noise(d * 4.7 - 3.1) * 0.4;
  vec3 deep = vec3(0.050, 0.120, 0.055);
  vec3 mid  = vec3(0.130, 0.320, 0.125);
  vec3 lite = vec3(0.260, 0.480, 0.230);
  vec3 col = mix(deep, mid, smoothstep(0.25, 0.7, n));
  col = mix(col, lite, smoothstep(0.62, 0.9, n) * 0.6);
  // brighter canopy above, dark understory below
  float up = d.y;
  col *= mix(0.55, 1.15, smoothstep(-0.6, 0.7, up));
  // Bokeh discs
  for (int i = 0; i < 48; i++) {
    vec3 b = uBlobs[i];
    float cd = dot(d, b);
    if (cd < uBlobCos[i]) continue;
    float r = uBlobR[i].x;
    float a = acos(clamp(cd, -1.0, 1.0));
    float disc = 1.0 - smoothstep(r * 0.82, r, a);
    float rim = smoothstep(r * 0.6, r * 0.95, a) * disc;
    col += (lite * 0.5 + vec3(0.06, 0.08, 0.0)) * uBlobR[i].y * (disc * 0.35 + rim * 0.25);
  }
  if (uEnv > 0.5) {
    col *= 1.0 + 1.6 * smoothstep(0.2, 1.0, up);       // sky through the canopy
    col += vec3(0.5, 0.55, 0.45) * pow(max(up, 0.0), 6.0);
    // the light a bird actually gets is greyer than the bokeh it sits in:
    // half the saturation, so the plumage keeps its own plum and bronze
    col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 0.45);
  } else {
    // a hair of grain so the gradients don't band
    col += (hash(vec3(gl_FragCoord.xy, uTime)) - 0.5) / 255.0;
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function eg(){let r=tn(7),e=[],t=[];for(let s=0;s<48;s++){let o=(r()-.5)*Math.PI*2,a=(r()-.35)*1.2;e.push(new b(Math.sin(o)*Math.cos(a),Math.sin(a),-Math.cos(o)*Math.cos(a)).normalize()),t.push(new xe(.06+r()*.14,.15+r()*.6))}let n=new Xt({vertexShader:cM,fragmentShader:hM,uniforms:{uTime:{value:0},uEnv:{value:0},uBlobs:{value:e},uBlobR:{value:t},uBlobCos:{value:t.map(s=>Math.cos(s.x))}},side:Pn,depthWrite:!1}),i=new rt(new En(50,64,32),n);return i.frustumCulled=!1,i.renderOrder=1e3,{mesh:i,material:n}}var Qt=new Ui,Lh=new b,tg=new xe,ng=new xe,ig=new xe,Fh=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,i=e?e.count/3:t.count/3,s=new Float32Array(i);for(let l=0;l<i;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;e&&(h=e.getX(h),u=e.getX(u),d=e.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),Qt.a.fromBufferAttribute(t,h),Qt.b.fromBufferAttribute(t,u),Qt.c.fromBufferAttribute(t,d),c*=Qt.getArea(),s[l]=c}let o=new Float32Array(i),a=0;for(let l=0;l<i;l++)a+=s[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,i){let s=this._sampleFaceIndex();return this._sampleFace(s,e,t,n,i)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,i=t.length-1,s=-1;for(;n<=i;){let o=Math.ceil((n+i)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?i=o-1:n=o+1}return s}_sampleFace(e,t,n,i,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),Qt.a.fromBufferAttribute(this.positionAttribute,c),Qt.b.fromBufferAttribute(this.positionAttribute,h),Qt.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Qt.a.fromBufferAttribute(this.normalAttribute,c),Qt.b.fromBufferAttribute(this.normalAttribute,h),Qt.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)).normalize()):Qt.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(Qt.a.fromBufferAttribute(this.colorAttribute,c),Qt.b.fromBufferAttribute(this.colorAttribute,h),Qt.c.fromBufferAttribute(this.colorAttribute,u),Lh.set(0,0,0).addScaledVector(Qt.a,o).addScaledVector(Qt.b,a).addScaledVector(Qt.c,1-(o+a)),i.r=Lh.x,i.g=Lh.y,i.b=Lh.z),s!==void 0&&this.uvAttribute!==void 0&&(tg.fromBufferAttribute(this.uvAttribute,c),ng.fromBufferAttribute(this.uvAttribute,h),ig.fromBufferAttribute(this.uvAttribute,u),s.set(0,0).addScaledVector(tg,o).addScaledVector(ng,a).addScaledVector(ig,1-(o+a))),this}};function rd(r,e){if(e===Sf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===wo||e===Na){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===wo)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function rg(r){let e=new Map,t=new Map,n=r.clone();return sg(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function sg(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)sg(r.children[n],e.children[n],t)}var Nh=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ud(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Dh(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dh(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ed(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=mr.extractUrlBase(e);o=mr.resolveURL(c,this.path)}else o=mr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new fo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===hg){try{o[At.KHR_BINARY_GLTF]=new Td(e)}catch(u){i&&i(u);return}s=JSON.parse(o[At.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case At.KHR_MATERIALS_UNLIT:o[u]=new cd;break;case At.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ad(s,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:o[u]=new Rd;break;case At.KHR_MESH_QUANTIZATION:o[u]=new Cd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function uM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function en(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ma(h),c.distance=u;break;case"spot":c=new wa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},cd=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,t,n){let i=[];e.color=new ye(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Yt))}return Promise.all(i)}},hd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ud=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(s,s)}return Promise.all(i)}},fd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},dd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},md=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},gd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},vd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(s[0],s[1],s[2],Rn),Promise.all(i)}},yd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(s[0],s[1],s[2],Rn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},_d=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},wd=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Md=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Sd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ed=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let v=new $e,g=new b,m=new at,x=new b(1,1,1),w=new na(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),w.setMatrixAt(M,v.compose(g,m,x));let y=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];w.instanceColor=new cr(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(y===null){let _=w.geometry;y=new dt,y.name=_.name;for(let E in _.attributes)y.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)y.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)y.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),w.geometry=y}let S=l[M];y.setAttribute(M,new cr(S.array,S.itemSize,S.normalized))}Kt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},hg="glTF",Xa=12,og={JSON:1313821514,BIN:5130562},Td=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xa,s=new DataView(e,Xa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===og.JSON){let c=new Uint8Array(e,Xa+o,a);this.content=n.decode(c)}else if(l===og.BIN){let c=Xa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Id[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Id[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Co[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let v=f.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}u(f)},a,c,Rn,d)})})}},Rd=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cd=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},Uh=class extends zi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,v=p-c,g=-2*f+3*d,m=f-d,x=1-g,w=m-d+u;for(let y=0;y!==a;y++){let M=o[v+y+a],S=o[v+y+l]*h,_=o[p+y+a],E=o[p+y]*h;s[y]=x*M+w*S+g*_+m*E}return s}},fM=new at,Pd=class extends Uh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return fM.fromArray(s).normalize().toArray(s),s}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ag={9728:Zt,9729:yn,9984:dc,9985:xo,9986:bs,9987:pi},lg={33071:ui,33648:Zs,10497:kr},sd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dM={CUBICSPLINE:void 0,LINEAR:os,STEP:ss},od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),r.DefaultMaterial}function Ts(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mM(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function gM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vM(r){let e,t=r.extensions&&r.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ad(t.attributes):e=r.indices+":"+ad(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ad(r.targets[n]);return e}function ad(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ld(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xM=new $e,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ts(s,a,i),Yi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(mr.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=sd[i.type],a=Co[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xt(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=sd[i.type],c=Co[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,g;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,w=t.cache.get(x);w||(v=new c(a,m*f,i.count*f/h),w=new to(v,f/h),t.cache.add(x,w)),g=new no(w,l,d%f/h,p)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),g=new xt(v,l,p);if(i.sparse!==void 0){let m=sd.SCALAR,x=Co[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new x(o[1],w,i.sparse.count*m),S=new c(o[2],y,i.sparse.count*l);a!==null&&(g=new xt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,E=M.length;_<E;_++){let N=M[_];if(g.setX(N,S[_*l]),l>=2&&g.setY(N,S[_*l+1]),l>=3&&g.setZ(N,S[_*l+2]),l>=4&&g.setW(N,S[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=ag[d.magFilter]||yn,h.minFilter=ag[d.minFilter]||pi,h.wrapS=lg[d.wrapS]||kr,h.wrapT=lg[d.wrapT]||kr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==yn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let m=new cn(g);m.needsUpdate=!0,f(m)}),t.load(mr.resolveURL(d,s.path),v,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Yi(d,o),d.userData.mimeType=o.mimeType||yM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[At.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ro,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ai,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){let u=i[At.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Rn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Lt);let h=s.alphaMode||od.OPAQUE;if(h===od.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===od.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==hn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new xe(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==hn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==hn){let u=s.emissiveFactor;a.emissive=new ye().setRGB(u[0],u[1],u[2],Rn)}return s.emissiveTexture!==void 0&&o!==hn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Yt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Yi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ts(i,u,s),u})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=vM(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=cg(new dt,c,t),c.mode===vi.TRIANGLE_STRIP?d=d.then(f=>rd(f,Na)):c.mode===vi.TRIANGLE_FAN&&(d=d.then(f=>rd(f,wo))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?pM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let v=h[f],g=o[f],m,x=c[f];if(g.mode===vi.TRIANGLES||g.mode===vi.TRIANGLE_STRIP||g.mode===vi.TRIANGLE_FAN||g.mode===void 0){let w=s.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&y?new Un(v,x):new rt(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===vi.LINES)m=new Ri(v,x);else if(g.mode===vi.LINE_STRIP)m=new hs(v,x);else if(g.mode===vi.LINE_LOOP)m=new ia(v,x);else if(g.mode===vi.POINTS)m=new ti(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Yi(m,s),g.extensions&&Ts(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ts(i,u[0],s),u[0];let d=new zt;s.extensions&&Ts(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(ut.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new $e;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new cs(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],v=u[3],g=u[4],m=[];for(let w=0,y=d.length;w<y;w++){let M=d[w],S=f[w],_=p[w],E=v[w],N=g[w];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let P=n._createAnimationTracks(M,S,_,E,N);if(P)for(let D=0;D<P.length;D++)m.push(P[D])}let x=new ya(s,void 0,m);return Yi(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,xM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new b().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Hr:c.length>1?h=new zt:c.length===1?h=c[0]:h=new Kt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Yi(h,s),s.extensions&&Ts(n,h,s),s.matrix!==void 0){let u=new $e;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new zt;n.name&&(s.name=i.createUniqueName(n.name)),Yi(s,n),n.extensions&&Ts(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(rg(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof qn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Yr[s.path]===Yr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Yr[s.path]){case Yr.weights:h=ur;break;case Yr.rotation:h=fr;break;case Yr.translation:case Yr.scale:h=Xr;break;default:switch(n.itemSize){case 1:h=ur;break;case 2:case 3:default:h=Xr;break}break}let u=i.interpolation!==void 0?dM[i.interpolation]:os,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let v=new h(l[f]+"."+Yr[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ld(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof fr?Pd:Uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bM(r,e,t){let n=e.attributes,i=new Hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new b(l[0],l[1],l[2]),new b(c[0],c[1],c[2])),a.normalized){let h=Ld(Co[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new b,l=new b;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let v=Ld(Co[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Sn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function cg(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Id[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Tt.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),Yi(r,e),bM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?mM(r,e.targets,t):r})}var Nd=matchMedia("(pointer: coarse)").matches;var _M=Ms.legs.perchRadius,$t=.2;function wM(r){return _M*Math.min(1-.18*r,2.2)}var Dd=[$t-.45,$t+.45];function dg(r,e=Dd){r.updateMatrixWorld(!0);let t=r.getObjectByName("perch"),n=t?MM(t,e[0]-.1,e[1]+.1):null,i=n?n.geometry.getAttribute("position").clone().applyMatrix4(n.matrixWorld).array:new Float32Array,s=new ps;s.ray.direction.set(0,-1,0);let o=[],a=new Map,l=new b,c=new b;function h(d){let f=1/0,p=-1/0;for(let v=0;v<i.length;v+=3)Math.abs(i[v]-d)>.006||(f=Math.min(f,i[v+2]),p=Math.max(p,i[v+2]));return f<=p?(f+p)/2:0}function u(d,f){if(!n)return null;s.ray.origin.set(d,2,h(d)),o.length=0,s.intersectObject(n,!1,o);let p=o[0];return p?f.copy(p.point):null}return(d,f)=>{let p=Math.round(d*1e3),v=a.get(p);return v===void 0&&(v={point:new b,up:new b,tangent:new b,radius:wM(d)},u(d,v.point)&&u(d-.03,l)&&u(d+.03,c)?(v.tangent.copy(c).sub(l).normalize(),v.up.set(0,1,0).addScaledVector(v.tangent,-v.tangent.y).normalize()):v=null,a.set(p,v)),v?(f.point.copy(v.point),f.up.copy(v.up),f.tangent.copy(v.tangent),f.radius=v.radius,f):null}}function MM(r,e,t){let n=r.geometry,i=n.getAttribute("position"),s=n.index?n.index.count:i.count,o=h=>n.index?n.index.getX(h):h,a=[];for(let h=0;h<s;h+=3){let u=o(h),d=o(h+1),f=o(h+2),p=Math.min(i.getX(u),i.getX(d),i.getX(f));if(!(Math.max(i.getX(u),i.getX(d),i.getX(f))<e||p>t))for(let g of[u,d,f])a.push(i.getX(g),i.getY(g),i.getZ(g))}let l=new dt;l.setAttribute("position",new Je(a,3));let c=new rt(l,r.material);return c.matrixAutoUpdate=!1,c.matrixWorld.copy(r.matrixWorld),c}async function pg(r,e){let n=(await new Nh().loadAsync(r,e)).scene;n.traverse(o=>{let a=o;if(a.isMesh){a.receiveShadow=!0,a.castShadow=!/perch|hairs/i.test(a.name);for(let l of Array.isArray(a.material)?a.material:[a.material]){let c=l;c.envMapIntensity=.8}}});let i=n.getObjectByName("perch"),s=null;if(i){s=AM(i),n.add(s);let o=n.getObjectByName("hairs");o&&n.add(SM(i,o.material))}return{group:n,fuzz:s}}function Bh(r,e,t,n,i){r[e]=t,r[e+1]=n,r[e+2]=i}function SM(r,e){let t=Nd?7e3:16e3,n=new Fh(r).build(),i=tn(31),s=new b,o=new b,a=new b,l=new b,c=new b,h=new Float32Array(t*9),u=new Float32Array(t*9),d=new Float32Array(t*6),f=0;for(let g=0;f<t&&g<t*4;g++){if(n.sample(s,o),Math.abs(s.x-$t)<.17||s.x<-2.8||o.y<-.3&&i()<.7)continue;a.set(i()-.5,i()-.5,i()-.5).cross(o).normalize(),l.crossVectors(o,a);let m=.45+i()*.5,x=.005+i()*i()*.014;c.copy(o).multiplyScalar(1-m).addScaledVector(a,m).normalize();let w=45e-5+i()*3e-4,y=s.addScaledVector(o,-.001),M=f*9;Bh(h,M,y.x-l.x*w,y.y-l.y*w,y.z-l.z*w),Bh(h,M+3,y.x+l.x*w,y.y+l.y*w,y.z+l.z*w),Bh(h,M+6,y.x+c.x*x,y.y+c.y*x,y.z+c.z*x);for(let S=0;S<9;S+=3)Bh(u,M+S,o.x,o.y,o.z);d[f*6+2]=1,d[f*6+4]=.5,d[f*6+5]=1,f++}let p=new dt;p.setAttribute("position",new xt(h.slice(0,f*9),3)),p.setAttribute("normal",new xt(u.slice(0,f*9),3)),p.setAttribute("uv",new xt(d.slice(0,f*6),2));let v=new rt(p,e);return v.name="twig.hairs",v.position.copy(r.position),v.quaternion.copy(r.quaternion),v.scale.copy(r.scale),v.receiveShadow=!0,v}var ug=Nd?7:14,fg=.03,EM=-3.25;function TM(r){let e=r.getAttribute("position"),t=r.index?r.index.count:e.count,n=a=>r.index?r.index.getX(a):a,i=new Uint32Array(t),s=0;for(let a=0;a<t;a+=3){let l=n(a),c=n(a+1),h=n(a+2);Math.max(e.getX(l),e.getX(c),e.getX(h))<=EM||(i[s++]=l,i[s++]=c,i[s++]=h)}let o=new dt;for(let a in r.attributes)o.setAttribute(a,r.attributes[a]);return o.setIndex(new xt(e.count>65535?i.slice(0,s):Uint16Array.from(i.subarray(0,s)),1)),o}function AM(r){let e=r.material,t=TM(r.geometry),n=new zt;n.name="fuzz",n.userData.feltHeight=fg;for(let i=1;i<=ug;i++){let s=i/ug,o=new Pt({map:e.map,normalMap:e.normalMap,color:new ye(1,1,1),roughness:1,metalness:0,alphaTest:.5,alphaToCoverage:!0,envMapIntensity:.6});o.onBeforeCompile=l=>{l.uniforms.uH={value:s},l.uniforms.uLen={value:fg},l.uniforms.uGrip={value:$t},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uH; uniform float uLen; uniform float uGrip; varying vec3 vFP; varying float vGrip;`).replace("#include <begin_vertex>",`#include <begin_vertex>
           // no felt where the toes grip, and it thins out toward the old woody left end
           float gx = abs(position.x - uGrip);
           vGrip = mix(0.22, 1.0, smoothstep(0.14, 0.24, gx)) * (1.0 - smoothstep(-2.6, -3.2, position.x));
           transformed += objectNormal * uH * uLen * vGrip;
           vFP = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
           uniform float uH; varying vec3 vFP; varying float vGrip;
           float fh(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
           float fn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
             return mix(mix(mix(fh(i), fh(i + vec3(1,0,0)), f.x), mix(fh(i + vec3(0,1,0)), fh(i + vec3(1,1,0)), f.x), f.y),
                        mix(mix(fh(i + vec3(0,0,1)), fh(i + vec3(1,0,1)), f.x), mix(fh(i + vec3(0,1,1)), fh(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace("#include <alphatest_fragment>",`{
             float green = smoothstep(0.004, 0.03, diffuseColor.g - max(diffuseColor.r, diffuseColor.b) * 0.9);
             if (uH > .401 + .651 * green || vGrip <= 0.) {
               diffuseColor.a = 0.;
             } else {
             vec3 q = vFP * 520.0;
             q += vec3(fn(vFP * 90.0), fn(vFP * 90.0 + 7.3), fn(vFP * 90.0 + 3.1)) * 3.0 * uH;
             vec3 c = floor(q);
             vec3 f = fract(q) - 0.5;
             // moss where the baked bark is green: cushions, taller, denser

             float r = mix(0.42, 0.12, uH) * mix(1.0, 0.8, green);
             float strand = 1.0 - smoothstep(r * 0.6, r, length(f.xz + f.y * 0.3));
             float a = 0.0;
             // (the height noise only matters inside a strand, the cushions only on moss)
             if (strand > 0.0) {
               // per cell: a strand of random height, thick at the root, tapering
               // clumps and partings: strand height follows a slow noise
               float clump = fn(vFP * 14.0) * 0.7 + fn(vFP * 41.0) * 0.5;
               float tall = fh(c) * (0.25 + 0.9 * clump) * 0.3;
               if (green > 0.0) {
                 float cushion = smoothstep(0.2, 0.75, fn(vFP * 22.0) * 0.8 + fn(vFP * 61.0) * 0.4);
                 tall = mix(tall, (0.35 + 0.7 * fh(c + 1.7)) * cushion, green);
               }
               a = strand * step(uH, tall) * vGrip;
             }
             // a dense low underlayer so it reads as felt, not as stubble
             if (uH < 0.22) a = max(a, (1.0 - smoothstep(0.08, 0.22, uH)) * step(0.55, fn(q * 0.5)) * vGrip);
             diffuseColor.a = a;
             // (no colour for what the alpha test throws away)
             if (a > 0.0) {
               // root dark, tips paler, warmer and greyed where they catch the light
               vec3 tip = mix(diffuseColor.rgb * vec3(1.35, 1.15, 0.95), vec3(dot(diffuseColor.rgb, vec3(0.33)) * 1.6), 0.25);
               tip = mix(tip, diffuseColor.rgb * vec3(1.5, 1.6, 0.9), green); // moss tips go yellow-green
               diffuseColor.rgb = mix(diffuseColor.rgb * 0.45, tip, smoothstep(0.0, 1.0, uH)) * (0.8 + 0.4 * fh(c + 3.0));
             }
             }
           }
           #include <alphatest_fragment>`)};let a=new rt(t,o);a.name=`fuzz.${i}`,a.position.copy(r.position),a.quaternion.copy(r.quaternion),a.scale.copy(r.scale),a.receiveShadow=!0,a.renderOrder=i,n.add(a)}return n}var kh=-3,RM=1.8,Oh=1/(RM-kh);function qa(r){let e=Math.max(0,(r-kh)*Oh);return e*e}function CM(r){return 2*Math.max(0,(r-kh)*Oh)*Oh}var PM=`
uniform vec2 uSway;
uniform vec3 uShootRoot;
uniform vec3 uShootAxis;
uniform vec3 uShootMove;
uniform vec3 uShootBend;
uniform vec3 uBudBend;
attribute float aShoot; // 0 twig, 1 the shoot's stem, 2 its flowers
`,IM=`
{
  // the shoot is carried at its root, the rest bends along the twig
  float sx = max(0.0, (mix(transformed.x, uShootRoot.x, min(aShoot, 1.0)) - ${kh.toFixed(3)}) * ${Oh.toFixed(5)});
  transformed.yz += sx * sx * uSway;
  if (aShoot > 0.5) {
    vec3 r = position - uShootRoot;
    float u = clamp(dot(r, uShootAxis) / dot(uShootAxis, uShootAxis), 0.0, 1.0);
    transformed += cross(uShootMove, r) + (uShootBend + step(1.5, aShoot) * uBudBend) * u * u;
  }
}`,Ya=class{constructor(e,t){this.freq=e;this.zeta=t}p=new b;v=new b;reset(e){this.p.copy(e),this.v.set(0,0,0)}step(e,t){let n=2*Math.PI*this.freq,i=Math.max(1,Math.ceil(t*this.freq*8)),s=t/i;for(let o=0;o<i;o++){for(let a of["x","y","z"])this.v[a]+=(-n*n*(this.p[a]-e[a])-2*this.zeta*n*this.v[a])*s;this.p.addScaledVector(this.v,s)}return this.p}};function mg(){let r=new kn(3.4,.2),e=new kn(2.9,.22),t=new Ya(4.5,.45),n=new Ya(2.6,.3),i=.5,s=new Ya(4.2,.38),o=new b,a=20,l=.4,c=.11,h=!1,u=new b,d=new b,f=new b,p=new b,v=new b,g=!0,m=null,x={uSway:{value:new xe},uShootRoot:{value:new b(.95,.04,.1)},uShootAxis:{value:new b(.45,.65,0)},uShootMove:{value:new b},uShootBend:{value:new b},uBudBend:{value:new b}},w=.005,y=()=>m===null?0:-w*E.give*qa(m)/qa($t)**2,M=1,S=new WeakSet;function _(N){if(S.has(N))return;S.add(N);let P=N.onBeforeCompile,D=N.customProgramCacheKey();N.onBeforeCompile=(C,I)=>{P.call(N,C,I),Object.assign(C.uniforms,x),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
${PM}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${IM}`)},N.customProgramCacheKey=()=>`${D}|sway`,N.needsUpdate=!0}let E={uniforms:x,patch:_,reach(N,P){if(!h)return!1;let D=x.uShootRoot.value;return u.copy(D).add(x.uShootAxis.value),N.distanceSqToSegment(v.copy(D).lerp(u,.15),u,d,P)<c*c},brush(N,P,D){let C=x.uShootAxis.value,I=ut.clamp(v.copy(N).sub(x.uShootRoot.value).dot(C)/C.lengthSq(),0,1),T=v.copy(C).normalize(),L=ut.clamp(P.length(),.3,2);s.v.addScaledVector(P,a*D*L*(.3+I)).addScaledVector(T,-s.v.dot(T)*.8),s.v.length()>l&&s.v.setLength(l)},give:1,at(N,P){let D=qa(N);return P.set(0,r.x*D,e.x*D)},load(N){m=N},settle(){r.x=y(),r.v=e.x=e.v=0,g=!0},push(N,P,D=0){let C=qa(N)*M*P*E.give;r.kick(-C),e.kick(C*.35*D)},use(N){N.updateMatrixWorld(!0);let P=[];N.traverse(C=>{let I=C;if(I.isMesh){for(let T of Array.isArray(I.material)?I.material:[I.material])_(T);/^(shoot|buds|hairs)$/.test(I.name)&&P.push(I)}});let D=P.find(C=>C.name==="shoot");if(h=!!D,D){let C=D.geometry.getAttribute("position");D.geometry.computeBoundingBox();let I=D.geometry.boundingBox,T=new b,L=new b,A=0,O=0,V=new b;for(let U=0;U<C.count;U++)V.fromBufferAttribute(C,U),V.y<I.min.y+.03&&(T.add(V),A++),V.y>I.max.y-.03&&(L.add(V),O++);T.divideScalar(Math.max(A,1)),L.divideScalar(Math.max(O,1)),x.uShootRoot.value.copy(T),x.uShootAxis.value.copy(L).sub(T)}for(let C of P){let I=C.geometry.getAttribute("position").count;C.geometry.setAttribute("aShoot",new Je(new Float32Array(I).fill(C.name==="shoot"?1:2),1))}g=!0},update(N){if(N<=0)return;r.step(y(),N),e.step(0,N),x.uSway.value.set(r.x,e.x);let P=x.uShootRoot.value,D=x.uShootAxis.value,C=CM(P.x),I=qa(P.x),T=x.uShootMove.value.set(0,-C*e.x,C*r.x);f.copy(D).add(v.crossVectors(T,D)),f.y+=I*r.x,f.z+=I*e.x,g&&(g=!1,t.reset(f),n.reset(f),s.reset(o)),t.step(f,N),s.step(o,N),p.copy(f).lerp(t.p,i).add(s.p),n.step(p,N),x.uShootBend.value.copy(p).sub(f),x.uBudBend.value.copy(n.p).sub(p).multiplyScalar(i)}};return E}var Za=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,zh=`
float lensCoc(float invZ, float focus, float aperture, float maxCoc) {
  // a real lens gets shallower up close; scale that back so a macro look at
  // the eye isn't a smear (blur grows with distance from focus, not 1/f^2)
  float k = focus / 3.3;
  return min(aperture * abs(1.0 / focus - invZ) * k, maxCoc);
}
`,LM=`
precision highp float;
varying vec2 vUv;

uniform sampler2D tDepth;
uniform float uNear, uFar;
uniform float uFocus;    // view-space distance in focus
uniform float uAperture; // CoC in px for 1/z difference of 1
uniform float uFarCoc;   // px for the sky sphere / cleared depth

void main() {
  float d = texture2D(tDepth, vUv).x;
  float invZ;
  if (d >= 0.99999) {
    // the sky: the 1/z, past infinity, whose blur circle is uFarCoc
    invZ = max(1.0 / uFocus - uFarCoc * 3.3 / (max(uAperture, 1e-3) * uFocus), -1e4);
  } else {
    // perspective depth → 1 / positive view distance
    float z = d * 2.0 - 1.0;
    invZ = (uFar + uNear - z * (uFar - uNear)) / (2.0 * uNear * uFar);
  }
  // NaNs go through as they are: the gather drops them
  gl_FragColor = vec4(invZ);
}
`,FM=`precision highp float;

  varying vec2 vUv;
  uniform sampler2D distant, closeLeaves;
  float soft(sampler2D tex, vec2 p, float lv) {
    vec2 d=exp2(lv)*vec2(.00042,.00068);
    return .25*(textureLod(tex,p+d,lv).r+textureLod(tex,p-d,lv).r+
           textureLod(tex,p+vec2(d.x,-d.y),lv).r+textureLod(tex,p+vec2(-d.x,d.y),lv).r);
  }
  void main() {
    gl_FragColor=vec4(soft(distant,vUv,4.9),soft(distant,vUv,5.4),soft(closeLeaves,vUv,4.3),1.);
  }

`,NM=`precision highp float;
${zh}

  uniform sampler2D tScene, tZ;
  uniform float uFocus, uAperture, uMaxCoc;
  void main() {
    ivec2 base=ivec2(gl_FragCoord.xy)*8;
    ivec2 last=textureSize(tZ,0)-1;
    float lo=1e9, hi=-1e9;
    vec3 low=vec3(1e9), high=vec3(-1e9);
    for (int y=0; y<8; ++y) {
      for (int x=0; x<8; ++x) {
        ivec2 at=min(base+ivec2(x,y),last);
        float inv=texelFetch(tZ,at,0).r;
        lo=min(lo,inv);
        hi=max(hi,inv);
        vec3 rgb=texelFetch(tScene,at,0).rgb;
        low=min(low,rgb);
        high=max(high,rgb);
      }
    }
    float m=max(lensCoc(lo,uFocus,uAperture,uMaxCoc),lensCoc(hi,uFocus,uAperture,uMaxCoc));
    bool smoothTile=hi==lo && all(lessThan(high,vec3(.58))) &&
      all(greaterThan(low,vec3(-.58))) && all(lessThan(high-low,vec3(.022)));
    gl_FragColor=vec4(m,smoothTile ? lo : -65504.,0.,0.);
  }
`,gg=`
uniform sampler2D tTile;
uniform vec2 uTexel;     // dpr / size: CoC numbers are in CSS px
uniform vec2 uSpiral[TAPS]; // (cos, sin) of i * golden angle
uniform float uFocus;
uniform float uAperture;
uniform float uMaxCoc;   // px
${zh}

  uniform sampler2D tScene, tZ, tField;
  uniform bool uCached;
  const int uTile=8;
  float sampleInv(vec2 uv){return textureLod(tZ,uv,0.).r;}
  float invAt(ivec2 p){return texelFetch(tZ,p,0).r;}
  float nearby(ivec2 p) {
    ivec2 last=textureSize(tTile,0)-1;
    vec2 mid=texelFetch(tTile,p,0).rg;
    bool smoothTile=mid.g > -65504.;
    float m=mid.r;
    // This tile alone rules out the two-ring path and saturates R.
    // A half-size centre comes from this tile (rounding < 1px);
    // grade only gathers for c0 < 4. Keep the near-band test intact.
    if (!smoothTile && m >= 1.95 && m+1. >= max(4., uMaxCoc*.5)) return m;
    for (int y=-1;y<=1;y++) {
      for (int x=-1;x<=1;x++) {
        if (x==0 && y==0) continue;
        vec2 t=texelFetch(tTile,clamp(p+ivec2(x,y),ivec2(0),last),0).rg;
        m=max(m,t.r);
        smoothTile=smoothTile && mid.g==t.g;
      }
    }
    return smoothTile ? -m : m;
  }
const int MIN_TAPS = 8;
const float FULL = 48.0; // the look was set with 48 taps: fewer each weigh more

// p0: the pack's texel at uv, c0: its CoC, seed: a pixel's own two numbers
vec3 gather(vec2 uv, vec4 p0, float c0, vec2 seed, float bound) {
  vec3 acc = p0.rgb;
  if (any(isnan(acc)) || any(isinf(acc))) acc = vec3(0.0);
  float wsum = 1.0;
  // the full reach: big enough to catch blurry foreground spilling over a sharp pixel
  float R0 = max(c0, uMaxCoc * 0.5);
  // nothing near blurs further than the tile says (+1: the weight's soft edge),
  // so look no further, with as many taps as keeps them as dense as on the full
  // disc. Even in focus a few stay: the full disc's innermost taps soften the
  // picture a little, and it should look the same.
  float R = min(R0,abs(bound)+1.);
  float area = (R * R) / (R0 * R0);
  int taps = clamp(int(ceil(float(TAPS) * area)), MIN_TAPS, TAPS);
  float dense = FULL * area / float(taps);
  // rotate the spiral per pixel so a hot speck blurs to a soft disc, not a ring of dots
  float rot = fract(sin(dot(seed, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
  mat2 spin = mat2(cos(rot), sin(rot), -sin(rot), cos(rot));
  float jr = fract(sin(dot(seed, vec2(39.3468, 11.135))) * 24634.6345);
  for (int i = 1; i < taps; i++) {
    float fi = float(i);
    float r = sqrt((fi - jr) / float(taps)) * R;
    vec2 tap=uv+spin*uSpiral[i]*r*uTexel;
    vec4 p=vec4(textureLod(tScene,tap,0.).rgb,sampleInv(tap));
    float ci = lensCoc(p.a, uFocus, uAperture, uMaxCoc);
    // a tap behind us can't blur over us further than our own blur
    if (p.a * 1.02 < p0.a) ci = min(ci, c0);
    float w = smoothstep(r - 1.0, r + 1.0, ci) * dense;
    vec3 s = p.rgb;
    // one NaN pixel would smear into a dotted disc: drop it
    if (any(isnan(s)) || any(isinf(s))) continue;
    s = min(s, vec3(32.0));
    // out-of-focus highlights bloom into discs a little
    w *= 1.0 + 0.25 * smoothstep(0.6, 1.6, dot(s, vec3(0.333)));
    acc += s * w;
    wsum += w;
  }
  return acc / wsum;
}
`,DM=`
precision highp float;
${gg}
void main() {

  vec2 size=vec2(textureSize(tScene,0));
  ivec2 px=ivec2(min(floor(gl_FragCoord.xy)*2.+1.,size-1.));
  vec2 uv=(vec2(px)+.5)/size;
  float bound=nearby(px/uTile);
  vec3 centre=texelFetch(tScene,px,0).rgb;
  if (bound < 0. && abs(bound+6.) < .03) {
    float angle=uCached ? texelFetch(tField,ivec2(gl_FragCoord.xy),0).g :
      fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
    float rot=angle*6.2831853;
    vec2 a=vec2(cos(rot),sin(rot))*3.;
    vec2 b=vec2(-a.y,a.x);
    vec2 c=(a+b)*1.224745;
    vec2 d=(a-b)*1.224745;
    vec3 s=textureLod(tScene,uv+a*uTexel,0.).rgb+textureLod(tScene,uv-a*uTexel,0.).rgb
         + textureLod(tScene,uv+b*uTexel,0.).rgb+textureLod(tScene,uv-b*uTexel,0.).rgb
         + textureLod(tScene,uv+c*uTexel,0.).rgb+textureLod(tScene,uv-c*uTexel,0.).rgb
         + textureLod(tScene,uv+d*uTexel,0.).rgb+textureLod(tScene,uv-d*uTexel,0.).rgb;
    gl_FragColor=vec4((centre+4.25*s)/35.,bound);
    return;
  }
  float z=invAt(px);
  float c0=lensCoc(z,uFocus,uAperture,uMaxCoc);
  // The grade never reads half-resolution colour inside the near band.
  vec3 rgb=abs(bound)<1.95 ? centre : gather(uv,vec4(centre,z),c0,gl_FragCoord.xy,bound);
  gl_FragColor=vec4(rgb,c0);

}
`,UM=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor;
uniform sampler2D tDof;  // half size: blurred colour, a = the CoC it was blurred by
uniform float uDof;      // 0 with the lens shut
${gg}
uniform float uExposure;
uniform vec3 uWhite;     // white balance multiplier (linear)
uniform vec3 uLift;      // display space
uniform vec3 uGamma;
uniform vec3 uGain;
uniform float uSat;
uniform float uContrast;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform vec2 uRes;
uniform sampler2D tWire;  // the loading drawing: ink where alpha
uniform float uReveal;   // 0 = the drawing on millimetre paper, 1 = the picture
uniform float uDpr;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// Half size blur is fine where the picture is blurry anyway. Near focus (the
// bird, its feathers) the gather runs here, at full size, as it always did.
const float NEAR = 2.0; // CoC px: below, all full size
const float FAR = 4.0;  // above, all half size
vec3 lens() {

  // Any signed neighbour certifies the whole upsampling footprint is
  // far. Otherwise use the four original depth-weighted taps below.
  vec2 coord=(vUv*uRes*.5-.25)/vec2(textureSize(tDof,0));
  vec4 sky=texture2D(tDof,coord);
  if (sky.a < -4.1) return sky.rgb;
  vec4 p0=vec4(texture2D(tScene,vUv).rgb,sampleInv(vUv));

  float c0 = lensCoc(p0.a, uFocus, uAperture, uMaxCoc);
  vec3 sharp = vec3(0.0);
  if (c0 < FAR) {
    sharp = gather(vUv, p0, c0, gl_FragCoord.xy, nearby(ivec2(vUv*uRes)/uTile));
    if (c0 <= NEAR) return sharp;
  }
  // the four half size texels around, each by how close its sharpness is to
  // ours: a blurry background doesn't take the bird's crisp edge in
  ivec2 last = textureSize(tDof, 0) - 1;
  vec2 q = vUv * uRes * 0.5 - 0.75; // a texel stands for the odd pixel of its four
  ivec2 i = ivec2(floor(q));
  vec2 f = q - floor(q);
  vec4 soft = vec4(0.0);
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    vec4 t = texelFetch(tDof, clamp(i + o, ivec2(0), last), 0);
    float d = min(abs(t.a), FAR) - min(c0, FAR); // past FAR blurry is blurry: plain bilinear
    vec2 b = mix(1.0 - f, f, vec2(o));
    soft += vec4(t.rgb, 1.0) * (b.x * b.y + 0.01) / (0.25 + d * d);
  }
  return mix(sharp, soft.rgb / soft.a, smoothstep(NEAR, FAR, c0));
}

void main() {
  vec3 c;
  if (uDof > 0.0) {
    c = lens();
  } else {
    c = texture2D(tColor, vUv).rgb;
    // the gather drops NaNs; with the lens shut this is the first to see them
    if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0);
  }
  c *= uExposure * uWhite;
  c = toneMapping(c);
  vec3 encoded = exp2(log2(max(c, vec3(0.0031308))) * 0.41666);
  c = mix(encoded * 1.055 - 0.055, c * 12.92, lessThanEqual(c, vec3(0.0031308)));
  // lift / gamma / gain in display space
  c = uGain * (c + uLift * (1.0 - c));
  vec3 corrected = exp2(log2(max(c, vec3(1e-30))) * (1.0 / uGamma));
  c = mix(vec3(0.0), corrected, greaterThan(c, vec3(0.0)));
  // soft contrast around mid grey
  c = mix(vec3(0.5), c, uContrast);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSat);
  // vignette
  vec2 q = vUv - 0.5;
  q.x *= uRes.x / uRes.y;
  c *= 1.0 - uVignette * smoothstep(0.35, 1.05, length(q));
  // grain, luminance-weighted, a touch stronger in the mids
  float g = hash(vUv * uRes + fract(uTime) * 91.7) - 0.5;
  c += g * uGrain * (0.4 + 0.6 * (1.0 - abs(l - 0.5) * 2.0));
  c = clamp(c, 0.0, 1.0);
  if (uReveal < 1.0) {
    // millimetre paper, in CSS px from the top left so it lines up with the page's own
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes / uDpr;
    float line = 0.0;
    vec3 lines = vec3(1.0 / 5.0, 1.0 / 25.0, 1.0 / 50.0);
    vec3 alpha = vec3(0.12, 0.22, 0.35);
    for (int i = 0; i < 3; i++) {
      vec2 f = fract(px * lines[i]);
      float on = max(step(f.x, lines[i] * 1.0), step(f.y, lines[i] * 1.0));
      line = max(line, on * alpha[i]);
    }
    vec3 paper = mix(vec3(0.945, 0.941, 0.910), vec3(0.435, 0.561, 0.416), line);
    float ink = texture2D(tWire, vUv).a;
    paper = mix(paper, vec3(0.17, 0.23, 0.17), ink * 0.85);
    c = mix(paper, c, uReveal);
  }
  gl_FragColor = vec4(c, 1.0);
}
`,Ud=8,Bd=24;function vg(r,e){let t=new Pi(1,1);t.type=ri;let n=new gn(1,1,{type:xn,samples:e.samples,depthTexture:t,storeMultisampledDepthBuffer:!1,depthBuffer:!0});n.texture.colorSpace=Rn;let i=new gn(1,1,{format:r.extensions.has("EXT_color_buffer_float")?_o:In,type:xn,depthBuffer:!1}),s={format:r.extensions.has("EXT_color_buffer_float")?mi:In,type:xn,depthBuffer:!1,minFilter:Zt,magFilter:Zt},o=new gn(1,1,s),a=new gn(1536,960,{type:xn,depthBuffer:!1}),l=new gn(1,1,{type:xn,depthBuffer:!1}),c=new gn(1,1,{samples:e.samples}),h=new ye,u=new rt(new ii(2,2));u.frustumCulled=!1;let d=new ki;d.add(u);let f=new pr(-1,1,1,-1,0,1),p={uFocus:{value:3.3},uAperture:{value:85},uMaxCoc:{value:14}},v=new Xt({vertexShader:Za,fragmentShader:LM,uniforms:{tDepth:{value:t},uNear:{value:.1},uFar:{value:100},uFarCoc:{value:6},uFocus:p.uFocus,uAperture:p.uAperture},depthTest:!1,depthWrite:!1,toneMapped:!1}),g=new Xt({vertexShader:Za,fragmentShader:NM,uniforms:{tZ:{value:i.texture},tScene:{value:n.texture},...p},depthTest:!1,depthWrite:!1,toneMapped:!1}),m=new Xt({vertexShader:Za,fragmentShader:FM,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{distant:{value:null},closeLeaves:{value:null}}}),x={tZ:{value:i.texture},tScene:{value:n.texture},tTile:{value:o.texture},tField:{value:null},uCached:{value:!1},uTexel:{value:new xe},uSpiral:{value:Array.from({length:Bd},(C,I)=>new xe(Math.cos(I*2.39996323),Math.sin(I*2.39996323)))},...p},w=new Xt({vertexShader:Za,fragmentShader:DM,uniforms:x,defines:{TAPS:Bd},depthTest:!1,depthWrite:!1,toneMapped:!1}),y=new Xt({vertexShader:Za,fragmentShader:UM,uniforms:{tColor:{value:n.texture},tDof:{value:l.texture},uDof:{value:1},...x,uExposure:{value:1},uWhite:{value:new b(1,1,1)},uLift:{value:new b(0,0,0)},uGamma:{value:new b(1,1,1)},uGain:{value:new b(1,1,1)},uSat:{value:1},uContrast:{value:1},uVignette:{value:.2},uGrain:{value:.025},uTime:{value:0},uRes:{value:new xe(1,1)},tWire:{value:c.texture},uReveal:{value:1},uDpr:{value:1}},depthTest:!1,depthWrite:!1,defines:{TAPS:Bd},toneMapped:!0}),M=[[v,i],[g,o],[w,l]];function S(C,I){if(r.setRenderTarget(n),r.render(C,I),y.uniforms.uDof.value=p.uAperture.value>0?1:0,!!y.uniforms.uDof.value)for(let[T,L]of M)u.material=T,r.setRenderTarget(L),r.render(d,f)}let _=new b(0,.9,0),E=new b,N=3.3,P=NaN,D=0;return{dof:w.uniforms,grade:y.uniforms,fieldTarget:c,drawField(C){let I=r.getRenderTarget();try{u.material=C,r.setRenderTarget(c),r.render(d,f)}finally{r.setRenderTarget(I),u.material=y}},bakeLeaves(C,I){let T=r.getRenderTarget();m.uniforms.distant.value=C,m.uniforms.closeLeaves.value=I;try{return u.material=m,r.setRenderTarget(a),r.render(d,f),a.texture}finally{r.setRenderTarget(T),u.material=y,m.uniforms.distant.value=m.uniforms.closeLeaves.value=null,m.dispose(),C.dispose(),I.dispose()}},endDrawing(){c.dispose(),y.uniforms.tWire.value=null},compile(C){let I=r.getRenderTarget();r.setRenderTarget(n);let T=C();for(let[L,A]of M)r.setRenderTarget(A),u.material=L,T.push(r.compileAsync(u,f,d));return u.material=y,r.setRenderTarget(I),Promise.all(T)},prerender(C,I){let T=r.getRenderTarget();S(C,I),u.material=y,r.setRenderTarget(T)},setToneMapping(C){r.toneMapping=C,y.needsUpdate=!0},focusOn(C){_.copy(C)},setSize(C,I,T){let L=Math.floor(C*T),A=Math.floor(I*T);if(n.samples!==e.samples&&(n.dispose(),n.samples=e.samples),n.setSize(L,A),T!==1||Ud!==8)throw Error("Unexpected depth tile size");i.setSize(L,A),o.setSize(Math.ceil(L/Ud),Math.ceil(A/Ud)),l.setSize(Math.ceil(L/2),Math.ceil(A/2)),c.setSize(L,A),y.uniforms.uDpr.value=T,x.uTexel.value.set(T/L,T/A),y.uniforms.uRes.value.set(L,A)},render(C,I,T,L){if(L){y.uniforms.tWire.value=c.texture,r.getClearColor(h);let A=r.getClearAlpha();r.setRenderTarget(c),r.setClearColor(0,0),r.clear(),L(),r.setClearColor(h,A)}E.copy(_).applyMatrix4(I.matrixWorldInverse),T!==P?(N+=(-E.z-N)*.15,D=N+E.z,P=T):N=D-E.z,p.uFocus.value=Math.max(N,.1),v.uniforms.uNear.value=I.near,v.uniforms.uFar.value=I.far,y.uniforms.uTime.value=T,y.uniforms.uDof.value=0,y.uniforms.uReveal.value>0&&S(C,I),u.material=y,r.setRenderTarget(null),r.render(d,f)}}}var BM=6,OM=.038,yg=44;function kM(){let r=[],e=new b(0,.03,0);for(let s=0;s<yg;s++){let o=s/yg*Math.PI*2+Math.sin(s*12.7)*.05,a=.35+.12*Math.sin(s*3.1),l=OM*(.9+.15*Math.sin(s*7.3)),c=new b(Math.cos(o)*l,e.y+l*a,Math.sin(o)*l);r.push(e.x,e.y,e.z,c.x,c.y,c.z);for(let h of[.6,.78,.92]){let u=e.clone().lerp(c,h),d=new b(-Math.sin(o),.3,Math.cos(o)).multiplyScalar(l*.07);r.push(u.x,u.y,u.z,u.x+d.x,u.y+d.y,u.z+d.z),r.push(u.x,u.y,u.z,u.x-d.x,u.y+d.y,u.z-d.z)}}let t=new dt;t.setAttribute("position",new Je(r,3));let n=new oo(8e-4,.0011,.03,5);n.translate(0,.015,0);let i=new En(1,10,8);return i.scale(.0035,.01,.0035),i.translate(0,-.007,0),{fibres:t,beak:n,body:i}}function xg(r){let e=kM(),t=new Ai({color:15921382,transparent:!0,opacity:.75,depthWrite:!1}),n=new Pt({color:13617332,roughness:.7}),i=new Pt({color:3811868,roughness:.8}),s=[],o=new b,a=[],l=new b,c=new b,h=new b(0,1,0),u=new at,d=1;function f(v,g=null){if(s.filter(w=>w.state==="drift").length>=BM){let w=s.find(y=>y.state==="drift");w&&p(w)}let m=new zt,x=new Ri(e.fibres,t);m.add(x,new rt(e.beak,n),new rt(e.body,i)),m.position.copy(v),m.rotation.set((Math.random()-.5)*.4,Math.random()*6.28,(Math.random()-.5)*.4),m.scale.setScalar(.01),r.add(m),s.push({id:d++,obj:m,fibres:x,position:m.position,velocity:new b,age:0,spin:(Math.random()-.5)*.8,phase:Math.random()*100,state:"drift",carryT:0,swallowAt:-1,wind:g})}function p(v){v.state="gone",r.remove(v.obj)}return{spawn:f,warm:[new Ri(e.fibres,t),new rt(e.beak,n),new rt(e.body,i)],pick(v){let g=s.find(m=>m.id===v&&m.state==="drift");g&&(g.state="carried",g.carryT=0,g.swallowAt=-1)},swallowed(v){let g=s.find(m=>m.id===v&&m.state==="carried");g&&g.swallowAt<0&&(g.swallowAt=g.carryT)},food(){a.length=0;for(let v of s)v.state==="drift"&&a.push(v);return a},update(v,g,m,x){for(let w of s)if(w.state!=="gone"){if(w.age+=v,w.state==="drift"){let y=g*.6+w.phase,M=o.set(Math.sin(y*.9)*.05+Math.sin(y*2.3)*.02,Math.sin(y*1.7)*.02-.035,Math.cos(y*.7)*.03);w.wind&&M.add(w.wind),w.velocity.lerp(M,1-Math.exp(-v*1.5)),w.obj.position.addScaledVector(w.velocity,v),w.obj.rotation.y+=w.spin*v,w.obj.rotation.x=Math.sin(y*1.3)*.12,w.obj.rotation.z=Math.cos(y*1.1)*.12,w.obj.scale.setScalar(Math.min(1,w.obj.scale.x+v*4)),(w.obj.position.y<-1.4||w.age>(w.wind?90:45)||Math.abs(w.obj.position.x)>3.2)&&p(w)}else if(w.state==="carried"){w.carryT+=v,m&&w.obj.position.copy(m(l)),x&&(c.copy(x).sub(w.obj.position).normalize(),w.obj.quaternion.slerp(u.setFromUnitVectors(h,c),1-Math.exp(-v*30)));let y=Math.min(1,w.carryT/.07),M=Math.max(.2,1-w.carryT*1.6);w.fibres.scale.set(1-.85*y,1+.6*y,1-.85*y),w.obj.scale.setScalar(M),w.swallowAt>=0&&(w.obj.scale.setScalar(Math.max(0,.2*(1-(w.carryT-w.swallowAt)*10))),w.carryT-w.swallowAt>.1&&p(w)),(w.carryT>3||!m)&&p(w)}}for(let w=s.length-1;w>=0;w--)s[w].state==="gone"&&s.splice(w,1)}}}var bg=1e6;function _g(r,e,t){let n=new En(1,8,6);n.scale(.004,.004,.011);let i=new ii(.016,.007);i.translate(.008,0,0);let s=new Pt({color:1709586,roughness:.6}),o=new hn({color:14542044,transparent:!0,opacity:.2,side:Lt,depthWrite:!1}),a=[],l=[],c=new b,h=new b,u=new b,d=bg,f=!1;function p(g,m=!1){if(a.length>=(m?5:3))return-1;let x=e(),w=g?g.clone():x.clone().add(new b((t()-.5)*.9,.05+t()*.3,.45+t()*.35)),y=w.clone().add(new b(Math.sign(t()-.5)*2.2,.6,-.4)),M=new zt,S=new rt(n,s),_=[new rt(i,o),new rt(i,o)];return _[1].rotation.y=Math.PI,M.add(S,..._),M.position.copy(y),r.add(M),a.push({id:d++,obj:M,wings:_,position:M.position,velocity:new b,home:w,goal:w.clone(),age:0,life:m?5:6+t()*8,dartAt:.8,phase:t()*100,state:"fly",carryT:0,swallowAt:-1,dodgedUntil:0,tame:m,yaw:0}),d-1}function v(g){g.state="gone",r.remove(g.obj)}return{spawn:p,swarm:a,warm:[new rt(n,s),new rt(i,o)],owns:g=>g>=bg,strike(){f=!0},pick(g){let m=a.find(x=>x.id===g&&(x.state==="fly"||x.state==="leave"));m&&(m.state="carried",m.carryT=0)},scatter(g){for(let m of a)if(!(m.swallowAt>=0||!(m.state==="carried"||m.state==="fly"&&m.id===g))){m.state="fly",m.age=m.life,m.obj.scale.setScalar(1);for(let x of m.wings)x.visible=!0}},swallowed(g){let m=a.find(x=>x.id===g&&x.state==="carried");m&&m.swallowAt<0&&(m.swallowAt=m.carryT)},food(){l.length=0;for(let g of a)g.state==="fly"&&g.age>g.dodgedUntil&&l.push(g);return l},update(g,m,x){let w=f;f=!1;for(let y of a){if(y.state==="gone")continue;if(y.age+=g,y.state==="carried"){y.carryT+=g,x&&y.obj.position.copy(x(c));for(let E of y.wings)E.visible=!1;let _=y.swallowAt>=0?Math.max(0,1-(y.carryT-y.swallowAt)*10):1;y.obj.scale.setScalar(_),(y.swallowAt>=0&&_<=0||y.carryT>3||!x)&&v(y);continue}if(y.state==="fly"){if(y.age>y.life)y.state="leave",y.goal.copy(y.position).add(new b(Math.sign(y.position.x-y.home.x||1)*3,1.2,-.5));else if(y.tame&&y.age>y.dartAt){let _=y.tame?.15:1;y.goal.copy(y.home).add(new b((t()-.5)*.4*_,(t()-.5)*.25*_,(t()-.5)*.3*_)),y.dartAt=y.age+.6+t()*1.8}}y.state==="fly"&&!y.tame&&y.age>y.dodgedUntil&&w&&x&&x(c).distanceTo(y.position)<.7&&t()<y.evasion&&(y.dodgedUntil=y.age+1.5,h.copy(y.position).sub(c).normalize(),y.velocity.addScaledVector(h,2.2),y.goal.copy(y.position).addScaledVector(h,.45),y.dartAt=y.age+.8);let M=m*3+y.phase;if(h.set(Math.sin(M*5.1)+Math.sin(M*11.7)*.5,Math.sin(M*6.3+1)+Math.sin(M*13.1)*.4,Math.sin(M*4.7+2)).multiplyScalar(.08),h.addScaledVector(u.copy(y.goal).sub(y.position),y.state==="leave"?2.5:6),y.velocity.lerp(h,1-Math.exp(-g*8)),y.obj.position.addScaledVector(y.velocity,g),y.velocity.x*y.velocity.x+y.velocity.z*y.velocity.z>.01){let _=Math.atan2(y.velocity.x,y.velocity.z);y.yaw=lh(y.yaw,_,4,g)}y.obj.rotation.set(ut.clamp(-y.velocity.y*.6,-.35,.35),y.yaw,0,"YXZ");let S=Math.sin(m*190+y.phase)*.9;y.wings[0].rotation.z=S,y.wings[1].rotation.z=-S,y.state==="leave"&&y.position.distanceTo(y.home)>2.5&&v(y)}for(let y=a.length-1;y>=0;y--)a[y].state==="gone"&&a.splice(y,1)}}}var Zi=40,wg=17;function zM(){let r=document.createElement("canvas");r.width=64,r.height=96;let e=r.getContext("2d");e.strokeStyle="#fff",e.lineCap="round";let t=7,n=()=>(t=t*16807%2147483647)/2147483647,i=32;e.globalAlpha=.9,e.lineWidth=1.6,e.beginPath(),e.moveTo(i,92),e.quadraticCurveTo(i+2,50,i-1,14),e.stroke();for(let o=0;o<70;o++){let a=n(),l=90-a*76,c=i+(1-a)*1.5,h=n()<.5?-1:1,u=(10+n()*16)*(.55+.8*Math.sin(Math.PI*(.15+a*.8))),d=h*(.5+n()*.7);e.globalAlpha=.25+n()*.45,e.lineWidth=.7+n()*.7,e.beginPath(),e.moveTo(c,l),e.quadraticCurveTo(c+Math.sin(d)*u*.5,l-Math.cos(d)*u*.3,c+Math.sin(d)*u,l-Math.cos(d)*u*(.4+n()*.5)+(n()-.5)*6),e.stroke()}let s=new Ci(r);return s.colorSpace=Yt,s}function Mg(r){let{scene:e,camera:t,renderer:n,center:i}=r,s=new zt;s.name="ambient",e.add(s);let o=new Float32Array(Zi*3),a=new Float32Array(Zi),l=new Float32Array(Zi),c=[],h=new Float32Array(Zi),u=new Float32Array(Zi).fill(-1),d=new Float32Array(Zi);for(let Z=0;Z<Zi;Z++)l[Z]=Math.random(),c.push(new b);let f=new dt;f.setAttribute("position",new xt(o,3).setUsage(yr)),f.setAttribute("aSize",new xt(a,1).setUsage(yr)),f.setAttribute("aSeed",new xt(l,1));let p=new Xt({uniforms:{uScale:{value:500},uMinPx:{value:1.2},uTime:{value:0},uFocus:{value:3.3},uAperture:{value:0},uMaxCoc:{value:14},uDpr:{value:1}},vertexShader:`
      attribute float aSize;
      attribute float aSeed;
      uniform float uScale, uMinPx, uTime, uFocus, uAperture, uMaxCoc, uDpr;
      varying float vGlint, vCov;
      ${zh}
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float z = -mv.z;
        float px = aSize * uScale / z;
        // the lens's blur circle here, as post works it out (CSS px radius)
        float coc = lensCoc(1.0 / z, uFocus, uAperture, uMaxCoc) * uDpr;
        float sharp = max(px, uMinPx);
        float d = max(sharp, coc * 1.6);
        // the same light spread over a bigger disc, kept from vanishing entirely
        vCov = clamp(px / uMinPx, 0.0, 1.0) * clamp(pow(sharp / d, 2.0) * 1.2, 0.07, 1.0);
        gl_PointSize = aSize > 0.0 ? d : 0.0;
        // a flake turning in the light: mostly dull, now and then it catches
        float k = uTime * (0.6 + aSeed * 1.4) + aSeed * 40.0;
        vGlint = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(k) * sin(k * 2.3 + 1.0), 3.0);
      }`,fragmentShader:`
      varying float vGlint, vCov;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        if (r > 1.0) discard;
        float a = (1.0 - smoothstep(0.4, 1.0, r)) * vCov;
        gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * vGlint * a * 0.9, 1.0);
      }`,blending:vs,transparent:!0}),v=new ti(f,p);v.frustumCulled=!1,s.add(v);function g(Z,z,J,H){z?o.set([z.x,z.y,z.z],Z*3):(o[Z*3]=i.x+(Math.random()-.5)*3.6,o[Z*3+1]=i.y+(Math.random()-.45)*2,o[Z*3+2]=i.z-1.7+Math.random()*3.1),c[Z].copy(J??new b),h[Z]=0,u[Z]=H,d[Z]=Math.random()<.85?.0025+Math.random()*.003:.006+Math.random()*.005}let m=()=>{for(let Z=0;Z<Zi;Z++)if(u[Z]<0)return Z;return-1},x=new ii(.04,.06);x.translate(0,.012,0);let w=new Pt({color:12893896,map:zM(),roughness:1,side:Lt,alphaToCoverage:!0,alphaTest:.04}),y=[],M=new zt,S=new rt(new En(1,8,6).scale(.008,.0075,.02),new Pt({color:1380879,roughness:.45})),_=new aa(.014,10).scale(1,.55,1).translate(.014,0,0),E=new hn({color:14673632,transparent:!0,opacity:.22,side:Lt,depthWrite:!1}),N=[new rt(_,E),new rt(_,E)];for(let Z of N)Z.rotation.order="ZXY",Z.rotation.x=-Math.PI/2,Z.position.y=.004;N[1].scale.x=-1,M.add(S,...N),M.visible=!1,s.add(M);let P=null,D=0,C=2,I=25+Math.random()*40,T=new b,L=0;function A(Z=!1){let z=Math.random()<.5?-1:1,J=Math.random(),H=Z?.25+Math.random()*.2:J<.4?-.7+Math.random()*.5:J<.8?-.15+Math.random()*.55:.8+Math.random()*.6,ue=Z?i.y+.45:i.y+(Math.random()-.4)*1,ee=[],we=6;for(let Ge=0;Ge<we;Ge++){let ce=Ge/(we-1);ee.push(new b(i.x+z*(-2.6+5.2*ce),ue+(Math.random()-.5)*.35+Math.sin(ce*5)*.08,H+(Math.random()-.5)*.4))}P=new us(ee),L=Math.atan2(ee[1].x-ee[0].x,ee[1].z-ee[0].z),D=0,C=2.2+Math.random()*1.4,M.visible=!0,M.position.copy(ee[0]),T.copy(ee[0])}let O=15+Math.random()*25;function V(){if(!r.passSeed)return;let Z=Math.random()<.5?-1:1,z=new b(i.x-Z*2.3,i.y+.5+Math.random()*.7,i.z-1.3+Math.random()*2.4);r.passSeed(z,new b(Z*(.07+Math.random()*.05),.012,(Math.random()-.5)*.02))}let U=new b,k=new xe,W=new b,K=0;for(let Z=0;Z<wg;Z++)g(Z,null,null,8+Math.random()*18),h[Z]=Math.random()*u[Z];return{group:s,warm:[new rt(x,w)],shed(Z,z,J){let H=2+Math.floor(Math.random()*2);for(let ee=0;ee<H;ee++){let we=m();if(we<0)break;W.copy(z).multiplyScalar(.06+Math.random()*.08),W.x+=(Math.random()-.5)*.08,W.y+=.02+Math.random()*.06,W.z+=(Math.random()-.5)*.08,g(we,new b(Z.x+(Math.random()-.5)*.08,Z.y+(Math.random()-.5)*.12,Z.z+(Math.random()-.5)*.08),W,4+Math.random()*5),d[we]*=.8}if(!J)return;let ue=new rt(x,w);ue.position.copy(Z),ue.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),ue.scale.setScalar(.01),s.add(ue),y.push({obj:ue,vel:z.clone().multiplyScalar(.3).add(new b(0,.1,0)),away:z.clone().multiplyScalar(.06),age:0,life:16+Math.random()*10,fall:.045+Math.random()*.03,phase:Math.random()*100,spin:(Math.random()-.5)*1.5})},flyBy:A,flyNear(Z,z){return M.visible&&M.position.distanceTo(Z)<z?M.position:null},update(Z){K+=Z,p.uniforms.uTime.value=K,n.getDrawingBufferSize(k),p.uniforms.uScale.value=k.y/(2*Math.tan(ut.degToRad(t.fov)/2)),p.uniforms.uMinPx.value=1.3*n.getPixelRatio(),p.uniforms.uDpr.value=n.getPixelRatio();let z=r.dof?.();z&&(p.uniforms.uFocus.value=z.uFocus.value,p.uniforms.uAperture.value=z.uAperture.value,p.uniforms.uMaxCoc.value=z.uMaxCoc.value),U.set(Math.sin(K*.07)*.025+Math.sin(K*.19+1)*.01,Math.sin(K*.11)*.006,Math.cos(K*.05)*.015);let J=0;for(let H=0;H<Zi;H++)u[H]>=0&&J++;for(let H=0;H<Zi;H++){if(u[H]<0){a[H]=0,J<wg&&Math.random()<Z*2&&(g(H,null,null,10+Math.random()*18),J++);continue}if(h[H]+=Z,h[H]>u[H]){u[H]=-1,a[H]=0;continue}let ue=l[H]*50,ee=K*.4+ue;W.set(Math.sin(ee*1.3)*.012,Math.sin(ee*.9+2)*.008-.004,Math.cos(ee*1.1)*.01).add(U),c[H].lerp(W,1-Math.exp(-Z*.8)),o[H*3]+=c[H].x*Z,o[H*3+1]+=c[H].y*Z,o[H*3+2]+=c[H].z*Z;let we=h[H]/u[H];a[H]=d[H]*Math.min(1,we*6,(1-we)*6)}f.attributes.position.needsUpdate=!0,f.attributes.aSize.needsUpdate=!0;for(let H of y){H.age+=Z;let ue=K+H.phase;W.set(Math.sin(ue*1.4)*.05,-H.fall+Math.sin(ue*2.8)*.012,Math.cos(ue*1.1)*.03).add(U).addScaledVector(H.away,Math.exp(-H.age*.25)),H.vel.lerp(W,1-Math.exp(-Z*1.2)),H.obj.position.addScaledVector(H.vel,Z),H.obj.rotation.y+=H.spin*Z,H.obj.rotation.z=Math.sin(ue*1.4)*.6,H.obj.rotation.x=.3+Math.cos(ue*1.1)*.35,H.obj.scale.setScalar(Math.max(0,Math.min(1,H.age*3,(H.life-H.age)*.5)))}for(let H=y.length-1;H>=0;H--)y[H].age>y[H].life&&(s.remove(y[H].obj),y.splice(H,1));if(Z>0&&K>I&&!M.visible&&(A(),I=K+50+Math.random()*70),M.visible&&P)if(D+=Z/C,D>=1)M.visible=!1,P=null;else{T.copy(M.position),P.getPointAt(ut.clamp(D+.8*Math.sin(Math.PI*2*D)/(Math.PI*2),0,1),M.position),M.position.x+=Math.sin(K*37)*.006,M.position.y+=Math.sin(K*29+1)*.008;let H=M.position.x-T.x,ue=M.position.z-T.z;if(H*H+ue*ue>1e-8){let we=Math.atan2(H,ue);L=lh(L,we,6,Z)}M.rotation.set(ut.clamp(-(M.position.y-T.y)/Math.max(Z,.001)*.4,-.3,.3),L,0,"YXZ");let ee=Math.sin(K*210)*.7;N[0].rotation.z=ee,N[1].rotation.z=-ee}Z>0&&K>O&&(V(),O=K+35+Math.random()*45)}}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var li=Uint8Array,Po=Uint16Array,HM=Int32Array,Sg=new li([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Eg=new li([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),VM=new li([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tg=function(r,e){for(var t=new Po(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new HM(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},Ag=Tg(Sg,2),Rg=Ag.b,GM=Ag.r;Rg[28]=258,GM[258]=28;var Cg=Tg(Eg,0),WM=Cg.b,uR=Cg.r,zd=new Po(32768);for(Bt=0;Bt<32768;++Bt)_r=(Bt&43690)>>1|(Bt&21845)<<1,_r=(_r&52428)>>2|(_r&13107)<<2,_r=(_r&61680)>>4|(_r&3855)<<4,zd[Bt]=((_r&65280)>>8|(_r&255)<<8)>>1;var _r,Bt,Ka=(function(r,e,t){for(var n=r.length,i=0,s=new Po(e);i<n;++i)r[i]&&++s[r[i]-1];var o=new Po(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(t){a=new Po(1<<e);var l=15-e;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=e-r[i],u=o[r[i]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)a[zd[u]>>l]=c}else for(a=new Po(n),i=0;i<n;++i)r[i]&&(a[i]=zd[o[r[i]-1]++]>>15-r[i]);return a}),$a=new li(288);for(Bt=0;Bt<144;++Bt)$a[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)$a[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)$a[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)$a[Bt]=8;var Bt,Pg=new li(32);for(Bt=0;Bt<32;++Bt)Pg[Bt]=5;var Bt;var XM=Ka($a,9,1);var qM=Ka(Pg,5,1),Od=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},Fi=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},kd=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},YM=function(r){return(r+7)/8|0},ZM=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new li(r.subarray(e,t))};var KM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ni=function(r,e,t){var n=new Error(e||KM[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Ni),!t)throw n;return n},$M=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new li(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new li(i*3));var c=function(ce){var _e=t.length;if(ce>_e){var We=new li(Math.max(_e*2,ce));We.set(t),t=We}},h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,p=e.d,v=e.m,g=e.n,m=i*8;do{if(!f){h=Fi(r,u,1);var x=Fi(r,u+1,3);if(u+=3,x)if(x==1)f=XM,p=qM,v=9,g=5;else if(x==2){var S=Fi(r,u,31)+257,_=Fi(r,u+10,15)+4,E=S+Fi(r,u+5,31)+1;u+=14;for(var N=new li(E),P=new li(19),D=0;D<_;++D)P[VM[D]]=Fi(r,u+D*3,7);u+=_*3;for(var C=Od(P),I=(1<<C)-1,T=Ka(P,C,1),D=0;D<E;){var L=T[Fi(r,u,I)];u+=L&15;var w=L>>4;if(w<16)N[D++]=w;else{var A=0,O=0;for(w==16?(O=3+Fi(r,u,3),u+=2,A=N[D-1]):w==17?(O=3+Fi(r,u,7),u+=3):w==18&&(O=11+Fi(r,u,127),u+=7);O--;)N[D++]=A}}var V=N.subarray(0,S),U=N.subarray(S);v=Od(V),g=Od(U),f=Ka(V,v,1),p=Ka(U,g,1)}else Ni(1);else{var w=YM(u)+4,y=r[w-4]|r[w-3]<<8,M=w+y;if(M>i){l&&Ni(0);break}a&&c(d+y),t.set(r.subarray(w,M),d),e.b=d+=y,e.p=u=M*8,e.f=h;continue}if(u>m){l&&Ni(0);break}}a&&c(d+131072);for(var k=(1<<v)-1,W=(1<<g)-1,K=u;;K=u){var A=f[kd(r,u)&k],Z=A>>4;if(u+=A&15,u>m){l&&Ni(0);break}if(A||Ni(2),Z<256)t[d++]=Z;else if(Z==256){K=u,f=null;break}else{var z=Z-254;if(Z>264){var D=Z-257,J=Sg[D];z=Fi(r,u,(1<<J)-1)+Rg[D],u+=J}var H=p[kd(r,u)&W],ue=H>>4;H||Ni(3),u+=H&15;var U=WM[ue];if(ue>3){var J=Eg[ue];U+=kd(r,u)&(1<<J)-1,u+=J}if(u>m){l&&Ni(0);break}a&&c(d+131072);var ee=d+z;if(d<U){var we=s-U,Ge=Math.min(U,ee);for(we+d<0&&Ni(3);d<Ge;++d)t[d]=n[we+d]}for(;d<ee;++d)t[d]=t[d-U]}}e.l=f,e.p=K,e.b=d,e.f=h,f&&(h=1,e.m=v,e.d=p,e.n=g)}while(!h);return d!=t.length&&o?ZM(t,0,d):t.subarray(0,d)};var JM=new li(0);var jM=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Ni(6,"invalid gzip data");var e=r[3],t=10;e&4&&(t+=(r[10]|r[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!r[t++]);return t+(e&2)},QM=function(r){var e=r.length;return(r[e-4]|r[e-3]<<8|r[e-2]<<16|r[e-1]<<24)>>>0};function Ig(r,e){var t=jM(r);return t+8>r.length&&Ni(6,"invalid gzip data"),$M(r.subarray(t,-8),{i:2},e&&e.out||new li(QM(r)),e&&e.dictionary)}var eS=typeof TextDecoder<"u"&&new TextDecoder,tS=0;try{eS.decode(JM,{stream:!0}),tS=1}catch{}function nS(r,e,t){for(let[n,i,s,o]of e){let a=new DataView(r.buffer,r.byteOffset+n,i*s*o),l=new Uint8Array(a.byteLength),c=r.subarray(n,n+a.byteLength);t&&l.set(c);for(let h=0;h<s;++h){let u=0;for(let d=0;d<i;++d){let f=(d*s+h)*o,p=h*o*i+d;if(t){let v=0;for(let g=0;g<o;++g)v|=l[p+g*i]<<g*8;u=u+(v>>>1^-(v&1))|0,o===2?a.setUint16(f,u,!0):a.setUint32(f,u,!0)}else{let v=o===2?a.getUint16(f,!0):a.getInt32(f,!0),g=o===2?v-u<<16>>16:v-u|0,m=g<<1^g>>31;for(let x=0;x<o;++x)l[p+x*i]=m>>>x*8;u=v}}}t||c.set(l)}return r}function Lg(r,e,t){let{offset:n,length:i,total:s,ranges:o}=t;if(r.byteLength!==s-i||e.byteLength!==i)throw Error("Incomplete branch data");let a=new Uint8Array(s);return a.set(r.subarray(0,n)),a.set(e,n),a.set(r.subarray(n),n+i),nS(a,o,!0)}async function Fg(r,e){let t=await fetch(document.getElementById(r).href);if(!t.ok)throw Error(r+" HTTP "+t.status);if(e&&typeof DecompressionStream=="function"&&t.body){let i=t.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(i).arrayBuffer())}let n=new Uint8Array(await t.arrayBuffer());return e?Ig(n):n}async function Ng(){let[r,e]=await Promise.all([Fg("branch-data",!0),Fg("branch-normal",!1)]);return Lg(r,e,De)}function Dg(r,e,t){return e||t?"full":r==="sleep"||r==="rest"?r:"full"}function Ug(r,e,t){let n=r.fieldTarget,i=e.u,s=0,o=0,a=NaN,l=!1,c=!0,h=0,u={mode:"full",bakes:0,hits:0,switches:0,bytes:0};function d(){l=!1,u.bytes=0,r.dof.tField.value=i.field.value=null}n.addEventListener("dispose",d);function f(g){g===c&&(!g||n.samples===h)||(n.dispose(),c=g,n.depthBuffer=g,n.samples=g?h:0,n.texture.type=g?Bn:xn,n.texture.format=g?In:mi)}function p(g,m,x){(s!==g||o!==m||i.aspect.value!==a)&&(d(),s=g,o=m,a=i.aspect.value),h=x}function v(g,m){if(m&&f(!0),(m||!t||s*o>3840*2160||i.drift.value.lengthSq()>1e-16)&&(g="full"),r.dof.uCached.value=i.cached.value=!1,g!=="full"){if(l)u.hits++;else{f(!1),i.baking.value=!0;try{r.drawField(e.material)}finally{i.baking.value=!1}r.dof.tField.value=i.field.value=n.texture,u.bytes=s*o*4,u.bakes++,l=!0}r.dof.uCached.value=i.cached.value=!0}g!==u.mode&&u.switches++,u.mode=g}return{resize:p,select:v,stats:u}}var Hd=new b(1.52,.76,3.05),Vd=.12,Hh=.04,Gd=.002;function iS(r,e,t,n){let i=r.index,s=r.getAttribute("position"),o=r.getAttribute("normal"),a=[],l=Array.from({length:e},()=>[]),c=new Float64Array(s.count),h=new Float64Array(s.count);for(let M=0;M<s.count;M++){let S=s.getX(M),_=.22+.78*ut.smoothstep(Math.abs(S-n),.14,.24);c[M]=t*_*ut.smoothstep(S,-3.2,-2.6),h[M]=Math.max(0,(S+3)*.20833)**2}let u=new b,d=new b,f=new b,p=new b,v=new b,g=new b;function m(M,S,_){M.fromBufferAttribute(s,S).addScaledVector(u.fromBufferAttribute(o,S),c[S]*_)}function x(M,S,_){let E=!1;for(let N=1;N<=e;N++){let P=N/e;m(d,M,P),m(f,S,P),m(p,_,P),f.sub(d),p.sub(d),d.sub(Hd),v.crossVectors(f,p),g.copy(p).multiplyScalar(h[S]-h[M]).addScaledVector(f,h[M]-h[_]);let D=v.length(),C=Hh*g.length(),I=Hh*h[M]*D+d.length()*C,T=d.dot(v)-I-1e-4*(f.length()+p.length())-1e-7;T<=Vd*(D+C)&&(E=!0),T<=Gd*(D+C)&&l[N-1].push(M,S,_)}return E}for(let M=0;M<i.count;M+=3){let S=i.getX(M),_=i.getX(M+1),E=i.getX(M+2);x(S,_,E)&&a.push(S,_,E)}let w=s.count>65535?ls:Ti,y=new w(l.flat(),1);return{front:new w(a,1),data:y,counts:l.map(M=>M.length)}}function Bg(r,e,t){let n=r?.children[0],i=r?.userData.feltHeight,s=new $e;if(!r||!(n instanceof rt)||!n.geometry.index||!Number.isFinite(i)||!r.children.every(f=>f instanceof rt&&f.geometry===n.geometry&&f.material.side===di&&!f.castShadow&&f.matrixWorld.equals(s)))return;let o=n.geometry,a=o.index,{front:l,data:c,counts:h}=iS(o,r.children.length,i,t),u=0;for(let[f,p]of r.children.entries()){let v=h[f],g=u;u+=v,p.onBeforeRender=()=>{o.index===c&&o.setDrawRange(g,v)}}let d=new b;return(f,p=!1)=>{d.setFromMatrixPosition(f.matrixWorld);let v=f instanceof ln&&d.distanceToSquared(Hd)<Vd*Vd&&e.lengthSq()<Hh*Hh,g=p&&d.distanceToSquared(Hd)<Gd*Gd,m=v?g?c:l:a;o.index!==m&&(o.setIndex(m),o.setDrawRange(0,1/0))}}function rS(r){let e=r.getAttribute("position"),t=r.getAttribute("uv"),n=r.getAttribute("normal"),i=(r.index?.count??e.count)/3,s=new Float32Array(i*12),o=new Float32Array(i*12),a=new Float32Array(i*8),l=new Float32Array(i*8),c=new Float32Array(i*12),h=new Float32Array(i*12),u=new Uint32Array(i*6),d=new b,f=new b,p=new b,v=new b,g=y=>r.index?r.index.getX(y):y,m=0,x=0;for(let y=0;y<i*3;y+=3){let M=g(y),S=g(y+1),_=g(y+2),E=Math.abs(t.getY(_)-t.getY(M))>.5;d.fromBufferAttribute(e,M),f.fromBufferAttribute(e,S),v.subVectors(f,d).multiplyScalar(.5),d.add(v),p.fromBufferAttribute(e,_).sub(d),u[x++]=m,u[x++]=m+1,u[x++]=m+2,E&&(u[x++]=m+2,u[x++]=m+1,u[x++]=m+3);for(let N=0;N<(E?4:3);N++,m++){let P=N===0?M:N===1?S:_;f.fromBufferAttribute(e,P),(E&&N<2?d:f).toArray(s,m*3),f.fromBufferAttribute(n,P).toArray(o,m*3),a[m*2]=t.getX(P),a[m*2+1]=t.getY(P),E&&(p.toArray(c,m*3),v.toArray(h,m*3),l[m*2]=N%2?1:-1,l[m*2+1]=N<2?0:1)}}let w=(y,M,S)=>r.setAttribute(y,new xt(M.subarray(0,m*S),S));w("position",s,3),w("normal",o,3),w("uv",a,2),w("hairCorner",l,2),w("hairAxis",c,3),w("hairEdge",h,3),r.setIndex(new xt(u.subarray(0,x),1))}var sS=`
  vHair = vec4(0.);
  if (hairCorner.x != 0.) {
    float z = max(.001, -mvPosition.z);
    float scalePx = .5 * hairHeight * projectionMatrix[1][1] / z;
    vec3 d = mat3(modelViewMatrix) * hairAxis;
    vec3 e = mat3(modelViewMatrix) * hairEdge;
    vec2 axisPx = (d.xy + mvPosition.xy * (d.z / z)) * scalePx;
    vec2 edgePx = (e.xy + mvPosition.xy * (e.z / z)) * scalePx;
    float len = max(.001, length(axisPx));
    vec2 side = vec2(axisPx.y, -axisPx.x) / len;
    float signedWidth = dot(edgePx, side);
    float radius = abs(signedWidth) * (1. - hairCorner.y);
    float lateral = hairCorner.x * (radius + 1.);
    gl_Position.xy += side * sign(signedWidth) * lateral
                    * vec2(projectionMatrix[0][0], projectionMatrix[1][1]) / scalePx;
    vHair = vec4(lateral, radius, hairCorner.y * len, len);
  }
`,oS=`
  if (vHair.w > 0.) {
    float r = max(0., vHair.y);
    float coverage = smoothstep(-.78, .78, vHair.x + r) - smoothstep(-.78, .78, vHair.x - r);
    float fine = 1. - smoothstep(.25, 1.4, r);
    diffuseColor.a *= coverage * smoothstep(0., .85, vHair.z);
    if (diffuseColor.a < .015) discard;
    diffuseColor.rgb *= mix(vec3(1.), vec3(.82, .91, .65), fine);
  }
`;function Og(r){let e={value:1},t=new Set;for(let n of["hairs","twig.hairs"]){let i=r.getObjectByName(n);!(i instanceof rt)||!(i.material instanceof Pt)||(rS(i.geometry),t.add(i.material))}for(let n of t){n.transparent=!0,n.depthWrite=!0,n.forceSinglePass=!0;let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"|branch-hairs",n.onBeforeCompile=(o,a)=>{i.call(n,o,a),o.uniforms.hairHeight=e,o.vertexShader=`uniform float hairHeight;
        attribute vec3 hairAxis, hairEdge;
        attribute vec2 hairCorner;
        varying vec4 vHair;
      `+o.vertexShader.replace("#include <project_vertex>","#include <project_vertex>"+sS),o.fragmentShader=`varying vec4 vHair;
`+o.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>"+oS)}}return e}function kg(r,e){if(typeof ImageBitmap>"u")return;let t=new Set,n=new Set;e.traverse(i=>{if(i instanceof rt)for(let s of Array.isArray(i.material)?i.material:[i.material])for(let o of Object.values(s))o instanceof cn&&o.image instanceof ImageBitmap&&(t.add(o),n.add(o.image))});for(let i of t)r.initTexture(i);for(let i of n)i.close()}function zg(){let r=document.createElement("canvas");r.width=1280,r.height=800;let e=r.getContext("2d"),t=tn(27538);e.fillStyle="black",e.fillRect(0,0,r.width,r.height),e.globalCompositeOperation="lighter",e.scale(.8,.8);function n(s,o,a,l,c,h){e.save(),e.translate(s,o),e.rotate(a);let u=l*(.23*t()-.115);e.beginPath(),e.moveTo(0,-c),e.quadraticCurveTo(.46*l,u-c*.62,l,0),e.quadraticCurveTo(.46*l,u+c*.62,0,c),e.fill();let d=h?5:10;for(let f=0;f<d;++f){let p=.13+.87*(f+t())/d,v=(.32+t()*1.17)*(f%2?1:-1),g=2*p*(1-p)*u;if(h)n(p*l,g,v,l*(.26+.31*t()),c*.35,h-1);else{e.save(),e.translate(p*l,g),e.rotate(v);let m=l*(.31+.47*t());e.globalAlpha=.28+t()*.67,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.07*m,-.2*m,.45*m,-.18*m,m,0),e.bezierCurveTo(.64*m,.04*m,.39*m,.36*m,0,0),e.fill(),e.restore()}}e.restore()}function i(s,o,a){let l=a*(.4-t());e.beginPath(),e.moveTo(s-a,1020),e.bezierCurveTo(s-a*.6,460,s+o*.76-a*.55+l,450,s+o-a*.44,-70),e.lineTo(s+o+a*.47,-70),e.bezierCurveTo(s+o*.76+a*.61+l,450,s+a*.52,550,s+a,1020),e.fill()}e.fillStyle="#730000";for(let s=0;s<20;++s){let o=1600*t();i(o,190*(t()-.5),12+36*t()),n(o,-5,.31+2.53*t(),195+375*t(),10,2),n(o,1010,-1.46+t()-.5,175+244*t(),7,2)}return e.fillStyle="#00da00",i(66,143,92),i(338,108,55),i(1357,-117,68),i(1578,-107,122),n(167,367,-.57,435,17,2),n(401,582,-.97,530,25,2),n(1278,421,-2.13,340,11,2),n(1503,379,-2.34,501,25,2),n(666,-40,.48,292,8,2),e.fillStyle="#0000ff",n(9,264,-.22,335,16,1),n(150,-29,.71,243,8,1),n(1580,67,2.55,368,14,1),n(1620,682,3.56,309,12,1),n(1185,1028,-.31,351,6,1),n(-80,917,-.43,537,13,1),new Ci(r)}function Hg(r){let e=new Uint32Array(512);for(let t=r.length-1;t>=0;t--){let n=r[t],i=n.x*12+16,s=n.y*12+8,o=(n.z+1e-4)*12;if(t>=255||i-o<0||i+o>=32||s-o<0||s+o>=16)return null;for(let a=Math.floor(s-o);a<=s+o;a++)for(let l=Math.floor(i-o);l<=i+o;l++){let c=a*32+l;if(e[c]>>>24)return null;e[c]=e[c]<<8|t+1}}return e}function Vg(r,e){let t=document.createElement("canvas");t.width=1536,t.height=960;let n=t.getContext("2d"),i=tn(r);n.fillStyle="black",n.fillRect(0,0,1536,960);function s(l,c,h,u,d){n.save(),n.translate(l,c),n.rotate(u),n.fillStyle="rgba(255,255,255,"+d+")",n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(.18*h,-.27*h,.58*h,-.18*h,h,0),n.bezierCurveTo(.61*h,.04*h,.47*h,.26*h,0,0),n.fill(),n.restore()}function o(l,c,h,u,d){let f=Math.cos(u),p=Math.sin(u),v=(i()-.5)*.3;n.beginPath(),n.moveTo(l,c),n.quadraticCurveTo(l+h*(f*.56-p*v),c+h*(p*.56+f*v),l+f*h,c+p*h),n.strokeStyle="rgba(255,255,255,.66)",n.lineWidth=Math.max(.8,h*(.019+d*.009)),n.stroke();for(let g=0;g<6;g++){let m=.15+.16*g,x=g%2?1:-1,w=(1-m)*m*2*v,y=l+(f*m-p*w)*h,M=c+(p*m+f*w)*h;d>0?o(y,M,h*(.27+i()*.28),u+x*(.42+i()*.96),d-1):s(y,M,h*(.53+i()*.63),u+x*(.19+i()*1.37),.32+i()*.67)}}if(e)o(-80,773,402,-.65,1),o(1518,-50,426,2.29,1),o(850,1080,505,-.53,1),o(232,-80,270,2.08,1),o(1645,632,348,3.41,1);else{for(let l=0;l<24;l++){let c=i()*1720-90;n.fillStyle="rgba(255,255,255,"+(.09+i()*.24)+")",n.save(),n.translate(c,938),n.rotate((i()-.5)*.52),n.fillRect(-10,-1160,5+i()*92,1260),n.restore();let h=i()>.57;o(c,h?-20:1e3,(h?165:310)+i()*363,(h?1:-1)*(.48+i()*2.16),2)}for(let l=0;l<1400;l++)s(i()*1680-80,i()*1010-25,17+i()*109,i()*6.28,.07+i()*.37)}let a=new Ci(t);return a.minFilter=vf,a}var lS=`
  varying vec2 vUv;
  uniform sampler2D leaves, field;
  uniform bool baking, cached;
  uniform float sun,amber,mist,dark,uTime,aspect,wind,cloud,haze,azimuth;
  uniform vec2 drift;
  uniform vec4 spots[36];
  varying vec3 forestLens;
  uniform sampler2D trees;

  float penumbra(float x) { return exp(-x*x); }

  vec3 morning(vec2 uv, vec3 grove, float opening, float breeze, float glints) {
    float tall=1.-smoothstep(.52,1.32,aspect);
    float focal=mix(2.74,1.07,tall)/forestLens.z;
    vec2 crop=mix(vec2(.91),vec2(.49,.92),tall)*clamp(.68+.32*focal,.70,1.04);
    vec2 q=(uv-.5)*crop+.5;
    vec2 dolly=vec2(.15,.31)*forestLens.xy+.008*drift;
    vec2 sway=vec2(breeze,.2*breeze);
    // The closer the lens focuses on the throat, the softer the tree line.
    float blur=clamp((1.-focal)*3.,0.,2.);
    float distant=textureLod(trees,q-dolly+sway*.32,3.8+blur).r;
    float woods=textureLod(trees,q-dolly*.52+sway*.71,2.35+blur).g;
    float close=textureLod(trees,q-dolly*.15+sway*1.53,3.6+blur).b;
    vec3 shade=vec3(.006,.027,.031);
    float drape=1.-.85*woods;
    vec3 daylight=grove*(1.-.29*distant-.36*woods)+shade*.32;
    daylight=mix(daylight,shade,.67*close);
    if (amber>.001) {
      vec2 glow=(q-vec2(.56,.65)+.4*dolly)*vec2(1.63,1.);
      float windowLight=exp(-7.1*dot(glow,glow));
      daylight+=amber*vec3(.39,.11,.024)*windowLight*
                (.18+.82*opening)*(1.-.86*close)*(1.-.8*woods)*(1.-.66*distant);
    }
    if(mist<.001) return daylight;

    // Project broken crown openings towards the sun. Beams widen and
    // lose contrast with distance from the opening above the flower.
    float portrait=1.-smoothstep(.92,1.16,aspect);
    vec2 gap=vec2(.666-.053*tall,.863-.238*portrait)+dolly;
    vec2 delta=q-gap;
    vec2 metric=delta*vec2(1.64,1.+.52*tall);
    float nearSun=dot(metric,metric);
    float halo=exp(-6.3*nearSun);
    float veil=exp(-48.*nearSun);
    float beamDistance=max(.11,.198-delta.y);
    float u=(delta.x-.078)/beamDistance+.006*sin(uTime*.43)+breeze;
    float lit=.64*penumbra((u+.395)/.119)+.46*penumbra((u+.207)/.029)+
              .82*penumbra((u+.764)/.068)+.34*penumbra((u+.61)/.043)+
              .28*penumbra((u+.075)/.076)+.52*penumbra((u+.535)/.023);
    float gaps=textureLod(trees,vec2(.7+u*.37+breeze*.76,.879),2.5).r;
    float shafts=lit*(1.-.68*gaps)*exp(-1.56*beamDistance)*(1.-.51*cloud)*smoothstep(.058,.19,.215-delta.y);
    float airLight=(.08+.34*opening+.32*halo)*(1.-.8*distant);
    vec3 sunbeam=vec3(1.,.625,.22);
    vec3 distantSky=vec3(.26,.51,.30)*airLight+vec3(.006,.038,.042);
    distantSky+=sunbeam*halo*(.245-.217*distant);
    vec3 forest=mix(shade,distantSky,drape);
    forest+=sunbeam*shafts*(.51+.51*drape);
    forest+=vec3(1.,.81,.48)*veil*(.68+2.14*exp(-227.*nearSun))*(1.-.85*distant)*(1.-.75*woods);
    forest+=grove*.18+glints*sunbeam*(.37+.31*halo);
    forest=mix(forest,shade*vec3(.5,.74,.55),.91*close);
    float crown=mix(.28*smoothstep(.8,.99,uv.y),.84*smoothstep(.59,.76,uv.y),portrait);
    return mix(daylight,forest*(1.-crown)*(.41+.59*smoothstep(.04,.63,uv.y)),mist);
  }

  #ifdef INDEXED_SPOTS
    uniform highp uvec4 spotIndex[128];
  #endif
  float highlights(vec2 pane, vec2 parallax) {
    float glints=0.;
    #ifdef INDEXED_SPOTS
    ivec2 cell=ivec2(floor((pane-parallax*.007)*${12}.0))+ivec2(16,8);
    cell=clamp(cell,ivec2(0),ivec2(31,15));
    uint candidates=spotIndex[cell.y*8+(cell.x>>2)][cell.x&3];
    for(int j=0;j<4;j++){
      int i=int(candidates&255u)-1;
      candidates>>=8u;
      if(i<0) break;
    #else
    for(int i=0;i<36;i++){
    #endif
      vec4 s=spots[i]; vec2 d=pane-s.xy-parallax*.007;
      float q=dot(d,d)/(s.z*s.z);
      if(q<1.){
        float disc=1.-smoothstep(.66,1.,q);
        glints+=disc*(.7+.47*smoothstep(.31,.9,q))*s.w;
      }
    }
    return glints;
  }
  void main(){
    float t=uTime;
    vec2 uv=vUv;
    vec2 pane=(uv-.5)*vec2(aspect,1.);
    // Stable background plate. Never bake illumination, haze, movement
    // or branch shadows. G is the lens rotation before conversion to radians.
    if (baking) {
      float spin=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
      gl_FragColor=vec4(highlights(pane,vec2(0.)),spin,0.,1.);
      return;
    }
    vec2 p=(uv-.5)*min(vec2(aspect/1.6,1.6/aspect),vec2(1.))*.91+.5;
    float breeze=-wind*.006+sin(t*.31+p.y*6.)*.002+sin(t*.51+p.x*11.)*.0018;
    float shade=texture2D(leaves,p+vec2(breeze,0.)+drift*.004).r;
    float mid=texture2D(leaves,p*.77+vec2(.13,.21)-drift*.006).g;
    float foreground=texture2D(leaves,p+vec2(breeze*2.,breeze*.34)-drift*.012).b;
    float open=clamp(1.04-shade*.86-mid*.55,0.,1.);
    vec2 east=vec2(-.28+azimuth,.44);
    float halo=exp(-2.9*dot(pane-east,pane-east));
    float depth=smoothstep(-.28,1.22,uv.y*.53+open*.89+halo*.32);
    vec3 base=mix(vec3(.009,.022,.039),vec3(.013,.055,.045),sun);
    vec3 green=mix(vec3(.028,.089,.13),vec3(.151,.347,.155),sun);
    green=mix(green,vec3(.277,.170,.102),amber*.86);
    green=mix(green,vec3(.218,.354,.249),mist*.71);
    vec3 sky=mix(vec3(.35,.58,.72),vec3(1.,1.,.56),sun);
    sky=mix(sky,vec3(1.,.39,.087),amber);
    sky=mix(sky,vec3(1.,.77,.42),mist);
    vec3 col=mix(base,green,depth*depth*.94);
    float path=pane.x-(.54-.55*azimuth)*pane.y+.57+breeze-azimuth;
    float shafts=.5+.27*sin(path*33.)+.15*sin(path*49.)+.08*sin(path*102.);
    float fog=halo*open*(.05+sun*.095+mist*.44+amber*.4);
    col+=sky*(fog*(.55+.8*shafts)+mist*.04);
    float glints=cached ? texelFetch(field,ivec2(gl_FragCoord.xy),0).r : highlights(pane,drift);
    col+=sky*glints*(.075+.4*sun+.28*amber+.22*mist)*(.51+halo+open);
    // Moving light shafts break up cloud cover without another texture pass.
    col*=1.-cloud*(.11+.18*shafts);
    col=mix(col,vec3(.41,.56,.52),haze*sun*(.07+.08*open));
    col=mix(col,base*vec3(.73,1.18,.9),min(.93,foreground*.86));
    col*=mix(1.,.48,dark)*(.82+.18*smoothstep(.0,.64,uv.y));
    if (dark < .999)
      col = mix(col, morning(uv, col, open, breeze, glints), 1. - smoothstep(.01, .999, dark));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Gg(r,e){let t=tn(639),n=Array.from({length:36},(m,x)=>{let w=x<16?-.72+t()*.65:(t()-.5)*2.18;return new Nt(w,t()*.75-.23,.012+t()**2*.083,(.018+t()**2*.32)*(x<16?1:.56))}),i=Hg(n),s={spotIndex:{value:i},field:{value:null},cached:{value:!1},baking:{value:!1},trees:{value:zg()},leaves:{value:e(Vg(229,!1),Vg(44,!0))},spots:{value:n},sun:{value:1},amber:{value:0},mist:{value:0},dark:{value:0},wind:{value:0},cloud:{value:0},haze:{value:0},azimuth:{value:0},uTime:{value:0},aspect:{value:1},drift:{value:new xe}},o=new Xt({uniforms:s,defines:i?{INDEXED_SPOTS:1}:{},depthWrite:!1,fragmentShader:lS,vertexShader:`
      varying vec2 vUv;
      varying vec3 forestLens;
      void main(){
        vUv=uv;
        vec3 eye=vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z);
        forestLens=vec3(.94*eye.x-.337*eye.z,eye.y-.134,projectionMatrix[1].y);
        gl_Position=vec4(position.xy,1.,1.);
      }`}),a=new rt(new ii(2,2),o);a.frustumCulled=!1,a.renderOrder=1e3,r.add(a);let l=33,c=new dt,h=new Float32Array(l*3),u=new Float32Array(l),d=Array.from({length:l},()=>[t()*6.283,t()*6.283,t()*.68+.3,(t()-.5)*5.9,t()*1.96-.59,-.36-t()*1.94]);c.setAttribute("position",new xt(h,3)),c.setAttribute("power",new xt(u,1));let f=new Xt({transparent:!0,depthWrite:!1,blending:vs,uniforms:{uHeight:{value:1e3}},vertexShader:`
      attribute float power;
      uniform float uHeight;
      varying float glow;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(uHeight*(.042+.107*power)/(-mv.z),3.,92.);
        glow=power;
      }`,fragmentShader:`
      varying float glow;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float rr=dot(v,v);
        float a=exp(-rr*310.)+exp(-rr*26.)*.19;
        gl_FragColor=vec4(vec3(2.3,2.1,.57)*glow,a);
      }`}),p=new ti(c,f);p.frustumCulled=!1,r.add(p);let v=new b,g=0;return{material:o,u:s,update(m,x,w,y){s.uTime.value=m;let M=Math.min(1,s.dark.value+s.amber.value*.32)*(1-.32*Math.abs(s.wind.value));p.visible=M>.025,p.visible&&(w&&v.lerp(w,g===0?1:1-Math.exp(-y*3.5)),g+=((w?1:0)-g)*(1-Math.exp(-y*(w?1.8:1.2))),f.uniforms.uHeight.value=x,d.forEach(([S,_,E,N,P,D],C)=>{let I=m*E;if(h[3*C]=N+.12*s.wind.value*E+.32*Math.sin(I*.47+S)+.078*Math.cos(I*1.04+_),h[3*C+1]=P+.18*Math.cos(I*.75+_)+.07*Math.sin(I*1.29+S),h[3*C+2]=D+.42*Math.sin(I*.52+S),C<5&&g>.003){let T=g*(1-C*.04);h[3*C]+=(v.x+.22*Math.cos(I*2+S)-h[3*C])*T,h[3*C+1]+=(v.y+.17*Math.sin(I*2+_)-h[3*C+1])*T,h[3*C+2]+=(v.z-.25-h[3*C+2])*T}u[C]=M*(.05+.95*(.5+.5*Math.cos(I*1.92+S*6))**5)*(.5+.5*E)}),c.attributes.position.needsUpdate=!0,c.attributes.power.needsUpdate=!0)}}}var Wd=class{remaining;random;constructor(e){this.random=e,this.remaining=8+5*e()}step(e,t,n,i=!1){if(t.dark>=.55||n>=(i?1:2))return!1;let s=t.activity*(1-.44*t.gust)*(i?.45:1);return this.remaining-=e*s,this.remaining>0?!1:(this.remaining+=5+44*this.random()**1.45,!0)}};function Wg(r,e,t,n){let{swarm:i,...s}=r(e,t,n),o=new Wd(n),a=new b,l=0,c=0,h=0,u=0;function d(p,v,g){let m=.72;p.patch=void 0;for(let x of v){if(!x.open)continue;let w=(.15+.18*g.humidity)/(.65+p.position.distanceToSquared(x.mouth));m+=w,n()*m<w&&(p.patch=x)}p.patch?(c++,p.goal.copy(p.patch.mouth),p.goal.x+=.15*g.wind+(n()-.5)*.32,p.goal.y+=.09+n()*.18,p.goal.z+=.09+n()*.17):(p.goal.copy(p.home),p.goal.x+=(n()-.5)*.36,p.goal.y+=(n()-.5)*.2+.14*(g.sun-.65),p.goal.z+=(n()-.5)*.28),p.dartAt=p.age+.75+n()*1.9}function f(p,v,g,m,x,w,y,M){!y&&o.step(p,m,i.length,M)&&s.spawn()>=0&&l++,u=Math.max(u,i.length);for(let S of i){if(S.tame||S.state!=="fly"||(m.dark>=.55&&(S.life=S.age),S.age>=S.life))continue;S.evasion=Ve(.52+.23*m.sun-.2*m.gust);let _=w.distanceToSquared(S.position);S.age>S.dodgedUntil&&_<(y?.76**2:.27**2)&&(a.subVectors(S.position,w).normalize(),S.velocity.addScaledVector(a,1.7),S.goal.copy(S.position).addScaledVector(a,.47),S.dartAt=S.age+.64,S.dodgedUntil=S.age+1.25),S.age>S.dodgedUntil&&(S.age>=S.dartAt||S.patch&&!S.patch.open)&&d(S,x,m),S.velocity.x+=p*m.wind*(.82+1.9*m.gust);for(let E of i){if(E===S||E.state!=="fly")continue;let N=a.subVectors(S.position,E.position).length();N<.16&&S.velocity.addScaledVector(a.normalize(),p*6*(1-N/.16))}}s.update(p,v,g);for(let S of i)S.dodgedUntil>(S.lastDodge??0)&&(S.lastDodge=S.dodgedUntil,h++)}return{...s,update:f,explain:()=>({admitted:l,floralDarts:c,escapes:h,peak:u,current:i.map(p=>({id:p.id,tame:p.tame,state:p.state,evading:p.dodgedUntil>p.age,position:p.position.toArray()}))})}}var Xd=[.35,.55,.35,.7,95,0],Io="terminal",Ja=[-.23,0,.23];function Gh(r){return r<-.115?0:r>.115?2:1}function cS(r,e){return Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z)}var Vh=class{flowers=new Map;affinity;risk=[0,0,0];nectar=new Map;habituation;familiar=0;nextSafe=0;lastSafe=-10;constructor(e=Xd){(e.length!==6||!e.every((t,n)=>Number.isFinite(t)&&(n===4?t>=50&&t<=180:t>=0&&t<=1)))&&(e=Xd),this.affinity=e.slice(0,3),this.nectar.set(Io,{reward:e[3],refill:e[4]}),this.nectar.set("spire",{reward:.7,refill:95}),this.nectar.set("spray",{reward:.7,refill:95}),this.habituation=e[5]}summary(){let e=this.nectar.get(Io);return[...this.affinity,e.reward,e.refill,this.habituation]}others(e){let t=[],n=e?.length===4&&e.every(i=>Number.isFinite(i)&&i>=0&&i<=1);for(let i of["spire","spray"]){let s=this.nectar.get(i);n&&(s.reward=e[t.length],s.refill=50+130*e[t.length+1]),t.push(s.reward,(s.refill-50)/130)}return t}explain(){return{affinity:[...this.affinity],risk:[...this.risk],habituation:this.habituation,familiar:this.familiar,flowers:Array.from(this.flowers,([e,t])=>({id:e,...t,position:{...t.position}}))}}tick(e,t,n){for(let[i,s]of this.flowers)e-s.seen>600&&this.flowers.delete(i);for(let i=0;i<Ja.length;++i)this.risk[i]*=Math.exp(-t/85),this.affinity[i]+=(Xd[i]-this.affinity[i])*(1-Math.exp(-t/1600)),i===n&&(this.affinity[i]+=(1-this.affinity[i])*(1-Math.exp(-t/240)));this.habituation*=Math.exp(-t/2400),this.familiar*=Math.exp(-t/28)}safety(e){return this.affinity[e]-this.risk[e]}preferred(){let e=1;for(let t of[0,2])this.safety(t)>this.safety(e)&&(e=t);return e}danger(e,t){this.risk[e]=1,this.affinity[e]*=.67,this.habituation*=.55,this.familiar=0,this.nextSafe=t+12}safePass(e){let t=e-this.lastSafe>1.4;this.lastSafe=e,!(!t||e<this.nextSafe)&&(this.nextSafe=e+2,this.familiar+=.31*(1-this.familiar),this.habituation+=.045*(1-this.habituation))}get novelty(){return(1-.72*this.familiar)*(1-.58*this.habituation)}see(e,t,n){let i=this.flowers.get(e);if(i&&cS(i.position,t)<.32)return i.seen=n,i;if(!i&&this.flowers.size>=8){let a="",l=1/0;for(let[c,h]of this.flowers)h.seen<l&&(a=c,l=h.seen);this.flowers.delete(a)}let s=i?void 0:this.nectar.get(e),o={position:{x:t.x,y:t.y,z:t.z},seen:n,visited:null,depleted:!1,empty:0,yield:s?.reward??.7,refill:s?.refill??95,competition:-1e3,avoidUntil:0};return this.flowers.set(e,o),o}value(e,t){let n=this.flowers.get(e);if(!n||t<n.avoidUntil)return 0;let i=n.visited===null?1:Ve((t-n.visited)/n.refill),s=.38*Math.exp(-Math.max(0,t-n.competition)/32);return i*(.53+.47*n.yield)*(1-s)}visit(e,t,n,i,s,o=1){let a=this.see(e,t,n);if(s){a.avoidUntil=n+15+50*Ve(i),i>0&&(a.visited=n,a.depleted=!1);return}if(a.depleted&&a.visited!==null){let c=n-a.visited;if(c>12&&c<240){let h=Ve(i/o),u=Ve(c/Math.max(.15,h),50,180);(h<.94||u<a.refill)&&(a.refill+=.28*(u-a.refill))}}a.visited=n,a.depleted=!0,a.empty=i<.03?Math.min(4,a.empty+1):0,a.avoidUntil=n+(a.empty?48*2**(a.empty-1):i<.15?48:28),a.yield+=.38*(Ve(i)-a.yield);let l=this.nectar.get(e);l&&(l.reward=a.yield,l.refill=a.refill)}};var Xg=[{id:Io,capacity:1,seconds:81,lifetime:2480,aspect:0,age:.32,stock:.86},{id:"spire",capacity:.83,seconds:72,lifetime:1960,aspect:1,age:.74,stock:.61},{id:"spray",capacity:.69,seconds:105,lifetime:2770,aspect:-1,age:.14,stock:.33}],ja=class{profile;id;age;charge;openness=0;light=0;bird=0;insect=0;generated=0;lost=0;renewals=0;constructor(e,t,n){let i=this.profile=Xg[e];this.id=i.id,this.age=t??i.age,this.charge=Math.min(i.capacity,n??i.stock)}get open(){return this.openness>.43}drain(e,t){if(!this.open||!Number.isFinite(e)||e<=0)return 0;let n=Math.min(e,this.charge);return this.charge-=n,this[t]+=n,n}advance(e,t,n){let i=this.profile;this.light=t.sun*Ve(1-.47*t.cloud-.14*t.mist+.22*i.aspect*n),this.age+=e*(.16+.84*this.light)/i.lifetime,this.age>=1&&(this.age-=1,this.renewals++,this.lost+=this.charge,this.charge=0);let s=it((this.age-.035)/.14)*it((.985-this.age)/.16),o=s*(1-t.dark)*(.67+.33*it(this.light*1.6));e?this.openness+=(o-this.openness)*(1-Math.exp(-e*(2.75+.65*i.aspect))):this.openness=o;let a=this.age>.825?Math.max(0,this.charge-i.capacity*s):0;this.charge-=a,this.lost+=a;let l=e*i.capacity/i.seconds*s*(1-t.dark)*(.31+.69*this.light)*(.82+.25*t.humidity)*(1-.19*t.gust),c=Math.min(Math.max(0,i.capacity*s-this.charge),l);this.generated+=c,this.charge+=c}},Wh=.125,Xh=class{flowers;air;random;remainder=0;front=0;drift=0;gustTime=0;nextFront=0;nextWind=0;nextGust=0;bearing=0;ticks=0;constructor(e,t,n){this.random=e,(n?.length!==9||!n.every(i=>Number.isFinite(i)&&i>=0&&i<=1))&&(n=void 0),this.air={cloud:n?.[0]??.22,humidity:n?.[1]??.73,wind:n?2*n[2]-1:0,sun:t.sun,dark:t.dark,gust:0,mist:0,activity:0},this.flowers=Xg.map((i,s)=>new ja(s,n?.[3+2*s],n?.[4+2*s])),this.nextGust=6+e()*17,this.climate(0,t);for(let i of this.flowers)i.advance(0,this.air,Math.sin((12-t.t)*Math.PI/12))}climate(e,t){let n=this.air,i=this.random;(this.nextFront-=e)<=0&&(this.front=i(),this.nextFront=59+168*i()),(this.nextWind-=e)<=0&&(this.drift=(i()*2-1)*(.28+.31*this.front),this.nextWind=8+i()*32),(this.nextGust-=e)<=0&&(this.bearing=(this.drift<0?-1:1)*(.45+i()*.55),this.gustTime=0,this.nextGust=11+48*i()**2),this.gustTime+=e,n.gust=Math.abs(this.bearing)*it(this.gustTime/1.25)*it((5-this.gustTime)/3.75),n.wind+=(Ve(this.drift+Math.sign(this.bearing)*n.gust,-1,1)-n.wind)*(1-Math.exp(-e*2.4)),n.cloud+=(this.front-n.cloud)*(1-Math.exp(-e/27));let s=.48+.28*n.cloud+.17*(1-t.sun)+.12*t.mist+.06*t.amber;n.humidity+=(Ve(s)-n.humidity)*(1-Math.exp(-e/48)),n.mist=Ve(.5*t.mist+.24*t.amber+.46*it((n.humidity-.63)/.33)-.12*Math.abs(n.wind));let o=1-Math.exp(-e*1.5);n.sun+=(t.sun-n.sun)*o,n.dark+=(t.dark-n.dark)*o,Math.abs(n.sun-t.sun)<1e-5&&(n.sun=t.sun),Math.abs(n.dark-t.dark)<1e-5&&(n.dark=t.dark),n.activity=(1-n.dark)*it(n.sun/.76)*(1-.54*n.cloud)*(1-.72*Math.abs(n.wind))*(1-.23*n.mist)}advance(e,t){if(!(!Number.isFinite(e)||e<=0))for(this.remainder+=e;this.remainder+1e-9>=Wh;){this.remainder-=Wh,this.ticks++,this.climate(Wh,t);let n=Math.sin((12-t.t)*Math.PI/12);for(let i of this.flowers)i.advance(Wh,this.air,n)}}snapshot(){let e=this.air;return[e.cloud,e.humidity,(e.wind+1)/2,...this.flowers.flatMap(t=>[t.age,t.charge])]}explain(){return{ticks:this.ticks,air:{...this.air},flowers:this.flowers.map(e=>({id:e.id,stock:e.charge,capacity:e.profile.capacity,openness:e.openness,age:e.age,light:e.light,bird:e.bird,insect:e.insect,made:e.generated,lost:e.lost,renewals:e.renewals}))}}};function hS(){let r=new dt,e=[],t=[],n=[],i=65,s=30,o=new ye(9480751),a=new ye(14170165),l=new ye(16740423),c=new ye(16764774);for(let u=0;u<=s;u++){let d=u/s,f=it((d-.53)/.47);for(let p=0;p<=i;p++){let v=p*2*Math.PI/i,g=(.5+.5*Math.cos(v*5))**.65,m=(1-g)**3,x=(.009+.018*it(d*5)+.007*d+.06*f)*(1+.075*g-.32*m*f),w=.2*d+.029*g*f-.062*f**3-.019*m*f;e.push(x*Math.cos(v),x*Math.sin(v),w);let y=o.clone().lerp(a,it(d*3.8)).lerp(l,it((d-.28)*1.65));if(y.lerp(c,f*(.2+.55*g+.25*d)).multiplyScalar(.84+.22*g+.11*Math.sin(25*v)**4),t.push(y.r,y.g,y.b),u&&p){let M=u*(i+1)+p;n.push(M-i-2,M-i-1,M-1,M-1,M-i-1,M)}}}for(let u=0;u<5;u++){let d=(u+.5)*2*Math.PI/5,f=u%2?.004:0;for(let[p,v]of[[.116,.0018],[.174,.0012],[.18,.0052],[.186,4e-4]])for(let g=0;g<=8;g++){let m=g*Math.PI/4;if(e.push(.033*Math.cos(d)+v*Math.cos(m),.033*Math.sin(d)+v*Math.sin(m),p+f),t.push(c.r,c.g,c.b),p>.116&&g){let x=e.length/3-1;n.push(x-10,x-9,x-1,x-1,x-9,x)}}}r.setAttribute("position",new Je(e,3)),r.setAttribute("color",new Je(t,3)),r.setIndex(n),r.computeVertexNormals();let h=new Pt({vertexColors:!0,roughness:.8,side:Lt,emissive:2688770});return new rt(r,h)}var uS={terminal:{x:-.94,y:.33,z:.18,size:1,phase:0,color:16777215},spire:{x:-.94,y:.26,z:-.19,size:.9,phase:1.7,color:16767694},spray:{x:-.86,y:.38,z:.33,size:.89,phase:4.1,color:16772296}};function qg(r,e){let t=e??new ja(0),{id:n}=t,i=uS[n],s=hS();s.name="flower."+n,s.receiveShadow=!0,r.add(s);let o=new b(0,0,1),a=new b,l=new b,c=new b,h=new ye(12367719),u=new ye(i.color),d=new ye(11766626),f=t.openness,p=0,v=0;return{id:n,mouth:l,nectar:c,get charge(){return t.charge},get open(){return t.open},drain(g){return t.drain(g,"bird")},brush(g=1){p=1,v=g},update(g,m,x,w,y,M=0,S=0){e||t.advance(m,{dark:w,sun:1-w,cloud:0,activity:0,wind:M,gust:0,humidity:.72,mist:0},0),p=Math.max(0,p-m*1.35),f+=(t.openness-f)*(1-Math.exp(-m*8));let _=t.age,E=it((_-.82)/.15),N=it((_-.975)/.025),P=x+i.phase,D=.031*Math.sin(1.16*P)+.055*p*v*Math.sin((1-p)*2*Math.PI),C=M*(y?1-.55*S:1);a.set(i.x,i.y+D-.07*S-.15*E*(1-N)-.046*C,i.z+.06*Math.cos(.62*P)+.036*C).normalize(),s.position.copy(g).addScaledVector(a,-.014),s.quaternion.setFromUnitVectors(o,a),s.rotateZ(.32+i.phase+Math.sin(P*.72)*.065+.07*M);let I=i.size*(.15+.85*f),T=i.size*(.24+.76*f);s.scale.set(I,I,T),s.material.color.copy(h).lerp(u,it(_/.19)).lerp(d,E).lerp(h,N),s.material.emissiveIntensity=.12+.53*f*(1-w),l.copy(s.position).addScaledVector(a,.177*T),c.copy(s.position).addScaledVector(a,.126*T)}}}var nn=b;function fS(r,e){let t=new lo(new nn,e?new nn(.17,.09,-.07):new nn(.11,-.025,.1),r.clone().add(new nn(.08,-.047,-.013)),r),n=new Wr(t,22,.009,8,!1),i=n.attributes.position,s=[],o=[],a=Array.from(n.index.array),l=new nn,c=new nn,h=new ye,u=new ye(5601071),d=new ye(11124553);for(let g=0;g<i.count;g++){let m=n.attributes.uv.getX(g);t.getPointAt(m,c),l.fromBufferAttribute(i,g).lerp(c,.38*m-.8*it((m-.91)/.09)),s.push(l.x,l.y,l.z),h.copy(u).lerp(d,.24+m*.54),o.push(h.r,h.g,h.b)}function f(g,m,x,w){let y=t.getPointAt(g),M=m.clone().normalize(),S=new nn().crossVectors(M,new nn(0,0,1)).normalize().applyAxisAngle(M,w),_=new nn().crossVectors(S,M),E=new ye(4549938),N=new ye(8889920);for(let P=0;P<=36;P++){let D=P/36,C=Math.sin(Math.PI*D)**.86*(1.22-.45*D);for(let I=-8;I<=8;I++){let T=I/8;l.copy(y).addScaledVector(m,D).addScaledVector(S,x*C*T).addScaledVector(_,x*C*(.15*Math.abs(T)+.2*T*T+.45*T*D)),l.y+=.62*x*C-D*D*x*.62,s.push(l.x,l.y,l.z);let L=Math.max(0,Math.cos(2*Math.PI*(D*8-.96*Math.abs(T))))**8;if(h.copy(E).lerp(N,I===0?.9:.3*D+.14*L+.22*T*T),o.push(h.r,h.g,h.b),P&&I>-8){let A=s.length/3-1;a.push(A-18,A-17,A-1,A-1,A-17,A)}}}}f(.34,e?new nn(.24,.055,-.048):new nn(.215,-.035,.085),e?.057:.052,e?-.73:.4),f(.72,e?new nn(.108,.148,.055):new nn(.125,.089,-.04),.034,.64);let p=new dt;p.setAttribute("position",new Je(s,3)),p.setAttribute("color",new Je(o,3)),p.setIndex(a),p.computeVertexNormals();let v=new rt(p,new Pt({vertexColors:!0,roughness:.72,side:Lt}));return v.receiveShadow=!0,v}function Yg(r,e,t,n){let s=e.getObjectByName("buds").geometry.getAttribute("position"),o=t.uniforms,a=o.uShootRoot.value,l=o.uShootAxis.value,c=new nn,h=new nn,u=new nn,d=n.flowers.map(f=>{let p=qg(r,f),v=f.id==="spire",g=f.id==="terminal",m=v?new nn(1.44,.615,.099):new nn(1.32,.366,.236),x=new nn,w=-1/0;for(let T=0;T<s.count;T++){c.fromBufferAttribute(s,T);let L=g?c.y:-c.distanceToSquared(m);L>w&&(w=L,x.copy(c))}let y=x.clone().sub(a),M=Ve(y.dot(l)/l.lengthSq())**2,S=g?x:v?new nn(1.594,1.033,-.124):new nn(1.605,.505,.502),_=S.clone().sub(x),E=g?null:fS(_,v);E&&(E.name="shoot."+f.id,r.add(E));let N=new nn,P=_.clone().normalize(),D=0,C=0;function I(T,L,A,O,V,U,k,W){N.copy(x).add(h).add(c.crossVectors(o.uShootMove.value,y)).addScaledVector(o.uShootBend.value,M).addScaledVector(o.uBudBend.value,M);let K=it((1.52-S.distanceTo(U))/1.14),Z=O?.38:1;D+=(n.air.wind*Z-D)*(1-Math.exp(-T*(v?8:5))),C+=(k*K*Z-C)*(1-Math.exp(-T*11)),E&&(E.position.copy(N),u.copy(_),u.x+=.037*D+.015*C,u.y-=.029*C,u.z+=.021*D+.006*C*Math.sin(L*11),E.quaternion.setFromUnitVectors(P,u.normalize()),N.add(c.copy(_).applyQuaternion(E.quaternion))),p.update(N,T,L,A,V&&W===f.id,D,C)}return{bloom:p,update:I}});return{blossoms:d.map(f=>f.bloom),update(f,p,v,g,m,x,w,y){t.at(a.x,h);for(let M of d)M.update(f,p,v,g,m,x,w,y)}}}var qh=class{world;random;expected;wait=0;exposure=0;due=0;index=-1;intake=0;duration=0;phase="absent";age=0;visits=0;landings=0;taken=0;course=0;constructor(e,t){this.world=e,this.random=t,this.expected=e.flowers.map(()=>.65),this.rest(!0)}get visible(){return this.phase!=="absent"}get perched(){return this.phase==="feed"}get departing(){return this.phase==="depart"}get progress(){return this.duration>0?Ve(this.age/this.duration):0}get targetID(){return this.world.flowers[this.index]?.id??""}rest(e){this.phase="absent",this.index=-1,this.age=this.duration=this.exposure=0,this.wait=e?10:25+this.random()*18,this.due=-(e?17:39)*Math.log(Math.max(1e-6,1-this.random()))}attraction(e,t){return e.open?e.openness*(.28+.72*this.expected[t]):0}visit(){if(this.visible||this.world.air.dark>.32)return!1;let e=0;for(let[t,n]of this.world.flowers.entries()){let i=this.attraction(n,t);i&&(e+=i,this.random()*e<i&&(this.index=t))}return this.index<0?!1:(this.visits++,this.phase="approach",this.age=this.intake=0,this.course=this.random()*2-1,this.duration=2.9+this.random()*1.45+Math.abs(this.world.air.wind)*.7,!0)}giveWay(){!this.visible||this.departing||(this.phase="depart",this.duration=1.75+this.random()*.8,this.age=0)}step(e,t=!1,n=!1){if(e<=0)return;let{flowers:i,air:s}=this.world;if(!this.visible){if(n||t||s.dark>.32||s.activity<=.02||(this.wait-=e,this.wait>0))return;let h=0;for(let u=0;u<i.length;u++)h+=this.attraction(i[u],u);if(!h)return;this.exposure+=e*s.activity*(1-.65*s.gust)*Math.min(1.3,h),this.exposure>=this.due&&this.visit();return}let o=i[this.index];if((n||!o.open||s.dark>.5||s.gust>.94)&&this.giveWay(),this.age+=e,this.departing){this.age>=this.duration&&this.rest(!1);return}if(!this.perched){if(this.age<this.duration)return;this.landings++,this.phase="feed",this.age-=this.duration,this.duration=2.4+this.random()*3.8}let a=Math.min(this.age,this.duration)-Math.max(0,this.age-e);if(a<=0)return;let l=.062*a,c=o.drain(l,"insect");this.taken+=c,this.intake+=c,(c<l*.98||this.age>=this.duration)&&(this.expected[this.index]+=.5*(Ve(this.intake/.23)-this.expected[this.index]),this.giveWay(),this.duration+=1)}};function dS(){let r=new co;r.moveTo(0,.026),r.bezierCurveTo(.036,.083,.106,.105,.145,.115),r.bezierCurveTo(.152,.051,.121,.009,.079,-.014),r.bezierCurveTo(.112,-.032,.083,-.097,.045,-.092),r.bezierCurveTo(.026,-.094,.009,-.031,0,-.022),r.closePath();let e=new ga(r,14),t=document.createElement("canvas");t.width=512,t.height=640;let n=t.getContext("2d"),i=n.createRadialGradient(0,346,24,0,335,550);i.addColorStop(0,"#ae5b15"),i.addColorStop(.26,"#ffb029"),i.addColorStop(.67,"#ffe177"),i.addColorStop(.9,"#ffd381"),i.addColorStop(1,"#653925"),n.fillStyle=i,n.fillRect(0,0,512,640);let s=tn(49);n.strokeStyle="#7e4c25aa";for(let c=0;c<10;c++){let h=c*.245-1,u=Math.cos(h)*550,d=325+Math.sin(h)*430;n.lineWidth=c%3===0?3:1.7,n.beginPath(),n.moveTo(0,325),n.quadraticCurveTo(205,310+Math.sin(h)*98,u,d),n.stroke()}n.fillStyle="#382327",n.beginPath(),n.moveTo(253,3),n.quadraticCurveTo(454,113,254,345),n.lineTo(550,342),n.lineTo(550,0),n.fill();for(let c=0;c<6;c++)n.beginPath(),n.fillStyle="#fff6d6",n.ellipse(380+42*Math.sin(.15+c*.58)-c*8,54+c*43,9,13,.5,0,2*Math.PI),n.fill();for(let c=0;c<1200;c++)n.fillStyle=c%2?"#e1883944":"#fff7ab4b",n.fillRect(s()*512,s()*630,3,3);for(let[c,h,u]of[[198,223,23],[174,424,14],[118,541,9]])n.beginPath(),n.fillStyle="#673421",n.arc(c,h,u,0,2*Math.PI),n.fill();let o=e.getAttribute("uv"),a=e.getAttribute("position");for(let c=0;c<o.count;c++)o.setXY(c,a.getX(c)/.16,(a.getY(c)+.1)/.22);let l=new Ci(t);return l.colorSpace=Yt,new rt(e,new Pt({map:l,side:Lt,roughness:.86,emissive:4794121}))}function Zg(r,e,t,n,i){let s=new zt,o=dS(),a=o.clone();a.scale.x=-1,s.add(o,a);let l=new Pt({color:3613464}),c=new rt(new En(.012,12,8),l);c.scale.set(.72,4.6,.77),s.add(c);for(let T of[1,-1]){let L=new Gr(new b(0,.042,0),new b(.009*T,.082,0),new b(.025*T,.088,.009));s.add(new rt(new Wr(L,6,.0013,5,!1),l))}let h=new b(.003,.064,-.051),u=new Gr(new b(0,.046,0),new b(.01,.081,-.018),h);s.add(new rt(new Wr(u,6,.0011,4,!1),l)),s.visible=!1,r.add(s);let d=Yg(r,e,t,n),{blossoms:f}=d,p=f[0],v=new qh(n,i),g=new b,m=new b,x=0,w=0,y=!1,M=new Map(f.map(T=>[T.id,T])),S=tn(907),_=48,E=new dt,N=new Float32Array(_*3),P=new Float32Array(_),D=Array.from({length:_},()=>({p:new b,v:new b,age:5}));E.setAttribute("position",new xt(N,3)),E.setAttribute("energy",new xt(P,1));let C=new ti(E,new Xt({uniforms:{height:{value:1e3}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float energy;
      uniform float height;
      varying float fade;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        fade=energy;
        gl_PointSize=clamp(height*.012/-eye.z,1.,8.);
      }`,fragmentShader:`
      varying float fade;
      void main(){float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.3,.98,.29,(1.-smoothstep(.15,.5,d))*fade*.83);}
    `}));C.frustumCulled=!1,C.visible=!1,r.add(C);function I(T,L){for(let A of D)if(!(A.age<3)&&(A.p.copy(L),A.age=0,A.v.set(S()*.38-.24,.055+S()*.33,S()*.24-.13),--T<=0))break;C.visible=!0}return{visit:()=>v.visit(),blossom:p,blossoms:f,drink(T){let L=M.get(T);L&&(I(15,L.mouth),L.brush(),t.push(.98,.09,.21))},giveWay(){v.giveWay()},get visits(){return v.visits},get landings(){return v.landings},get taken(){return v.taken},get targetID(){return v.targetID},get visible(){return s.visible},get perched(){return v.perched},get position(){return s.position},touch(T,L=p.id){let A=M.get(L);A&&(T>w&&(I(9,A.mouth),A.brush(.65),w=T+2.8),v.targetID===L&&v.giveWay())},update(T,L,A,O,V,U,k,W,K){d.update(T,L,A,O,U,k,W,K);let{wind:Z,gust:z}=n.air;if(C.visible){let et=0;for(let st=0;st<_;st++){let Be=D[st];if(Be.age>=3){P[st]=0;continue}Be.age+=T,et++,Be.v.y-=T*.127,Be.v.x+=T*(.034*Math.cos(L*2+st)+.14*Z),Be.v.y-=T*.07*W*it(1.4-Be.p.distanceTo(k)),Be.p.addScaledVector(Be.v,T),Be.p.toArray(N,st*3),P[st]=it(1-Be.age/3)}C.material.uniforms.height.value=V,E.attributes.position.needsUpdate=!0,E.attributes.energy.needsUpdate=!0,C.visible=et>0}let J=v.perched,H=s.visible&&s.position.distanceToSquared(k)<.64;v.step(T,O,U||H||A>.55);let ue=M.get(v.targetID);if(s.visible=v.visible&&!!ue&&(!v.departing||s.visible),!s.visible||!ue){y=!1;return}v.perched&&!J&&(I(5,ue.mouth),ue.brush(.25),t.push(.93,.032)),v.departing&&!y&&g.copy(s.position),y=v.departing;let{course:ee,progress:we}=v,Ge=y?it(we):0,ce=v.perched||y?0:1-it(we),_e=Ve(3*ce+4*Ge);x+=T*(2.3+_e*(30+z*6+ee*2));let We=.54+Math.sin(x)*(.38+.29*_e);o.rotation.y=We,a.rotation.y=-We,s.rotation.set(.21+_e*.55,-.26+.27*Math.sin(L*.91),2.52-_e*(1.49+.33*Math.sin(L*3+ee))),m.copy(h).applyQuaternion(s.quaternion);let Ue=s.position;y?(Ue.copy(g),Ue.x+=Ge*(1.75+ee+.37*Z),Ue.y+=Ge*2.15,Ue.z-=Ge*(.74+ee*.35)):(Ue.copy(ue.mouth).sub(m),Ue.x+=ce*(2.2+.53*ee),Ue.y+=ce*(1.13+ee*.57),Ue.z+=ce*(.56-.44*ee));let wt=L*(3.9+.5*ee);Ue.x+=_e*(.14*Math.sin(wt)+.17*Z),Ue.y+=_e*(.14+.12*Math.cos(wt*1.14)+.039*Math.sin(L*9)),Ue.z+=_e*.14*Math.sin(wt*.73)}}}var Kg=()=>({point:new b,tangent:new b(1,0,0),up:new b(0,1,0),radius:0});function $g(r,e,t){let{rig:n,root:i,species:s}=r,{bones:o}=n,a=r.layer("hop"),{spread:l,perchRadius:c}=s.legs,h=new b(1,0,0),u=Kg(),d=new b,f=new $e,p=new b,v=new b,g=new b,m=new b,x=new b,w=new at,y=new at,M=new at,S=fn.map(P=>{let D=Tn(P);return{s:P,sign:D,foot:o["foot."+P],shin:o["tarsus."+P],seat:Kg(),rotation:new at,folded:new at().setFromAxisAngle(h,.68),toes:za.map((C,I)=>{let T="toe."+P+"."+(I+1);return{base:o[T],end:o["distal."+T],sense:Math.sign(C.arc)}})}}),_=NaN,E=!1;function N(P){if(_=P,!e(P,u))return!1;for(let{seat:D,sign:C,rotation:I}of S){if(!e(P+C*l*u.tangent.x,D))return!1;d.crossVectors(D.tangent,D.up).normalize(),I.setFromRotationMatrix(f.makeBasis(D.tangent,D.up,d))}return!0}return function(D=0){_!==a.supportX&&(E=N(a.supportX));let C=r.pose,I=1-Ve(C.grip);i.getWorldPosition(x),y.setFromRotationMatrix(i.matrixWorld).invert(),t.at(_,m).add(u.point);let T=E?x.y-m.y:0,L=a.busy?I*.18:I*Math.max(D,it((T-.036)/.144)),A=I-L,O=E?1-it(I):0;for(let{s:V,sign:U,foot:k,seat:W,rotation:K,shin:Z,toes:z,folded:J}of S){O&&(t.at(W.point.x,g).add(W.point).sub(x).applyQuaternion(y),k.position.lerp(g,O),k.quaternion.slerp(M.multiplyQuaternions(y,K),O)),p.copy(n.hipSocket[V]).applyQuaternion(o.hips.quaternion).add(o.hips.position),g.set(-U*.012,-.048,-.071).add(p),k.position.lerp(g,L),k.quaternion.slerp(J,L);let H=1-O+O*W.radius/c;k.scale.setScalar(H);for(let ee of z)ee.base.rotation.x=ee.sense*(.16*L-.38*A),ee.end.rotation.x=ee.sense*(.39*L-.53*A);v.copy(Z.position).multiplyScalar(H).applyQuaternion(k.quaternion).add(k.position),p.sub(v).applyQuaternion(w.copy(k.quaternion).invert());let ue=p.length();Xi(p,h,Z.quaternion),Z.scale.z=ue/n.tarsusLength/H}}}var pS=Math.PI*2,Qa=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),qd=class{phase=0;seed=73241;variation=0;rate=2.25;depth=.4;effort=0;landing=0;lag=0;chest=0;flank=0;balance=0;land(e){this.landing=Ve(e),this.effort=Math.max(this.effort,this.landing*.74)}step(e,t,n,i,s,o){this.effort=Qa(this.effort,s?1:0,s?3:.42,e);let a=Ve(n*.78+this.effort),l=1-t;this.rate=Qa(this.rate,(1.02+l*(1+1.83*a))*(1+this.variation*.12),4,e),this.phase+=e*this.rate,this.phase>=1&&(this.phase%=1,this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.variation=this.seed/2147483648-1);let c=(o?.58:1)*(i?.3:1)*(s?.45:1),h=(.19+l*(.19+.23*a))*(1+this.variation*.18);this.depth=Qa(this.depth,h*c,i?20:6,e);let u=this.phase*pS;this.chest=this.depth*Math.sin(u+.28*Math.sin(u)),this.flank=Qa(this.flank,this.chest,26,e),this.lag=Qa(this.lag,this.flank,21,e),this.landing*=Math.exp(-e*8),this.balance=.009*this.lag-this.landing*(o?.007:.019)}};function Jg(r,e,t){let n=new qd,i=!1;r.mind.on("perch",f=>{i=!f.on,f.on&&n.land(f.push)});let s={name:"breath",update(f,p){n.step(f.dt,e.drowsy,Math.max(e.alert,f.arousal),f.freeze>0,i,t()),p.breath+=n.chest,p.addLift(.42,.2,n.flank*.018),p.bodyShift.y+=n.flank*.0012,p.tailPitch+=n.balance,p.wing.L.lift+=n.flank*.004,p.wing.R.lift+=n.flank*.004}},o=r.layers.findIndex(f=>f.name===s.name);if(o===-1)throw Error("Missing breathing layer");r.layers[o]=s;let a=new at,l=new at,c=new at,h=new at,u=Object.values(r.rig.eyes),d=!1;return function(p){r.rig.bones.head.getWorldQuaternion(l),(!d||p<=0)&&a.copy(l),d=!0;let v=l.angleTo(a),g=.39*(1-e.drowsy)*(1-it((v/Math.max(p,.001)-2)/6));c.copy(l).invert().multiply(a),c.slerp(h,1-Math.min(g,.056/Math.max(v,1e-4)));for(let{eye:m}of u)m.quaternion.copy(c).multiply(r.rig.rest[m.name].quat);a.slerp(l,1-Math.exp(-p*18))}}var mS=`
{
  vec3 L = directLight.direction;
  vec3 H = L + geometryViewDir;
  H *= inversesqrt(max(dot(H,H), 1e-6));
  float nl = max(dot(plate, L), 0.);
  float nh = clamp(dot(plate,H) + micro, 0., 1.);
  float hv = clamp(dot(geometryViewDir,H),0.,1.);
  // The peak moves toward shorter wavelengths at oblique incidence.
  vec3 band = mix(vIri2.rgb, vIri.rgb, smoothstep(.57, .98, hv));
  float gain = 1. / (1. + sharpness * (1. - nh));
  reflection += band * directLight.color * (nl * gain * gain);
}
`,gS=`
  if (vFData.y < -.5) {
    float fringe = smoothstep(.39, 1., max(au, v));
    float fibres = mix(strand * (.55 + .45 * h), .39, lod);
    // A flat coat needs overlap. Reveal more separate strands as it lifts.
    float lift = smoothstep(.06, .4, vFData.z);
    diffuseColor.a *= 1. - fringe * mix(.52, 1., lift) * (.60 - .51 * fibres);
  }
`,vS=`
  if (!flight) {
    float lift = smoothstep(.04, .38, vFData.z);
    float shoulder = au * au;
    // Lift exposes the root, but the side of the vane is still cupped.
    float contact = mix(cover, vIri2.a, .58 * lift) + .025 * (fract(rnd * 13.1) - .5)
                  + .055 * shoulder + .035 * u * (rnd - .5);
    float shade = 1. - smoothstep(contact - .13, contact + .105, v);
    float tucked = smoothstep(.48, .96, au) * (1. - smoothstep(.58, .95, v));
    shade = max(shade * (1. - .42 * lift), .67 * tucked);
    float depth = scallop ? .53 : mix(.24, .085, plush);
    float occlusion = 1. - depth * shade;

    // Sub-strands share the existing curved barb direction but have a
    // different phase and taper on each barb. fw is its screen footprint.
    float frequency = 1.56;
    float resolved = 1. - smoothstep(1.05, 3., fw * frequency);
    float bend = sin(v * 12. + rnd * 36. + u * 3.);
    float vein = cos(arg * frequency + v * (14. + 18. * h) + 1.6 * bend + 5. * h2);
    float fibre = (resolved * vein + 1.12 * (1. - lod) * bend * (h2 - .5)) * strand;
    float textureGain = scale ? .39 : mix(.25, .12, plush);
    float relief = 1. + textureGain * fibre;
    if (scallop) relief += .085 * bare * (1. - shade) * (1. - lift);
    diffuseColor.rgb *= occlusion * relief;
    fIriMask *= occlusion * relief;
  }
`,yS=`
  vec3 plate = normalize(vIriN + vec3(0., 0., .00001));
  vec3 reflection = vec3(0.);
  float micro = (fBarbRand - .5) * fTilt * .22;
  float sharpness = vIri.a * 32. * mix(2.8, 1.4, fSoft);
`,xS=`
  float nv = clamp(dot(plate,geometryViewDir) + micro,0.,1.);
  float broad = 1. / (1. + sharpness * .32 * (1. - nv));
  // Only the throat scales (channel 1) turn from wine red to violet.
  bool gorget = vFData.y > .5 && vFData.y < 1.5;
  float bandMix = gorget ? smoothstep(.67, .987, nv) : smoothstep(.42, .94, nv);
  vec3 skyBand = mix(vIri2.rgb, vIri.rgb, bandMix);
  float warm = clamp(.45 - fBarbHue, 0., .4) * fSoft;
  skyBand = mix(skyBand, skyBand.g * vec3(1.05, 1., .32), warm);
  // The diffuse sky subtends a larger solid angle than the sun. Body
  // tracts have a wider response than the dark-backed display scales.
  float skyGain = gorget ? 1.75 : mix(.31, 1.25, fSoft);
  vec3 skyReturn = skyBand * ambient * broad * broad * skyGain * uFlash;
  vec3 sunReturn = reflection * mix(.53, .40, fSoft) * uGlint;
  float gain = 4. * vBase.a * smoothstep(0., .35, nv);
  // uFlash tracks the smoothed sun (.065 at night, 1 at noon). Attenuate
  // both structural returns before peak compression, leaving pigment intact.
  if (gorget) gain *= mix(.62, 1., smoothstep(.08, .55, uFlash));
  vec3 peak = (sunReturn + skyReturn) * gain;
  float weight = gain * fIriMask / (1. + max(max(peak.r,peak.g),peak.b) / .78);
  reflectedLight.indirectSpecular += skyReturn * weight;
  reflectedLight.directSpecular += sunReturn * weight;
  reflectedLight.indirectDiffuse += vec3(.55,.6,.75) * fEdge * ambient * .22;
`;function bS(r,e,t,n){let i=r.indexOf(e),s=r.indexOf(t,i+e.length);if(i<0||s<0)throw Error("Unexpected feather shader layout");return r.slice(0,i)+n+r.slice(s)}function _S(r){let e=St.lights_fragment_begin,t=e.indexOf("RE_Direct(",e.indexOf("getDirectionalLightInfo(")),n="reflectedLight.indirectSpecular *= blade";if(t<0||!r.includes(n)||!r.includes("#include <lights_fragment_begin>"))throw Error("Directional lighting hook missing");let i="diffuseColor.a = mix(fine, far, lod);";if(r.split(i).length!==2)throw Error("Missing contour feather coverage");r=r.replace(i,i+gS);let s="fSoft = (flight || scale)";if(r.split(s).length!==2)throw Error("Missing contour feather reflection mask");r=r.replace(s,vS+s);let o=e.slice(0,t)+mS+e.slice(t),a=bS(r,"  vec3 nI = normalize(vIriN","  // downy edge light:",`  vec3 V = geometryViewDir; vec3 ambient = (irradiance + iblIrradiance) * RECIPROCAL_PI;
`),l=a.indexOf(";",a.indexOf(n))+1;return(a.slice(0,l)+`
{`+xS+`}
`+a.slice(l)).replace("#include <lights_fragment_begin>",`if (diffuseColor.a <= 0.) discard;
`+yS+o)}function jg(r){let e=r.onBeforeCompile,t=r.customProgramCacheKey();r.customProgramCacheKey=()=>t+"-plume17",r.onBeforeCompile=(n,i)=>{e.call(r,n,i),n.fragmentShader=_S(n.fragmentShader)}}function Qg(r,e){let t=e.skeleton,n=t.bones.length;if(n*4+128>r.capabilities.maxVertexUniforms||!t.boneMatrices)return;let i=t.boneMatrices,s=i.subarray(0,n*16),o={get value(){return t.boneMatrices&&i!==t.boneMatrices&&(i=t.boneMatrices,s=i.subarray(0,n*16)),s}};for(let a of[e.material,e.customDepthMaterial]){if(!a||Array.isArray(a))continue;let l=a.onBeforeCompile,c=a.customProgramCacheKey();a.customProgramCacheKey=()=>c+"-palette-"+n,a.onBeforeCompile=(h,u)=>{l.call(a,h,u),h.uniforms.uFeatherPose=o,h.vertexShader=h.vertexShader.replace("#include <skinning_pars_vertex>",`
#ifdef USE_SKINNING
  uniform mat4 bindMatrix, bindMatrixInverse;
  uniform mat4 uFeatherPose[${n}];
  mat4 getBoneMatrix(float i) { return uFeatherPose[int(i)]; }
#endif`)}}}var Ki=.05785771,yi=30.3,ev=35.5,Zr=[[.78,.0231032,-.1861733,.3878857],[.84,.0198669,-.1836338,.4482336],[.9,.0169031,-.1809823,.5132208],[.96,.0141384,-.1782224,.5828329],[1.02,.0115441,-.1753416,.6570696],[1.08,.0090695,-.1723652,.7359169],[1.14,.0066712,-.1692891,.8193605],[1.2,.0043274,-.166112,.9073932],[1.26,.0020099,-.1628289,1],[1.32,-2901e-7,-.1594442,1.0971796],[1.38,-.002601,-.1559557,1.1989157],[1.44,-.0049279,-.1523655,1.3052086],[1.5,-.00729,-.1486769,1.4160464]],Yd=[[-.0036415,.1862012],[-.8026992,-.293681]];var el=9.80665,wS=new b(1,0,0),MS=new b(0,1,0),{lerp:Yh}=ut,Zh=class{amplitude=0;centre=0;trim=0;load=0;solve(e,t){let n=(t/yi)**2,i=e/n,s=1;for(;s<Zr.length-1&&i>Zr[s][3];)s++;let o=Zr[s-1],a=Zr[s],l=Ve((i-o[3])/(a[3]-o[3]));return this.amplitude=Yh(o[0],a[0],l),this.centre=Yh(o[1],a[1],l),this.trim=Yh(o[2],a[2],l),this.load=Yh(o[3],a[3],l)*n,this}},Kh=class extends Zh{plane=0;resolve(e,t,n,i){this.solve(Math.hypot(e,t),i),this.plane=n+this.trim+Math.atan2(t,e)}},$h=class{stroke=new Zh().solve(1,yi);wings={L:new Kh,R:new Kh};force=new b(0,1,0);correction=new b;position=new b;velocity=new b;target=new b;previous=new b;demand=new b;pursuit=new b(0,1,0);local=new b;torso=new at;rotation=new Cn;tracking=!1;arriving=!1;pitch=0;roll=0;pitchRate=0;rollRate=0;plane=0;bank=0;hz=yi;heave(e,t){let n=0;for(let i=1;i<=Yd.length;i++){let s=i*this.hz,o=Ve((.48-s*t)/.15);if(!o)break;let[a,l]=Yd[i-1];n-=o*(a*Math.cos(i*e)+l*Math.sin(i*e))/(2*Math.PI*s)**2}return n*this.force.y*el/Ki}reset(){this.tracking=this.arriving=!1,this.pitch=this.roll=this.pitchRate=this.rollRate=0,this.correction.set(0,0,0),this.force.set(0,1,0),this.pursuit.copy(this.force),this.velocity.set(0,0,0),this.hz=yi}distribute(e,t){let n=(this.hz/yi)**2,i=Zr[0][3]*n,s=Zr[Zr.length-1][3]*n,{load:o,trim:a}=this.stroke,l=Math.max(0,Math.min(o-i,s-o)),c=ut.clamp(e,-l,l),h=Math.sqrt(Math.max(0,s*s-(o+Math.abs(c))**2)),u=ut.clamp(t,-h,h);this.wings.L.resolve(o+c,-u,this.plane-a,this.hz),this.wings.R.resolve(o-c,u,this.plane-a,this.hz)}follow(e,t,n,i,s,o,a,l,c){if(t<=0)return;this.target.copy(e).multiplyScalar(Ki);let h=!this.tracking&&!s&&i!==null;if(!this.tracking||n<=0)this.reset(),this.tracking=n>0,this.arriving=this.tracking&&!i,this.position.copy(this.target),this.tracking&&i&&this.velocity.copy(i);else{let x=this.local.subVectors(this.target,this.previous).multiplyScalar(1/t);this.arriving&&(this.velocity.copy(x),this.arriving=!1);let w=s?20:24,y=this.demand.subVectors(this.previous,this.position).multiplyScalar(w*w).addScaledVector(x.sub(this.velocity),1.75*w);y.multiplyScalar(n/el),y.y=Math.max(.52,1+y.y),y.x=ut.clamp(y.x,-.68,.68),y.z=ut.clamp(y.z,-.68,.68),this.pursuit.lerp(y,1-Math.exp(-t*47))}this.force.copy(this.pursuit),c&&!this.arriving&&this.force.add(c.thrust),this.previous.copy(this.target);let u=this.force.length();this.hz=s?o:yi+6*Ve((u-1.12)/.64);let{load:d,trim:f}=this.stroke.solve(u,this.hz);if(this.force.setLength(d),this.tracking&&!h){let x=this.local.copy(this.force);x.y-=1,this.position.addScaledVector(this.velocity,t).addScaledVector(x,.5*el*t*t),this.velocity.addScaledVector(x,el*t),this.correction.subVectors(this.position,this.target).multiplyScalar(1/Ki),this.correction.clampLength(0,s?.085:.19),this.position.copy(this.target).addScaledVector(this.correction,Ki),this.correction.multiplyScalar(n)}let p=this.local.copy(this.force).applyAxisAngle(MS,-l-a.bodyYaw),v=.007*el/.014**2;this.pitchRate+=t*(v*p.z-30*this.pitchRate-324*this.pitch),this.rollRate+=t*(-v*p.x-30*this.rollRate-324*this.roll),this.pitch=ut.clamp(this.pitch+this.pitchRate*t,-.2,.2),this.roll=ut.clamp(this.roll+this.rollRate*t,-.23,.23);let g=p.x;a.bodyPitch+=n*this.pitch,a.bodyRoll+=n*this.roll,this.torso.setFromEuler(this.rotation.set(a.bodyPitch,0,a.bodyRoll,"YXZ")).invert(),p.applyQuaternion(this.torso).applyAxisAngle(wS,-a.chestPitch),this.bank=Math.atan2(-p.x,p.y),this.plane=Math.atan2(p.z,Math.hypot(p.x,p.y))+f;let m=(c?.rollMoment??0)-.19*g+.045*this.rollRate;this.distribute(ut.clamp(m,-.135,.135),c?.yawMoment??0)}};var SS=new b(1,0,0),tv=new b(0,1,0),Jh=class{thrust=new b;rollMoment=0;yawMoment=0;station=new b;velocity=new b;error=new b;correction=new b;preview=new b;local=new b;pivot=new b;orientation=new at;euler=new Cn;spine;neck;anchor=0;pitch=0;chest=0;roll=0;tail=0;rudder=0;constructor(e){let{hips:t,chest:n,head:i}=e.rig.rest;this.spine=n.worldPos.clone().sub(t.worldPos),this.neck=i.worldPos.clone().sub(n.worldPos)}reset(){this.pitch=this.chest=this.roll=this.tail=this.rudder=this.anchor=0,this.rollMoment=this.yawMoment=0,this.thrust.set(0,0,0),this.velocity.set(0,0,0)}headOffset(e,t){return this.orientation.setFromEuler(this.euler.set(e.bodyPitch,e.bodyYaw,e.bodyRoll,"YXZ")),t.copy(this.neck).applyAxisAngle(SS,e.chestPitch).add(this.spine).applyQuaternion(this.orientation)}steer(e,t,n,i,s){let o=n+e.bodyYaw,a=this.preview,l=this.error.set(0,0,0),c=Ve((i?.turnRate??0)/3.5,-1,1);if(i){this.anchor||(this.station.copy(i.hover),this.velocity.set(0,0,0)),this.anchor=i.anchor,this.anchor&&this.headOffset(e,this.pivot);let w=13,y=Math.exp(-w*t);l.subVectors(i.hover,this.station),this.correction.copy(this.velocity).addScaledVector(l,-w),this.velocity.addScaledVector(this.correction,-w*t).multiplyScalar(y),l.addScaledVector(this.correction,-t).multiplyScalar(y),this.station.subVectors(i.hover,l),l.multiplyScalar(this.anchor).clampLength(0,.06),a.copy(i.acceleration).multiplyScalar(Ki/9.80665).clampLength(0,.14),this.correction.copy(l).multiplyScalar(w*w).addScaledVector(this.velocity,-2*w*this.anchor).multiplyScalar(Ki/9.80665),l.applyAxisAngle(tv,-o)}else this.anchor=0,a.set(.1*s,0,0),this.correction.set(0,0,0);let h=1-Math.exp(-32*t);this.thrust.lerp(this.correction.addScaledVector(a,.42).clampLength(0,.085),h);let u=this.local.copy(a).applyAxisAngle(tv,-o),d=.145*Math.tanh(23*u.z-5*u.y+10*l.z-23*l.y),f=-.115*Math.tanh(15*u.x+23*l.x+.62*c),p=1-Math.exp(-16*t),v=d-this.pitch,g=f-this.roll;this.pitch+=p*v,this.roll+=p*g,e.bodyPitch+=this.pitch,e.bodyRoll+=this.roll,this.chest+=h*(.36*v-this.chest),e.chestPitch+=this.chest,this.rollMoment+=h*(.68*g+.37*this.roll-this.rollMoment);let m=i?.044*Math.tanh(i.turnAcceleration/4.5)+.012*c-.1*g:-.31*g;this.yawMoment+=h*(m-this.yawMoment);let x=1-Math.exp(-10*t);this.tail+=x*(-1.15*this.pitch-.48*v-this.tail),this.rudder+=x*(-.78*this.roll+.09*c-this.rudder),e.tailPitch+=this.tail,e.tailYaw+=this.rudder,e.tailRoll-=.6*this.roll,e.tailFan+=.64*Math.abs(this.tail)+.5*Math.abs(this.rudder)}stabilize(e){this.anchor&&(this.pivot.sub(this.headOffset(e,this.local)),e.bodyShift.addScaledVector(this.pivot,this.anchor))}};function ES(r){let e=r.feathers.flight.geometry,{position:t,normal:n,skinIndex:i,aData:s}=e.attributes,o=new Je(new Float32Array(t.count*4),4),a=new xt(new Int16Array(t.count*3),3,!0),{primaries:l,secondaries:c}=r.species.wing,h=27,u=new b,d=new b,f=new b;for(let p of[2,3]){let v=[],g=[];for(let m=0;m<t.count;m++)s.getW(m)===3&&(s.getY(m)===p&&v.push(m),s.getY(m)===p+2&&g.push(m));if(g.length!==h*(l+c)||g.length!==v.length)throw Error("Unexpected remex layout");for(let m=0;m<l+c;m++){let w=(m<l?m+c:l+c-1-m)*h,y=m*h,M=u.fromBufferAttribute(t,g[y+1]).distanceTo(d.fromBufferAttribute(t,g[y+h-2]));u.fromBufferAttribute(t,v[w+1]),d.fromBufferAttribute(t,v[w+h-2]);let S=M/u.distanceTo(d);m<l&&u.lerp(d,.54*m/(l-1));for(let _=0;_<h;_+=3){f.fromBufferAttribute(t,v[w+_+1]).sub(u).multiplyScalar(S-1);for(let E=_;E<_+3;E++){let N=v[w+E],P=g[y+E];t.setXYZ(N,t.getX(N)+f.x,t.getY(N)+f.y,t.getZ(N)+f.z),o.setXYZW(N,t.getX(P),t.getY(P),t.getZ(P),i.getX(P)),a.setXYZ(N,n.getX(P),n.getY(P),n.getZ(P))}}}}e.setAttribute("aFlight",o),e.setAttribute("aFlightNormal",a),e.setIndex(new xt(e.index.array.filter(p=>s.getY(p)<3.5||s.getW(p)!==3),1))}function nv(r){ES(r);let e={value:0},t=r.feathers.flight;for(let n of[t.material,t.customDepthMaterial]){let i=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-remiges",n.onBeforeCompile=(o,a)=>{i.call(n,o,a),o.uniforms.uWingExposure=e;let l=o.vertexShader,c="float fBeat = 1.0 - smoothstep(1.2, 1.6, fSpread);";if(!l.includes(c)||!l.includes("#include <skinning_vertex>")||!o.fragmentShader.includes("#include <clipping_planes_fragment>"))throw Error("Unexpected wing shader");o.vertexShader=`
        attribute vec4 aFlight;
        attribute vec3 aFlightNormal;
        uniform float uWingExposure;
        varying float vWingFade;
      `+l.replace(c,`
          bool shaft = fRest && aData.w == 3.;
          float transfer = smoothstep(.0, .52, fSpread);
          float fBeat = 1.;
          if (fRest) fUnfold = 0.;
          vWingFade = (shaft || fReal) ? uWingExposure : 0.;
        `).replace("vIriN = normalize(normalMatrix * fIriN);",`
          if (shaft && transfer > 0.) {
            vec3 n = mat3(bindMatrixInverse * getBoneMatrix(aFlight.w) * bindMatrix) * aFlightNormal;
            objectNormal = mix(objectNormal, n, transfer);
            fIriN = mix(fIriN, n, transfer);
          }
          vIriN = normalize(normalMatrix * fIriN);
        `).replace("#include <skinning_vertex>",`
          #include <skinning_vertex>
          if (shaft && transfer > 0.) {
            vec4 point = bindMatrixInverse * getBoneMatrix(aFlight.w) * bindMatrix * vec4(aFlight.xyz, 1.);
            transformed = mix(transformed, point.xyz, transfer);
          }
          if (vWingFade >= 1.) transformed = vec3(0.);
        `),o.fragmentShader=`varying float vWingFade;
`+o.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          if (vWingFade > 0. && fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))) < vWingFade) discard;
        `)}}return e}function iv(r,e,t){let{wing:n}=e,i=r.species.wing,s=n.bones.slice(3),{aFlight:o,uv:a}=r.feathers.flight.geometry.attributes,l=s.map(()=>[]);for(let T=0;T<o.count;T++){let L=o.getW(T);if(!L||a.getX(T)===0)continue;let A=s.indexOf(r.rig.list[L]);A<0||l[A].push(new b().fromBufferAttribute(o,T).applyMatrix4(r.rig.skeleton.boneInverses[L]))}let c=[0,2,6,8],h=l.map(T=>{if(T.length!==18)throw Error("Unexpected remex edge layout");return c.flatMap(L=>[T[2*L],T[2*L+1]])}),u=80,d=c.length*2,f=u*s.length*d,p=new dt,v=new Je(new Float32Array(f*3),3).setUsage(yr),g=new ta(new Int8Array(f*3),3,!0).setUsage(yr),m=new Je(new Float32Array(f*4),4),x={value:new xe},w={L:{value:new xe},R:{value:new xe}},y={value:t?t.position.clone().sub(t.target.position).normalize():new b(0,1,0)};function M(T){let L=new hn({transparent:!0,vertexColors:!0,depthWrite:!1,side:Lt,forceSinglePass:!0});return L.onBeforeCompile=A=>{A.uniforms.uPhase=x,A.uniforms.uSweep=T,A.uniforms.uSun=y,A.uniforms.uSky=r.plumage.uFlash,A.uniforms.uPigment={value:new ye(i.color)},A.uniforms.uLightTint={value:t?.color??new ye(16777215)},A.vertexShader=`
        uniform vec2 uPhase, uSweep;
        uniform vec3 uSun, uLightTint, uPigment;
        uniform float uSky;
      `+A.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        // Rotate both position and vane normal for the live half sweep.
        float offset = uSweep.x - uSweep.y * color.x;
        float c = cos(offset), s = sin(offset);
        mat2 yaw = mat2(c, s, -s, c);
        transformed.xz = yaw * transformed.xz;
        vec3 n = normal;
        n.xz = yaw * n.xz;
        n = normalize(mat3(modelMatrix) * n);
        vec3 eye = normalize(cameraPosition - modelMatrix[3].xyz);
        n *= dot(n,eye) < 0. ? -1. : 1.;
        float sky = .5 + .5 * n.y;
        float sun = max(0., dot(n, uSun));
        float sheen = pow(max(0., dot(reflect(-uSun,n),eye)), 6.);
        // Include diffuse skylight from above and transmission when the
        // eye is facing the key light through a translucent vane.
        float above = max(0., eye.y);
        float through = smoothstep(-.32, .45, -dot(eye,uSun));
        vec3 lit = uPigment * (.46 + .71 * sky + .59 * sun);
        vec3 fill = vec3(.009,.015,.017) * (through + 1.65 * above * sky);
        vec3 light = mix(vec3(1.), uLightTint, .48);
        vColor.rgb = light * (lit + fill + (.012 * sky + .06 * sheen) * uSky) * color.z;
        vColor.a *= (1. - .16 * above * above) * (1. + dot(color.xy, uPhase));
      `)},L}let S=[];for(let T=0;T<u;T++){let L=T*2*Math.PI/u,A=Math.cos(L),O=.88+(A>0?4.1:1.5)*A**4;for(let[V,U]of h.entries())for(let[k,W]of U.entries()){let K=(T*s.length+V)*d+k,Z=it(W.z/i.primaryLen[1]);m.setXYZW(K,Math.cos(L),Math.sin(L),.85+.19*Z,(.53+.67*Z)*O/u),k>=2&&k%2&&S.push(K-3,K-2,K-1,K-1,K-2,K)}}p.setIndex(S),p.setAttribute("color",m),p.setAttribute("position",v),p.setAttribute("normal",g);let _=["L","R"].map(T=>{let L=new rt(p,M(w[T]));return L.name="bird.wingBlur."+T,L.position.copy(r.rig.bones["shoulder."+T].position),L.scale.x=T==="L"?1:-1,L.renderOrder=2,L.visible=L.frustumCulled=!1,r.rig.bones.chest.add(L),{mesh:L,side:T}}),E=new at,N=new b,P=new b,D=new b,C=-1;function I(T){let L=0;for(let A=0;A<u;A++){e.sample(A*2*Math.PI/u,T,1,0);for(let O=0;O<s.length;O++){let V=O<i.primaries,U=V?e.hand:e.fore;N.copy(s[O].position).applyQuaternion(U).add(V?e.wrist:e.elbow),e.blade(O,E).premultiply(U),D.set(0,1,0).applyQuaternion(E);for(let k of h[O])P.copy(k).applyQuaternion(E).add(N),v.setXYZ(L,P.x,P.y,P.z),g.setXYZ(L,D.x,D.y,D.z),L++}}v.needsUpdate=g.needsUpdate=!0,C=T}return r.feathers.flight.geometry.addEventListener("dispose",()=>{for(let{mesh:T}of _)T.removeFromParent(),T.material.dispose();p.dispose()}),{show(T,L,A,O,V){A>0&&L!==C&&I(L);let U=.18*(1-it((O.hz*V-.26)/.34));x.value.set(U*Math.cos(T),U*Math.sin(T));for(let{mesh:k,side:W}of _){let K=O.wings[W];w[W].value.set(K.centre*L,(K.amplitude-1.02)*L),k.visible=A>0,k.material.opacity=A,k.rotation.set(K.plane*L,0,O.bank*L,"ZXY")}}}}var Lo=new b(1,0,0),Kr=new b(0,1,0),Fo=new b(0,0,1),jh=Math.PI/2,Zd=.094,TS=[69,55,44,35,28,22,16.5,11.5,7,3].map(ut.degToRad),tl=class{constructor(e){this.wing=e;let[t,n,i]=e.folded;this.restFore=t.clone().multiply(n),this.restHand=this.restFore.clone().multiply(i),this.sign=e.side==="L"?1:-1}arm=new at;fore=new at;hand=new at;elbow=new b;wrist=new b;q=new at;wristTurn=new at;aim=new at;restFore;restHand;sign;outward=new b;foreOut=new b;handOut=new b;shaft=new b;target=new b;clearance=0;twist=0;fan=0;bend=0;sweep=0;raise=0;sample(e,t,n,i,s=1.02,o=0,a=0){let l=this.sign,c=this.q,h=Math.cos(e),u=Math.sin(e);this.sweep=-.88+t*(.84+o-s*h),this.raise=.24+t*(-.16+.09*h-.105*Math.sin(2*e));let d=.68+t*(jh-.68-.99*Math.tanh(2.35*Math.sin(e+.07))),f=Math.max(0,-u),p=t*(.115+.125*f)*u;if(this.aim.setFromAxisAngle(Fo,a*t).multiply(c.setFromAxisAngle(Lo,i*t)).multiply(c.setFromAxisAngle(Kr,-l*this.sweep)).multiply(c.setFromAxisAngle(Fo,l*this.raise)),this.arm.copy(this.aim).multiply(c.setFromAxisAngle(Lo,-.62-.35*(d-.62))).multiply(c.setFromAxisAngle(Kr,l*(jh+.41))),this.fore.copy(this.aim).multiply(c.setFromAxisAngle(Lo,-.68-.68*(d-.68))).multiply(c.setFromAxisAngle(Kr,l*(jh-.25))),this.hand.copy(this.aim).multiply(c.setFromAxisAngle(Kr,l*p)).multiply(c.setFromAxisAngle(Fo,l*(.055-.16*f)*u*u*t)).multiply(c.setFromAxisAngle(Lo,-d)).multiply(c.setFromAxisAngle(Kr,l*jh)),n<1&&(this.arm.slerp(this.wing.folded[0],1-it(n/.8)),this.fore.slerp(this.restFore,1-it((n-.04)/.85)),this.hand.slerp(this.restHand,1-it((n-.09)/.91))),this.elbow.copy(this.wing.bones[1].position).applyQuaternion(this.arm),this.wrist.copy(this.wing.bones[2].position).applyQuaternion(this.fore).add(this.elbow),this.wristTurn.copy(this.fore).invert().multiply(this.hand),this.fan=it((n-.15)/.85)*(1-t*.055*f**2),this.twist=l*t*.13*Math.sin(e+.28),this.bend=t*.044*Math.sin(e-.32),this.clearance=it(t/.42),this.clearance){let v=-.88+t*(.89-1.32*h);this.outward.set(l,0,0).applyAxisAngle(Kr,l*(v-this.sweep)).applyAxisAngle(Lo,i*t).applyAxisAngle(Fo,a*t),this.foreOut.copy(this.outward).applyQuaternion(c.copy(this.fore).invert()),this.handOut.copy(this.outward).applyQuaternion(c.copy(this.hand).invert())}}blade(e,t){let n=this.wing,i=e+3;if(e<n.primaries.length){let s=e/(n.primaries.length-1);t.setFromAxisAngle(Kr,this.sign*TS[e]).multiply(this.q.setFromAxisAngle(Lo,this.bend*s)).multiply(this.q.setFromAxisAngle(Fo,this.twist*s))}else{let s=(e-n.primaries.length)/(n.secondaries.length-1);t.copy(this.wristTurn).multiply(this.q.setFromAxisAngle(Kr,this.sign*(1.33+.35*s))).slerp(n.spread[i],.48*s)}if(t.slerp(n.folded[i],1-this.fan),this.clearance&&e!==n.primaries.length-1){let s=e<n.primaries.length,o=s?this.handOut:this.foreOut,l=(s?this.wrist:this.elbow).dot(this.outward)+n.bones[i].position.dot(o),c=s?.34+.065*e:.23,h=Math.min(.88,(.18-l)/c),u=this.shaft.copy(Fo).applyQuaternion(t),d=u.dot(o),f=h-d,p=.1;if(f>-p){let v=f>p?f:(f+p)**2/(4*p),g=d+this.clearance*v,m=this.target.copy(u).addScaledVector(o,-d).multiplyScalar(Math.sqrt((1-g*g)/Math.max(1e-9,1-d*d))).addScaledVector(o,g);t.premultiply(this.q.setFromUnitVectors(u,m))}}return t}apply(){let e=this.wing.bones;e[0].quaternion.copy(this.arm),e[1].quaternion.copy(this.arm).invert().multiply(this.fore),e[2].quaternion.copy(this.fore).invert().multiply(this.hand);for(let t=3;t<e.length;t++)this.blade(t-3,e[t].quaternion)}};function rv(r,e,t){let n=r.layer("flee"),i=[new tl(r.rig.wings.L),new tl(r.rig.wings.R)],s=nv(r),o=iv(r,new tl(r.rig.wings.L),t),a=new $h,l=new Jh(r),c=new b,h=new b(0,.078,0),u=new b,d=r.mind.t,f=yi,p=0,v=0,g=!1,m=0,x=0;function w(){s.value=g?0:x,o.show(p,v,s.value,a,m)}return{flight:a,get coasting(){return n.coasting},set frameDuration(y){m=y},steer(y){if(!e.active&&!n.active)return;let M=r.root.parent;c.copy(r.root.position).applyQuaternion(M.quaternion).add(M.position);let S=yi+(ev-yi)*(e.active?e.insertion:0),_=r.mind.t-d;if(_<=0)return;let E=e.active?e.freedom:n.freedom,N=M.rotation.y+r.root.rotation.y;l.steer(y,_,N,e.active?e.intent:null,n.lateral);let P=n.phase==="takeoff"?u.copy(n.pushOff).applyQuaternion(M.quaternion).multiplyScalar(Ki):e.launching?h:null;a.follow(c,_,E,P,e.active,S,y,N,l),l.stabilize(y),M.position.add(a.correction);let D=e.active?Math.max(E,e.insertion):E;if(D>0){let C=p+Math.PI*(f+a.hz)*_;y.bodyShift.y+=D*a.heave(C,m||_)}},get phase(){return p},get exposure(){return s.value},get sharp(){return g},set sharp(y){g!==y&&(g=y,w())},update(y=!0){let M=r.mind.t-d;if(d=r.mind.t,!e.active&&!n.active){l.reset(),f=yi,(v||s.value)&&(v=x=0,w());return}let{wingLead:S,wingLanding:_}=e.active?e:n,E=e.active?.26:.3,N=Ve((S+.28)/.165)*(1-Ve((_-Zd)/E));v=it((S+.115)/.09)*(1-it(_/Zd)),x=_>0?it((Zd-_)/.046):it(v/.34);let P=r.pose;if(p=(p+Math.PI*(f+a.hz)*M)%(2*Math.PI),f=a.hz,N>0){if(P.wing.L.spread=P.wing.R.spread=N,!r.away)for(let D of i){let C=a.wings[D.wing.side];D.sample(p,v,N,C.plane,C.amplitude,C.centre,a.bank),D.apply();let I=P.wing[D.wing.side];I.sweep=D.sweep,I.raise=D.raise}r.plumage.uWingSpread.value.set(N,N)}y&&!r.away&&w()}}}function sv(r,e,t,n,i){let s=r.layer("hop"),{rest:o}=r.rig,{bill:a}=r.species,l=new b(1,0,0),c=new b(0,1,0),h=new b(0,-a.droop,a.length).applyQuaternion(o.bill.worldQuat),u=Math.atan2(h.y,h.z);h.add(o.bill.worldPos).sub(o.head.worldPos);let d=o.head.worldPos.clone().sub(o.hips.worldPos),f=new b,p=new b,v=new b,g=new b,m=-1,x=0,w=0,y=0,M=0,S=0,_=0,E=!1,N=!1,P=!1,D=0,C=0,I=0,T=0,L=!1,A=0,O=-1,V=.34,U=1.52,k=2.4,W=3.68,K=4.05,Z=(fe,Xe,ct=m)=>it((ct-fe)/(Xe-fe)),z=fe=>Z(V,.78,fe)*(1-Z(3.16,W,fe)),J=fe=>Z(V,1.05,fe)*(1-Z(2.96,3.64,fe)),H=fe=>Z(V,.94,fe)*(1-Z(3.05,W,fe));function ue(fe,Xe,ct){let Y=Ve((fe-Xe)/(ct-Xe));return Y*Y*Y*(10+Y*(6*Y-15))}function ee(fe){return .267*(1-ue(fe,.82,U)+ue(fe,k,3.04))}let we=new b,Ge=new b,ce=new b,_e={acceleration:new b,hover:new b,turnRate:0,turnAcceleration:0,anchor:0};function We(fe,Xe){let ct=H(fe),Y=z(fe)*(1-ct),yt=ct*(i.active?.18:1)*ee(fe);Xe.copy(we).lerp(_e.hover,ct).addScaledVector(f,-yt),Xe.y+=.27*Y,Xe.z+=.19*Y;let gt=f.x*yt;return Xe.x-=.75*gt,Xe.y+=.68*gt,Xe}function Ue(){m<0||N||(N=!0,P=m<U,C=0,D=P?Math.min(.15,2*((m<V?V:U)-m)):.15)}function wt(fe){if(fe>=D)return fe-.5*D;let Xe=fe/D;return fe*Xe*Xe*(1-.5*Xe)}function et(fe){if(!N)return m+fe;let Xe=P?-1-.42*x:1+.5*x;return m+fe+(Xe-1)*(wt(C+fe)-wt(C))}function st(){return m>=0||r.busy||r.singing?!1:(m=I=T=0,O=-1,N=P=L=!1,s.hold=!0,r.mind.excite(.3),!0)}function Be(fe){if(m<0)return;if(I+=fe,N&&!P&&!i.active&&(m=Math.max(m,k)),m=et(fe),N&&(C+=fe),!E&&!P&&m>=V&&m<W?(E=!0,r.mind.emit("perch",{x:s.x,push:.76,on:!1,side:.2})):E&&(m>=W||m<V)&&(E=!1,r.mind.emit("perch",{x:s.x,push:.69,on:!0,side:-.15}),s.landed()),m>=K||P&&m<=0){m=-1,x=y=w=0,s.hold=!1,e.rotation.y=0;return}x=z(m),M=Z(2.96,3.64),y=J(m),w=Z(1.4,U)*(1-Z(k,2.52)),i.active?(w=0,i.track(m,I,N,f,t)):f.subVectors(t,n),(!n||f.lengthSq()<1e-10)&&f.set(.94,-.33,-.18),f.normalize();let Xe=Math.atan2(f.x,f.z);_=Math.asin(f.y)-u,S=.405,e.rotation.y=y*Xe,v.copy(h).applyAxisAngle(l,-_),_e.hover.copy(d).applyAxisAngle(l,S).add(o.hips.worldPos).add(v).applyAxisAngle(c,Xe).negate().add(t),we.copy(r.root.position).add(e.position),We(m,p);let ct=.09,Y=et(.115),yt=et(.115-ct),gt=et(.115+ct);We(yt,_e.acceleration).add(We(gt,Ge)).addScaledVector(We(Y,ce),-2).multiplyScalar(1/(ct*ct)),_e.turnRate=Xe*(J(gt)-J(yt))/(2*ct);let ie=.032;_e.turnAcceleration=Xe*(J(m)-2*J(et(ie))+J(et(2*ie)))/(ie*ie),_e.anchor=Z(.55,.93)*(1-Z(3.07,3.52)),e.position.copy(p).sub(v.copy(r.root.position).applyQuaternion(e.quaternion))}function pe(fe){if(m<0)return;let Xe=Z(0,.32)*(1-Z(3.57,K)),ct=Math.sin(Math.PI*Z(.03,V)),Y=Z(.09,V)*(1-Z(W,K)),yt=(1-y)*(1-M);fe.bodyShift.multiplyScalar(1-x),fe.bodyShift.y-=.03*ct,fe.bodyPitch=ut.lerp(fe.bodyPitch+.12*ct,S,x),fe.bodyRoll=ut.lerp(fe.bodyRoll,-.075*(1-y),x),fe.bodyYaw=ut.lerp(fe.bodyYaw,.28*yt,Y),fe.chestPitch*=1-x,fe.tailPitch+=x*.13,fe.tailFan+=x*.51,fe.fluff-=x*.073,fe.grip=1-Z(.28,.415)*(1-Z(3.593,3.745));let gt=ut.clamp(fe.headYaw+.18,.66,.84);fe.headYaw=ut.lerp(fe.headYaw,gt*yt-.13*Math.sin(Math.PI*M),Xe),fe.headPitch=ut.lerp(fe.headPitch,ut.lerp(-.13-.15*M,_,y),Xe),fe.headStabil*=1-Xe,fe.headRoll*=1-Xe,fe.headShift.multiplyScalar(1-Xe);let ie=(I-U)*Math.PI*22,oe=w*it((m-1.48)/.12);fe.jaw=oe*(.045+.027*Math.sin(ie+1.1)),fe.tongueOut=oe*(.36+.29*Math.sin(ie)),fe.carryAt=1,w>0&&(fe.reachTarget.copy(t),r.root.worldToLocal(fe.reachTarget),fe.reachDir.copy(h).applyAxisAngle(l,-_).normalize(),fe.reachPin=1,fe.reachRoll=0,fe.reachWeight=w)}function lt(fe,Xe){if(N||m<U||m>k)return 0;if(O=r.billTip(g).distanceTo(t),O>.012)return T=0,0;if(T+=Math.min(fe,m-U),T<=.16)return 0;let ct=Xe(Math.min(fe,T-.16)*1.4);return ct>0&&!L&&(L=!0,A++),ct}return{intent:_e,start:st,interrupt:Ue,get retreating(){return N&&m>=0},update:Be,pose:pe,touch:lt,get active(){return m>=0},get insertion(){return w},get launching(){return!N&&m>=V&&m<.43},get freedom(){return Z(V,.43)*(1-Z(3.45,W))*(i.active?1:1-Z(1.15,1.4)*(1-Z(2.52,2.76)))},get wingLead(){return Math.min(0,m-V)},get wingLanding(){return Math.max(0,m-W)},get tuck(){return x},get framing(){return m<0?0:Z(0,.86)*(1-Z(3.05,K))},get sipping(){return!N&&w>.8},get sips(){return A},get error(){return O}}}var eu=[{name:"Purple-throated mountain-gem",gorget:[0,1,1],crown:[0,1,1],body:[0,1,1],sheen:[0,1,1]},{name:"Ruby-throated",gorget:[102,1.3,.78],crown:[-45,.95,.9],body:[170,.55,1.05],sheen:[0,.08,1.9]},{name:"Anna's",gorget:[55,1.05,1.1],crown:[150,1.05,1.05],body:[175,.5,1.1],sheen:[150,.4,1]},{name:"Sapphire-throated",gorget:[-28,1.3,.6],crown:[105,1,1],body:[150,.75,1],sheen:[32,1.15,1]},{name:"Fiery-throated",gorget:[116,1.25,.82],crown:[55,1,.95],body:[185,.7,.95],sheen:[-92,1.2,1.15]}],wr=[.2126,.7152,.0722];function Qh([r,e,t],n=new ht){let i=ut.degToRad(r),s=Math.cos(i),o=Math.sin(i),a=1/3,l=Math.sqrt(a),c=new ht().set(s+a*(1-s),a*(1-s)-l*o,a*(1-s)+l*o,a*(1-s)+l*o,s+a*(1-s),a*(1-s)-l*o,a*(1-s)-l*o,a*(1-s)+l*o,s+a*(1-s)),h=1-e,u=new ht().set(wr[0]*h+e,wr[1]*h,wr[2]*h,wr[0]*h,wr[1]*h+e,wr[2]*h,wr[0]*h,wr[1]*h,wr[2]*h+e);return n.multiplyMatrices(u,c).multiplyScalar(t)}function Kd(r){return[Qh(r.gorget),Qh(r.crown),Qh(r.body),Qh(r.sheen)]}function ov(r){let e=r.plumage.uPal.value,t=e.map(s=>s.clone()),n=Kd(eu[0]),i=1;return{select(s,o){n=Kd(eu[s]??eu[0]),e.forEach((a,l)=>t[l].copy(a)),i=0,o||r.ruffle("throat",.25),o&&this.update(1)},update(s){if(i===1)return;i=Math.min(1,i+s/.55);let o=it(i);for(let a=0;a<4;a++)for(let l=0;l<9;l++)e[a].elements[l]=ut.lerp(t[a].elements[l],n[a].elements[l],o)}}}var tu=class{angle=0;tilt=0;zoom=1;from=0;to=0;phase=1;get turning(){return this.phase<1}face(e,t){this.from=this.angle;let n=e?-Math.PI:0;this.to=this.angle===0||this.angle===-Math.PI?n:n+Math.round((this.angle-n)/(2*Math.PI))*2*Math.PI,this.phase=t?1:0,this.tilt=0,this.zoom=1,t&&(this.angle=n)}drag(e,t,n){(e||t)&&(this.phase=1,this.angle-=e*Math.PI*1.45,this.tilt=Ve(this.tilt+t*2.7,-.93,1.06)),this.zoom=Ve(this.zoom*Math.exp(n),.64,3.4)}update(e){this.turning&&(this.phase=Math.min(1,this.phase+e/1.6),this.angle=ut.lerp(this.from,this.to,ut.smootherstep(this.phase,0,1)),this.turning||(this.angle%=2*Math.PI))}};function av(r,e,t){let n=new b,i=[[.4,()=>r.ruffle("shake")],[3,()=>{if(r.busy)return!1;r.headPosition(n).addScaledVector(e,.24),n.y-=.06,t.gnat(n)}],[10.5,()=>r.sing(2.2)],[13.5,()=>r.lick(.65,3)],[15,()=>r.hopBy(r.root.position.x>t.home?-.26:.26)],[17.5,()=>r.sing(1.6)],[20,t.flyBy],[22.5,()=>Math.abs(r.root.position.x-t.home)<.01||r.hopTo(t.home)],[24.5,()=>{if(r.busy)return!1;r.root.getWorldPosition(n).addScaledVector(e,.6),n.y+=1.02,t.seed(n)}],[30,()=>!r.busy&&(r.ruffle("puff",.6),!0)],[32,()=>r.sing(1.4)]],s=-1,o=0;return{get active(){return s>=0},get seconds(){return Math.floor(s)},get step(){return o},toggle(){s=s<0?0:-1,o=0},update(a){if(!(s<0)){for(s+=a;o<i.length&&s>=i[o][0];){let[l,c]=i[o];if(c()===!1&&s-l<4)break;o++}s>=35&&(s=-1)}}}}function AS(r){let e=r.clone();return e.customProgramCacheKey=()=>r.customProgramCacheKey()+"-tracts",e.onBeforeCompile=(t,n)=>{r.onBeforeCompile(t,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vWing;`).replace("#include <project_vertex>",`vWing = step(1.5, aData.y);
#include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vWing;`).replace("#include <opaque_fragment>",`
        vec3 tract = vec3(.052,.51,.44);
        if (vFData.y > .5) tract = vec3(.97,.24,.16);
        if (vFData.y > 1.5) tract = vec3(1.,.65,.11);
        if (vFData.y > 2.5) tract = vec3(.61,.29,.94);
        if (vWing > .5) tract = vec3(.065,.36,.98);
        float edgeU = abs(vFUv.x);
        float shaft = 1. - smoothstep(.03,.10 + fwidth(edgeU),edgeU);
        float vane = .38 + .38 * vFData.x + .28 * vFUv.y;
        float rim = smoothstep(.76,.99,max(edgeU, vFUv.y));
        outgoingLight = tract * vane * (.85 - .53 * rim) + .13 * shaft + .08 * outgoingLight;
        #include <opaque_fragment>`)},e}function RS(r,e){let t=new ki,n=r.rig.skeleton.bones,i=n.map(()=>new b),s=n.map(k=>n.indexOf(k.parent)),o=new b,a=new b,l=new b,c=new ye(6487009),h=new ye(16759635),u=new ye(15007740),d=n.map(k=>/^(primary|secondary|rectrix)/.test(k.name)?h:c),f=new Map,{position:p,skinIndex:v,skinWeight:g}=r.feathers.flight.geometry.attributes,m=new b,x=new b;for(let k=0;k<p.count;k++){let W=v.getX(k);d[W]!==h||g.getX(k)<.99||(m.fromBufferAttribute(p,k).applyMatrix4(r.rig.skeleton.boneInverses[W]),(f.get(W)?.z??0)<m.z&&f.set(W,m.clone()))}let w=new ye(14194509),y=new dt,M=new dt,S=n.length+f.size+4;function _(k,W,K,Z=3){let z=new xt(new Float32Array(K*Z),Z).setUsage(yr);return k.setAttribute(W,z),z}let E=_(y,"position",2*S),N=_(y,"color",2*S),P=_(M,"position",S),D=_(M,"ink",S),C=_(M,"diameter",S,1),I=new Ri(y,new Ai({vertexColors:!0,transparent:!0,opacity:.92,depthTest:!1,depthWrite:!1})),T={value:1},L=new ti(M,new Xt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{scale:T},vertexShader:`
      uniform float scale;
      attribute float diameter;
      attribute vec3 ink;
      varying vec3 tint;
      varying float ring;
      void main() {
        tint = ink;
        ring = step(18., diameter);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_PointSize = diameter * scale;
      }`,fragmentShader:`
      varying vec3 tint;
      varying float ring;
      void main() {
        vec2 q = gl_PointCoord * 2. - 1.;
        float d = length(q);
        float a = 1. - smoothstep(.88,1.,d);
        float body = 1. - smoothstep(.62,.79,d);
        if (ring > .5) {
          float ticks = 1. - smoothstep(.035,.095,min(abs(q.x),abs(q.y)));
          body = max(1. - smoothstep(.048,.114,abs(d-.68)),ticks * step(.36,d));
          a *= max(smoothstep(.46,.56,d),ticks * step(.36,d));
        }
        gl_FragColor = vec4(mix(vec3(.008,.04,.045),tint,body),a);
        #include <colorspace_fragment>
      }`}));I.frustumCulled=L.frustumCulled=!1,L.renderOrder=1,t.add(I,L);let A=0,O=0;function V(k,W,K){P.setXYZ(A,k.x,k.y,k.z),D.setXYZ(A,W.r,W.g,W.b),C.setX(A++,K)}function U(k,W,K){E.setXYZ(O,k.x,k.y,k.z),N.setXYZ(O++,K.r,K.g,K.b),E.setXYZ(O,W.x,W.y,W.z),N.setXYZ(O++,K.r,K.g,K.b)}return(k,W,K)=>{if(r.away)return;if(A=O=0,r.billTip(o),K){r.headPosition(l);let z=r.pose;z.reachWeight>.001?r.root.localToWorld(a.copy(z.reachTarget)):a.copy(e),U(l,o,c),U(o,a,h),V(l,u,8),V(o,c,12),V(a,h,31)}else{for(let z=0;z<n.length;z++){let J=i[z].setFromMatrixPosition(n[z].matrixWorld);V(J,d[z],d[z]===h?5:7)}for(let z=0;z<n.length;z++)s[z]>=0&&U(i[s[z]],i[z],d[z]);for(let[z,J]of f)x.copy(J).applyMatrix4(n[z].matrixWorld),U(i[z],x,w);U(i[n.indexOf(r.rig.bones.bill)],o,u),V(o,u,5)}for(let z of[E,N,P,D,C])z.needsUpdate=!0;y.setDrawRange(0,O),M.setDrawRange(0,A),T.value=Math.max(1,k.domElement.height/Math.max(1,innerHeight));let Z=k.autoClear;k.autoClear=!1;try{k.render(t,W)}finally{k.autoClear=Z}}}function lv(r,e,t,n,i,s,o,a){let l="scene",c,h,{contour:u,flight:d,fuzz:f}=i.feathers,p=u.material,v={value:!1},g=p.onBeforeCompile.bind(p);p.onBeforeCompile=(C,I)=>{g(C,I),C.uniforms.uSingleSample=v,C.fragmentShader=`uniform bool uSingleSample;
`+C.fragmentShader.replace("#include <opaque_fragment>",`if (uSingleSample && diffuseColor.a < .5) discard;
#include <opaque_fragment>`)};let m=new hn({wireframe:!0}),x=new Dn,w=new Dn,y=new b,M=new b,S=new b,_=new hn({color:15073269,wireframe:!0,transparent:!0,opacity:.8,clippingPlanes:[w]}),E=["skin","bare","bill","eyes","nict","tongue"].map(C=>{let I=i.root.getObjectByName("bird."+C);return{mesh:I,material:I.material}}),N=[u,d,f];i.root.traverse(C=>{C.name.startsWith("bird.wingBlur")&&N.push(C)}),o.children.forEach(C=>{(C.name==="fuzz"||C.name==="twig.hairs")&&N.push(C)});let P=[];function D(){let C=I=>{I.visible&&(I.visible=!1,P.push(I))};for(let I of e.children)I!==s&&I!==o&&C(I);N.forEach(C),e.overrideMaterial=m;try{r.render(e,t)}finally{e.overrideMaterial=null;for(let I of P)I.visible=!0;P.length=0}}return{singleSample:v,select(C){if(C!==l){if(l==="drawing"&&n.endDrawing(),l==="head"||C==="head"){r.localClippingEnabled=C==="head",p.clippingPlanes=C==="head"?[x]:null,p.needsUpdate=!0;for(let{mesh:I,material:T}of E)I.material=C==="head"?_:T}l=C,u.material=d.material=C==="feathers"?h??=AS(p):p,n.grade.uReveal.value=C==="drawing"?0:1}},render(C){l==="head"&&(i.rig.bones.neck2.getWorldPosition(y),i.headPosition(M),S.copy(M).sub(y).normalize(),w.setFromNormalAndCoplanarPoint(S,y.lerp(M,.35)),x.copy(w).negate());let I=f.visible;l==="feathers"&&(f.visible=!1);try{n.render(e,t,C,l==="drawing"?D:null)}finally{f.visible=I}(l==="skeleton"||l==="ik")&&(c??=RS(i,a),c(r,t,l==="ik"))}}}function cv(){let r;function e(t,n,i){return{groomTurn:t.groomTurn??0,t:n,target:t.reachTarget.clone(),dir:t.reachDir.clone(),shift:t.headShift.clone(),weight:t.reachWeight,pin:t.reachPin,roll:t.reachRoll,yaw:t.headYaw,pitch:t.headPitch,tilt:t.headRoll,body:t.bodyYaw,support:i||t.groomTurn?{lean:t.bodyPitch,roll:t.bodyRoll,chest:t.chestPitch,stabil:t.headStabil,hips:t.bodyShift.clone()}:null,L:{...t.wing.L},R:{...t.wing.R}}}return{begin(t,n,i=!1){r=e(t,n,i)},apply(t,n){let i=r;if(!i)return;let s=n-i.t;if(s>=.32){r=void 0;return}let o=1-it(s/.23),a=1-it((s-.08)/.24);if(i.groomTurn&&Ph(t,i.groomTurn*o),t.headYaw+=(i.yaw-t.headYaw)*o,t.headPitch+=(i.pitch-t.headPitch)*o,t.headRoll+=(i.tilt-t.headRoll)*o,t.headShift.lerp(i.shift,o),t.bodyYaw+=(i.body-t.bodyYaw)*o,i.support){let l=1-it((s-.13)/.19);t.bodyPitch+=(i.support.lean-t.bodyPitch)*l,t.bodyRoll+=(i.support.roll-t.bodyRoll)*l,t.chestPitch+=(i.support.chest-t.chestPitch)*l,t.headStabil+=(i.support.stabil-t.headStabil)*l,t.bodyShift.lerp(i.support.hips,l)}t.reachTarget.copy(i.target),t.reachDir.copy(i.dir),t.reachWeight=i.weight*(1-it(s/.15)),t.reachPin=i.pin,t.reachRoll=i.roll,t.wing.L.out=i.L.out*a,t.wing.L.twist=i.L.twist*a,t.wing.R.out=i.R.out*a,t.wing.R.twist=i.R.twist*a}}}function CS(r,e,t,n,i,s,o){let a=s.x-r.x,l=s.y-r.y,c=s.z-r.z,h=(a*e+l*t+c*n)/i;return h>0&&h<1&&(a-h*e)**2+(l-h*t)**2+(c-h*n)**2<o**2}function PS(r,e){let{eye:t,forward:n,chest:i,branch:s}=r,o=e.point.x-t.x,a=e.point.y-t.y,l=e.point.z-t.z,c=o*o+a*a+l*l,h=e.kind==="flower"?2.8:e.kind==="prey"?1.65:2.1;if(c<1e-6||c>h*h)return 0;let u=Math.sqrt(c),d=(o*n.x+a*n.y+l*n.z)/u;if(d<-.94||i&&CS(t,o,a,l,c,i,.18))return 0;if(s&&e.kind!=="branch"&&a<0){let f=((s.y-t.y)*a+(s.z-t.z)*l)/(a*a+l*l);if(f>0&&f<1&&Math.abs(t.x+o*f-s.x)<.75&&(t.y+a*f-s.y)**2+(t.z+l*f-s.z)**2<.055**2)return 0}return(.48+.52*Ve((d+.94)/1.22))*(1-.58*u/h)}var nu=class{focus;flower;flowers=[];occupied;visitor;prey;since=0;exposure=new Map;clearPointer(){this.exposure.delete("cursor"),this.exposure.delete("twig"),(this.focus?.kind==="pointer"||this.focus?.kind==="branch")&&(this.focus=void 0)}clear(){this.flowers.length=0,this.occupied=this.visitor=void 0,this.exposure.clear(),this.focus=this.flower=this.prey=void 0}scan(e,t,n,i){let s=e.t,o,a=.33;this.flower=this.prey=void 0,this.flowers.length=0,this.occupied=this.visitor=void 0;for(let[l,c]of this.exposure)s-c.seen>.33&&this.exposure.delete(l);for(let l of n.objects){let c=PS(n,l);if(!c)continue;let h=this.exposure.get(l.id);if(!h){this.exposure.size<16&&this.exposure.set(l.id,{since:s,seen:s});continue}h.seen=s;let u=s-h.since;if(u<(l.kind==="flower"?.28:.08))continue;if(l.kind==="visitor"&&l.atFlower){this.occupied=l.atFlower;let m=t.flowers.get(l.atFlower);m&&(m.competition=s)}let d=0,f=Ve(l.motion);switch(l.kind){case"pointer":e.alert<.25&&f<.85&&t.safePass(s),d=(.5+(l.near??0)+f*.35)*t.novelty*Math.exp(-u/(1.6+f))*(1-.42*e.fatigue);break;case"flower":t.see(l.id,l.point,s),d=l.open?(.2+e.hunger)*t.value(l.id,s)*Math.exp(-u/2):0;break;case"prey":d=.39+.65*e.protein+.3*e.hunger+.29*f;break;case"branch":case"visitor":case"ambient":d=(.4+f+e.stress*.36)*Math.exp(-u/1.15)}let p={...l,duration:u,salience:d*c};if(i!==void 0&&l.id!==i&&(l.kind==="flower"||l.kind==="prey"))continue;l.kind==="flower"&&l.open&&this.flowers.push(p),l.kind==="flower"&&l.open&&(!this.flower||t.value(l.id,s)>t.value(this.flower.id,s))&&(this.flower=p),l.kind==="prey"&&(!this.prey||p.salience>this.prey.salience)&&(this.prey=p),l.kind==="visitor"&&l.atFlower&&(this.visitor=p);let v=this.focus?.id===l.id&&s-this.since<.55,g=p.salience+(v?.23:0);g>a&&(a=g,o=p)}o?.id!==this.focus?.id&&(this.since=s),this.focus=o}};var iu=class{memory;senses=new nu;life;random;log=[];scores=[];due=0;sampled=0;reconsider=5;lockedUntil=0;prepare;executing;recent=[];cooldown={};perchedSince=0;seenPrey="";nextHunt=0;missed=0;needsClean=0;revisit;resting="";shiftedAt=-10;branchSide=0;last="settling";decisions=0;scans=0;constructor(e,t){this.life=e,this.random=e.random,this.memory=new Vh(t)}get dueNow(){return this.life.t+1e-7>=this.due}get preparing(){return this.prepare?.choice}get active(){return this.executing?.goal}get looking(){let e=this.preparing??this.executing;if(e?.goal==="inspect"&&e.target)return this.senses.occupied===e.target?this.senses.visitor:this.senses.flowers.find(t=>t.id===e.target);if(this.preparing?.goal==="sip")return this.senses.flowers.find(t=>t.id===e?.target);if(this.preparing?.goal==="hunt")return this.senses.prey;if(!(this.life.t<this.lockedUntil&&this.resting==="quiet"))return this.senses.focus}record(e,t,n){this.last=t,this.log.length>=24&&this.log.shift(),this.log.push({t:this.life.t,event:e,goal:n,detail:t})}explain(){let e=this.life,t=this.looking;return{t:e.t,rhythm:e.state,hunger:e.hunger,protein:e.protein,fatigue:e.fatigue,upkeep:e.upkeep,curiosity:e.curiosity,trust:e.trust,stress:e.stress,alert:e.alert,drowsy:e.drowsy,attention:t&&{kind:t.kind,id:t.id,salience:t.salience},goal:this.executing?.goal??this.preparing?.goal??(e.available?this.resting||"rest":e.state),stage:this.executing?"execute":this.prepare?"prepare":"wait",reason:this.last,reconsider:this.reconsider,decisions:this.decisions,scans:this.scans,candidates:this.scores.map(n=>({...n})),memory:this.memory.explain(),events:this.log.map(n=>({...n}))}}nearFoot(e){let t=this.life.t;this.life.available&&t-this.shiftedAt>8&&!this.executing&&!this.prepare&&this.life.fatigue<.6&&this.memory.novelty>.45&&(this.shiftedAt=t,this.branchSide=e,this.reconsider=Math.min(this.reconsider,t+.18))}clearInput(){this.branchSide=0,this.senses.clearPointer()}interrupt(e,t){let n=this.life,i=this.active??this.preparing?.goal;e==="alarm"&&(this.memory.danger(Gh(t),n.t),(i==="preen"||i==="sip")&&(this.revisit={goal:i,until:n.t+75})),e==="night"&&(this.revisit=void 0,this.needsClean=0),(e==="night"||e==="alarm")&&(this.executing=void 0),this.prepare=void 0,this.clearInput(),this.senses.clear(),this.lockedUntil=n.t+(e==="alarm"?4:1),this.reconsider=n.t+(e==="alarm"?6:3),this.resting=e==="alarm"?"vigilance":"",this.record("interrupt",e,i)}nectar(e,t,n,i,s,o=1){let a=this.life.t;(s||i)&&this.memory.visit(e,t,a,n,i,o),n>0&&(this.needsClean=a+16),this.record("flower",i?"withdrawn":s?n>0?"harvested":"empty":"missed","sip"),this.cooldown.sip=a+(i?12:18),this.reconsider=a+1}swallowed(){this.needsClean=this.life.t+13,this.missed=0,this.reconsider=this.life.t+1,this.record("food","swallowed","hunt")}finish(e,t){let n=this.life;this.active===e&&(this.executing=void 0),["hop","fly","sip","stretch"].includes(e)&&(this.perchedSince=n.t),e==="hunt"&&(t||(this.missed=Math.min(4,this.missed+1)),this.nextHunt=n.t+(t?12:3+this.missed*2)),t&&(e==="preen"&&(n.upkeep*=.12),e==="puff"&&(n.upkeep*=.83),e==="clean"&&(this.needsClean=0),(e==="fly"||e==="hop"||e==="inspect")&&(n.curiosity*=.23),this.revisit?.goal===e&&(this.revisit=void 0)),this.lockedUntil=n.t+(t?1:2),this.reconsider=this.lockedUntil+this.random()*(n.t-n.lastMeal<6?1:6),this.record(t?"complete":"failed",t?"released":"back-off",e)}rank(e){let t=this.life,n=t.t,i=this.memory,s=Ve(1-t.alert-t.stress*.9),o=t.fatigue,a=t.hunger,l=Ve(1-(n-t.lastMeal)/14),c=Gh(e.x),h=i.preferred(),u=Ve((n-this.perchedSince)/105),d=[],f=(m,x,w,y,M)=>{if(n<(this.cooldown[m]??0))return;let S=this.recent.filter(P=>P===m).length,_=m==="rest"?0:S*.14+(this.recent[0]===m?.19:0),E=this.revisit?.goal===m&&this.revisit.until>n?.22*s:0,N=x-_+E+(this.random()-.5)*.27;d.push({goal:m,score:N,why:E?"resume-after-alarm":w,target:y,x:M})};f("rest",.46+.53*o+.55*l+.09*i.safety(c)+(e.gentle?.13:0),l>.2?"digest":o>.4?"recover":"quiet"),f("inspect",.22+.32*t.curiosity+.23*a+.55*t.stress+.05*this.missed,t.stress>.2?"vigilance":this.missed?"search-after-miss":"scan"),t.quietTime>55&&a<.53&&o>.23&&s>.83&&f("nap",.38+.95*o+.32*l,"rest-after-effort"),this.needsClean>n&&s>.65&&f("clean",.73+.47*l,"after-feeding");let p=Math.abs(e.wind??0),v=this.senses.occupied;if(!e.gentle&&t.quietTime>4&&s>.52&&a>.24)for(let m of this.senses.flowers){if(v===m.id)continue;let x=i.value(m.id,n);if(x<=.39)continue;let w=m.point,y=e.view.eye,M=Math.hypot(w.x-y.x,w.z-y.z,w.y-y.y),S=Ve(w.y-.36),_=.042*Math.max(0,M-1)+p*(.09+.25*S),E=m.display??1,N=(1.58*a+(e.twilight?.17:0))*x*(.76+.24*E);f("sip",N-.26*o-_,v?"alternate-bloom":"energy-and-refill",m.id)}v&&s>.75&&i.flowers.has(v)&&f("inspect",.46+.36*a+.15*i.value(v,n),"watch-feeding-patch",v);let g=this.senses.prey;if(g&&n>=this.nextHunt&&s>.4&&g.salience>.29&&t.protein+a>.32&&f("hunt",.22+.47*g.salience+.47*t.protein+.15*a-.23*o-.38*l,"moving-prey",g.id),s>.74&&(f("preen",.14+.83*t.upkeep+.11*i.safety(c)-.12*a,"feather-care"),f("sing",.35+.2*s-.18*o-.12*a,"perch-call"),f("puff",.32+.35*t.upkeep,"settle-feathers"),f("stretch",.19+.47*u+.12*o,"after-stillness")),!e.gentle&&!l&&o<.65){let m=i.safety(h)-i.safety(c),x=e.wind!==void 0&&(p>.52||e.dusk||t.stress>.28),w=h!==c?h:c===1?this.random()<.5?0:2:1;this.branchSide&&n-this.shiftedAt<.8&&Math.abs(e.x+this.branchSide*.17)<.44?f("hop",.68+.23*i.novelty,"movement-near-feet",void 0,e.x+this.branchSide*.17):x&&e.x>-.6&&i.safety(0)>=0?f("hop",.5+.36*p+(e.dusk?.19:0),"sheltered-twig",void 0,-.88):v&&c!==2&&i.safety(2)>.15&&p<.4?f("hop",.51+.26*a,"overlook-flowers",void 0,.37):f("hop",.22+.35*t.curiosity+.55*m+.1*u,m>.16?"safer-perch":"explore-perch",void 0,Ja[w]),t.quietTime>50&&n>75&&s>.82&&!x&&f("fly",.04+.53*t.curiosity+.13*u-.25*o,"explore")}return this.decisions++,this.scores=d.sort((m,x)=>x.score-m.score),this.scores[0]}update(e,t){let n=this.life,i=n.t;if(!this.dueNow)return;if(this.due=i+(n.night?1:.12),this.memory.tick(i,i-this.sampled,e.busy||!n.available||n.stress>.2?null:Gh(e.x)),this.sampled=i,n.available&&e.canSee?(this.senses.scan(n,this.memory,e.view,this.preparing?.goal==="inspect"?void 0:this.preparing?.target),this.scans++):this.senses.clear(),e.busy||!n.available||this.executing){this.prepare&&this.record("cancel","occupied",this.preparing?.goal),this.prepare=void 0;return}if(this.prepare){let l=this.prepare,c=l.choice,h=c.goal==="sip"&&(this.senses.flower?.id!==c.target||this.senses.occupied===c.target)||c.goal==="hunt"&&this.senses.prey?.id!==c.target;if(h&&++l.lost<=2)return;if(h||e.gentle&&["fly","hop","sip"].includes(c.goal)){this.prepare=void 0,this.cooldown[c.goal]=i+4,this.reconsider=i+1,this.record("cancel",h?"target-lost":"reduced-motion",c.goal);return}if(l.lost=0,i<l.ready)return;if(this.prepare=void 0,!t(c)){this.cooldown[c.goal]=i+8,this.finish(c.goal,!1);return}this.executing=c,this.cooldown[c.goal]=i+{sing:48,puff:32,preen:55,stretch:58,fly:130,hop:21,clean:10,inspect:10,sip:10,hunt:3,rest:0,nap:0}[c.goal],this.record("start",c.why,c.goal);return}if(i<this.lockedUntil||n.alert>.6)return;let s=this.senses.prey,o=s&&this.seenPrey!==s.id&&i>=this.nextHunt;if(i<this.reconsider&&!o)return;s&&(this.seenPrey=s.id);let a=this.rank(e);if(a.goal!=="rest"&&(this.recent=[a.goal,...this.recent.slice(0,3)]),a.goal==="rest"||a.goal==="nap"){let l=6+this.random()**2*(e.gentle?36:24);this.lockedUntil=i+Math.min(5,l/2),this.reconsider=i+l,a.goal==="nap"&&n.nap(l),this.resting=a.why,this.record("wait",a.why,a.goal)}else{this.resting="";let l=a.goal==="hunt"?.13:a.goal==="sip"?.65:.24;this.prepare={choice:a,ready:i+l*(.8+this.random()*.8),lost:0},this.record("prepare",a.why,a.goal)}}};function hv(r,e,t){let n=r.pose,i={point:new b,up:new b,tangent:new b,radius:0},s=Array.from({length:5},()=>new b),o=new b,a=new b(-.012,-.009,-.005),l=new b(.255,.705,.135),c=NaN,h=!1;function u(){let d=r.root.position;if(d.x===c)return h;c=d.x,h=!1;for(let f=0;f<s.length;++f){if(!e(c+.454-f*.014,i))return!1;let{y:p,z:v}=i.point;if(p-d.y<.06||p-d.y>.125||v-d.z<.035||v-d.z>.08)return!1;s[f].copy(i.point)}return h=!0,!0}return{pose(d,f,p){if(!(f>0&&f<1))return;let v=(x,w)=>it((f-x)/(w-x)),g=v(0,.27)*(1-v(.69,1));if(d==="stretch"){let x=n.wing[p===1?"L":"R"],w=v(.09,.4)*(1-v(.58,.94)),y=v(.16,.49)*(1-v(.61,.87));n.bodyShift.x-=p*.009*g,n.bodyRoll+=p*.06*g,n.bodyPitch+=.04*g,n.tailYaw-=p*.11*w,n.tailFan+=.22*y,x.out+=.37*w,x.twist+=.23*y,x.lift+=.13*w,x.droop+=.075*y,n.headRoll-=p*.055*g;return}if(n.jaw*=1-g,n.tongueOut*=1-g,p===1&&u()){let x=v(0,.23)*(1-v(.76,1)),w=v(.29,.43)*(1-v(.59,.69));if(n.bodyPitch+=(.235-n.bodyPitch)*g,n.bodyRoll+=(-.14-n.bodyRoll)*g,n.bodyYaw+=(.32-n.bodyYaw)*g,n.bodyShift.lerp(a,g),n.chestPitch+=(.145-n.chestPitch)*g,n.tailYaw-=.13*g,n.headStabil*=1-g,n.headShift.multiplyScalar(1-g),n.headYaw+=(1.86-n.headYaw)*x,n.headPitch+=(-1.12-n.headPitch)*g,n.headRoll*=1-g,n.nict+=.28*w,w>0){let y=v(.43,.59)*(s.length-1),M=Math.min(s.length-2,Math.floor(y));o.lerpVectors(s[M],s[M+1],y-M),t.at(o.x,n.reachTarget).add(o),r.root.worldToLocal(n.reachTarget),n.reachDir.subVectors(n.reachTarget,l).normalize();let S=.07*w*(1-w);n.bodyShift.y+=S,n.reachTarget.y+=S+.002,n.reachPin=1,n.reachWeight=w}return}let m=v(.23,.31)-1.65*v(.31,.42)+1.02*v(.44,.52)-.37*v(.52,.64);n.bodyPitch+=.065*g,n.bodyYaw+=p*.11*g,n.headYaw+=(p*(.63+.28*m)-n.headYaw)*g,n.headPitch+=(-.32+.075*m-n.headPitch)*g,n.headRoll+=(p*(.09-.17*m)-n.headRoll)*g,n.nict+=.43*Math.abs(m)}}}var $i=(r,e={})=>{window.webkit?.messageHandlers.perch.postMessage({type:r,...e})};function ru(r){let e=String(r instanceof Error?r.message+" "+r.stack:r).slice(0,1400);console.error(e),$i("error",{message:e})}window.addEventListener("unhandledrejection",r=>ru(r.reason));window.addEventListener("error",r=>ru(r.message));var nl=document.querySelector("#forest"),Qe={...S0,...window.initial};async function IS(){let r=new eh({canvas:nl,antialias:!1,depth:!1,alpha:!1,powerPreference:"low-power"}),e=r.getContext();r.debug.onShaderError=(X,me,Te,Ye)=>{throw new Error([X.getProgramInfoLog(me),X.getShaderInfoLog(Te),X.getShaderInfoLog(Ye)].join(" "))},nl.addEventListener("webglcontextlost",X=>{X.preventDefault(),ru("WebGL context lost")}),r.shadowMap.enabled=!0,r.shadowMap.type=ms,r.outputColorSpace=Yt;let t=new ki,n=new ln(39,1,.02,96),i=Math.min(r.capabilities.maxTextureSize,e.getParameter(e.MAX_RENDERBUFFER_SIZE)),s=X=>Array.from(e.getInternalformatParameter(e.RENDERBUFFER,X,e.SAMPLES)),o=s(e.DEPTH_COMPONENT24),a=s(e.RGBA16F).filter(X=>o.includes(X)),l={samples:0},c=vg(r,l);c.setToneMapping(Aa),c.endDrawing();let h=c.grade;h.uGrain.value=.012,h.uContrast.value=.93,h.uSat.value=1,h.uVignette.value=.21,h.uGamma.value.set(1.025,1.045,1.04);let u=Gg(t,c.bakeLeaves),d=Ug(c,u,r.extensions.has("EXT_color_buffer_float")),f=new ki,p=eg();p.material.uniforms.uEnv.value=1,f.add(p.mesh);let v=new So(r);t.environment=v.fromScene(f,.02).texture,v.dispose(),p.material.dispose(),p.mesh.geometry.dispose();let g=new ba(16775151,5522756,1),m=new qr(16771795,2.4),x=new qr(16775147,1.6);m.position.set(-1.3,3.6,1.65),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.target.position.set(.21,.5,0),m.shadow.bias=-15e-5,m.shadow.normalBias=.025,m.shadow.radius=3,Object.assign(m.shadow.camera,{left:-1.17,right:1.3,top:1.18,bottom:-1.24,near:.5,far:8}),x.position.set(-1.9,1.8,-2.4),t.add(g,m,m.target,x);let w;try{w=await Ng()}catch(X){console.error(X),$i("error",{message:"branch-download"});return}Object.assign(Qe,window.initial);let y=URL.createObjectURL(new Blob([w],{type:"model/gltf-binary"})),M=await pg(y).finally(()=>URL.revokeObjectURL(y));kg(r,M.group);let S=mg();t.add(M.group);let _=Og(M.group);S.use(M.group);let E=Bg(M.fuzz,S.uniforms.uSway.value,$t);E&&(t.onBeforeRender=(X,me,Te)=>E(Te,d.stats.mode!=="full"));let N=Math.floor(Math.random()*2147483647),P=sh(Qe.light,ka()),D={...P},C=Qe.ecosystem?.length===13&&Qe.ecosystem.every(X=>Number.isFinite(X)&&X>=0&&X<=1)?Qe.ecosystem:void 0,I=new Xh(tn(N^25481),P,C?.slice(0,9)),T=I.air,L=Zg(t,M.group,S,I,tn(N^38482)),A=Q0({species:D0,seed:N}),O=new zt,V=A.layer("hop"),U=A.layer("gaze"),k=A.layer("forage"),W=L.blossoms,K=L.blossom,Z=new b,z=new b;jg(A.feathers.contour.material),Qg(r,A.feathers.contour);let J=A0(t,n,A),H=sv(A,O,Z,z,J);function ue(){return!bi||sn||be||!ie.available||He!=="day"||P.dark>.3||Cr()||Ct||qt.active||A.fleeing||H.active||oe.preparing||$n>=0||!H.start()?!1:(J.begin(),Gn=!1,Ee=ie.t,!0)}let ee=rv(A,H,m),we=lv(r,t,n,c,A,O,M.group,Z),Ge=new tu,ce=M0(n,Ge);function _e(X){ce.set(X),sn&&bi&&(Ht(0),Qr())}let We=ov(A);Ge.face(Qe.rear,!0),We.select(Qe.palette,!0),O.add(A.root),t.add(O),V.homeAfter=[0,0],V.home=$t,A.root.position.x=$t;let Ue=[-.78,Dd[1]],wt=dg(M.group,Ue);A.setPerch(wt,Ue);let et=$g(A,wt,S);S.load($t),S.settle(),A.mind.on("perch",X=>{S.push(X.x,X.push,X.side),S.load(X.on?X.x:null)});let st=b,Be=new st($t,.55,0),pe=new st,lt=new st,fe=new st,Xe=new st,ct=A.billTip.bind(A),Y=xg(t),yt=Wg(_g,t,()=>new st($t,.85,0),tn(N^29101)),gt=Mg({scene:t,camera:n,renderer:r,center:Be,dof:()=>c.dof,passSeed:(X,me)=>{P.dark<.6&&Y.spawn(X,me)}}),ie=new rh(Qe.familiar,tn(N^5804)),oe=new iu(ie,Qe.experience);oe.memory.others(C?.slice(9));let ft=hv(A,wt,S),Fe=oe.memory.summary(),qe=45;function B(X=!1){if(!X&&ie.t<qe)return;qe=ie.t+45,$i("ecosystem",{values:[...I.snapshot(),...oe.memory.others()]});let me=oe.memory.summary();me.some((Te,Ye)=>Math.abs(Te-Fe[Ye])>(Ye===4?.5:.012))&&($i("experience",{values:me}),Fe=me)}let R=cv(),$=new ih,ge=Object.assign(A.layer("flee"),{escapeSide:0});ie.lighting(P.dark);let de=0,Se=0,Le=0,se=0,ae=0,Pe=0,G=0,ne=-1,re=-99,Ee=-99,Me=-99,Re=0,tt=-10,_t=-20,ve=0,nt=!1,bt=0,be=!1;A.onPick=yt.pick,A.onSwallow=yt.swallowed,A.mind.on("strike",()=>yt.strike()),A.mind.on("ate",X=>{if(!yt.owns(X.id)||!ie.available)return;let me=X.id===ne;ie.eat(me,.045),oe.swallowed(),Se++,me&&(ne=-1,de++,$i("fed",{trust:ie.trust}))}),A.mind.on("ruffle",X=>{if(X.kind==="throat"||A.away)return;Me=ie.t;let me=Math.atan2(n.position.x-A.root.position.x,n.position.z)+(Math.random()<.5?-1:1)*(1+Math.random()*.4),Te=new st(Math.sin(me),0,Math.cos(me)),Ye=A.root.getWorldPosition(new st).addScaledVector(Te,.16);Ye.y+=.25+Math.random()*.21,gt.shed(Ye,Te,Math.random()<.54)});let Dt=Jg(A,ie,()=>be);A.onPose=X=>{if(H.active){H.pose(X),ee.steer(X);return}let me=oe.active;if((me==="clean"||me==="stretch")&&ft.pose(me,Ve((ie.t-sl)/Bo),np),R.apply(X,ie.t),A.fleeing&&ee.steer(X),A.perched&&!A.busy&&!me&&!A.singing){let Ye=Cs*(be?.24:1)*(1-.65*ie.drowsy);X.bodyRoll-=.035*Ye,X.tailFan+=.047*Math.abs(Ye),X.tailPitch+=.022*Ye,X.fluff+=.034*Math.abs(Ye)}let Te=ie.drowsy;Te<=.001||(X.lidUpper=ut.lerp(X.lidUpper,.91,Te),X.lidLower=ut.lerp(X.lidLower,1,Te),X.nict*=1-Te,X.bodyShift.y-=.047*Te,X.fluff+=.135*Te,X.headPitch=ut.lerp(X.headPitch,-.24+.014*X.breath,Te),X.headYaw=ut.lerp(X.headYaw,-.38,Te),X.headRoll=ut.lerp(X.headRoll,.15,Te),X.jaw*=1-Te)};let rn=new st,Zn=new st,As=new st,Ji=new st,Mr=new xe,qt=av(A,Ji,{home:$t,gnat:X=>yt.spawn(X,!0),flyBy:()=>gt.flyBy(!0),seed:X=>Y.spawn(X)}),Sr=new Ea,xi=new xe,Er=new st,Tr=new xe,$r=new ps,Jr=new Dn,No=new st,Ar=new st,ji=new st,su=new st,Rs=-1,Kn=-20,Rr=-20,sn=!1,bi=!1,Qi=0,F=0,q=0,te=0,j=0,Q=1,Ce=1,He="day",Ie=0,Oe=0,je=0,pt=ka(),mt;function Ze(){let X=Math.max(1,innerWidth),me=Math.max(1,innerHeight);mt=T0(X,me,devicePixelRatio,Qe.quality,Qe.graphics,i,a);let{width:Te,height:Ye,innerWidth:Ut,innerHeight:An}=mt;Q=Te,Ce=Ye,(nl.width!==Te||nl.height!==Ye)&&r.setSize(Te,Ye,!1),_.value=An,l.samples=mt.samples,c.setSize(Ut,An,1),we.singleSample.value=!mt.samples,n.setViewOffset(X,me,0,-.08*me,X,me),u.u.aspect.value=n.aspect,d.resize(Ut,An,mt.samples),A.feathers.fuzz.visible=mt.full,A.feathers.contour.castShadow=mt.full,M.fuzz&&(M.fuzz.visible=mt.full),c.dof.uAperture.value=mt.aperture,be=Qe.subtle}let Mt=0;function Ht(X){We.update(X),Ge.update(X),ce.aim();let me=be||!Qe.follow||ie.t-Kn>2?0:1;Tr.lerp(Vt.copy(xi).multiplyScalar(me),1-Math.exp(-X*2.3)),u.u.drift.value.copy(Tr);let Te=1.52+Tr.x*.059;n.position.set(Te,.76+Tr.y*.034,3.05);let Ye=H.framing;Mt=un(Mt,Ve((-.14-V.x)/.54),1.9,X);let Ut=!J.active&&K.id==="spray"?Ye:0,An=!J.active&&K.id==="spire"?Ye:0;if(fe.set($t+.23+.1*Ye-.43*Mt*(1-Ye),.32+.296*Ye-.39*Ut+.15*An-.075*Mt*(1-Ye),0),Ge.angle||Ge.tilt||Ge.zoom!==1){Sr.setFromVector3(n.position.sub(fe)),Sr.theta+=Ge.angle,Sr.phi-=Ge.tilt;let Ir=(1-Math.cos(Ge.angle))*.5;Sr.radius*=1+Ir*(.19+.24*Ve(Qe.framing*2-1)),fe.y-=.132*Ir*(1-Ye);let Ln=Ve((Ge.zoom-1)/1.6);fe.x-=.23*Ln*(1-Ye),fe.y+=.34*Ln,n.position.setFromSpherical(Sr).add(fe)}n.zoom=Ge.zoom,ce.compose(fe,W[0].mouth),n.lookAt(fe);let an=(49-19*Qe.framing+Ye*Math.max(0,19*Qe.framing-5)+Ut*6)/Math.min(1,n.aspect*1.08),Jn=.395+.135*Mt*(1-Ye),jn=ut.radToDeg(2*Math.atan(Jn/n.aspect));n.fov=Math.min(84,Math.max(an,jn)),n.updateMatrixWorld(!0),n.updateProjectionMatrix(),n.getWorldDirection(Ji).negate(),As.crossVectors(n.up,Ji).normalize()}let Vt=new xe;function Ot(X){let me=D;He=me.phase;for(let Ln of["sun","mist","amber","dark"])P[Ln]=un(P[Ln],me[Ln],1.45,X),u.u[Ln].value=P[Ln];let{sun:Te,amber:Ye,mist:Ut,dark:An}=P,an=T.cloud*Te;u.u.wind.value=Cs,u.u.cloud.value=an,u.u.haze.value=T.mist;let Jn=Math.sin((me.t-12)*Math.PI/12)*Te,jn=1-Math.exp(-X*1.2);m.position.x+=(-1.3+1.38*Jn+1.45*ce.glint-m.position.x)*jn,m.position.y+=(2.55+1.05*Te-m.position.y)*jn,u.u.azimuth.value=(m.position.x+1.3)*.16,A.plumage.uFlash.value=.065+.935*Te,A.plumage.uGlint.value=.09+.91*Te,m.intensity=.88+1.83*Te+.62*(Ut+Ye),x.intensity=1.12+1*Te+1.6*(Ut+Ye)+.67*An,m.intensity*=1-.38*an,x.intensity*=1-.22*an,m.intensity*=1+.38*ce.glint,x.intensity*=1+.18*ce.glint,g.intensity=.37+Te*.4+.18*an,t.environmentIntensity=.63+1.03*Te-.12*an,m.color.setRGB(.54+.46*Te+.24*(Ye+Ut),.72+.25*Te-.18*Ye,1-.15*Te-.55*Ye-.24*Ut),m.color.r*=1-.075*an,x.color.setRGB(.31+.68*Te+.61*(Ye+Ut),.77+.23*Te-.26*Ye,1-.8*Ye-.43*Ut),g.color.setRGB(.58+.42*Te,.85+.15*Te,1-.09*Te),h.uExposure.value=.98+.22*Te+.1*(Ut+Ye),h.uWhite.value.set(1-.21*An+.08*Ut,1-.05*Ye,1+.26*An-.13*Ye),h.uLift.value.set(.006+.012*Ye,.011+.009*Ut,.018+.018*An);let Ir=Qe.follow&&!be&&ie.t-Kn<1.2;u.update(ie.t,Ce,Ir?Zn:null,X)}let Ct="",Ke=0,wn=0,It=0,_i,dn=P.dark,wi=0,Vn=!1,Gn=!1;function Rt(){H.active&&(Gn=!0,H.interrupt())}function pn(X){(oe.active==="stretch"||oe.active==="clean")&&R.begin(A.pose,ie.t,!0),oe.interrupt(X,V.x-$t),$n=-1,Kn=tt=-20,nt=!1,B(!0)}function Wn(){yt.scatter(ne),Ct="",ne=-1,qt.active&&qt.toggle()}function Gt(){D=sh(Qe.light,pt),dn=D.dark;let X=ie.night;ie.lighting(dn),!(!ie.night||X)&&(Wn(),pn("night"),$.reset(),Rt(),L.giveWay(),!H.active&&!A.fleeing&&(k.state!=="idle"||A.singing||A.preening)&&(R.begin(A.pose,ie.t),A.mind.emit("startle",{strength:0})))}function on(X=0){let me=oe.memory.preferred(),Te=(X||Math.abs(T.wind)>.54||He==="dusk")&&oe.memory.safety(0)>0;V.home=Te?-.65:$t+Ja[me],ge.escapeSide=X;let Ye=A.flee();return ge.escapeSide=0,Ye&&Pe++,Ye}function ci(X,me=0){if(A.fleeing||H.retreating&&Gn)return!1;let Te=ie.alarm(X);if(!Te){if(!me||ie.night||ie.recovering||!(H.active||ne>=0||k.state!=="idle"||A.preening||oe.active==="clean"||oe.preparing))return!1;ie.withdraw()}if(X&&Te&&!ie.night&&$i("familiarity",{trust:ie.trust}),Wn(),pn("alarm"),Te&&Le++,Ee=ie.t,H.active)return Rt(),A.mind.excite(.85),!0;if((A.preening||k.state!=="idle")&&R.begin(A.pose,ie.t),Te&&me&&!ie.night&&!V.busy&&on(me))return!0;let Ye=V.hold;return(ie.night||!Te)&&(V.hold=!0),X&&!ie.night&&(rn.copy(Zn),Rs=ie.t+.32),A.startle(ie.night?.38:.83),V.hold=Ye,!0}function il(X){let me=A.root.localToWorld(new st(Ve(X,-.18,.18),1.01,.56)),Te=yt.spawn(me,!0);return Te<0?!1:(ne=Te,re=ie.t,se++,!0)}function rl(X){return W.find(me=>(!X||X===me.id)&&me.open&&me.charge>=.1)}function $d(X,me){return!ie.available||A.fleeing||H.active?!1:X==="sip"?!!rl(me)&&P.dark<.5:X==="feed"?ie.t-re>=2.6&&ne<0:X==="inspect"?ie.t-_t>=1.8:!0}function Jd(X){let me=W.find(Te=>Te.id===X);return!me?.open||!H.start()?!1:(K=me,Z.copy(me.nectar),z.copy(me.mouth),L.perched&&B(!0),L.giveWay(),wi=0,Vn=Gn=!1,!0)}function ou(X,me=0,Te){if(!$d(X,Te))return!1;switch(X){case"feed":return il(me);case"sip":return Jd(rl(Te)?.id);case"visit":return L.visit();case"preen":return A.preen();case"inspect":return yt.spawn()<0?!1:(_t=ie.t,!0);case"fly":return on();case"hop":return A.hopBy(A.root.position.x<$t?.21:-.21);case"puff":return A.ruffle("shake",.75),!0;case"sing":return A.sing(1.3);default:return!1}}function Cr(){return A.busy||A.singing||ne>=0||!!oe.active}function Do(X,me=0,Te){if(X==="startle")return Qe.viewer&&ci(!1);if(!$d(X,Te))return!1;if(qt.active&&qt.toggle(),Cr()&&X!=="inspect"&&X!=="visit")return X!=="feed"&&X!=="fly"&&X!=="sip"||Ct==="fly"&&X!=="fly"?!1:(Ct=X,_i=X==="sip"?rl(Te)?.id:void 0,wn=me,Ke=ie.t+5.6,!0);let Ye=ou(X,me,Te);return Ye&&(oe.interrupt("request",V.x-$t),ie.disturb(.1),Ee=ie.t),Ye}function uv(X){return!bi||sn||Ct||qt.active||$n>=0||Cr()?!1:Do(X)}function fv(X,me){return!ie.night||ie.state!=="sleep"&&ie.state!=="settling"?!1:($r.setFromCamera(Mr.set(2*X-1,1-2*me),n),$r.ray.distanceSqToSegment(pe,lt)<.27**2)}function dv(X){if(!bi)return;if(X==="demo"&&qt.active){qt.toggle(),jr();return}if(sn)return;let me=!1;X==="demo"?ie.available&&(Ct="",oe.interrupt("demo",V.x-$t),qt.toggle(),ie.disturb(.12),me=!0,jr()):me=Do(X),$i("action",{action:X,ok:me,queued:me&&Ct===X,resting:!me&&(ie.night||ie.drowsy>=.08),waiting:X==="sip"&&!rl()})}function pv(X,me,Te){!Qe.viewer||!Number.isFinite(X+me+Te)||(X||me||Te?Ge.drag(X,me,Te):Ge.face(Qe.rear,!0),Uo(),Ee=ie.t,sn&&(Ht(0),Qr()))}function Uo(){Kn=Rr=tt=-20,Rs=-1,$.reset(),oe.clearInput(),nt=!1}function mv(X,me,Te){if(sn||!bi||!Number.isFinite(X+me))return;if(X<0||X>1||me<0||me>1){Uo();return}Mr.set(2*X-1,1-2*me),$r.setFromCamera(Mr,n);let Ye=$r.ray,Ut=Ye.distanceToPoint(pe),An=Ye.distanceToPoint(lt),an,Jn=.14;for(let er of W){let al=Ye.distanceToPoint(er.mouth);al<Jn&&(Jn=al,an=er)}let jn=an||S.reach(Ye,Ar);an&&Ye.closestPointToPoint(an.mouth,Ar);let Ir=!A.fleeing&&!H.active&&(Ut<.68||An<.35||jn),Ln=performance.now()/1e3;if(Te){if(!Ir||!Qe.feed||!ie.available)return;jn?(S.push($t,.27,.4),L.touch(ie.t,an?.id),Do("sip",0,an?.id??Io)):Do("feed",(X-.45)*1.15);return}if(!Qe.follow)return;Er.copy(pe).project(n);let Ps=$.sample(Ln,X*n.aspect,me,(Er.x+1)*n.aspect/2,(1-Er.y)/2,Ut,Ve(ie.trust+.2*oe.memory.habituation-.35*ie.stress),be);if(Re=ie.t-Kn<.2?Ve(xi.distanceTo(Mr)/.13):.16,ve=1-it((Ut-.24)/1.5),xi.copy(Mr),No.copy(pe).addScaledVector(Ji,.86),Jr.setFromNormalAndCoplanarPoint(Ji,No),Ye.intersectPlane(Jr,Zn)&&(Kn=ie.t),jn&&!ie.night&&(!be&&!H.active&&L.touch(ie.t,an?.id),Ln-Rr<.125&&(tt=ie.t,S.brush(Ar,su.copy(Ar).sub(ji).multiplyScalar((H.active?.42:1)/Math.max(.012,Ln-Rr)),Math.max(.012,Ln-Rr))),ji.copy(Ar),Rr=Ln),Ps==="escape"||Ps==="startle"&&!ie.night){let er=Ps==="escape"?$.side*(As.x<0?-1:1):0;ci(!0,er);return}if(!be&&An<.117&&ie.available&&!Cr()&&!qt.active&&!H.active){let er=Er.copy(lt).project(n).x;oe.nearFoot((Mr.x>er?-1:1)*(As.x<0?-1:1))}}let au=[],jd=new st,Qd=new st,ep=new st,tp=new st,Pr=[],gv={eye:pe,forward:Qd,chest:ep,branch:lt,objects:Pr},lu=1,sl=-20,Bo=1,$n=-1,cu=0,np=1,Cs=0;function vv(){Pr.length=0,A.billTip(Qd).sub(pe).normalize(),A.rig.bones.chest.getWorldPosition(ep);for(let[me,Te]of W.entries())Pr.push({id:Te.id,kind:"flower",point:Te.mouth,motion:0,display:I.flowers[me].openness,open:Te.open&&P.dark<.3});for(let me of yt.food())Pr.push({id:String(me.id),kind:"prey",point:me.position,motion:me.velocity.length()*3});Qe.follow&&ve>0&&ie.t-Kn<.68+ie.trust*.25&&Pr.push({id:"cursor",kind:"pointer",point:Zn,motion:Re,near:ve}),ie.t-tt<.75&&Pr.push({id:"twig",kind:"branch",point:ji,motion:.95}),L.visible&&Pr.push({id:"butterfly",kind:"visitor",point:L.position,motion:L.perched?.22:.88,atFlower:L.perched?L.targetID:void 0});let X=gt.flyNear(pe,1.25);X&&Pr.push({id:"passing",kind:"ambient",point:X,motion:.58})}function yv(X){let me=!1,Te=ie.random();switch(X.goal){case"hunt":$n=Number(X.target),cu=Se,me=yt.food().some(Ye=>Ye.id===$n),me||($n=-1);break;case"sip":me=P.dark<.3&&Jd(X.target);break;case"hop":me=A.hopTo($t+X.x);break;case"sing":me=A.sing(.9+1.55*Te);break;case"stretch":case"clean":np=Te<.5?-1:1,Bo=1.92+ie.random()*.47,me=!0;break;case"inspect":Bo=1.3+2.6*Te,A.mind.excite(.16),X.target||U.moveOn(A.mind),me=!0;break;case"puff":Bo=1.58,me=ou("puff");break;case"preen":case"fly":me=ou(X.goal);break}return me&&(ae++,sl=ie.t),me}function xv(){let X=oe.active;if(!X)return;let me=ie.t-sl;if(X==="hunt"){if(k.state!=="idle"||V.busy||me<.4&&Se===cu)return;$n=-1,oe.finish(X,Se>cu)}else X==="sip"?H.active||oe.finish(X,wi>0):X==="preen"||X==="fly"||X==="hop"||X==="sing"?!A.busy&&!A.singing&&oe.finish(X,!0):me>=Bo&&oe.finish(X,!0)}function bv(X){return Vn=!0,K.drain(X)}function _v(X,me=!0){if(ne>=0&&ie.t-re>5.5&&!A.mind.eating&&(ne=-1),Ct&&(ie.t>Ke||!ie.available)&&(Ct=""),Ct&&!Cr()&&!H.active){let Xn=Ct;Ct="",Do(Xn,wn,_i)}qt.active&&!oe.active&&!H.active&&!A.fleeing&&ne<0&&ie.available&&(qt.update(X),qt.active||jr());let Te=Cr()||!!Ct||H.active||qt.active;ie.step(X,dn,Te,H.active||A.fleeing,be);let Ye=ie.t,Ut=!ie.available;if(I.advance(X,D),Cs=un(Cs,T.wind,6,X),oe.dueNow){let Xn=!Ut&&!qt.active&&!H.active&&!A.fleeing&&!A.preening&&k.state==="idle"&&oe.active!=="clean";Xn&&vv(),oe.update({view:gv,busy:Te||ce.reserve,canSee:Xn,x:V.x-$t,gentle:be,wind:T.wind,dusk:He==="dusk",twilight:He==="dawn"||He==="dusk"},yv),B()}let An=Ye<Rs&&!ie.night&&!A.fleeing&&Qe.follow;A.mind.quiet=Ut&&!An||H.active||oe.active==="clean",A.mind.baseline=(.155+.17*P.sun+.12*ie.hunger+.23*ie.alert+.15*ie.stress-.07*ie.fatigue)*(1-ie.drowsy);let an=!Ut&&!A.preening&&!A.fleeing&&!H.active&&k.state==="idle"?oe.looking:void 0,Jn=an?.kind==="pointer"&&Qe.follow&&Ye-Kn<.94;nt&&!Jn&&U.moveOn(A.mind),nt=Jn;let jn=ce.glint>.14&&!Jn&&!Ut&&!qt.active&&A.perched&&!A.busy&&!H.active&&!An&&!Cr();if(U.interest=jn?.99:Jn?.35+.64*ve:an?.9:.28,U.billOn=jn?1:Jn?.5+.38*ve:.5,U.pursuit=jn?.81:Jn?ve*(be?.35:1):0,A.setAttention(J.active?J.target:H.active?K.nectar:An?rn:Ut?null:qt.active?n.position:jn?tp.set(.7+ce.glint*.24,1.14,2.3):an?tp.copy(an.point):null),au.length=0,!Ut&&!H.active&&!A.fleeing&&!A.preening&&!A.singing&&(ne>=0||qt.active||$n>=0||k.state!=="idle"))for(let Xn of yt.food())(Xn.id===ne||Xn.id===$n||ne<0&&$n<0)&&au.push(Xn);if(A.setFood(au),Ye>=bt){bt=Ye+.125;let Xn=(.025+.08*T.gust)*Math.abs(Cs)*(be?.2:1);S.push(.76,Xn,Cs)}S.update(X);let Ir=L.perched;L.update(X,Ye,P.dark,be,Ce,H.active,pe,H.active?H.tuck:A.fleeing&&!A.away?1:0,K.id),Ir&&!L.perched&&B(!0),Z.copy(K.nectar),z.copy(K.mouth),H.active&&!J.active&&!K.open&&!H.retreating&&Rt(),lu=un(lu,A.perched?1:0,25,X),S.at(A.root.position.x,jd),O.position.copy(jd).multiplyScalar(lu);let Ln=A.preening,Ps=H.active;H.update(X);let er=be&&$n>=0,al=V.hold;if(er&&(V.hold=!0),A.update(X),er&&(V.hold=al),ee.update(me),A.away||et(H.tuck),Dt(X),H.active&&!J.active&&ie.available&&K.open){let Xn=H.sips,ll=H.touch(X,bv);H.sips!==Xn&&L.drink(K.id),ll>0&&(It+=ll,wi+=ll,ie.eat(!1,ll*.38,"nectar")),Vn&&K.charge<=.001&&wi<.72&&H.interrupt()}if(Ps&&!H.active&&J.active)J.finish();else if(Ps&&!H.active){let Xn=I.flowers[W.indexOf(K)];oe.nectar(K.id,K.mouth,wi,Gn,Vn,Xn.profile.capacity),B(!0)}Ln&&!A.preening&&oe.active!=="preen"&&oe.finish("preen",!0),xv(),A.headPosition(pe),A.root.getWorldPosition(lt),A.perched&&Xe.lerp(pe,1-Math.exp(-X*9)),Y.update(X,Ye,ct,pe),yt.update(X,Ye,ct,T,W,pe,H.active||A.fleeing,be),gt.update(X)}function hu(){return H.active?H.retreating?"retreat":H.sipping?"sip":"hover":A.fleeing?A.away?"away":"flight":A.preening?"preen":k.state!=="idle"?k.state==="watch"?"watch":"eat":ie.state!=="awake"?ie.state:V.busy?"hop":ie.t-Me<1.25?"puff":A.singing?"sing":oe.active==="clean"||oe.active==="stretch"?oe.active:nt?"follow":L.perched?"flower":"rest"}function uu(){let X=pe.clone().project(n),me=K.mouth.clone().project(n);return{flowerX:(me.x+1)/2,flowerY:(1-me.y)/2,demo:qt.seconds,cue:qt.step,palette:Qe.palette,rear:Qe.rear,viewer:Qe.viewer,study:Qe.study,angle:Ge.angle,tilt:Ge.tilt,zoom:Ge.zoom,reach:A.pose.reachWeight,t:ie.t,frames:G,ate:Se,fed:de,startles:Le,offers:se,feeding:ne>=0,autonomous:ae,flights:Pe,phase:He,paused:sn,tracking:nt,visitor:L.visible,landed:L.perched,visits:L.visits,sips:H.sips,queued:Ct,rhythm:ie.state,harvest:It,forage:k.state,grip:A.pose.grip,alert:ie.alert,retreating:H.retreating,contact:H.error,charge:K.charge,behaviour:hu(),familiar:ie.trust,quality:Qe.quality,light:Qe.light,width:Q,height:Ce,renderWidth:mt.innerWidth,renderHeight:mt.innerHeight,samples:mt.samples,supported:a,detail:A.feathers.fuzz.visible,aperture:c.dof.uAperture.value,activeCap:oh(Qe.quality,!0,!1,Qe.graphics,Qe.viewer),idleCap:oh(Qe.quality,!1,!1,Qe.graphics,Qe.viewer),actual:Oe,limit:sn?0:Ie,x:(X.x+1)/2,y:(1-X.y)/2,yaw:A.pose.headYaw,asleep:ie.drowsy,branch:!!M.group.getObjectByName("perch"),hybrid:{...d.stats},geometries:r.info.memory.geometries,textures:r.info.memory.textures}}function wv(){return{...oe.explain(),behaviour:hu(),queued:Ct,demo:qt.active,perch:V.x,prey:$n>=0?$n:ne>=0?ne:null,ecology:I.explain(),pollinator:{landings:L.landings,taken:L.taken},gnats:yt.explain(),visitorTarget:L.targetID,queuedFlower:Ct==="sip"?_i:null,flowers:W.map(X=>{let me=X.mouth.clone().project(n);return{id:X.id,x:(1+me.x)/2,y:(1-me.y)/2,open:X.open,point:X.mouth.toArray()}}),pursuit:J.explain(),flower:H.active&&!J.active?{id:K.id,probed:Vn,dose:wi,withdrew:Gn}:null}}function jr(){$i("state",uu())}function Qr(){let X=sn||Qe.viewer||Qe.rear||qt.active||nt||!!Ct||ie.t-Kn<2||ie.t-tt<2||Qe.study!=="scene";d.select(Dg(hu(),X,Ge.turning),Qe.study==="drawing"),we.render(ie.t)}function ip(X){ee.frameDuration=X,Ht(X);let me=Math.max(1,Math.ceil(X*35));for(let Te=0;Te<me;Te++)_v(X/me,Te===me-1);Ot(X),c.focusOn(Xe),Qr(),G++}function ol(X){if(Qi=0,sn)return;if(X+2>=q){let Te=te?Ve((X-te)/1e3,.001,.24):.03333333333333333;te=X,ip(Te);let Ye=qt.active||Ge.turning||H.active||nt||ie.state!=="sleep"&&P.dark>.4&&!be&&ie.t-Kn<1.2||!ee.coasting&&(Cr()||V.busy||ie.t-Math.max(Ee,sl)<2.2)||L.visible&&!L.perched||Math.abs(P.sun-sh(Qe.light,pt).sun)>.04||ie.t-Me<2.2;Ie=oh(Qe.quality,Ye,ie.state==="sleep",Qe.graphics,Qe.viewer);let Ut=1e3/Ie;q=Math.max(X,q||X)+Ut-Math.min(Math.max(0,X-q),Ut*.38),X-j>=1200&&(Oe=Math.round((G-je)*1e3/(X-j)),j=X,je=G,pt=ka(),Gt(),jr())}let me=q-performance.now()-17;me>7?F=window.setTimeout(()=>{sn||(Qi=requestAnimationFrame(ol))},me):Qi=requestAnimationFrame(ol)}function Mv(X){X!==sn&&(sn=X,ee.sharp=sn&&Qe.viewer,X&&(We.update(1),Ge.update(2),Ht(0),Qr(),Ct="",Rr=-20),cancelAnimationFrame(Qi),clearTimeout(F),te=0,q=0,X&&(oe.interrupt("pause",V.x-$t),B(!0)),Uo(),Oe=0,je=G,j=performance.now(),pt=ka(),Gt(),X||(Qi=requestAnimationFrame(ol)),jr())}function Sv(){Qr();let X=document.createElement("canvas");X.width=728,X.height=Math.round(728*Ce/Q),X.getContext("2d").drawImage(nl,0,0,X.width,X.height),$i("thumbnail",{bytes:X.toDataURL("image/jpeg",.9).split(",")[1]})}function Ev(X){let me=Qe.quality!==X.quality&&X.quality!==void 0||X.graphics!==void 0&&JSON.stringify(Qe.graphics)!==JSON.stringify(X.graphics),Te=Qe.viewer,Ye=Qe.rear,Ut=Qe.palette;Object.assign(Qe,X),Gt(),be=Qe.subtle,Qe.viewer||(Qe.study="scene"),ee.sharp=sn&&Qe.viewer,we.select(Qe.study),Qe.viewer!==Te?(Uo(),Tr.set(0,0),Ge.face(Qe.rear,!0)):Qe.rear!==Ye&&Ge.face(Qe.rear,be||sn),Qe.palette!==Ut&&We.select(Qe.palette,be||sn),Qe.follow||Uo(),me&&Ze(),sn&&bi&&(Ht(0),Ot(10),Qr()),me&&bi&&jr()}Ze(),Ht(0),window.addEventListener("resize",()=>{Ze(),sn&&(Ht(0),Qr()),bi&&jr()});let rp=new zt;rp.add(...Y.warm,...yt.warm,...gt.warm),await c.compile(()=>[r.compileAsync(t,n),r.compileAsync(rp,n,t)]),Xe.copy(A.headPosition(pe)),ip(.025),window.perch={pursuit:ue,set:Ev,pause:Mv,input:mv,action:dv,orbit:pv,thumbnail:Sv,info:uu,explain:wv,compose:_e,tryOffer:uv,restingHit:fv},bi=!0,j=performance.now(),je=G,$i("ready",uu()),Qi=requestAnimationFrame(ol)}IS().catch(ru);})();
