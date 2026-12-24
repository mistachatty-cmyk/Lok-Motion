var As=Object.defineProperty;var Ns=(o,t)=>{for(var e in t)As(o,e,{get:t[e],enumerable:!0})};var Ce={};Ns(Ce,{ApplyCollision:()=>xi,ApplyForce:()=>ge,ApplySequences:()=>De,AxisAngleGenerator:()=>Ut,BaseBatchedRenderer:()=>ti,BaseSpriteBatch:()=>Ze,BaseTrailBatch:()=>We,BatchedParticleRenderer:()=>Wr,BatchedRenderer:()=>ei,BehaviorFromJSON:()=>bi,BehaviorTypes:()=>_t,Bezier:()=>Et,ChangeEmitDirection:()=>Se,CircleEmitter:()=>ee,ColorBySpeed:()=>_e,ColorGeneratorFromJSON:()=>Oe,ColorOverLife:()=>ae,ColorRange:()=>Pt,ConeEmitter:()=>te,ConstantColor:()=>gt,ConstantValue:()=>R,DEG2RAD:()=>Si,DonutEmitter:()=>ie,EmitSubParticleSystem:()=>wt,EmitterFromJSON:()=>zi,EmitterMode:()=>W,EmitterShapes:()=>Rt,Euler:()=>Wt,EulerGenerator:()=>Le,ForceOverLife:()=>ce,FrameOverLife:()=>me,GeneratorFromJSON:()=>kt,Gradient:()=>Ct,GravityForce:()=>xe,GridEmitter:()=>ne,HemisphereEmitter:()=>re,IntervalValue:()=>xt,LimitSpeedOverLife:()=>Te,MathUtils:()=>zt,Matrix3:()=>lt,Matrix4:()=>ht,MeshSurfaceEmitter:()=>Ee,MeshSurfaceEmitterPlugin:()=>zs,NodeParticle:()=>gi,Noise:()=>Me,OrbitOverLife:()=>fe,ParticleEmitter:()=>Xe,ParticleMeshPhysicsMaterial:()=>Ke,ParticleMeshStandardMaterial:()=>Qe,ParticleSystem:()=>Ye,PiecewiseBezier:()=>$t,PiecewiseFunction:()=>Ve,Plugins:()=>Ti,PointEmitter:()=>se,QuarksLoader:()=>Ii,QuarksPrefab:()=>ii,QuarksUtil:()=>Vi,Quaternion:()=>C,RAD2DEG:()=>vi,RandomColor:()=>Fe,RandomColorBetweenGradient:()=>Ie,RandomQuatGenerator:()=>jt,RecordState:()=>Je,RectangleEmitter:()=>oe,RenderMode:()=>w,Rotation3DOverLife:()=>le,RotationBySpeed:()=>be,RotationGeneratorFromJSON:()=>_i,RotationOverLife:()=>he,SequencerFromJSON:()=>ds,SizeBySpeed:()=>ze,SizeOverLife:()=>ue,SpeedOverLife:()=>de,SphereEmitter:()=>vt,SpriteBatch:()=>$e,SpriteParticle:()=>pe,SubParticleEmitMode:()=>yt,TRAIL_POINT_LAYOUT:()=>Gr,TRAIL_VERTEX_LAYOUT:()=>ki,TextureSequencer:()=>we,TrailBatch:()=>je,TrailParticle:()=>Mt,TurbulenceField:()=>ve,VFXBatch:()=>Pe,ValueGeneratorFromJSON:()=>A,Vector2:()=>ft,Vector3:()=>x,Vector3Function:()=>St,Vector3GeneratorFromJSON:()=>us,Vector4:()=>it,WebGLCoordinateSystem:()=>Yt,WebGPUCoordinateSystem:()=>pi,WidthOverLength:()=>ye,ceilPowerOfTwo:()=>os,clamp:()=>at,damp:()=>Wi,degToRad:()=>ss,denormalize:()=>ls,euclideanModulo:()=>Mi,floorPowerOfTwo:()=>as,generateUUID:()=>Xi,getPhysicsResolver:()=>fs,getSpriteInstanceLayout:()=>Ri,getValueFromEmitterMode:()=>bt,inverseLerp:()=>Zi,isPowerOfTwo:()=>ns,lerp:()=>wi,loadPlugin:()=>Oi,mapLinear:()=>Yi,normalize:()=>cs,pingpong:()=>Qi,radToDeg:()=>rs,randFloat:()=>ts,randFloatSpread:()=>es,randInt:()=>ji,registerShaderChunks:()=>bs,seededRandom:()=>is,setPhysicsResolver:()=>Bs,setQuaternionFromProperEuler:()=>hs,smootherstep:()=>$i,smoothstep:()=>Ki,supportsFloat16Array:()=>Os,unloadPlugin:()=>Ds});import*as Ss from"../three/index.js";import{Triangle as Gs,Vector3 as Ai,Object3D as Li,Mesh as vs,Layers as He,PlaneGeometry as qs,MeshBasicMaterial as ps,DoubleSide as ys,AdditiveBlending as Ms,InstancedInterleavedBuffer as Hs,DynamicDrawUsage as Pi,InterleavedBufferAttribute as ws,InstancedBufferGeometry as Xs,BufferGeometry as Ys,BufferAttribute as Zs,InterleavedBuffer as Ws,MeshPhysicalMaterial as Qs,MeshStandardMaterial as Ks,Uniform as ct,ShaderMaterial as Ci,Group as _s,Clock as $s,AnimationMixer as js,LoopOnce as tr,ObjectLoader as er,Bone as ir,Sprite as sr,Points as rr,LineSegments as nr,LineLoop as or,Line as ar,LOD as hr,BatchedMesh as lr,Box3 as cr,Sphere as ur,InstancedMesh as dr,InstancedBufferAttribute as gs,SkinnedMesh as mr,LightProbe as fr,SphericalHarmonics3 as pr,HemisphereLight as yr,SpotLight as gr,RectAreaLight as xr,PointLight as Sr,DirectionalLight as vr,AmbientLight as Mr,OrthographicCamera as wr,PerspectiveCamera as _r,Scene as zr,Color as br,Fog as Tr,FogExp2 as Or}from"../three/index.js";var j=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bi=1234567,Si=Math.PI/180,vi=180/Math.PI;function Xi(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(j[o&255]+j[o>>8&255]+j[o>>16&255]+j[o>>24&255]+"-"+j[t&255]+j[t>>8&255]+"-"+j[t>>16&15|64]+j[t>>24&255]+"-"+j[e&63|128]+j[e>>8&255]+"-"+j[e>>16&255]+j[e>>24&255]+j[i&255]+j[i>>8&255]+j[i>>16&255]+j[i>>24&255]).toLowerCase()}function at(o,t,e){return Math.max(t,Math.min(e,o))}function Mi(o,t){return(o%t+t)%t}function Yi(o,t,e,i,s){return i+(o-t)*(s-i)/(e-t)}function Zi(o,t,e){return o!==t?(e-o)/(t-o):0}function wi(o,t,e){return(1-e)*o+e*t}function Wi(o,t,e,i){return wi(o,t,1-Math.exp(-e*i))}function Qi(o,t=1){return t-Math.abs(Mi(o,t*2)-t)}function Ki(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function $i(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function ji(o,t){return o+Math.floor(Math.random()*(t-o+1))}function ts(o,t){return o+Math.random()*(t-o)}function es(o){return o*(.5-Math.random())}function is(o){o!==void 0&&(Bi=o);let t=Bi+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ss(o){return o*Si}function rs(o){return o*vi}function ns(o){return(o&o-1)===0&&o!==0}function os(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function as(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function hs(o,t,e,i,s){let n=Math.cos,r=Math.sin,h=n(e/2),a=r(e/2),l=n((t+i)/2),c=r((t+i)/2),d=n((t-i)/2),m=r((t-i)/2),f=n((i-t)/2),u=r((i-t)/2);switch(s){case"XYX":o.set(h*c,a*d,a*m,h*l);break;case"YZY":o.set(a*m,h*c,a*d,h*l);break;case"ZXZ":o.set(a*d,a*m,h*c,h*l);break;case"XZX":o.set(h*c,a*u,a*f,h*l);break;case"YXY":o.set(a*f,h*c,a*u,h*l);break;case"ZYZ":o.set(a*u,a*f,h*c,h*l);break;default:console.warn("../math.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function cs(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:Si,RAD2DEG:vi,generateUUID:Xi,clamp:at,euclideanModulo:Mi,mapLinear:Yi,inverseLerp:Zi,lerp:wi,damp:Wi,pingpong:Qi,smoothstep:Ki,smootherstep:$i,randInt:ji,randFloat:ts,randFloatSpread:es,seededRandom:is,degToRad:ss,radToDeg:rs,isPowerOfTwo:ns,ceilPowerOfTwo:os,floorPowerOfTwo:as,setQuaternionFromProperEuler:hs,normalize:cs,denormalize:ls},C=class o{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,h){let a=i[s+0],l=i[s+1],c=i[s+2],d=i[s+3],m=n[r+0],f=n[r+1],u=n[r+2],p=n[r+3];if(h===0){t[e+0]=a,t[e+1]=l,t[e+2]=c,t[e+3]=d;return}if(h===1){t[e+0]=m,t[e+1]=f,t[e+2]=u,t[e+3]=p;return}if(d!==p||a!==m||l!==f||c!==u){let y=1-h,g=a*m+l*f+c*u+d*p,b=g>=0?1:-1,O=1-g*g;if(O>Number.EPSILON){let S=Math.sqrt(O),M=Math.atan2(S,g*b);y=Math.sin(y*M)/S,h=Math.sin(h*M)/S}let _=h*b;if(a=a*y+m*_,l=l*y+f*_,c=c*y+u*_,d=d*y+p*_,y===1-h){let S=1/Math.sqrt(a*a+l*l+c*c+d*d);a*=S,l*=S,c*=S,d*=S}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,n,r){let h=i[s],a=i[s+1],l=i[s+2],c=i[s+3],d=n[r],m=n[r+1],f=n[r+2],u=n[r+3];return t[e]=h*u+c*d+a*f-l*m,t[e+1]=a*u+c*m+l*d-h*f,t[e+2]=l*u+c*f+h*m-a*d,t[e+3]=c*u-h*d-a*m-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new o(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,n=t._z,r=t._order,h=Math.cos,a=Math.sin,l=h(i/2),c=h(s/2),d=h(n/2),m=a(i/2),f=a(s/2),u=a(n/2);switch(r){case"XYZ":this._x=m*c*d+l*f*u,this._y=l*f*d-m*c*u,this._z=l*c*u+m*f*d,this._w=l*c*d-m*f*u;break;case"YXZ":this._x=m*c*d+l*f*u,this._y=l*f*d-m*c*u,this._z=l*c*u-m*f*d,this._w=l*c*d+m*f*u;break;case"ZXY":this._x=m*c*d-l*f*u,this._y=l*f*d+m*c*u,this._z=l*c*u+m*f*d,this._w=l*c*d-m*f*u;break;case"ZYX":this._x=m*c*d-l*f*u,this._y=l*f*d+m*c*u,this._z=l*c*u-m*f*d,this._w=l*c*d+m*f*u;break;case"YZX":this._x=m*c*d+l*f*u,this._y=l*f*d+m*c*u,this._z=l*c*u-m*f*d,this._w=l*c*d-m*f*u;break;case"XZY":this._x=m*c*d-l*f*u,this._y=l*f*d-m*c*u,this._z=l*c*u+m*f*d,this._w=l*c*d+m*f*u;break;default:console.warn("../math.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],h=e[5],a=e[9],l=e[2],c=e[6],d=e[10],m=i+h+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(c-a)*f,this._y=(n-l)*f,this._z=(r-s)*f}else if(i>h&&i>d){let f=2*Math.sqrt(1+i-h-d);this._w=(c-a)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(n+l)/f}else if(h>d){let f=2*Math.sqrt(1+h-i-d);this._w=(n-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(a+c)/f}else{let f=2*Math.sqrt(1+d-i-h);this._w=(r-s)/f,this._x=(n+l)/f,this._y=(a+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(at(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,n=t._z,r=t._w,h=e._x,a=e._y,l=e._z,c=e._w;return this._x=i*c+r*h+s*l-n*a,this._y=s*c+r*a+n*h-i*l,this._z=n*c+r*l+i*a-s*h,this._w=r*c-i*h-s*a-n*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,n=this._z,r=this._w,h=r*t._w+i*t._x+s*t._y+n*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=r,this._x=i,this._y=s,this._z=n,this;let a=1-h*h;if(a<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*n+e*this._z,this.normalize(),this}let l=Math.sqrt(a),c=Math.atan2(l,h),d=Math.sin((1-e)*c)/l,m=Math.sin(e*c)/l;return this._w=r*d+this._w*m,this._x=i*d+this._x*m,this._y=s*d+this._y*m,this._z=n*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class o{constructor(t=0,e=0,i=0){this.isVector3=!0,o.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new o(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Di.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Di.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,h=t.z,a=t.w,l=2*(r*s-h*i),c=2*(h*e-n*s),d=2*(n*i-r*e);return this.x=e+a*l+r*d-h*c,this.y=i+a*c+h*l-n*d,this.z=s+a*d+n*c-r*l,this}transformDirection(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,n=t.z,r=e.x,h=e.y,a=e.z;return this.x=s*a-n*h,this.y=n*r-i*a,this.z=i*h-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ci.copy(this).projectOnVector(t),this.sub(ci)}reflect(t){return this.sub(ci.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(at(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}abs(){return this.x=Math.abs(this.x),this.y=Math.abs(this.y),this.z=Math.abs(this.z),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ci=new x,Di=new C,Yt=2e3,pi=2001,ht=class o{constructor(t,e,i,s,n,r,h,a,l,c,d,m,f,u,p,y){this.isMatrix4=!0,o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,h,a,l,c,d,m,f,u,p,y)}extractPosition(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)}multiplyToArray(t,e,i){return console.error("THREE.Matrix4: .multiplyToArray() has been removed."),this}setRotationFromQuaternion(t){return this.makeRotationFromQuaternion(t)}set(t,e,i,s,n,r,h,a,l,c,d,m,f,u,p,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=r,g[9]=h,g[13]=a,g[2]=l,g[6]=c,g[10]=d,g[14]=m,g[3]=f,g[7]=u,g[11]=p,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/At.setFromMatrixColumn(t,0).length(),n=1/At.setFromMatrixColumn(t,1).length(),r=1/At.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),h=Math.sin(i),a=Math.cos(s),l=Math.sin(s),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let m=r*c,f=r*d,u=h*c,p=h*d;e[0]=a*c,e[4]=-a*d,e[8]=l,e[1]=f+u*l,e[5]=m-p*l,e[9]=-h*a,e[2]=p-m*l,e[6]=u+f*l,e[10]=r*a}else if(t.order==="YXZ"){let m=a*c,f=a*d,u=l*c,p=l*d;e[0]=m+p*h,e[4]=u*h-f,e[8]=r*l,e[1]=r*d,e[5]=r*c,e[9]=-h,e[2]=f*h-u,e[6]=p+m*h,e[10]=r*a}else if(t.order==="ZXY"){let m=a*c,f=a*d,u=l*c,p=l*d;e[0]=m-p*h,e[4]=-r*d,e[8]=u+f*h,e[1]=f+u*h,e[5]=r*c,e[9]=p-m*h,e[2]=-r*l,e[6]=h,e[10]=r*a}else if(t.order==="ZYX"){let m=r*c,f=r*d,u=h*c,p=h*d;e[0]=a*c,e[4]=u*l-f,e[8]=m*l+p,e[1]=a*d,e[5]=p*l+m,e[9]=f*l-u,e[2]=-l,e[6]=h*a,e[10]=r*a}else if(t.order==="YZX"){let m=r*a,f=r*l,u=h*a,p=h*l;e[0]=a*c,e[4]=p-m*d,e[8]=u*d+f,e[1]=d,e[5]=r*c,e[9]=-h*c,e[2]=-l*c,e[6]=f*d+u,e[10]=m-p*d}else if(t.order==="XZY"){let m=r*a,f=r*l,u=h*a,p=h*l;e[0]=a*c,e[4]=-d,e[8]=l*c,e[1]=m*d+p,e[5]=r*c,e[9]=f*d-u,e[2]=u*d-f,e[6]=h*c,e[10]=p*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Es,t,Ps)}lookAt(t,e,i){let s=this.elements;return st.subVectors(t,e),st.lengthSq()===0&&(st.z=1),st.normalize(),pt.crossVectors(i,st),pt.lengthSq()===0&&(Math.abs(i.z)===1?st.x+=1e-4:st.z+=1e-4,st.normalize(),pt.crossVectors(i,st)),pt.normalize(),Ue.crossVectors(st,pt),s[0]=pt.x,s[4]=Ue.x,s[8]=st.x,s[1]=pt.y,s[5]=Ue.y,s[9]=st.y,s[2]=pt.z,s[6]=Ue.z,s[10]=st.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],h=i[4],a=i[8],l=i[12],c=i[1],d=i[5],m=i[9],f=i[13],u=i[2],p=i[6],y=i[10],g=i[14],b=i[3],O=i[7],_=i[11],S=i[15],M=s[0],v=s[4],N=s[8],P=s[12],k=s[1],E=s[5],G=s[9],Y=s[13],U=s[2],T=s[6],F=s[10],L=s[14],H=s[3],z=s[7],J=s[11],D=s[15];return n[0]=r*M+h*k+a*U+l*H,n[4]=r*v+h*E+a*T+l*z,n[8]=r*N+h*G+a*F+l*J,n[12]=r*P+h*Y+a*L+l*D,n[1]=c*M+d*k+m*U+f*H,n[5]=c*v+d*E+m*T+f*z,n[9]=c*N+d*G+m*F+f*J,n[13]=c*P+d*Y+m*L+f*D,n[2]=u*M+p*k+y*U+g*H,n[6]=u*v+p*E+y*T+g*z,n[10]=u*N+p*G+y*F+g*J,n[14]=u*P+p*Y+y*L+g*D,n[3]=b*M+O*k+_*U+S*H,n[7]=b*v+O*E+_*T+S*z,n[11]=b*N+O*G+_*F+S*J,n[15]=b*P+O*Y+_*L+S*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],h=t[5],a=t[9],l=t[13],c=t[2],d=t[6],m=t[10],f=t[14],u=t[3],p=t[7],y=t[11],g=t[15];return u*(+n*a*d-s*l*d-n*h*m+i*l*m+s*h*f-i*a*f)+p*(+e*a*f-e*l*m+n*r*m-s*r*f+s*l*c-n*a*c)+y*(+e*l*d-e*h*f-n*r*d+i*r*f+n*h*c-i*l*c)+g*(-s*h*c-e*a*d+e*h*m+s*r*d-i*r*m+i*a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],a=t[6],l=t[7],c=t[8],d=t[9],m=t[10],f=t[11],u=t[12],p=t[13],y=t[14],g=t[15],b=d*y*l-p*m*l+p*a*f-h*y*f-d*a*g+h*m*g,O=u*m*l-c*y*l-u*a*f+r*y*f+c*a*g-r*m*g,_=c*p*l-u*d*l+u*h*f-r*p*f-c*h*g+r*d*g,S=u*d*a-c*p*a-u*h*m+r*p*m+c*h*y-r*d*y,M=e*b+i*O+s*_+n*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/M;return t[0]=b*v,t[1]=(p*m*n-d*y*n-p*s*f+i*y*f+d*s*g-i*m*g)*v,t[2]=(h*y*n-p*a*n+p*s*l-i*y*l-h*s*g+i*a*g)*v,t[3]=(d*a*n-h*m*n-d*s*l+i*m*l+h*s*f-i*a*f)*v,t[4]=O*v,t[5]=(c*y*n-u*m*n+u*s*f-e*y*f-c*s*g+e*m*g)*v,t[6]=(u*a*n-r*y*n-u*s*l+e*y*l+r*s*g-e*a*g)*v,t[7]=(r*m*n-c*a*n+c*s*l-e*m*l-r*s*f+e*a*f)*v,t[8]=_*v,t[9]=(u*d*n-c*p*n-u*i*f+e*p*f+c*i*g-e*d*g)*v,t[10]=(r*p*n-u*h*n+u*i*l-e*p*l-r*i*g+e*h*g)*v,t[11]=(c*h*n-r*d*n-c*i*l+e*d*l+r*i*f-e*h*f)*v,t[12]=S*v,t[13]=(c*p*s-u*d*s+u*i*m-e*p*m-c*i*y+e*d*y)*v,t[14]=(u*h*s-r*p*s-u*i*a+e*p*a+r*i*y-e*h*y)*v,t[15]=(r*d*s-c*h*s+c*i*a-e*d*a-r*i*m+e*h*m)*v,this}scale(t){let e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,h=t.y,a=t.z,l=n*r,c=n*h;return this.set(l*r+i,l*h-s*a,l*a+s*h,0,l*h+s*a,c*h+i,c*a-s*r,0,l*a-s*h,c*a+s*r,n*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,n=e._x,r=e._y,h=e._z,a=e._w,l=n+n,c=r+r,d=h+h,m=n*l,f=n*c,u=n*d,p=r*c,y=r*d,g=h*d,b=a*l,O=a*c,_=a*d,S=i.x,M=i.y,v=i.z;return s[0]=(1-(p+g))*S,s[1]=(f+_)*S,s[2]=(u-O)*S,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(m+g))*M,s[6]=(y+b)*M,s[7]=0,s[8]=(u+O)*v,s[9]=(y-b)*v,s[10]=(1-(m+p))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,n=At.set(s[0],s[1],s[2]).length(),r=At.set(s[4],s[5],s[6]).length(),h=At.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],ot.copy(this);let l=1/n,c=1/r,d=1/h;return ot.elements[0]*=l,ot.elements[1]*=l,ot.elements[2]*=l,ot.elements[4]*=c,ot.elements[5]*=c,ot.elements[6]*=c,ot.elements[8]*=d,ot.elements[9]*=d,ot.elements[10]*=d,e.setFromRotationMatrix(ot),i.x=n,i.y=r,i.z=h,this}makePerspective(t,e,i,s,n,r,h=Yt){let a=this.elements,l=2*n/(e-t),c=2*n/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),f,u;if(h===Yt)f=-(r+n)/(r-n),u=-2*r*n/(r-n);else if(h===pi)f=-r/(r-n),u=-r*n/(r-n);else throw new Error("Matrix4.makePerspective(): Invalid coordinate system: "+h);return a[0]=l,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=c,a[9]=m,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=u,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,n,r,h=Yt){let a=this.elements,l=1/(e-t),c=1/(i-s),d=1/(r-n),m=(e+t)*l,f=(i+s)*c,u,p;if(h===Yt)u=(r+n)*d,p=-2*d;else if(h===pi)u=n*d,p=-1*d;else throw new Error("../math.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-m,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-f,a[2]=0,a[6]=0,a[10]=p,a[14]=-u,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},At=new x,ot=new ht,Es=new x(0,0,0),Ps=new x(1,1,1),pt=new x,Ue=new x,st=new x,Gi=new ht,qi=new C,Wt=class o{constructor(t=0,e=0,i=0,s=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new o(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,n=s[0],r=s[4],h=s[8],a=s[1],l=s[5],c=s[9],d=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(h,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(at(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(a,n));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(a,n)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(h,f));break;case"XZY":this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(h,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("../math.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gi,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qi.setFromEuler(this),this.setFromQuaternion(qi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(t){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var ft=class o{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new o(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(at(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ft.isVector2=!0;var it=class o{constructor(t=0,e=0,i=0,s=1){o.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new o(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n,a=t.elements,l=a[0],c=a[4],d=a[8],m=a[1],f=a[5],u=a[9],p=a[2],y=a[6],g=a[10];if(Math.abs(c-m)<.01&&Math.abs(d-p)<.01&&Math.abs(u-y)<.01){if(Math.abs(c+m)<.1&&Math.abs(d+p)<.1&&Math.abs(u+y)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(l+1)/2,_=(f+1)/2,S=(g+1)/2,M=(c+m)/4,v=(d+p)/4,N=(u+y)/4;return O>_&&O>S?O<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(O),s=M/i,n=v/i):_>S?_<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(_),i=M/s,n=N/s):S<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(S),i=v/n,s=N/n),this.set(i,s,n,e),this}let b=Math.sqrt((y-u)*(y-u)+(d-p)*(d-p)+(m-c)*(m-c));return Math.abs(b)<.001&&(b=1),this.x=(y-u)/b,this.y=(d-p)/b,this.z=(m-c)/b,this.w=Math.acos((l+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lt=class o{constructor(t,e,i,s,n,r,h,a,l){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,h,a,l)}set(t,e,i,s,n,r,h,a,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=h,c[3]=e,c[4]=n,c[5]=a,c[6]=i,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],h=i[3],a=i[6],l=i[1],c=i[4],d=i[7],m=i[2],f=i[5],u=i[8],p=s[0],y=s[3],g=s[6],b=s[1],O=s[4],_=s[7],S=s[2],M=s[5],v=s[8];return n[0]=r*p+h*b+a*S,n[3]=r*y+h*O+a*M,n[6]=r*g+h*_+a*v,n[1]=l*p+c*b+d*S,n[4]=l*y+c*O+d*M,n[7]=l*g+c*_+d*v,n[2]=m*p+f*b+u*S,n[5]=m*y+f*O+u*M,n[8]=m*g+f*_+u*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*h*l-i*n*c+i*h*a+s*n*l-s*r*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],h=t[5],a=t[6],l=t[7],c=t[8],d=c*r-h*l,m=h*a-c*n,f=l*n-r*a,u=e*d+i*m+s*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/u;return t[0]=d*p,t[1]=(s*l-c*i)*p,t[2]=(h*i-s*r)*p,t[3]=m*p,t[4]=(c*e-s*a)*p,t[5]=(s*n-h*e)*p,t[6]=f*p,t[7]=(i*a-l*e)*p,t[8]=(r*e-i*n)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,h){let a=Math.cos(n),l=Math.sin(n);return this.set(i*a,i*l,-i*(a*r+l*h)+r+t,-s*l,s*a,-s*(-l*r+a*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(ui.makeScale(t,e)),this}rotate(t){return this.premultiply(ui.makeRotation(-t)),this}translate(t,e){return this.premultiply(ui.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new o().fromArray(this.elements)}},ui=new lt,W;(function(o){o[o.Random=0]="Random",o[o.Loop=1]="Loop",o[o.PingPong=2]="PingPong",o[o.Burst=3]="Burst"})(W||(W={}));function bt(o,t,e,i){let s;switch(W.Random===o?t=Math.random():W.Burst===o&&i.isBursting&&(t=i.burstParticleIndex/i.burstParticleCount),e>0?s=Math.floor(t/e)*e:s=t,o){case W.Loop:s=s%1;break;case W.PingPong:s=Math.abs(s%2-1);break}return s}var Et=class o{constructor(t,e,i,s){this.p=[t,e,i,s]}genValue(t){let e=t*t,i=t*t*t,s=1-t,n=s*s,r=n*s;return this.p[0]*r+this.p[1]*n*t*3+this.p[2]*s*e*3+this.p[3]*i}derivativeCoefficients(t){let e=[];for(let i=t,s=i.length-1;s>0;s--){let n=[];for(let r=0;r<s;r++){let h=s*(i[r+1]-i[r]);n.push(h)}e.push(n),i=n}return e}getSlope(t){let e=this.derivativeCoefficients(this.p)[0],i=1-t,s=i*i,n=i*t*2,r=t*t;return s*e[0]+n*e[1]+r*e[2]}controlCurve(t,e){this.p[1]=t/3+this.p[0],this.p[2]=this.p[3]-e/3}hull(t){let e=this.p,i=[],s,n=0,r=0,h=0,a=[];for(a[n++]=e[0],a[n++]=e[1],a[n++]=e[2],a[n++]=e[3];e.length>1;){for(i=[],r=0,h=e.length-1;r<h;r++)s=t*e[r]+(1-t)*e[r+1],a[n++]=s,i.push(s);e=i}return a}split(t){let e=this.hull(t);return{left:new o(e[0],e[4],e[7],e[9]),right:new o(e[9],e[8],e[6],e[3]),span:e}}clone(){return new o(this.p[0],this.p[1],this.p[2],this.p[3])}toJSON(){return{p0:this.p[0],p1:this.p[1],p2:this.p[2],p3:this.p[3]}}static fromJSON(t){return new o(t.p0,t.p1,t.p2,t.p3)}},Qt=o=>({r:o.x,g:o.y,b:o.z,a:o.w}),Kt=o=>new it(o.r,o.g,o.b,o.a),Cs=(o,t)=>{switch(t){case"Vector3":return new x(o.x,o.y,o.z);case"Vector4":return new it(o.x,o.y,o.z,o.w);case"Color":return new x(o.r,o.g,o.b);case"Number":return o;default:return o}},Us=(o,t)=>{switch(t){case"Vector3":return{x:o.x,y:o.y,z:o.z};case"Vector4":return{x:o.x,y:o.y,z:o.z,w:o.w};case"Color":return{r:o.x,g:o.y,b:o.z};case"Number":return o;default:return o}},Fe=class o{constructor(t,e){this.a=t,this.b=e,this.type="value"}startGen(t){}genColor(t,e){let i=Math.random();return e.copy(this.a).lerp(this.b,i)}toJSON(){return{type:"RandomColor",a:Qt(this.a),b:Qt(this.b)}}static fromJSON(t){return new o(Kt(t.a),Kt(t.b))}clone(){return new o(this.a.clone(),this.b.clone())}},Pt=class o{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e){return this.indexCount===-1&&this.startGen(t),e.copy(this.a).lerp(this.b,t[this.indexCount])}toJSON(){return{type:"ColorRange",a:Qt(this.a),b:Qt(this.b)}}static fromJSON(t){return new o(Kt(t.a),Kt(t.b))}clone(){return new o(this.a.clone(),this.b.clone())}},Nt=class o{constructor(t,e){this.subType=e,this.type="function",this.keys=t}findKey(t){let e=0,i=0,s=this.keys.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let n=i;n<=s;n++)if(t>=this.getStartX(n)&&t<=this.getEndX(n))return n;return-1}getStartX(t){return this.keys[t][1]}getEndX(t){return t+1<this.keys.length?this.keys[t+1][1]:1}genValue(t,e){let i=this.findKey(e);return this.subType==="Number"?i===-1?this.keys[0][0]:i+1>=this.keys.length?this.keys[this.keys.length-1][0]:(this.keys[i+1][0]-this.keys[i][0])*((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))+this.keys[i][0]:i===-1?t.copy(this.keys[0][0]):i+1>=this.keys.length?t.copy(this.keys[this.keys.length-1][0]):t.copy(this.keys[i][0]).lerp(this.keys[i+1][0],(e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toJSON(){return this.keys[0][0].constructor.name,{type:"CLinearFunction",subType:this.subType,keys:this.keys.map(([t,e])=>({value:Us(t,this.subType),pos:e}))}}static fromJSON(t){return new o(t.keys.map(e=>[Cs(e.value,t.subType),e.pos]),t.subType)}clone(){return this.subType==="Number"?new o(this.keys.map(([t,e])=>[t,e]),this.subType):new o(this.keys.map(([t,e])=>[t.clone(),e]),this.subType)}},Re=new x,Ct=class o{constructor(t=[[new x(0,0,0),0],[new x(1,1,1),0]],e=[[1,0],[1,1]]){this.type="function",this.color=new Nt(t,"Color"),this.alpha=new Nt(e,"Number")}genColor(t,e,i){return this.color.genValue(Re,i),e.set(Re.x,Re.y,Re.z,this.alpha.genValue(1,i))}toJSON(){return{type:"Gradient",color:this.color.toJSON(),alpha:this.alpha.toJSON()}}static fromJSON(t){if(t.functions){let e=t.functions.map(i=>[Pt.fromJSON(i.function).a,i.start]);return t.functions.length>0&&e.push([Pt.fromJSON(t.functions[t.functions.length-1].function).b,1]),new o(e.map(i=>[new x(i[0].x,i[0].y,i[0].z),i[1]]),e.map(i=>[i[0].w,i[1]]))}else{let e=new o;return e.alpha=Nt.fromJSON(t.alpha),e.color=Nt.fromJSON(t.color),e}}clone(){let t=new o;return t.alpha=this.alpha.clone(),t.color=this.color.clone(),t}startGen(t){}},di=new it,Ie=class o{constructor(t,e){this.indexCount=0,this.type="function",this.gradient1=t,this.gradient2=e}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e,i){return this.gradient1.genColor(t,e,i),this.gradient2.genColor(t,di,i),t&&t[this.indexCount]!==void 0?e.lerp(di,t[this.indexCount]):e.lerp(di,Math.random()),e}toJSON(){return{type:"RandomColorBetweenGradient",gradient1:this.gradient1.toJSON(),gradient2:this.gradient2.toJSON()}}static fromJSON(t){return new o(Ct.fromJSON(t.gradient1),Ct.fromJSON(t.gradient2))}clone(){return new o(this.gradient1.clone(),this.gradient2.clone())}},gt=class o{constructor(t){this.color=t,this.type="value"}startGen(t){}genColor(t,e){return e.copy(this.color)}toJSON(){return{type:"ConstantColor",color:Qt(this.color)}}static fromJSON(t){return new o(Kt(t.color))}clone(){return new o(this.color.clone())}};function Oe(o){switch(o.type){case"ConstantColor":return gt.fromJSON(o);case"ColorRange":return Pt.fromJSON(o);case"RandomColor":return Fe.fromJSON(o);case"Gradient":return Ct.fromJSON(o);case"RandomColorBetweenGradient":return Ie.fromJSON(o);default:return new gt(new it(1,1,1,1))}}var R=class o{constructor(t){this.value=t,this.type="value"}startGen(t){}genValue(t){return this.value}toJSON(){return{type:"ConstantValue",value:this.value}}static fromJSON(t){return new o(t.value)}clone(){return new o(this.value)}},xt=class o{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genValue(t){return this.indexCount===-1&&this.startGen(t),zt.lerp(this.a,this.b,t[this.indexCount])}toJSON(){return{type:"IntervalValue",a:this.a,b:this.b}}static fromJSON(t){return new o(t.a,t.b)}clone(){return new o(this.a,this.b)}},Ve=class{constructor(){this.functions=new Array}findFunction(t){let e=0,i=0,s=this.functions.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let n=i;n<=s;n++)if(t>=this.functions[n][1]&&t<=this.getEndX(n))return n;return-1}getStartX(t){return this.functions[t][1]}setStartX(t,e){t>0&&(this.functions[t][1]=e)}getEndX(t){return t+1<this.functions.length?this.functions[t+1][1]:1}setEndX(t,e){t+1<this.functions.length&&(this.functions[t+1][1]=e)}insertFunction(t,e){let i=this.findFunction(t);this.functions.splice(i+1,0,[e,t])}removeFunction(t){return this.functions.splice(t,1)[0][0]}getFunction(t){return this.functions[t][0]}setFunction(t,e){this.functions[t][0]=e}get numOfFunctions(){return this.functions.length}},$t=class o extends Ve{constructor(t=[[new Et(0,1/3,1/3*2,1),0]]){super(),this.type="function",this.functions=t}genValue(t,e=0){let i=this.findFunction(e);return i===-1?0:this.functions[i][0].genValue((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toSVG(t,e){if(e<1)return"";let i=["M",0,this.functions[0][0].p[0]].join(" ");for(let s=1/e;s<=1;s+=1/e)i=[i,"L",s*t,this.genValue(void 0,s)].join(" ");return i}toJSON(){return{type:"PiecewiseBezier",functions:this.functions.map(([t,e])=>({function:t.toJSON(),start:e}))}}static fromJSON(t){return new o(t.functions.map(e=>[Et.fromJSON(e.function),e.start]))}clone(){return new o(this.functions.map(([t,e])=>[t.clone(),e]))}startGen(t){}};function A(o){switch(o.type){case"ConstantValue":return R.fromJSON(o);case"IntervalValue":return xt.fromJSON(o);case"PiecewiseBezier":return $t.fromJSON(o);default:return new R(0)}}var jt=class o{constructor(){this.indexCount=0,this.type="rotation"}startGen(t){this.indexCount=t.length,t.push(new C);let e,i,s,n,r,h;do e=Math.random()*2-1,i=Math.random()*2-1,s=e*e+i*i;while(s>1);do n=Math.random()*2-1,r=Math.random()*2-1,h=n*n+r*r;while(h>1);let a=Math.sqrt((1-s)/h);t[this.indexCount].set(e,i,a*n,a*r)}genValue(t,e,i,s){return this.indexCount===-1&&this.startGen(t),e.copy(t[this.indexCount]),e}toJSON(){return{type:"RandomQuat"}}static fromJSON(t){return new o}clone(){return new o}},Ut=class o{constructor(t,e){this.axis=t,this.angle=e,this.type="rotation"}startGen(t){this.angle.startGen(t)}genValue(t,e,i,s){return e.setFromAxisAngle(this.axis,this.angle.genValue(t,s)*i)}toJSON(){return{type:"AxisAngle",axis:{x:this.axis.x,y:this.axis.y,z:this.axis.z},angle:this.angle.toJSON()}}static fromJSON(t){return new o(new x(t.axis.x,t.axis.y,t.axis.z),A(t.angle))}clone(){return new o(this.axis.clone(),this.angle.clone())}},Le=class o{constructor(t,e,i,s){this.angleX=t,this.angleY=e,this.angleZ=i,this.type="rotation",this.eular=new Wt(0,0,0,s)}startGen(t){this.angleX.startGen(t),this.angleY.startGen(t),this.angleZ.startGen(t)}genValue(t,e,i,s){return this.eular.set(this.angleX.genValue(t,s)*i,this.angleY.genValue(t,s)*i,this.angleZ.genValue(t,s)*i),e.setFromEuler(this.eular)}toJSON(){return{type:"Euler",angleX:this.angleX.toJSON(),angleY:this.angleY.toJSON(),angleZ:this.angleZ.toJSON(),eulerOrder:this.eular.order}}static fromJSON(t){return new o(A(t.angleX),A(t.angleY),A(t.angleZ),t.eulerOrder)}clone(){return new o(this.angleX,this.angleY,this.angleZ,this.eular.order)}};function _i(o){switch(o.type){case"AxisAngle":return Ut.fromJSON(o);case"Euler":return Le.fromJSON(o);case"RandomQuat":return jt.fromJSON(o);default:return new jt}}var St=class o{constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="vec3function"}startGen(t){this.x.startGen(t),this.y.startGen(t),this.z.startGen(t)}genValue(t,e,i){return e.set(this.x.genValue(t,i),this.y.genValue(t,i),this.z.genValue(t,i))}toJSON(){return{type:"Vector3Function",x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new o(A(t.x),A(t.y),A(t.z))}clone(){return new o(this.x,this.y,this.z)}};function us(o){return o.type==="Vector3Function"?St.fromJSON(o):new St(new R(0),new R(0),new R(0))}function kt(o){switch(o.type){case"ConstantValue":case"IntervalValue":case"PiecewiseBezier":return A(o);case"AxisAngle":case"RandomQuat":case"Euler":return _i(o);case"Vector3Function":return us(o);default:return new R(0)}}var te=class o{constructor(t={}){this.type="cone",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.angle=t.angle??Math.PI/6,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[]}update(t,e){W.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=zt.lerp(1-this.thickness,1,Math.random()),n=i*this.arc,r=Math.sqrt(s),h=Math.sin(n),a=Math.cos(n);t.position.x=r*a,t.position.y=r*h,t.position.z=0;let l=this.angle*r;t.velocity.set(0,0,Math.cos(l)).addScaledVector(t.position,Math.sin(l)).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius)}toJSON(){return{type:"cone",radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({radius:t.radius,arc:t.arc,thickness:t.thickness,angle:t.angle,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},ee=class o{constructor(t={}){this.type="circle",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[]}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=zt.lerp(1-this.thickness,1,Math.random()),n=i*this.arc;t.position.x=Math.cos(n),t.position.y=Math.sin(n),t.position.z=0,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*s)}toJSON(){return{type:"circle",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}};function ke(o,t){return Math.floor(Math.random()*(t-o))+o}var Ae=new x(0,1,0),Ne=new x(0,0,0),Rs=new x(1,1,1),Hi=new x(0,0,1),ie=class o{constructor(t={}){this.type="donut",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.donutRadius=t.donutRadius??this.radius*.2,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[],this._m1=new ht}update(t,e){W.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=Math.random(),n=zt.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,h=s*Math.PI*2,a=Math.sin(r),l=Math.cos(r);if(t.position.x=this.radius*l,t.position.y=this.radius*a,t.position.z=0,t.velocity.z=this.donutRadius*n*Math.sin(h),t.velocity.x=this.donutRadius*n*Math.cos(h)*l,t.velocity.y=this.donutRadius*n*Math.cos(h)*a,t.position.add(t.velocity),t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof C){let c=t.rotation;c.x===0&&c.y===0&&c.z===0&&c.w===1&&(this._m1.lookAt(Ne,t.velocity,Ae),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"donut",radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({radius:t.radius,arc:t.arc,thickness:t.thickness,donutRadius:t.donutRadius,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},se=class o{constructor(){this.type="point",this._m1=new ht}update(t,e){}initialize(t){let e=Math.random(),i=Math.random(),s=e*Math.PI*2,n=Math.acos(2*i-1),r=Math.cbrt(Math.random()),h=Math.sin(s),a=Math.cos(s),l=Math.sin(n),c=Math.cos(n);if(t.velocity.x=r*l*a,t.velocity.y=r*l*h,t.velocity.z=r*c,t.velocity.multiplyScalar(t.startSpeed),t.position.setScalar(0),t.rotation instanceof C){let d=t.rotation;d.x===0&&d.y===0&&d.z===0&&d.w===1&&(this._m1.lookAt(Ne,t.velocity,Ae),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"point"}}static fromJSON(t){return new o}clone(){return new o}},vt=class o{constructor(t={}){this.type="sphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[],this._m1=new ht}update(t,e){W.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=Math.random(),n=zt.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,h=Math.acos(2*s-1),a=Math.sin(r),l=Math.cos(r),c=Math.sin(h),d=Math.cos(h);if(t.position.x=c*l,t.position.y=c*a,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*n),t.rotation instanceof C){let m=t.rotation;m.x===0&&m.y===0&&m.z===0&&m.w===1&&(this._m1.lookAt(Ne,t.position,Ae),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"sphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},re=class o{constructor(t={}){this.type="hemisphere",this.currentValue=0,this.radius=t.radius??10,this.arc=t.arc??2*Math.PI,this.thickness=t.thickness??1,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[],this._m1=new ht}update(t,e){W.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=Math.random(),n=zt.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,h=Math.acos(s),a=Math.sin(r),l=Math.cos(r),c=Math.sin(h),d=Math.cos(h);if(t.position.x=c*l,t.position.y=c*a,t.position.z=d,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*n),t.rotation instanceof C){let m=t.rotation;m.x===0&&m.y===0&&m.z===0&&m.w===1&&(this._m1.lookAt(Ne,t.position,Ae),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"hemisphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},ne=class o{constructor(t={}){this.type="grid",this.width=t.width??1,this.height=t.height??1,this.column=t.column??10,this.row=t.row??10}initialize(t){let e=Math.floor(Math.random()*this.row),i=Math.floor(Math.random()*this.column);t.position.x=i*this.width/this.column-this.width/2,t.position.y=e*this.height/this.row-this.height/2,t.position.z=0,t.velocity.set(0,0,t.startSpeed)}toJSON(){return{type:"grid",width:this.width,height:this.height,column:this.column,row:this.row}}static fromJSON(t){return new o(t)}clone(){return new o({width:this.width,height:this.height,column:this.column,row:this.row})}update(t,e){}},oe=class o{constructor(t={}){this.type="rectangle",this.currentValue=0,this.width=t.width??10,this.height=t.height??10,this.thickness=t.thickness??1,this.mode=t.mode??W.Random,this.spread=t.spread??0,this.speed=t.speed??new R(1),this.memory=[],this._m1=new ht}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){let i=bt(this.mode,this.currentValue,this.spread,e),s=2*(this.width+this.height),n=i*s,r,h;n<this.width?(r=n-this.width/2,h=-this.height/2):n<this.width+this.height?(r=this.width/2,h=n-this.width-this.height/2):n<2*this.width+this.height?(r=this.width/2-(n-this.width-this.height),h=this.height/2):(r=-this.width/2,h=this.height/2-(n-2*this.width-this.height));let a=Math.random(),l=1-this.thickness*a;if(t.position.x=r*l,t.position.y=h*l,t.position.z=0,t.velocity.x=r,t.velocity.y=h,t.velocity.z=0,t.velocity.normalize().multiplyScalar(t.startSpeed),t.rotation instanceof C){let c=t.rotation;c.x===0&&c.y===0&&c.z===0&&c.w===1&&(this._m1.lookAt(Ne,t.velocity,Ae),t.rotation.setFromRotationMatrix(this._m1))}}toJSON(){return{type:"rectangle",width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new o({width:t.width,height:t.height,thickness:t.thickness,mode:t.mode,speed:t.speed?A(t.speed):void 0,spread:t.spread})}clone(){return new o({width:this.width,height:this.height,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},Rt={circle:{type:"circle",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:ee,loadJSON:ee.fromJSON},cone:{type:"cone",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:te,loadJSON:te.fromJSON},donut:{type:"donut",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["donutRadius",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:ie,loadJSON:ie.fromJSON},point:{type:"point",params:[],constructor:se,loadJSON:se.fromJSON},sphere:{type:"sphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:vt,loadJSON:vt.fromJSON},hemisphere:{type:"hemisphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:re,loadJSON:re.fromJSON},grid:{type:"grid",params:[["width",["number"]],["height",["number"]],["rows",["number"]],["column",["number"]]],constructor:ne,loadJSON:ne.fromJSON},rectangle:{type:"rectangle",params:[["width",["number"]],["height",["number"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc","value"]]],constructor:oe,loadJSON:oe.fromJSON}};function zi(o,t){return Rt[o.type].loadJSON(o,t)}var ae=class o{constructor(t){this.color=t,this.type="ColorOverLife"}initialize(t){this.color.startGen(t.memory)}update(t,e){this.color.genColor(t.memory,t.color,t.age/t.life),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON()}}static fromJSON(t){return new o(Oe(t.color))}clone(){return new o(this.color.clone())}reset(){}},he=class o{constructor(t){this.angularVelocity=t,this.type="RotationOverLife"}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){typeof t.rotation=="number"&&(t.rotation+=e*this.angularVelocity.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new o(A(t.angularVelocity))}frameUpdate(t){}clone(){return new o(this.angularVelocity.clone())}reset(){}},le=class o{constructor(t){this.angularVelocity=t,this.type="Rotation3DOverLife",this.tempQuat=new C,this.tempQuat2=new C}initialize(t){t.rotation instanceof C&&(t.angularVelocity=new C,this.angularVelocity.startGen(t.memory))}update(t,e){t.rotation instanceof C&&(this.angularVelocity.genValue(t.memory,this.tempQuat,e,t.age/t.life),t.rotation.multiply(this.tempQuat))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new o(_i(t.angularVelocity))}frameUpdate(t){}clone(){return new o(this.angularVelocity.clone())}reset(){}},ce=class o{initialize(t,e){this.ps=e,this.x.startGen(t.memory),this.y.startGen(t.memory),this.z.startGen(t.memory)}constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="ForceOverLife",this._temp=new x,this._tempScale=new x,this._tempQ=new C}update(t,e){this._temp.set(this.x.genValue(t.memory,t.age/t.life),this.y.genValue(t.memory,t.age/t.life),this.z.genValue(t.memory,t.age/t.life)),this.ps.worldSpace?t.velocity.addScaledVector(this._temp,e):(this._temp.multiply(this._tempScale).applyQuaternion(this._tempQ),t.velocity.addScaledVector(this._temp,e))}toJSON(){return{type:this.type,x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new o(A(t.x),A(t.y),A(t.z))}frameUpdate(t){if(this.ps&&!this.ps.worldSpace){let e=this._temp,i=this._tempQ,s=this._tempScale;this.ps.emitter.matrixWorld.decompose(e,i,s),i.invert(),s.set(1/s.x,1/s.y,1/s.z)}}clone(){return new o(this.x.clone(),this.y.clone(),this.z.clone())}reset(){}},ue=class o{initialize(t){this.size.startGen(t.memory)}constructor(t){this.size=t,this.type="SizeOverLife"}update(t){this.size instanceof St?this.size.genValue(t.memory,t.size,t.age/t.life).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,size:this.size.toJSON()}}static fromJSON(t){return new o(kt(t.size))}frameUpdate(t){}clone(){return new o(this.size.clone())}reset(){}},de=class o{initialize(t){this.speed.startGen(t.memory)}constructor(t){this.speed=t,this.type="SpeedOverLife"}update(t){t.speedModifier=this.speed.genValue(t.memory,t.age/t.life)}toJSON(){return{type:this.type,speed:this.speed.toJSON()}}static fromJSON(t){return new o(A(t.speed))}frameUpdate(t){}clone(){return new o(this.speed.clone())}reset(){}},me=class o{constructor(t){this.frame=t,this.type="FrameOverLife"}initialize(t){this.frame.startGen(t.memory)}update(t,e){this.frame instanceof $t&&(t.uvTile=this.frame.genValue(t.memory,t.age/t.life))}frameUpdate(t){}toJSON(){return{type:this.type,frame:this.frame.toJSON()}}static fromJSON(t){return new o(A(t.frame))}clone(){return new o(this.frame.clone())}reset(){}},fe=class o{constructor(t,e=new x(0,1,0)){this.orbitSpeed=t,this.axis=e,this.type="OrbitOverLife",this.temp=new x,this.rotation=new C}initialize(t){this.orbitSpeed.startGen(t.memory)}update(t,e){this.temp.copy(t.position).projectOnVector(this.axis),this.rotation.setFromAxisAngle(this.axis,this.orbitSpeed.genValue(t.memory,t.age/t.life)*e),t.position.sub(this.temp),t.position.applyQuaternion(this.rotation),t.position.add(this.temp)}frameUpdate(t){}toJSON(){return{type:this.type,orbitSpeed:this.orbitSpeed.toJSON(),axis:[this.axis.x,this.axis.y,this.axis.z]}}static fromJSON(t){return new o(A(t.orbitSpeed),t.axis?new x(t.axis[0],t.axis[1],t.axis[2]):void 0)}clone(){return new o(this.orbitSpeed.clone())}reset(){}},Zt=class{constructor(t){this.data=t,this.next=null,this.prev=null}hasPrev(){return this.prev!==null}hasNext(){return this.next!==null}},yi=class{constructor(){this.length=0,this.head=this.tail=null}isEmpty(){return this.head===null}clear(){this.length=0,this.head=this.tail=null}front(){return this.head===null?null:this.head.data}back(){return this.tail===null?null:this.tail.data}dequeue(){if(this.head){let t=this.head.data;return this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,t}}pop(){if(this.tail){let t=this.tail.data;return this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,t}}queue(t){let e=new Zt(t);this.tail||(this.tail=e),this.head&&(this.head.prev=e,e.next=this.head),this.head=e,this.length++}push(t){let e=new Zt(t);this.head||(this.head=e),this.tail&&(this.tail.next=e,e.prev=this.tail),this.tail=e,this.length++}insertBefore(t,e){let i=new Zt(e);i.next=t,i.prev=t.prev,i.prev!==null&&(i.prev.next=i),i.next.prev=i,t==this.head&&(this.head=i),this.length++}remove(t){if(this.head===null||this.tail===null)return;let e=this.head;for(t===this.head.data&&(this.head=this.head.next),t===this.tail.data&&(this.tail=this.tail.prev);e.next!==null&&e.data!==t;)e=e.next;e.data===t&&(e.prev!==null&&(e.prev.next=e.next),e.next!==null&&(e.next.prev=e.prev),this.length--)}*values(){let t=this.head;for(;t!==null;)yield t.data,t=t.next}},gi=class{constructor(){this.position=new x,this.velocity=new x,this.age=0,this.life=1,this.size=new x,this.rotation=0,this.color=new it(1,1,1,1),this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.position.set(0,0,0),this.velocity.set(0,0,0),this.age=0,this.life=1,this.size.set(1,1,1),this.rotation=0,this.color.set(1,1,1,1),this.uvTile=0}},pe=class{constructor(){this.startSpeed=0,this.startColor=new it,this.startSize=new x(1,1,1),this.position=new x,this.velocity=new x,this.age=0,this.life=1,this.size=new x(1,1,1),this.speedModifier=1,this.rotation=0,this.color=new it,this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0}},Je=class{constructor(t,e,i){this.position=t,this.size=e,this.color=i}},Mt=class{constructor(){this.startSpeed=0,this.startColor=new it,this.startSize=new x(1,1,1),this.position=new x,this.velocity=new x,this.age=0,this.life=1,this.size=new x(1,1,1),this.length=100,this.speedModifier=1,this.color=new it,this.previous=new yi,this.uvTile=0,this.memory=[]}update(){for(this.age<=this.life?this.previous.push(new Je(this.position.clone(),this.size.x,this.color.clone())):this.previous.length>0&&this.previous.dequeue();this.previous.length>this.length;)this.previous.dequeue()}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.previous.clear()}},ye=class o{initialize(t){this.width.startGen(t.memory)}constructor(t){this.width=t,this.type="WidthOverLength"}update(t){if(t instanceof Mt){let e=t.previous.values();for(let i=0;i<t.previous.length;i++){let s=e.next();s.value.size=this.width.genValue(t.memory,(t.previous.length-i)/t.length)}}}frameUpdate(t){}toJSON(){return{type:this.type,width:this.width.toJSON()}}static fromJSON(t){return new o(A(t.width))}clone(){return new o(this.width.clone())}reset(){}},ge=class o{constructor(t,e){this.direction=t,this.magnitude=e,this.type="ApplyForce",this.memory={data:[],dataCount:0},this.magnitudeValue=this.magnitude.genValue(this.memory)}initialize(t){}update(t,e){t.velocity.addScaledVector(this.direction,this.magnitudeValue*e)}frameUpdate(t){this.magnitudeValue=this.magnitude.genValue(this.memory)}toJSON(){return{type:this.type,direction:[this.direction.x,this.direction.y,this.direction.z],magnitude:this.magnitude.toJSON()}}static fromJSON(t){return new o(new x(t.direction[0],t.direction[1],t.direction[2]),A(t.magnitude??t.force))}clone(){return new o(this.direction.clone(),this.magnitude.clone())}reset(){}},xe=class o{constructor(t,e){this.center=t,this.magnitude=e,this.type="GravityForce",this.temp=new x}initialize(t){}update(t,e){this.temp.copy(this.center).sub(t.position).normalize(),t.velocity.addScaledVector(this.temp,this.magnitude/t.position.distanceToSquared(this.center)*e)}frameUpdate(t){}toJSON(){return{type:this.type,center:[this.center.x,this.center.y,this.center.z],magnitude:this.magnitude}}static fromJSON(t){return new o(new x(t.center[0],t.center[1],t.center[2]),t.magnitude)}clone(){return new o(this.center.clone(),this.magnitude)}reset(){}},Se=class o{constructor(t){this.angle=t,this.type="ChangeEmitDirection",this._temp=new x,this._q=new C,this.memory={data:[],dataCount:0}}initialize(t){let e=t.velocity.length();e!=0&&(t.velocity.normalize(),t.velocity.x===0&&t.velocity.y===0?this._temp.set(0,t.velocity.z,0):this._temp.set(-t.velocity.y,t.velocity.x,0),this.angle.startGen(this.memory),this._q.setFromAxisAngle(this._temp.normalize(),this.angle.genValue(this.memory)),this._temp.copy(t.velocity),t.velocity.applyQuaternion(this._q),this._q.setFromAxisAngle(this._temp,Math.random()*Math.PI*2),t.velocity.applyQuaternion(this._q),t.velocity.setLength(e))}update(t,e){}frameUpdate(t){}toJSON(){return{type:this.type,angle:this.angle.toJSON()}}static fromJSON(t){return new o(A(t.angle))}clone(){return new o(this.angle)}reset(){}},yt;(function(o){o[o.Death=0]="Death",o[o.Birth=1]="Birth",o[o.Frame=2]="Frame"})(yt||(yt={}));var wt=class o{constructor(t,e,i,s=yt.Frame,n=1){this.particleSystem=t,this.useVelocityAsBasis=e,this.subParticleSystem=i,this.mode=s,this.emitProbability=n,this.type="EmitSubParticleSystem",this.q_=new C,this.v_=new x,this.v2_=new x,this.subEmissions=new Array,this.subParticleSystem&&this.subParticleSystem.system&&(this.subParticleSystem.system.onlyUsedByOther=!0)}initialize(t){}update(t,e){this.mode===yt.Frame?this.emit(t,e):this.mode===yt.Birth&&t.age===0?this.emit(t,e):this.mode===yt.Death&&t.age+e>=t.life&&this.emit(t,e)}emit(t,e){if(!this.subParticleSystem||Math.random()>this.emitProbability)return;let i=new ht;this.setMatrixFromParticle(i,t),this.subEmissions.push({burstParticleCount:0,burstParticleIndex:0,isBursting:!1,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,matrix:i,travelDistance:0,particle:t})}frameUpdate(t){if(this.subParticleSystem)for(let e=0;e<this.subEmissions.length;e++)if(this.subEmissions[e].time>=this.subParticleSystem.system.duration)this.subEmissions[e]=this.subEmissions[this.subEmissions.length-1],this.subEmissions.length=this.subEmissions.length-1,e--;else{let i=this.subEmissions[e];i.particle&&i.particle.age<i.particle.life?this.setMatrixFromParticle(i.matrix,i.particle):i.particle=void 0,this.subParticleSystem.system.emit(t,i,i.matrix)}}toJSON(){return{type:this.type,subParticleSystem:this.subParticleSystem?this.subParticleSystem.uuid:"",useVelocityAsBasis:this.useVelocityAsBasis,mode:this.mode,emitProbability:this.emitProbability}}static fromJSON(t,e){return new o(e,t.useVelocityAsBasis,t.subParticleSystem,t.mode,t.emitProbability)}clone(){return new o(this.particleSystem,this.useVelocityAsBasis,this.subParticleSystem,this.mode,this.emitProbability)}reset(){}setMatrixFromParticle(t,e){let i;if(e.rotation===void 0||this.useVelocityAsBasis)if(e.velocity.x===0&&e.velocity.y===0&&(e.velocity.z===1||e.velocity.z===0))t.set(1,0,0,e.position.x,0,1,0,e.position.y,0,0,1,e.position.z,0,0,0,1);else{this.v_.copy(Hi).cross(e.velocity),this.v2_.copy(e.velocity).cross(this.v_);let s=this.v_.length(),n=this.v2_.length();t.set(this.v_.x/s,this.v2_.x/n,e.velocity.x,e.position.x,this.v_.y/s,this.v2_.y/n,e.velocity.y,e.position.y,this.v_.z/s,this.v2_.z/n,e.velocity.z,e.position.z,0,0,0,1)}else e.rotation instanceof C?i=e.rotation:(this.q_.setFromAxisAngle(Hi,e.rotation),i=this.q_),t.compose(e.position,i,Rs);this.particleSystem.worldSpace||t.multiplyMatrices(this.particleSystem.emitter.matrixWorld,t)}},ks=.5*(Math.sqrt(3)-1),Xt=(3-Math.sqrt(3))/6,Fs=1/3,dt=1/6,Is=(Math.sqrt(5)-1)/4,Z=(5-Math.sqrt(5))/20,X=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),q=new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),Be=class{constructor(t=Math.random){let e=typeof t=="function"?t:Ls(t);this.p=Vs(e),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=this.p[i&255],this.permMod12[i]=this.perm[i]%12}noise2D(t,e){let i=this.permMod12,s=this.perm,n=0,r=0,h=0,a=(t+e)*ks,l=Math.floor(t+a),c=Math.floor(e+a),d=(l+c)*Xt,m=l-d,f=c-d,u=t-m,p=e-f,y,g;u>p?(y=1,g=0):(y=0,g=1);let b=u-y+Xt,O=p-g+Xt,_=u-1+2*Xt,S=p-1+2*Xt,M=l&255,v=c&255,N=.5-u*u-p*p;if(N>=0){let E=i[M+s[v]]*3;N*=N,n=N*N*(X[E]*u+X[E+1]*p)}let P=.5-b*b-O*O;if(P>=0){let E=i[M+y+s[v+g]]*3;P*=P,r=P*P*(X[E]*b+X[E+1]*O)}let k=.5-_*_-S*S;if(k>=0){let E=i[M+1+s[v+1]]*3;k*=k,h=k*k*(X[E]*_+X[E+1]*S)}return 70*(n+r+h)}noise3D(t,e,i){let s=this.permMod12,n=this.perm,r,h,a,l,c=(t+e+i)*Fs,d=Math.floor(t+c),m=Math.floor(e+c),f=Math.floor(i+c),u=(d+m+f)*dt,p=d-u,y=m-u,g=f-u,b=t-p,O=e-y,_=i-g,S,M,v,N,P,k;b>=O?O>=_?(S=1,M=0,v=0,N=1,P=1,k=0):b>=_?(S=1,M=0,v=0,N=1,P=0,k=1):(S=0,M=0,v=1,N=1,P=0,k=1):O<_?(S=0,M=0,v=1,N=0,P=1,k=1):b<_?(S=0,M=1,v=0,N=0,P=1,k=1):(S=0,M=1,v=0,N=1,P=1,k=0);let E=b-S+dt,G=O-M+dt,Y=_-v+dt,U=b-N+2*dt,T=O-P+2*dt,F=_-k+2*dt,L=b-1+3*dt,H=O-1+3*dt,z=_-1+3*dt,J=d&255,D=m&255,Q=f&255,B=.6-b*b-O*O-_*_;if(B<0)r=0;else{let I=s[J+n[D+n[Q]]]*3;B*=B,r=B*B*(X[I]*b+X[I+1]*O+X[I+2]*_)}let rt=.6-E*E-G*G-Y*Y;if(rt<0)h=0;else{let I=s[J+S+n[D+M+n[Q+v]]]*3;rt*=rt,h=rt*rt*(X[I]*E+X[I+1]*G+X[I+2]*Y)}let K=.6-U*U-T*T-F*F;if(K<0)a=0;else{let I=s[J+N+n[D+P+n[Q+k]]]*3;K*=K,a=K*K*(X[I]*U+X[I+1]*T+X[I+2]*F)}let tt=.6-L*L-H*H-z*z;if(tt<0)l=0;else{let I=s[J+1+n[D+1+n[Q+1]]]*3;tt*=tt,l=tt*tt*(X[I]*L+X[I+1]*H+X[I+2]*z)}return 32*(r+h+a+l)}noise4D(t,e,i,s){let n=this.perm,r,h,a,l,c,d=(t+e+i+s)*Is,m=Math.floor(t+d),f=Math.floor(e+d),u=Math.floor(i+d),p=Math.floor(s+d),y=(m+f+u+p)*Z,g=m-y,b=f-y,O=u-y,_=p-y,S=t-g,M=e-b,v=i-O,N=s-_,P=0,k=0,E=0,G=0;S>M?P++:k++,S>v?P++:E++,S>N?P++:G++,M>v?k++:E++,M>N?k++:G++,v>N?E++:G++;let Y=P>=3?1:0,U=k>=3?1:0,T=E>=3?1:0,F=G>=3?1:0,L=P>=2?1:0,H=k>=2?1:0,z=E>=2?1:0,J=G>=2?1:0,D=P>=1?1:0,Q=k>=1?1:0,B=E>=1?1:0,rt=G>=1?1:0,K=S-Y+Z,tt=M-U+Z,I=v-T+Z,$=N-F+Z,et=S-L+2*Z,Tt=M-H+2*Z,Ot=v-z+2*Z,nt=N-J+2*Z,ut=S-D+3*Z,si=M-Q+3*Z,ri=v-B+3*Z,ni=N-rt+3*Z,oi=S-1+4*Z,ai=M-1+4*Z,hi=v-1+4*Z,li=N-1+4*Z,It=m&255,Vt=f&255,Lt=u&255,Jt=p&255,Bt=.6-S*S-M*M-v*v-N*N;if(Bt<0)r=0;else{let V=n[It+n[Vt+n[Lt+n[Jt]]]]%32*4;Bt*=Bt,r=Bt*Bt*(q[V]*S+q[V+1]*M+q[V+2]*v+q[V+3]*N)}let Dt=.6-K*K-tt*tt-I*I-$*$;if(Dt<0)h=0;else{let V=n[It+Y+n[Vt+U+n[Lt+T+n[Jt+F]]]]%32*4;Dt*=Dt,h=Dt*Dt*(q[V]*K+q[V+1]*tt+q[V+2]*I+q[V+3]*$)}let Gt=.6-et*et-Tt*Tt-Ot*Ot-nt*nt;if(Gt<0)a=0;else{let V=n[It+L+n[Vt+H+n[Lt+z+n[Jt+J]]]]%32*4;Gt*=Gt,a=Gt*Gt*(q[V]*et+q[V+1]*Tt+q[V+2]*Ot+q[V+3]*nt)}let qt=.6-ut*ut-si*si-ri*ri-ni*ni;if(qt<0)l=0;else{let V=n[It+D+n[Vt+Q+n[Lt+B+n[Jt+rt]]]]%32*4;qt*=qt,l=qt*qt*(q[V]*ut+q[V+1]*si+q[V+2]*ri+q[V+3]*ni)}let Ht=.6-oi*oi-ai*ai-hi*hi-li*li;if(Ht<0)c=0;else{let V=n[It+1+n[Vt+1+n[Lt+1+n[Jt+1]]]]%32*4;Ht*=Ht,c=Ht*Ht*(q[V]*oi+q[V+1]*ai+q[V+2]*hi+q[V+3]*li)}return 27*(r+h+a+l+c)}};function Vs(o){let t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let e=0;e<255;e++){let i=e+~~(o()*(256-e)),s=t[e];t[e]=t[i],t[i]=s}return t}function Ls(o){let t=0,e=0,i=0,s=1,n=Js();return t=n(" "),e=n(" "),i=n(" "),t-=n(o),t<0&&(t+=1),e-=n(o),e<0&&(e+=1),i-=n(o),i<0&&(i+=1),function(){let r=2091639*t+s*23283064365386963e-26;return t=e,e=i,i=r-(s=r|0)}}function Js(){let o=4022871197;return function(t){t=t.toString();for(let e=0;e<t.length;e++){o+=t.charCodeAt(e);let i=.02519603282416938*o;o=i>>>0,i-=o,i*=o,o=i>>>0,i-=o,o+=i*4294967296}return(o>>>0)*23283064365386963e-26}}var ve=class o{constructor(t,e,i,s){this.scale=t,this.octaves=e,this.velocityMultiplier=i,this.timeScale=s,this.type="TurbulenceField",this.generator=new Be,this.timeOffset=new x,this.temp=new x,this.temp2=new x,this.timeOffset.x=Math.random()/this.scale.x*this.timeScale.x,this.timeOffset.y=Math.random()/this.scale.y*this.timeScale.y,this.timeOffset.z=Math.random()/this.scale.z*this.timeScale.z}initialize(t){}update(t,e){let i=t.position.x/this.scale.x,s=t.position.y/this.scale.y,n=t.position.z/this.scale.z;this.temp.set(0,0,0);let r=1;for(let h=0;h<this.octaves;h++)this.temp2.set(this.generator.noise4D(i*r,s*r,n*r,this.timeOffset.x*r)/r,this.generator.noise4D(i*r,s*r,n*r,this.timeOffset.y*r)/r,this.generator.noise4D(i*r,s*r,n*r,this.timeOffset.z*r)/r),this.temp.add(this.temp2),r*=2;this.temp.multiply(this.velocityMultiplier),t.velocity.addScaledVector(this.temp,e)}toJSON(){return{type:this.type,scale:[this.scale.x,this.scale.y,this.scale.z],octaves:this.octaves,velocityMultiplier:[this.velocityMultiplier.x,this.velocityMultiplier.y,this.velocityMultiplier.z],timeScale:[this.timeScale.x,this.timeScale.y,this.timeScale.z]}}frameUpdate(t){this.timeOffset.x+=t*this.timeScale.x,this.timeOffset.y+=t*this.timeScale.y,this.timeOffset.z+=t*this.timeScale.z}static fromJSON(t){return new o(new x(t.scale[0],t.scale[1],t.scale[2]),t.octaves,new x(t.velocityMultiplier[0],t.velocityMultiplier[1],t.velocityMultiplier[2]),new x(t.timeScale[0],t.timeScale[1],t.timeScale[2]))}clone(){return new o(this.scale.clone(),this.octaves,this.velocityMultiplier.clone(),this.timeScale.clone())}reset(){}},mt=[],mi=new x,fi=new C,Me=class o{constructor(t,e,i=new R(1),s=new R(0)){if(this.frequency=t,this.power=e,this.positionAmount=i,this.rotationAmount=s,this.type="Noise",this.duration=0,mt.length===0)for(let n=0;n<100;n++)mt.push(new Be)}initialize(t){t.lastPosNoise=new x,typeof t.rotation=="number"?t.lastRotNoise=0:t.lastRotNoise=new C,t.generatorIndex=[ke(0,100),ke(0,100),ke(0,100),ke(0,100)],this.positionAmount.startGen(t.memory),this.rotationAmount.startGen(t.memory),this.frequency.startGen(t.memory),this.power.startGen(t.memory)}update(t,e){let i=this.frequency.genValue(t.memory,t.age/t.life),s=this.power.genValue(t.memory,t.age/t.life),n=this.positionAmount.genValue(t.memory,t.age/t.life),r=this.rotationAmount.genValue(t.memory,t.age/t.life);n>0&&t.lastPosNoise!==void 0&&(t.position.sub(t.lastPosNoise),mi.set(mt[t.generatorIndex[0]].noise2D(0,t.age*i)*s*n,mt[t.generatorIndex[1]].noise2D(0,t.age*i)*s*n,mt[t.generatorIndex[2]].noise2D(0,t.age*i)*s*n),t.position.add(mi),t.lastPosNoise.copy(mi)),r>0&&t.lastRotNoise!==void 0&&(typeof t.rotation=="number"?(t.rotation-=t.lastRotNoise,t.rotation+=mt[t.generatorIndex[3]].noise2D(0,t.age*i)*Math.PI*s*r):(t.lastRotNoise.invert(),t.rotation.multiply(t.lastRotNoise),fi.set(mt[t.generatorIndex[0]].noise2D(0,t.age*i)*s*r,mt[t.generatorIndex[1]].noise2D(0,t.age*i)*s*r,mt[t.generatorIndex[2]].noise2D(0,t.age*i)*s*r,mt[t.generatorIndex[3]].noise2D(0,t.age*i)*s*r).normalize(),t.rotation.multiply(fi),t.lastRotNoise.copy(fi)))}toJSON(){return{type:this.type,frequency:this.frequency.toJSON(),power:this.power.toJSON(),positionAmount:this.positionAmount.toJSON(),rotationAmount:this.rotationAmount.toJSON()}}frameUpdate(t){this.duration+=t}static fromJSON(t){return new o(A(t.frequency),A(t.power),A(t.positionAmount),A(t.rotationAmount))}clone(){return new o(this.frequency.clone(),this.power.clone(),this.positionAmount.clone(),this.rotationAmount.clone())}reset(){}},we=class o{constructor(t=0,e=0,i=new x){this.scaleX=t,this.scaleY=e,this.position=i,this.locations=[]}transform(t,e){t.x=this.locations[e%this.locations.length].x*this.scaleX+this.position.x,t.y=this.locations[e%this.locations.length].y*this.scaleY+this.position.y,t.z=this.position.z}static fromJSON(t){let e=new o(t.scaleX,t.scaleY,new x(t.position[0],t.position[1],t.position[2]));return e.locations=t.locations.map(i=>new ft(i.x,i.y)),e}clone(){let t=new o(this.scaleX,this.scaleY,this.position.clone());return t.locations=this.locations.map(e=>e.clone()),t}toJSON(){return{scaleX:this.scaleX,scaleY:this.scaleY,position:this.position,locations:this.locations.map(t=>({x:t.x,y:t.y}))}}fromImage(t,e){let i=document.createElement("canvas");i.width=t.width,i.height=t.height;let s=i.getContext("2d");if(!s)return;s.drawImage(t,0,0);let n=s.getImageData(0,0,i.width,i.height,{colorSpace:"srgb"});i.remove(),this.locations.length=0;for(let r=0;r<n.height;r++)for(let h=0;h<n.width;h++)n.data[(r*n.width+h)*4+3]>e&&this.locations.push(new ft(h,n.height-r))}};function ds(o){return o.type==="TextureSequencer"?we.fromJSON(o):new we}var De=class o{constructor(t){this.type="ApplySequences",this.sequencers=[],this.time=0,this.index=0,this.pCount=0,this.tempV=new x,this.delay=t}initialize(t){t.id=this.pCount,t.dst=new x,t.begin=new x,t.inMotion=!1,this.pCount++}reset(){this.time=0,this.index=0,this.pCount=0}update(t,e){let i=this.sequencers[this.index],s=t.id*this.delay;this.time>=i[0].a+s&&this.time<=i[0].b+s?(t.inMotion||(t.inMotion=!0,t.begin.copy(t.position),i[1].transform(t.dst,t.id)),t.position.lerpVectors(t.begin,t.dst,o.BEZIER.genValue((this.time-i[0].a-s)/(i[0].b-i[0].a)))):this.time>i[0].b+s&&(t.inMotion=!1)}frameUpdate(t){for(;this.index+1<this.sequencers.length&&this.time>=this.sequencers[this.index+1][0].a;)this.index++;this.time+=t}appendSequencer(t,e){this.sequencers.push([t,e])}toJSON(){return{type:this.type,delay:this.delay,sequencers:this.sequencers.map(([t,e])=>({range:t.toJSON(),sequencer:e.toJSON()}))}}static fromJSON(t){let e=new o(t.delay);return t.sequencers.forEach(i=>{e.sequencers.push([A(i.range),ds(i.sequencer)])}),e}clone(){let t=new o(this.delay);return t.sequencers=this.sequencers.map(e=>[e[0].clone(),e[1].clone()]),t}};De.BEZIER=new Et(0,0,1,1);var ms;function Bs(o){ms=o}function fs(){return ms}var xi=class o{constructor(t,e){this.resolver=t,this.bounce=e,this.type="ApplyCollision",this.tempV=new x}initialize(t){}update(t,e){this.resolver.resolve(t.position,this.tempV)&&t.velocity.reflect(this.tempV).multiplyScalar(this.bounce)}frameUpdate(t){}toJSON(){return{type:this.type,bounce:this.bounce}}static fromJSON(t){return new o(fs(),t.bounce)}clone(){return new o(this.resolver,this.bounce)}reset(){}},_e=class o{constructor(t,e){this.color=t,this.speedRange=e,this.type="ColorBySpeed"}initialize(t){this.color.startGen(t.memory)}update(t,e){let i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.color.genColor(t.memory,t.color,i),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new o(Oe(t.color),xt.fromJSON(t.speedRange))}clone(){return new o(this.color.clone(),this.speedRange.clone())}reset(){}},ze=class o{initialize(t){this.size.startGen(t.memory)}constructor(t,e){this.size=t,this.speedRange=e,this.type="SizeBySpeed"}update(t){let e=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.size instanceof St?this.size.genValue(t.memory,t.size,e).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,e))}toJSON(){return{type:this.type,size:this.size.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new o(kt(t.size),xt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new o(this.size.clone(),this.speedRange.clone())}reset(){}},be=class o{constructor(t,e){this.angularVelocity=t,this.speedRange=e,this.type="RotationBySpeed",this.tempQuat=new C}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){if(typeof t.rotation=="number"){let i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);t.rotation+=e*this.angularVelocity.genValue(t.memory,i)}}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new o(A(t.angularVelocity),xt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new o(this.angularVelocity.clone(),this.speedRange.clone())}reset(){}},Te=class o{initialize(t){this.speed.startGen(t.memory)}constructor(t,e){this.speed=t,this.dampen=e,this.type="LimitSpeedOverLife"}update(t,e){let i=t.velocity.length(),s=this.speed.genValue(t.memory,t.age/t.life);if(i>s){let n=(i-s)/i;t.velocity.multiplyScalar(1-n*this.dampen*e*20)}}toJSON(){return{type:this.type,speed:this.speed.toJSON(),dampen:this.dampen}}static fromJSON(t){return new o(A(t.speed),t.dampen)}frameUpdate(t){}clone(){return new o(this.speed.clone(),this.dampen)}reset(){}},_t={ApplyForce:{type:"ApplyForce",constructor:ge,params:[["direction",["vec3"]],["magnitude",["value"]]],loadJSON:ge.fromJSON},Noise:{type:"Noise",constructor:Me,params:[["frequency",["value"]],["power",["value"]],["positionAmount",["value"]],["rotationAmount",["value"]]],loadJSON:Me.fromJSON},TurbulenceField:{type:"TurbulenceField",constructor:ve,params:[["scale",["vec3"]],["octaves",["number"]],["velocityMultiplier",["vec3"]],["timeScale",["vec3"]]],loadJSON:ve.fromJSON},GravityForce:{type:"GravityForce",constructor:xe,params:[["center",["vec3"]],["magnitude",["number"]]],loadJSON:xe.fromJSON},ColorOverLife:{type:"ColorOverLife",constructor:ae,params:[["color",["colorFunc"]]],loadJSON:ae.fromJSON},RotationOverLife:{type:"RotationOverLife",constructor:he,params:[["angularVelocity",["value","valueFunc"]]],loadJSON:he.fromJSON},Rotation3DOverLife:{type:"Rotation3DOverLife",constructor:le,params:[["angularVelocity",["rotationFunc"]]],loadJSON:le.fromJSON},SizeOverLife:{type:"SizeOverLife",constructor:ue,params:[["size",["value","valueFunc","vec3Func"]]],loadJSON:ue.fromJSON},ColorBySpeed:{type:"ColorBySpeed",constructor:_e,params:[["color",["colorFunc"]],["speedRange",["range"]]],loadJSON:_e.fromJSON},RotationBySpeed:{type:"RotationBySpeed",constructor:be,params:[["angularVelocity",["value","valueFunc"]],["speedRange",["range"]]],loadJSON:be.fromJSON},SizeBySpeed:{type:"SizeBySpeed",constructor:ze,params:[["size",["value","valueFunc","vec3Func"]],["speedRange",["range"]]],loadJSON:ze.fromJSON},SpeedOverLife:{type:"SpeedOverLife",constructor:de,params:[["speed",["value","valueFunc"]]],loadJSON:de.fromJSON},FrameOverLife:{type:"FrameOverLife",constructor:me,params:[["frame",["value","valueFunc"]]],loadJSON:me.fromJSON},ForceOverLife:{type:"ForceOverLife",constructor:ce,params:[["x",["value","valueFunc"]],["y",["value","valueFunc"]],["z",["value","valueFunc"]]],loadJSON:ce.fromJSON},OrbitOverLife:{type:"OrbitOverLife",constructor:fe,params:[["orbitSpeed",["value","valueFunc"]],["axis",["vec3"]]],loadJSON:fe.fromJSON},WidthOverLength:{type:"WidthOverLength",constructor:ye,params:[["width",["value","valueFunc"]]],loadJSON:ye.fromJSON},ChangeEmitDirection:{type:"ChangeEmitDirection",constructor:Se,params:[["angle",["value"]]],loadJSON:Se.fromJSON},EmitSubParticleSystem:{type:"EmitSubParticleSystem",constructor:wt,params:[["particleSystem",["self"]],["useVelocityAsBasis",["boolean"]],["subParticleSystem",["particleSystem"]],["mode",["number"]],["emitProbability",["number"]]],loadJSON:wt.fromJSON},LimitSpeedOverLife:{type:"LimitSpeedOverLife",constructor:Te,params:[["speed",["value","valueFunc"]],["dampen",["number"]]],loadJSON:Te.fromJSON}};function bi(o,t){return _t[o.type]?_t[o.type].loadJSON(o,t):null}var Ti=[];function Oi(o){if(!Ti.find(e=>e.id===o.id)){o.initialize();for(let e of o.emitterShapes)Rt[e.type]||(Rt[e.type]=e);for(let e of o.behaviors)_t[e.type]||(_t[e.type]=e)}}function Ds(o){let t=Ti.find(e=>e.id===o);if(t){for(let e of t.emitterShapes)Rt[e.type]&&delete Rt[e.type];for(let e of t.behaviors)_t[e.type]&&delete _t[e.type]}}var Ee=class o{get geometry(){return this._geometry}set geometry(t){if(this._geometry=t,t===void 0||typeof t=="string")return;let e=new Gs;this._triangleIndexToArea.length=0;let i=0;if(!t.getIndex())return;let s=t.getIndex().array,n=s.length/3;this._triangleIndexToArea.push(0);for(let r=0;r<n;r++)e.setFromAttributeAndIndices(t.getAttribute("position"),s[r*3],s[r*3+1],s[r*3+2]),i+=e.getArea(),this._triangleIndexToArea.push(i);t.userData.triangleIndexToArea=this._triangleIndexToArea}constructor(t){this.type="mesh_surface",this._triangleIndexToArea=[],this._tempA=new Ai,this._tempB=new Ai,this._tempC=new Ai,t&&(this.geometry=t)}initialize(t){let e=this._geometry;if(!e||e.getIndex()===null){t.position.set(0,0,0),t.velocity.set(0,0,1).multiplyScalar(t.startSpeed);return}let i=this._triangleIndexToArea.length-1,s=0,n=i,r=Math.random()*this._triangleIndexToArea[i];for(;s+1<n;){let f=Math.floor((s+n)/2);r<this._triangleIndexToArea[f]?n=f:s=f}let h=Math.random(),a=Math.random();h+a>1&&(h=1-h,a=1-a);let l=e.getIndex().array[s*3],c=e.getIndex().array[s*3+1],d=e.getIndex().array[s*3+2],m=e.getAttribute("position");this._tempA.fromBufferAttribute(m,l),this._tempB.fromBufferAttribute(m,c),this._tempC.fromBufferAttribute(m,d),this._tempB.sub(this._tempA),this._tempC.sub(this._tempA),this._tempA.addScaledVector(this._tempB,h).addScaledVector(this._tempC,a),t.position.copy(this._tempA),this._tempA.copy(this._tempB).cross(this._tempC).normalize(),t.velocity.copy(this._tempA).normalize().multiplyScalar(t.startSpeed)}toJSON(){return{type:"mesh_surface",mesh:this._geometry?this._geometry.uuid:""}}static fromJSON(t,e){return new o(e.geometries[t.geometry])}clone(){return new o(this._geometry)}update(t,e){}},zs={id:"three.quarks",initialize:()=>{},emitterShapes:[{type:"mesh_surface",params:[["geometry",["geometry"]]],constructor:Ee,loadJSON:Ee.fromJSON}],behaviors:[]},Ar=`
#ifdef SOFT_PARTICLES

    /* #ifdef LOGDEPTH
    float distSample = linearize_depth_log(sampleDepth, near, far);
    #else
    float distSample = ortho ? linearize_depth_ortho(sampleDepth, near, far) : linearize_depth(sampleDepth, near, far);
    #endif */

    vec2 p2 = projPosition.xy / projPosition.w;
    
    p2 = 0.5 * p2 + 0.5;

    float readDepth = texture2D(depthTexture, p2.xy).r;
    float viewDepth = linearize_depth(readDepth);

    float softParticlesFade = saturate(SOFT_INV_FADE_DISTANCE * ((viewDepth - SOFT_NEAR_FADE) - linearDepth));
    
    gl_FragColor *= softParticlesFade;

    //gl_FragColor = vec4(softParticlesFade , 0, 0, 1);
#endif
`,Nr=`
#ifdef SOFT_PARTICLES

    uniform sampler2D depthTexture;
    uniform vec4 projParams;
    uniform vec2 softParams;

    varying vec4 projPosition;
    varying float linearDepth;

    #define SOFT_NEAR_FADE softParams.x
    #define SOFT_INV_FADE_DISTANCE softParams.y

    #define zNear projParams.x
    #define zFar projParams.y

    float linearize_depth(float d)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }

#endif
`,Er=`
#ifdef SOFT_PARTICLES
    varying vec4 projPosition;
    varying float linearDepth;
#endif
`,Pr=`
#ifdef SOFT_PARTICLES
    projPosition = gl_Position;
    linearDepth = -mvPosition.z;
#endif
`,Cr=`
#ifdef USE_MAP
    vec4 texelColor = texture2D( map, vUv);
    #ifdef TILE_BLEND
        texelColor = mix( texelColor, texture2D( map, vUvNext ), vUvBlend );
    #endif
    diffuseColor *= texelColor;
#endif
`,Ur=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,Rr=`
#ifdef UV_TILE
    attribute float uvTile;
    uniform vec2 tileCount;
    
    mat3 makeTileTransform(float uvTile) {
        float col = mod(uvTile, tileCount.x);
        float row = (tileCount.y - floor(uvTile / tileCount.x) - 1.0);
        
        return mat3(
          1.0 / tileCount.x, 0.0, 0.0,
          0.0, 1.0 / tileCount.y, 0.0, 
          col / tileCount.x, row / tileCount.y, 1.0);
    }
#else
    mat3 makeTileTransform(float uvTile) {
        return mat3(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
    }
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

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

#endif
`,kr=`
#ifdef UV_TILE
    mat3 tileTransform = makeTileTransform(floor(uvTile));
    #ifdef TILE_BLEND
        mat3 nextTileTransform = makeTileTransform(ceil(uvTile));
        vUvBlend = fract(uvTile);
    #endif
#else
    mat3 tileTransform = makeTileTransform(0.0);
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

vUv = (tileTransform *vec3( uv, 1 )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vUvNext = (nextTileTransform *vec3( uv, 1 )).xy;
#endif

#endif
#ifdef USE_MAP

vMapUv = ( tileTransform * (mapTransform * vec3( MAP_UV, 1 ) )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vMapUvNext = (nextTileTransform * (mapTransform * vec3( MAP_UV, 1 ))).xy;
#endif

#endif
#ifdef USE_ALPHAMAP

vAlphaMapUv = ( tileTransform * (alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) )).xy;
    
#endif
#ifdef USE_LIGHTMAP

vLightMapUv = ( tileTransform * (lightMapTransform * vec3( LIGHTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_AOMAP

vAoMapUv = ( tileTransform * (aoMapTransform * vec3( AOMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_BUMPMAP

vBumpMapUv = ( tileTransform * (bumpMapTransform * vec3( BUMPMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_NORMALMAP

vNormalMapUv = ( tileTransform * (normalMapTransform * vec3( NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

vDisplacementMapUv = ( tileTransform * (displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_EMISSIVEMAP

vEmissiveMapUv = ( tileTransform * (emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_METALNESSMAP

vMetalnessMapUv = ( tileTransform * (metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ROUGHNESSMAP

vRoughnessMapUv = ( tileTransform * (roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ANISOTROPYMAP

vAnisotropyMapUv = ( tileTransform * (anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOATMAP

vClearcoatMapUv = ( tileTransform * (clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

vClearcoatNormalMapUv = ( tileTransform * (clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

vClearcoatRoughnessMapUv = ( tileTransform * (clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

vIridescenceMapUv = ( tileTransform * (iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

vIridescenceThicknessMapUv = ( tileTransform * (iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

vSheenColorMapUv = ( tileTransform * (sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

vSheenRoughnessMapUv = ( tileTransform * (sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULARMAP

vSpecularMapUv = ( tileTransform * (specularMapTransform * vec3( SPECULARMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

vSpecularColorMapUv = ( tileTransform * (specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

vSpecularIntensityMapUv = ( tileTransform * (specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

vTransmissionMapUv = ( tileTransform * transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_THICKNESSMAP

vThicknessMapUv = ( tileTransform * thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) )).xy;

#endif

`;function bs(){let o=Ss.ShaderChunk;o&&(o.tile_pars_vertex=Rr,o.tile_vertex=kr,o.tile_pars_fragment=Ur,o.tile_fragment=Cr,o.soft_pars_vertex=Er,o.soft_vertex=Pr,o.soft_pars_fragment=Nr,o.soft_fragment=Ar)}var Xe=class extends Li{constructor(t){super(),this.type="ParticleEmitter",this.system=t}clone(){let t=this.system.clone();return t.emitter.copy(this,!0),t.emitter}dispose(){}extractFromCache(t){let e=[];for(let i in t){let s=t[i];delete s.metadata,e.push(s)}return e}toJSON(t,e={}){let i=this.children;this.children=this.children.filter(n=>n.type!=="ParticleSystemPreview");let s=super.toJSON(t);return this.children=i,this.system!==null&&(s.object.ps=this.system.toJSON(t,e)),s}},w;(function(o){o[o.BillBoard=0]="BillBoard",o[o.StretchedBillBoard=1]="StretchedBillBoard",o[o.Mesh=2]="Mesh",o[o.Trail=3]="Trail",o[o.HorizontalBillBoard=4]="HorizontalBillBoard",o[o.VerticalBillBoard=5]="VerticalBillBoard"})(w||(w={}));var Pe=class extends vs{constructor(t){super(),this.type="VFXBatch",this.visibleSystems_=[],this.maxParticles=1e3,this.systems=new Set;let e=new He;e.mask=t.layers.mask;let i=t.material.clone();i.defines={},Object.assign(i.defines,t.material.defines),this.settings={instancingGeometry:t.instancingGeometry,renderMode:t.renderMode,renderOrder:t.renderOrder,material:i,uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softNearFade:t.softNearFade,softFarFade:t.softFarFade,layers:e},this.frustumCulled=!1,this.renderOrder=this.settings.renderOrder}addSystem(t){this.systems.add(t)}removeSystem(t){this.systems.delete(t)}applyDepthTexture(t){let e=this.material.uniforms.depthTexture;e&&e.value!==t&&(e.value=t,this.material.needsUpdate=!0)}getVisibleSystems(){return Array.from(this.systems).filter(t=>t.emitter.visible)}collectVisibleSystems(){let t=this.visibleSystems_;t.length=0;for(let e of this.systems)e.emitter.visible&&t.push(e);return t}},Fr=new x(0,0,1),Ni=new C,Ir=new x,Vr=new x;new x;var xs=60,Ge=new qs(1,1,1,1),Ye=class o{set time(t){this.emissionState.time=t}get time(){return this.emissionState.time}get layers(){return this.rendererSettings.layers}get texture(){return this.rendererSettings.material.map}set texture(t){this.rendererSettings.material.map=t,this.neededToUpdateRender=!0}get material(){return this.rendererSettings.material}set material(t){this.rendererSettings.material=t,this.neededToUpdateRender=!0}get uTileCount(){return this.rendererSettings.uTileCount}set uTileCount(t){this.rendererSettings.uTileCount=t,this.neededToUpdateRender=!0}get vTileCount(){return this.rendererSettings.vTileCount}set vTileCount(t){this.rendererSettings.vTileCount=t,this.neededToUpdateRender=!0}get blendTiles(){return this.rendererSettings.blendTiles}set blendTiles(t){this.rendererSettings.blendTiles=t,this.neededToUpdateRender=!0}get softParticles(){return this.rendererSettings.softParticles}set softParticles(t){this.rendererSettings.softParticles=t,this.neededToUpdateRender=!0}get softNearFade(){return this.rendererSettings.softNearFade}set softNearFade(t){this.rendererSettings.softNearFade=t,this.neededToUpdateRender=!0}get softFarFade(){return this.rendererSettings.softFarFade}set softFarFade(t){this.rendererSettings.softFarFade=t,this.neededToUpdateRender=!0}get instancingGeometry(){return this.rendererSettings.instancingGeometry}set instancingGeometry(t){this.restart(),this.particles.length=0,this.rendererSettings.instancingGeometry=t,this.neededToUpdateRender=!0}get renderMode(){return this.rendererSettings.renderMode}set renderMode(t){if(this.rendererSettings.renderMode!==t){let e=!1;switch(this.rendererSettings.renderMode===w.Trail&&(e=!0),this.rendererSettings.renderMode===w.Mesh&&(this.startRotation=new R(0)),t){case w.Trail:this.rendererEmitterSettings={startLength:new R(30),followLocalOrigin:!1},e=!0;break;case w.Mesh:this.rendererEmitterSettings={geometry:Ge},this.startRotation=new Ut(new x(0,1,0),new R(0));break;case w.StretchedBillBoard:this.rendererEmitterSettings={speedFactor:0,lengthFactor:2},this.rendererSettings.instancingGeometry=Ge;break;case w.BillBoard:case w.VerticalBillBoard:case w.HorizontalBillBoard:this.rendererEmitterSettings={},this.rendererSettings.instancingGeometry=Ge;break}this.rendererSettings.renderMode=t,e&&(this.restart(),this.particles.length=0),this.neededToUpdateRender=!0}}get renderOrder(){return this.rendererSettings.renderOrder}set renderOrder(t){this.rendererSettings.renderOrder=t,this.neededToUpdateRender=!0}get blending(){return this.rendererSettings.material.blending}set blending(t){this.rendererSettings.material.blending=t,this.neededToUpdateRender=!0}constructor(t){if(this.temp=new x,this.travelDistance=0,this.normalMatrix=new lt,this.memory=[],this.listeners={},this.firstTimeUpdate=!0,this.autoDestroy=t.autoDestroy===void 0?!1:t.autoDestroy,this.duration=t.duration??1,this.looping=t.looping===void 0?!0:t.looping,this.prewarm=t.prewarm===void 0?!1:t.prewarm,this.startLife=t.startLife??new R(5),this.startSpeed=t.startSpeed??new R(0),this.startRotation=t.startRotation??new R(0),this.startSize=t.startSize??new R(1),this.startColor=t.startColor??new gt(new it(1,1,1,1)),this.emissionOverTime=t.emissionOverTime??new R(10),this.emissionOverDistance=t.emissionOverDistance??new R(0),this.emissionBursts=t.emissionBursts??[],this.onlyUsedByOther=t.onlyUsedByOther??!1,this.emitterShape=t.shape??new vt,this.behaviors=t.behaviors??new Array,this.worldSpace=t.worldSpace??!1,this.rendererEmitterSettings=t.rendererEmitterSettings??{},t.renderMode===w.StretchedBillBoard){let e=this.rendererEmitterSettings;t.speedFactor!==void 0&&(e.speedFactor=t.speedFactor),e.speedFactor=e.speedFactor??0,e.lengthFactor=e.lengthFactor??0}this.rendererSettings={instancingGeometry:t.instancingGeometry??Ge,renderMode:t.renderMode??w.BillBoard,renderOrder:t.renderOrder??0,material:t.material,uTileCount:t.uTileCount??1,vTileCount:t.vTileCount??1,blendTiles:t.blendTiles??!1,softParticles:t.softParticles??!1,softNearFade:t.softNearFade??0,softFarFade:t.softFarFade??0,layers:t.layers??new He},this.neededToUpdateRender=!0,this.particles=new Array,this.startTileIndex=t.startTileIndex||new R(0),this.emitter=new Xe(this),this.paused=!1,this.particleNum=0,this.emissionState={isBursting:!1,burstParticleIndex:0,burstParticleCount:0,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,travelDistance:0},this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1}pause(){this.paused=!0}play(){this.paused=!1}stop(){this.restart(),this.pause()}spawn(t,e,i){Ni.setFromRotationMatrix(i);let s=Ir,n=Ni,r=Vr;i.decompose(s,n,r);for(let h=0;h<t;h++){for(e.burstParticleIndex=h,this.particleNum++;this.particles.length<this.particleNum;)this.rendererSettings.renderMode===w.Trail?this.particles.push(new Mt):this.particles.push(new pe);let a=this.particles[this.particleNum-1];if(a.reset(),a.speedModifier=1,this.startColor.startGen(a.memory),this.startColor.genColor(a.memory,a.startColor,this.emissionState.time),a.color.copy(a.startColor),this.startSpeed.startGen(a.memory),a.startSpeed=this.startSpeed.genValue(a.memory,e.time/this.duration),this.startLife.startGen(a.memory),a.life=this.startLife.genValue(a.memory,e.time/this.duration),a.age=0,this.startSize.startGen(a.memory),this.startSize.type==="vec3function")this.startSize.genValue(a.memory,a.startSize,e.time/this.duration);else{let l=this.startSize.genValue(a.memory,e.time/this.duration);a.startSize.set(l,l,l)}if(this.startTileIndex.startGen(a.memory),a.uvTile=this.startTileIndex.genValue(a.memory),a.size.copy(a.startSize),this.rendererSettings.renderMode===w.Mesh||this.rendererSettings.renderMode===w.BillBoard||this.rendererSettings.renderMode===w.VerticalBillBoard||this.rendererSettings.renderMode===w.HorizontalBillBoard||this.rendererSettings.renderMode===w.StretchedBillBoard){let l=a;this.startRotation.startGen(a.memory),this.rendererSettings.renderMode===w.Mesh?(l.rotation instanceof C||(l.rotation=new C),this.startRotation.type==="rotation"?this.startRotation.genValue(a.memory,l.rotation,1,e.time/this.duration):l.rotation.setFromAxisAngle(Fr,this.startRotation.genValue(l.memory,e.time/this.duration))):this.startRotation.type==="rotation"?l.rotation=0:l.rotation=this.startRotation.genValue(l.memory,e.time/this.duration)}else if(this.rendererSettings.renderMode===w.Trail){let l=a;this.rendererEmitterSettings.startLength.startGen(l.memory),l.length=this.rendererEmitterSettings.startLength.genValue(l.memory,e.time/this.duration)}if(this.emitterShape.initialize(a,e),this.rendererSettings.renderMode===w.Trail&&this.rendererEmitterSettings.followLocalOrigin){let l=a;l.localPosition=new x().copy(l.position)}this.worldSpace?(a.position.applyMatrix4(i),a.startSize.multiply(r).abs(),a.size.copy(a.startSize),a.velocity.multiply(r).applyMatrix3(this.normalMatrix),a.rotation&&a.rotation instanceof C&&a.rotation.multiplyQuaternions(Ni,a.rotation)):this.onlyUsedByOther&&(a.parentMatrix=i);for(let l=0;l<this.behaviors.length;l++)this.behaviors[l].initialize(a,this)}}endEmit(){this.emitEnded=!0,this.autoDestroy&&(this.markForDestroy=!0),this.fire({type:"emitEnd",particleSystem:this})}dispose(){this._renderer&&this._renderer.deleteSystem(this),this.emitter.dispose(),this.emitter.parent&&this.emitter.parent.remove(this.emitter),this.fire({type:"destroy",particleSystem:this})}restart(){this.memory.length=0,this.paused=!1,this.particleNum=0,this.emissionState.isBursting=!1,this.emissionState.burstIndex=0,this.emissionState.burstWaveIndex=0,this.emissionState.time=0,this.emissionState.waitEmiting=0,this.behaviors.forEach(t=>{t.reset()}),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1,this.emissionBursts.forEach(t=>t.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory)}update(t){if(this.paused)return;let e=this.emitter;for(;e.parent;)e=e.parent;if(e.type!=="Scene"){this.dispose();return}if(this.firstTimeUpdate&&(this.firstTimeUpdate=!1,this.emitter.updateWorldMatrix(!0,!1)),this.emitEnded&&this.particleNum===0){this.markForDestroy&&this.emitter.parent&&this.dispose();return}if(this.looping&&this.prewarm&&!this.prewarmed){this.prewarmed=!0;for(let i=0;i<this.duration*xs;i++)this.update(1/xs)}t>.1&&(t=.1),this.neededToUpdateRender&&(this._renderer&&this._renderer.updateSystem(this),this.neededToUpdateRender=!1),this.onlyUsedByOther||this.emit(t,this.emissionState,this.emitter.matrixWorld),this.emitterShape.update(this,t);for(let i=0;i<this.behaviors.length;i++){this.behaviors[i].frameUpdate(t);for(let s=0;s<this.particleNum;s++)this.particles[s].died||this.behaviors[i].update(this.particles[s],t)}for(let i=0;i<this.particleNum;i++)this.rendererEmitterSettings.followLocalOrigin&&this.particles[i].localPosition?(this.particles[i].position.copy(this.particles[i].localPosition),this.particles[i].parentMatrix?this.particles[i].position.applyMatrix4(this.particles[i].parentMatrix):this.particles[i].position.applyMatrix4(this.emitter.matrixWorld)):this.particles[i].position.addScaledVector(this.particles[i].velocity,t*this.particles[i].speedModifier),this.particles[i].age+=t;if(this.rendererSettings.renderMode===w.Trail)for(let i=0;i<this.particleNum;i++)this.particles[i].update();for(let i=0;i<this.particleNum;i++){let s=this.particles[i];s.died&&(!(s instanceof Mt)||s.previous.length===0)&&(this.particles[i]=this.particles[this.particleNum-1],this.particles[this.particleNum-1]=s,this.particleNum--,i--,this.fire({type:"particleDied",particleSystem:this,particle:s}))}}emit(t,e,i){e.time>this.duration&&(this.looping?(e.time-=this.duration,e.burstIndex=0,this.behaviors.forEach(n=>{n.reset()})):!this.emitEnded&&!this.onlyUsedByOther&&this.endEmit()),this.normalMatrix.getNormalMatrix(i);let s=Math.ceil(e.waitEmiting);for(this.spawn(s,e,i),e.waitEmiting-=s;e.burstIndex<this.emissionBursts.length&&this.emissionBursts[e.burstIndex].time<=e.time;){if(Math.random()<this.emissionBursts[e.burstIndex].probability){let n=this.emissionBursts[e.burstIndex].count.genValue(this.memory,this.time);e.isBursting=!0,e.burstParticleCount=n,this.spawn(n,e,i),e.isBursting=!1}e.burstIndex++}if(!this.emitEnded&&(e.waitEmiting+=t*this.emissionOverTime.genValue(this.memory,e.time/this.duration),e.previousWorldPos!=null)){this.temp.set(i.elements[12],i.elements[13],i.elements[14]),e.travelDistance+=e.previousWorldPos.distanceTo(this.temp);let n=this.emissionOverDistance.genValue(this.memory,e.time/this.duration);if(e.travelDistance*n>0){let r=Math.floor(e.travelDistance*n);e.travelDistance-=r/n,e.waitEmiting+=r}}e.previousWorldPos===void 0&&(e.previousWorldPos=new x),e.previousWorldPos.set(i.elements[12],i.elements[13],i.elements[14]),e.time+=t}toJSON(t,e={}){if((t===void 0||typeof t=="string")&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}}),t.materials[this.rendererSettings.material.uuid]=this.rendererSettings.material.toJSON(t),e.useUrlForImage&&this.texture?.source!==void 0){let r=this.texture.source;t.images[r.uuid]={uuid:r.uuid,url:this.texture.image.url}}let s;this.renderMode===w.Trail?s={startLength:this.rendererEmitterSettings.startLength.toJSON(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===w.Mesh?s={}:this.renderMode===w.StretchedBillBoard?s={speedFactor:this.rendererEmitterSettings.speedFactor,lengthFactor:this.rendererEmitterSettings.lengthFactor}:s={};let n=this.rendererSettings.instancingGeometry;return t.geometries&&!t.geometries[n.uuid]&&(t.geometries[n.uuid]=n.toJSON()),{version:"3.0",autoDestroy:this.autoDestroy,looping:this.looping,prewarm:this.prewarm,duration:this.duration,shape:this.emitterShape.toJSON(),startLife:this.startLife.toJSON(),startSpeed:this.startSpeed.toJSON(),startRotation:this.startRotation.toJSON(),startSize:this.startSize.toJSON(),startColor:this.startColor.toJSON(),emissionOverTime:this.emissionOverTime.toJSON(),emissionOverDistance:this.emissionOverDistance.toJSON(),emissionBursts:this.emissionBursts.map(r=>({time:r.time,count:r.count.toJSON(),probability:r.probability,interval:r.interval,cycle:r.cycle})),onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry.uuid,renderOrder:this.renderOrder,renderMode:this.renderMode,rendererEmitterSettings:s,material:this.rendererSettings.material.uuid,layers:this.layers.mask,startTileIndex:this.startTileIndex.toJSON(),uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.rendererSettings.softParticles,softFarFade:this.rendererSettings.softFarFade,softNearFade:this.rendererSettings.softNearFade,behaviors:this.behaviors.map(r=>r.toJSON()),worldSpace:this.worldSpace}}static fromJSON(t,e,i){let s=zi(t.shape,e),n;if(t.renderMode===w.Trail){let a=t.rendererEmitterSettings;n={startLength:a.startLength!=null?A(a.startLength):new R(30),followLocalOrigin:a.followLocalOrigin}}else t.renderMode===w.Mesh?n={}:t.renderMode===w.StretchedBillBoard?(n=t.rendererEmitterSettings,t.speedFactor!=null&&(n.speedFactor=t.speedFactor)):n={};let r=new He;t.layers&&(r.mask=t.layers);let h=new o({autoDestroy:t.autoDestroy,looping:t.looping,prewarm:t.prewarm,duration:t.duration,shape:s,startLife:A(t.startLife),startSpeed:A(t.startSpeed),startRotation:kt(t.startRotation),startSize:kt(t.startSize),startColor:Oe(t.startColor),emissionOverTime:A(t.emissionOverTime),emissionOverDistance:A(t.emissionOverDistance),emissionBursts:t.emissionBursts?.map(a=>({time:a.time,count:typeof a.count=="number"?new R(a.count):A(a.count),probability:a.probability??1,interval:a.interval??.1,cycle:a.cycle??1})),onlyUsedByOther:t.onlyUsedByOther,instancingGeometry:e.geometries[t.instancingGeometry],renderMode:t.renderMode,rendererEmitterSettings:n,renderOrder:t.renderOrder,layers:r,material:t.material?e.materials[t.material]:t.texture?new ps({map:e.textures[t.texture],transparent:t.transparent??!0,blending:t.blending,side:ys}):new ps({color:16777215,transparent:!0,blending:Ms,side:ys}),startTileIndex:typeof t.startTileIndex=="number"?new R(t.startTileIndex):A(t.startTileIndex),uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softFarFade:t.softFarFade,softNearFade:t.softNearFade,behaviors:[],worldSpace:t.worldSpace});return h.behaviors=t.behaviors.map(a=>{let l=bi(a,h);return l&&l.type==="EmitSubParticleSystem"&&(i[a.subParticleSystem]=l),l}).filter(a=>a!==null),h}addBehavior(t){this.behaviors.push(t)}getRendererSettings(){return this.rendererSettings}addEventListener(t,e){this.listeners[t]||(this.listeners[t]=[]),this.listeners[t].push(e)}removeAllEventListeners(t){this.listeners[t]&&(this.listeners[t]=[])}removeEventListener(t,e){if(this.listeners[t]){let i=this.listeners[t].indexOf(e);i!==-1&&this.listeners[t].splice(i,1)}}fire(t){this.listeners[t.type]&&this.listeners[t.type].forEach(e=>e(t))}clone(){let t=[];for(let n of this.emissionBursts){let r={};Object.assign(r,n),t.push(r)}let e=[];for(let n of this.behaviors)e.push(n.clone());let i;this.renderMode===w.Trail?i={startLength:this.rendererEmitterSettings.startLength.clone(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===w.StretchedBillBoard?i={lengthFactor:this.rendererEmitterSettings.lengthFactor,speedFactor:this.rendererEmitterSettings.speedFactor}:i={};let s=new He;return s.mask=this.layers.mask,new o({autoDestroy:this.autoDestroy,looping:this.looping,duration:this.duration,shape:this.emitterShape.clone(),startLife:this.startLife.clone(),startSpeed:this.startSpeed.clone(),startRotation:this.startRotation.clone(),startSize:this.startSize.clone(),startColor:this.startColor.clone(),emissionOverTime:this.emissionOverTime.clone(),emissionOverDistance:this.emissionOverDistance.clone(),emissionBursts:t,onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry,renderMode:this.renderMode,renderOrder:this.renderOrder,rendererEmitterSettings:i,material:this.rendererSettings.material,startTileIndex:this.startTileIndex,uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.softParticles,softFarFade:this.softFarFade,softNearFade:this.softNearFade,behaviors:e,worldSpace:this.worldSpace,layers:s})}};function Ft(o,t){let e=o.reduce((i,s)=>i+s.stride*(s.half?2:4),0);return{buffers:o,bytesPerInstance:e,...t}}var Ts=Ft([{stride:12,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"size",itemSize:3,offset:4},{name:"uvTile",itemSize:1,offset:7},{name:"color",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:null}),Lr=Ft([{stride:16,half:!1,attributes:[...Ts.buffers[0].attributes,{name:"velocity",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:{buffer:0,offset:12}}),Jr=Ft([{stride:16,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3},{name:"rotation",itemSize:4,offset:4},{name:"size",itemSize:3,offset:8},{name:"color",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:0,offset:4},rotationSize:4,size:{buffer:0,offset:8},color:{buffer:0,offset:12},velocity:null}),Ui=Ft([{stride:5,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"uvTile",itemSize:1,offset:4}]},{stride:8,half:!0,attributes:[{name:"color",itemSize:4,offset:0},{name:"size",itemSize:4,offset:4}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:null}),Br=Ft([Ui.buffers[0],{stride:12,half:!0,attributes:[...Ui.buffers[1].attributes,{name:"velocity",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:{buffer:1,offset:8}}),Dr=Ft([{stride:4,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3}]},{stride:12,half:!0,attributes:[{name:"rotation",itemSize:4,offset:0},{name:"color",itemSize:4,offset:4},{name:"size",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:1,offset:0},rotationSize:4,color:{buffer:1,offset:4},size:{buffer:1,offset:8},velocity:null});function Os(){return typeof globalThis.Float16Array=="function"}function Ri(o,t={}){let e=t.halfFloat===!0&&Os();switch(o){case w.Mesh:return e?Dr:Jr;case w.StretchedBillBoard:return e?Br:Lr;case w.BillBoard:case w.HorizontalBillBoard:case w.VerticalBillBoard:return e?Ui:Ts;default:throw new Error("render mode unavailable")}}var ki={stride:17,position:0,previous:3,next:6,side:9,width:10,uv:11,color:13,attributes:[{name:"position",itemSize:3,offset:0},{name:"previous",itemSize:3,offset:3},{name:"next",itemSize:3,offset:6},{name:"side",itemSize:1,offset:9},{name:"width",itemSize:1,offset:10},{name:"uv",itemSize:2,offset:11},{name:"color",itemSize:4,offset:13}]},Gr={stride:12,position:0,width:3,color:4,u:8,v0:9,v1:10,flags:11},Ze=class extends Pe{get instanceBuffer(){return this.instanceBuffers[0]}constructor(t){super(t),this.instanceBuffers=[],this.scratch_=null,this.repack_=null,this.vector_=new x,this.vector2_=new x,this.vector3_=new x,this.quaternion_=new C,this.quaternion2_=new C,this.quaternion3_=new C,this.rotationMat_=new lt,this.rotationMat2_=new lt,this.maxParticles=1e3,this.layout=Ri(t.renderMode)}get fullLayout(){return Ri(this.settings.renderMode)}buildExpandableBuffers(){this.instanceBuffers=this.layout.buffers.map(e=>{let i=this.maxParticles*e.stride,s=e.half?new globalThis.Float16Array(i):new Float32Array(i),n=new Hs(s,e.stride,1);n.setUsage(Pi);for(let r of e.attributes)this.geometry.setAttribute(r.name,new ws(n,r.itemSize,r.offset));return n});let t=this.fullLayout;if(this.layout!==t){this.scratch_=new Float32Array(this.maxParticles*t.buffers[0].stride);let e=t.buffers[0].attributes,i=[];this.layout.buffers.forEach((s,n)=>{for(let r of s.attributes){let h=e.find(a=>a.name===r.name);i.push(n,r.offset,h.offset,Math.min(r.itemSize,h.itemSize))}}),this.repack_=new Int32Array(i)}else this.scratch_=null,this.repack_=null}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new Xs,this.geometry.instanceCount=0,this.geometry.setIndex(this.settings.instancingGeometry.getIndex()),this.settings.instancingGeometry.hasAttribute("normal")&&this.geometry.setAttribute("normal",this.settings.instancingGeometry.getAttribute("normal")),this.geometry.setAttribute("position",this.settings.instancingGeometry.getAttribute("position")),this.settings.instancingGeometry.hasAttribute("uv")&&this.geometry.setAttribute("uv",this.settings.instancingGeometry.getAttribute("uv")),this.buildExpandableBuffers()}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){let t=this.collectVisibleSystems(),e=0;for(let u=0;u<t.length;u++)e+=t[u].particleNum;e>this.maxParticles&&this.expandBuffers(e);let i=this.fullLayout,s=i.buffers[0].stride,n=i.offset.offset,r=i.rotation.offset,h=i.size.offset,a=i.uvTile.offset,l=i.color.offset,c=i.velocity?i.velocity.offset:-1,d=this.settings.renderMode===w.Mesh,m=this.scratch_??this.instanceBuffers[0].array,f=0;for(let u=0;u<t.length;u++){let p=t[u],y=p.emitter;y.updateMatrixWorld&&(y.updateWorldMatrix(!0,!1),y.updateMatrixWorld(!0));let g=p.particles,b=p.particleNum,O=this.quaternion2_,_=this.vector2_,S=this.vector3_;p.emitter.matrixWorld.decompose(_,O,S),this.rotationMat_.setFromMatrix4(p.emitter.matrixWorld);let M=p.worldSpace,v=p.emitter.matrixWorld.elements,N=Math.abs(S.x),P=Math.abs(S.y),k=Math.abs(S.z),E=0,G=0;c>=0&&(E=p.rendererEmitterSettings.speedFactor,E===0&&(E=.001),G=p.rendererEmitterSettings.lengthFactor);for(let Y=0;Y<b;Y++,f++){let U=g[Y],T=f*s;if(d){let z;if(M)z=U.rotation;else{let J;U.parentMatrix?J=this.quaternion3_.setFromRotationMatrix(U.parentMatrix):J=O,z=this.quaternion_,z.copy(J).multiply(U.rotation)}m[T+r]=z.x,m[T+r+1]=z.y,m[T+r+2]=z.z,m[T+r+3]=z.w}else m[T+r]=U.rotation;let F=U.position,L=U.size;if(M)m[T+n]=F.x,m[T+n+1]=F.y,m[T+n+2]=F.z,m[T+h]=L.x,m[T+h+1]=L.y,m[T+h+2]=L.z;else{let z=U.parentMatrix?U.parentMatrix.elements:v,J=F.x,D=F.y,Q=F.z,B=1/(z[3]*J+z[7]*D+z[11]*Q+z[15]);m[T+n]=(z[0]*J+z[4]*D+z[8]*Q+z[12])*B,m[T+n+1]=(z[1]*J+z[5]*D+z[9]*Q+z[13])*B,m[T+n+2]=(z[2]*J+z[6]*D+z[10]*Q+z[14])*B,U.parentMatrix?(m[T+h]=L.x,m[T+h+1]=L.y,m[T+h+2]=L.z):(m[T+h]=L.x*N,m[T+h+1]=L.y*P,m[T+h+2]=L.z*k)}let H=U.color;if(m[T+l]=H.x,m[T+l+1]=H.y,m[T+l+2]=H.z,m[T+l+3]=H.w,m[T+a]=U.uvTile,c>=0){let z;M?z=U.velocity:(z=this.vector_,U.parentMatrix?(this.rotationMat2_.setFromMatrix4(U.parentMatrix),z.copy(U.velocity).applyMatrix3(this.rotationMat2_)):z.copy(U.velocity).applyMatrix3(this.rotationMat_)),m[T+c]=z.x*E,m[T+c+1]=z.y*E,m[T+c+2]=z.z*E,m[T+c+3]=G}}}if(this.geometry.instanceCount=f,this.repack_!==null&&this.repack(f,s),f>0)for(let u=0;u<this.instanceBuffers.length;u++){let p=this.instanceBuffers[u];p.clearUpdateRanges(),p.addUpdateRange(0,f*this.layout.buffers[u].stride),p.needsUpdate=!0}}repack(t,e){let i=this.scratch_,s=this.repack_,n=this.layout.buffers;for(let r=0;r<s.length;r+=4){let h=s[r],a=this.instanceBuffers[h].array,l=n[h].stride,c=s[r+1],d=s[r+2],m=s[r+3];for(let f=0;f<t;f++){let u=f*l+c,p=f*e+d;for(let y=0;y<m;y++)a[u+y]=i[p+y]}}}dispose(){this.geometry.dispose()}},We=class extends Pe{constructor(t){super(t),this.vector_=new x,this.vector2_=new x,this.vector3_=new x,this.quaternion_=new C,this.maxParticles=1e4}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new Ys,this.geometry.setDrawRange(0,0);let t=this.maxParticles*2,e=t<=65536?new Uint16Array(this.maxParticles*6):new Uint32Array(this.maxParticles*6);this.indexBuffer=new Zs(e,1),this.indexBuffer.setUsage(Pi),this.geometry.setIndex(this.indexBuffer);let i=ki;this.vertexBuffer=new Ws(new Float32Array(t*i.stride),i.stride),this.vertexBuffer.setUsage(Pi);for(let s of i.attributes)this.geometry.setAttribute(s.name,new ws(this.vertexBuffer,s.itemSize,s.offset))}expandBuffers(t){for(;t>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){let t=0,e=0,i=0,s=this.collectVisibleSystems();for(let _=0;_<s.length;_++){let S=s[_];for(let M=0;M<S.particleNum;M++)i+=S.particles[M].previous.length*2}i>this.maxParticles&&this.expandBuffers(i);let n=ki,r=n.stride,h=n.position,a=n.previous,l=n.next,c=n.side,d=n.width,m=n.uv,f=n.color,u=this.vertexBuffer.array,p=this.indexBuffer.array,y=this.settings.uTileCount,g=this.settings.vTileCount,b=1/y,O=1/g;for(let _=0;_<s.length;_++){let S=s[_],M=S.emitter;M.updateMatrixWorld&&(M.updateWorldMatrix(!0,!1),M.updateMatrixWorld(!0));let v=this.quaternion_,N=this.vector2_,P=this.vector3_;S.emitter.matrixWorld.decompose(N,v,P);let k=(Math.abs(P.x)+Math.abs(P.y)+Math.abs(P.z))/3,E=S.worldSpace,G=S.emitter.matrixWorld.elements,Y=S.particles,U=S.particleNum;for(let T=0;T<U;T++){let F=Y[T],L=F.uvTile%g,H=Math.floor(F.uvTile/g+.001),z=E?null:F.parentMatrix?F.parentMatrix.elements:G,J=E||F.parentMatrix?1:k,D=F.previous.length,Q=F.previous.values(),B=Q.next(),rt=B.value,K=rt;B.done||(B=Q.next());let tt;B.value!==void 0?tt=B.value:tt=K;for(let I=0;I<D;I++,t+=2){let $=t*r,et=$+r;Ei(u,$+h,et+h,K.position,z),Ei(u,$+a,et+a,rt.position,z),Ei(u,$+l,et+l,tt.position,z),u[$+c]=1,u[et+c]=-1;let Tt=K.size*J;u[$+d]=Tt,u[et+d]=Tt;let Ot=(I/D+L)*b;u[$+m]=Ot,u[$+m+1]=(g-H-1)*O,u[et+m]=Ot,u[et+m+1]=(g-H)*O;let nt=K.color;if(u[$+f]=nt.x,u[$+f+1]=nt.y,u[$+f+2]=nt.z,u[$+f+3]=nt.w,u[et+f]=nt.x,u[et+f+1]=nt.y,u[et+f+2]=nt.z,u[et+f+3]=nt.w,I+1<D){let ut=e*3;p[ut]=t,p[ut+1]=t+1,p[ut+2]=t+2,p[ut+3]=t+2,p[ut+4]=t+1,p[ut+5]=t+3,e+=2}rt=K,K=tt,B.done||(B=Q.next(),B.value!==void 0&&(tt=B.value))}}}this.vertexBuffer.clearUpdateRanges(),this.vertexBuffer.addUpdateRange(0,t*r),this.vertexBuffer.needsUpdate=!0,this.indexBuffer.clearUpdateRanges(),this.indexBuffer.addUpdateRange(0,e*3),this.indexBuffer.needsUpdate=!0,this.geometry.setDrawRange(0,e*3)}dispose(){this.geometry.dispose()}};function Ei(o,t,e,i,s){let n=i.x,r=i.y,h=i.z;if(s!==null){let a=1/(s[3]*n+s[7]*r+s[11]*h+s[15]),l=(s[0]*n+s[4]*r+s[8]*h+s[12])*a,c=(s[1]*n+s[5]*r+s[9]*h+s[13])*a,d=(s[2]*n+s[6]*r+s[10]*h+s[14])*a;n=l,r=c,h=d}o[t]=n,o[t+1]=r,o[t+2]=h,o[e]=n,o[e+1]=r,o[e+2]=h}var qe=`

#include <common>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <alphatest_pars_fragment>

#include <tile_pars_fragment>
#include <soft_pars_fragment>

void main() {

    #include <clipping_planes_fragment>
    
    vec3 outgoingLight = vec3( 0.0 );
    vec4 diffuseColor = vColor;
    
    #include <logdepthbuf_fragment>
    
    #include <tile_fragment>
    #include <alphatest_fragment>

    outgoingLight = diffuseColor.rgb;
    
    #ifdef USE_COLOR_AS_ALPHA
    gl_FragColor = vec4( outgoingLight, diffuseColor.r );
    #else
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    #endif
    
    #include <soft_fragment>
    #include <tonemapping_fragment>
}
`,qr=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;

void main() {
	
    vec2 alignedPosition = position.xy * size.xy;
    
    vec2 rotatedPosition;
    rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
    rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
#ifdef HORIZONTAL
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.x += rotatedPosition.x;
    mvPosition.z -= rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
#elif defined(VERTICAL)
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.y += rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
    mvPosition.x += rotatedPosition.x;
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    mvPosition.xy += rotatedPosition;
#endif

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>

	#include <clipping_planes_vertex>

	#include <tile_vertex>
	#include <soft_vertex>
}
`,Hr=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
// attribute vec4 color;

void main() {

    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;
    
    mat4 matrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);
    
    vec4 mvPosition = modelViewMatrix * (matrix * vec4( position, 1.0 ));

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
    #include <tile_vertex>
    #include <soft_vertex>
}
`,Ji=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
#include <tile_pars_vertex>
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

    #include <tile_vertex>
    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;

    mat4 particleMatrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);

#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>

#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>

	// replace defaultnormal_vertex
	vec3 transformedNormal = objectNormal;
    mat3 m = mat3( particleMatrix );
    transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
    transformedNormal = m * transformedNormal;
    transformedNormal = normalMatrix * transformedNormal;
    #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
    #endif
    #ifdef USE_TANGENT
        vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
        #ifdef FLIP_SIDED
        transformedTangent = - transformedTangent;
        #endif
    #endif

	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>

	// replace include <project_vertex>
  vec4 mvPosition = vec4( transformed, 1.0 );
  mvPosition = modelViewMatrix * (particleMatrix * mvPosition);
	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
	vViewPosition = - mvPosition.xyz;
	
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
    vWorldPosition = worldPosition.xyz;
#endif
}
`,Xr=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;
attribute vec4 velocity;

uniform float speedFactor;

void main() {
    float lengthFactor = velocity.w;
    float avgSize = (size.x + size.y) * 0.5;
#ifdef USE_SKEW
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;

    vec3 scaledPos = vec3(position.xy * size.xy, position.z);
    float vlength = length(viewVelocity);
    vec3 projVelocity =  dot(scaledPos, viewVelocity) * viewVelocity / vlength;
    mvPosition.xyz += scaledPos + projVelocity * (speedFactor / avgSize + lengthFactor / vlength);
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;
    float vlength = length(viewVelocity); 
    mvPosition.xyz += position.y * normalize(cross(mvPosition.xyz, viewVelocity)) * avgSize; // switch the cross to  match unity implementation
    mvPosition.xyz -= (position.x + 0.5) * viewVelocity * (1.0 + lengthFactor / vlength) * avgSize; // minus position.x to match unity implementation
#endif
	vColor = color;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <tile_vertex>
	#include <soft_vertex>
}
`;function Fi(o){return o===0?"uv":`uv${o}`}var Qe=class extends Ks{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=Ji}},Ke=class extends Qs{constructor(t){super(t)}onBeforeCompile(t,e){super.onBeforeCompile(t,e),t.vertexShader=Ji}},$e=class extends Ze{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;let t={},e={};this.settings.material.type!=="MeshStandardMaterial"&&this.settings.material.type!=="MeshPhysicalMaterial"&&(t.map=new ct(this.settings.material.map)),this.settings.material.alphaTest&&(e.USE_ALPHATEST="",t.alphaTest=new ct(this.settings.material.alphaTest)),e.USE_UV="";let i=this.settings.uTileCount,s=this.settings.vTileCount;(i>1||s>1)&&(e.UV_TILE="",t.tileCount=new ct(new ft(i,s))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.material.normalMap&&(e.USE_NORMALMAP="",e.NORMALMAP_UV=Fi(this.settings.material.normalMap.channel),t.normalMapTransform=new ct(new lt().copy(this.settings.material.normalMap.matrix))),this.settings.material.map&&(e.USE_MAP="",this.settings.blendTiles&&(e.TILE_BLEND=""),e.MAP_UV=Fi(this.settings.material.map.channel),t.mapTransform=new ct(new lt().copy(this.settings.material.map.matrix))),e.USE_COLOR_ALPHA="";let n;if(this.settings.softParticles){e.SOFT_PARTICLES="";let h=this.settings.softNearFade,a=1/(this.settings.softFarFade-this.settings.softNearFade);t.softParams=new ct(new ft(h,a)),t.depthTexture=new ct(null);let l=t.projParams=new ct(new it);n=(c,d,m)=>{l.value.set(m.near,m.far,0,0)}}let r=!1;if(this.settings.renderMode===w.BillBoard||this.settings.renderMode===w.VerticalBillBoard||this.settings.renderMode===w.HorizontalBillBoard||this.settings.renderMode===w.Mesh){let h,a;this.settings.renderMode===w.Mesh?this.settings.material.type==="MeshStandardMaterial"||this.settings.material.type==="MeshPhysicalMaterial"?(e.USE_COLOR="",h=Ji,a=qe,r=!0):(h=Hr,a=qe):(h=qr,a=qe),this.settings.renderMode===w.VerticalBillBoard?e.VERTICAL="":this.settings.renderMode===w.HorizontalBillBoard&&(e.HORIZONTAL="");let l=!1;this.settings.renderMode===w.Mesh&&(this.settings.material.type==="MeshStandardMaterial"?(this.material=new Qe({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,l=!0):this.settings.material.type==="MeshPhysicalMaterial"&&(this.material=new Ke({}),this.material.copy(this.settings.material),this.material.uniforms=t,this.material.defines=e,l=!0)),l||(this.material=new Ci({uniforms:t,defines:e,vertexShader:h,fragmentShader:a,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest,lights:r}))}else if(this.settings.renderMode===w.StretchedBillBoard)t.speedFactor=new ct(1),this.material=new Ci({uniforms:t,defines:e,vertexShader:Xr,fragmentShader:qe,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest});else throw new Error("render mode unavailable");this.material&&n&&(this.material.onBeforeRender=n)}},Yr=`

#include <common>
#include <tile_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform sampler2D alphaMap;
uniform float useAlphaMap;
uniform float visibility;
uniform float alphaTest;

varying vec4 vColor;
    
void main() {
    #include <clipping_planes_fragment>
    #include <logdepthbuf_fragment>

    vec4 diffuseColor = vColor;
    
    #ifdef USE_MAP
    #include <tile_fragment>
    #ifndef USE_COLOR_AS_ALPHA
    #endif
    #endif
    if( useAlphaMap == 1. ) diffuseColor.a *= texture2D( alphaMap, vUv).a;
    if( diffuseColor.a < alphaTest ) discard;
    gl_FragColor = diffuseColor;

    #include <fog_fragment>
    #include <tonemapping_fragment>
}`,Zr=`
#include <common>
#include <tile_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <fog_pars_vertex>

attribute vec3 previous;
attribute vec3 next;
attribute float side;
attribute float width;

uniform vec2 resolution;
uniform float lineWidth;
uniform float sizeAttenuation;
    
vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
}
    
void main() {

    #include <tile_vertex>
    
    float aspect = resolution.x / resolution.y;

    vColor = color;

    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4( position, 1.0 );
    vec4 prevPos = m * vec4( previous, 1.0 );
    vec4 nextPos = m * vec4( next, 1.0 );

    vec2 currentP = fix( finalPosition, aspect );
    vec2 prevP = fix( prevPos, aspect );
    vec2 nextP = fix( nextPos, aspect );

    float w = lineWidth * width;

    vec2 dir;
    if( nextP == currentP ) dir = normalize( currentP - prevP );
    else if( prevP == currentP ) dir = normalize( nextP - currentP );
    else {
        vec2 dir1 = normalize( currentP - prevP );
        vec2 dir2 = normalize( nextP - currentP );
        dir = normalize( dir1 + dir2 );

        vec2 perp = vec2( -dir1.y, dir1.x );
        vec2 miter = vec2( -dir.y, dir.x );
        //w = clamp( w / dot( miter, perp ), 0., 4., * lineWidth * width );

    }

    //vec2 normal = ( cross( vec3( dir, 0. ) vec3( 0., 0., 1. ) ) ).xy;
    vec4 normal = vec4( -dir.y, dir.x, 0., 1. );
    normal.xy *= .5 * w;
    normal *= projectionMatrix;
    if( sizeAttenuation == 0. ) {
        normal.xy *= finalPosition.w;
        normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    }

    finalPosition.xy += normal.xy * side;

    gl_Position = finalPosition;

    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,je=class extends We{constructor(t){super(t),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;let t={lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},resolution:{value:new ft(1,1)},sizeAttenuation:{value:1},visibility:{value:1},alphaTest:{value:0}},e={};if(e.USE_UV="",e.USE_COLOR_ALPHA="",this.settings.material.map&&(e.USE_MAP="",e.MAP_UV=Fi(this.settings.material.map.channel),t.map=new ct(this.settings.material.map),t.mapTransform=new ct(new lt().copy(this.settings.material.map.matrix))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(e.USE_COLOR_AS_ALPHA=""),this.settings.renderMode===w.Trail)this.material=new Ci({uniforms:t,defines:e,vertexShader:Zr,fragmentShader:Yr,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,side:this.settings.material.side,blending:this.settings.material.blending||Ms,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha});else throw new Error("render mode unavailable")}},ti=class o extends Li{constructor(){super(),this.batches=[],this.systemToBatchIndex=new Map,this.type="BatchedRenderer",this.depthTexture=null}static equals(t,e){return t.material.side===e.material.side&&t.material.blending===e.material.blending&&t.material.blendSrc===e.material.blendSrc&&t.material.blendDst===e.material.blendDst&&t.material.blendEquation===e.material.blendEquation&&t.material.premultipliedAlpha===e.material.premultipliedAlpha&&t.material.transparent===e.material.transparent&&t.material.depthTest===e.material.depthTest&&t.material.type===e.material.type&&t.material.alphaTest===e.material.alphaTest&&t.material.map===e.material.map&&t.renderMode===e.renderMode&&t.blendTiles===e.blendTiles&&t.softParticles===e.softParticles&&t.softFarFade===e.softFarFade&&t.softNearFade===e.softNearFade&&t.uTileCount===e.uTileCount&&t.vTileCount===e.vTileCount&&t.instancingGeometry===e.instancingGeometry&&t.renderOrder===e.renderOrder&&t.layers.mask===e.layers.mask}addSystem(t){t._renderer=this;let e=t.getRendererSettings();for(let s=0;s<this.batches.length;s++)if(o.equals(this.batches[s].settings,e)){this.batches[s].addSystem(t),this.systemToBatchIndex.set(t,s);return}let i=this.createBatch(e);this.depthTexture&&i.applyDepthTexture(this.depthTexture),i.addSystem(t),this.batches.push(i),this.systemToBatchIndex.set(t,this.batches.length-1),this.add(i)}deleteSystem(t){let e=this.systemToBatchIndex.get(t);e!=null&&(this.batches[e].removeSystem(t),this.systemToBatchIndex.delete(t))}setDepthTexture(t){this.depthTexture=t;for(let e of this.batches)e.applyDepthTexture(t)}updateSystem(t){this.deleteSystem(t),this.addSystem(t)}update(t){this.systemToBatchIndex.forEach((e,i)=>{i.update(t)});for(let e=0;e<this.batches.length;e++)this.batches[e].update()}},ei=class extends ti{constructor(){super()}createBatch(t){switch(t.renderMode){case w.Trail:return new je(t);case w.Mesh:case w.BillBoard:case w.VerticalBillBoard:case w.HorizontalBillBoard:case w.StretchedBillBoard:return new $e(t)}throw new Error("render mode unavailable")}},Wr=ei,ii=class o extends _s{constructor(){super(),this.type="QuarksPrefab",this.animationData=[],this.isPlaying=!1,this.currentTime=-1e-5,this.timeScale=1,this.duration=0,this._mixers=new Map,this._tempAnimationJSON=[],this._clock=new $s(!0)}registerBatchedRenderer(t){this._batchedRenderer=t}getOrCreateMixer(t){if(!this._mixers.has(t)){let e=new js(t);this._mixers.set(t,e)}return this._mixers.get(t)}addThreeAnimation(t,e,i=0,s=e.duration,n=!1){let r=this.getOrCreateMixer(t),h=r.clipAction(e);n||(h.setLoop(tr,1),h.clampWhenFinished=!0);let a={startTime:i,duration:s,type:"three",loop:n,target:t,clip:e,mixer:r,action:h};return this.animationData.push(a),this.updateDuration(),a}addParticleSystemAnimation(t,e=0,i=0,s=!1){i<=0&&(i=t.system.duration);let n={startTime:e,duration:i,type:"ps",loop:s,target:t};return this.animationData.push(n),this.pause(),this.updateDuration(),n}removeAnimation(t){this.animationData.splice(t,1),this.updateDuration()}play(){this.isPlaying||(this.isPlaying=!0)}pause(){this.isPlaying&&(this.isPlaying=!1,this.animationData.forEach(t=>{t.target&&(t.type==="ps"&&!t.target.system.paused?t.target.system.pause():t.type==="three"&&t.action&&t.action.isRunning()&&(t.action.paused=!0))}))}stop(){this.pause(),this.currentTime=-1e-5,this.animationData.forEach(t=>{t.type==="ps"&&t.target?t.target.system.stop():t.type==="three"&&t.mixer&&t.action&&t.action.reset()})}update(t){if(!this.isPlaying)return;let e=t!==void 0?t:this._clock.getDelta();this.currentTime+=e*this.timeScale,this.currentTime>this.duration&&this.stop();let i=new Set;this.animationData.forEach(s=>{let{startTime:n,duration:r,type:h,loop:a,target:l,action:c,mixer:d}=s,m=n+r,f=this.currentTime>=n,u=this.currentTime>m,p=Math.abs(this.currentTime-n)<e;h==="three"&&c&&d?f&&!u?(p?(c.reset(),c.play()):c.paused&&(c.paused=!1,c.play()),this.currentTime-n,i.add(d)):u&&(c.paused=!0):h==="ps"&&l&&(f&&!u?p&&s.target.system.restart():u&&s.target.system.endEmit())}),i.forEach(s=>{s.update(e)})}setTime(t){let e=this.currentTime;this.currentTime=t,this.animationData.forEach(i=>{let{startTime:s,duration:n,type:r,target:h,action:a,mixer:l}=i;if(r==="three"&&a&&l){if(a.reset(),t>=s&&t<s+n){let c=t-s;a.time=c,a.play(),l.update(0),a.paused=!this.isPlaying}}else r==="ps"&&h&&(t>=s&&t<s+n?(e<s||e>=s+n)&&h.system.restart():h.system.endEmit())})}getDuration(){return this.duration}updateDuration(){let t=0;this.animationData.forEach(e=>{let i=e.startTime+e.duration;i>t&&(t=i)}),this.duration=t}resolveReferences(t){this._tempAnimationJSON.forEach(e=>{let i;if(t.traverse(s=>{s.uuid===e.targetUUID&&(i=s)}),i)if(e.type==="three"&&e.clipUUID){let s;i.animations&&(s=i.animations.find(n=>n.uuid===e.clipUUID)),s&&this.addThreeAnimation(i,s,e.startTime,e.duration,e.loop)}else e.type==="ps"&&this.addParticleSystemAnimation(i,e.startTime,e.duration,e.loop)}),this.updateDuration(),this._tempAnimationJSON=[]}toJSON(){let t=super.toJSON();return t.object.animationData=this.animationData.map(e=>({startTime:e.startTime,duration:e.duration,type:e.type,targetUUID:e.target.uuid,clipUUID:e.clip?.uuid,loop:e.loop})),t}static fromJSON(t){let e=new o;return t.animationData&&(e._tempAnimationJSON=t.animationData),e}},Ii=class extends er{constructor(t){super(t)}linkReference(t){let e={};t.traverse(function(i){e[i.uuid]=i}),t.traverse(function(i){if(i.type==="ParticleEmitter"){let s=i.system;s.emitterShape;for(let n=0;n<s.behaviors.length;n++)s.behaviors[n]instanceof wt&&(s.behaviors[n].subParticleSystem=e[s.behaviors[n].subParticleSystem])}})}parse(t,e){let i=super.parse(t,e);return this.linkReference(i),i}parseObject(t,e,i,s,n){let r;function h(u){return e[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),e[u]}function a(u){if(u!==void 0){if(Array.isArray(u)){let p=[];for(let y=0,g=u.length;y<g;y++){let b=u[y];i[b]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",b),p.push(i[b])}return p}return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),i[u]}}function l(u){return s[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),s[u]}let c,d,m={textures:s,geometries:e,materials:i},f={};switch(t.type){case"QuarksPrefab":r=ii.fromJSON(t);break;case"ParticleEmitter":r=Ye.fromJSON(t.ps,m,f).emitter;break;case"Scene":r=new zr,t.background!==void 0&&(Number.isInteger(t.background)?r.background=new br(t.background):r.background=l(t.background)),t.environment!==void 0&&(r.environment=l(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?r.fog=new Tr(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(r.fog=new Or(t.fog.color,t.fog.density)),t.fog.name!==""&&(r.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(r.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(r.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&r.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(r.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&r.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":r=new _r(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(r.focus=t.focus),t.zoom!==void 0&&(r.zoom=t.zoom),t.filmGauge!==void 0&&(r.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(r.filmOffset=t.filmOffset),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"OrthographicCamera":r=new wr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(r.zoom=t.zoom),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"AmbientLight":r=new Mr(t.color,t.intensity);break;case"DirectionalLight":r=new vr(t.color,t.intensity);break;case"PointLight":r=new Sr(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":r=new xr(t.color,t.intensity,t.width,t.height);break;case"SpotLight":r=new gr(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":r=new yr(t.color,t.groundColor,t.intensity);break;case"LightProbe":r=new fr,t.sh!==void 0&&(r.sh=new pr().fromArray(t.sh));break;case"SkinnedMesh":c=h(t.geometry),d=a(t.material),r=new mr(c,d),t.bindMode!==void 0&&(r.bindMode=t.bindMode),t.bindMatrix!==void 0&&r.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(r.skeleton=t.skeleton);break;case"Mesh":c=h(t.geometry),d=a(t.material),r=new vs(c,d);break;case"InstancedMesh":{c=h(t.geometry),d=a(t.material);let u=t.count,p=t.instanceMatrix,y=t.instanceColor;r=new dr(c,d,u),r.instanceMatrix=new gs(new Float32Array(p.array),16),y!==void 0&&(r.instanceColor=new gs(new Float32Array(y.array),y.itemSize));break}case"BatchedMesh":c=h(t.geometry),d=a(t.material),r=new lr(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,d),r.geometry=c,r.perObjectFrustumCulled=t.perObjectFrustumCulled,r.sortObjects=t.sortObjects,r._drawRanges=t.drawRanges,r._reservedRanges=t.reservedRanges,r._visibility=t.visibility,r._active=t.active,r._bounds=t.bounds.map(u=>{let p=new cr;p.min.fromArray(u.boxMin),p.max.fromArray(u.boxMax);let y=new ur;return y.radius=u.sphereRadius,y.center.fromArray(u.sphereCenter),{boxInitialized:u.boxInitialized,box:p,sphereInitialized:u.sphereInitialized,sphere:y}}),r._maxGeometryCount=t.maxGeometryCount,r._maxVertexCount=t.maxVertexCount,r._maxIndexCount=t.maxIndexCount,r._geometryInitialized=t.geometryInitialized,r._geometryCount=t.geometryCount,r._matricesTexture=l(t.matricesTexture.uuid);break;case"LOD":r=new hr;break;case"Line":r=new ar(h(t.geometry),a(t.material));break;case"LineLoop":r=new or(h(t.geometry),a(t.material));break;case"LineSegments":r=new nr(h(t.geometry),a(t.material));break;case"PointCloud":case"Points":r=new rr(h(t.geometry),a(t.material));break;case"Sprite":r=new sr(a(t.material));break;case"Group":r=new _s;break;case"Bone":r=new ir;break;default:r=new Li}if(r.uuid=t.uuid,t.name!==void 0&&(r.name=t.name),t.matrix!==void 0?(r.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(r.matrixAutoUpdate=t.matrixAutoUpdate),r.matrixAutoUpdate&&(r.matrix.decompose(r.position,r.quaternion,r.scale),isNaN(r.quaternion.x)&&r.quaternion.set(0,0,0,1))):(t.position!==void 0&&r.position.fromArray(t.position),t.rotation!==void 0&&r.rotation.fromArray(t.rotation),t.quaternion!==void 0&&r.quaternion.fromArray(t.quaternion),t.scale!==void 0&&r.scale.fromArray(t.scale)),t.up!==void 0&&r.up.fromArray(t.up),t.castShadow!==void 0&&(r.castShadow=t.castShadow),t.receiveShadow!==void 0&&(r.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.bias!==void 0&&(r.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(r.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(r.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&r.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(r.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(r.visible=t.visible),t.frustumCulled!==void 0&&(r.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(r.renderOrder=t.renderOrder),t.userData!==void 0&&(r.userData=t.userData),t.layers!==void 0&&(r.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let p=0;p<u.length;p++)r.add(this.parseObject(u[p],e,i,s,n))}if(t.animations!==void 0){let u=t.animations;for(let p=0;p<u.length;p++){let y=u[p];r.animations.push(n[y])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(r.autoUpdate=t.autoUpdate);let u=t.levels;for(let p=0;p<u.length;p++){let y=u[p],g=r.getObjectByProperty("uuid",y.object);g!==void 0&&r.addLevel(g,y.distance)}}else t.type==="QuarksPrefab"&&r.resolveReferences(r);return r}},Vi=class o{static runOnAllParticleEmitters(t,e){t.traverse(i=>{i.type==="ParticleEmitter"&&e(i)}),t.type==="ParticleEmitter"&&e(t)}static addToBatchRenderer(t,e){o.runOnAllParticleEmitters(t,i=>{e.addSystem(i.system)})}static play(t){o.runOnAllParticleEmitters(t,e=>{e.system.play()})}static stop(t){o.runOnAllParticleEmitters(t,e=>{e.system.stop()})}static setAutoDestroy(t,e){o.runOnAllParticleEmitters(t,i=>{i.system.autoDestroy=e})}static endEmit(t){o.runOnAllParticleEmitters(t,e=>{e.system.endEmit()})}static restart(t){o.runOnAllParticleEmitters(t,e=>{e.system.restart()})}static pause(t){o.runOnAllParticleEmitters(t,e=>{e.system.pause()})}};bs();Oi(zs);console.log("%c Particle system powered by three.quarks. https://quarks.art/","font-size: 14px; font-weight: bold;");var en=void 0??Ce;export{xi as ApplyCollision,ge as ApplyForce,De as ApplySequences,Ut as AxisAngleGenerator,ti as BaseBatchedRenderer,Ze as BaseSpriteBatch,We as BaseTrailBatch,Wr as BatchedParticleRenderer,ei as BatchedRenderer,bi as BehaviorFromJSON,_t as BehaviorTypes,Et as Bezier,Se as ChangeEmitDirection,ee as CircleEmitter,_e as ColorBySpeed,Oe as ColorGeneratorFromJSON,ae as ColorOverLife,Pt as ColorRange,te as ConeEmitter,gt as ConstantColor,R as ConstantValue,Si as DEG2RAD,ie as DonutEmitter,wt as EmitSubParticleSystem,zi as EmitterFromJSON,W as EmitterMode,Rt as EmitterShapes,Wt as Euler,Le as EulerGenerator,ce as ForceOverLife,me as FrameOverLife,kt as GeneratorFromJSON,Ct as Gradient,xe as GravityForce,ne as GridEmitter,re as HemisphereEmitter,xt as IntervalValue,Te as LimitSpeedOverLife,zt as MathUtils,lt as Matrix3,ht as Matrix4,Ee as MeshSurfaceEmitter,zs as MeshSurfaceEmitterPlugin,gi as NodeParticle,Me as Noise,fe as OrbitOverLife,Xe as ParticleEmitter,Ke as ParticleMeshPhysicsMaterial,Qe as ParticleMeshStandardMaterial,Ye as ParticleSystem,$t as PiecewiseBezier,Ve as PiecewiseFunction,Ti as Plugins,se as PointEmitter,Ii as QuarksLoader,ii as QuarksPrefab,Vi as QuarksUtil,C as Quaternion,vi as RAD2DEG,Fe as RandomColor,Ie as RandomColorBetweenGradient,jt as RandomQuatGenerator,Je as RecordState,oe as RectangleEmitter,w as RenderMode,le as Rotation3DOverLife,be as RotationBySpeed,_i as RotationGeneratorFromJSON,he as RotationOverLife,ds as SequencerFromJSON,ze as SizeBySpeed,ue as SizeOverLife,de as SpeedOverLife,vt as SphereEmitter,$e as SpriteBatch,pe as SpriteParticle,yt as SubParticleEmitMode,Gr as TRAIL_POINT_LAYOUT,ki as TRAIL_VERTEX_LAYOUT,we as TextureSequencer,je as TrailBatch,Mt as TrailParticle,ve as TurbulenceField,Pe as VFXBatch,A as ValueGeneratorFromJSON,ft as Vector2,x as Vector3,St as Vector3Function,us as Vector3GeneratorFromJSON,it as Vector4,Yt as WebGLCoordinateSystem,pi as WebGPUCoordinateSystem,ye as WidthOverLength,os as ceilPowerOfTwo,at as clamp,Wi as damp,en as default,ss as degToRad,ls as denormalize,Mi as euclideanModulo,as as floorPowerOfTwo,Xi as generateUUID,fs as getPhysicsResolver,Ri as getSpriteInstanceLayout,bt as getValueFromEmitterMode,Zi as inverseLerp,ns as isPowerOfTwo,wi as lerp,Oi as loadPlugin,Yi as mapLinear,cs as normalize,Qi as pingpong,rs as radToDeg,ts as randFloat,es as randFloatSpread,ji as randInt,bs as registerShaderChunks,is as seededRandom,Bs as setPhysicsResolver,hs as setQuaternionFromProperEuler,$i as smootherstep,Ki as smoothstep,Os as supportsFloat16Array,Ds as unloadPlugin};
