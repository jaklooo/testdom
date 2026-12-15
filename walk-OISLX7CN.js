import{a as au,b as ou,c as Nl,e as Ul,g as Fl,h as Ol,i as Bl,j as Ks}from"./chunk-MLB4SRPE.js";var Gh=au((Fg,kh)=>{function*$1(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength);if(t.getUint32(0)!==1144141645)throw Error("Form\xE1t 3D modelu");let e=4;for(;e<i.length;){let n=t.getUint32(e,!0),s=t.getUint32(e+4,!0),r=t.getUint32(e+8,!0);if(e+=12,n>=700||!s||r%3!==0||e+s*16+r>i.length)throw Error("Ne\xFApln\xFD 3D model");let a=new Uint8Array(s*16),o=new Int16Array(a.buffer);for(let f=0;f<5;f++){let h=e+2*f*s,u=h+s,d=0;for(let _=0;_<s;_++){let M=i[h+_]|i[u+_]<<8;d+=M>>>1^-(M&1),o[_*8+f]=d}}for(let f=10;f<16;f++){let h=e+f*s,u=0;for(let d=0;d<s;d++)a[16*d+f]=u+=i[h+d]}e+=s*16;let l=s<65535?new Uint16Array(r):new Uint32Array(r),c=0;for(let f=0;f<r;f++){let h=i[e++];if(h>=128){let u=7;for(h&=127;;){if(e>=i.length||u>=32)throw Error("Chyba v indexoch 3D modelu");let d=i[e++];if(h|=(d&127)<<u,d<128)break;u+=7}}if(c+=h>>>1^-(h&1),c<0||c>=s||e>i.length)throw Error("Chyba geometrie");l[f]=c}yield{k:n,count:s,n:r,vertices:a,index:l,end:e}}}kh.exports={meshes:$1}});var uc=0,Co=1,fc=2;var fi=1,dc=2,qi=3,Mn=0,Pe=1,Le=2,di=0,Yi=1,Ro=2,Io=3,Po=4,pc=5;var pi=100,mc=101,gc=102,_c=103,xc=104,vc=200,yc=201,Mc=202,Sc=203,Lo=204,Do=205,bc=206,wc=207,Tc=208,Ac=209,Ec=210,Cc=211,Rc=212,Ic=213,Pc=214,Sr=0,br=1,wr=2,Oi=3,Tr=4,Ar=5,Er=6,Cr=7,jr=0,Lc=1,Dc=2,Sn=0,No=1,Uo=2,Fo=3,Ls=4,Oo=5,Bo=6,zo=7;var ko=300,mi=301,Zi=302,Ji=303,ta=304,Bi=1e3,gn=1001,Rr=1002,Ee=1003,Nc=1004;var Ds=1005;var Ie=1006,ea=1007;var On=1008;var Xe=1009,Go=1010,Vo=1011,$i=1012,na=1013,un=1014,sn=1015,Ke=1016,ia=1017,sa=1018,gi=1020,Ho=35902,Wo=35899,Xo=1021,qo=1022,fn=1023,Dn=1026,Bn=1027,ra=1028,aa=1029,ii=1030,oa=1031;var la=1033,Ns=33776,Us=33777,Fs=33778,Os=33779,ca=35840,ha=35841,ua=35842,fa=35843,da=36196,pa=37492,ma=37496,ga=37488,_a=37489,Bs=37490,xa=37491,va=37808,ya=37809,Ma=37810,Sa=37811,ba=37812,wa=37813,Ta=37814,Aa=37815,Ea=37816,Ca=37817,Ra=37818,Ia=37819,Pa=37820,La=37821,Da=36492,Na=36494,Ua=36495,Fa=36283,Oa=36284,zs=36285,Ba=36286;var ls=2300,Ir=2301,vr=2302,Mo=2303,So=2400,bo=2401,wo=2402;var Uc=3200;var ks=0,Fc=1,Qe="",Re="srgb",cs="srgb-linear",hs="linear",ne="srgb";var yr=7680;var Oc=519,Bc=512,zc=513,kc=514,Yo=515,Gc=516,Vc=517,Zo=518,Jo=519,Hc=35044;var $o="300 es",tn=2e3,zi=2001;function lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ki(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wc(){let i=ki("canvas");return i.style.display="block",i}var zl={},Gi=null;function Ko(...i){let t="THREE."+i.shift();Gi?Gi("log",t,...i):console.log(t,...i)}function Xc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Xc(i);let t="THREE."+i.shift();if(Gi)Gi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Nt(...i){i=Xc(i);let t="THREE."+i.shift();if(Gi)Gi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function os(...i){let t=i.join(" ");t in zl||(zl[t]=!0,Dt(...i))}function qc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yc={[Sr]:Sr,[wr]:Er,[Tr]:Tr,[Oi]:Ar,[br]:br,[Er]:wr,[Cr]:Cr,[Ar]:Oi},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,Pr=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function Zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(i,t){if(t.constructor===Float32Array)return i;let e=Qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fu(i,t){if(t.constructor===Float32Array)return i;let e=Qo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var il=class il{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};il.prototype.isVector2=!0;var Xt=il,xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],d=r[a+1],_=r[a+2],M=r[a+3];if(h!==M||l!==u||c!==d||f!==_){let g=l*u+c*d+f*_+h*M;g<0&&(u=-u,d=-d,_=-_,M=-M,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);p=Math.sin(p*S)/w,o=Math.sin(o*S)/w,l=l*p+u*o,c=c*p+d*o,f=f*p+_*o,h=h*p+M*o}else{l=l*p+u*o,c=c*p+d*o,f=f*p+_*o,h=h*p+M*o;let S=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=S,c*=S,f*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+f*h+l*d-c*u,t[e+1]=l*_+f*u+c*h-o*d,t[e+2]=c*_+f*d+o*u-l*h,t[e+3]=f*_-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*_,this._y=c*d*h-u*f*_,this._z=c*f*_+u*d*h,this._w=c*f*h-u*d*_;break;case"YXZ":this._x=u*f*h+c*d*_,this._y=c*d*h-u*f*_,this._z=c*f*_-u*d*h,this._w=c*f*h+u*d*_;break;case"ZXY":this._x=u*f*h-c*d*_,this._y=c*d*h+u*f*_,this._z=c*f*_+u*d*h,this._w=c*f*h-u*d*_;break;case"ZYX":this._x=u*f*h-c*d*_,this._y=c*d*h+u*f*_,this._z=c*f*_-u*d*h,this._w=c*f*h+u*d*_;break;case"YZX":this._x=u*f*h+c*d*_,this._y=c*d*h+u*f*_,this._z=c*f*_-u*d*h,this._w=c*f*h-u*d*_;break;case"XZY":this._x=u*f*h-c*d*_,this._y=c*d*h-u*f*_,this._z=c*f*_+u*d*h,this._w=c*f*h+u*d*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sl=class sl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sl.prototype.isVector3=!0;var z=sl,to=new z,kl=new xn,rl=class rl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],d=n[5],_=n[8],M=s[0],g=s[3],p=s[6],S=s[1],w=s[4],b=s[7],E=s[2],A=s[5],m=s[8];return r[0]=a*M+o*S+l*E,r[3]=a*g+o*w+l*A,r[6]=a*p+o*b+l*m,r[1]=c*M+f*S+h*E,r[4]=c*g+f*w+h*A,r[7]=c*p+f*b+h*m,r[2]=u*M+d*S+_*E,r[5]=u*g+d*w+_*A,r[8]=u*p+d*b+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,_=e*h+n*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=h*M,t[1]=(s*c-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(f*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eo.makeScale(t,e)),this}rotate(t){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rl.prototype.isMatrix3=!0;var Ut=rl,eo=new Ut,Gl=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function du(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qe?hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:hs,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var Jt=du();function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,Lr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=ki("canvas")),Mi.width=t.width,Mi.height=t.height;let s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pu=0,Vi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(no(s[a].image)):r.push(no(s[a]))}else r=no(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var mu=0,io=new z,Oe=class i extends _n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gn,s=gn,r=Ie,a=On,o=fn,l=Xe,c=i.DEFAULT_ANISOTROPY,f=Qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Gs(),this.name="",this.source=new Vi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ko)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ko;Oe.DEFAULT_ANISOTROPY=1;var al=class al{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],_=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,E=(p+1)/2,A=(f+u)/4,m=(h+M)/4,y=(_+g)/4;return w>b&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=m/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(h-M)*(h-M)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(h-M)/S,this.z=(u-f)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};al.prototype.isVector4=!0;var ce=al,Dr=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Dr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},us=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qr=class Qr{constructor(t,e,n,s,r,a,o,l,c,f,h,u,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,d,_,M,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,d,_,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=_,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,_=o*f,M=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+_*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,_=c*f,M=c*h;e[0]=u+M*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-_,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,_=c*f,M=c*h;e[0]=u-M*o,e[4]=-a*h,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*f,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,_=o*f,M=o*h;e[0]=l*f,e[4]=_*c-d,e[8]=u*c+M,e[1]=l*h,e[5]=M*c+u,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,_=o*l,M=o*c;e[0]=l*f,e[4]=M-u*h,e[8]=_*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+_,e[10]=u-M*h}else if(t.order==="XZY"){let u=a*l,d=a*c,_=o*l,M=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+M,e[5]=a*f,e[9]=d*h-_,e[2]=_*h-d,e[6]=o*f,e[10]=M*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gu,t,_u)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Wn.crossVectors(n,Ye),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Wn.crossVectors(n,Ye)),Wn.normalize(),Qs.crossVectors(Ye,Wn),s[0]=Wn.x,s[4]=Qs.x,s[8]=Ye.x,s[1]=Wn.y,s[5]=Qs.y,s[9]=Ye.y,s[2]=Wn.z,s[6]=Qs.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],d=n[13],_=n[2],M=n[6],g=n[10],p=n[14],S=n[3],w=n[7],b=n[11],E=n[15],A=s[0],m=s[4],y=s[8],D=s[12],C=s[1],P=s[5],U=s[9],H=s[13],R=s[2],V=s[6],X=s[10],G=s[14],tt=s[3],k=s[7],Q=s[11],et=s[15];return r[0]=a*A+o*C+l*R+c*tt,r[4]=a*m+o*P+l*V+c*k,r[8]=a*y+o*U+l*X+c*Q,r[12]=a*D+o*H+l*G+c*et,r[1]=f*A+h*C+u*R+d*tt,r[5]=f*m+h*P+u*V+d*k,r[9]=f*y+h*U+u*X+d*Q,r[13]=f*D+h*H+u*G+d*et,r[2]=_*A+M*C+g*R+p*tt,r[6]=_*m+M*P+g*V+p*k,r[10]=_*y+M*U+g*X+p*Q,r[14]=_*D+M*H+g*G+p*et,r[3]=S*A+w*C+b*R+E*tt,r[7]=S*m+w*P+b*V+E*k,r[11]=S*y+w*U+b*X+E*Q,r[15]=S*D+w*H+b*G+E*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],_=t[3],M=t[7],g=t[11],p=t[15],S=l*d-c*u,w=o*d-c*h,b=o*u-l*h,E=a*d-c*f,A=a*u-l*f,m=a*h-o*f;return e*(M*S-g*w+p*b)-n*(_*S-g*E+p*A)+s*(_*w-M*E+p*m)-r*(_*b-M*A+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],_=t[12],M=t[13],g=t[14],p=t[15],S=e*o-n*a,w=e*l-s*a,b=e*c-r*a,E=n*l-s*o,A=n*c-r*o,m=s*c-r*l,y=f*M-h*_,D=f*g-u*_,C=f*p-d*_,P=h*g-u*M,U=h*p-d*M,H=u*p-d*g,R=S*H-w*U+b*P+E*C-A*D+m*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/R;return t[0]=(o*H-l*U+c*P)*V,t[1]=(s*U-n*H-r*P)*V,t[2]=(M*m-g*A+p*E)*V,t[3]=(u*A-h*m-d*E)*V,t[4]=(l*C-a*H-c*D)*V,t[5]=(e*H-s*C+r*D)*V,t[6]=(g*b-_*m-p*w)*V,t[7]=(f*m-u*b+d*w)*V,t[8]=(a*U-o*C+c*y)*V,t[9]=(n*C-e*U-r*y)*V,t[10]=(_*A-M*b+p*S)*V,t[11]=(h*b-f*A-d*S)*V,t[12]=(o*D-a*P-l*y)*V,t[13]=(e*P-n*D+s*y)*V,t[14]=(M*w-_*E-g*S)*V,t[15]=(f*E-h*w+u*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,_=r*h,M=a*f,g=a*h,p=o*h,S=l*c,w=l*f,b=l*h,E=n.x,A=n.y,m=n.z;return s[0]=(1-(M+p))*E,s[1]=(d+b)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(u+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(_+w)*m,s[9]=(g-S)*m,s[10]=(1-(u+M))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),l=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,f=1/o,h=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=f,on.elements[5]*=f,on.elements[6]*=f,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===tn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===zi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===tn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===zi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qr.prototype.isMatrix4=!0;var jt=Qr,Si=new z,on=new jt,gu=new z(0,0,0),_u=new z(1,1,1),Wn=new z,Qs=new z,Ye=new z,Hl=new jt,Wl=new xn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xu=0,Xl=new z,bi=new xn,An=new jt,js=new z,es=new z,vu=new z,yu=new xn,ql=new z(1,0,0),Yl=new z(0,1,0),Zl=new z(0,0,1),Jl={type:"added"},Mu={type:"removed"},wi={type:"childadded",child:null},so={type:"childremoved",child:null},xe=class i extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new vn,n=new xn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ut}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(es,js,this.up):An.lookAt(js,es,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(An),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),wi.child=t,this.dispatchEvent(wi),wi.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mu),so.child=t,this.dispatchEvent(so),so.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xe.DEFAULT_UP=new z(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Su={type:"move"},Hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=hu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ro(a,r,t+1/3),this.g=ro(a,r,t),this.b=ro(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Jt.workingToColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Re){Jt.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(tr);let n=ja(Xn.h,tr.h,e),s=ja(Xn.s,tr.s,e),r=ja(Xn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Lt;Lt.NAMES=Jc;var ds=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ps=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new z,En=new z,ao=new z,Cn=new z,Ti=new z,Ai=new z,$l=new z,oo=new z,lo=new z,co=new z,ho=new ce,uo=new ce,fo=new ce,Jn=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),En.subVectors(n,e),ao.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(En),l=ln.dot(ao),c=En.dot(En),f=En.dot(ao),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,_=(a*f-o*l)*u;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),En.subVectors(t,e),ln.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ln.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ti.subVectors(s,n),Ai.subVectors(r,n),oo.subVectors(t,n);let l=Ti.dot(oo),c=Ai.dot(oo);if(l<=0&&c<=0)return e.copy(n);lo.subVectors(t,s);let f=Ti.dot(lo),h=Ai.dot(lo);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ti,a);co.subVectors(t,r);let d=Ti.dot(co),_=Ai.dot(co);if(_>=0&&d<=_)return e.copy(r);let M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ai,o);let g=f*_-d*h;if(g<=0&&h-f>=0&&d-_>=0)return $l.subVectors(r,s),o=(h-f)/(h-f+(d-_)),e.copy(s).addScaledVector($l,o);let p=1/(g+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},en=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),nr.subVectors(this.max,ns),Ei.subVectors(t.a,ns),Ci.subVectors(t.b,ns),Ri.subVectors(t.c,ns),qn.subVectors(Ci,Ei),Yn.subVectors(Ri,Ci),oi.subVectors(Ei,Ri);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-oi.z,oi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,oi.z,0,-oi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-oi.y,oi.x,0];return!po(e,Ei,Ci,Ri,nr)||(e=[1,0,0,0,1,0,0,0,1],!po(e,Ei,Ci,Ri,nr))?!1:(ir.crossVectors(qn,Yn),e=[ir.x,ir.y,ir.z],po(e,Ei,Ci,Ri,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,er=new en,Ei=new z,Ci=new z,Ri=new z,qn=new z,Yn=new z,oi=new z,ns=new z,nr=new z,ir=new z,li=new z;function po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){li.fromArray(i,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),f=n.dot(li);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var _e=new z,sr=new Xt,bu=0,Me=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Qo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var ms=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gs=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},wu=new en,is=new z,mo=new z,$n=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);let e=is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(mo)),this.expandByPoint(is.copy(t.center).sub(mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tu=0,je=new jt,go=new xe,Ii=new z,Ze=new en,ss=new en,Ae=new z,Be=class i extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ze.min,ss.min),Ze.expandByPoint(Ae),Ae.addVectors(Ze.max,ss.max),Ze.expandByPoint(Ae)):(Ze.expandByPoint(ss.min),Ze.expandByPoint(ss.max))}Ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ae.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),Ae.add(Ii)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let f=new z,h=new z,u=new z,d=new Xt,_=new Xt,M=new Xt,g=new z,p=new z;function S(D,C,P){c[D]=c[C]=c[P]=1,f.fromBufferAttribute(n,D),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),M.fromBufferAttribute(r,P),h.sub(f),u.sub(f),_.sub(d),M.sub(d);let U=1/(_.x*M.y-M.x*_.y);isFinite(U)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(u,-_.y).multiplyScalar(U),p.copy(u).multiplyScalar(_.x).addScaledVector(h,-M.x).multiplyScalar(U),o[D].add(g),o[C].add(g),o[P].add(g),l[D].add(p),l[C].add(p),l[P].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,C=w.length;D<C;++D){let P=w[D],U=P.start,H=P.count;for(let R=U,V=U+H;R<V;R+=3)S(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new z,E=new z,A=new z,m=new z;function y(D){A.fromBufferAttribute(s,D),m.copy(A);let C=o[D];b.copy(C),b.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(m,C);let U=E.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,U)}for(let D=0,C=n.count;D<C;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,f=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*f;for(let p=0;p<f;p++)u[_++]=c[d++]}return new Me(u,f,h)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _o=new z,Au=new z,Eu=new Ut,Je=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_o.subVectors(n,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cu=0,Nn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Yi,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Je().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new z,xo=new z,rr=new z,ar=new z,Ur=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),ar.copy(this.origin).sub(xo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rr),o=ar.dot(this.direction),l=-ar.dot(rr),c=ar.lengthSq(),f=Math.abs(1-a*a),h,u,d,_;if(f>0)if(h=a*l-o,u=a*o-l,_=r*f,h>=0)if(u>=-_)if(u<=_){let M=1/f;h*=M,u*=M,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-_?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=_?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xo).addScaledVector(rr,u),d}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,_=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=n.x-a.x,S=n.y-a.y,w=n.z-a.z,b=Math.abs(l),E=Math.abs(c),A=Math.abs(f),m,y,D,C,P,U,H,R,V,X,G,tt;if(b>=E&&b>=A?(D=l,U=h,V=_,tt=p,l>=0?(m=c,y=f,C=u,P=d,H=M,R=g,X=S,G=w):(m=f,y=c,C=d,P=u,H=g,R=M,X=w,G=S)):E>=A?(D=c,U=u,V=M,tt=S,c>=0?(m=f,y=l,C=d,P=h,H=g,R=_,X=w,G=p):(m=l,y=f,C=h,P=d,H=_,R=g,X=p,G=w)):(D=f,U=d,V=g,tt=w,f>=0?(m=l,y=c,C=h,P=u,H=_,R=M,X=p,G=S):(m=c,y=l,C=u,P=h,H=M,R=_,X=S,G=p)),D===0)return null;let k=m/D,Q=y/D,et=1/D,vt=C-k*U,Et=P-Q*U,Y=H-k*V,rt=R-Q*V,xt=X-k*tt,Tt=G-Q*tt,dt=xt*rt-Tt*Y,Pt=vt*Tt-Et*xt,Kt=Y*Et-rt*vt;if(s){if(dt<0||Pt<0||Kt<0)return null}else if((dt<0||Pt<0||Kt<0)&&(dt>0||Pt>0||Kt>0))return null;let Ct=dt+Pt+Kt;if(Ct===0)return null;let qt=et*(dt*U+Pt*V+Kt*tt);return(Ct>0?qt<0:qt>0)?null:this.at(qt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=jr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kl=new jt,ci=new Ur,or=new $n,Ql=new z,lr=new z,cr=new z,hr=new z,vo=new z,ur=new z,jl=new z,fr=new z,ve=class extends xe{constructor(t=new Be,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(vo.fromBufferAttribute(h,t),a?ur.addScaledVector(vo,f):ur.addScaledVector(vo.sub(e),f))}e.add(ur)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(or.containsPoint(ci.origin)===!1&&(ci.intersectSphere(or,Ql)===null||ci.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),ci.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],p=a[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=S,E=w;b<E;b+=3){let A=o.getX(b),m=o.getX(b+1),y=o.getX(b+2);s=dr(this,p,t,n,c,f,h,A,m,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,p=M;g<p;g+=3){let S=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);s=dr(this,a,t,n,c,f,h,S,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let g=u[_],p=a[g.materialIndex],S=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=S,E=w;b<E;b+=3){let A=b,m=b+1,y=b+2;s=dr(this,p,t,n,c,f,h,A,m,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,p=M;g<p;g+=3){let S=g,w=g+1,b=g+2;s=dr(this,a,t,n,c,f,h,S,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ru(i,t,e,n,s,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Mn,o),l===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:i}}function dr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);let f=Ru(i,t,e,n,lr,cr,hr,jl);if(f){let h=new z;Jn.getBarycoord(jl,lr,cr,hr,h),s&&(f.uv=Jn.getInterpolatedAttribute(s,o,l,c,h,new Xt)),r&&(f.uv1=Jn.getInterpolatedAttribute(r,o,l,c,h,new Xt)),a&&(f.normal=Jn.getInterpolatedAttribute(a,o,l,c,h,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};Jn.getNormal(lr,cr,hr,u.normal),f.face=u,f.barycoord=h}return f}var _s=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ee,f=Ee,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new jt,tc=new jt,pr=[],ec=new en,Iu=new jt,rs=new ve,as=new $n,Qn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Iu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new en),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),ec.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(ec)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),as.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),tc.multiplyMatrices(n,Pi),rs.matrixWorld=tc,rs.raycast(t,pr);for(let a=0,o=pr.length;a<o;a++){let l=pr[a];l.instanceId=r,l.object=this,e.push(l)}pr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,ra,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hi=new $n,Pu=new Xt(.5,.5),mr=new z,yn=class{constructor(t=new Je,e=new Je,n=new Je,s=new Je,r=new Je,a=new Je){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],_=r[8],M=r[9],g=r[10],p=r[11],S=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,p-_,E-S).normalize(),s[1].setComponents(c+a,d+f,p+_,E+S).normalize(),s[2].setComponents(c+o,d+h,p+M,E+w).normalize(),s[3].setComponents(c-o,d-h,p-M,E-w).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,d-u,p-g,E-b).normalize();else if(s[4].setComponents(c-l,d-u,p-g,E-b).normalize(),e===tn)s[5].setComponents(c+l,d+u,p+g,E+b).normalize();else if(e===zi)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=Pu.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new jt,Fr=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yn),n[s].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vs=class extends Oe{constructor(t=[],e=mi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends Oe{constructor(t,e,n=un,s,r,a,o=Ee,l=Ee,c,f=Dn,h=1){if(f!==Dn&&f!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ms=class extends Un{constructor(t,e=un,n=mi,s,r,a=Ee,o=Ee,l,c=Dn){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ss=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(h,2));function _(M,g,p,S,w,b,E,A,m,y,D){let C=b/m,P=E/y,U=b/2,H=E/2,R=A/2,V=m+1,X=y+1,G=0,tt=0,k=new z;for(let Q=0;Q<X;Q++){let et=Q*P-H;for(let vt=0;vt<V;vt++){let Et=vt*C-U;k[M]=Et*S,k[g]=et*w,k[p]=R,c.push(k.x,k.y,k.z),k[M]=0,k[g]=0,k[p]=A>0?1:-1,f.push(k.x,k.y,k.z),h.push(vt/m),h.push(1-Q/y),G+=1}}for(let Q=0;Q<y;Q++)for(let et=0;et<m;et++){let vt=u+et+V*Q,Et=u+et+V*(Q+1),Y=u+(et+1)+V*(Q+1),rt=u+(et+1)+V*Q;l.push(vt,Et,rt),l.push(Et,Y,rt),tt+=6}o.addGroup(d,tt,D),d+=tt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,f=new Xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var hn=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],_=[],M=[],g=[];for(let p=0;p<f;p++){let S=p*u-a;for(let w=0;w<c;w++){let b=w*h-r;_.push(b,-S,0),M.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let w=S+c*p,b=S+c*(p+1),E=S+1+c*(p+1),A=S+1+c*p;d.push(w,b,A),d.push(b,E,A)}this.setIndex(d),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ws=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new z,u=new z,d=[],_=[],M=[],g=[];for(let p=0;p<=n;p++){let S=[],w=p/n,b=a+w*o,E=t*Math.cos(b),A=Math.sqrt(t*t-E*E),m=0;p===0&&a===0?m=.5/e:p===n&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let D=y/e,C=s+D*r;h.x=-A*Math.cos(C),h.y=E,h.z=A*Math.sin(C),_.push(h.x,h.y,h.z),u.copy(h).normalize(),M.push(u.x,u.y,u.z),g.push(D+m,1-w),S.push(c++)}f.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let w=f[p][S+1],b=f[p][S],E=f[p+1][S],A=f[p+1][S+1];(p!==0||a>0)&&d.push(w,b,A),(p!==n-1||l<Math.PI)&&d.push(b,E,A)}this.setIndex(d),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(M,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ic(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ic(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=_i(i[e]);for(let s in n)t[s]=n[s]}return t}function ic(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var za={clone:_i,merge:ze},Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_i(t.uniforms),this.uniformsGroups=Lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Or=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fn=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ts=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Br=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zr=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Li(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kr=class extends ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:So,endingEnd:So}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bo:r=t,o=2*e-n;break;case wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bo:a=t,l=2*n-e;break;case wo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,p=-u*g+2*u*M-u*_,S=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,w=(-1-d)*g+(1.5+d)*M+.5*_,b=d*g-d*M;for(let E=0;E!==o;++E)r[E]=p*a[f+E]+S*a[c+E]+w*a[l+E]+b*a[h+E];return r}},Gr=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Vr=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hr=class extends ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let _=(n-e)/(s-e),M=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*_;return r}let u=o*2,d=t-1;for(let _=0;_!==o;++_){let M=a[c+_],g=a[l+_],p=d*u+_*2,S=h[p],w=h[p+1],b=t*u+_*2,E=f[b],A=f[b+1],m=Fu(n,e,S,E,s);r[_]=$c(m,M,w,A,g)}return r}};function $c(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Uu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=$c(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Uu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $e=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Li(e,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Li(t.times,Array),values:Li(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gr(t.settings)&&(n.settings={inTangents:Li(t.settings.inTangents,Array),outTangents:Li(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ls:e=this.InterpolantFactoryMethodDiscrete;break;case Ir:e=this.InterpolantFactoryMethodLinear;break;case vr:e=this.InterpolantFactoryMethodSmooth;break;case Mo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return vr;case this.InterpolantFactoryMethodBezier:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gr(this.settings)&&(sc(this.settings.inTangents,t),sc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gr(this.settings)&&(rc(this.settings.inTangents,t),rc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let _=0;_!==n;++_){let M=e[h+_];if(M!==e[u+_]||M!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$e.prototype.ValueTypeName="";$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=Ir;var ei=class extends $e{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=ls;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};Wr.prototype.ValueTypeName="color";var Xr=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};Xr.prototype.ValueTypeName="number";var qr=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},As=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qr(this.times,this.values,this.getValueSize(),t)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends $e{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=ls;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends $e{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="vector";var Mr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ac(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ac(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ac(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kc=new Zr,Wi=class{constructor(t){this.manager=t!==void 0?t:Kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di=new WeakMap,Jr=class extends Wi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Mr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Di.get(a);h===void 0&&(h=[],Di.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=ki("img");function l(){f(),e&&e(this);let h=Di.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Di.delete(this),r.manager.itemEnd(t)}function c(h){f(),s&&s(h),Mr.remove(`image:${t}`);let u=Di.get(this)||[];for(let d=0;d<u.length;d++){let _=u[d];_.onError&&_.onError(h)}Di.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Mr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ui=class extends Wi{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,a=new Jr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Es=class extends xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cs=class extends Es{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yo=new jt,oc=new z,lc=new z,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(oc),lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_r=new z,xr=new xn,mn=new z,Rs=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_r,xr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,xr,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_r,xr,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_r,xr,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zn=new z,cc=new Xt,hc=new Xt,Ve=class extends Rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,cc,hc),e.subVectors(hc,cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},To=class extends $r{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new To}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=-90,Ui=1,Xi=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Ni,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Ni,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Ni,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Ni,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Ni,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Kr=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tl="\\[\\]\\.:\\/",Ou=new RegExp("["+tl+"]","g"),el="[^"+tl+"]",Bu="[^"+tl.replace("\\.","")+"]",zu=/((?:WC+[\/:])*)/.source.replace("WC",el),ku=/(WCOD+)?/.source.replace("WCOD",Bu),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Vu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),Hu=new RegExp("^"+zu+ku+Gu+Vu+"$"),Wu=["material","materials","bones","map"],Ao=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ou,"")}static parseTrackName(t){let e=Hu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Ao;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);var ol=class ol{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ol.prototype.isMatrix2=!0;var Eo=ol;function nl(i,t,e,n){let s=Xu(n);switch(e){case Xo:return i*t;case ra:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case ii:return i*t*2/s.components*s.byteLength;case oa:return i*t*2/s.components*s.byteLength;case qo:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case Ns:case Us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ca:case ua:return Math.max(i,8)*Math.max(t,8)/2;case da:case pa:case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case Bs:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Da:case Na:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zs:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xu(i){switch(i){case Xe:case Go:return{byteLength:1,components:1};case $i:case Vo:case Ke:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case un:case na:case sn:return{byteLength:4,components:1};case Ho:case Wo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yu(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let f=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,f);else{h.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<h.length;d++){let _=h[u],M=h[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,h[u]=M)}h.length=u+1;for(let d=0,_=h.length;d<_;d++){let M=h[d];i.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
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
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,ed=`#if DEPTH_PACKING == 3200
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
}`,nd=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ad=`uniform float scale;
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
}`,od=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 diffuse;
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
}`,hd=`#define LAMBERT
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
}`,ud=`#define LAMBERT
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
}`,fd=`#define MATCAP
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
}`,dd=`#define MATCAP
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
}`,pd=`#define NORMAL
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
}`,md=`#define NORMAL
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
}`,gd=`#define PHONG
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
}`,_d=`#define PHONG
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
}`,xd=`#define STANDARD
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
}`,vd=`#define STANDARD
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
}`,yd=`#define TOON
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
}`,Md=`#define TOON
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
}`,Sd=`uniform float size;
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
}`,bd=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Td=`uniform vec3 color;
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
}`,Ad=`uniform float rotation;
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:$u,alphamap_pars_fragment:Ku,alphatest_fragment:Qu,alphatest_pars_fragment:ju,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:df,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:xf,defaultnormal_vertex:vf,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:bf,colorspace_fragment:wf,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Cf,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:If,fog_vertex:Pf,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:b0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:E0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:N0,skinning_pars_vertex:U0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:k0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:H0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:Z0,background_frag:J0,backgroundCube_vert:$0,backgroundCube_frag:K0,cube_vert:Q0,cube_frag:j0,depth_vert:td,depth_frag:ed,distance_vert:nd,distance_frag:id,equirect_vert:sd,equirect_frag:rd,linedashed_vert:ad,linedashed_frag:od,meshbasic_vert:ld,meshbasic_frag:cd,meshlambert_vert:hd,meshlambert_frag:ud,meshmatcap_vert:fd,meshmatcap_frag:dd,meshnormal_vert:pd,meshnormal_frag:md,meshphong_vert:gd,meshphong_frag:_d,meshphysical_vert:xd,meshphysical_frag:vd,meshtoon_vert:yd,meshtoon_frag:Md,points_vert:Sd,points_frag:bd,shadow_vert:wd,shadow_frag:Td,sprite_vert:Ad,sprite_frag:Ed},gt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},wn={basic:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ze([gt.points,gt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ze([gt.common,gt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ze([gt.sprite,gt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ze([gt.common,gt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ze([gt.lights,gt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};wn.physical={uniforms:ze([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ka={r:0,b:0,g:0},Cd=new jt,yh=new Ut;yh.set(-1,0,0,0,1,0,0,0,1);function Rd(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null;function d(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let b=S.backgroundBlurriness>0;w=t.get(w,b)}return w}function _(S){let w=!1,b=d(S);b===null?g(a,o):b&&b.isColor&&(g(b,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,w){let b=d(w);b&&b.isCubeTexture?(c===void 0&&(c=new ve(new jn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:_i(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yh),c.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ne,(f!==b||h!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ve(new hn(2,2),new nn({name:"BackgroundMaterial",uniforms:_i(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,h=b.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(ka,jo(i)),e.buffers.color.setClear(ka.r,ka.g,ka.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:_,addToRenderList:M,dispose:p}}function Id(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,U,H,R,V){let X=!1,G=h(P,R,H,U);r!==G&&(r=G,c(r.object)),X=d(P,R,H,V),X&&_(P,R,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(P,U,H,R),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function h(P,U,H,R){let V=R.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let G=P.isInstancedMesh===!0?P.id:0,tt=X[G];tt===void 0&&(tt={},X[G]=tt);let k=tt[H.id];k===void 0&&(k={},tt[H.id]=k);let Q=k[V];return Q===void 0&&(Q=u(l()),k[V]=Q),Q}function u(P){let U=[],H=[],R=[];for(let V=0;V<e;V++)U[V]=0,H[V]=0,R[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:R,object:P,attributes:{},index:null}}function d(P,U,H,R){let V=r.attributes,X=U.attributes,G=0,tt=H.getAttributes();for(let k in tt)if(tt[k].location>=0){let et=V[k],vt=X[k];if(vt===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(vt=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(vt=P.instanceColor)),et===void 0||et.attribute!==vt||vt&&et.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function _(P,U,H,R){let V={},X=U.attributes,G=0,tt=H.getAttributes();for(let k in tt)if(tt[k].location>=0){let et=X[k];et===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(et=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(et=P.instanceColor));let vt={};vt.attribute=et,et&&et.data&&(vt.data=et.data),V[k]=vt,G++}r.attributes=V,r.attributesNum=G,r.index=R}function M(){let P=r.newAttributes;for(let U=0,H=P.length;U<H;U++)P[U]=0}function g(P){p(P,0)}function p(P,U){let H=r.newAttributes,R=r.enabledAttributes,V=r.attributeDivisors;H[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),V[P]!==U&&(i.vertexAttribDivisor(P,U),V[P]=U)}function S(){let P=r.newAttributes,U=r.enabledAttributes;for(let H=0,R=U.length;H<R;H++)U[H]!==P[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function w(P,U,H,R,V,X,G){G===!0?i.vertexAttribIPointer(P,U,H,V,X):i.vertexAttribPointer(P,U,H,R,V,X)}function b(P,U,H,R){M();let V=R.attributes,X=H.getAttributes(),G=U.defaultAttributeValues;for(let tt in X){let k=X[tt];if(k.location>=0){let Q=V[tt];if(Q===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let et=Q.normalized,vt=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;let Y=Et.buffer,rt=Et.type,xt=Et.bytesPerElement,Tt=rt===i.INT||rt===i.UNSIGNED_INT||Q.gpuType===na;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Pt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Kt=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ct=0;Ct<k.locationSize;Ct++)p(k.location+Ct,dt.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)g(k.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ct=0;Ct<k.locationSize;Ct++)w(k.location+Ct,vt/k.locationSize,rt,et,Pt*xt,(Kt+vt/k.locationSize*Ct)*xt,Tt)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<k.locationSize;dt++)p(k.location+dt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<k.locationSize;dt++)w(k.location+dt,vt/k.locationSize,rt,et,vt*xt,vt/k.locationSize*dt*xt,Tt)}}else if(G!==void 0){let et=G[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(k.location,et);break;case 3:i.vertexAttrib3fv(k.location,et);break;case 4:i.vertexAttrib4fv(k.location,et);break;default:i.vertexAttrib1fv(k.location,et)}}}}S()}function E(){D();for(let P in n){let U=n[P];for(let H in U){let R=U[H];for(let V in R){let X=R[V];for(let G in X)f(X[G].object),delete X[G];delete R[V]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let H in U){let R=U[H];for(let V in R){let X=R[V];for(let G in X)f(X[G].object),delete X[G];delete R[V]}}delete n[P.id]}function m(P){for(let U in n){let H=n[U];for(let R in H){let V=H[R];if(V[P.id]===void 0)continue;let X=V[P.id];for(let G in X)f(X[G].object),delete X[G];delete V[P.id]}}}function y(P){for(let U in n){let H=n[U],R=P.isInstancedMesh===!0?P.id:0,V=H[R];if(V!==void 0){for(let X in V){let G=V[X];for(let tt in G)f(G[tt].object),delete G[tt];delete V[X]}delete H[R],Object.keys(H).length===0&&delete n[U]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function Pd(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ld(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==fn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Xe&&m!==sn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Dt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:A}}function Dd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Je,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let _=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!g)r?f(null):c();else{let S=r?0:n,w=S*4,b=p.clippingState||null;l.value=b,b=f(_,u,w,d);for(let E=0;E!==w;++E)b[E]=e[E];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,_){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let p=d+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,b=d;w!==M;++w,b+=4)a.copy(h[w]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Ws=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:_i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:di});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===On&&(e.minFilter=Ie),new Xi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=256,Nd=3,Ud=20,Mh=256,Sh=16,Fd=3,Od=new z,Bd=new Lt,Va=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xi(1,10,null),this._boxMesh=new ve(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Od}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Bd));let g=new Xi(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qc,Zc(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Zi?this._setSize(t.image.length===0?Qc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jc(t,!1,!1),n=Math.log2(t)-Nd;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===mi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zd(),this._integrationMaterial=kd());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fd)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Mh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gd());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function jc(i,t,e){return new Ws(i,{minFilter:On,generateMipmaps:t,type:Ke,colorSpace:cs,depthBuffer:e})}function Xs(i,t,e){return new nn({name:i,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Pe,blending:di,depthTest:!1,depthWrite:!1})}function zd(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mh}u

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
	`)}function kd(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sh}},`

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
	`)}function Gd(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ud}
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
	`)}function th(){return Xs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eh(){return Xs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vd(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ji||d===ta)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Ws(_.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===Ji||d===ta,M=d===mi||d===Zi;if(_||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Va(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Va(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Ji?u.mapping=mi:d===ta&&(u.mapping=Zi),u}function l(u){let d=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function Wd(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(_){let M=_.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function h(_){let M=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let S=M!==null?M.array.length:g.array.length/3-1,w=g.count>=65535?gs:ms,b=new w(Math.ceil(S/3)*6,1),E=b.array;if(M!==null){let m=M.array;p=M.version;for(let y=0,D=0;y<S;y+=3){let C=m[y+0],P=m[y+1],U=m[y+2];E[D++]=C,E[D++]=P,E[D++]=P,E[D++]=U,E[D++]=U,E[D++]=C}}else{p=g.version;for(let m=0,y=0;m<S;m+=3){let D=m+0,C=m+1,P=m+2;E[y++]=D,E[y++]=C,E[y++]=C,E[y++]=P,E[y++]=P,E[y++]=D}}b.version=p;let A=r.get(_);A&&t.remove(A),r.set(_,b)}function u(_){let M=r.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&h(_)}else h(_);return r.get(_)}function d(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function Xd(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,h*a,d),e.update(u,n,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function qd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yd(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let D=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let b=o.attributes.position.count*w,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*E*4*h),m=new us(A,b,E,h);m.type=sn,m.needsUpdate=!0;let y=w*4;for(let C=0;C<h;C++){let P=g[C],U=p[C],H=S[C],R=b*E*4*C;for(let V=0;V<P.count;V++){let X=V*y;d===!0&&(s.fromBufferAttribute(P,V),A[R+X+0]=s.x,A[R+X+1]=s.y,A[R+X+2]=s.z,A[R+X+3]=0),_===!0&&(s.fromBufferAttribute(U,V),A[R+X+4]=s.x,A[R+X+5]=s.y,A[R+X+6]=s.z,A[R+X+7]=0),M===!0&&(s.fromBufferAttribute(H,V),A[R+X+8]=s.x,A[R+X+9]=s.y,A[R+X+10]=s.z,A[R+X+11]=H.itemSize===4?s.w:1)}}u={count:h,texture:m,size:new Xt(b,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Zd(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Jd={[No]:"LINEAR_TONE_MAPPING",[Uo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function $d(i,t,e,n,s,r){let a=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Be;f.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new Or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(f,h),d=new Is(-1,1,1,-1,0,1),_=null,M=null,g=!1,p,S=null,w=[],b=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let m=0;m<w.length;m++){let y=w[m];y.setSize&&y.setSize(E,A)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;let A=a.width,m=a.height;w.length>0&&o===null&&(o=new He(A,m,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new He(A,m,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&w.some(D=>D.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Un(A,m),r===!0&&(c.format=Bn,c.type=gi)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let D=0;D<w.length;D++){let C=w[D];C.setSize&&C.setSize(A,m),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===Sn&&w.length===0)return!1;if(S=A,A!==null){let m=A.width,y=A.height;(a.width!==m||a.height!==y)&&this.setSize(m,y)}return b===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Sn,!0},this.hasRenderPass=function(){return b},this.end=function(E,A){E.toneMapping=p,g=!0;let m=a,y=o;for(let D=0;D<w.length;D++){let C=w[D];C.enabled!==!1&&(C.render(E,y,m,A),C.needsSwap!==!1&&(m=y,y=y===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,h.defines={},Jt.getTransfer(_)===ne&&(h.defines.SRGB_TRANSFER="");let D=Jd[M];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(S),E.render(u,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var bh=new Oe,wh=new Un(1,1),Th=new Ms(1),Ah=new us,Eh=new Nr,Ch=new vs,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function Qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wa(i,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),be(e,n)}}function np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),be(e,n)}}function ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),be(e,n)}}function sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Xa(i){return i.version===0&&(i.compareFunction=Jo,i.needsUpdate=!0),i}function fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xa(wh):r=bh,e.setTexture2D(t||r,s)}function dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eh,s)}function pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xa(Th):r=Ch,e.setTextureCube(t||r,s)}function mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ah,s)}function gp(i){switch(i){case 5126:return Kd;case 35664:return Qd;case 35665:return jd;case 35666:return tp;case 35674:return ep;case 35675:return np;case 35676:return ip;case 5124:case 35670:return sp;case 35667:case 35671:return rp;case 35668:case 35672:return ap;case 35669:case 35673:return op;case 5125:return lp;case 36294:return cp;case 36295:return hp;case 36296:return up;case 35678:case 36198:case 36298:case 36306:case 35682:return fp;case 35679:case 36299:case 36307:return dp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}function _p(i,t){i.uniform1fv(this.addr,t)}function xp(i,t){let e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function vp(i,t){let e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function yp(i,t){let e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Mp(i,t){let e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sp(i,t){let e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bp(i,t){let e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wp(i,t){i.uniform1iv(this.addr,t)}function Tp(i,t){i.uniform2iv(this.addr,t)}function Ap(i,t){i.uniform3iv(this.addr,t)}function Ep(i,t){i.uniform4iv(this.addr,t)}function Cp(i,t){i.uniform1uiv(this.addr,t)}function Rp(i,t){i.uniform2uiv(this.addr,t)}function Ip(i,t){i.uniform3uiv(this.addr,t)}function Pp(i,t){i.uniform4uiv(this.addr,t)}function Lp(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xa(wh):a=bh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Dp(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Eh,r[a])}function Np(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xa(Th):a=Ch;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Up(i,t,e){let n=this.cache,s=t.length,r=Wa(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ah,r[a])}function Fp(i){switch(i){case 5126:return _p;case 35664:return xp;case 35665:return vp;case 35666:return yp;case 35674:return Mp;case 35675:return Sp;case 35676:return bp;case 5124:case 35670:return wp;case 35667:case 35671:return Tp;case 35668:case 35672:return Ap;case 35669:case 35673:return Ep;case 5125:return Cp;case 36294:return Rp;case 36295:return Ip;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Up}}var hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gp(e.type)}},ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fp(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function oh(i,t){i.seq.push(t),i.map[t.id]=t}function Op(i,t,e){let n=i.name,s=n.length;for(ll.lastIndex=0;;){let r=ll.exec(n),a=ll.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){oh(e,c===void 0?new hl(o,i,t):new ul(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new fl(o),oh(e,h)),e=h}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Op(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bp=37297,zp=0;function kp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ch=new Ut;function Gp(i){Jt._getMatrix(ch,Jt.workingColorSpace,i);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case hs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+kp(i.getShaderSource(t),o)}else return r}function Vp(i,t){let e=Gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hp={[No]:"Linear",[Uo]:"Reinhard",[Fo]:"Cineon",[Ls]:"ACESFilmic",[Bo]:"AgX",[zo]:"Neutral",[Oo]:"Custom"};function Wp(i,t){let e=Hp[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ga=new z;function Xp(){Jt.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),t=Ga.y.toFixed(4),e=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Yp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Hs(i){return i!==""}function uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(Jp,$p)}function $p(i,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dl(e)}var Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(Kp,Qp)}function Qp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jp={[fi]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function t1(i){return jp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[Zi]:"ENVMAP_MODE_REFRACTION"};function n1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[jr]:"ENVMAP_BLENDING_MULTIPLY",[Lc]:"ENVMAP_BLENDING_MIX",[Dc]:"ENVMAP_BLENDING_ADD"};function s1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i1[i.combine]||"ENVMAP_BLENDING_NONE"}function r1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=n1(e),h=s1(e),u=qp(e),d=Yp(r),_=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hs).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hs).join(`
`),g.length>0&&(g+=`
`)):(M=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Wp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Vp("linearToOutputTexel",e.outputColorSpace),Xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),a=dl(a),a=uh(a,e),a=fh(a,e),o=dl(o),o=uh(o,e),o=fh(o,e),a=dh(a),o=dh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===$o?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+M+a,w=p+g+o,b=lh(s,s.VERTEX_SHADER,S),E=lh(s,s.FRAGMENT_SHADER,w);s.attachShader(_,b),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(E)||"",R=P.trim(),V=U.trim(),X=H.trim(),G=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,E);else{let k=hh(s,b,"vertex"),Q=hh(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+k+`
`+Q)}else R!==""?Dt("WebGLProgram: Program Info Log:",R):(V===""||X==="")&&(tt=!1);tt&&(C.diagnostics={runnable:G,programLog:R,vertexShader:{log:V,prefix:M},fragmentShader:{log:X,prefix:g}})}s.deleteShader(b),s.deleteShader(E),m=new Ki(s,_),y=Zp(s,_)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,Bp)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}var a1=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ml(t),e.set(t,n)),n}},ml=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function o1(i){return i===ii||i===Bs||i===zs}function l1(i,t,e,n,s,r){let a=new fs,o=new pl,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,y,D,C,P,U){let H=C.fog,R=P.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=t.get(m.envMap||V,X),tt=u[m.type],k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=Q!==void 0?Q.length:0,vt=0;R.morphAttributes.position!==void 0&&(vt=1),R.morphAttributes.normal!==void 0&&(vt=2),R.morphAttributes.color!==void 0&&(vt=3);let Et,Y,rt,xt;if(tt){let mt=wn[tt];Et=mt.vertexShader,Y=mt.fragmentShader}else{Et=m.vertexShader,Y=m.fragmentShader;let mt=o.getVertexShaderStage(m),se=o.getFragmentShaderStage(m);o.update(m,mt,se),rt=mt.id,xt=se.id}let Tt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Pt=P.isInstancedMesh===!0,Kt=P.isBatchedMesh===!0,Ct=!!m.map,qt=!!m.matcap,Ht=!!G,Vt=Ht&&G.isPMREMTexture===!0,re=!!m.aoMap,pe=!!m.lightMap,j=!!m.bumpMap&&m.wireframe===!1,yt=!!m.normalMap,Wt=!!m.displacementMap,Ot=!!m.emissiveMap,ie=!!m.metalnessMap,me=!!m.roughnessMap,ke=m.anisotropy>0,N=m.clearcoat>0,We=m.diffuseRoughness>0,ae=m.dispersion>0,oe=m.retroreflectivity>0,pt=m.iridescence>0,ye=m.sheen>0,It=m.transmission>0,Ft=ke&&!!m.anisotropyMap,T=N&&!!m.clearcoatMap,x=N&&!!m.clearcoatNormalMap,O=N&&!!m.clearcoatRoughnessMap,nt=We&&!!m.diffuseRoughnessMap,K=pt&&!!m.iridescenceMap,at=pt&&!!m.iridescenceThicknessMap,ut=ye&&!!m.sheenColorMap,Z=ye&&!!m.sheenRoughnessMap,J=!!m.specularMap,lt=!!m.specularColorMap,I=!!m.specularIntensityMap,$=It&&!!m.transmissionMap,q=It&&!!m.thicknessMap,ct=!!m.gradientMap,st=!!m.alphaMap,ot=m.alphaTest>0,At=!!m.alphaHash,kt=!!m.extensions,it=Sn;m.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Rt=Vt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,zt={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Et,fragmentShader:Y,defines:m.defines,customVertexShaderID:rt,customFragmentShaderID:xt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Kt,batchingColor:Kt&&P._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&P.instanceColor!==null,instancingMorph:Pt&&P.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ct,matcap:qt,envMap:Ht,envMapMode:Ht&&G.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Rt.length-1:null,envMapSize:Vt?Rt[0].width:null,aoMap:re,lightMap:pe,bumpMap:j,normalMap:yt,displacementMap:Wt,emissiveMap:Ot,normalMapObjectSpace:yt&&m.normalMapType===Fc,normalMapTangentSpace:yt&&m.normalMapType===ks,packedNormalMap:yt&&m.normalMapType===ks&&o1(m.normalMap.format),metalnessMap:ie,roughnessMap:me,anisotropy:ke,anisotropyMap:Ft,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:We,diffuseRoughnessMap:nt,dispersion:ae,retroreflection:oe,iridescence:pt,iridescenceMap:K,iridescenceThicknessMap:at,sheen:ye,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:I,transmission:It,transmissionMap:$,thicknessMap:q,gradientMap:ct,opaque:m.transparent===!1&&m.blending===Yi&&m.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:At,combine:m.combine,mapUv:Ct&&d(m.map.channel),aoMapUv:re&&d(m.aoMap.channel),lightMapUv:pe&&d(m.lightMap.channel),bumpMapUv:j&&d(m.bumpMap.channel),normalMapUv:yt&&d(m.normalMap.channel),displacementMapUv:Wt&&d(m.displacementMap.channel),emissiveMapUv:Ot&&d(m.emissiveMap.channel),metalnessMapUv:ie&&d(m.metalnessMap.channel),roughnessMapUv:me&&d(m.roughnessMap.channel),anisotropyMapUv:Ft&&d(m.anisotropyMap.channel),clearcoatMapUv:T&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(m.sheenRoughnessMap.channel),specularMapUv:J&&d(m.specularMap.channel),specularColorMapUv:lt&&d(m.specularColorMap.channel),specularIntensityMapUv:I&&d(m.specularIntensityMap.channel),transmissionMapUv:$&&d(m.transmissionMap.channel),thicknessMapUv:q&&d(m.thicknessMap.channel),alphaMapUv:st&&d(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(yt||ke),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Ct||st),fog:!!H,useFog:m.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&yt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:vt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Ct&&m.map.isVideoTexture===!0&&Jt.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:Ot&&m.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Le,flipSided:m.side===Pe,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&m.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function M(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)y.push(D),y.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(y,m),p(y,m),y.push(i.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbes),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let y=u[m.type],D;if(y){let C=wn[y];D=za.clone(C.uniforms)}else D=m.uniforms;return D}function w(m,y){let D=f.get(y);return D!==void 0?++D.usedTimes:(D=new r1(i,y,m,s),c.push(D),f.set(y,D)),D}function b(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function c1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,M,g,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=_,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=g,S.group=p),t++,S}function l(u,d,_,M,g,p,S){S.reversedDepth===!0&&(g=-g);let w=o(u,d,_,M,g,p);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,d,_,M,g,p){let S=o(u,d,_,M,g,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function f(u,d){e.length>1&&e.sort(u||h1),n.length>1&&n.sort(d||mh),s.length>1&&s.sort(d||mh)}function h(){for(let u=t,d=i.length;u<d;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function u1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gh,i.set(n,[a])):s>=r.length?(a=new gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function f1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Lt};break;case"SpotLight":e={position:new z,direction:new z,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function d1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p1=0;function m1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g1(i){let t=new f1,e=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new jt,a=new jt;function o(c){let f=0,h=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,_=0,M=0,g=0,p=0,S=0,w=0,b=0,E=0,A=0,m=0,y=0,D=0,C=0;c.sort(m1);for(let U=0,H=c.length;U<H;U++){let R=c[U],V=R.color,X=R.intensity,G=R.distance,tt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ii?tt=R.shadow.map.texture:tt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=V.r*X,h+=V.g*X,u+=V.b*X;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],X);C++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=et,n.sunShadowMap[_]=tt;let vt=Q.getViewportCount();for(let Et=0;Et<vt;Et++)n.sunShadowMatrix[M+Et]=Q.getMatrix(Et),n.sunShadowCascade[M+Et]=Q._cascadeData[Et];M+=vt,_++}n.sun[d]=k,d++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=tt,n.directionalShadowMatrix[g]=R.shadow.matrix,E++}n.directional[g]=k,g++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(V).multiplyScalar(X),k.distance=G,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[S]=k;let Q=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,Q.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[S]=Q.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[S]=et,n.spotShadowMap[S]=tt,m++}S++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(V).multiplyScalar(X),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=k,w++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Q=R.shadow,et=e.get(R);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=k,p++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(X),k.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[b]=k,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==w||P.hemiLength!==b||P.numSunShadows!==_||P.numDirectionalShadows!==E||P.numPointShadows!==A||P.numSpotShadows!==m||P.numSpotMaps!==y||P.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=S,n.rectArea.length=w,n.point.length=p,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=S,P.rectAreaLength=w,P.hemiLength=b,P.numSunShadows=_,P.numDirectionalShadows=E,P.numPointShadows=A,P.numSpotShadows=m,P.numSpotMaps=y,P.numLightProbes=C,n.version=p1++)}function l(c,f){let h=0,u=0,d=0,_=0,M=0,g=0,p=f.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let b=c[S];if(b.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(b.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(b.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function _h(i){let t=new g1(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _h(i),t.set(s,[o])):r>=a.length?(o=new _h(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],M1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xh=new jt,Vs=new z,cl=new z;function S1(i,t,e){let n=new yn,s=new Xt,r=new Xt,a=new ce,o=new Br,l=new zr,c={},f=e.maxTextureSize,h={[Mn]:Pe,[Pe]:Mn,[Le]:Le},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Be;_.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ve(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let p=this.type;this.render=function(A,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===dc&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(di),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(V=>V.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,V=A.length;R<V;R++){let X=A[R],G=X.shadow;if(G===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qi){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new He(s.x,s.y,{format:ii,type:Ke,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Un(s.x,s.y,sn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Dn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee}else X.isPointLight?(G.map=new Ws(s.x),G.map.depthTexture=new Ms(s.x,un)):(G.map=new He(s.x,s.y),G.map.depthTexture=new Un(s.x,s.y,un)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Dn,this.type===fi?(G.map.depthTexture.compareFunction=k?Zo:Yo,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ee,G.map.depthTexture.magFilter=Ee);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,y);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let vt=0;vt<Q;vt++){let Et=G.getCamera(vt);if(X.isPointLight){let Y=G.camera,rt=G.matrix,xt=X.distance||Y.far;xt!==Y.far&&(Y.far=xt,Y.updateProjectionMatrix()),Vs.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Vs),cl.copy(Y.position),cl.add(y1[vt]),Y.up.copy(M1[vt]),Y.lookAt(cl),Y.updateMatrixWorld(),rt.makeTranslation(-Vs.x,-Vs.y,-Vs.z),xh.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(xh,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(vt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=G.getFrustum(vt),b(m,y,Et,X,et,this.type)}G.isPointLightShadow!==!0&&this.type===qi&&S(G,y),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,C,P)};function S(A,m){let y=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new He(s.x,s.y,{format:ii,type:Ke}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,y,u,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,y,d,M,null)}function w(A,m,y,D){let C=null,P=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,H=m.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let V=R[H];V===void 0&&(V=C.clone(),R[H]=V,m.addEventListener("dispose",E)),C=V}if(C.visible=m.visible,C.wireframe=m.wireframe,D===qi?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:h[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=y}return C}function b(A,m,y,D,C,P){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===qi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let R=t.update(A),V=A.material;if(Array.isArray(V)){let X=R.groups;for(let G=0,tt=X.length;G<tt;G++){let k=X[G],Q=V[k.materialIndex];if(Q&&Q.visible){let et=w(A,Q,D,P);A.onBeforeShadow(i,A,m,y,R,et,k),i.renderBufferDirect(y,null,R,et,A,k),A.onAfterShadow(i,A,m,y,R,et,k)}}}else if(V.visible){let X=w(A,V,D,P);A.onBeforeShadow(i,A,m,y,R,X,null),i.renderBufferDirect(y,null,R,X,A,null),A.onAfterShadow(i,A,m,y,R,X,null)}}let H=A.children;for(let R=0,V=H.length;R<V;R++)b(H[R],m,y,D,C,P)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let D=c[y],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function b1(i,t){function e(){let I=!1,$=new ce,q=null,ct=new ce(0,0,0,0);return{setMask:function(st){q!==st&&!I&&(i.colorMask(st,st,st,st),q=st)},setLocked:function(st){I=st},setClear:function(st,ot,At,kt,it){it===!0&&(st*=kt,ot*=kt,At*=kt),$.set(st,ot,At,kt),ct.equals($)===!1&&(i.clearColor(st,ot,At,kt),ct.copy($))},reset:function(){I=!1,q=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,q=null,ct=null,st=null;return{setReversed:function(ot){if($!==ot){let At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),$=ot;let kt=st;st=null,this.setClear(kt)}},getReversed:function(){return $},setTest:function(ot){ot?dt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ot){q!==ot&&!I&&(i.depthMask(ot),q=ot)},setFunc:function(ot){if($&&(ot=Yc[ot]),ct!==ot){switch(ot){case Sr:i.depthFunc(i.NEVER);break;case br:i.depthFunc(i.ALWAYS);break;case wr:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Tr:i.depthFunc(i.EQUAL);break;case Ar:i.depthFunc(i.GEQUAL);break;case Er:i.depthFunc(i.GREATER);break;case Cr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ot}},setLocked:function(ot){I=ot},setClear:function(ot){st!==ot&&(st=ot,$&&(ot=1-ot),i.clearDepth(ot))},reset:function(){I=!1,q=null,ct=null,st=null,$=!1}}}function s(){let I=!1,$=null,q=null,ct=null,st=null,ot=null,At=null,kt=null,it=null;return{setTest:function(Rt){I||(Rt?dt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Rt){$!==Rt&&!I&&(i.stencilMask(Rt),$=Rt)},setFunc:function(Rt,zt,mt){(q!==Rt||ct!==zt||st!==mt)&&(i.stencilFunc(Rt,zt,mt),q=Rt,ct=zt,st=mt)},setOp:function(Rt,zt,mt){(ot!==Rt||At!==zt||kt!==mt)&&(i.stencilOp(Rt,zt,mt),ot=Rt,At=zt,kt=mt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){it!==Rt&&(i.clearStencil(Rt),it=Rt)},reset:function(){I=!1,$=null,q=null,ct=null,st=null,ot=null,At=null,kt=null,it=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,_=[],M=null,g=!1,p=null,S=null,w=null,b=null,E=null,A=null,m=null,y=new Lt(0,0,0),D=0,C=!1,P=null,U=null,H=null,R=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=tt>=1):k.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=tt>=2);let Q=null,et={},vt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Y=new ce().fromArray(vt),rt=new ce().fromArray(Et);function xt(I,$,q,ct){let st=new Uint8Array(4),ot=i.createTexture();i.bindTexture(I,ot),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<q;At++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D($+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ot}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Oi),j(!1),yt(Co),dt(i.CULL_FACE),re(di);function dt(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Pt(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Kt(I,$){return u[I]!==$?(i.bindFramebuffer(I,$),u[I]=$,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ct(I,$){let q=_,ct=!1;if(I){q=d.get($),q===void 0&&(q=[],d.set($,q));let st=I.textures;if(q.length!==st.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,At=st.length;ot<At;ot++)q[ot]=i.COLOR_ATTACHMENT0+ot;q.length=st.length,ct=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(q)}function qt(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let Ht={[pi]:i.FUNC_ADD,[mc]:i.FUNC_SUBTRACT,[gc]:i.FUNC_REVERSE_SUBTRACT};Ht[_c]=i.MIN,Ht[xc]=i.MAX;let Vt={[vc]:i.ZERO,[yc]:i.ONE,[Mc]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[Ec]:i.SRC_ALPHA_SATURATE,[Tc]:i.DST_COLOR,[bc]:i.DST_ALPHA,[Sc]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[Ac]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Cc]:i.CONSTANT_COLOR,[Rc]:i.ONE_MINUS_CONSTANT_COLOR,[Ic]:i.CONSTANT_ALPHA,[Pc]:i.ONE_MINUS_CONSTANT_ALPHA};function re(I,$,q,ct,st,ot,At,kt,it,Rt){if(I===di){g===!0&&(Pt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),I!==pc){if(I!==p||Rt!==C){if((S!==pi||E!==pi)&&(i.blendEquation(i.FUNC_ADD),S=pi,E=pi),Rt)switch(I){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Po:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Io:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Po:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}w=null,b=null,A=null,m=null,y.set(0,0,0),D=0,p=I,C=Rt}return}st=st||$,ot=ot||q,At=At||ct,($!==S||st!==E)&&(i.blendEquationSeparate(Ht[$],Ht[st]),S=$,E=st),(q!==w||ct!==b||ot!==A||At!==m)&&(i.blendFuncSeparate(Vt[q],Vt[ct],Vt[ot],Vt[At]),w=q,b=ct,A=ot,m=At),(kt.equals(y)===!1||it!==D)&&(i.blendColor(kt.r,kt.g,kt.b,it),y.copy(kt),D=it),p=I,C=!1}function pe(I,$){I.side===Le?Pt(i.CULL_FACE):dt(i.CULL_FACE);let q=I.side===Pe;$&&(q=!q),j(q),I.blending===Yi&&I.transparent===!1?re(di):re(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function yt(I){I!==uc?(dt(i.CULL_FACE),I!==U&&(I===Co?i.cullFace(i.BACK):I===fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),U=I}function Wt(I){I!==H&&(G&&i.lineWidth(I),H=I)}function Ot(I,$,q){I?(dt(i.POLYGON_OFFSET_FILL),(R!==$||V!==q)&&(R=$,V=q,a.getReversed()&&($=-$,q=-q),i.polygonOffset($,q))):Pt(i.POLYGON_OFFSET_FILL)}function ie(I){I?dt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function me(I){I===void 0&&(I=i.TEXTURE0+X-1),Q!==I&&(i.activeTexture(I),Q=I)}function ke(I,$,q){q===void 0&&(Q===null?q=i.TEXTURE0+X-1:q=Q);let ct=et[q];ct===void 0&&(ct={type:void 0,texture:void 0},et[q]=ct),(ct.type!==I||ct.texture!==$)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(I,$||Tt[I]),ct.type=I,ct.texture=$)}function N(){let I=et[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function oe(){try{i.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function pt(){try{i.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Ft(){try{i.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function T(){try{i.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function x(){try{i.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function O(){try{i.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function nt(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function K(I,$){h[I]!==$&&(i.pixelStorei(I,$),h[I]=$)}function at(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ut(I){rt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),rt.copy(I))}function Z(I,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let ct=q.get(I);ct===void 0&&(ct=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ct,ct),q.set(I,ct))}function J(I,$,q){let st=c.get($).get(I);l[st]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,st,q),l[st]=q)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},Q=null,et={},u={},l={},d=new WeakMap,_=[],M=null,g=!1,p=null,S=null,w=null,b=null,E=null,A=null,m=null,y=new Lt(0,0,0),D=0,C=!1,P=null,U=null,H=null,R=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Pt,bindFramebuffer:Kt,drawBuffers:Ct,useProgram:qt,setBlending:re,setMaterial:pe,setFlipSided:j,setCullFace:yt,setLineWidth:Wt,setPolygonOffset:Ot,setScissorTest:ie,activeTexture:me,bindTexture:ke,unbindTexture:N,compressedTexImage2D:We,compressedTexImage3D:ae,texImage2D:x,texImage3D:O,pixelStorei:K,getParameter:nt,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ft,texStorage3D:T,texSubImage2D:oe,texSubImage3D:pt,compressedTexSubImage2D:ye,compressedTexSubImage3D:It,scissor:at,viewport:ut,reset:lt}}function w1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,f=new WeakMap,h=new Set,u,d=new WeakMap,_=new Set,M=new FinalizationRegistry(T=>_.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,x){return g?new OffscreenCanvas(T,x):ki("canvas")}function S(T,x,O){let nt=1,K=Ft(T);if((K.width>O||K.height>O)&&(nt=O/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(nt*K.width),ut=Math.floor(nt*K.height);u===void 0&&(u=p(at,ut));let Z=x?p(at,ut):u;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(T,0,0,at,ut),Dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+at+"x"+ut+")."),Z}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function w(T){return T.generateMipmaps}function b(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,x,O,nt,K,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),O===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),x===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),O===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),O===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let J=at?hs:Jt.getTransfer(K);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=J===ne?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),O===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function m(T,x){let O;return T?x===null||x===un||x===gi?O=i.DEPTH24_STENCIL8:x===sn?O=i.DEPTH32F_STENCIL8:x===$i&&(O=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===un||x===gi?O=i.DEPTH_COMPONENT24:x===sn?O=i.DEPTH_COMPONENT32F:x===$i&&(O=i.DEPTH_COMPONENT16),O}function y(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ee&&T.minFilter!==Ie?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function D(T){let x=new WeakRef(T);n.get(T).__ref=x,_.add(x),M.register(T,x,x)}function C(T){let x=n.get(T).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function P(T){H(T.target)}function U(T){R(T.target)}function H(T){T.removeEventListener("dispose",P),C(T),X(T),T.isVideoTexture&&f.delete(T),T.isHTMLTexture&&h.delete(T)}function R(T){T.removeEventListener("dispose",U),C(T),tt(T)}function V(){for(let T of _){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):H(x))}_.clear(),h.clear()}function X(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,nt=d.get(O);if(nt){let K=nt[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(T),Object.keys(nt).length===0&&d.delete(O)}n.remove(T)}function G(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,nt=d.get(O);delete nt[x.__cacheKey],a.memory.textures--}function tt(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&H(O),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let at=0;at<x.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[K][at]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=T.textures;for(let K=0,at=nt.length;K<at;K++){let ut=n.get(nt[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(T)}let k=0;function Q(){k=0}function et(){return k}function vt(T){k=T}function Et(){let T=k;return T>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function Y(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function rt(T,x){let O=n.get(T);if(T.isVideoTexture&&ye(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let nt=T.image;if(nt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(O,T,x);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function xt(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){pe(O,T,x);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Tt(T,x){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){pe(O,T,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function dt(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Pt={[Bi]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Rr]:i.MIRRORED_REPEAT},Kt={[Ee]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Ct={[Bc]:i.NEVER,[Jo]:i.ALWAYS,[zc]:i.LESS,[Yo]:i.LEQUAL,[kc]:i.EQUAL,[Zo]:i.GEQUAL,[Gc]:i.GREATER,[Vc]:i.NOTEQUAL};function qt(T,x){if(x.type===sn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ie||x.magFilter===ea||x.magFilter===Ds||x.magFilter===On||x.minFilter===Ie||x.minFilter===ea||x.minFilter===Ds||x.minFilter===On)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Pt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Pt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Pt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Kt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Kt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ee||x.minFilter!==Ds&&x.minFilter!==On||x.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ht(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",P),D(x));let nt=x.source,K=d.get(nt);K===void 0&&(K={},d.set(nt,K));let at=Y(x);if(at!==T.__cacheKey){K[at]===void 0&&(K[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[at].usedTimes++;let ut=K[T.__cacheKey];ut!==void 0&&(K[T.__cacheKey].usedTimes--,ut.usedTimes===0&&G(x)),T.__cacheKey=at,T.__webglTexture=K[at].texture}return O}function Vt(T,x,O){return Math.floor(Math.floor(T/O)/x)}function re(T,x,O,nt){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,nt,x.data);else{at.sort((I,$)=>I.start-$.start);let ut=0;for(let I=1;I<at.length;I++){let $=at[ut],q=at[I],ct=$.start+$.count,st=Vt(q.start,x.width,4),ot=Vt($.start,x.width,4);q.start<=ct+1&&st===ot&&Vt(q.start+q.count-1,x.width,4)===st?$.count=Math.max($.count,q.start+q.count-$.start):(++ut,at[ut]=q)}at.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let I=0,$=at.length;I<$;I++){let q=at[I],ct=Math.floor(q.start/4),st=Math.ceil(q.count/4),ot=ct%x.width,At=Math.floor(ct/x.width),kt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,ot,At,kt,it,O,nt,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function pe(T,x,O){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let K=Ht(T,x),at=x.source;e.bindTexture(nt,T.__webglTexture,i.TEXTURE0+O);let ut=n.get(at);if(at.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=Jt.getPrimaries(Jt.workingColorSpace),Rt=x.colorSpace===Qe?null:Jt.getPrimaries(x.colorSpace),zt=x.colorSpace===Qe||it===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=It(x,J);let lt=r.convert(x.format,x.colorSpace),I=r.convert(x.type),$=A(x.internalFormat,lt,I,x.normalized,x.colorSpace,x.isVideoTexture);qt(nt,x);let q,ct=x.mipmaps,st=x.isVideoTexture!==!0,ot=ut.__version===void 0||K===!0,At=at.dataReady,kt=y(x,J);if(x.isDepthTexture)$=m(x.format===Bn,x.type),ot&&(st?e.texStorage2D(i.TEXTURE_2D,1,$,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,lt,I,null));else if(x.isDataTexture)if(ct.length>0){st&&ot&&e.texStorage2D(i.TEXTURE_2D,kt,$,ct[0].width,ct[0].height);for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,I,q.data):e.texImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,lt,I,q.data);x.generateMipmaps=!1}else st?(ot&&e.texStorage2D(i.TEXTURE_2D,kt,$,J.width,J.height),At&&re(x,J,lt,I)):e.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,lt,I,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){st&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,$,ct[0].width,ct[0].height,J.depth);for(let it=0,Rt=ct.length;it<Rt;it++)if(q=ct[it],x.format!==fn)if(lt!==null)if(st){if(At)if(x.layerUpdates.size>0){let zt=nl(q.width,q.height,x.format,x.type);for(let mt of x.layerUpdates){let se=q.data.subarray(mt*zt/q.data.BYTES_PER_ELEMENT,(mt+1)*zt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,mt,q.width,q.height,1,lt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,$,q.width,q.height,J.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,J.depth,lt,I,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,$,q.width,q.height,J.depth,0,lt,I,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(i.TEXTURE_2D,kt,$,ct[0].width,ct[0].height);for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],x.format!==fn?lt!==null?st?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,I,q.data):e.texImage2D(i.TEXTURE_2D,it,$,q.width,q.height,0,lt,I,q.data)}else if(x.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,$,J.width,J.height,J.depth),At)if(x.layerUpdates.size>0){let it=nl(J.width,J.height,x.format,x.type);for(let Rt of x.layerUpdates){let zt=J.data.subarray(Rt*it/J.data.BYTES_PER_ELEMENT,(Rt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,J.width,J.height,1,lt,I,zt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,I,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,lt,I,J.data);else if(x.isData3DTexture)st?(ot&&e.texStorage3D(i.TEXTURE_3D,kt,$,J.width,J.height,J.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,I,J.data)):e.texImage3D(i.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,lt,I,J.data);else if(x.isFramebufferTexture){if(ot)if(st)e.texStorage2D(i.TEXTURE_2D,kt,$,J.width,J.height);else{let it=J.width,Rt=J.height;for(let zt=0;zt<kt;zt++)e.texImage2D(i.TEXTURE_2D,zt,$,it,Rt,0,lt,I,null),it>>=1,Rt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),h.add(x),it.onpaint=Rt=>{let zt=Rt.changedElements;for(let mt of h)zt.includes(mt.image)&&(mt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let zt=i.RGBA,mt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,zt,mt,se,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(st&&ot){let it=Ft(ct[0]);e.texStorage2D(i.TEXTURE_2D,kt,$,it.width,it.height)}for(let it=0,Rt=ct.length;it<Rt;it++)q=ct[it],st?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,I,q):e.texImage2D(i.TEXTURE_2D,it,$,lt,I,q);x.generateMipmaps=!1}else if(st){if(ot){let it=Ft(J);e.texStorage2D(i.TEXTURE_2D,kt,$,it.width,it.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,I,J)}else e.texImage2D(i.TEXTURE_2D,0,$,lt,I,J);w(x)&&x.mipmapsAutoUpdate===!0&&b(nt),ut.__version=at.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function j(T,x,O){if(x.image.length!==6)return;let nt=Ht(T,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let at=n.get(K);if(K.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+O);let ut=Jt.getPrimaries(Jt.workingColorSpace),Z=x.colorSpace===Qe?null:Jt.getPrimaries(x.colorSpace),J=x.colorSpace===Qe||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,$=[];for(let mt=0;mt<6;mt++)!lt&&!I?$[mt]=S(x.image[mt],!0,s.maxCubemapSize):$[mt]=I?x.image[mt].image:x.image[mt],$[mt]=It(x,$[mt]);let q=$[0],ct=r.convert(x.format,x.colorSpace),st=r.convert(x.type),ot=A(x.internalFormat,ct,st,x.normalized,x.colorSpace),At=x.isVideoTexture!==!0,kt=at.__version===void 0||nt===!0,it=K.dataReady,Rt=y(x,q);qt(i.TEXTURE_CUBE_MAP,x);let zt;if(x.isDepthTexture){if(ot=m(x.format===Bn,x.type),kt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ot,q.width,q.height,0,ct,st,null)}else if(lt){At&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,q.width,q.height);for(let mt=0;mt<6;mt++){zt=$[mt].mipmaps;for(let se=0;se<zt.length;se++){let we=zt[se];x.format!==fn?ct!==null?At?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se,0,0,we.width,we.height,ct,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se,ot,we.width,we.height,0,we.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se,0,0,we.width,we.height,ct,st,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se,ot,we.width,we.height,0,ct,st,we.data)}}}else{if(zt=x.mipmaps,At&&kt){zt.length>0&&Rt++;let mt=Ft($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ot,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(I){At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,$[mt].width,$[mt].height,ct,st,$[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ot,$[mt].width,$[mt].height,0,ct,st,$[mt].data);for(let se=0;se<zt.length;se++){let Vn=zt[se].image[mt].image;At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se+1,0,0,Vn.width,Vn.height,ct,st,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se+1,ot,Vn.width,Vn.height,0,ct,st,Vn.data)}}else{At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ct,st,$[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ot,ct,st,$[mt]);for(let se=0;se<zt.length;se++){let we=zt[se];At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se+1,0,0,ct,st,we.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,se+1,ot,ct,st,we.image[mt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),at.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function yt(T,x,O,nt,K,at){let ut=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=A(O.internalFormat,ut,Z,O.normalized,O.colorSpace),lt=n.get(x),I=n.get(O);if(I.__renderTarget=x,!lt.__hasExternalTextures){let $=Math.max(1,x.width>>at),q=Math.max(1,x.height>>at);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,at,J,$,q,x.depth,0,ut,Z,null):e.texImage2D(K,at,J,$,q,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,I.__webglTexture,0,oe(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,I.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let nt=x.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,at=m(x.stencilBuffer,K),ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),at,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,T)}else{let nt=x.textures;for(let K=0;K<nt.length;K++){let at=nt[K],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=A(at.internalFormat,ut,Z,at.normalized,at.colorSpace);pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(x),J,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(T,x,O){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let at=nt?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),nt?dt(x.depthTexture,0):rt(x.depthTexture,0);let ut=K.__webglTexture,Z=oe(x),J=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,lt=x.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Dn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ut,0);else if(x.depthTexture.format===Bn)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let nt=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=nt}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let nt=0;nt<6;nt++)Ot(x.__webglFramebuffer[nt],T,nt);else T.texture.mipmaps.length>0?Ot(x.__webglFramebuffer[0],T,0):Ot(x.__webglFramebuffer,T,0);else if(O){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Wt(x.__webglDepthbuffer[nt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Wt(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(T,x,O){let nt=n.get(T);x!==void 0&&yt(nt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ie(T)}function ke(T){let x=T.texture,O=n.get(T),nt=n.get(x);T.addEventListener("dispose",U),D(T);let K=T.textures,at=T.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),at){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<x.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,J=K.length;Z<J;Z++){let lt=n.get(K[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&pt(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),I=r.convert(J.type),$=A(J.internalFormat,lt,I,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),q=oe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),qt(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)yt(O.__webglFramebuffer[Z][J],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else yt(O.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=K.length;Z<J;Z++){let lt=K[Z],I=n.get(lt),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,I.__webglTexture),qt($,lt),yt(O.__webglFramebuffer,T,lt,i.COLOR_ATTACHMENT0+Z,$,0),w(lt)&&b($)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),qt(Z,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)yt(O.__webglFramebuffer[J],T,x,i.COLOR_ATTACHMENT0,Z,J);else yt(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,Z,0);w(x)?b(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&ie(T)}function N(T){let x=T.textures;for(let O=0,nt=x.length;O<nt;O++){let K=x[O];if(w(K)&&K.mipmapsAutoUpdate===!0){let at=E(T),ut=n.get(K).__webglTexture;e.bindTexture(at,ut),b(at),e.unbindTexture()}}}let We=[];function ae(T){if(T.samples>0){if(pt(T)===!1){let x=T.textures,O=T.width,nt=T.height,K=i.COLOR_BUFFER_BIT,at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(T),Z=x.length>1;if(Z)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=n.get(x[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,O,nt,0,0,O,nt,K,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&We.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=n.get(x[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function oe(T){return Math.min(s.maxSamples,T.samples)}function pt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ye(T){let x=a.render.frame;f.get(T)!==x&&(f.set(T,x),T.update())}function It(T,x){let O=T.colorSpace,nt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==cs&&O!==Qe&&(Jt.getTransfer(O)===ne?(nt!==fn||K!==Xe)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",O)),x}function Ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=vt,this.setTexture2D=rt,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=dt,this.rebindTextures=me,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=pt,this.dispose=V}function T1(i,t){function e(n,s=Qe){let r,a=Jt.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ho)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Go)return i.BYTE;if(n===Vo)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===un)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===Xo)return i.ALPHA;if(n===qo)return i.RGB;if(n===fn)return i.RGBA;if(n===Dn)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Ns||n===Us||n===Fs||n===Os)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma||n===ga||n===_a||n===Bs||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ga)return r.COMPRESSED_R11_EAC;if(n===_a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bs)return r.COMPRESSED_RG11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Aa||n===Ea||n===Ca||n===Ra||n===Ia||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===Na||n===Ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fa||n===Oa||n===zs||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ss(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:A1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends _n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,_=null,M=typeof XRWebGLBinding<"u",g=new gl,p={},S=e.getContextAttributes(),w=null,b=null,E=[],A=[],m=new Xt,y=null,D=null,C=new Ve;C.viewport=new ce;let P=new Ve;P.viewport=new ce;let U=[C,P],H=new Kr,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=E[Y];return rt===void 0&&(rt=new Hi,E[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=E[Y];return rt===void 0&&(rt=new Hi,E[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=E[Y];return rt===void 0&&(rt=new Hi,E[Y]=rt),rt.getHandSpace()};function X(Y){let rt=A.indexOf(Y.inputSource);if(rt===-1)return;let xt=E[rt];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let Y=0;Y<E.length;Y++){let rt=A[Y];rt!==null&&(A[Y]=null,E[Y].disconnect(rt))}R=null,V=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(w),d=null,u=null,h=null,s=null,b=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,dt=null;S.depth&&(dt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?Bn:Dn,Tt=S.stencil?gi:un);let Pt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new He(u.textureWidth,u.textureHeight,{format:fn,type:Xe,depthTexture:new Un(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new He(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Y){for(let rt=0;rt<Y.removed.length;rt++){let xt=Y.removed[rt],Tt=A.indexOf(xt);Tt>=0&&(A[Tt]=null,E[Tt].disconnect(xt))}for(let rt=0;rt<Y.added.length;rt++){let xt=Y.added[rt],Tt=A.indexOf(xt);if(Tt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=A.length){A.push(xt),Tt=Pt;break}else if(A[Pt]===null){A[Pt]=xt,Tt=Pt;break}if(Tt===-1)break}let dt=E[Tt];dt&&dt.connect(xt)}}function k(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let rt=Y.near,xt=Y.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),H.near=P.near=C.near=rt,H.far=P.far=C.far=xt,(R!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,V=H.far),H.layers.mask=Y.layers.mask|6,C.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;let Tt=Y.parent,dt=H.cameras;k(H,Tt);for(let Pt=0;Pt<dt.length;Pt++)k(dt[Pt],Tt);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,H,Tt)};function Q(Y,rt,xt){xt===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Pr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(Y){return p[Y]};let et=null;function vt(Y,rt){if(f=rt.getViewerPose(c||a),_=rt,f!==null){let xt=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Tt=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,Tt=!0);for(let Ct=0;Ct<xt.length;Ct++){let qt=xt[Ct],Ht=null;if(d!==null)Ht=d.getViewport(qt);else{let re=h.getViewSubImage(u,qt);Ht=re.viewport,Ct===0&&(t.setRenderTargetTextures(b,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(b))}let Vt=U[Ct];Vt===void 0&&(Vt=new Ve,Vt.layers.enable(Ct),Vt.viewport=new ce,U[Ct]=Vt),Vt.matrix.fromArray(qt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(qt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Ct===0&&(H.matrix.copy(Vt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Tt===!0&&H.cameras.push(Vt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let Ct=h.getDepthInformation(xt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(dt&&dt.includes("camera-access")&&M){t.state.unbindTexture(),h=n.getBinding();for(let Ct=0;Ct<xt.length;Ct++){let qt=xt[Ct].camera;if(qt){let Ht=p[qt];Ht||(Ht=new Ss,p[qt]=Ht);let Vt=h.getCameraImage(qt);Ht.sourceTexture=Vt}}}}for(let xt=0;xt<E.length;xt++){let Tt=A[xt],dt=E[xt];Tt!==null&&dt!==void 0&&dt.update(Tt,rt,c||a)}et&&et(Y,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),_=null}let Et=new vh;Et.setAnimationLoop(vt),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},C1=new jt,Rh=new Ut;Rh.set(-1,0,0,0,1,0,0,0,1);function R1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jo(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),w=S.envMap,b=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I1(i,t,e,n){let s={},r={};function a(S,w){let b=w.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,w){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",g));let E=w.program;n.updateUBOMapping(S,E);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let w=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],b=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,m=b.length;A<m;A++){let y=b[A];if(Array.isArray(y))for(let D=0,C=y.length;D<C;D++)f(y[D],A,D,E);else f(y,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,w,b,E){if(u(S,w,b,E)===!0){let A=S.__offset,m=S.value;if(Array.isArray(m)){let y=0;for(let D=0;D<m.length;D++){let C=m[D],P=M(C,!0);h(C,S.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function h(S,w,b){typeof S=="number"||typeof S=="boolean"?w[b]=S:S.isMatrix3?(w[b]=S.elements[0],w[b+1]=S.elements[1],w[b+2]=S.elements[2],w[b+3]=0,w[b+4]=S.elements[3],w[b+5]=S.elements[4],w[b+6]=S.elements[5],w[b+7]=0,w[b+8]=S.elements[6],w[b+9]=S.elements[7],w[b+10]=S.elements[8],w[b+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-b),b):S.toArray(w,b)}function u(S,w,b,E){let A=S.value,m=w+"_"+b;if(Array.isArray(A)){E[m]===void 0&&(E[m]=[]);let y=E[m],D=!1;for(let C=0;C<A.length;C++)d(A[C],y,C)===!0&&(D=!0);return D}return d(A,E,m)}function d(S,w,b){if(w[b]===void 0)return typeof S=="number"||typeof S=="boolean"?w[b]=S:ArrayBuffer.isView(S)?w[b]=S.slice():w[b]=S.clone(),!0;{let E=w[b];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function _(S){let w=S.uniforms,b=0,E=16;for(let m=0,y=w.length;m<y;m++){let D=Array.isArray(w[m])?w[m]:[w[m]];for(let C=0,P=D.length;C<P;C++){let U=D[C],H=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(w[m])||Array.isArray(U.value),V=b;for(let G=0,tt=H.length;G<tt;G++){let k=H[G],Q=M(k,R),et=b%E,vt=et%Q.boundary,Et=et+vt;b+=vt,Et!==0&&E-Et<Q.storage&&(b+=E-Et),G===0&&(V=b),b+=Q.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((b-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let A=b%E;return A>0&&(b+=E-A),S.__size=b,S.__cache={},this}function M(S,w){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let w=S.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function L1(){return bn===null&&(bn=new _s(P1,16,16,ii,Ke),bn.name="DFG_LUT",bn.minFilter=Ie,bn.magFilter=Ie,bn.wrapS=gn,bn.wrapT=gn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Ha=class{constructor(t={}){let{canvas:e=Wc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=d,g=new Set([la,oa,aa]),p=new Set([Xe,un,$i,gi,ia,sa]),S=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},E=null,A=null,m=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,U=null,H=null,R=null,V=null;this._outputColorSpace=Re;let X=0,G=0,tt=null,k=-1,Q=null,et=new ce,vt=new ce,Et=null,Y=new Lt(0),rt=0,xt=e.width,Tt=e.height,dt=1,Pt=null,Kt=null,Ct=new ce(0,0,xt,Tt),qt=new ce(0,0,xt,Tt),Ht=!1,Vt=new yn,re=new Fr,pe=!1,j=!1,yt=new jt,Wt=new z,Ot=new ce,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function ke(){return tt===null?dt:1}let N=n;function We(v,L){return e.getContext(v,L)}let ae,oe,pt,ye,It,Ft,T,x,O,nt,K,at,ut,Z,J,lt,I,$,q,ct,st,ot,At;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),N===null){let L="webgl2";if(N=We(L,v),N===null)throw We(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(v){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+v.message),v}function kt(){ae=new Hd(N),ae.init(),st=new T1(N,ae),oe=new Ld(N,ae,t,st),pt=new b1(N,ae),oe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),H=N.createFramebuffer(),R=N.createFramebuffer(),V=N.createFramebuffer(),ye=new qd(N),It=new c1,Ft=new w1(N,ae,pt,It,oe,st,ye),T=new Vd(C),x=new Yu(N),ot=new Id(N,x),O=new Wd(N,x,ye,ot),nt=new Zd(N,O,x,ot,ye),$=new Yd(N,oe,Ft),J=new Dd(It),K=new l1(C,T,ae,oe,ot,J),at=new R1(C,It),ut=new u1,Z=new _1(ae),I=new Rd(C,T,pt,nt,_,l),lt=new S1(C,nt,oe),At=new I1(N,ye,oe,pt),q=new Pd(N,ae,ye),ct=new Xd(N,ae,ye),ye.programs=K.programs,C.capabilities=oe,C.extensions=ae,C.properties=It,C.renderLists=ut,C.shadowMap=lt,C.state=pt,C.info=ye}M!==Xe&&(D=new $d(M,e.width,e.height,o,s,r));let it=new _l(C,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let v=ae.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ae.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(v){v!==void 0&&(dt=v,this.setSize(xt,Tt,!1))},this.getSize=function(v){return v.set(xt,Tt)},this.setSize=function(v,L,W=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=v,Tt=L,e.width=Math.floor(v*dt),e.height=Math.floor(L*dt),W===!0&&(e.style.width=v+"px",e.style.height=L+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(xt*dt,Tt*dt).floor()},this.setDrawingBufferSize=function(v,L,W){xt=v,Tt=L,dt=W,e.width=Math.floor(v*W),e.height=Math.floor(L*W),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(M===Xe){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(Ct)},this.setViewport=function(v,L,W,F){v.isVector4?Ct.set(v.x,v.y,v.z,v.w):Ct.set(v,L,W,F),pt.viewport(et.copy(Ct).multiplyScalar(ke()).round())},this.getScissor=function(v){return v.copy(qt)},this.setScissor=function(v,L,W,F){v.isVector4?qt.set(v.x,v.y,v.z,v.w):qt.set(v,L,W,F),pt.scissor(vt.copy(qt).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(v){pt.setScissorTest(Ht=v)},this.setOpaqueSort=function(v){Pt=v},this.setTransparentSort=function(v){Kt=v},this.getClearColor=function(v){return v.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,W=!0){let F=0;if(v){let B=!1;if(tt!==null){let ft=tt.texture.format;B=g.has(ft)}if(B){let ft=tt.texture.type,Mt=p.has(ft),ht=I.getClearColor(),_t=I.getClearAlpha(),wt=ht.r,Bt=ht.g,Yt=ht.b;Mt?(S[0]=wt,S[1]=Bt,S[2]=Yt,S[3]=_t,N.clearBufferuiv(N.COLOR,0,S)):(w[0]=wt,w[1]=Bt,w[2]=Yt,w[3]=_t,N.clearBufferiv(N.COLOR,0,w))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),I.dispose(),ut.dispose(),Z.dispose(),Ft.dispose(),It.dispose(),T.dispose(),nt.dispose(),O.dispose(),ot.dispose(),At.dispose(),K.dispose(),it.dispose(),it.removeEventListener("sessionstart",wl),it.removeEventListener("sessionend",Tl),si.stop()};function Rt(v){v.preventDefault(),Ko("WebGLRenderer: Context Lost."),P=!0}function zt(){Ko("WebGLRenderer: Context Restored."),P=!1;let v=ye.autoReset,L=lt.enabled,W=lt.autoUpdate,F=lt.needsUpdate,B=lt.type;kt(),ye.autoReset=v,lt.enabled=L,lt.autoUpdate=W,lt.needsUpdate=F,lt.type=B}function mt(v){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function se(v){let L=v.target;L.removeEventListener("dispose",se),we(L)}function we(v){Vn(v),It.remove(v)}function Vn(v){let L=It.get(v).programs;L!==void 0&&(L.forEach(function(W){K.releaseProgram(W)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,W,F,B,ft){L===null&&(L=ie);let Mt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ht=iu(v,L,W,F,B);pt.setMaterial(F,Mt);let _t=W.index,wt=1;if(F.wireframe===!0){if(_t=O.getWireframeAttribute(W),_t===void 0)return;wt=2}let Bt=W.drawRange,Yt=W.attributes.position,St=Bt.start*wt,Zt=(Bt.start+Bt.count)*wt;ft!==null&&(St=Math.max(St,ft.start*wt),Zt=Math.min(Zt,(ft.start+ft.count)*wt)),_t!==null?(St=Math.max(St,0),Zt=Math.min(Zt,_t.count)):Yt!=null&&(St=Math.max(St,0),Zt=Math.min(Zt,Yt.count));let ge=Zt-St;if(ge<0||ge===1/0)return;ot.setup(B,F,ht,W,_t);let he,le=q;if(_t!==null&&(he=x.get(_t),le=ct,le.setIndex(he)),B.isMesh)F.wireframe===!0?(pt.setLineWidth(F.wireframeLinewidth*ke()),le.setMode(N.LINES)):le.setMode(N.TRIANGLES);else if(B.isLine){let De=F.linewidth;De===void 0&&(De=1),pt.setLineWidth(De*ke()),B.isLineSegments?le.setMode(N.LINES):B.isLineLoop?le.setMode(N.LINE_LOOP):le.setMode(N.LINE_STRIP)}else B.isPoints?le.setMode(N.POINTS):B.isSprite&&le.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let De=B._multiDrawStarts,bt=B._multiDrawCounts,Ge=B._multiDrawCount,te=_t?x.get(_t).bytesPerElement:1,ri=It.get(F).currentProgram.getUniforms();for(let Ne=0;Ne<Ge;Ne++)ri.setValue(N,"_gl_DrawID",Ne),le.render(De[Ne]/te,bt[Ne])}else if(B.isInstancedMesh)le.renderInstances(St,ge,B.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bt=Math.min(W.instanceCount,De);le.renderInstances(St,ge,bt)}else le.render(St,ge)};function bl(v,L,W,F){U!==null&&v.isNodeMaterial&&U.setObject(F,v),pe===!0&&J.setState(v,W,!1),v.transparent===!0&&v.side===Le&&v.forceSinglePass===!1?(v.side=Pe,v.needsUpdate=!0,ts(v,L,F),v.side=Mn,v.needsUpdate=!0,ts(v,L,F),v.side=Le):ts(v,L,F)}this.compile=function(v,L,W=null){W===null&&(W=v),U!==null&&U.renderStart(v,L,W),A=Z.get(W),A.init(L),y.push(A),W.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),v!==W&&v.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),j=this.localClippingEnabled,pe=J.init(this.clippingPlanes,j),pe===!0&&J.setGlobalState(this.clippingPlanes,L),U!==null&&lt.render(A.state.shadowsArray,W,L);let F=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ft=B.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let ht=ft[Mt];bl(ht,W,L,B),F.add(ht)}else bl(ft,W,L,B),F.add(ft)}),A=y.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(v,L,W=null){let F=this.compile(v,L,W);return new Promise(B=>{function ft(){if(F.forEach(function(Mt){let _t=It.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&F.delete(Mt)}),F.size===0){B(v);return}setTimeout(ft,10)}ae.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let $a=null;function eu(v){$a&&$a(v)}function wl(){si.stop()}function Tl(){si.start()}let si=new vh;si.setAnimationLoop(eu),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(v){$a=v,it.setAnimationLoop(v),v===null?si.stop():si.start()},it.addEventListener("sessionstart",wl),it.addEventListener("sessionend",Tl),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(v,L);let W=it.enabled===!0&&it.isPresenting===!0,F=D!==null&&(tt===null||W)&&D.begin(C,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,L,tt),A=Z.get(v,y.length),A.init(L),A.state.textureUnits=Ft.getTextureUnits(),y.push(A),yt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?re.setFromArrayCamera(L):Vt.setFromProjectionMatrix(yt,tn,L.reversedDepth),j=this.localClippingEnabled,pe=J.init(this.clippingPlanes,j),E=ut.get(v,m.length),E.init(),m.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&Ka(Mt,L,-1/0,C.sortObjects)}Ka(v,L,0,C.sortObjects),E.finish(),U!==null&&U.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(Pt,Kt),me=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,me&&I.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),pe===!0&&J.beginShadows();let B=A.state.shadowsArray;if(lt.render(B,v,L),pe===!0&&J.endShadows(),(F&&D.hasRenderPass())===!1){let Mt=E.opaque,ht=E.transmissive;if(A.setupLights(),L.isArrayCamera){let _t=L.cameras;if(ht.length>0)for(let wt=0,Bt=_t.length;wt<Bt;wt++){let Yt=_t[wt];El(Mt,ht,v,Yt)}me&&I.render(v);for(let wt=0,Bt=_t.length;wt<Bt;wt++){let Yt=_t[wt];Al(E,v,Yt,Yt.viewport)}}else ht.length>0&&El(Mt,ht,v,L),me&&I.render(v),Al(E,v,L)}tt!==null&&G===0&&(Ft.updateMultisampleRenderTarget(tt),Ft.updateRenderTargetMipmap(tt)),F&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,L),ot.resetDefaultState(),k=-1,Q=null,y.pop(),y.length>0?(A=y[y.length-1],Ft.setTextureUnits(A.state.textureUnits),pe===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,U!==null&&U.renderEnd()};function Ka(v,L,W,F){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let Mt=L.isArrayCamera?re:Vt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){F&&Ot.setFromMatrixPosition(v.matrixWorld).applyMatrix4(yt);let ht=nt.update(v),_t=v.material;_t.visible&&E.push(v,ht,_t,W,Ot.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=L.isArrayCamera?re:Vt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let ht=nt.update(v),_t=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ot.copy(v.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ot.copy(ht.boundingSphere.center)),Ot.applyMatrix4(v.matrixWorld).applyMatrix4(yt)),Array.isArray(_t)){let wt=ht.groups;for(let Bt=0,Yt=wt.length;Bt<Yt;Bt++){let St=wt[Bt],Zt=_t[St.materialIndex];Zt&&Zt.visible&&E.push(v,ht,Zt,W,Ot.z,St,L)}}else _t.visible&&E.push(v,ht,_t,W,Ot.z,null,L)}}}let ft=v.children;for(let Mt=0,ht=ft.length;Mt<ht;Mt++)Ka(ft[Mt],L,W,F)}function Al(v,L,W,F){let{opaque:B,transmissive:ft,transparent:Mt}=v;A.setupLightsView(W),pe===!0&&J.setGlobalState(C.clippingPlanes,W),F&&pt.viewport(et.copy(F)),B.length>0&&Js(B,L,W),ft.length>0&&Js(ft,L,W),Mt.length>0&&Js(Mt,L,W),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function El(v,L,W,F){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let St=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new He(1,1,{generateMipmaps:!0,type:St?Ke:Xe,minFilter:On,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ft=A.state.transmissionRenderTarget[F.id],Mt=F.viewport||et;ft.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),_t=C.getActiveCubeFace(),wt=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Y),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),me&&I.render(W);let Bt=C.toneMapping;C.toneMapping=Sn;let Yt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),pe===!0&&J.setGlobalState(C.clippingPlanes,F),Js(v,W,F),Ft.updateMultisampleRenderTarget(ft),Ft.updateRenderTargetMipmap(ft),ae.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Zt=0,ge=L.length;Zt<ge;Zt++){let he=L[Zt],{object:le,geometry:De,material:bt,group:Ge}=he;if(bt.side===Le&&le.layers.test(F.layers)){let te=bt.side;bt.side=Pe,bt.needsUpdate=!0,Cl(le,W,F,De,bt,Ge),bt.side=te,bt.needsUpdate=!0,St=!0}}St===!0&&(Ft.updateMultisampleRenderTarget(ft),Ft.updateRenderTargetMipmap(ft))}C.setRenderTarget(ht,_t,wt),C.setClearColor(Y,rt),Yt!==void 0&&(F.viewport=Yt),C.toneMapping=Bt}function Js(v,L,W){let F=L.isScene===!0?L.overrideMaterial:null;for(let B=0,ft=v.length;B<ft;B++){let Mt=v[B],{object:ht,geometry:_t,group:wt}=Mt,Bt=Mt.material;Bt.allowOverride===!0&&F!==null&&(Bt=F),ht.layers.test(W.layers)&&Cl(ht,L,W,_t,Bt,wt)}}function Cl(v,L,W,F,B,ft){U!==null&&B.isNodeMaterial&&U.setObject(v,B),v.onBeforeRender(C,L,W,F,B,ft),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(C,L,W,F,v,ft),B.transparent===!0&&B.side===Le&&B.forceSinglePass===!1?(B.side=Pe,B.needsUpdate=!0,C.renderBufferDirect(W,L,F,B,v,ft),B.side=Mn,B.needsUpdate=!0,C.renderBufferDirect(W,L,F,B,v,ft),B.side=Le):C.renderBufferDirect(W,L,F,B,v,ft),v.onAfterRender(C,L,W,F,B,ft)}function Rl(v){let L=0;for(let W of v)W.texture!==null&&L++;return L}function ts(v,L,W){L.isScene!==!0&&(L=ie);let F=It.get(v),B=A.state.lights,ft=A.state.shadowsArray,Mt=B.state.version,ht=K.getParameters(v,B.state,ft,L,W,A.state.lightProbeGridArray),_t=K.getProgramCacheKey(ht),wt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Bt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=T.get(v.envMap||F.environment,Bt),F.envMapRotation=F.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,wt===void 0&&(v.addEventListener("dispose",se),wt=new Map,F.programs=wt,F.programVariants=new Map);let Yt=wt.get(_t);if(Yt!==void 0){if(F.currentProgram===Yt&&F.lightsStateVersion===Mt)return Pl(v,ht),Yt}else ht.uniforms=K.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,W,ht),v.onBeforeCompile(ht,C),Yt=K.acquireProgram(ht,_t),wt.set(_t,Yt),F.uniforms=ht.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=J.uniform),Pl(v,ht),F.needsLights=ru(v),F.lightsStateVersion=Mt,F.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.lightProbe.value=B.state.probe,St.sunLights.value=B.state.sun,St.sunLightShadows.value=B.state.sunShadow,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.sunShadowMatrix.value=B.state.sunShadowMatrix,St.sunShadowCascade.value=B.state.sunShadowCascade,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=Rl(A.state.lightProbeGridArray),F.currentProgram=Yt,F.uniformsList=null,Yt}function nu(v,L,W,F,B){let ft=It.get(v),Mt=ft.currentProgram.id+","+F+","+B,ht=ft.programVariants.get(Mt);return ht===void 0?(ht=ts(v,L,W),ft.programVariants.set(Mt,ht)):(ft.currentProgram=ht,ft.uniformsList=null,ft.outputColorSpace=F,ft.toneMapping=B),ht}function Il(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ki.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Pl(v,L){let W=It.get(v);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function iu(v,L,W,F,B){L.isScene!==!0&&(L=ie),Ft.resetTextureUnits();let ft=L.fog,Mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ht=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Jt.workingColorSpace,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,wt=T.get(F.envMap||Mt,_t),Bt=F.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color,he=Sn;F.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(he=C.toneMapping);let le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,De=le!==void 0?le.length:0,bt=It.get(F),Ge=A.state.lights;if(pe===!0&&(j===!0||v!==Q)){let fe=v===Q&&F.id===k;J.setState(F,v,fe)}let te=!1,ri=!1;F.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ge.state.version||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==wt||F.fog===!0&&bt.fog!==ft||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==J.numPlanes||bt.numIntersection!==J.numIntersection)||bt.vertexAlphas!==Bt||bt.vertexTangents!==Yt||bt.morphTargets!==St||bt.morphNormals!==Zt||bt.morphColors!==ge||bt.morphTargetsCount!==De||bt.numLightProbeGrids!==Rl(A.state.lightProbeGridArray)?te=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==he)&&(ri=!0):(te=!0,bt.__version=F.version);let Ne=bt.currentProgram;(te===!0||ri===!0)&&(Ne=ri===!0?nu(F,L,B,ht,he):ts(F,L,B),U&&F.isNodeMaterial&&U.onUpdateProgram(F,Ne,bt));let $s=!1,Hn=!1,ai=!1,Qt=Ne.getUniforms(),Ce=bt.uniforms;if(pt.useProgram(Ne.program)&&($s=!0,Hn=!0,ai=!0),F.id!==k&&(k=F.id,Hn=!0),$s||Q!==v){pt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Qt.setValue(N,"projectionMatrix",v.projectionMatrix),Qt.setValue(N,"viewMatrix",v.matrixWorldInverse);let Te=Qt.map.cameraPosition;Te!==void 0&&Te.setValue(N,Wt.setFromMatrixPosition(v.matrixWorld)),oe.logarithmicDepthBuffer&&Qt.setValue(N,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Qt.setValue(N,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Hn=!0,ai=!0)}if(bt.needsLights&&(Ge.state.sunShadowMap.length>0&&Qt.setValue(N,"sunShadowMap",Ge.state.sunShadowMap,Ft),Ge.state.directionalShadowMap.length>0&&Qt.setValue(N,"directionalShadowMap",Ge.state.directionalShadowMap,Ft),Ge.state.spotShadowMap.length>0&&Qt.setValue(N,"spotShadowMap",Ge.state.spotShadowMap,Ft),Ge.state.pointShadowMap.length>0&&Qt.setValue(N,"pointShadowMap",Ge.state.pointShadowMap,Ft)),B.isSkinnedMesh){Qt.setOptional(N,B,"bindMatrix"),Qt.setOptional(N,B,"bindMatrixInverse");let fe=B.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),Qt.setValue(N,"boneTexture",fe.boneTexture,Ft))}B.isBatchedMesh&&(Qt.setOptional(N,B,"batchingTexture"),Qt.setValue(N,"batchingTexture",B._matricesTexture,Ft),Qt.setOptional(N,B,"batchingIdTexture"),Qt.setValue(N,"batchingIdTexture",B._indirectTexture,Ft),Qt.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&Qt.setValue(N,"batchingColorTexture",B._colorsTexture,Ft));let an=W.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&$.update(B,W,Ne),(Hn||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,Qt.setValue(N,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(Ce.envMapIntensity.value=L.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=L1()),Hn){if(Qt.setValue(N,"toneMappingExposure",C.toneMappingExposure),bt.needsLights&&su(Ce,ai),ft&&F.fog===!0&&at.refreshFogUniforms(Ce,ft),at.refreshMaterialUniforms(Ce,F,dt,Tt,A.state.transmissionRenderTarget[v.id]),bt.needsLights&&bt.numLightProbeGrids>0){let fe=b,Te=0;for(let Tn of A.state.lightProbeGridArray)Tn.texture!==null&&(fe.textures[Te]=Tn.texture,fe.min[Te]=Tn.boundingBox.min,fe.max[Te]=Tn.boundingBox.max,fe.resolution[Te]=Tn.resolution,Te++);for(let Tn in fe)fe[Tn].length=Te;Ce.probesSH.value=fe.textures,Ce.probesMin.value=fe.min,Ce.probesMax.value=fe.max,Ce.probesResolution.value=fe.resolution}Ki.upload(N,Il(bt),Ce,Ft)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ki.upload(N,Il(bt),Ce,Ft),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Qt.setValue(N,"center",B.center),Qt.setValue(N,"modelViewMatrix",B.modelViewMatrix),Qt.setValue(N,"normalMatrix",B.normalMatrix),Qt.setValue(N,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){let fe=F.uniformsGroups;for(let Te=0,Tn=fe.length;Te<Tn;Te++){let Dl=fe[Te];At.update(Dl,Ne),At.bind(Dl,Ne)}}return Ne}function su(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function ru(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,L,W){let F=It.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),It.get(v.texture).__webglTexture=L,It.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:W,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let W=It.get(v);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,W=0){tt=v,X=L,G=W;let F=null,B=!1,ft=!1;if(v){let ht=It.get(v);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(N.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(v.viewport),vt.copy(v.scissor),Et=v.scissorTest,pt.viewport(et),pt.scissor(vt),pt.setScissorTest(Et),k=-1;return}else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(v);else if(ht.__hasExternalTextures)Ft.rebindTextures(v,It.get(v.texture).__webglTexture,It.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Bt=v.depthTexture;if(ht.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(v.width!==Bt.image.width||v.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(v)}}let _t=v.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let wt=It.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(wt[L])?F=wt[L][W]:F=wt[L],B=!0):v.samples>0&&Ft.useMultisampledRTT(v)===!1?F=It.get(v).__webglMultisampledFramebuffer:Array.isArray(wt)?F=wt[W]:F=wt,et.copy(v.viewport),vt.copy(v.scissor),Et=v.scissorTest}else et.copy(Ct).multiplyScalar(dt).floor(),vt.copy(qt).multiplyScalar(dt).floor(),Et=Ht;if(W!==0&&(F=H),pt.bindFramebuffer(N.FRAMEBUFFER,F)&&pt.drawBuffers(v,F),pt.viewport(et),pt.scissor(vt),pt.setScissorTest(Et),B){let ht=It.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ht.__webglTexture,W)}else if(ft){let ht=L;for(let _t=0;_t<v.textures.length;_t++){let wt=It.get(v.textures[_t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_t,wt.__webglTexture,W,ht)}}else if(v!==null&&W!==0){let ht=It.get(v.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,W)}k=-1};function Ll(v){let L=It.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=oe.textureFormatReadable(v.format),L.__typeReadable=oe.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,W,F,B,ft,Mt,ht=0){if(!(v&&v.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t){pt.bindFramebuffer(N.FRAMEBUFFER,_t);try{let wt=v.textures[ht],Bt=wt.format,Yt=wt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);let St=Ll(wt);if(St.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-F&&W>=0&&W<=v.height-B&&N.readPixels(L,W,F,B,st.convert(Bt),st.convert(Yt),ft)}finally{let wt=tt!==null?It.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(v,L,W,F,B,ft,Mt,ht=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t)if(L>=0&&L<=v.width-F&&W>=0&&W<=v.height-B){pt.bindFramebuffer(N.FRAMEBUFFER,_t);let wt=v.textures[ht],Bt=wt.format,Yt=wt.type;v.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);let St=Ll(wt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),N.readPixels(L,W,F,B,st.convert(Bt),st.convert(Yt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let ge=tt!==null?It.get(tt).__webglFramebuffer:null;pt.bindFramebuffer(N.FRAMEBUFFER,ge);let he=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qc(N,he,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Zt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Zt),N.deleteSync(he),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,W=0){let F=Math.pow(2,-W),B=Math.floor(v.image.width*F),ft=Math.floor(v.image.height*F),Mt=L!==null?L.x:0,ht=L!==null?L.y:0;Ft.setTexture2D(v,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Mt,ht,B,ft),pt.unbindTexture()},this.copyTextureToTexture=function(v,L,W=null,F=null,B=0,ft=0){let Mt,ht,_t,wt,Bt,Yt,St,Zt,ge,he=v.isCompressedTexture?v.mipmaps[ft]:v.image;if(W!==null)Mt=W.max.x-W.min.x,ht=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Bt=W.min.y,Yt=W.isBox3?W.min.z:0;else{let Qt=Math.pow(2,-B);Mt=Math.floor(he.width*Qt),ht=Math.floor(he.height*Qt),v.isDataArrayTexture?_t=he.depth:v.isData3DTexture?_t=Math.floor(he.depth*Qt):_t=1,wt=0,Bt=0,Yt=0}F!==null?(St=F.x,Zt=F.y,ge=F.z):(St=0,Zt=0,ge=0);let le=st.convert(L.format),De=st.convert(L.type),bt;L.isData3DTexture?(Ft.setTexture3D(L,0),bt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ft.setTexture2DArray(L,0),bt=N.TEXTURE_2D_ARRAY):(Ft.setTexture2D(L,0),bt=N.TEXTURE_2D),pt.activeTexture(N.TEXTURE0),pt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),pt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),pt.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Ge=pt.getParameter(N.UNPACK_ROW_LENGTH),te=pt.getParameter(N.UNPACK_IMAGE_HEIGHT),ri=pt.getParameter(N.UNPACK_SKIP_PIXELS),Ne=pt.getParameter(N.UNPACK_SKIP_ROWS),$s=pt.getParameter(N.UNPACK_SKIP_IMAGES);pt.pixelStorei(N.UNPACK_ROW_LENGTH,he.width),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he.height),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),pt.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);let Hn=v.isDataArrayTexture||v.isData3DTexture,ai=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let Qt=It.get(v),Ce=It.get(L),an=It.get(Qt.__renderTarget),fe=It.get(Ce.__renderTarget);pt.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Te=0;Te<_t;Te++)Hn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(v).__webglTexture,B,Yt+Te),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(L).__webglTexture,ft,ge+Te)),N.blitFramebuffer(wt,Bt,wt+Mt,Bt+ht,St,Zt,St+Mt,Zt+ht,N.DEPTH_BUFFER_BIT,N.NEAREST);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||It.has(v)){let Qt=It.get(v),Ce=It.get(L);pt.bindFramebuffer(N.READ_FRAMEBUFFER,R),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let an=0;an<_t;an++)Hn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,B,Yt+an):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,B),ai?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,ft,ge+an):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,ft),B!==0?N.blitFramebuffer(wt,Bt,wt+Mt,Bt+ht,St,Zt,St+Mt,Zt+ht,N.COLOR_BUFFER_BIT,N.NEAREST):ai?N.copyTexSubImage3D(bt,ft,St,Zt,ge+an,wt,Bt,Mt,ht):N.copyTexSubImage2D(bt,ft,St,Zt,wt,Bt,Mt,ht);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ai?v.isDataTexture||v.isData3DTexture?N.texSubImage3D(bt,ft,St,Zt,ge,Mt,ht,_t,le,De,he.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,ft,St,Zt,ge,Mt,ht,_t,le,he.data):N.texSubImage3D(bt,ft,St,Zt,ge,Mt,ht,_t,le,De,he):v.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,St,Zt,Mt,ht,le,De,he.data):v.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,St,Zt,he.width,he.height,le,he.data):N.texSubImage2D(N.TEXTURE_2D,ft,St,Zt,Mt,ht,le,De,he);pt.pixelStorei(N.UNPACK_ROW_LENGTH,Ge),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,te),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,ri),pt.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,$s),ft===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(bt),pt.unbindTexture()},this.initRenderTarget=function(v){It.get(v).__webglFramebuffer===void 0&&Ft.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ft.setTextureCube(v,0):v.isData3DTexture?Ft.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ft.setTexture2DArray(v,0):Ft.setTexture2D(v,0),pt.unbindTexture()},this.resetState=function(){X=0,G=0,tt=null,pt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var vi=Object.values(Nl),Ya={oak_wood_planks:[1,1,.26],oak_veneer_01:[1.16,.71,.38,-Math.PI/2],oak_veneer_05:[1.6,.93,.36],rough_linen:[1.22,1.22,.72],white_plaster_02:[1.56,1.56,.21],grey_plaster_03:[1.75,1.75,.34],smooth_concrete_floor:[.94,.94,.25]},qa=["oak_wood_planks","oak_veneer_01","oak_veneer_05","smooth_concrete_floor","rough_linen"],Ih=new Set(Object.keys(Ya)),D1=new ui;async function xl(i,t=!1,e=!1){let n="textures/"+i+(t?"-n":e?"-4k":"")+".webp",s=await D1.loadAsync(Bl(n));if(s.colorSpace=t?Qe:Re,s.wrapS=s.wrapT=Bi,s.anisotropy=e?8:4,i==="env")return s.mapping=Ji,s;if(Ih.has(i)){let[r,a,,o=0]=Ya[i];s.repeat.set(r,a),s.rotation=o}return s}function N1(i){i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(roughness + (texture2D(normalMap, vNormalMapUv).b - 0.51) * .34, .16, 1.);")}async function Ph(i,t){let e={},n={},s=[...new Set(vi.map(h=>h[3]).filter(Boolean)),"env","tree-a","tree-b","tree-top","sky-day","sky-dusk"];await Promise.all([...s.map(async h=>e[h]=await xl(h)),...Object.keys(Ya).map(async h=>n[h]=await xl(h,!0))]);let r=vi.map(([h,u,d,_,M,g,p],S)=>{let w=new Fn({color:"#"+h,roughness:u,metalness:d,vertexColors:!0,side:Le});return _&&(w.map=e[_],Ih.has(_)&&(w.normalMap=n[_],w.normalScale.setScalar(Ya[_][2]),w.color.multiplyScalar(1/.48),w.defines.USE_PACKED_NORMALMAP=1,w.onBeforeCompile=N1),["leaves","sprout","shrub"].includes(_)&&(w.alphaTest=.44,w.alphaToCoverage=!0),(_==="tuft"||_==="gravel")&&(w.bumpMap=e[_],w.bumpScale=_==="tuft"?.019:.032)),g&&w.emissive.set("#"+h),p<1&&(w.transparent=!0,w.opacity=p,w.depthWrite=!1,w.side=Mn,w.envMapIntensity=1.42),S===14&&(w.envMapIntensity=1.12),S===15&&(w.envMapIntensity=.27),S===13&&(w.opacity=.137,w.metalness=.94,w.envMapIntensity=1.7),w.shadowSide=Le,w}),a={},o=(h,u)=>r.forEach((d,_)=>{vi[_][3]===h&&(d.map=u,t(d,u))}),l=!1;async function c(){let h=document.getElementById("quality"),u=h.querySelector("span");h.disabled=!0;try{if(l){for(let d of qa)o(d,e[d]),a[d]?.dispose(),delete a[d];l=!1}else{for(let d of qa)u.textContent=qa.indexOf(d)+1+" / 5",a[d]=await xl(d,!1,!0),o(d,a[d]),i();l=!0}u.textContent="4K",h.setAttribute("aria-pressed",String(l)),h.title=l?"Pou\u017Ei\u0165 \xFAspornej\u0161ie text\xFAry":"Na\u010D\xEDta\u0165 detailn\xE9 4K text\xFAry"}catch(d){for(let _ of qa)o(_,e[_]),a[_]?.dispose(),delete a[_];u.textContent="Znova",console.warn("4K",d)}finally{h.disabled=!1,i()}}function f(h){r.forEach((u,d)=>{let _=vi[d][5];_&&(u.emissiveIntensity=_*(h?1.52:.81),h?u.emissive.setRGB(1,.51,.22):u.emissive.set("#"+vi[d][0]))})}return{mats:r,env:e.env,textures:e,quality:c,light:f}}var Lh={"1":[[0,738,1.13,1.23,.47,2.38,1.98,.51],[738,1440,1.17,1.41,3.26,1.54,2.17,3.45],[2178,1776,1.17,1.43,6.01,1.6,2.17,6.2],[3954,738,1.13,1.23,8.94,2.38,1.98,8.98],[4692,4956,2.22,.08,7.18,4.87,2.59,8.98],[9648,5634,3.51,.08,5.96,4.87,2.59,7.79],[15282,5664,3.51,.08,2.24,4.87,2.59,4.38],[20946,5334,2.22,.08,.46,4.87,2.59,2.27],[26280,6828,6.26,.08,.48,6.32,2.6,2.39],[33108,8364,6.26,-.01,2.1,8.05,2.6,4.28],[41472,864,7.73,.84,7.73,7.85,.99,7.93],[42336,2712,7.88,.87,7.75,8.51,1.9,9.96],[45048,1464,8.02,.83,4.87,10.58,1.15,6.86],[46512,10941,7.81,-.01,2.23,10.66,2.48,4.91],[57453,6915,8.31,-.11,.23,10.68,1.73,2.28],[64368,8304,10.62,-.11,.23,13.23,1.28,1.93],[72672,5718,10.72,.41,3.98,13.44,2.24,4.91],[78390,666,10.7,.41,4.83,11.93,.93,5.12],[79056,1350,13.39,.96,4.81,13.52,1.21,4.86],[80406,3201,16.86,.36,8.34,19.11,1.68,9.75],[83607,6015,18.84,.47,8.4,21.7,2.04,9.74],[89622,2700,19.21,1.04,6.36,19.26,1.15,6.63],[92322,60,22.01,.57,4.9,22.29,.63,5.13],[92382,2496,22.04,.08,8.35,24.68,2.6,8.57],[94878,5124,24.36,.08,8.35,25.89,2.6,8.4]],"2":[[0,648,3.53,1,5.96,3.7,1.08,6.01],[648,648,3.53,1,3.44,3.7,1.08,3.49],[1296,648,8.02,1.05,6.68,8.07,1.13,6.84],[1944,4704,13.24,.96,4.81,13.43,1.21,4.87],[6648,1344,13.4,.96,4.81,13.5,1.21,4.87],[7992,2700,19.2,1.05,6.37,19.24,1.14,6.62]],"3":[[0,426,1.17,1.27,.48,2.34,1.94,.51],[426,1920,1.17,.57,3.26,1.79,2.16,3.79],[2346,1164,1.28,.78,5.58,1.54,2.17,6.2],[3510,426,1.17,1.27,8.94,2.34,1.94,8.97],[3936,6,2.31,1.27,8.94,2.34,1.94,8.97],[3942,2736,2.69,.73,5.39,2.85,.88,5.55],[6678,216,3.79,1.19,3.83,3.82,1.9,4.34],[6894,2286,2.31,1.01,.48,4.87,1.94,2.03],[9180,174,6.3,1.01,7.5,6.39,2.1,7.55],[9354,2730,6.28,.84,7.51,7.88,2.1,7.94],[12084,4836,7.84,.8,7.68,9.12,1.67,9.87],[16920,1401,10.47,.41,4.87,10.68,1.02,5.13],[18321,9306,8.31,.44,2.68,10.64,1.73,4.91],[27627,6888,8.63,.14,1.51,9.76,1.79,1.81],[34515,672,10.71,.81,4.31,12.17,2.18,4.9],[35187,873,10.6,.41,4.87,10.78,.95,5.12],[36060,16824,16.87,-.01,7.61,19.12,1.7,9.86],[52884,2232,18.85,.24,8.4,21.66,2,9.4],[55116,1140,23.52,.57,4.94,23.72,.73,5.14],[56256,420,22.04,.24,8.4,22.51,.46,8.44],[56676,168,26.1,.79,5.92,26.27,.87,6.01]],"4":[[0,6966,1.3,1.32,.49,2.32,1.6,.52],[6966,2616,.68,1.42,3.26,1.48,2.13,3.45],[9582,3780,.68,.73,5.53,2.2,2.16,6.2],[13362,6888,1.18,1.31,8.93,2.21,1.6,8.96],[20250,1146,3.05,-.01,8.43,3.35,.23,8.73],[21396,2184,3.8,1.24,3.84,3.83,1.53,4.2],[23580,1356,2.28,-.01,.49,3.35,1.57,1.1],[24936,5226,5.73,.08,.48,6.28,2.6,2.32],[30162,4470,5.73,.08,2.09,6.28,2.6,3.73],[34632,1116,7.76,.6,7.75,7.9,.81,7.92],[35748,1632,7.82,.6,7.75,8.5,1.9,9.78],[37380,336,10.6,-.01,3.88,10.63,.96,4.38],[37716,6888,8.92,.14,1.51,9.76,1.79,1.81],[44604,1140,12.77,1.28,1.58,13.02,1.49,1.83],[45744,6216,10.6,-.01,3.88,13.24,1.7,4.38],[51960,8352,13,.77,8.33,13.1,.98,8.43],[60312,186,13.69,-.05,.99,17.69,-.01,4.39],[60498,78,13.69,-.05,.99,17.69,-.01,4.39],[60576,102,13.69,-.05,.99,21.66,-.01,4.39],[60678,1368,13.69,-.05,.99,21.66,.83,4.39],[62046,585,18.89,.57,6.86,19.03,.74,7],[62631,588,18.85,.61,8.99,19.11,1.63,9.62],[63219,8304,18.85,.61,8.87,21.53,1.67,9.65],[71523,459,18.94,.57,6.86,19.05,.74,7],[71982,252,17.66,-.05,.99,21.66,-.01,4.39],[72234,114,17.66,-.05,.99,21.66,-.01,4.39],[72348,1848,24.06,.08,8.38,24.99,2.6,8.96],[74196,4008,24.07,.08,8.38,25.88,2.6,8.96]],"5":[[0,528,1.4,.52,3.26,1.79,1.71,3.79],[528,444,1.34,.73,5.58,1.49,2.17,6.2],[972,498,4.87,-.01,7.47,5.4,.11,8.96],[1470,534,4.87,-.01,6.01,5.4,.11,8.96],[2004,417,4.87,-.01,1.95,5.4,.11,3.44],[2421,615,4.87,-.01,.48,5.4,.11,3.43],[3036,2337,4.88,-.01,.48,6.25,.11,3.71],[5373,1815,4.88,-.01,1.95,6.25,.11,3.71],[7188,1518,4.88,-.01,6.01,6.28,.11,8.96],[8706,17874,4.88,-.05,6.69,6.45,.4,10.11],[26580,15768,8.18,.08,7.14,10.77,2.46,10],[42348,2970,8.76,.08,6.53,8.82,2.46,7.74],[45318,204,11.58,.41,3.97,12.16,1.03,4.87],[45522,1164,10.8,-.01,4.84,11.92,.88,7.56],[46686,16386,10.47,-.01,7.41,13.19,.95,9.45],[63072,15552,17.66,-.04,1.34,18.18,.33,1.85],[78624,3642,16.86,.13,7.87,19.11,.63,9.4],[82266,510,18.85,.57,9,19.11,.63,9.4],[82776,16320,20.82,-.05,3.61,21.26,.44,4.04],[99096,492,24.08,-.01,8.41,24.55,.11,8.93],[99588,2562,24.08,-.01,6.96,26.49,.11,8.94],[102150,714,25.94,-.01,5.92,26.49,.93,7.6]],"6":[[0,168,-.57,2.46,9.27,-.44,2.8,9.4],[168,270,.09,2.35,-.57,.21,2.8,-.25],[438,1038,.09,-.23,-.54,.21,2.57,-.01],[1476,612,.81,1.05,3.58,2.26,1.43,4.23],[2088,1140,-.54,-.23,9.27,0,2.8,9.4],[3228,2256,7.35,.19,1.73,7.45,.66,2.2],[5484,2256,7.35,.19,2.33,7.45,.66,2.81],[7740,924,6.38,2.2,8.93,6.52,2.45,9.07],[8664,16968,8.51,-.23,.19,10.61,2.8,.32],[25632,924,12.27,2.2,10.44,12.41,2.45,10.57],[26556,924,15.56,2.2,10.44,15.7,2.45,10.57],[27480,1506,13.68,-.04,2.92,16.25,1.84,4.12],[28986,2220,13.68,-.23,1.09,14.27,2.8,1.92],[31206,2262,16.11,-.04,2.88,16.63,.71,3.42],[33468,1308,19.71,-.23,10.25,20.27,2.8,10.38],[34776,924,21.18,2.2,9.43,21.32,2.45,9.57],[35700,924,19.97,2.2,4.26,20.11,2.45,4.39],[36624,1080,22,.86,4.81,23.52,1.75,4.91],[37704,1044,22,.86,4.87,24.2,1.75,5.54],[38748,1038,27.01,-.23,9.17,27.54,2.57,9.29],[39786,168,25.1,1.46,4.8,25.88,1.51,4.97],[39954,1392,25.11,-.23,3.8,26.83,2.8,4.96],[41346,270,27.25,2.35,9.17,27.57,2.8,9.29]],"7":[[0,4512,.08,.1,-.14,2.21,1.91,.53],[4512,4218,.82,-.01,2.36,2.46,2.14,4.09],[8730,3780,.54,-.01,5.59,1.77,1.27,7.09],[12510,5424,-.14,.1,8.92,2.07,1.91,9.64],[17934,1584,4.64,.86,7.8,4.84,1.72,9.64],[19518,2628,2.49,.73,5.59,4.84,1.3,6.65],[22146,4326,2.17,-.01,2.28,4.84,2.15,4.52],[26472,672,4.78,.86,1.01,4.84,1.3,1.13],[27144,1344,6.29,.86,.97,6.34,1.3,2.17],[28488,672,6.29,.86,3.12,6.34,1.3,3.24],[29160,1800,5.95,1.03,9.42,6.08,1.39,9.52],[30960,912,8.17,1.54,10.42,8.29,1.72,10.64],[31872,7932,8.21,-.01,7.38,10.73,1.6,9.99],[39804,1290,8.21,-.01,6.52,8.87,1.6,7.7],[41094,10509,8.21,-.01,2.23,8.57,1.77,4.25],[51603,3159,8.21,-.01,.18,10.46,1.91,2.28],[54762,1620,10.79,1.06,1.92,13.05,1.1,1.99],[56382,2052,11.66,1.4,4.29,11.76,1.93,4.33],[58434,444,12.27,-.01,6.97,13.44,.44,7.58],[58878,13875,10.49,-.01,7.48,13.47,.75,9.99],[72753,912,11.82,1.54,10.42,11.93,1.72,10.64],[73665,912,15.77,1.54,10.42,15.88,1.72,10.64],[74577,23001,13.39,-.01,7.48,16.39,.75,9.84],[97578,102,13.4,-.01,7.47,13.86,.44,7.58],[97680,768,15.53,-.04,2.32,16.15,.41,3.97],[98448,408,13.7,.1,1.08,13.84,1.91,1.22],[98856,768,16.57,-.04,2.32,17.19,.41,3.97],[99624,2007,16.78,.02,6.64,19,.9,7.72],[101631,22152,15.88,-.01,7.37,19.01,1.61,9.87],[123783,1320,19.18,.1,10.25,19.84,1.91,10.64],[125103,8034,18.95,.8,6.99,21.4,1.83,9.88],[133137,7443,18.96,.57,6.63,19.14,1.77,7.83],[140580,1884,22,.57,4.89,24.53,2.14,5.53],[142464,7596,22.09,.49,8.32,24.13,1.72,9.64],[150060,1992,25.21,.1,8.32,27.14,1.91,9.64],[152052,2058,24.93,.74,4.82,26.45,2.15,6.35],[154110,618,24.93,-.01,4.23,26.84,2.15,4.87]],"8":[[0,336,1.59,.68,3.67,1.77,.75,3.77],[336,168,1.42,.89,5.56,1.46,.95,5.65],[504,348,7.38,.7,1.72,7.43,.79,2.01],[852,348,7.38,.7,2.32,7.43,.79,2.61],[1200,7812,8.18,.08,7.42,10.72,2.46,10.01],[9012,5328,8.18,.08,6.52,8.83,2.46,7.75],[14340,648,12.24,.45,4.74,13.15,1.23,4.96],[14988,1176,12.24,.45,4.74,13.15,1.23,5.27],[16164,1248,10.52,.08,9.42,11.62,.84,10.01],[17412,1065,18.8,.13,6.47,19.2,.65,8.25],[18477,2409,16.95,.13,6.48,19.2,1.68,9.99],[20886,2049,18.83,.13,6.48,19.2,1.68,9.99],[22935,753,18.83,.13,6.47,19.2,.58,8.25],[23688,336,26.12,.9,5.9,26.25,.97,5.99]],"9":[[0,612,.78,.76,5.51,1.77,1.07,5.69],[612,276,2.48,.76,5.51,2.56,.79,5.59],[888,2580,7.31,.2,1.74,7.43,.82,2.21],[3468,2580,7.31,.2,2.34,7.43,.82,2.81],[6048,3276,8.46,.86,7.59,8.85,1.67,9.34],[9324,2592,8.79,1,6.8,8.85,1.89,7.28],[11916,612,26.1,.77,5.16,26.41,1.07,6.36]],"10":[[0,336,6.31,.86,6.69,6.37,1.3,6.73],[336,336,6.31,.86,7.89,6.37,1.3,7.93],[672,432,18.93,1.09,8.94,18.97,1.53,9.24],[1104,552,19.8,.47,8.51,20.05,.74,8.77],[1656,552,22.15,.47,8.51,22.4,.74,8.77],[2208,336,25.85,.86,8.47,25.91,1.3,8.51],[2544,672,25.85,.86,7.39,25.91,1.3,7.51]],"12":[[0,432,.84,.02,2.96,2.3,.8,4.4],[432,1008,.81,.75,5.63,1.24,1.04,6.49],[1440,1188,7.42,1.27,3.01,7.47,1.49,4.15],[2628,10248,8.28,.85,7.83,10.18,.89,9.85],[12876,7152,8.81,1.02,7.36,8.84,1.64,7.52],[20028,390,13.36,2.6,4.92,13.39,2.65,4.99],[20418,336,13.36,2.6,4.92,19.13,2.65,4.99],[20754,324,13.36,2.6,4.92,19.13,2.65,4.99],[21078,402,18.74,2.6,4.92,19.13,2.65,4.99],[21480,108,24.16,.02,4.96,24.23,.05,5.79],[21588,648,26.36,.94,5.19,26.4,1.04,5.37]],"14":[[0,2742,1.37,1.21,5.74,2.39,1.94,5.79],[2742,1626,2.22,1.21,5.74,2.88,1.94,5.79],[4368,1374,7.99,.35,7.11,8.05,2.23,8.01],[5742,1278,7.99,.35,7.1,8.05,2.23,8],[7020,1188,24.16,.18,6.93,24.84,2.18,6.99],[8208,3024,24.17,.18,5.94,26.51,2.18,6.99]],"15":[[0,66,.85,.77,3.17,1.23,1.01,3.23],[66,72,.85,.77,6.22,1.23,1.01,6.28],[138,1968,7.33,.24,1.78,7.38,.61,2.15],[2106,1968,7.33,.24,2.38,7.38,.61,2.75],[4074,1056,8.79,.65,7.43,8.84,1.69,7.69],[5130,1560,8.79,.65,7.18,8.84,1.69,7.68],[6690,696,12.29,.5,5.24,13.11,1.17,5.28],[7386,1236,19.05,.81,6.99,19.09,1.76,8.65],[8622,612,19.05,.81,6.99,19.09,1.76,7.63],[9234,612,22.01,.88,4.88,23.5,1.73,4.92]],"17":[[0,4260,.44,-.01,3.17,2.11,.88,4.31],[4260,7677,.69,.13,5.16,2.34,.89,6.28],[11937,51,4.77,1.93,7.51,4.85,2.1,7.55],[11988,2778,2.25,.73,5.35,4.87,2.1,7.55],[14766,4968,7.38,-.01,.74,8.02,2.11,2.27],[19734,1431,7.4,-.01,2.23,8.02,.88,2.88],[21165,87,6.3,1.43,7.5,6.39,1.6,7.55],[21252,1053,6.28,1.43,7.51,6.41,1.6,7.64],[22305,1140,8.57,.85,9.16,8.68,.96,9.27],[23445,909,7.85,-.01,2.23,8.04,.88,2.88],[24354,2484,7.78,-.01,.77,8.04,2.11,2.27],[26838,2736,11.98,1.28,1.58,12.25,1.54,1.86],[29574,1140,25.81,1.43,8.13,25.94,1.6,8.27],[30714,6297,25.84,.13,5.07,26.48,.9,6.52]],"18":[[0,1404,8.18,1.46,9.41,8.58,2.05,10],[1404,1608,10.79,-.01,7.38,13.54,.93,7.67],[3012,3369,10.79,.71,7.39,13.54,.93,9.42],[6381,531,13.34,.71,7.39,13.55,.79,9.42],[6912,192,13.34,.71,7.38,13.55,.79,7.67],[7104,792,16.6,.38,7.28,17.36,.45,7.61],[7896,3972,16.57,.32,7.45,17.55,.45,8.92]],"19":[[0,4008,.46,-.02,2.82,1.82,1.91,3.48],[4008,5268,.46,-.02,5.32,2.89,1.91,6.63],[9276,840,4.74,.98,7.18,4.92,2.43,7.79],[10116,1836,1.37,.24,5.32,4.92,2.43,7.79],[11952,504,4.74,.98,2.23,4.92,2.43,2.27],[12456,1224,4.74,.98,1.65,4.92,2.43,2.26],[13680,330,7.36,.86,1.64,8.06,.93,2.89],[14010,324,7.36,.86,1.64,8.06,.93,2.9],[14334,1218,6.23,.39,7.03,8.04,2.43,8.08],[15552,1266,6.23,.39,7.04,8.04,2.43,8.09],[16818,14958,7.7,-.01,7.04,8.83,2.47,9.44],[31776,2625,7.7,-.01,4.62,10.94,2.47,8.08],[34401,6012,7.7,-.01,1.64,10.72,1.74,5.23],[40413,1809,7.7,.3,1.64,8.49,1.74,2.89],[42222,1365,10.22,-.01,4.61,13.24,.4,5.23],[43587,2673,10.22,-.01,4.62,13.24,.4,5.25],[46260,756,18.8,.13,6.47,18.86,.57,7.89],[47016,1260,18.8,.13,7.18,18.86,.57,9.98],[48276,8514,19.51,-.01,8.93,22.01,2.37,9],[56790,2040,23.26,0,5.97,23.81,.37,7.16],[58830,2406,21.58,-.01,8.93,22.43,2.37,9],[61236,1728,25.8,.98,7.94,25.99,2.43,8.46],[62964,2400,25.82,.22,5.82,26.56,.77,6.8]],"20":[[0,3810,.54,-.01,.44,2.58,1.99,1.38],[3810,3810,.54,-.01,8.09,2.58,1.99,9.01],[7620,3048,2.05,-.01,7.47,5.42,2.59,9.01],[10668,6378,2.7,.08,5.4,5.42,2.59,8.97],[17046,2538,3.75,.08,1.95,5.42,2.59,4.39],[19584,3516,2.05,-.01,.44,5.42,2.59,3.45],[23100,2814,4.85,.08,.47,5.43,2.59,3.45],[25914,1962,4.85,.08,1.95,5.43,2.59,3.45],[27876,5238,4.85,.08,5.99,6.31,2.59,8.97],[33114,26418,4.85,.08,6.67,6.36,2.59,10.02],[59532,22518,8.18,.85,8.76,9.33,2.05,10],[82050,4140,12,1.47,1.6,12.23,1.53,1.84],[86190,972,11.38,.47,4.31,12.25,2.25,4.89],[87162,780,11.56,.47,4.83,13.03,.64,5.31],[87942,13998,11,.9,7.76,11.39,1.02,8.15],[101940,21024,14.21,.49,9.23,14.73,1.58,9.72],[122964,2268,18.83,.89,6.55,19,1.17,6.94],[125232,14355,16.87,.43,7.57,19,1.61,9.84],[139587,7650,18.96,-.01,6.92,21.93,2.05,9.87],[147237,6813,18.96,-.01,6.49,21.93,1.2,7.92],[154050,21024,20.82,.31,3.65,21.17,1.08,3.94],[175074,405,21.49,-.01,6.9,21.95,.23,7.92],[175479,723,21.49,-.01,6.92,21.95,.23,8.9],[176202,4008,25.91,.08,6.95,26.51,2.6,8.96],[180210,2040,25.91,.08,6.94,26.51,2.6,7.96]],"21":[[0,540,18.9,.99,8.88,19.08,1.46,10],[540,10992,18.9,-.01,8.59,19.23,2.65,10],[11532,14592,22.42,-.01,8.91,23.25,2.37,9]],"22":[[0,2646,6.28,.08,6.66,6.34,2.58,7.88],[2646,2754,6.28,.08,7.26,6.34,2.58,8.48],[5400,11106,8.19,-.01,1.46,10.63,2.49,4.38],[16506,11808,8.19,-.01,1.45,11.69,2.49,3.06],[28314,6306,10.1,0,1.45,13.25,1.31,1.96],[34620,1716,10.6,.93,3.87,13.24,1,4.38],[36336,681,15.94,.67,2.76,16.25,.75,3.54],[37017,1299,16.1,.67,2.73,16.78,.75,3.57],[38316,1248,19.68,.02,8.41,20.17,.5,8.87],[39564,114,21.74,.14,4.82,21.78,.59,5.18],[39678,54,21.74,.14,4.81,21.78,.59,4.93],[39732,780,21.75,.14,4.81,23.86,.59,4.96],[40512,1308,21.75,.14,4.82,23.86,.59,5.18],[41820,1248,22.03,.02,8.41,22.52,.5,8.87],[43068,4416,25.88,.08,7.44,25.94,2.6,8.96],[47484,2640,25.88,.08,6.94,25.94,2.6,7.62]],"31":[[0,2232,.47,-.01,3.63,2.33,.57,4.51],[2232,2418,.56,-.01,5.3,2.91,1.19,5.84],[4650,414,1.35,.69,5.3,2.92,.76,5.84],[5064,786,2.12,-.01,3.63,3.56,.05,4.51],[5850,3612,5.43,-.32,8.94,7.77,-.01,10.46],[9462,3492,5.89,-.32,10.06,7.86,-.01,10.78],[12954,210,10.21,.37,4.61,10.99,.43,5.24],[13164,9765,8.31,.14,2.23,10.99,1.73,5.23],[22929,6381,8.31,.53,1.82,8.49,1.73,2.28],[29310,2994,10.22,.37,4.61,13.24,2.65,5.26],[32304,3426,10.22,.37,4.61,13.24,2.65,5.26],[35730,1788,19.14,.63,6.83,19.2,1.95,8.8],[37518,1044,19.14,.63,6.82,19.2,1.95,7.83],[38562,96,24.05,-.01,4.82,24.97,.05,4.99],[38658,480,24.05,-.01,4.83,24.97,.05,5.93],[39138,2304,24.05,-.01,4.83,26.56,1.19,5.93],[41442,96,24.05,-.01,4.82,24.97,.05,4.99]],"32":[[0,1056,9.7,-.29,.14,10.62,-.07,.81],[1056,5043,13.68,-.3,2.2,17.69,-.01,4.39],[6099,3363,13.68,-.3,.99,17.69,-.01,2.7],[9462,3462,15.68,-.3,.99,19.67,-.01,2.39],[12924,5142,15.68,-.3,2.15,19.67,-.01,4.39],[18066,5439,17.66,-.3,2.15,21.66,-.01,4.39],[23505,3639,17.66,-.3,.99,21.66,-.01,2.7]],"33":[[0,1728,8.18,.85,7.72,8.82,1.49,10.01],[1728,9558,19.11,-.01,6.84,19.26,2.65,9.99],[11286,4554,19.11,-.01,6.45,19.26,2.65,7.83]],"34":[[0,102,4.77,1.01,7.51,4.85,1.6,7.55],[102,2178,4.74,1.01,7.42,4.87,1.6,7.55],[2280,1140,4.74,1.93,1.89,4.87,2.1,2.03],[3420,3462,8.18,.8,7.71,11.61,.9,10.01],[6882,690,10.2,.8,9.37,11.62,.87,10.01],[7572,372,18.83,.55,6.47,19.19,.6,8.25],[7944,780,18.83,.55,6.48,19.19,.6,9.99],[8724,3114,18.83,0,6.48,19.23,2.64,9.99],[11838,414,18.83,.55,6.47,19.2,.6,8.25],[12252,2280,25.81,1.01,8.13,25.94,2.1,8.27]],"35":[[0,501,1.79,-.01,1.25,2.83,.03,2.63],[501,231,1.79,-.01,2.18,2.83,.03,2.64],[732,390,1.79,-.01,6.78,2.83,.03,8.16],[1122,342,1.79,-.01,6.78,2.83,.03,8.16],[1464,900,1.79,-.01,6.78,3.84,.03,8.16],[2364,1044,1.79,-.01,6.78,3.84,.03,8.16],[3408,597,1.79,-.01,2.18,3.84,.03,2.64],[4005,1347,1.79,-.01,1.25,3.84,.03,2.63],[5352,3201,14.6,-.01,6.61,16.4,.04,9.81],[8553,1467,14.6,-.01,6.6,16.4,.04,8.22],[10020,1809,14.61,-.01,6.6,18.17,.04,8.22],[11829,4023,14.61,-.01,6.61,18.17,.04,9.81],[15852,3162,19.77,-.01,6.72,22.43,.03,8.93],[19014,2004,19.77,-.01,6.71,22.43,.03,8.93],[21018,798,21.09,-.01,6.71,22.44,.03,8.93],[21816,1188,21.09,-.01,6.72,22.44,.03,8.93]],"36":[[0,6903,.49,-.01,.5,2.61,2.74,1.64],[6903,11130,.49,-.01,2.87,1.52,2.74,3.77],[18033,4023,.49,-.01,5.83,.65,2.74,6.49],[22056,6210,.49,-.01,7.72,2.61,2.74,8.97],[28266,816,2.07,.14,8.03,2.65,.38,8.97],[29082,816,2.07,.14,.5,2.65,.38,1.44],[29898,11712,12.82,-.01,4.91,13.44,2.66,7.53],[41610,14961,12.2,.38,7.5,13.44,.9,9.88],[56571,60927,13.4,.01,7.49,18.11,.87,9.88],[117498,9936,13.4,-.01,4.9,18.11,2.66,7.57],[127434,2349,14.67,-.01,4.92,19,2.66,6.71],[129783,39810,14.67,.01,8.83,18.11,.86,9.88],[169593,12756,20.18,.14,7.39,21.97,.86,8.95],[182349,8397,18.96,-.01,4.87,21.97,2.73,7.92],[190746,3969,21.72,0,4.88,23.84,2.73,7.92],[194715,972,21.72,.14,7.39,22.01,.38,8.95],[195687,10644,25.47,.74,4.92,26.17,1.51,6.73]],"37":[[0,52602,14.94,.27,7.5,16.22,1.03,9.74],[52602,16074,14.81,0,6.59,15.96,.54,7.57],[68676,30204,16.19,.27,8.82,17.83,1.03,9.74]],"38":[[0,18270,.61,.26,.46,2.39,.81,1.47],[18270,7800,.86,.89,3.7,1.2,1.43,3.77],[26070,18369,.61,.26,7.99,2.39,.81,9],[44439,4545,2.23,.12,7.99,2.63,.64,9],[48984,4548,2.23,.12,.46,2.63,.64,1.47],[53532,864,7.69,.82,7.73,7.88,.98,7.95],[54396,576,7.85,.8,7.76,7.97,1.01,7.96],[54972,864,10.41,.83,4.93,10.6,1.01,5.16],[55836,96,10.71,.8,4.85,10.78,.86,4.91],[55932,624,10.64,.79,4.87,10.8,.95,5.11],[56556,24,18.93,.92,6.86,18.98,.97,6.9],[56580,15495,20.13,.27,7.42,21.83,.81,8.84],[72075,7719,20.13,.13,6.87,21.83,.65,7.88],[79794,1656,21.68,.13,6.87,22.07,.64,7.88],[81450,2850,21.68,.27,7.18,22.07,.8,8.83],[84300,7800,25.15,.96,4.92,25.49,1.51,4.98]],"39":[[0,2400,.5,0,.48,.65,1.13,1.45],[2400,4512,.79,.38,2.29,1.29,.87,2.84],[6912,4512,.79,.38,6.61,1.29,.87,7.16],[11424,2400,.5,0,8.01,.65,1.13,8.98],[13824,3672,11.7,1.61,4.3,12.11,2.03,4.34],[17496,10938,11.4,.38,7.62,13.44,.94,9.36],[28434,14136,13.39,.38,8,15.52,.87,8.65],[42570,19638,17.26,.28,8.19,18.8,.99,9.37],[62208,13452,20.13,0,7.51,21.98,1.13,8.95],[75660,11268,20.13,.32,7.06,21.78,.7,7.55],[86928,2247,21.75,.32,7.06,22.07,.69,7.55],[89175,1227,21.73,0,7.51,22.05,1.13,8.95]],"40":[[0,1401,12.23,.38,7.44,12.75,.86,7.57],[1401,3198,12.2,.38,7.49,13.44,.87,9.31],[4599,47577,13.39,.08,8.71,16.22,.94,9.38],[52176,9024,15.48,.35,2.27,16.15,.84,4.03],[61200,9024,16.57,.35,2.27,17.24,.84,4.03],[70224,54360,16.18,.08,8.74,17.24,.99,9.38],[124584,5244,19.71,.47,8.4,20.96,1.88,8.91],[129828,1080,23.27,.46,6.84,23.8,.67,7.1],[130908,924,22.04,.47,8.4,22.31,.52,8.57]],"41":[[0,4512,1.9,1.54,.48,2.18,1.82,.52],[4512,4530,2.02,1.54,8.93,2.3,1.83,8.97],[9042,888,6.75,-.04,9.02,7.65,0,9.55],[9930,5904,8.63,.52,1.51,9.76,1.52,1.81],[15834,9714,15.69,.48,9.1,16.11,.86,9.38],[25548,4632,21.35,1.6,8.88,21.62,1.88,8.91]],"42":[[0,1440,1.23,1.42,6.01,1.6,2.15,6.2],[1440,18366,.92,.32,7.99,2.32,1.82,9],[19806,3273,2.28,.32,7.99,2.44,.69,9]],"43":[[0,17994,.92,.32,.46,2.32,1.82,1.47],[17994,1044,1.23,1.43,3.26,1.6,2.14,3.45],[19038,3672,3.79,1.47,4,3.83,1.77,4.3],[22710,3273,2.28,.32,.46,2.44,.69,1.47]],"47":[[0,1656,.54,.83,3.18,.69,1.04,3.4],[1656,1656,1.36,.83,6.14,1.5,1.03,6.28],[3312,2052,2.93,.17,8.1,3.52,.9,8.95],[5364,2268,2.74,.17,.65,3.52,.95,1.22],[7632,1764,12.76,1.44,1.58,13.17,1.88,1.92],[9396,1872,16.28,.78,3.04,16.46,.93,3.19],[11268,1518,18.87,.67,9.54,19.01,.86,9.71],[12786,138,18.95,.67,9.54,19.02,.86,9.7],[12924,1548,23.48,.68,4.88,23.71,.95,5.13]],"48":[[0,216,.63,.92,3.13,.74,1,3.26],[216,216,1.4,.96,6.1,1.48,1.04,6.18],[432,324,2.7,.52,8.36,3.74,1.01,8.72],[756,10182,2.69,.83,5.38,2.84,.96,5.55],[10938,432,2.87,.47,.44,3.74,.8,.99],[11370,20364,8.93,.95,9.67,9.33,1.15,9.89],[31734,10506,11.96,1.48,1.57,13.12,1.91,1.86],[42240,312,18.92,.76,9.67,19,1.67,9.81],[42552,10194,18.95,.77,9.67,19.14,1.72,9.9],[52746,108,23.63,.9,5.06,23.7,.96,5.14]],"49":[[0,324,.5,.94,3.14,.72,1.02,3.29],[324,324,1.39,.91,6.12,1.52,1,6.33],[648,324,2.75,.44,8.1,3.15,1.07,8.59],[972,108,3.32,.51,1.03,3.57,.69,1.22],[1080,339,7.72,.77,7.71,7.91,.97,7.93],[1419,141,7.82,.77,7.77,7.96,1.01,7.92],[1560,336,10.42,.66,4.77,10.76,1.01,5.13],[1896,33,10.52,.66,4.77,10.62,1.01,5],[1929,324,12.76,1.66,1.39,13.01,1.91,2.01],[2253,9,10.72,.83,4.87,10.75,.86,4.91],[2262,102,10.57,.66,4.87,10.77,.93,5.1],[2364,324,16.28,.86,3.05,16.46,.92,3.19],[2688,108,18.85,.74,9.54,18.94,.82,9.64],[2796,540,23.53,.8,4.88,23.83,.97,5.14]],"50":[[0,432,.51,.91,3.2,.75,1.03,3.37],[432,432,1.32,.89,6.15,1.56,1.05,6.27],[864,324,3.02,.23,8.53,3.84,.81,8.99],[1188,540,2.97,.42,.59,3.75,.88,1.52],[1728,108,12.97,1.77,1.64,13.09,1.83,1.73],[1836,324,16.28,.84,3.11,16.4,.91,3.21],[2160,108,18.91,.78,9.67,18.97,.84,9.74],[2268,132,18.99,.82,9.62,19.1,1.75,9.7],[2400,216,23.5,.84,5.04,23.62,.92,5.2]],"51":[[0,108,.63,.95,3.26,.69,1,3.33],[108,324,1.42,.93,6.14,1.55,1.06,6.33],[432,540,2.62,.39,8.28,3.58,.96,8.94],[972,216,3.24,.55,.92,3.55,.81,1.28],[1188,324,12.63,1.65,1.43,13.01,1.85,1.85],[1512,216,16.31,.86,3.12,16.43,.92,3.23],[1728,216,18.87,.74,9.65,18.95,.86,9.75],[1944,108,18.98,.83,9.56,19.06,.89,9.64],[2052,432,23.47,.82,4.92,23.74,.96,5.13]],"52":[[0,324,.53,.89,3.15,.66,1.05,3.37],[324,108,1.34,.99,6.15,1.42,1.04,6.2],[432,108,3.32,.86,8.54,3.52,.97,8.66],[540,108,2.87,.5,1.09,3.11,.69,1.4],[648,216,12.66,1.56,1.42,12.86,1.96,1.86],[864,324,16.32,.84,3.07,16.43,.94,3.23],[1188,318,18.85,.79,9.58,19,.88,9.73],[1506,114,18.96,.77,9.6,19.03,.84,9.73],[1620,216,23.52,.82,5.05,23.68,.93,5.24]],"53":[[0,276,.56,.83,3.17,.7,.87,3.32],[276,276,1.38,.83,6.13,1.52,.87,6.28],[552,276,3.06,.17,8.44,3.34,.21,8.71],[828,276,3.06,.17,.81,3.34,.21,1.08],[1104,276,12.78,1.43,1.59,13.01,1.47,1.82],[1380,276,16.3,.78,3.08,16.43,.82,3.21],[1656,180,18.87,.66,9.58,19.04,.7,9.74],[1836,96,18.92,.66,9.58,19.04,.7,9.74],[1932,276,23.53,.67,4.95,23.71,.72,5.13]],"60":[[0,2388,1.36,1.2,5.76,2.45,1.95,5.82],[2388,1332,2.16,1.2,5.76,2.9,1.95,5.82],[3720,108,8.51,1.45,7.72,8.55,1.49,9.43],[3828,72,8.8,1.03,7.39,8.83,1.65,7.48],[3900,180,19.16,.66,6.84,23.05,2.35,8.95],[4080,162,19.16,.66,6.84,19.2,1.92,8.79],[4242,18,19.61,2.31,8.9,23.05,2.35,8.95],[4260,1716,26.48,1.2,5.92,26.54,1.98,6.7]],"61":[[0,648,6.39,2.2,8.94,6.51,2.45,9.06],[648,648,12.29,2.2,10.45,12.4,2.45,10.56],[1296,648,15.57,2.2,10.45,15.69,2.45,10.56],[1944,84,18.16,1.39,8.74,18.32,1.43,8.91],[2028,23208,19.8,.63,8.51,21.3,2.45,9.55],[25236,648,19.98,2.2,4.27,20.1,2.45,4.38],[25884,22560,22.15,.63,8.51,22.4,.88,8.76]],"62":[[0,12300,13.52,-.01,4.86,14.37,2.65,4.99],[12300,5700,13.6,-.01,4.85,14.36,2.65,4.92],[18e3,3687,17.96,-.01,4.84,18.94,2.65,4.93],[21687,17697,17.86,-.01,4.85,18.96,2.65,5.01]],"63":[[0,80112,5.96,.41,9.64,6.46,1.04,10.09],[80112,80112,14.09,.7,9.1,14.91,1.67,9.86],[160224,80112,20.73,.46,3.53,21.27,1.14,4.02]],"64":[[0,32076,17.6,.17,1.16,18.24,.84,1.97],[32076,32076,17.93,.22,9.24,18.83,.96,9.94]],"67":[[0,18474,7.55,.9,2.16,7.87,1.05,2.28],[18474,48354,7.54,.9,2.22,7.87,1.05,2.58],[66828,66828,8.31,1.54,3.54,8.58,1.67,3.88],[133656,51579,24.1,-.01,7.92,24.63,.16,8.43],[185235,15249,24.48,-.01,8.03,24.67,.16,8.42]],"68":[[0,69,22.79,.68,4.87,22.9,.82,4.91],[69,8199,22.71,.57,4.87,22.97,.91,5.12]],"100":[[0,5091,-.01,2.74,-.01,2.58,2.91,2.33],[5091,4569,-.01,2.74,2.15,2.58,2.91,5],[9660,4509,-.01,2.74,4.78,2.33,2.91,7.64],[14169,3879,-.01,2.74,7.42,2.55,2.91,9.46],[18048,4659,2.09,2.74,7.42,5.18,2.91,9.46],[22707,4800,2.3,2.74,4.78,5.08,2.91,7.64],[27507,5388,2.09,2.74,2.15,5.15,2.91,4.99],[32895,6639,2.11,2.74,-.01,5.33,2.91,2.33],[39534,6492,5.02,2.74,-.01,8.15,2.91,2.33],[46026,5316,5.02,2.74,2.15,8.15,2.91,5],[51342,4902,5.05,2.74,4.78,7.93,2.91,7.61],[56244,7857,4.96,2.51,7.45,8.03,2.91,10.28],[64101,1455,5.43,2.51,10.06,7.95,2.91,10.46],[65556,996,7.74,2.74,10.06,10.75,2.91,10.46],[66552,12201,7.58,2.62,7.4,10.98,2.91,10.31],[78753,8850,7.79,2.62,4.61,10.77,2.91,9.49],[87603,6594,7.58,2.62,2.15,10.98,2.91,5.37],[94197,3303,7.69,2.74,-.01,10.72,2.91,2.33],[97500,2412,10.26,2.74,.99,13.71,2.91,2.33],[99912,6567,10.11,2.62,2.15,13.71,2.91,5.37],[106479,6654,10.53,2.62,4.61,13.51,2.91,7.64],[113133,11553,8.19,2.62,7.42,13.78,2.91,10.28],[124686,1080,10.54,2.74,10.06,13.74,2.91,10.46],[125766,990,13.34,2.74,10.06,16.35,2.91,10.46],[126756,11742,13.15,2.62,7.42,16.5,2.91,10.29],[138498,6414,13.24,2.62,4.78,16.26,2.91,7.64],[144912,2757,13.24,2.62,2.17,16.47,2.91,5],[147669,357,13.26,2.74,.99,13.71,2.91,2.33],[148026,2178,16.02,2.62,4.36,19.26,2.91,4.99],[150204,7782,16.12,2.62,4.78,19.26,2.91,9.49],[157986,11799,13.71,2.62,7.4,19.26,2.91,10.28],[169785,1101,15.95,2.74,10.06,18.97,2.91,10.46],[170886,240,18.94,2.74,10.08,19.72,2.91,10.46],[171126,8913,18.55,2.62,7.4,22.2,2.91,10.29],[180039,6216,18.65,2.62,4.8,21.74,2.91,9.49],[186255,1623,18.55,2.62,4.36,21.95,2.91,5],[187878,1533,21.5,2.74,4.36,24.7,2.91,4.99],[189411,4920,21.71,2.74,4.78,24.59,2.91,7.64],[194331,6639,21.5,2.74,7.42,24.7,2.91,9.46],[200970,5172,24.43,2.74,7.42,27.01,2.91,9.46],[206142,4761,24.45,2.74,4.78,27.01,2.91,7.64],[210903,1329,24.45,2.74,4.36,27.01,2.91,5]],"101":[[0,276,1.81,2.73,1.21,1.95,2.77,1.35],[276,612,.94,2.73,2.62,2.33,2.77,4.87],[888,276,1.81,2.73,6.74,1.95,2.77,6.88],[1164,276,1.81,2.73,8.14,1.95,2.77,8.28],[1440,276,3.8,2.73,8.14,3.94,2.77,8.28],[1716,276,3.8,2.73,6.74,3.94,2.77,6.88],[1992,1044,2.27,2.73,2.62,4.68,2.77,4.87],[3036,276,3.8,2.73,1.21,3.94,2.77,1.35],[3312,276,6.85,2.73,1.51,6.98,2.77,1.65],[3588,276,6.85,2.73,3.3,6.98,2.77,3.43],[3864,828,6.03,2.73,5.15,7.4,2.77,6.54],[4692,552,6.71,2.51,7.83,7.16,2.77,9.8],[5244,552,8.76,2.61,8.71,9.51,2.65,9.8],[5796,828,8.76,2.61,5.09,9.51,2.65,7.42],[6624,276,9.03,2.73,2.6,9.17,2.77,2.74],[6900,552,11.02,2.73,2.76,12.4,2.77,2.9],[7452,552,10.89,2.61,5.09,12.57,2.65,5.23],[8004,552,10.89,2.61,9.67,12.57,2.65,9.8],[8556,552,14,2.61,9.67,15.69,2.65,9.8],[9108,552,14,2.61,5.09,15.69,2.65,5.23],[9660,840,17.03,2.61,5.09,19.05,2.65,7.42],[10500,696,17.03,2.61,8.71,19.05,2.65,9.8],[11196,408,18.93,2.61,7.91,20.57,2.77,8.85],[11604,540,18.93,2.61,5.78,20.57,2.77,7.42],[12144,276,22.69,2.73,5.78,22.83,2.77,5.91],[12420,276,22.69,2.73,7.91,22.83,2.77,8.04],[12696,276,25.06,2.73,7.6,25.2,2.77,7.74],[12972,552,24.71,2.73,5.79,25.88,2.77,5.92]],"107":[[0,276,1.82,2.72,1.22,1.94,2.76,1.34],[276,579,.95,2.72,2.63,2.32,2.76,4.86],[855,276,1.82,2.72,6.75,1.94,2.76,6.86],[1131,276,1.82,2.72,8.15,1.94,2.76,8.27],[1407,276,3.81,2.72,8.15,3.93,2.76,8.27],[1683,276,3.81,2.72,6.75,3.93,2.76,6.86],[1959,1077,2.28,2.72,2.63,4.67,2.76,4.86],[3036,276,3.81,2.72,1.22,3.93,2.76,1.34],[3312,276,6.86,2.72,1.52,6.97,2.76,1.64],[3588,276,6.86,2.72,3.3,6.97,2.76,3.42],[3864,828,6.04,2.72,5.16,7.39,2.76,6.53],[4692,552,6.72,2.5,7.83,7.15,2.76,9.79],[5244,552,8.77,2.61,8.72,9.5,2.64,9.79],[5796,828,8.77,2.61,5.1,9.5,2.64,7.41],[6624,276,9.04,2.72,2.61,9.16,2.76,2.73],[6900,552,11.03,2.72,2.77,12.39,2.76,2.89],[7452,552,10.9,2.61,5.1,12.56,2.64,5.22],[8004,4872,10.9,1.59,7.78,13.18,2.76,9.79],[12876,3240,14.01,1.91,8.41,15.68,2.77,9.79],[16116,552,14.01,2.61,5.1,15.68,2.64,5.22],[16668,4212,16.49,1.91,5.1,19.04,2.77,7.56],[20880,4176,16.29,1.93,7.49,19.04,2.76,9.79],[25056,408,18.93,2.61,7.92,20.56,2.76,8.84],[25464,540,18.93,2.61,5.79,20.56,2.76,7.41],[26004,276,22.7,2.72,5.79,22.82,2.76,5.9],[26280,276,22.7,2.72,7.92,22.82,2.76,8.03],[26556,276,25.07,2.72,7.61,25.18,2.76,7.73],[26832,552,24.72,2.72,5.8,25.87,2.76,5.91]],"160":[[0,36,8.96,2.68,5.37,13.83,2.73,9.49],[36,36,8.96,2.68,5.33,13.83,2.73,9.46],[72,24,8.96,2.68,5.33,13.83,2.73,5.4],[96,1176,8.96,1.59,7.8,13.83,2.73,9.49],[1272,300,13.8,2.04,8.45,18.67,2.73,9.49],[1572,24,13.8,2.68,5.33,18.67,2.73,5.4],[1596,984,13.8,1.92,5.33,18.68,2.73,9.46],[2580,2820,13.8,1.92,5.37,18.68,2.73,9.49]],"161":[[0,276,1.83,2.72,1.23,1.93,2.76,1.33],[276,552,.96,2.72,2.63,1.93,2.76,4.86],[828,276,1.83,2.72,6.76,1.93,2.76,6.86],[1104,276,1.83,2.72,8.16,1.93,2.76,8.26],[1380,276,3.82,2.72,8.16,3.92,2.76,8.26],[1656,276,3.82,2.72,6.76,3.92,2.76,6.86],[1932,1104,2.29,2.72,2.63,4.66,2.76,4.86],[3036,276,3.82,2.72,1.23,3.92,2.76,1.33],[3312,276,6.87,2.72,1.53,6.97,2.76,1.63],[3588,276,6.87,2.72,3.31,6.97,2.76,3.41],[3864,828,6.04,2.72,5.16,7.38,2.76,6.53],[4692,552,6.72,2.5,7.84,7.14,2.76,9.78],[5244,552,8.78,2.6,8.73,9.49,2.64,9.78],[5796,828,8.78,2.6,5.11,9.49,2.64,7.4],[6624,276,9.05,2.72,2.62,9.15,2.76,2.72],[6900,552,11.04,2.72,2.78,12.38,2.76,2.88],[7452,552,10.91,2.6,5.11,12.55,2.64,5.21],[8004,552,10.91,2.6,9.68,12.55,2.64,9.78],[8556,552,14.02,2.6,9.68,15.67,2.64,9.78],[9108,552,14.02,2.6,5.11,15.67,2.64,5.21],[9660,840,17.05,2.6,5.11,19.03,2.64,7.4],[10500,696,17.05,2.6,8.73,19.03,2.64,9.78],[11196,408,18.94,2.6,7.92,20.55,2.76,8.83],[11604,540,18.94,2.6,5.79,20.55,2.76,7.4],[12144,276,22.71,2.72,5.79,22.81,2.76,5.9],[12420,276,22.71,2.72,7.92,22.81,2.76,8.03],[12696,276,25.08,2.72,7.62,25.18,2.76,7.72],[12972,552,24.73,2.72,5.8,25.86,2.76,5.91]],"201":[[0,72,-.56,2.74,7.34,-.52,2.87,10],[72,51,-.56,2.74,4.71,-.52,2.87,10],[123,39,-.56,2.74,-.55,-.52,2.87,4.74],[162,36,-.56,2.74,-.55,-.52,2.87,4.74],[198,48,-.56,2.74,-.56,-.52,2.87,-.52],[246,15,-.55,2.74,-.56,4.26,2.87,-.52],[261,12,-.55,2.74,-.55,4.26,2.87,2.11],[273,12,-.55,2.74,2.08,4.26,2.87,4.74],[285,12,-.55,2.74,4.71,4.26,2.87,7.37],[297,27,-.55,2.74,7.34,4.26,2.87,10],[324,96,4.9,2.74,10.97,4.93,2.87,11],[420,123,-.55,2.74,5.71,6.66,2.87,11],[543,96,1.84,2.74,3.82,6.66,2.87,11],[639,111,1.84,2.74,.45,6.66,2.87,5.74],[750,84,1.84,2.74,-.55,6.66,2.87,3.11],[834,30,-.55,2.74,-.56,4.26,2.87,-.52],[864,45,4.23,2.74,-.56,9.05,2.87,-.52],[909,33,4.23,2.74,-.55,9.59,2.87,3.11],[942,60,4.23,2.74,2.08,9.59,2.87,5.74],[1002,30,4.23,2.74,3.82,9.59,2.87,8.37],[1032,75,4.23,2.74,6.5,9.59,2.87,11],[1107,57,4.9,2.74,9.18,9.59,2.87,11],[1164,81,4.9,2.74,9.18,12.59,2.87,11],[1245,90,6.63,2.74,7.34,11.92,2.87,11],[1335,81,6.63,2.74,4.71,12.59,2.87,10],[1416,108,4.9,2.74,-.55,12.59,2.87,5.74],[1524,84,4.9,2.74,-.55,11.92,2.87,4.74],[1608,48,9.02,2.74,-.56,9.05,2.87,-.52],[1656,51,9.56,2.74,.45,14.25,2.87,3.11],[1707,36,8.73,2.74,3.08,14.25,2.87,5.74],[1743,12,8.73,2.74,3.82,14.25,2.87,8.37],[1755,12,8.73,2.74,7.4,14.25,2.87,11],[1767,75,8.73,2.74,10.97,14.25,2.87,11],[1842,105,12.56,2.74,9.18,16.42,2.87,11],[1947,48,11.89,2.74,5.71,16.42,2.87,11],[1995,57,11.89,2.74,3.82,16.42,2.87,11],[2052,114,11.89,2.74,.45,16.42,2.87,5.74],[2166,78,11.89,2.74,.45,14.25,2.87,3.11],[2244,129,12.56,2.74,3.82,20.25,2.87,6.93],[2373,42,16.39,2.74,3.82,20.25,2.87,8.32],[2415,105,16.39,2.74,5.61,20.25,2.87,11],[2520,66,12.56,2.74,9.18,20.25,2.87,11],[2586,48,20.22,2.74,10.97,20.25,2.87,11],[2634,108,18.31,2.74,6.9,23.14,2.87,11],[2742,63,18.7,2.74,3.82,23.14,2.87,8.46],[2805,99,18.7,2.74,3.82,23.14,2.87,5.39],[2904,12,20.9,2.74,3.82,25.35,2.87,6.93],[2916,12,20.9,2.74,6.9,25.35,2.87,10],[2928,57,23.11,2.74,6.9,27.55,2.87,10],[2985,18,23.11,2.74,3.82,27.55,2.87,8.46],[3003,51,23.11,2.74,3.82,27.55,2.87,5.39],[3054,63,27.52,2.74,3.82,27.56,2.87,6.93],[3117,30,27.52,2.74,3.82,27.56,2.87,6.93],[3147,93,27.52,2.74,6.9,27.56,2.87,10]],"206":[[0,171,-.63,2.76,7.34,-.46,2.94,10.08],[171,144,-.63,2.76,4.71,-.46,2.94,7.37],[315,144,-.63,2.76,2.08,-.46,2.94,4.74],[459,114,-.63,2.76,-.56,-.46,2.94,2.11],[573,60,-.63,2.76,-.63,-.45,2.94,-.45],[633,108,-.56,2.76,-.63,2.2,2.94,-.45],[741,30,-.5,2.79,-.56,-.45,2.91,2.11],[771,36,-.5,2.79,2.08,-.45,2.91,4.74],[807,36,-.5,2.79,4.71,-.45,2.91,7.37],[843,141,-.56,2.76,7.34,2.2,2.94,10.08],[984,132,4.82,2.76,9.97,5,2.94,11.08],[1116,168,2.17,2.76,9.9,5,2.94,10.08],[1284,168,2.17,2.76,-.63,4.93,2.94,-.45],[1452,72,4.9,2.76,-.63,9.05,2.94,-.45],[1524,72,4.9,2.76,10.9,9.05,2.94,11.08],[1596,96,9.02,2.76,10.9,11.66,2.94,11.08],[1692,168,8.95,2.76,-.56,11.66,2.94,.55],[1860,60,8.95,2.76,-.63,9.13,2.94,-.45],[1920,180,9.02,2.76,.37,14.25,2.94,.55],[2100,162,12.42,2.74,4.72,12.9,4.68,5.17],[2262,162,12.42,2.74,4.72,12.9,4.68,5.18],[2424,180,9.02,2.76,10.9,14.25,2.94,11.08],[2604,96,14.22,2.76,10.9,18.72,2.94,11.08],[2700,132,14.15,2.76,.45,17.25,2.94,3.92],[2832,96,14.15,2.76,.37,14.33,2.94,3.85],[2928,144,14.22,2.76,3.75,20.25,2.94,3.92],[3072,96,14.22,2.76,10.9,18.72,2.94,11.08],[3168,204,18.69,2.76,9.97,20.33,2.94,11.08],[3372,96,20.15,2.76,9.9,23.9,2.94,10.08],[3468,132,17.22,2.76,3.75,23.9,2.94,3.92],[3600,72,20.22,2.76,3.75,23.9,2.94,3.92],[3672,72,20.22,2.76,9.9,23.9,2.94,10.08],[3744,108,23.87,2.76,9.9,27.56,2.94,10.08],[3852,108,23.87,2.76,3.75,27.56,2.94,3.92],[3960,96,27.45,2.76,3.75,27.63,2.94,6.93],[4056,72,27.45,2.76,3.82,27.63,2.94,6.93],[4128,168,27.45,2.76,6.9,27.63,2.94,10.08]],"207":[[0,132,-.57,2.88,7.34,-.51,2.95,10.02],[132,120,-.57,2.88,4.71,-.51,2.95,7.37],[252,120,-.57,2.88,2.08,-.51,2.95,4.74],[372,96,-.57,2.88,-.56,-.51,2.95,2.11],[468,36,-.57,2.88,-.57,-.51,2.95,-.51],[504,72,-.56,2.88,-.57,2.2,2.95,-.51],[576,72,-.56,2.88,9.96,2.2,2.95,10.02],[648,84,4.88,2.88,9.97,4.94,2.95,11.02],[732,108,2.17,2.88,9.96,4.94,2.95,10.02],[840,108,2.17,2.88,-.57,4.93,2.95,-.51],[948,48,4.9,2.88,-.57,9.05,2.95,-.51],[996,48,4.9,2.88,10.96,9.05,2.95,11.02],[1044,60,9.02,2.88,10.96,11.66,2.95,11.02],[1104,108,9.01,2.88,-.56,11.66,2.95,.49],[1212,36,9.01,2.88,-.57,9.07,2.95,-.51],[1248,120,9.02,2.88,.43,14.25,2.95,.49],[1368,108,12.51,4.69,4.78,12.82,4.83,4.95],[1476,168,12.51,4.69,4.8,12.82,4.83,5.09],[1644,120,9.02,2.88,10.96,14.25,2.95,11.02],[1764,60,14.22,2.88,10.96,18.72,2.95,11.02],[1824,84,14.21,2.88,.45,17.25,2.95,3.87],[1908,60,14.21,2.88,.43,14.27,2.95,3.85],[1968,96,14.22,2.88,3.8,20.25,2.95,3.87],[2064,60,14.22,2.88,10.96,18.72,2.95,11.02],[2124,132,18.69,2.88,9.97,20.27,2.95,11.02],[2256,60,20.21,2.88,9.96,23.9,2.95,10.02],[2316,84,17.22,2.88,3.8,23.9,2.95,3.87],[2400,48,20.22,2.88,3.8,23.9,2.95,3.87],[2448,48,20.22,2.88,9.96,23.9,2.95,10.02],[2496,72,23.87,2.88,9.96,27.56,2.95,10.02],[2568,72,23.87,2.88,3.8,27.56,2.95,3.87],[2640,60,27.51,2.88,3.8,27.57,2.95,6.93],[2700,48,27.51,2.88,3.82,27.57,2.95,6.93],[2748,108,27.51,2.88,6.9,27.57,2.95,10.02]],"256":[[0,15,-.56,2.88,9.79,-.39,2.95,10],[15,3,-.56,2.89,-.44,-.36,2.96,-.36],[18,15,-.56,2.88,-.56,-.41,2.98,-.41],[33,3,-.56,2.92,-.44,-.36,2.98,-.36],[36,987,-.56,2.88,-.39,2.35,3.79,2.29],[1023,1485,-.56,2.88,2.21,2.05,3.79,4.89],[2508,1503,-.56,2.88,4.86,2.05,3.79,7.54],[4011,1104,-.56,2.88,7.51,2.35,3.74,9.93],[5115,24,4.9,2.88,10.83,5.1,2.98,11],[5139,630,2.26,3.06,8.12,5.1,3.55,9.51],[5769,1011,2.32,3.85,4.86,5.1,4.34,7.13],[6780,246,2.7,3.98,2.7,3.07,4.13,4.89],[7026,315,2.26,3.52,1.34,5.1,3.68,1.71],[7341,21,4.9,2.88,-.56,5.1,2.99,-.35],[7362,315,5.07,2.88,-.56,7.86,3,-.32],[7677,627,5.07,3.3,.66,7.86,3.8,2.29],[8304,1071,6.43,3.54,2.21,7.86,3.94,4.89],[9375,1419,5.07,3.57,4.86,7.81,4.27,7.54],[10794,894,5.07,3.06,7.51,7.81,3.9,9.51],[11688,594,5.07,2.88,10.15,7.86,3.21,11],[12282,738,7.83,2.88,10.15,10.67,3.21,11],[13020,24,9.42,4.32,4.73,9.77,4.48,5.1],[13044,387,7.83,3.87,3.38,10.67,4.48,5.1],[13431,1008,7.83,2.96,-.33,10.67,3.46,2.05],[14439,138,7.83,2.88,-.56,9.05,3,-.32],[14577,951,10.64,2.96,.66,13.58,3.46,2.24],[15528,240,10.64,3.12,2.21,13.58,4.02,4.87],[15768,282,10.94,3.87,6.77,13.42,4.03,7.13],[16050,42,13.07,3.17,9.82,13.44,3.32,10.18],[16092,627,10.64,2.94,10.15,13.44,3.21,10.86],[16719,393,13.39,2.94,10.15,16.23,3.17,10.86],[17112,315,13.39,3.17,9.82,16.23,3.32,10.18],[17427,315,13.39,3.87,6.77,16.23,4.03,7.13],[17742,1152,13.21,2.88,2.21,16.23,3.27,4.57],[18894,552,13.21,2.89,.45,14.25,3.27,2.29],[19446,630,16.15,2.88,3.82,18.99,3.12,4.42],[20076,699,16.15,3.42,5.41,18.66,4.03,7.54],[20775,807,16.15,3.17,7.51,18.99,3.92,10.18],[21582,348,16.15,2.88,10.49,18.99,3.09,11],[21930,171,18.96,2.88,10.49,20.25,3.09,11],[22101,612,18.96,2.94,7.51,21.8,3.74,10.18],[22713,885,19.81,3.2,4.73,21.8,3.81,7.54],[23598,633,18.96,2.88,3.82,21.8,3.35,5.1],[24231,471,21.71,2.97,4.05,24.55,3.35,5.1],[24702,789,21.71,3.2,4.73,24.55,3.69,6.12],[25491,630,21.71,2.94,8.12,24.55,3.55,9.85],[26121,696,24.52,2.92,7.51,27.47,3.64,9.85],[26817,960,24.52,2.92,4.73,27.47,3.86,7.55],[27777,495,24.52,2.92,4.05,27.47,3.35,5.1],[28272,69,27.11,2.92,3.9,27.47,3.07,4.89],[28341,150,27.11,2.92,4.86,27.47,3.07,7.54],[28491,150,27.11,2.92,7.51,27.47,3.07,9.92]],"257":[[0,9,-.56,2.88,9.91,-.46,2.93,10],[9,9,-.56,2.88,-.56,-.46,2.94,-.46],[18,318,-.49,2.88,-.56,2.35,3,-.32],[336,747,-.56,2.86,-.56,3.23,3.69,2.29],[1083,600,-.56,2.86,1.84,1.87,3.69,4.89],[1683,606,-.56,2.86,4.47,1.87,3.69,7.54],[2289,1533,-.56,2.86,7.1,2.35,3.69,10],[3822,96,4.9,2.88,10.16,5.1,2.99,11],[3918,1311,1.84,2.86,7.58,5.1,3.69,10.19],[5229,168,1.84,3.66,4.23,4.59,4.54,7.61],[5397,543,1.84,3.66,1.84,5.1,4.54,4.89],[5940,339,1.84,2.86,-.56,6.99,4.49,4.26],[6279,306,2.26,2.88,-.56,5.05,3,-.32],[6585,591,4.9,2.86,-.56,9.05,3.58,2.54],[7176,681,4.23,3.49,1.51,9.59,4.49,5.74],[7857,393,4.23,3.55,4.71,9.59,4.49,8.94],[8250,489,4.56,2.86,7.58,7.97,3.93,11],[8739,3,4.9,2.86,8.91,9.05,3.58,11],[8742,204,8.88,2.88,10.83,10.67,2.98,11],[8946,351,6.96,2.86,6.31,11.92,4.45,11],[9297,1230,6.96,3.55,3.38,11.92,4.51,8.94],[10527,588,6.96,2.86,.45,11.92,4.45,5.14],[11115,129,6.96,2.86,-.56,9.05,3.58,1.54],[11244,18,8.91,2.88,-.56,9.05,2.98,-.36],[11262,9,9.02,2.86,.45,14.25,3.67,3.41],[11271,417,9.56,2.86,2.7,14.25,4.45,5.64],[11688,549,9.56,3.2,3.38,13.68,4.45,7.47],[12237,54,10.64,3.46,7.4,14.7,4.08,9.22],[12291,318,9.02,2.86,8.64,14.25,3.67,11],[12609,96,13.39,2.86,9.19,18.72,3.49,11],[12705,6,12.44,2.86,7.4,16.68,4.08,11],[12711,798,12.44,2.86,3.82,16.68,4.08,7.43],[13509,483,11.89,2.86,.45,17.25,3.67,5.64],[13992,480,15.44,2.86,3.82,20.25,3.49,5.64],[14472,906,15.44,3.11,4.58,19.49,4.13,7.54],[15378,168,14.67,2.86,7.4,19.49,4.08,11],[15546,15,18.84,2.94,10.71,18.99,3.01,10.86],[15561,396,18.69,2.86,9.97,20.25,3.2,11],[15957,852,18.97,2.86,6.9,22.37,3.92,10.24],[16809,513,18.96,2.86,3.82,21.8,3.96,9.24],[17322,330,18.96,2.88,3.82,21.8,3.33,5.06],[17652,318,20.22,2.86,3.82,24.55,3.92,6.93],[17970,324,21.71,2.86,3.82,24.68,3.92,8.08],[18294,639,20.22,2.86,6.9,24.55,3.92,10],[18933,615,23.87,2.86,6.9,27.56,3.92,10],[19548,363,24.45,2.86,3.82,27.56,3.92,7.54],[19911,354,23.87,2.86,3.82,27.56,3.4,5.39],[20265,144,27.28,2.87,3.82,27.56,3,4.89],[20409,300,27.44,2.87,4.86,27.56,2.96,7.54],[20709,309,27.28,2.87,7.51,27.56,2.98,10]],"258":[[0,36,-.62,2.85,9.91,-.46,3.05,10.07],[36,36,-.62,2.85,-.62,-.46,3.05,-.46],[72,456,-.62,2.85,-.62,2.35,3.85,2.29],[528,36,1.98,3.74,7.1,2.35,3.89,7.47],[564,126,-.62,2.85,7.52,1.93,3.85,10.07],[690,39,4.83,2.85,10.8,5.1,3.05,11.07],[729,1227,1.78,3.65,4.86,5.1,4.65,7.67],[1956,1935,1.78,3.65,1.78,5.1,4.65,5.21],[3891,477,2.26,2.96,-.35,5.1,3.9,2.39],[4368,954,5.07,2.85,-.62,9.12,3.9,2.39],[5322,813,4.17,3.42,1.45,9.59,4.65,5.2],[6135,534,4.17,3.54,4.86,7.05,4.65,8],[6669,1146,4.83,2.85,6.25,9.59,4.6,11.07],[7815,468,4.83,2.85,8.85,7.86,3.74,11.07],[8283,120,7.83,2.94,10.49,8.91,3.09,10.86],[8403,2292,6.96,3.17,6.31,10.67,4.59,10.18],[10695,1095,6.9,3.54,4.86,10.74,4.61,9],[11790,1110,6.9,3.42,2.02,11.99,4.6,5.2],[12900,1011,6.9,2.85,-.62,10.67,3.74,2.39],[13911,36,8.96,2.85,-.62,9.12,3.05,-.46],[13947,591,10.64,2.85,.38,14.32,3.83,2.87],[14538,930,9.5,3.34,2.02,12.9,4.6,5.2],[15468,966,10.58,3.34,4.86,13.68,4.24,7.68],[16434,2628,10.64,3.17,7.44,13.44,4.11,10.18],[19062,552,13.41,2.88,10.15,16.23,3.21,11],[19614,1890,13.39,3.28,7.44,16.23,4.11,9.85],[21504,882,13.39,3.53,5.75,16.68,4.24,7.52],[22386,183,14.22,2.87,2.21,14.25,2.93,3.85],[22569,276,11.85,2.85,.38,14.32,3.83,2.87],[22845,1074,16.15,3.1,4.52,19.55,4.24,7.54],[23919,1539,16.15,3.1,7.33,19.55,4.24,10.3],[25458,618,16.15,2.88,10.15,18.99,3.21,11],[26076,252,18.96,2.85,10.15,20.32,3.3,11.07],[26328,1155,18.96,3.06,6.83,21.87,4.07,10.19],[27483,1068,18.37,2.85,3.76,21.87,4.07,7.54],[28551,459,18.37,2.85,3.76,21.8,3.64,5.7],[29010,315,21.71,3.08,4.39,24.55,3.24,4.76],[29325,1239,21.71,3.76,6.43,24.55,4.08,7.13],[30564,630,21.71,3.06,8.46,24.55,3.44,9.51],[31194,816,24.38,2.85,6.83,27.62,4.07,10.07],[32010,492,24.38,2.85,3.76,27.62,4.07,7.54],[32502,375,24.38,2.85,3.76,27.61,4.07,6.96],[32877,36,27.46,2.85,3.76,27.62,3.05,3.91],[32913,36,27.46,2.85,9.91,27.62,3.05,10.07]],"259":[[0,873,-.01,3.07,-.01,2.35,3.85,2.29],[873,597,1,3.41,2.21,2.39,3.9,4.89],[1470,588,1,3.41,4.86,2.39,3.9,7.54],[2058,300,1,3.41,7.44,2.35,3.78,8.45],[2358,630,2.26,3.51,7.44,5.1,3.78,8.15],[2988,606,2.99,4.08,4.86,5.1,4.55,6.46],[3594,513,3.04,4.09,3.04,5.1,4.55,4.89],[4107,1260,2.26,3.07,-.01,5.1,3.79,2.05],[5367,960,5.07,3.07,-.01,7.86,3.79,2.29],[6327,684,5.75,3.53,2.21,7.86,4.03,4.89],[7011,600,5.07,3.57,4.86,6.99,4.23,7.54],[7611,978,5.07,3.28,7.44,7.9,3.78,9.85],[8589,27,8.12,3.97,7.51,8.39,4.07,7.78],[8616,1083,8.12,3.97,4.86,10.86,4.5,7.54],[9699,867,7.83,3.53,2.36,10.86,4.42,4.89],[10566,243,7.83,2.88,.32,10.67,3.33,.69],[10809,405,10.64,2.88,.45,13.42,3.38,2.29],[11214,1194,10.49,3.23,2.21,13.24,4.18,4.89],[12408,1584,10.49,3.26,4.86,13.42,4.18,7.47],[13992,114,12.39,3.39,9.14,13.42,3.54,9.51],[14106,315,13.39,3.39,9.14,16.23,3.54,9.51],[14421,945,13.39,3.42,5.41,16.23,4.15,7.47],[15366,96,13.39,2.88,.45,14.25,3,.69],[15462,513,16.15,3.42,5.41,18.67,4.15,7.54],[15975,351,16.15,3.39,7.51,18.76,4.03,9.51],[16326,684,19.46,3.14,7.51,21.8,3.66,9.24],[17010,792,19.46,3.14,4.86,21.8,3.8,7.54],[17802,36,19.46,3.14,4.58,19.68,3.25,4.89],[17838,630,21.71,3.42,5.41,24.55,3.8,6.46],[18468,630,21.71,3.17,7.78,24.55,3.66,9.17],[19098,693,24.52,3.17,7.51,26.72,3.73,9.17],[19791,981,24.52,3.26,4.92,26.46,3.8,7.55]],"306":[[0,1032,-3.66,-.3,-4.14,-3.47,1.53,-3.92],[1032,516,-3.65,-.3,-1.51,-3.49,1.53,-1.34],[1548,516,-3.64,-.3,1.07,-3.48,1.53,1.23],[2064,516,-3.63,-.3,3.64,-3.47,1.53,3.81],[2580,516,-3.62,-.3,6.22,-3.45,1.53,6.38],[3096,516,-3.6,-.3,8.79,-3.44,1.53,8.96],[3612,516,-3.59,-.3,11.37,-3.43,1.53,11.53],[4128,516,-3.58,-.3,13.94,-3.42,1.53,14.11],[4644,756,-3.59,-.3,16.52,-2.96,1.53,16.7],[5400,2208,-3.57,.1,16.6,-.11,1.12,16.7],[7608,516,-1.18,-.3,-4.13,-1.02,1.53,-3.97],[8124,516,1.27,-.3,-4.13,1.43,1.53,-3.97],[8640,114,.06,2.56,-.58,.18,2.86,-.36],[8754,498,.06,-.27,-.43,.18,2.67,-.02],[9252,612,.05,-.27,9.47,.17,2.86,10.03],[9864,2124,-.71,.1,16.6,2.29,1.12,16.7],[11988,2196,2.14,.1,16.6,5.59,1.12,16.7],[14184,900,3.96,-.28,13.98,4.06,.41,14.08],[15084,516,3.72,-.3,-4.12,3.88,1.53,-3.96],[15600,516,6.18,-.3,-4.11,6.34,1.53,-3.95],[16116,612,5.25,-.27,9.47,5.37,2.86,10.03],[16728,384,4.99,.1,16.6,5.6,1.12,16.7],[17112,1914,8.11,.1,16.6,10.99,1.12,16.7],[19026,900,9.86,-.28,13.98,9.96,.41,14.08],[19926,612,7.87,-.27,10.47,7.99,2.86,11.03],[20538,498,8.3,-.27,-.43,8.42,2.67,-.02],[21036,114,8.3,2.56,-.58,8.42,2.86,-.36],[21150,516,8.63,-.3,-4.11,8.79,1.53,-3.95],[21666,516,11.08,-.3,-4.1,11.24,1.53,-3.94],[22182,2274,10.26,.1,16.6,13.82,1.12,16.7],[24456,2298,13.09,.1,16.6,16.65,1.12,16.7],[26754,900,14.51,-.28,13.98,14.6,.41,14.08],[27654,612,13.45,-.27,.42,13.57,2.86,.98],[28266,1032,13.53,-.3,-4.1,16.14,1.53,-3.93],[29298,516,18.43,-.3,-4.08,18.59,1.53,-3.92],[29814,2232,15.91,.1,16.6,19.48,1.12,16.7],[32046,2196,18.74,.1,16.6,22.3,1.12,16.7],[34242,900,19.78,-.28,13.98,19.88,.41,14.08],[35142,612,19.46,-.27,10.47,19.58,2.86,11.03],[35754,516,20.88,-.3,-4.08,21.04,1.53,-3.92],[36270,516,23.34,-.3,-4.07,23.5,1.53,-3.91],[36786,900,24.35,-.28,13.98,24.45,.41,14.08],[37686,2340,21.57,.1,16.6,25.13,1.12,16.7],[40026,2262,24.39,.1,16.6,27.96,1.12,16.7],[42288,612,26.79,-.27,9.47,26.91,2.86,10.03],[42900,612,26.78,-.27,3.8,26.9,2.86,4.36],[43512,516,25.79,-.3,-4.06,25.95,1.53,-3.9],[44028,516,28.24,-.3,-4.06,28.4,1.53,-3.9],[44544,2142,27.22,.1,16.6,30.78,1.12,16.7],[46686,942,30.05,-.3,16.52,30.85,1.53,16.7],[47628,516,30.68,-.3,13.94,30.84,1.53,14.11],[48144,516,30.67,-.3,11.37,30.83,1.53,11.53],[48660,516,30.66,-.3,8.79,30.82,1.53,8.96],[49176,516,30.64,-.3,6.22,30.81,1.53,6.38],[49692,516,30.63,-.3,3.64,30.79,1.53,3.81],[50208,516,30.62,-.3,1.07,30.78,1.53,1.23],[50724,516,30.61,-.3,-1.51,30.77,1.53,-1.34],[51240,1032,30.6,-.3,-4.08,30.85,1.53,-3.89]],"307":[[0,252,.06,.16,-.14,.18,2.36,-.01],[252,252,.05,.16,9.47,.18,2.36,9.6],[504,900,3.96,.36,13.98,4.06,.43,14.17],[1404,252,5.25,.16,9.47,5.38,2.36,9.6],[1656,900,9.86,.36,13.98,9.96,.43,14.17],[2556,252,7.87,.16,10.46,8,2.36,10.59],[2808,252,8.3,.16,-.14,8.43,2.36,-.01],[3060,900,14.51,.36,13.98,14.61,.43,14.17],[3960,252,13.45,.16,.86,13.58,2.36,.99],[4212,900,19.78,.36,13.98,19.88,.43,14.17],[5112,252,19.46,.16,10.46,19.59,2.36,10.59],[5364,900,24.35,.36,13.98,24.45,.43,14.17],[6264,252,26.78,.16,9.46,26.91,2.36,9.59],[6516,252,26.78,.16,4.23,26.91,2.36,4.36]],"312":[[0,396,-3.6,1.43,-4.09,-3.01,1.5,-1.42],[396,546,-3.6,1.43,-4.02,-3.47,1.5,1.16],[942,636,-3.6,1.43,-4.02,-3.47,1.5,6.32],[1578,690,-3.6,1.43,1.13,-3.47,1.5,6.32],[2268,468,-3.6,1.43,3.71,-3.47,1.5,7.6],[2736,702,-3.6,1.43,6.29,-3.47,1.5,11.47],[3438,582,-3.6,1.43,6.29,-3.47,1.5,16.62],[4020,558,-3.6,1.43,11.44,-3.47,1.5,16.62],[4578,300,-3.6,1.43,14.02,-3.47,1.5,16.63],[4878,624,-3.57,1.43,-4.09,.75,1.5,-3.95],[5502,708,-3.57,1.43,-4.09,5.04,1.5,-3.95],[6210,672,.72,1.43,-4.09,5.04,1.5,-3.95],[6882,684,5.01,1.43,-4.09,9.33,1.5,-3.95],[7566,840,5.01,1.43,-4.09,13.63,1.5,-3.95],[8406,720,9.3,1.43,-4.09,13.63,1.5,-3.95],[9126,624,13.06,1.43,-4.09,17.92,1.5,-3.95],[9750,828,13.6,1.43,-4.09,22.21,1.5,-3.95],[10578,774,13.6,1.43,-4.09,22.21,1.5,-3.95],[11352,636,21.64,1.43,-4.09,26.5,1.5,-3.95],[11988,744,22.18,1.43,-4.09,30.79,1.5,-3.95],[12732,648,26.47,1.43,-4.09,30.79,1.5,-3.95],[13380,300,30.66,1.43,14.02,30.8,1.5,16.63],[13680,558,30.66,1.43,11.44,30.8,1.5,16.62],[14238,582,30.66,1.43,6.29,30.8,1.5,16.62],[14820,702,30.66,1.43,6.29,30.8,1.5,11.47],[15522,468,30.66,1.43,3.71,30.8,1.5,7.6],[15990,690,30.66,1.43,1.13,30.8,1.5,6.32],[16680,636,30.66,1.43,-4.02,30.8,1.5,6.32],[17316,546,30.66,1.43,-4.02,30.8,1.5,1.16],[17862,438,29.69,1.43,-4.09,30.8,1.5,-1.42]],"332":[[0,402,-3.57,-.29,16.55,-2.96,.14,16.73],[402,936,-3.56,-.29,16.55,1.03,.14,16.73],[1338,756,-1.28,-.29,16.55,3.31,.14,16.73],[2094,888,1,-.29,16.55,5.59,.14,16.73],[2982,3666,5.94,-.28,10.76,7.81,-.21,12.93],[6648,4362,5.94,-.28,12.62,7.81,-.21,15.67],[11010,2094,4.42,-.29,15.09,7.81,.14,16.73],[13104,1002,8.14,-.29,16.55,11,.14,16.73],[14106,984,8.15,-.29,16.55,13.83,.14,16.73],[15090,960,13.09,-.29,16.55,19.48,.14,16.73],[16050,4038,16.48,-.28,.28,18.97,-.1,1],[20088,912,13.8,-.29,16.55,19.48,.14,16.73],[21e3,756,18.74,-.29,16.55,22.3,.14,16.73],[21756,3720,18.94,-.28,.28,22.01,-.1,1],[25476,4488,21.4,-.28,.28,24.49,-.1,1],[29964,1164,19.45,-.29,16.55,25.13,.14,16.73],[31128,912,24.39,-.29,16.55,30.78,.14,16.73],[32040,1434,24.46,-.28,.28,25.7,-.1,1],[33474,756,25.1,-.29,16.55,30.78,.14,16.73],[34230,510,29.33,-.29,16.55,30.78,.14,16.73]],"334":[[0,594,-3.59,-.29,-4.07,-2.99,1.46,-2.69],[594,816,-3.59,-.29,-4.01,-3.47,1.46,1.17],[1410,816,-3.59,-.29,-1.44,-3.47,1.46,3.74],[2226,900,-3.59,-.29,1.14,-3.47,1.46,6.32],[3126,732,-3.59,-.29,3.71,-3.47,1.46,8.89],[3858,900,-3.59,-.29,6.29,-3.47,1.46,11.46],[4758,744,-3.59,-.29,8.86,-3.47,1.46,14.04],[5502,834,-3.59,-.29,11.43,-3.47,1.46,16.61],[6336,444,-3.59,-.29,15.29,-3.47,1.46,16.62],[6780,1080,-3.56,-.29,-4.07,.76,1.46,-3.95],[7860,1188,-3.56,-.29,-4.07,5.05,1.46,-3.95],[9048,1230,.73,-.29,-4.07,5.05,1.46,-3.95],[10278,1302,5.02,-.29,-4.07,9.34,1.46,-3.95],[11580,1488,5.02,-.29,-4.07,13.62,1.46,-3.95],[13068,1332,9.31,-.29,-4.07,13.62,1.46,-3.95],[14400,1128,13.06,-.29,-4.07,17.91,1.46,-3.95],[15528,1416,13.59,-.29,-4.07,22.2,1.46,-3.95],[16944,1500,17.88,-.29,-4.07,22.2,1.46,-3.95],[18444,1206,21.64,-.29,-4.07,26.49,1.46,-3.95],[19650,1272,22.17,-.29,-4.07,30.78,1.46,-3.95],[20922,1074,26.46,-.29,-4.07,30.78,1.46,-3.95],[21996,444,30.67,-.29,15.29,30.78,1.46,16.62],[22440,834,30.67,-.29,11.43,30.78,1.46,16.61],[23274,744,30.67,-.29,8.86,30.78,1.46,14.04],[24018,900,30.67,-.29,6.29,30.78,1.46,11.46],[24918,732,30.67,-.29,3.71,30.78,1.46,8.89],[25650,900,30.67,-.29,1.14,30.78,1.46,6.32],[26550,816,30.67,-.29,-1.44,30.78,1.46,3.74],[27366,816,30.67,-.29,-4.01,30.78,1.46,1.17],[28182,690,29.68,-.29,-4.07,30.78,1.46,-2.69]],"347":[[0,9,-3.45,-.09,-3.7,-3.21,.12,-3.38],[9,243,-3.67,-.27,-2.53,-3.17,.56,-.33],[252,90,-3.49,-.27,.33,-3.17,.54,1],[342,192,-3.61,-.27,3.42,-3.16,.34,4.92],[534,264,-3.68,-.27,5.87,-3.12,.54,7.59],[798,9,-3.52,.04,7.88,-3.2,.35,8.3],[807,45,-3.53,-.27,10.85,-3.19,.35,11.32],[852,153,-3.72,-.27,13.03,-3.14,.39,15.5],[1005,60,-3.61,-.27,15.43,-3.24,.51,15.65],[1065,333,-3.31,-.27,15.41,-.4,.49,16.38],[1398,420,-3.32,-.27,13.17,-2.52,.55,15.05],[1818,927,-3.42,-.27,10.12,-2.39,.58,12.36],[2745,975,-3.35,-.27,7.48,-2.4,.56,10.22],[3720,531,-3.34,-.27,4.83,-2.58,.47,7.56],[4251,222,-3.32,-.27,2.21,-2.56,.44,4.95],[4473,540,-3.3,-.27,-.44,-2.38,.52,2.29],[5013,621,-3.35,-.27,-3.06,-2.45,.55,-.34],[5634,759,-3.34,-.27,-4.13,-1,.55,-3],[6393,339,-.49,-.27,-3.79,2.37,.42,-2.96],[6732,333,-.55,-.27,15.53,2.34,.59,16.45],[7065,807,2.21,-.27,15.44,4.94,.55,16.62],[7872,3,4.29,.2,-3.1,4.38,.42,-2.91],[7875,594,2.23,-.27,-3.98,5.18,.57,-2.93],[8469,372,5.05,-.27,-3.91,7.97,.56,-2.9],[8841,66,7.34,-.27,-3.06,7.81,.44,-2.82],[8907,486,8.26,-.27,15.81,10.19,.42,16.59],[9393,9,9.63,-.1,-3.06,10.01,.1,-2.86],[9402,561,7.79,-.27,-4.09,10.36,.4,-3],[9963,882,10.5,-.27,-4.21,13.51,.5,-2.97],[10845,90,10.66,-.27,-3.08,12.1,.43,-2.69],[10935,36,10.98,-.27,15.2,13.35,.39,15.51],[10971,843,10.76,-.27,15.35,13.5,.52,16.86],[11814,501,13.35,-.27,15.49,16.27,.5,16.76],[12315,504,13.41,-.27,-4.12,16.25,.5,-3],[12819,705,16.13,-.27,-4.19,19.08,.53,-3.01],[13524,6,16.3,-.01,-3.09,16.58,.2,-2.84],[13530,24,16.05,-.27,15.28,17.03,.44,15.5],[13554,864,16.12,-.27,15.4,19.07,.58,16.79],[14418,549,19.33,-.27,15.42,21.87,.49,16.59],[14967,27,21.28,-.27,15.2,21.63,.33,15.49],[14994,3,20.51,-.06,-3.08,20.6,.06,-2.87],[14997,888,18.89,-.27,-4.21,21.41,.57,-2.94],[15885,417,22.61,-.27,-4.16,24.62,.57,-3.01],[16302,6,24.33,-.27,-3.04,24.61,.16,-2.82],[16308,18,23.07,-.27,15.21,23.61,.22,15.51],[16326,864,21.65,-.27,15.39,24.46,.47,16.86],[17190,1035,24.54,-.27,15.38,27.37,.53,16.81],[18225,18,24.73,-.27,15.22,26.84,.21,15.51],[18243,33,24.48,-.27,-3.07,27.02,.44,-2.83],[18276,273,24.43,-.27,-3.92,27.14,.49,-2.97],[18549,843,27.33,-.27,-4.18,30.15,.52,-2.99],[19392,438,28.46,-.27,-3.17,30.08,.58,-1.63],[19830,417,29.28,-.27,-.44,30.17,.49,2.33],[20247,87,29.63,-.27,2.23,30.14,.37,4.46],[20334,375,29.41,-.27,4.82,30.18,.54,7.66],[20709,423,29.49,-.27,7.45,30.23,.6,10.11],[21132,558,29.31,-.27,10.01,30.19,.36,12.92],[21690,474,28.07,-.27,12.69,30.19,.51,15.53],[22164,753,27.54,-.27,15.35,29.81,.59,16.42],[22917,18,30.31,-.27,15.41,30.79,.04,15.72],[22935,774,30.02,-.27,12.77,30.88,.54,15.5],[23709,579,30.02,-.27,10.11,30.97,.48,12.89],[24288,549,30.04,-.27,7.49,30.72,.38,10.18],[24837,438,30.05,-.27,5.21,30.95,.54,7.57],[25275,12,30.08,-.27,2.21,30.31,.12,2.45],[25287,216,30.02,-.27,-.42,30.9,.43,2.29],[25503,402,29.97,-.27,-2.53,30.85,.55,-.33],[25905,177,29.95,-.27,-3.93,30.89,.37,-3.13]],"348":[[0,237,-3.61,-.27,-2.73,-3.11,.45,-.47],[237,150,-3.57,-.27,-.49,-3.21,.52,2.05],[387,81,-3.66,-.27,4.16,-3.15,.51,4.57],[468,132,-3.6,-.27,5.23,-3.18,.29,7.25],[600,12,-3.42,-.06,8.59,-3.22,.12,9.03],[612,285,-3.75,-.27,10.25,-3.12,.45,12.83],[897,45,-3.52,-.27,12.76,-3.2,.53,14.54],[942,891,-2.69,-.27,15.45,-.52,.51,16.72],[1833,720,-3.38,-.27,12.75,-2.47,.5,15.12],[2553,648,-3.34,-.27,10.09,-2.47,.46,12.89],[3201,558,-3.4,-.27,7.49,-2.61,.37,10.26],[3759,597,-3.38,-.27,4.81,-2.47,.55,7.29],[4356,486,-3.29,-.27,2.2,-2.53,.58,4.86],[4842,255,-3.33,-.27,-.41,-2.61,.51,2.12],[5097,663,-3.41,-.27,-3.08,-2.46,.56,-.45],[5760,639,-3.17,-.27,-4.15,-.89,.57,-3.01],[6399,408,-.24,-.27,-4.12,2.37,.48,-2.9],[6807,648,-.07,-.27,15.37,2.33,.58,16.74],[7455,729,2.4,-.27,15.53,5.15,.48,16.62],[8184,39,4.79,-.27,-3.09,5.1,.22,-2.72],[8223,975,2.26,-.27,-4.19,5.15,.57,-2.9],[9198,375,5.02,-.27,-3.67,7.38,.57,-2.98],[9573,66,5.04,-.27,-3.07,7.39,.53,-2.84],[9639,357,8.69,-.27,15.39,10.77,.6,16.59],[9996,24,8.7,-.27,15.18,10.68,.48,15.51],[10020,636,8.69,-.27,-4.15,10.68,.38,-2.99],[10656,999,10.54,-.27,-4.21,13.5,.54,-2.93],[11655,78,10.95,-.27,-3.11,13.4,.37,-2.73],[11733,672,10.62,-.27,15.33,12.98,.58,16.83],[12405,747,13.31,-.27,15.33,16.26,.54,16.66],[13152,57,15.11,-.27,15.12,15.77,.47,15.51],[13209,18,13.69,-.02,-3.1,15.63,.33,-2.84],[13227,717,13.38,-.27,-4.03,16.25,.5,-2.94],[13944,387,16.14,-.27,-3.81,18.36,.43,-2.97],[14331,654,16.15,-.27,15.34,18.7,.49,16.43],[14985,402,19.44,-.27,15.57,21.82,.53,16.73],[15387,129,19.65,-.27,-3.08,21.48,.44,-2.83],[15516,519,19.08,-.27,-3.97,21.8,.46,-2.96],[16035,516,22.06,-.27,-4.14,24.57,.59,-2.94],[16551,57,22.76,-.27,-3.08,23.15,.13,-2.81],[16608,15,22.89,-.11,15.21,24.56,.31,15.49],[16623,600,21.71,-.27,15.42,24.64,.55,16.81],[17223,654,24.47,-.27,15.36,27.1,.42,16.35],[17877,30,24.54,-.27,15.19,25.9,.41,15.51],[17907,12,24.88,0,-3.11,27.11,.36,-2.79],[17919,714,24.47,-.27,-4.09,27.38,.52,-2.95],[18633,384,27.25,-.27,-4.16,29.8,.51,-2.99],[19017,501,29.36,-.27,-3.06,30.22,.55,-.31],[19518,321,29.44,-.27,-.41,30.19,.47,1.58],[19839,123,29.77,-.27,2.21,30.15,.43,3.53],[19962,105,29.39,-.27,6.31,30.16,.34,7.52],[20067,171,29.41,-.27,7.52,30.19,.51,9.46],[20238,684,29.35,-.27,10.34,30.19,.55,12.87],[20922,333,29.42,-.27,12.78,30.26,.55,15.49],[21255,477,27.63,-.27,15.42,30.21,.59,16.56],[21732,174,30.05,-.27,12.78,30.67,.5,15.07],[21906,438,29.95,-.27,10.94,30.82,.56,12.83],[22344,411,29.98,-.27,7.49,30.69,.48,10],[22755,366,30.05,-.27,6.1,30.85,.56,7.56],[23121,120,30.03,-.27,2.31,30.67,.51,4.6],[23241,237,30.01,-.27,-.45,30.88,.58,1.96],[23478,93,30.03,-.27,-.94,30.43,.37,-.32]],"349":[[0,3,-3.41,.1,-3.41,-3.19,.28,-3.34],[3,78,-3.51,-.27,-2.84,-3.18,.54,-1.62],[81,165,-3.73,-.27,1.41,-3.12,.49,2.33],[246,321,-3.68,-.27,2.18,-3.13,.53,4.89],[567,249,-3.68,-.27,4.88,-3.13,.43,7.29],[816,24,-3.55,-.27,9.13,-3.19,.35,10.24],[840,252,-3.65,-.27,10.43,-3.16,.42,12.85],[1092,141,-3.67,-.27,12.77,-3.14,.42,15.27],[1233,330,-3.21,-.27,15.37,-.37,.43,16.09],[1563,480,-3.31,-.27,12.76,-2.43,.46,15.51],[2043,573,-3.33,-.27,10.11,-2.54,.57,12.87],[2616,789,-3.4,-.27,7.45,-2.47,.55,10.27],[3405,564,-3.38,-.27,4.8,-2.53,.4,7.59],[3969,327,-3.33,-.27,2.69,-2.45,.53,4.82],[4296,489,-3.35,-.27,-.45,-2.46,.46,2.27],[4785,570,-3.4,-.27,-3.08,-1.7,.51,-.3],[5355,396,-3.35,-.27,-3.57,-1.06,.28,-2.95],[5751,477,-.4,-.27,-4.11,1.7,.53,-2.97],[6228,9,1.02,.01,-3.08,1.44,.21,-2.88],[6237,729,-.31,-.27,15.47,2.29,.55,16.62],[6966,321,3.45,-.27,15.5,5.15,.52,16.44],[7287,3,4.6,.14,-3.1,4.69,.33,-2.86],[7290,891,2.23,-.27,-4.04,5.13,.53,-2.91],[8181,900,5,-.27,-4.17,7.89,.44,-2.93],[9081,90,5.18,-.27,-3.08,7.89,.43,-2.82],[9171,3,4.99,.03,16.08,5.24,.18,16.17],[9174,678,8.52,-.27,15.3,10.68,.34,16.64],[9852,72,7.84,-.27,-3.06,8.93,.11,-2.86],[9924,639,7.83,-.27,-4.13,10.68,.47,-3],[10563,717,10.62,-.27,-4.12,13.46,.54,-2.95],[11280,54,12.07,-.27,15.18,12.9,.53,15.52],[11334,645,10.6,-.27,15.31,13.27,.57,16.76],[11979,864,13.59,-.27,15.31,16.27,.51,16.77],[12843,24,13.84,-.27,15.2,16.3,.47,15.53],[12867,84,14.46,-.27,-3.09,16.06,.29,-2.75],[12951,933,13.37,-.27,-4.09,16.25,.45,-2.97],[13884,402,16.16,-.27,-4.1,19.05,.45,-3],[14286,42,16.28,-.27,-3.06,16.65,.16,-2.86],[14328,15,18.37,-.27,15.18,18.67,.21,15.5],[14343,717,16.16,-.27,15.38,18.79,.54,16.68],[15060,639,19.26,-.27,15.35,21.73,.53,16.76],[15699,9,21.32,.04,15.22,21.74,.38,15.52],[15708,9,19.8,.09,-3.07,20.23,.28,-2.84],[15717,807,18.92,-.27,-3.97,21.64,.51,-3],[16524,783,21.69,-.27,-4.13,24.56,.5,-2.91],[17307,69,22.81,-.27,15.11,24.57,.49,15.5],[17376,561,22.16,-.27,15.38,24.57,.59,16.65],[17937,567,24.51,-.27,15.41,27.25,.56,16.78],[18504,18,24.5,-.27,15.24,25.64,.56,15.51],[18522,996,24.5,-.27,-4.1,27.32,.53,-2.97],[19518,576,27.23,-.27,-4.1,30.13,.52,-3.01],[20094,297,29.58,-.27,-3.08,30.16,.51,-1.16],[20391,339,29.54,-.27,-.14,30.17,.41,2.23],[20730,435,29.69,-.27,2.46,30.23,.55,4.58],[21165,387,29.29,-.27,5.25,30.15,.46,7.59],[21552,393,29.34,-.27,7.48,30.23,.42,10.24],[21945,537,29.35,-.27,10.07,30.18,.51,12.9],[22482,417,29.39,-.27,12.74,30.24,.54,15.04],[22899,567,27.28,-.27,15.62,29.56,.48,16.82],[23466,348,30.08,-.27,12.67,30.99,.5,15.44],[23814,477,29.99,-.27,10.69,30.87,.54,12.92],[24291,324,30.02,-.27,7.43,30.77,.51,10.11],[24615,357,29.99,-.27,4.89,30.85,.53,7.61],[24972,213,30.05,-.27,2.57,30.47,.57,4.49],[25185,390,30.06,-.27,.01,30.8,.5,2.3],[25575,315,30.01,-.27,-3.04,30.71,.42,-.72],[25890,192,30.04,-.27,-3.95,30.77,.46,-3]],"350":[[0,12,-3.39,-.03,-1.44,-3.23,.19,-.33],[12,300,-3.63,-.27,-.38,-3.14,.42,2.12],[312,84,-3.59,-.27,2.7,-3.17,.13,4.49],[396,3,-3.42,0,6.86,-3.17,.14,6.93],[399,270,-3.69,-.27,7.47,-3.2,.57,10.29],[669,222,-3.61,-.27,10.48,-3.15,.35,12.57],[891,141,-3.64,-.27,13.23,-3.11,.3,14.26],[1032,18,-3.53,-.27,15.65,-3.21,.06,15.89],[1050,1083,-3.31,-.27,15.43,-.41,.48,16.75],[2133,537,-3.35,-.27,13.02,-2.56,.45,15.48],[2670,669,-3.32,-.27,10.07,-2.37,.49,12.78],[3339,297,-3.39,-.27,8.63,-2.43,.45,10.25],[3636,726,-3.35,-.27,4.83,-2.41,.52,7.28],[4362,489,-3.31,-.27,2.2,-2.46,.5,4.75],[4851,654,-3.34,-.27,-.46,-2.48,.48,2.29],[5505,465,-3.33,-.27,-3.08,-1.79,.51,-.32],[5970,756,-3.16,-.27,-4.21,-.36,.55,-2.95],[6726,624,-.53,-.27,-4.13,2.35,.53,-2.96],[7350,807,-.59,-.27,15.66,2.33,.49,16.64],[8157,816,2.2,-.27,15.6,4.86,.57,16.78],[8973,78,2.88,-.27,-3.1,4.69,.4,-2.76],[9051,831,2.26,-.27,-4,5.13,.58,-2.89],[9882,708,5.21,-.27,-4.15,7.33,.55,-2.98],[10590,21,5.66,-.27,-3.05,6.05,.51,-2.84],[10611,81,5.11,-.27,15.82,5.43,.45,16.13],[10692,495,8.17,-.27,15.56,10.68,.5,16.73],[11187,435,7.87,-.27,-4.09,10.69,.54,-2.94],[11622,903,10.55,-.27,-4.13,13.5,.53,-2.99],[12525,33,12.1,-.27,-3.06,12.4,.56,-2.79],[12558,9,11.71,.12,15.26,11.98,.51,15.5],[12567,792,10.59,-.27,15.42,13.45,.52,16.73],[13359,711,13.32,-.27,15.39,16.24,.43,16.74],[14070,21,13.35,-.27,-3.09,14.29,.22,-2.83],[14091,795,13.37,-.27,-4.2,16.13,.54,-2.92],[14886,582,16.42,-.27,-4.14,19.03,.52,-3.01],[15468,33,18.21,-.27,-3.06,18.56,.49,-2.74],[15501,465,16.17,-.27,15.34,19.01,.32,16.68],[15966,540,18.93,-.27,15.39,21.84,.57,16.81],[16506,6,19.53,.03,-3.1,19.72,.29,-2.85],[16512,1152,18.91,-.27,-4.2,21.82,.56,-2.87],[17664,267,21.71,-.27,-4.19,23.58,.48,-2.98],[17931,66,22.48,-.27,-3.06,23.03,.49,-2.74],[17997,9,21.99,.09,15.22,22.28,.43,15.48],[18006,624,21.65,-.27,15.38,24.58,.43,16.8],[18630,717,25.29,-.27,15.45,27.41,.47,16.8],[19347,9,26.84,.11,15.32,27.2,.37,15.5],[19356,9,26.34,-.01,-3.08,26.65,.24,-2.82],[19365,396,24.78,-.27,-3.92,26.84,.34,-2.95],[19761,729,27.68,-.27,-3.99,30.11,.58,-3.12],[20490,354,29.34,-.27,-2.88,30.19,.51,-1.14],[20844,186,29.6,-.27,-.23,30.18,.57,2.18],[21030,540,29.38,-.27,2.3,30.2,.51,4.69],[21570,84,29.7,-.27,6.08,30.18,.23,7.27],[21654,315,29.36,-.27,8.01,30.18,.52,10.04],[21969,576,29.32,-.27,10.83,30.2,.55,12.93],[22545,309,28.48,-.27,12.73,30.17,.54,15.5],[22854,438,27.26,-.27,15.42,29.94,.52,16.68],[23292,405,29.96,-.27,12.86,30.91,.45,15.04],[23697,219,30.05,-.27,10.69,30.84,.4,12.01],[23916,90,30.03,-.27,8.5,30.34,.52,10.03],[24006,321,30.04,-.27,5.66,30.91,.43,7.45],[24327,591,29.99,-.27,2.19,30.88,.47,4.52],[24918,531,30.01,-.27,-.43,30.97,.59,2.31],[25449,390,30.01,-.27,-2.97,30.95,.51,-.35]],"351":[[0,93,-3.5,-.27,-3.9,-3.21,.46,-2.96],[93,51,-3.58,-.27,-2.48,-3.24,.35,-1.93],[144,201,-3.63,-.27,.44,-3.17,.34,1.79],[345,153,-3.65,-.27,3.51,-3.13,.47,4.95],[498,216,-3.75,-.27,4.86,-3.2,.51,7.58],[714,180,-3.72,-.27,7.51,-3.22,.3,9.85],[894,105,-3.66,-.27,10.34,-3.17,.58,12.18],[999,306,-3.74,-.27,12.69,-3.12,.46,15.5],[1305,75,-3.63,-.27,15.35,-3.21,.23,15.78],[1380,795,-3.31,-.27,15.39,-.53,.53,16.69],[2175,768,-3.41,-.27,12.71,-2.41,.47,15.49],[2943,300,-3.34,-.27,10.13,-2.56,.54,12.43],[3243,153,-3.35,-.27,7.48,-2.88,.53,9.81],[3396,768,-3.36,-.27,5.56,-2.53,.59,7.59],[4164,879,-3.4,-.27,2.44,-2.39,.37,4.98],[5043,609,-3.35,-.27,-.51,-2.44,.5,2.17],[5652,435,-3.3,-.27,-2.91,-2.47,.58,-.61],[6087,1041,-3.3,-.27,-4.1,-1.04,.48,-2.95],[7128,765,-.02,-.27,-4.16,2.33,.51,-2.97],[7893,9,.61,-.27,-3.09,.82,.22,-2.76],[7902,810,-.61,-.27,15.54,2.41,.55,16.48],[8712,567,2.18,-.27,15.48,5.1,.48,16.71],[9279,30,2.31,-.27,-3.1,4.05,.25,-2.82],[9309,834,2.26,-.27,-4.13,5.15,.59,-2.98],[10143,879,5.02,-.27,-4.18,7.91,.5,-2.93],[11022,81,5.07,-.27,15.84,5.58,.52,16.21],[11103,486,8.43,-.27,15.37,10.52,.45,16.52],[11589,87,8.39,-.27,-3.08,10.09,.58,-2.78],[11676,879,7.84,-.27,-4.03,10.45,.59,-2.97],[12555,405,11.17,-.27,-4.04,12.78,.42,-3.08],[12960,516,10.75,-.27,15.42,13.48,.55,16.68],[13476,1125,13.27,-.27,15.3,15.46,.55,16.77],[14601,60,13.39,-.27,15.19,14.82,.59,15.49],[14661,567,13.65,-.27,-3.96,16.15,.53,-2.94],[15228,897,16.23,-.27,-4.15,19.04,.6,-2.93],[16125,60,16.73,-.27,-3.11,19.02,.42,-2.81],[16185,330,16.37,-.27,15.46,19.02,.48,16.83],[16515,1212,18.88,-.27,15.33,21.8,.59,16.67],[17727,3,20.9,.06,15.26,20.96,.23,15.53],[17730,30,18.93,-.27,-3.12,21.7,.39,-2.78],[17760,1029,18.9,-.27,-4.17,21.9,.55,-2.92],[18789,642,21.7,-.27,-4.12,24.61,.5,-2.97],[19431,6,23.68,-.11,-3.08,23.94,-.01,-2.88],[19437,9,23.24,-.08,15.27,23.62,.15,15.48],[19446,876,21.73,-.27,15.42,24.56,.56,16.71],[20322,987,24.71,-.27,15.38,27.24,.53,16.74],[21309,66,24.71,-.27,15.15,25.28,.41,15.52],[21375,54,25.74,-.27,-3.05,26.11,.23,-2.88],[21429,1008,24.46,-.27,-4.15,27.36,.54,-2.97],[22437,972,27.35,-.27,-4.11,30.15,.48,-2.97],[23409,399,29.49,-.27,-2.71,30.22,.57,-.33],[23808,435,29.27,-.27,-.29,30.21,.46,1.43],[24243,402,29.37,-.27,2.21,30.2,.53,4.95],[24645,165,29.58,-.27,4.82,30.22,.41,7.59],[24810,237,29.47,-.27,7.44,30.17,.4,9.84],[25047,177,29.5,-.27,10.3,30.16,.41,12.61],[25224,162,29.27,-.27,13.44,29.88,.43,14.31],[25386,723,27.7,-.27,15.34,30.18,.57,16.81],[26109,6,30.04,.19,15.61,30.3,.48,15.71],[26115,81,30.31,-.27,14.03,30.92,.4,14.49],[26196,546,30.02,-.27,10.1,30.85,.52,12.9],[26742,414,30.02,-.27,7.52,30.81,.52,10.23],[27156,99,30.02,-.27,4.85,30.47,.53,7.54],[27255,228,30.02,-.27,3.2,30.86,.55,4.94],[27483,621,29.98,-.27,-.45,30.83,.56,1.83],[28104,489,29.97,-.27,-2.57,30.78,.43,-.38],[28593,81,30.23,-.27,-4.03,30.73,.56,-3.49]],"352":[[0,63,-3.56,-.27,-3.62,-3.23,.31,-3.17],[63,240,-3.77,-.27,-2.23,-3.17,.43,-.62],[303,15,-3.45,-.27,.74,-3.19,.42,1.08],[318,30,-3.58,-.27,3.76,-3.22,.39,4.93],[348,258,-3.58,-.27,4.85,-3.2,.46,6.82],[606,252,-3.55,-.27,8.09,-3.19,.4,9.55],[858,219,-3.6,-.27,10.24,-3.13,.45,10.84],[1077,240,-3.64,-.27,12.87,-3.11,.49,15.4],[1317,78,-3.52,-.27,15.6,-3.21,.55,16.03],[1395,816,-3.3,-.27,15.33,-.36,.51,16.66],[2211,567,-3.33,-.27,12.72,-2.44,.53,15.37],[2778,189,-3.34,-.27,10.37,-2.53,.31,12.89],[2967,396,-3.34,-.27,7.63,-2.56,.52,10.14],[3363,282,-3.32,-.27,4.88,-2.42,.49,7.11],[3645,243,-3.3,-.27,2.18,-2.55,.44,4.93],[3888,387,-3.32,-.27,.47,-2.62,.46,2.31],[4275,216,-3.32,-.27,-3.08,-.49,.54,-.76],[4491,852,-3.3,-.27,-4.15,-.37,.54,-2.94],[5343,849,-.57,-.27,-4.04,2.44,.5,-2.91],[6192,36,-.34,-.27,-3.07,1.25,.35,-2.78],[6228,711,-.54,-.27,15.43,2.33,.52,16.61],[6939,987,2.26,-.27,15.51,5.15,.55,16.78],[7926,57,3.02,-.27,-3.1,4.67,.2,-2.87],[7983,927,2.24,-.27,-4.17,4.95,.54,-2.97],[8910,396,5.16,-.27,-4.16,7.91,.54,-3.09],[9306,81,4.99,-.27,15.83,5.55,.26,16.3],[9387,405,8.75,-.27,15.37,10.45,.55,16.48],[9792,618,7.8,-.27,-4.1,10.7,.49,-2.88],[10410,690,10.6,-.27,-4.1,13.49,.49,-2.94],[11100,3,11.23,-.05,15.3,11.38,.07,15.51],[11103,888,10.88,-.27,15.3,13.22,.53,16.7],[11991,1209,13.46,-.27,15.33,16.28,.59,16.79],[13200,6,15.35,-.13,15.26,16.07,.29,15.54],[13206,15,14.06,-.1,-3.07,14.72,.45,-2.83],[13221,942,13.34,-.27,-4.05,16.22,.49,-2.95],[14163,576,16.14,-.27,-3.86,18.48,.59,-2.97],[14739,84,17.5,-.27,-3.07,18.56,.51,-2.8],[14823,489,16.25,-.27,15.66,19.05,.52,16.61],[15312,1023,18.93,-.27,15.34,21.64,.5,16.72],[16335,27,20.23,-.27,15.24,21.15,.18,15.5],[16362,405,19.32,-.27,-3.76,20.68,.45,-2.96],[16767,564,21.93,-.27,-4.19,24.64,.52,-3],[17331,18,23.44,-.27,15.22,24.44,.23,15.51],[17349,543,23.03,-.27,15.39,24.67,.52,16.82],[17892,297,24.45,-.27,15.5,27.36,.57,16.76],[18189,102,25.95,-.27,-3.06,27.19,.52,-2.72],[18291,873,24.44,-.27,-4.03,27.26,.55,-2.96],[19164,765,27.26,-.27,-4.14,30.22,.55,-2.92],[19929,522,28.75,-.27,-3.12,30.18,.54,-.36],[20451,51,29.37,-.27,-.43,30.17,.44,1.84],[20502,549,29.52,-.27,2.24,30.19,.49,4.91],[21051,90,29.82,-.27,4.88,30.15,.36,7.58],[21141,567,29.45,-.27,7.46,30.23,.5,10.01],[21708,243,29.31,-.27,11.38,30.18,.56,12.84],[21951,183,27.94,-.27,13.22,30.17,.51,15.49],[22134,255,27.22,-.27,15.39,28.8,.36,16.67],[22389,405,29.97,-.27,13.35,30.56,.48,15.19],[22794,81,30.19,-.27,10.25,30.62,.36,10.58],[22875,483,29.96,-.27,7.66,30.7,.53,9.85],[23358,399,30.03,-.27,4.8,30.67,.46,7.48],[23757,498,30.01,-.27,2.19,30.69,.55,4.15],[24255,297,29.99,-.27,-.45,30.72,.54,2.35],[24552,417,30.01,-.27,-3.07,30.85,.53,-.35],[24969,303,30.03,-.27,-4.17,30.93,.29,-3]],"353":[[0,33,-3.46,-.31,-3.94,-2.9,-.24,-3],[33,201,-3.47,-.31,-3.03,-2.9,-.24,-.02],[234,240,-3.47,-.31,-.64,-3.22,-.24,2.36],[474,243,-3.47,-.31,1.74,-3.22,-.24,5.33],[717,231,-3.47,-.31,4.11,-3.17,-.24,7.7],[948,234,-3.47,-.31,6.49,-3.22,-.24,11.26],[1182,222,-3.47,-.31,10.05,-3.22,-.24,13.64],[1404,231,-3.47,-.31,12.42,-3.2,-.24,16.01],[1635,21,-3.47,-.31,15.39,-3.32,-.24,16.01],[1656,465,-3.47,-.31,15.39,-.17,-.24,16.55],[2121,351,-3.37,-.31,12.42,-2.67,-.24,16.01],[2472,390,-3.32,-.31,10.05,-2.67,-.24,13.64],[2862,420,-3.37,-.31,6.49,-2.67,-.24,11.26],[3282,405,-3.47,-.31,4.11,-2.67,-.24,7.7],[3687,429,-3.37,-.31,1.74,-2.67,-.24,5.33],[4116,390,-3.32,-.31,-.64,-2.67,-.24,2.36],[4506,411,-3.47,-.31,-3.06,.83,-.24,-.02],[4917,573,-3.46,-.31,-3.94,.83,-.24,-3],[5490,801,-1.33,-.31,-3.94,2.96,-.24,-3],[6291,177,-1.33,-.31,-3.06,2.96,-.24,-3],[6468,618,-.7,-.31,15.64,2.32,-.24,16.55],[7086,582,2.29,-.31,15.64,5.31,-.24,16.55],[7668,159,1.86,-.31,-3.06,5.09,-.24,-3],[7827,765,1.86,-.31,-3.94,5.09,-.24,-3],[8592,840,5.06,-.31,-3.94,8.29,-.24,-3],[9432,156,5.06,-.31,-3.06,8.29,-.24,-3],[9588,36,4.78,-.31,15.64,5.31,-.24,16.55],[9624,285,8.46,-.31,15.4,11.13,-.24,16.58],[9909,93,8.46,-.31,15.4,11.13,-.24,15.47],[10002,183,7.19,-.31,-3.06,11.49,-.24,-3],[10185,981,7.19,-.31,-3.94,11.49,-.24,-3],[11166,822,9.33,-.31,-3.94,13.62,-.24,-3],[11988,174,9.33,-.31,-3.06,13.62,-.24,-3],[12162,186,10.44,-.31,15.4,13.77,-.24,15.47],[12348,564,10.44,-.31,15.4,13.77,-.24,16.58],[12912,591,13.08,-.31,15.4,16.4,-.24,16.58],[13503,189,13.08,-.31,15.4,16.4,-.24,15.47],[13692,153,13.06,-.31,-3.06,16.82,-.24,-3],[13845,723,13.06,-.31,-3.94,16.82,-.24,-3],[14568,906,15.72,-.31,-3.94,20.02,-.24,-3],[15474,186,15.72,-.31,-3.06,20.02,-.24,-3],[15660,165,16.37,-.31,15.4,19.04,-.24,15.47],[15825,495,16.37,-.31,15.4,19.04,-.24,16.58],[16320,495,19.01,-.31,15.4,21.68,-.24,16.58],[16815,165,19.01,-.31,15.4,21.68,-.24,15.47],[16980,168,17.85,-.31,-3.06,22.15,-.24,-3],[17148,942,17.85,-.31,-3.94,22.15,-.24,-3],[18090,753,21.59,-.31,-3.94,24.81,-.24,-3],[18843,153,21.59,-.31,-3.06,24.81,-.24,-3],[18996,189,21.65,-.31,15.4,24.97,-.24,15.47],[19185,591,21.65,-.31,15.4,24.97,-.24,16.58],[19776,504,24.28,-.31,15.4,27.61,-.24,16.58],[20280,168,24.28,-.31,15.4,27.61,-.24,15.47],[20448,180,24.25,-.31,-3.06,27.48,-.24,-3],[20628,858,24.25,-.31,-3.94,27.48,-.24,-3],[21486,591,26.38,-.31,-3.94,30.68,-.24,-3],[22077,408,26.38,-.31,-3.06,30.68,-.24,-.02],[22485,330,29.56,-.31,-.65,30.41,-.24,2.35],[22815,321,29.56,-.31,1.72,30.2,-.24,5.31],[23136,297,29.56,-.31,4.09,30.14,-.24,7.68],[23433,324,29.56,-.31,6.46,30.17,-.24,11.23],[23757,342,29.56,-.31,10.02,30.24,-.24,13.6],[24099,342,26.92,-.31,12.39,30.31,-.24,15.97],[24441,393,26.92,-.31,15.35,30.31,-.24,16.58],[24834,48,29.92,-.31,15.35,30.68,-.24,15.97],[24882,261,29.9,-.31,12.39,30.68,-.24,15.97],[25143,360,29.83,-.31,10.02,30.68,-.24,13.6],[25503,330,29.97,-.31,6.46,30.68,-.24,11.23],[25833,339,30.04,-.31,4.09,30.68,-.24,7.68],[26172,351,29.97,-.31,1.72,30.68,-.24,5.31],[26523,300,29.97,-.31,-.65,30.68,-.24,2.35],[26823,255,29.58,-.31,-3.04,30.68,-.24,-.02],[27078,78,29.58,-.31,-3.94,30.68,-.24,-3]],"355":[[0,90,-.51,-.32,7.7,-.48,-.24,9.95],[90,99,-.51,-.32,4.51,-.48,-.24,7.73],[189,111,-.51,-.32,2.13,-.48,-.24,5.18],[300,108,-.51,-.32,-.5,-.48,-.24,2.7],[408,153,-.51,-.32,-.5,2.49,-.24,-.35],[561,981,-.51,-.32,-.5,3.19,-.24,2.57],[1542,1083,-.51,-.32,1.99,3.19,-.24,5.18],[2625,474,-.51,-.32,4.67,2.58,-.24,7.89],[3099,1161,-.51,-.32,7.22,3.02,-.24,9.95],[4260,1251,2.07,-.32,7.3,5.64,-.24,9.95],[5511,510,2.12,-.32,4.67,5.21,-.24,7.73],[6021,1116,2.12,-.32,1.99,5.64,-.24,5.18],[7137,999,1.86,-.32,-.5,5.45,-.24,2.57],[8136,168,1.86,-.32,-.5,5.45,-.24,-.35],[8304,162,4.83,-.32,-.5,7.82,-.24,-.35],[8466,969,4.83,-.32,-.5,8.7,-.24,2.43],[9435,1104,4.74,-.32,1.99,8.7,-.24,5.18],[10539,486,5.18,-.32,4.75,7.83,-.24,7.89],[11025,1128,4.66,-.32,7.22,8.27,-.24,10.46],[12153,369,5.73,-.33,9.94,8.08,-.24,12.97],[12522,309,5.73,-.33,12.58,8.02,-.25,15.91],[12831,189,5.73,-.33,15.14,8.02,-.25,16.64],[13020,39,7.7,-.33,15.14,8.02,-.25,16.64],[13059,93,7.7,-.33,12.94,8.02,-.25,15.91],[13152,294,7.24,-.33,10,10.91,-.24,12.97],[13446,1617,7.24,-.32,7.3,11.07,-.24,10.46],[15063,552,7.8,-.32,4.67,10.89,-.24,7.73],[15615,1155,7.36,-.32,1.99,10.89,-.24,5.18],[16770,747,7.75,-.32,-.5,10.77,-.24,2.43],[17517,51,7.79,-.32,-.5,9.01,-.24,-.35],[17568,501,10.51,-.32,.5,14.21,-.24,2.57],[18069,1110,9.99,-.32,1.99,14.21,-.24,5.18],[19179,504,10.42,-.32,4.67,13.51,-.24,7.89],[19683,1632,9.99,-.32,7.22,13.74,-.24,10.46],[21315,279,10.48,-.32,10.06,13.74,-.24,10.95],[21594,258,12.9,-.32,9.94,16.97,-.24,10.95],[21852,1587,12.9,-.32,7.22,17.01,-.24,10.34],[23439,474,13.49,-.32,4.67,16.14,-.24,7.89],[23913,690,13.26,-.32,2.13,17.01,-.24,5.18],[24603,201,13.26,-.32,.5,14.21,-.24,2.7],[24804,426,16.11,-.32,3.87,19.2,-.24,5.18],[25230,528,16.11,-.32,4.67,19.2,-.24,7.73],[25758,1542,16.1,-.32,7.3,19.4,-.24,10.4],[27300,252,16.14,-.32,9.94,19.4,-.24,10.95],[27552,126,18.56,-.32,9.87,20.21,-.24,10.95],[27678,1605,18.56,-.32,7.3,22.45,-.24,10.46],[29283,528,18.73,-.32,4.75,21.82,-.24,7.73],[29811,441,18.73,-.32,3.87,22.26,-.24,5.18],[30252,405,21.36,-.32,3.87,24.88,-.24,5.18],[30657,456,21.79,-.32,4.67,24.45,-.24,7.73],[31113,1215,21.15,-.32,7.3,24.98,-.24,9.95],[32328,1239,23.98,-.32,7.22,27.51,-.24,9.95],[33567,498,24.42,-.32,4.67,27.51,-.24,7.89],[34065,405,23.98,-.32,3.87,27.51,-.24,5.1],[34470,42,27.04,-.32,3.87,27.51,-.24,5.18],[34512,123,27.04,-.32,4.51,27.51,-.24,7.73],[34635,117,27.04,-.32,7.7,27.51,-.24,9.95]],"361":[[0,900,3.96,.35,14.05,4.05,.39,14.16],[900,900,9.87,.35,14.05,9.96,.39,14.16],[1800,900,14.51,.35,14.05,14.6,.39,14.16],[2700,900,19.79,.35,14.05,19.88,.39,14.16],[3600,900,24.35,.35,14.05,24.44,.39,14.16]],"365":[[0,2118,-4.07,-.16,7.69,-3.23,.19,8.21],[2118,8709,-1.95,-.32,12.76,-.79,.85,13.73],[10827,843,-1.55,.07,12.52,-1.26,.43,12.85],[11670,14256,-3.29,-.32,7.5,-1.95,1.06,9.07],[25926,576,-2.47,.21,7.31,-2.16,.49,7.56],[26502,5916,-2.89,-.29,2.2,-1.51,1.37,2.76],[32418,8094,-2.87,-.3,1.34,-1.59,1,2.3],[40512,14010,1.53,-.3,-2.8,2.19,.5,-2.12],[54522,9915,.39,-.31,9.65,1.62,.23,10.2],[64437,45375,.09,-.32,10.14,2.07,.48,11.01],[109812,2103,3.56,-.22,-3.07,5.08,.68,-2.8],[111915,11991,3.52,-.3,-3.84,5.11,1.05,-2.99],[123906,7524,5.06,-.3,-3.75,5.98,1.01,-3],[131430,2010,5.16,-.29,-3.07,5.87,.43,-2.62],[133440,171,10.54,-.21,11.2,10.68,.04,11.54],[133611,57,10.57,.26,-2.79,10.67,.45,-2.37],[133668,204,10.93,-.16,-3.17,11.14,.92,-2.99],[133872,13749,10.62,-.3,-3.06,11.73,.9,-2.24],[147621,26397,10.6,-.3,10.77,11.98,.56,11.62],[174018,5049,14.7,-.31,-3.07,15.16,.48,-2.71],[179067,4503,14.61,-.3,-3.39,15.36,.2,-3],[183570,4413,18.31,-.32,-3.67,19.02,.73,-2.99],[187983,2913,18.48,-.24,-3.07,19,.89,-2.71],[190896,4830,19.55,-.3,10.14,20.2,.5,10.72],[195726,9180,19.48,-.3,9.73,20.33,.76,10.2],[204906,627,18.96,-.06,-2.98,19.17,.23,-2.71],[205533,1599,18.93,-.22,-3.76,19.46,.46,-3.02],[207132,14004,21.87,-.3,-3.9,22.96,.85,-3.02],[221136,6,22.43,.64,-3.05,22.46,.68,-3.01],[221142,12051,25.23,-.3,10.14,26.22,.75,10.8],[233193,1959,25.58,-.24,9.99,26.21,.46,10.2],[235152,12057,26.18,-.3,-3.08,27.36,1.35,-1.89],[247209,783,27.02,.17,-3.25,27.35,.89,-2.97],[247992,36,27.31,.49,-3.09,27.42,.62,-3.02],[248028,14019,27.29,-.31,-2.78,29.53,1.56,-.37],[262047,6546,28.3,-.27,-.41,30.15,.99,2.3],[268593,591,29.74,-.13,2.21,30.12,.36,2.43],[269184,7647,29.19,-.3,6.41,30.15,1.28,7.57],[276831,66,29.19,-.12,7.49,30.12,.37,7.61],[276897,8985,28.95,-.32,11.86,30.04,.8,12.83],[285882,567,29.27,.05,12.79,29.51,.4,13.01],[286449,426,30.08,-.1,7.47,30.34,1.34,7.7],[286875,5871,30.03,-.29,6.35,30.62,1.28,7.58],[292746,828,30.08,-.16,2.2,30.46,.41,2.46],[293574,2778,30.06,-.3,1.58,30.47,.32,2.3]],"400":[[0,18456,-.01,-.01,-.01,2.43,2.76,2.31],[18456,19128,-.01,-.01,2.17,2.41,2.76,4.94],[37584,18864,-.01,-.01,4.81,2.41,2.76,7.61],[56448,18096,-.01,-.01,7.47,2.32,2.76,9.46],[74544,11472,2.2,-.01,8.99,5.18,2.76,9.46],[86016,11346,2.16,-.01,4.79,5.14,2.76,5.99],[97362,13266,2.16,-.01,3.46,5.14,2.76,4.99],[110628,10386,2.2,-.01,-.01,5.26,2.76,.46],[121014,19494,5.02,-.01,-.01,7.93,2.76,2.29],[140508,16824,5.01,-.01,2.26,7.92,2.76,4.64],[157332,6768,5.01,-.01,5.81,5.71,2.76,7.6],[164100,24615,5.06,-.32,7.48,7.93,2.76,10.24],[188715,3807,5.43,-.32,10.1,7.93,2.76,10.46],[192522,6909,7.8,-.01,10.1,10.69,2.76,10.46],[199431,14811,7.79,-.01,7.5,10.69,2.76,10.24],[214242,6762,8.03,-.01,4.81,8.21,2.76,7.53],[221004,25716,7.79,-.01,2.17,10.69,2.76,4.96],[246720,29082,7.78,-.01,-.01,10.72,2.76,2.38],[275802,16680,10.58,-.01,.99,13.51,2.76,2.29],[292482,13644,10.66,-.01,2.18,13.49,2.76,4.84],[306126,5340,10.6,-.01,9.99,13.44,2.76,10.24],[311466,6336,10.6,-.01,10.1,13.44,2.76,10.46],[317802,6624,13.41,-.01,10.1,16.22,2.76,10.46],[324426,5508,13.41,-.01,9.99,16.22,2.76,10.24],[329934,9852,13.35,-.01,2.18,16.32,2.76,4.84],[339786,4278,13.35,-.01,.99,13.71,2.76,2.29],[344064,3984,16.11,2.28,4.36,19.09,2.76,4.84],[348048,5583,16.19,-.01,9.99,19.06,2.76,10.24],[353631,6945,16.19,-.01,10.1,19.06,2.76,10.46],[360576,2367,18.9,-.01,10.1,19.72,2.76,10.46],[362943,20397,18.9,-.01,7.51,22,2.76,10.24],[383340,7986,19.23,-.01,4.81,19.51,2.76,7.7],[391326,10698,18.89,-.01,4.36,21.88,2.76,4.96],[402024,9954,21.63,-.01,4.36,24.62,2.76,4.93],[411978,10962,23.88,-.01,4.81,24.63,2.76,7.63],[422940,14136,21.74,-.01,7.41,24.73,2.76,9.46],[437076,14256,24.48,-.01,7.42,27.01,2.76,9.46],[451332,14250,24.44,-.01,4.81,27.01,2.76,7.58],[465582,15582,24.48,-.01,4.36,27.01,2.76,4.97]],"401":[[0,1296,-.01,-.01,.43,3.24,.08,3.21],[1296,1878,.43,-.01,1.39,3.91,.08,5.14],[3174,1884,.43,-.01,4.71,3.91,.08,8.06],[5058,1194,-.01,-.01,7.14,2.97,.08,9.01],[6252,498,-.01,-.01,8.97,5.91,.08,9.01],[6750,1908,.44,-.01,5.31,5.46,.08,6],[8658,2100,.44,-.01,3.45,5.46,.08,4.64],[10758,402,-.01,-.01,.43,6.46,.08,.48],[11160,2034,3.21,-.01,.43,8.51,.08,4.64],[13194,2964,4.69,-.01,.44,8.81,.08,4.65],[16158,1236,4.69,-.01,5.8,5.73,.08,8.51],[17394,1818,4.41,-.01,5.81,7.9,.08,10.01],[19212,2118,7.74,-.01,6.51,10.81,.08,10.01],[21330,1212,8.02,-.01,4.61,8.23,.08,8.51],[22542,3876,7.19,-.01,1.44,11.39,.08,5.04],[26418,2772,7.24,-.01,.43,11.26,.08,3.19],[29190,1242,9.49,-.01,1.43,13.71,.08,2.79],[30432,2238,9.49,-.01,1.44,13.26,.08,4.84],[32670,1110,10.53,-.01,9.97,13.44,.08,10.01],[33780,1392,13.41,-.01,9.97,16.71,.08,10.01],[35172,174,12.86,-.01,1.43,13.71,.08,1.48],[35346,1590,15.7,-.01,9.97,19.19,.08,10.01],[36936,2166,18.64,-.01,6.36,23.37,.08,10.01],[39102,1248,19.22,-.01,4.81,19.53,.08,9.01],[40350,888,19.22,-.01,4.81,21.78,.08,4.94],[41238,666,21.64,-.01,4.81,25.16,.08,4.94],[41904,1356,23.87,-.01,4.81,25.06,.08,7.81],[43260,1788,19.69,-.01,7.04,27.01,.08,9.01],[45048,1152,23.34,-.01,4.81,27.01,.08,9.01],[46200,2046,24.04,-.01,4.81,26.57,.08,9.01],[48246,1242,24.26,-.01,4.81,27.01,.08,4.97]],"434":[[0,5700,-.01,-.33,-.01,2.43,.01,2.31],[5700,3e3,-.01,-.33,2.17,.46,.01,4.94],[8700,3048,-.01,-.33,4.81,.46,.01,7.61],[11748,5532,-.01,-.33,7.47,2.32,.01,9.46],[17280,5076,2.2,-.33,8.99,5.18,.01,9.46],[22356,4500,2.2,-.33,-.01,5.26,.01,.46],[26856,3732,5.02,-.33,-.01,7.89,.01,.46],[30588,3363,5.06,-.33,8.49,7.93,.01,10.24],[33951,111,7.74,-.33,10.1,7.9,.01,10.46],[34062,1704,7.87,-.33,10.1,10.69,.01,10.46],[35766,2622,7.79,-.33,8.49,10.69,.01,10.24],[38388,4476,7.86,-.33,-.01,10.72,.01,1.46],[42864,3795,10.58,-.33,.99,13.51,.01,2.29],[46659,675,13.23,-.33,2.18,13.49,.01,4.84],[47334,1335,10.54,-.33,9.99,13.44,.01,10.24],[48669,1737,10.54,-.33,10.1,13.44,.01,10.46],[50406,1737,13.41,-.33,10.1,16.22,.01,10.46],[52143,1353,13.41,-.33,9.99,16.22,.01,10.24],[53496,885,13.35,-.33,2.18,13.71,.01,4.84],[54381,801,13.35,-.33,.99,13.71,.01,2.29],[55182,1302,16.19,-.33,9.99,19.06,.01,10.24],[56484,1656,16.19,-.33,10.1,19.06,.01,10.46],[58140,399,18.9,-.33,10.1,19.72,.01,10.46],[58539,4245,18.9,-.33,8.99,22,.01,10.24],[62784,1272,19.23,-.33,4.36,21.88,.01,4.84],[64056,3840,21.63,-.33,4.36,24.62,.01,4.84],[67896,4116,21.74,-.33,8.99,24.73,.01,9.46],[72012,5406,24.48,-.33,7.42,27.01,.01,9.46],[77418,3438,26.54,-.33,4.81,27.01,.01,7.58],[80856,3108,24.48,-.33,4.36,27.01,.01,4.97]],"506":[[0,10125,-.01,-.3,-.01,2.58,0,2.31],[10125,11277,-.01,-.3,2.2,2.58,0,5],[21402,6150,-.01,-.3,4.78,2.33,0,7.64],[27552,8148,-.01,-.3,7.42,2.55,0,9.46],[35700,9612,2.09,-.3,7.42,5.18,0,9.46],[45312,6402,2.3,-.3,4.78,5.08,0,7.64],[51714,13014,2.09,-.3,2.2,5.15,0,4.99],[64728,12180,2.11,-.3,-.01,5.33,0,2.31],[76908,12180,5.02,-.3,-.01,7.98,0,2.31],[89088,13026,5.02,-.3,2.2,8.03,0,5],[102114,6522,5.05,-.3,4.78,7.93,0,7.61],[108636,6075,4.96,-.3,7.45,8.03,0,10.21],[114711,111,7.74,-.3,10.15,7.95,0,10.46],[114822,2070,7.74,-.3,10.09,10.75,0,10.46],[116892,13437,7.58,-.3,7.42,10.98,0,10.25],[130329,6504,7.79,-.3,4.78,10.67,0,7.64],[136833,13113,7.58,-.3,2.2,10.98,0,4.99],[149946,7980,7.69,-.3,-.01,10.72,0,2.31],[157926,6651,10.58,-.3,.99,13.71,0,2.31],[164577,13014,10.53,-.3,2.2,13.71,0,5],[177591,6426,10.53,-.3,4.78,13.51,0,7.64],[184017,14172,10.44,-.3,7.42,13.78,0,10.24],[198189,2139,10.54,-.3,10.09,13.74,0,10.46],[200328,2088,13.34,-.3,10.09,16.35,0,10.46],[202416,14277,13.15,-.3,7.42,16.47,0,10.24],[216693,6504,13.38,-.3,4.78,16.26,0,7.64],[223197,4161,13.26,-.3,2.2,16.47,0,5],[227358,1038,13.26,-.3,.99,13.71,0,2.31],[228396,2496,16.02,-.3,4.36,19,0,4.99],[230892,6522,16.12,-.3,4.78,19,0,7.64],[237414,13836,15.95,-.3,7.42,19.2,0,10.23],[251250,2130,15.95,-.3,10.11,19.01,0,10.46],[253380,564,18.94,-.3,10.09,19.72,0,10.46],[253944,11259,18.55,-.3,7.44,21.95,0,10.24],[265203,6408,18.97,-.3,4.8,21.74,0,7.64],[271611,2445,18.55,-.3,4.36,21.95,0,5],[274056,2439,21.71,-.3,4.36,24.7,0,4.99],[276495,6654,21.71,-.3,4.78,24.59,0,7.64],[283149,9909,21.57,-.3,7.42,24.7,0,9.46],[293058,8403,24.43,-.3,7.42,27.01,0,9.46],[301461,6396,24.56,-.3,4.78,27.01,0,7.64],[307857,2127,24.45,-.3,4.36,27.01,0,5]],"522":[[0,870,3.58,-.03,4.61,4.71,.01,5.99],[870,834,3.58,-.03,3.46,4.71,.01,5.34],[1704,636,6.49,-.03,4.36,7.21,.01,4.64],[2340,648,8.03,-.03,5.41,8.21,.01,6.54],[2988,1092,8.79,-.03,3.16,10.12,.01,4.64],[4080,636,19.23,-.03,5.56,19.51,.01,6.39],[4716,456,23.88,-.03,7.79,24.06,.01,8.41],[5172,456,25.03,-.03,6.81,25.66,.01,6.94]],"523":[[0,1020,.44,-.03,1.2,2.09,.01,1.42],[1020,468,.44,-.03,2.74,1,.01,2.96],[1488,924,.44,-.03,6.54,2.4,.01,7.33],[2412,780,1.79,-.03,7.11,4.15,.01,7.33],[3192,558,4.24,-.03,3.12,5.46,.01,3.34],[3750,870,4.24,-.03,.44,5.46,.01,1.42],[4620,570,4.66,-.03,.44,5.46,.01,1.42],[5190,270,4.84,-.03,3.12,5.46,.01,3.34],[5460,126,5.23,-.03,7.5,5.46,.01,7.53],[5586,234,5.23,-.03,7.5,5.46,.01,7.72],[5820,1974,8.19,-.03,7.68,11.06,.01,9.06],[7794,1182,8.85,-.03,5.57,11.06,.01,7.52],[8976,1704,9,-.03,2.2,11.07,.01,4.34],[10680,564,8.19,-.03,1.44,10.93,.01,2.28],[11244,432,10.09,-.03,2.2,13.26,.01,2.29],[11676,1932,10.09,-.03,2.2,13.26,.01,4.34],[13608,3090,10.1,-.03,5.57,13.67,.01,7.52],[16698,1530,9.98,-.03,7.69,13.74,.01,8.86],[18228,1812,13.24,-.03,7.69,16.45,.01,9.64],[20040,2979,13.24,-.03,4.81,16.64,.01,7.34],[23019,105,15.86,-.03,4.81,16.42,.01,5.03],[23124,327,15.86,-.03,4.81,18.03,.01,5.03],[23451,4371,15.65,-.03,4.81,19.26,.01,7.55],[27822,4386,15.87,-.03,7.5,19.26,.01,9.64],[32208,696,18.72,-.03,7.5,19.26,.01,8.68],[32904,2460,18.82,-.03,5.19,21.01,.01,7.53],[35364,2784,22.12,-.03,5.77,23.91,.01,7.55],[38148,1110,22.97,-.03,7.5,24.88,.01,8.48],[39258,3138,24.04,-.03,7.68,26.56,.01,8.48]],"524":[[0,1599,.44,-.03,.44,2.96,.01,2.38],[1599,75,2.21,-.03,2.16,2.36,.01,2.38],[1674,2358,.44,-.03,6.15,3.07,.01,7.33],[4032,1770,1.37,-.03,6.34,5.46,.01,7.14],[5802,1695,2.21,-.03,2.16,5.13,.01,3.49],[7497,1413,1.95,-.03,.44,5.46,.01,2.38],[8910,576,4.41,-.03,.82,5.46,.01,2],[9486,270,4.99,-.03,3.32,5.46,.01,3.49],[9756,252,4.85,-.03,6.92,5.46,.01,7.14],[10008,3756,8.19,-.03,7.87,10.72,.01,10.01],[13764,2004,8.19,-.03,4.99,11.04,.01,6.18],[15768,3798,8.19,-.03,2.97,11.61,.01,3.96],[19566,468,10.09,-.03,1.44,10.63,.01,1.66],[20034,1242,10.09,-.03,3.55,13.26,.01,4.83],[21276,2967,10.08,-.03,4.99,13.74,.01,7.55],[24243,2079,10.25,-.03,7.5,13.74,.01,9.44],[26322,4161,13.24,-.03,7.5,16.6,.01,9.83],[30483,2229,13.24,-.03,5,15.18,.01,7.55],[32712,234,18,-.03,4.81,19.26,.01,5.03],[32946,354,18,-.03,4.81,19.26,.01,5.03],[33300,2766,16.14,-.03,7.69,19.26,.01,9.64],[36066,1542,18.82,-.03,7.69,20.2,.01,9.64],[37608,1434,18.93,-.03,4.81,20.74,.01,7.53],[39042,102,18.93,-.03,4.81,19.26,.01,5.03],[39144,2268,22.34,-.03,5,23.91,.01,7.14],[41412,1356,21.85,-.03,8.07,24.87,.01,9.01],[42768,1452,24.04,-.03,7.49,26.56,.01,9.01],[44220,1560,24.97,-.03,7.1,26.56,.01,7.58]],"525":[[0,2574,.44,-.03,1.4,3.36,.01,2.19],[2574,2004,.44,-.03,2.36,3.48,.01,3.49],[4578,378,4.81,-.03,8.26,5.46,.01,8.68],[4956,1068,2.6,-.03,5.96,4.67,.01,6.18],[6024,1146,1.25,-.03,2.36,5.09,.01,3.49],[7170,3492,1.1,-.03,.82,5.46,.01,2.19],[10662,546,4.36,-.03,1.01,5.46,.01,2.19],[11208,402,5.06,-.03,2.93,5.46,.01,3.15],[11610,546,4.81,-.03,8.26,5.46,.01,8.68],[12156,2256,8.19,-.03,8.45,10.89,.01,10.01],[14412,1428,8.19,-.03,4.8,11.04,.01,7.52],[15840,1542,8.19,-.03,2.4,11.04,.01,5.02],[17382,1020,8.19,-.03,1.82,10.01,.01,2.04],[18402,1896,11.02,-.03,1.82,13.26,.01,2.23],[20298,1866,10.61,-.03,2.4,13.26,.01,5.02],[22164,2004,10.61,-.03,4.8,13.67,.01,7.56],[24168,1206,10.39,-.03,7.49,12.92,.01,10.01],[25374,1716,14.34,-.03,8.46,16.98,.01,9.83],[27090,2028,13.24,-.03,5.58,16.7,.01,6.95],[29118,3264,15.68,-.03,5,19.26,.01,6.95],[32382,3636,15.3,-.03,7.88,19.26,.01,9.83],[36018,1296,18.77,-.03,8.46,21.58,.01,9.06],[37314,3918,18.84,-.03,5,22.58,.01,6.95],[41232,4728,20.57,-.03,5,25.27,.01,7.32],[45960,1074,22.76,-.03,7.87,24.73,.01,8.87],[47034,198,24.37,-.03,7.87,24.73,.01,8.09],[47232,468,24.04,-.03,7.1,25.27,.01,7.32]],"526":[[0,2520,.44,-.03,.44,2.81,.01,1.42],[2520,1998,.44,-.03,2.55,3.37,.01,3.49],[4518,1536,.44,-.03,5.96,2.63,.01,7.55],[6054,1518,.44,-.03,7.5,2.38,.01,8.87],[7572,2562,2.21,-.03,7.69,5.46,.01,9.01],[10134,2052,2.19,-.03,5.96,5.46,.01,7.33],[12186,2430,1.66,-.03,2.55,5.01,.01,3.49],[14616,1740,1.64,-.03,.63,4.27,.01,1.42],[16356,864,4.51,-.03,6.34,5.46,.01,7.33],[17220,432,4.99,-.03,7.69,5.46,.01,9.01],[17652,2754,8.19,-.03,8.83,11.51,.01,9.44],[20406,1854,8.19,-.03,5.76,11.27,.01,6.94],[22260,2070,8.19,-.03,3.36,11.07,.01,4.83],[24330,1230,8.71,-.03,1.44,11.32,.01,1.85],[25560,1446,10.09,-.03,1.63,13.26,.01,1.85],[27006,4026,10.09,-.03,2.78,13.26,.01,5.02],[31032,2838,9.54,-.03,4.8,13.52,.01,7.57],[33870,3774,9.7,-.03,7.49,13.75,.01,10.01],[37644,2862,13.24,-.03,7.69,17.22,.01,10.01],[40506,3588,13.24,-.03,5.39,16.62,.01,7.53],[44094,4782,16.02,-.03,5.19,19.26,.01,7.53],[48876,2232,15.17,-.03,7.69,18.11,.01,10.01],[51108,1758,19.49,-.03,7.69,21.88,.01,9.01],[52866,3192,18.75,-.03,5.19,23.07,.01,7.53],[56058,1296,20.3,-.03,6.73,25.01,.01,7.53],[57354,1410,21.28,-.03,8.07,23.91,.01,9.01],[58764,996,25.12,-.03,8.45,26.56,.01,8.67],[59760,720,24.04,-.03,7.29,25.96,.01,7.52]],"527":[[0,1440,.44,-.03,2.36,1.69,.01,3.15],[1440,1776,.44,-.03,6.15,3.28,.01,7.14],[3216,2094,.44,-.03,7.88,2.79,.01,8.68],[5310,2076,2,-.03,7.88,5.46,.01,8.87],[7386,3090,1.1,-.03,6.15,5.46,.01,7.53],[10476,2463,3.34,-.03,2.16,5.46,.01,3.15],[12939,2193,2.86,-.03,1.01,5.46,.01,2.38],[15132,297,4.78,-.03,1.4,5.46,.01,2.38],[15429,759,4.48,-.03,2.16,5.46,.01,2.96],[16188,306,4.76,-.03,7.3,5.46,.01,7.53],[16494,558,4.76,-.03,7.88,5.46,.01,8.87],[17052,1338,8.19,-.03,9.6,11.15,.01,9.82],[18390,2124,8.19,-.03,5.19,11.23,.01,6.56],[20514,2628,8.19,-.03,2.78,11.34,.01,4.83],[23142,972,8.19,-.03,2.01,11.05,.01,2.23],[24114,300,10.09,-.03,2.01,11.05,.01,2.23],[24414,5664,10.09,-.03,2.4,13.26,.01,4.15],[30078,4146,9.96,-.03,5.19,13.73,.01,7.34],[34224,3408,10.12,-.03,8.26,13.61,.01,10.01],[37632,798,13.24,-.03,8.27,14.64,.01,8.49],[38430,3852,13.24,-.03,4.81,16.81,.01,7.34],[42282,432,13.76,-.03,4.81,15.89,.01,5.03],[42714,1842,15.82,-.03,5,19.26,.01,6.76],[44556,1194,17.88,-.03,8.07,19.26,.01,9.83],[45750,2292,18.9,-.03,7.5,22.17,.01,9.83],[48042,2628,18.8,-.03,4.81,22.23,.01,7.55],[50670,216,19.49,-.03,4.81,20.03,.01,5.03],[50886,1200,21.11,-.03,5.58,23.91,.01,5.8],[52086,726,21.13,-.03,7.88,23.18,.01,8.1],[52812,612,25.81,-.03,8.64,26.56,.01,8.86]],"528":[[0,612,.44,-.03,1.4,1.13,.01,1.62],[612,870,.44,-.03,3.12,2.38,.01,3.34],[1482,306,1.52,-.03,6.73,3.16,.01,7.55],[1788,2760,.44,-.03,7.5,3.59,.01,9.01],[4548,2328,.97,-.03,7.5,4.23,.01,9.01],[6876,1620,1.52,-.03,6.15,5.46,.01,7.55],[8496,150,2.23,-.03,3.12,2.38,.01,3.34],[8646,282,5.04,-.03,6.15,5.46,.01,6.37],[8928,2682,8.19,-.03,7.68,11.74,.01,8.48],[11610,5640,8.19,-.03,4.8,11.39,.01,7.14],[17250,1812,8.19,-.03,2.59,11.47,.01,5.02],[19062,930,9.12,-.03,1.82,11.06,.01,2.23],[19992,702,10.09,-.03,1.82,12.01,.01,2.04],[20694,3192,10.09,-.03,2.59,13.26,.01,3.96],[23886,2880,9.81,-.03,5.38,13.71,.01,7.14],[26766,4218,9.56,-.03,7.68,13.58,.01,9.83],[30984,1842,13.24,-.03,8.65,16.68,.01,9.83],[32826,2448,13.24,-.03,5.19,16.99,.01,6.76],[35274,4068,15.13,-.03,5.19,19.26,.01,7.53],[39342,1314,16.17,-.03,8.07,17.91,.01,9.45],[40656,2196,19.49,-.03,8.27,23.13,.01,8.87],[42852,3612,18.59,-.03,5,22.15,.01,7.53],[46464,408,21.98,-.03,4.81,23.91,.01,5.03],[46872,2052,21.63,-.03,4.81,23.91,.01,7.34],[48924,3438,20.59,-.03,8.06,25.42,.01,8.87],[52362,582,24.04,-.03,8.06,25.42,.01,8.28]],"529":[[0,426,.44,-.03,2.16,2.24,.01,2.38],[426,594,.44,-.03,2.16,2.24,.01,2.38],[1020,870,.44,-.03,7.3,2.51,.01,7.53],[1890,1020,.44,-.03,7.69,2.24,.01,7.91],[2910,729,3.13,-.03,7.5,5.25,.01,7.72],[3639,1413,2.22,-.03,6.54,5.46,.01,7.55],[5052,2544,2.94,-.03,.44,5.46,.01,1.81],[7596,540,4.94,-.03,.63,5.46,.01,1.81],[8136,309,4.84,-.03,6.54,5.46,.01,7.53],[8445,123,4.96,-.03,7.5,5.26,.01,7.72],[8568,1815,8.19,-.03,7.49,10.99,.01,8.29],[10383,3141,8.19,-.03,5.19,11.59,.01,7.56],[13524,1266,9.27,-.03,2.97,11.2,.01,3.38],[14790,954,8.19,-.03,1.44,10.64,.01,1.85],[15744,942,10.61,-.03,1.44,12.89,.01,1.66],[16686,1110,10.09,-.03,2.97,13.53,.01,5.03],[17796,4551,9.41,-.03,4.81,13.53,.01,7.54],[22347,1035,10.35,-.03,7.49,12.47,.01,8.1],[23382,1866,13.79,-.03,7.88,16.44,.01,9.64],[25248,3612,13.24,-.03,4.81,17.38,.01,7.34],[28860,132,13.24,-.03,4.81,13.78,.01,5.03],[28992,1794,15.01,-.03,5.77,17.78,.01,6.76],[30786,2118,16.02,-.03,7.88,19.26,.01,10.01],[32904,216,18.72,-.03,9.8,19.26,.01,10.01],[33120,1614,20.01,-.03,4.81,22.59,.01,6.76],[34734,342,20.01,-.03,4.81,22.01,.01,5.03],[35076,90,21.73,-.03,4.81,22.01,.01,5.03],[35166,3699,20.84,-.03,4.81,25,.01,7.56],[38865,1251,22.23,-.03,7.49,25,.01,7.91],[40116,1203,24.04,-.03,7.49,26.56,.01,9.01],[41319,93,24.04,-.03,7.49,25,.01,7.58]],"530":[[0,1902,.44,-.03,1.01,2.89,.01,1.81],[1902,1488,.44,-.03,5.96,2.09,.01,6.95],[3390,1452,.44,-.03,8.07,3.17,.01,8.68],[4842,4254,1.66,-.03,7.88,5.46,.01,8.87],[9096,1332,3.25,-.03,5.96,5.46,.01,7.14],[10428,1830,2.67,-.03,2.36,5.46,.01,2.96],[12258,2130,1.37,-.03,1.01,4.44,.01,2],[14388,408,5.16,-.03,1.4,5.46,.01,1.62],[14796,258,4.92,-.03,2.36,5.46,.01,2.58],[15054,300,4.64,-.03,5.96,5.46,.01,6.18],[15354,618,4.82,-.03,8.07,5.46,.01,9.01],[15972,1794,8.19,-.03,7.49,11.67,.01,9.63],[17766,2472,8.19,-.03,6.72,9.71,.01,7.57],[20238,5910,8.19,-.03,2.2,10.78,.01,4.83],[26148,732,8.19,-.03,1.63,10.01,.01,2.29],[26880,456,12.86,-.03,1.44,13.26,.01,1.66],[27336,1074,10.42,-.03,2.4,12.5,.01,3.96],[28410,2094,11.2,-.03,5.77,13.6,.01,6.56],[30504,5616,9.43,-.03,7.68,13.71,.01,9.82],[36120,5004,13.24,-.03,7.5,17.19,.01,9.64],[41124,522,13.24,-.03,5.77,17.19,.01,7.55],[41646,1500,15.15,-.03,5,19.26,.01,7.55],[43146,2388,15.15,-.03,7.5,19.26,.01,9.26],[45534,3351,18.72,-.03,7.5,22.25,.01,9.26],[48885,3027,18.44,-.03,5,22.86,.01,7.55],[51912,1311,20.99,-.03,5.39,24.58,.01,7.55],[53223,2499,21.33,-.03,7.5,25.15,.01,9.01],[55722,1656,24.04,-.03,7.68,26.56,.01,8.86],[57378,1206,24.49,-.03,6.91,26.56,.01,7.13]],"531":[[0,5250,.44,-.03,3.61,2.86,.01,4.95],[5250,3378,.44,-.03,4.81,2.86,.01,5.84],[8628,5199,1.64,-.03,4.81,5.21,.01,5.84],[13827,7503,1.64,-.03,3.61,5.21,.01,4.95],[21330,6822,5.69,-.03,.44,8.06,.01,2.26],[28152,10617,4.94,-.03,2.24,8.06,.01,5.24],[38769,11184,4.94,-.03,4.61,8.06,.01,7.64],[49953,5667,5.69,-.03,7.46,8.06,.01,8.97],[55620,489,7.75,-.03,7.46,8.06,.01,8.51],[56109,939,7.75,-.03,4.61,8.06,.01,7.64],[57048,966,7.75,-.03,2.24,8.06,.01,5.24],[58014,666,7.75,-.03,.44,8.06,.01,2.26],[58680,378,13.23,-.03,2.76,13.71,.01,3.79],[59058,3186,13.24,-.03,2.76,19.26,.01,4.84],[62244,2838,13.69,-.03,4.36,19.26,.01,4.84],[65082,1914,18.89,-.03,4.36,21.66,.01,4.84],[66996,132,24.04,-.03,4.81,25.26,.01,4.95],[67128,2208,24.04,-.03,4.81,25.26,.01,6.84],[69336,8400,24.04,-.03,4.81,26.56,.01,6.84],[77736,444,24.04,-.03,4.81,26.56,.01,4.95]],"601":[[0,732,-.05,.97,1.37,.5,1.02,3.23],[732,1260,-.05,.97,1.37,.5,1.57,5.15],[1992,1278,-.05,.97,4.71,.5,1.57,8.08],[3270,498,-.05,.97,7.14,.5,1.02,8.08],[3768,744,6.42,1.52,-.05,7.28,1.57,.5],[4512,714,8.77,.8,9.96,10.83,.85,10.5],[5226,564,8.77,.8,9.95,10.83,.85,10.49],[5790,744,8.67,1.52,.95,9.53,1.57,1.5],[6534,744,11.22,1.52,.95,12.08,1.57,1.5],[7278,369,10.55,.27,9.95,13.45,.85,10.49],[7647,453,10.55,.27,9.96,13.45,.85,10.5],[8100,459,13.42,.27,9.96,14.76,.32,10.5],[8559,393,13.42,.27,9.95,14.76,.32,10.49],[8952,660,16.67,.27,9.95,18.68,.32,10.49],[9612,780,16.67,.27,9.96,18.68,.32,10.5],[10392,744,25.12,1.52,4.33,25.98,1.57,4.87]],"606":[[0,2772,.12,.99,1.38,.24,2.31,3.15],[2772,6576,.12,.99,1.45,.24,2.31,5.08],[9348,6588,.12,.99,4.71,.24,2.31,8],[15936,2256,.12,.99,7.14,.24,2.31,8.07],[18192,312,4.58,.99,6.62,4.75,1.03,6.67],[18504,624,3,.99,2.78,4.75,1.03,4.75],[19128,3648,6.43,1.53,.12,7.26,2.31,.24],[22776,312,6.45,.99,3.78,6.62,1.03,3.83],[23088,10308,6.49,-.01,7.87,7.77,2.31,8.83],[33396,11580,8.79,.81,10.21,10.79,1.89,10.44],[44976,132,8.89,.81,9.98,8.93,1.89,10.03],[45108,624,8.75,.99,3.12,10.6,1.03,3.83],[45732,3648,8.68,1.53,1.12,9.51,2.31,1.24],[49380,3648,11.23,1.53,1.12,12.07,2.31,1.24],[53028,1908,12.63,.01,3.62,13.53,2.26,3.73],[54936,396,10.68,.29,9.98,13.34,2.31,10.03],[55332,16818,10.49,.29,10.21,13.44,2.31,10.44],[72150,14082,13.41,.29,10.21,14.74,2.31,10.44],[86232,264,14.17,.29,9.98,14.64,2.31,10.03],[86496,9834,13.39,-.01,2.76,17.39,2.31,4.68],[96330,6678,13.75,-.01,4.5,19.2,2.31,4.68],[103008,528,16.79,.29,9.98,18.57,2.31,10.03],[103536,27552,16.69,.29,10.21,18.66,2.31,10.44],[131088,312,20.15,.99,5.52,20.2,1.03,5.7],[131400,11148,18.83,-.01,4.5,21.66,2.31,4.68],[142548,312,24.5,.99,8.28,24.55,1.03,8.45],[142860,312,25.53,.99,6.33,25.71,1.03,6.38],[143172,3648,25.14,1.53,4.5,25.97,2.31,4.61]],"607":[[0,648,.17,1.07,2.25,.29,1.22,2.34],[648,972,.17,1.07,5.01,.29,1.94,7.19],[1620,816,4.57,.97,6.51,4.76,1.05,6.69],[2436,1632,2.98,.97,2.76,4.76,1.05,4.75],[4068,324,7.14,1.78,.17,7.18,1.94,.29],[4392,816,6.44,.97,3.76,6.63,1.05,3.94],[5208,648,9.75,1.07,10.17,9.85,1.22,10.29],[5856,1632,8.74,.97,3.11,10.62,1.05,3.94],[7488,324,9.39,1.78,1.16,9.44,1.94,1.29],[7812,324,11.94,1.78,1.16,11.99,1.94,1.29],[8136,324,13.31,1.07,10.17,13.36,1.22,10.29],[8460,324,14.61,1.07,10.17,14.66,1.22,10.29],[8784,396,15.54,.78,4.62,15.59,1.24,4.73],[9180,648,17.24,1.07,10.17,18.58,1.22,10.29],[9828,816,20.04,.97,5.51,20.22,1.05,5.7],[10644,396,20.92,.78,4.62,20.97,1.24,4.73],[11040,660,24.39,.97,8.27,24.57,1.05,8.46],[11700,156,24.52,.97,8.32,24.57,1.05,8.41],[11856,816,25.52,.97,6.31,25.71,1.05,6.49],[12672,324,25.84,1.78,4.54,25.89,1.94,4.66]],"612":[[0,294,-.05,.97,1.37,.01,1.02,3.22],[294,564,-.05,.97,1.38,.01,1.57,5.15],[858,546,-.05,.97,4.71,.01,1.57,8.08],[1404,204,-.05,.97,7.14,.01,1.02,8.08],[1608,432,6.42,1.51,-.05,7.28,1.57,.01],[2040,438,8.77,.8,10.43,10.83,.85,10.5],[2478,432,8.67,1.51,.94,9.53,1.57,1.01],[2910,432,11.22,1.51,.94,12.08,1.57,1.01],[3342,420,10.54,.27,10.43,13.45,.85,10.5],[3762,522,13.42,.27,10.43,14.75,.32,10.5],[4284,792,16.67,.27,10.43,18.68,.32,10.5],[5076,432,25.12,1.51,4.32,25.98,1.57,4.39]],"622":[[0,10194,3.57,-.01,4.58,4.75,2.03,6.75],[10194,11970,2.93,-.01,2.7,4.75,2.03,5.37],[22164,7872,6.45,-.01,3.7,7.25,2.03,4.66],[30036,14100,8.75,-.01,3.12,10.67,2.03,4.66],[44136,312,10.61,0,3.17,10.67,1.97,3.24],[44448,8076,19.22,-.01,5.52,20.28,2.03,6.43],[52524,6684,23.87,-.01,7.75,24.62,2.03,8.45],[59208,408,24.45,0,8.33,24.63,1.97,8.4],[59616,6540,25,-.01,6.25,25.7,2.03,6.96]]};var rn=Uint8Array,ji=Uint16Array,F1=Int32Array,Dh=new rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nh=new rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),O1=new rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Uh=function(i,t){for(var e=new ji(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new F1(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Fh=Uh(Dh,2),Oh=Fh.b,B1=Fh.r;Oh[28]=258,B1[258]=28;var Bh=Uh(Nh,0),z1=Bh.b,Ng=Bh.r,Ml=new ji(32768);for(ee=0;ee<32768;++ee)zn=(ee&43690)>>1|(ee&21845)<<1,zn=(zn&52428)>>2|(zn&13107)<<2,zn=(zn&61680)>>4|(zn&3855)<<4,Ml[ee]=((zn&65280)>>8|(zn&255)<<8)>>1;var zn,ee,qs=(function(i,t,e){for(var n=i.length,s=0,r=new ji(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new ji(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new ji(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=t-i[s],h=a[i[s]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[Ml[h]>>l]=c}else for(o=new ji(n),s=0;s<n;++s)i[s]&&(o[s]=Ml[a[i[s]-1]++]>>15-i[s]);return o}),Ys=new rn(288);for(ee=0;ee<144;++ee)Ys[ee]=8;var ee;for(ee=144;ee<256;++ee)Ys[ee]=9;var ee;for(ee=256;ee<280;++ee)Ys[ee]=7;var ee;for(ee=280;ee<288;++ee)Ys[ee]=8;var ee,zh=new rn(32);for(ee=0;ee<32;++ee)zh[ee]=5;var ee;var k1=qs(Ys,9,1);var G1=qs(zh,5,1),vl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},dn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},yl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},V1=function(i){return(i+7)/8|0},H1=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new rn(i.subarray(t,e))};var W1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pn=function(i,t,e){var n=new Error(t||W1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,pn),!e)throw n;return n},X1=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new rn(0);var a=!e,o=a||t.i!=2,l=t.i;a&&(e=new rn(s*3));var c=function(Ct){var qt=e.length;if(Ct>qt){var Ht=new rn(Math.max(qt*2,Ct));Ht.set(e),e=Ht}},f=t.f||0,h=t.p||0,u=t.b||0,d=t.l,_=t.d,M=t.m,g=t.n,p=s*8;do{if(!d){f=dn(i,h,1);var S=dn(i,h+1,3);if(h+=3,S)if(S==1)d=k1,_=G1,M=9,g=5;else if(S==2){var A=dn(i,h,31)+257,m=dn(i,h+10,15)+4,y=A+dn(i,h+5,31)+1;h+=14;for(var D=new rn(y),C=new rn(19),P=0;P<m;++P)C[O1[P]]=dn(i,h+P*3,7);h+=m*3;for(var U=vl(C),H=(1<<U)-1,R=qs(C,U,1),P=0;P<y;){var V=R[dn(i,h,H)];h+=V&15;var w=V>>4;if(w<16)D[P++]=w;else{var X=0,G=0;for(w==16?(G=3+dn(i,h,3),h+=2,X=D[P-1]):w==17?(G=3+dn(i,h,7),h+=3):w==18&&(G=11+dn(i,h,127),h+=7);G--;)D[P++]=X}}var tt=D.subarray(0,A),k=D.subarray(A);M=vl(tt),g=vl(k),d=qs(tt,M,1),_=qs(k,g,1)}else pn(1);else{var w=V1(h)+4,b=i[w-4]|i[w-3]<<8,E=w+b;if(E>s){l&&pn(0);break}o&&c(u+b),e.set(i.subarray(w,E),u),t.b=u+=b,t.p=h=E*8,t.f=f;continue}if(h>p){l&&pn(0);break}}o&&c(u+131072);for(var Q=(1<<M)-1,et=(1<<g)-1,vt=h;;vt=h){var X=d[yl(i,h)&Q],Et=X>>4;if(h+=X&15,h>p){l&&pn(0);break}if(X||pn(2),Et<256)e[u++]=Et;else if(Et==256){vt=h,d=null;break}else{var Y=Et-254;if(Et>264){var P=Et-257,rt=Dh[P];Y=dn(i,h,(1<<rt)-1)+Oh[P],h+=rt}var xt=_[yl(i,h)&et],Tt=xt>>4;xt||pn(3),h+=xt&15;var k=z1[Tt];if(Tt>3){var rt=Nh[Tt];k+=yl(i,h)&(1<<rt)-1,h+=rt}if(h>p){l&&pn(0);break}o&&c(u+131072);var dt=u+Y;if(u<k){var Pt=r-k,Kt=Math.min(k,dt);for(Pt+u<0&&pn(3);u<Kt;++u)e[u]=n[Pt+u]}for(;u<dt;++u)e[u]=e[u-k]}}t.l=d,t.p=vt,t.b=u,t.f=f,d&&(f=1,t.m=M,t.d=_,t.n=g)}while(!f);return u!=e.length&&a?H1(e,0,u):e.subarray(0,u)};var q1=new rn(0);var Y1=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&pn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&pn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Za(i,t){return X1(i.subarray(Y1(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Z1=typeof TextDecoder<"u"&&new TextDecoder,J1=0;try{Z1.decode(q1,{stream:!0}),J1=1}catch{}var Vh=ou(Gh()),Hh=()=>new Promise(i=>requestAnimationFrame(i));async function K1(i){let t=await Ks("dom.bin",e=>i(.05+.55*e));return i(.61),await Hh(),Za(new Uint8Array(t))}async function Wh(i){let t=await K1(i),e=[],n=0;for(let{k:a,count:o,vertices:l,index:c,end:f}of(0,Vh.meshes)(t)){let h=new Int16Array(l.buffer),u=new Int8Array(l.buffer),d=0,_=new Float32Array(o*3),M=new Int8Array(o*3),g=new Float32Array(o*2),p=new Uint8Array(o*3),S=new Uint8Array(o*3),w=a%100,b=Math.floor(a/100);for(let y=0;y<o;y++,d+=16){let D=d/2,C=y*3;_[C]=13+h[D]/1250,_[C+1]=h[D+1]/2500,_[C+2]=5+h[D+2]/1250,g[y*2]=h[D+3]/1460,g[y*2+1]=h[D+4]/1460;for(let tt=0;tt<3;tt++)M[C+tt]=Math.round(u[d+10+tt]*1.016);let P=l[d+14]/255,U=l[d+15]/168,H=l[d+13]/255,R=Math.min(255,255*Math.pow(P,1.42)*U*1.062);p[C]=R,p[C+1]=R*(.972+.028*P),p[C+2]=R*(.934+.066*P);let V=b!==3&&b!==2&&_[C]>.3&&_[C]<26.76&&_[C+2]>.3&&_[C+2]<10.07,X=(V?R*.119:R*.005)+P*255*(H*.59+H*H*1.65),G=R*(V?.07:.112);S[C]=Math.min(255,X+.52*G),S[C+1]=Math.min(255,X*.665+.77*G),S[C+2]=Math.min(255,X*.381+1.47*G)}let E=new Be;E.setAttribute("position",new Me(_,3)),E.setAttribute("normal",new Me(M,3,!0)),E.setAttribute("uv",new Me(g,2)),E.setIndex(new Me(c,1));let A=[p,S].map(y=>new Me(y,3,!0)),m=Lh[a]?.map(([y,D,C,P,U,H,R,V])=>({start:y,end:y+D,box:new en(new z(C,P,U),new z(H,R,V))}));e.push({g:E,m:w,layer:b,colors:A,cells:m}),++n%15===0&&(i(.65+.2*f/t.byteLength),await Hh())}let s=new yn,r=new jt;return{crop(a,o){o||(a.updateMatrixWorld(),r.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s.setFromProjectionMatrix(r));for(let{g:l,cells:c}of e){if(!c)continue;if(o){l.setDrawRange(0,1/0);continue}let f=0,h=0;for(let u of c)s.intersectsBox(u.box)&&(h||(f=u.start),h=u.end);l.setDrawRange(f,h-f)}},assign(a,o,l){for(let{g:c,m:f,layer:h}of e){let u=new ve(c,l?l.attach(c,h*100+f,a[f]):a[f]);u.castShadow=vi[f][6]===1&&f!==60&&f!==61,u.receiveShadow=!0,u.renderOrder=f===13?3:0,o[h].add(u)}},light(a){for(let{g:o,colors:l}of e)o.setAttribute("color",l[a?1:0])}}}var Q1=["vec3 irradianceScale = vColor.rgb;","if (vChart.z > .99999) {"," vec3 layers = texture2D(roomLight, vChart.xy / vChart.z).rgb;"," vec3 sunlit = layers.r * vec3(1.,.983,.961) + layers.g * vec3(.128,.081,.044);"," vec3 evening = (2. * layers.g) * vec3(1.,.665,.381) + (.2 * layers.b) * vec3(.52,.77,1.47);"," irradianceScale = clamp(mix(sunlit, evening, timeOfDay),0.,1.);","}","diffuseColor.rgb *= irradianceScale;"].join(`
`);function j1(i){let t=new DataView(i);if(t.getUint32(0)!==1144141644)throw Error("Mapa osvetlenia");let e=t.getUint32(4,!0),n=Za(new Uint8Array(i,8,e)),s=new Uint8Array(i,8+e),r=new Uint32Array(n.buffer,n.byteOffset,n.byteLength/4),a=new Map;for(let o=0;o<r.length;){let l=r[o++],c=r[o++];if(!c||l>699||o+c>r.length)throw Error("Po\u0161koden\xE1 mapa osvetlenia");a.set(l,new Uint16Array(n.buffer,n.byteOffset+o*4,c*2)),o+=c}return{groups:a,img:s}}async function Xh(){let{groups:i,img:t}=j1(await Ks("lighting.bin")),e=URL.createObjectURL(new Blob([t],{type:"image/webp"})),n;try{n=await new ui().loadAsync(e)}finally{URL.revokeObjectURL(e)}n.flipY=!1,n.generateMipmaps=!1,n.minFilter=n.magFilter=Ie,n.colorSpace=Qe;let s={value:0},r={value:n},a=new Map;function o(f,h,u){let d=i.get(h);if(!d||d.length!==f.attributes.position.count*2)return u;if(f.setAttribute("chart",new Me(d,2,!0)),a.has(u))return a.get(u);let _=u.clone();return _.defines={...u.defines},_.customProgramCacheKey=()=>u.customProgramCacheKey()+"-atlas",_.onBeforeCompile=(M,g)=>{u.onBeforeCompile(M,g),M.uniforms.roomLight=r,M.uniforms.timeOfDay=s,M.vertexShader=`attribute vec2 chart;
varying vec3 vChart;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vChart=vec3(chart,step(.000001,chart.x));`),M.fragmentShader=`varying vec3 vChart;
uniform sampler2D roomLight;
uniform float timeOfDay;
`+M.fragmentShader.replace("#include <color_fragment>",Q1)},a.set(u,_),_}function l(f){s.value=f?1:0}function c(f,h){let u=a.get(f);u&&(u.map=h)}return{attach:o,light:l,surface:c}}var Zs=class i extends ve{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Lt(e.color):new Lt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,f=new Je,h=new z,u=new z,d=new z,_=new jt,M=new z(0,0,-1),g=new ce,p=new z,S=new z,w=new ce,b=new jt,E=new He(r,a,{samples:c,type:Ke}),A=new nn({name:l.name!==void 0?l.name:"unspecified",uniforms:za.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=b,this.material=A,this.onBeforeRender=function(m,y,D){let C=this.getReflectionCamera(D);if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),p.subVectors(u,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(u),_.extractRotation(D.matrixWorld),M.set(0,0,-1),M.applyMatrix4(_),M.add(d),S.subVectors(u,M),S.reflect(h).negate(),S.add(u),C.position.copy(p),C.up.set(0,1,0),C.up.applyMatrix4(_),C.up.reflect(h),C.lookAt(S),C.far=D.far,C.updateMatrixWorld(),C.projectionMatrix.copy(D.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(C.projectionMatrix),b.multiply(C.matrixWorldInverse),b.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(h,u),f.applyMatrix4(C.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let U=C.projectionMatrix;C.isOrthographicCamera?(w.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],w.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],w.z=-D.far,w.w=1):(w.x=(Math.sign(g.x)+U.elements[8])/U.elements[0],w.y=(Math.sign(g.y)+U.elements[9])/U.elements[5],w.z=-1,w.w=(1+U.elements[10])/U.elements[14]),g.multiplyScalar(2/g.dot(w)),U.elements[2]=g.x,U.elements[6]=g.y,C.isOrthographicCamera?(U.elements[10]=g.z-o,U.elements[14]=g.w-1):(U.elements[10]=g.z+1-o,U.elements[14]=g.w),n.visible=!1;let H=m.getRenderTarget(),R=m.xr.enabled,V=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(E),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(y,C),m.xr.enabled=R,m.shadowMap.autoUpdate=V,m.setRenderTarget(H);let X=D.viewport;X!==void 0&&m.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let y=this._reflectionCameras.get(m);return y===void 0&&(y=m.clone(),this._reflectionCameras.set(m,y)),y}}};Zs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function t2(){let i=[];for(let e of[-.391,.391])for(let n=0;n<64;n++){let s=n*Math.PI/32,r=(n+1)*Math.PI/32;i.push(e,0,0,e+.344*Math.cos(s),.344*Math.sin(s),0,e+.344*Math.cos(r),.344*Math.sin(r),0)}return new Be().setAttribute("position",new de(i,3))}function qh(i,t,e,n,s){if(!(e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"))||navigator.deviceMemory<=2)return()=>{};let a={bath:[t2(),2.128,1.573,5.748,Math.PI],ensuite:[new bs(.353,64),26.465,1.589,6.31,-Math.PI/2],hall:[new hn(.855,1.82),7.9986,1.2918,7.5528,-Math.PI/2],wardrobe:[new hn(.643,1.955),24.5036,1.183,6.9782,0]},o=new Zs(a.bath[0],{textureWidth:s?512:1024,textureHeight:s?640:800,multisample:0,color:11646388,clipBias:12e-5});i.add(o),o.visible=!1;let l=o.onBeforeRender,c=i.onBeforeRender;return i.onBeforeRender=function(f,h,u,...d){c.call(this,f,h,u,...d),u!==t&&n(u,!1)},o.onBeforeRender=function(...f){try{l.apply(this,f)}finally{n(t,!1)}},f=>{let h=a[f];if(o.visible=!!h,!h)return;let[u,d,_,M,g]=h;o.geometry=u,o.position.set(d,_,M),o.rotation.y=g}}var Sl={blocks:Ul,slabs:Fl},Yh=[[0,8.2,4.625,19.5,10],[2,5.45,8.5,7.75,10.45],[3,3.75,3.475,5.7,5.975],[3,5.7,4.625,8.125,8.5],[4,.45,5.975,5.45,9],[5,.45,3.625,3.6,5.825],[6,.45,.45,5.45,3.475],[7,5.7,.45,8.05,4.375],[8,8.2,1.45,10,4.375],[9,10.1,1.45,13.25,4.375],[10,19.5,4.825,23.9,9],[11,24.05,6.925,26.55,9],[12,24.05,4.825,26.55,6.825],[13,13.7,1,21.65,4.375]];function kn(i,t,e,n,s,r){return i>=e&&i<=s&&t>=n&&t<=r}function Jh(i,t){for(let[e,...n]of Yh)if(kn(i,t,...n))return e===0?i<12.48?1:i>16.5?17:0:e===3&&i<5.7?16:e;if(Sl.slabs.some(e=>kn(i,t,...e))){if(kn(i,t,20.25,4.375,21.65,4.825))return 10;if(kn(i,t,13.7,4.375,19.25,4.825))return i>16.5?17:0;let e=1/0,n=0;for(let[s,r,a,o,l]of Yh){let c=Math.hypot(Math.max(0,r-i,i-o),Math.max(0,a-t,t-l));c<e&&(e=c,n=s)}return n===3&&i<5.7?16:n}return t>9.6?14:15}function Ja(i,t){return kn(i,t,13.7,1,21.65,4.375)||kn(i,t,5.45,8.95,7.75,10.45)?-.03:kn(i,t,5.9,10.45,7.84,10.76)?-.157:Sl.slabs.some(e=>kn(i,t,...e))?0:-.257}function Zh(i,t,e=.177){if(!kn(i,t,-2.63,-3,29.52,16.33))return!1;for(let n of Sl.blocks){let s=Math.max(0,n[0]-i,i-n[2]),r=Math.max(0,n[1]-t,t-n[3]);if(s*s+r*r<(n[4]==="F"?Math.min(e,.14)**2:e*e))return!1}return!0}function $h(i,t,e,n){return Zh(i+e,t)&&(i+=e),Zh(i,t+n)&&(t+=n),[i,t]}function Kh(i){let t=1057,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),n=[],s=[],r=new Lt;function a(f,h,u,d){n.push(f,h,u),s.push(r.r*d,r.g*d,r.b*d)}for(let f=0;f<30;f++){let h=e()*2-1,u=f*2.39996,d=Math.sqrt(1-h*h)*(.59+e()*.42),_=Math.cos(u)*d,M=Math.sin(u)*d;for(let g=0;g<11;g++){let p=_+.386*(e()-.5),S=h+.386*(e()-.5),w=M+.386*(e()-.5),b=e()*6.28,E=.168+e()*.291,A=Math.sin(b)*E,m=Math.cos(b)*E;r.setHex([5005870,5861165,9213513,3163684,6320442,4215591][Math.floor(e()*6)]).multiplyScalar(.82+S*.24),a(p-A*.36,S-.04,w-m*.36,.6),a(p+A*.61-m*.46,S+.13,w+m*.61+A*.46,1.1),a(p+A+m*.41,S-.119+e()*.245,w+m-A*.41,1)}}let o=new Be;o.setAttribute("position",new de(n,3)),o.setAttribute("color",new de(s,3)),o.computeVertexNormals();let l=new Ts({side:Le,vertexColors:!0}),c={};for(let f of Ol){if(f[6])continue;let[h,u,d,_,M,g,p]=f,S=Math.floor(h/7)+":"+Math.floor(u/7);(c[S]??=[]).push(f)}for(let f of Object.values(c)){let h=new Qn(o,l,f.length),u=new xe;f.forEach(([d,_,M,g,p,S,w],b)=>{u.scale.set(g,S,p),u.rotation.y=e()*6.28,u.position.set(d,M,_),u.updateMatrix(),h.setMatrixAt(b,u.matrix)}),h.receiveShadow=h.castShadow=!0,i[3].add(h)}}function Qh(i,t,e){let n=873,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=[];function a(m,y,D){r.push({x:m,z:y,scale:D*5.28,turn:s()*Math.PI*2,tone:.73+s()*.3})}for(let[m,y,D]of[[-6,-1,1.3],[-7,6,1.14],[-6,11,1.42],[-7,16,1.14],[-1,-6,1.6],[3,-7,1.28],[7,-6,1.04],[8,-10,1.35],[14.6,-7.6,1.486],[16.1,-8.7,1.09],[23,-5.7,1.19],[26.5,-8.8,1.386],[31,-6,1.27],[34,1,1.15],[33,8,1.48],[35,15,1.821],[5,23,1.615],[15,21,1.14],[20,21,1.118],[29,23,1.428]])a(m,y,D);for(let m=0;m<4;m++){for(let y=0;y<18;y++){let D=-29+5.25*y+s()*3;a(D,-12-6*m-s()*3,1.31+s()*1.23),a(D,27+6*m+s()*4,1.47+s()*1.23)}for(let y of[-12-5*m,39+5*m])for(let D=0;D<10;D++)a(y+s()*2,-16.8+5.1*D+s()*3,1.54+s()*1.27)}let o=new hn(1,1),l=new xe,c=["tree-a","tree-b","tree-top"].map((m,y)=>{let D=new Kn({map:e[m],side:Le,alphaTest:.32,alphaToCoverage:!0,toneMapped:!1}),C=new Qn(o,D,r.length);for(let[P,{x:U,z:H,scale:R,turn:V,tone:X}]of r.entries())l.rotation.set(y===2?-Math.PI*.5:0,y===2?0:V+y*Math.PI*.5,y===2?V:0,"YXZ"),l.position.set(U,-.271+R*(y===2?.636:.419),H),l.scale.set(R*1.14,y===2?R*1.13:R,1),l.updateMatrix(),C.setMatrixAt(P,l.matrix),C.setColorAt(P,new Lt(X,X,X));return t.add(C),D}),f=128,h=document.createElement("canvas");h.width=h.height=f;let u=h.getContext("2d"),d=u.createRadialGradient(64,64,5,64,64,64);d.addColorStop(0,"rgba(8,12,10,.63)"),d.addColorStop(.51,"rgba(15,21,12,.37)"),d.addColorStop(1,"rgba(25,33,23,0)"),u.fillStyle=d,u.fillRect(0,0,128,128);let _=new Qn(o,new Kn({map:new ys(h),transparent:!0,opacity:.93,depthWrite:!1,toneMapped:!1}),r.length);l.rotation.set(-Math.PI/2,0,0),r.forEach(({x:m,z:y,scale:D},C)=>{l.position.set(m,-.258,y),l.scale.set(D*1.25,D*1.22,1),l.updateMatrix(),_.setMatrixAt(C,l.matrix)}),t.add(_);let M=e.turf.clone();M.repeat.set(306,306),M.anisotropy=8;let g=new Fn({roughness:.962,map:M});g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",["vec2 u=vMapUv;","vec3 base=texture2D(map,u).rgb;","vec3 detail=texture2D(map,mat2(1.76,-.88,.88,1.76)*u).rgb;","vec3 macro=texture2D(map,mat2(.21,-.371,.371,.21)*u).rgb;","vec3 grass=mix(base,detail,.375);","diffuseColor.rgb*=mix(grass,macro,.26);","diffuseColor.rgb*=.82+.13*sin(u.y*2.15+sin(u.x*.77))+.06*cos(.72*u.x+u.y*.518);"].join(`
`))};let p=new ve(new hn(800,800),g);p.rotation.x=-Math.PI*.5,p.position.set(13.5,-.271,5.22),p.receiveShadow=!0,t.add(p);let S=new Fn({roughness:.87}),w=new Fn({roughness:.81});function b(m,y,D,C,P,U,H){let R=new ve(new jn(D,U,C),H);R.position.set(m,P,y),R.receiveShadow=!0,t.add(R)}b(13,21.64,95,6.34,-.306,.102,w),b(13,18.403,96,.155,-.263,.13,S);for(let m=0;m<32;m++)b(-10+1.477*m,17.474,1.467,1.684,-.279,.106,S);let E=new ve(new ws(339,60,38),new Kn({side:Pe,depthWrite:!1,toneMapped:!1,fog:!1})),A=new Lt;E.material.onBeforeCompile=m=>{m.uniforms.horizon={value:A},m.fragmentShader=`uniform vec3 horizon;
`+m.fragmentShader.replace("#include <map_fragment>",["vec2 u=vec2(vMapUv.x,max(.504,vMapUv.y));","vec3 c=texture2D(map,u).rgb*diffuseColor.rgb;","diffuseColor.rgb=mix(horizon,c,smoothstep(.494,.527,vMapUv.y));"].join(`
`))},i.add(E);for(let m of["sky-day","sky-dusk"])e[m].repeat.x=-1,e[m].offset.x=1;return{centre(m){E.position.copy(m)},light(m){A.setHex(m?4478064:14279917),E.material.map=e[m?"sky-dusk":"sky-day"],E.rotation.y=m?2.14:1.14,E.material.color.setScalar(m?.59:1);for(let y of c)y.color.set(m?5004428:16777215);S.color.set(m?3685971:11775395),w.color.set(m?2303027:5526094),g.color.set(m?4216183:11646387)}}}var qe=i=>document.getElementById(i),Gn=(i,t,e)=>Math.max(t,Math.min(i,e)),yi=()=>innerWidth/innerHeight,jh=matchMedia("(pointer:coarse)").matches,tu=()=>new Promise(i=>requestAnimationFrame(i));async function o4(i,t,e,n,s,r,a){let o=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!o)throw Error("WebGL 2");let l=new ps,c=new Ve(64,yi(),.034,412),f=Array.from({length:7},()=>new Pn);for(let j of f)l.add(j);let h=new Ha({canvas:i,context:o,alpha:!1,antialias:!0});h.outputColorSpace=Re,h.toneMapping=Ls,h.shadowMap.enabled=!0,h.shadowMap.type=fi,h.shadowMap.autoUpdate=!1,h.shadowMap.needsUpdate=!0;let u=jh||navigator.hardwareConcurrency<=4,d=!1,_=!0,M=!1,g=!0,p=!1,S=null,w=0,b=0,E=-1,A=1,m=1.53,y=new z,D={r:32,theta:.355,phi:.508,x:13.5,z:5.225},C=new Set,P=[0,0],U=new Map;a(.04);let[H,R,V]=await Promise.all([Ph(()=>_=!0,(j,yt)=>V?.surface(j,yt)),Wh(a),Xh().catch(j=>(console.warn("Z\xE1kladn\xE9 osvetlenie",j),null))]);a(.89),R.assign(H.mats,f,V);let X=qh(l,c,h,R.crop,u);l.environment=H.env,Kh(f);let G=Qh(l,f[3],H.textures),tt=new Cs(16775925,16770766,3.54);l.add(tt);let k=new Ps(16772565,2.24);k.position.set(6,14,-5),k.target.position.set(13.5,0,5.25),k.shadow.mapSize.setScalar(u?2048:4096),Object.assign(k.shadow.camera,{left:-19,right:19,bottom:-16,top:16,near:.1,far:53}),k.shadow.camera.updateProjectionMatrix(),k.castShadow=!0,k.shadow.bias=-15e-5,k.shadow.normalBias=.014,k.shadow.radius=3,l.add(k,k.target),l.fog=new ds(14279917,.0068);function Q(j){if(S!==(j==="dusk")){S=j==="dusk",G.light(S),tt.color.setHex(S?16776701:16775925),tt.groundColor.setHex(S?16771293:16770766),tt.intensity=S?4.22:3.64,k.color.setHex(S?10072301:16772565),k.intensity=S?.125:2.24,h.toneMappingExposure=S?1.19:1.04,l.environmentIntensity=S?.082:.34,l.fog.color.setHex(S?4478064:14279917),l.fog.density=S?.0088:.0068,R.light(S),H.light(S),V?.light(S);for(let yt of f[3].children)yt.isInstancedMesh&&yt.material.isMeshLambertMaterial&&(yt.material.color.setHex(16777215),S&&yt.material.color.multiply(new Lt(.049,.084,.162)));_=!0}}function et(){c.near=M?.15:.024,c.aspect=yi();let j=M?yi()<1?57:46:yi()<1?80:63;c.fov=2*Math.atan(Math.tan(j*Math.PI/360)/A)*180/Math.PI,c.updateProjectionMatrix(),_=!0}function vt(){let j=u?133e4:285e4;h.setPixelRatio(Math.min(devicePixelRatio,u?1.5:1.75,Math.sqrt(j/(innerWidth*innerHeight)))),h.setSize(innerWidth,innerHeight,!1),et()}function Et(j){g!==j&&(g=j,h.shadowMap.needsUpdate=!0),f[1].visible=f[2].visible=g,qe("roof").querySelector("span").textContent=g?"Skry\u0165 strechu":"Uk\xE1za\u0165 strechu",_=!0}function Y(){C.clear(),P[0]=P[1]=0,qe("joy").firstElementChild.style.transform="",U.clear(),document.pointerLockElement===i&&document.exitPointerLock()}function rt(j){Y(),M=!!j,A=1,M&&Object.assign(D,yi()<.93?{r:32,theta:.936,phi:.931}:{r:32,theta:.355,phi:.558}),qe("orbit").querySelector("span").textContent=M?"Sp\xE4\u0165 do domu":"Nadh\u013Ead",qe("joy").hidden=qe("lock").hidden=M,qe("roof").hidden=!M,Et(!0),et(),r(),s()}function xt(j,yt){rt(!1);let[Wt,Ot,ie]=j.eye;m=Gn(ie-Ja(Wt,Ot),yt?1.32:1.48,1.64),y.set(Wt,m+Ja(Wt,Ot),Ot),E=t.indexOf(j),w=Math.atan2(j.aim[0]-Wt,Ot-j.aim[1]),b=j.pitch??-.093,yt&&(w=yt.yaw,b=yt.pitch,A=Gn(Math.tan(c.fov*Math.PI/360)/yt.t,.47,2.84)),_=!0}function Tt(){if(!M)c.rotation.set(b,-w,0,"YXZ"),c.position.copy(y),e(y.x,y.z,w);else{let{theta:j,phi:yt,r:Wt,x:Ot,z:ie}=D;Wt*=Gn((yi()<1?.898:1.37)/yi(),1,2.82),c.position.set(Ot+Wt*Math.sin(j)*Math.cos(yt),.952+Wt*Math.sin(yt),ie+Wt*Math.cos(j)*Math.cos(yt)),c.lookAt(Ot,1.031,ie)}G.centre(c.position),X(M?null:t[E]?.key),R.crop(c,h.shadowMap.needsUpdate),h.render(l,c),_=!1}function dt(j){M?D.r=Gn(D.r/j,7,49):A=Gn(A*j,Math.min(A,.75),Math.max(A,2.1)),et()}function Pt(j,yt,Wt=!1){if(M)D.theta-=j*.006,D.phi=Gn(D.phi+yt*.005,.097,1.555);else{let Ot=(Wt?-2.01/innerHeight:.00217)/A;w+=j*Ot,b=Gn(b-yt*Ot,-1.47,1.47)}_=!0}let Kt=j=>Number(C.has(j));function Ct(j){let yt=(Kt("ShiftLeft")||Kt("ShiftRight")?3.72:1.85)*j,Wt=(Kt("KeyW")||Kt("ArrowUp"))-(Kt("KeyS")||Kt("ArrowDown"))-P[1],Ot=Kt("KeyD")-Kt("KeyA")+P[0],ie=Kt("ArrowRight")-Kt("ArrowLeft");if(M){(Wt||ie||Ot)&&Pt(-j*230*(ie+Ot),Wt*j*240,!0);return}if(ie&&(w+=ie*j*1.716,_=!0),Ot||Wt){yt/=Math.max(1,Math.hypot(Ot,Wt));let ke=Math.ceil(yt/.075)||1;yt/=ke;let N=yt*(Math.sin(w)*Wt+Math.cos(w)*Ot),We=yt*(-Math.cos(w)*Wt+Math.sin(w)*Ot);for(let oe=0;oe<ke;oe++)[y.x,y.z]=$h(y.x,y.z,N,We);let ae=Jh(y.x,y.z);ae!==E&&(E=ae,n(t[ae].key)),_=!0}let me=m+Ja(y.x,y.z);Math.abs(y.y-me)>.001&&(y.y+=(me-y.y)*Math.min(1,13*j),_=!0)}let qt=0,Ht=null;function Vt(j){if(Ht=null,!d)return;let yt=Math.max(.001,Math.min(.075,(j-qt)/1e3));qt=j,Ct(yt),_&&Tt(),Ht=requestAnimationFrame(Vt)}qe("quality").hidden=h.capabilities.maxTextureSize<4096,qe("quality").onclick=H.quality,qe("orbit").onclick=()=>rt(!M),qe("roof").onclick=()=>Et(!g),i.requestPointerLock&&!jh&&document.body.classList.add("canlock"),qe("lock").onclick=async()=>{try{await i.requestPointerLock(),r()}catch{document.body.classList.remove("canlock")}},document.addEventListener("pointerlockchange",()=>{p=document.pointerLockElement===i,document.body.classList.toggle("locked",p),qe("cross").hidden=!p,U.clear(),C.clear()}),addEventListener("keydown",j=>{!d||j.metaKey||j.ctrlKey||j.altKey||document.querySelector("dialog[open]")||(j.code==="KeyR"&&M&&!j.repeat&&Et(!g),j.code==="KeyF"&&!M&&!j.repeat&&document.body.classList.contains("canlock")&&(p?Y():qe("lock").click()),(j.code.startsWith("Arrow")||["KeyW","KeyS","KeyA","KeyD"].includes(j.code))&&(r(),j.preventDefault()),C.add(j.code))}),addEventListener("keyup",j=>C.delete(j.code)),addEventListener("blur",Y),addEventListener("resize",()=>{d&&vt()}),i.addEventListener("pointerdown",j=>{p||j.button!==0||(r(),i.setPointerCapture(j.pointerId),U.set(j.pointerId,[j.clientX,j.clientY]))}),i.addEventListener("pointermove",j=>{if(p){Pt(j.movementX,j.movementY);return}if(!U.has(j.pointerId))return;let[yt,Wt]=U.get(j.pointerId);if(U.size===1)Pt(j.clientX-yt,j.clientY-Wt,!0);else{let[Ot,ie]=Array.from(U.entries()).find(me=>me[0]!==j.pointerId)[1];dt(Gn(Math.hypot(j.clientX-Ot,j.clientY-ie)/Math.max(1,Math.hypot(yt-Ot,Wt-ie)),.82,1.22))}U.set(j.pointerId,[j.clientX,j.clientY])});for(let j of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(j,yt=>U.delete(yt.pointerId));i.addEventListener("wheel",j=>{r(),j.preventDefault(),dt(Math.exp(Gn(-j.deltaY*.0012,-.18,.18)))},{passive:!1});let re=qe("joy");function pe(j){let yt=re.getBoundingClientRect(),Wt=j.clientX-yt.left-yt.width/2,Ot=j.clientY-yt.top-yt.height/2,ie=yt.width*.286,me=Math.max(ie,Math.hypot(Wt,Ot));P[0]=Wt/me,P[1]=Ot/me,re.firstElementChild.style.transform="translate("+ie*P[0]+"px,"+ie*P[1]+"px)"}return re.onpointerdown=j=>{r(),re.setPointerCapture(j.pointerId),pe(j)},re.onpointermove=j=>{re.hasPointerCapture(j.pointerId)&&pe(j)},re.onpointercancel=re.onpointerup=re.onlostpointercapture=()=>{P[0]=P[1]=0,re.firstElementChild.style.transform=""},i.addEventListener("webglcontextrestored",()=>{h.shadowMap.needsUpdate=!0,_=!0}),a(.96),await tu(),await tu(),{get orbiting(){return M},frame(){return Tt(),i},get sight(){if(!d||M||E<0)return null;let[j,yt]=t[E].eye;return Math.hypot(y.x-j,y.z-yt)>.24?null:{yaw:w,pitch:b,t:Math.tan(c.fov*Math.PI/360)}},activate(j,yt,Wt,Ot){(!Wt||!d)&&xt(j,Ot),Q(yt),vt(),d=!0,qt=performance.now(),Tt(),Ht===null&&(Ht=requestAnimationFrame(Vt))},stop(){d=!1,Y(),Ht!==null&&cancelAnimationFrame(Ht),Ht=null},zoom:dt,release:Y,reset:xt,orbit:rt}}export{o4 as createWalk};
