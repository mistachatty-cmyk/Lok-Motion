import{Controls as ls,MOUSE as q,Quaternion as _t,Spherical as bt,TOUCH as W,Vector2 as I,Vector3 as B,Plane as cs,Ray as us,MathUtils as hs}from"../three/index.js";var Tt={type:"change"},ve={type:"start"},vt={type:"end"},le=new us,yt=new cs,fs=Math.cos(70*hs.DEG2RAD),M=new B,P=2*Math.PI,y={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Te=1e-6,ye=class extends ls{constructor(e,t=null){super(e,t),this.state=y.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:q.ROTATE,MIDDLE:q.DOLLY,RIGHT:q.PAN},this.touches={ONE:W.ROTATE,TWO:W.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new _t,this._lastTargetPosition=new B,this._quat=new _t().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bt,this._sphericalDelta=new bt,this._scale=1,this._panOffset=new B,this._rotateStart=new I,this._rotateEnd=new I,this._rotateDelta=new I,this._panStart=new I,this._panEnd=new I,this._panDelta=new I,this._dollyStart=new I,this._dollyEnd=new I,this._dollyDelta=new I,this._dollyDirection=new B,this._mouse=new I,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ps.bind(this),this._onPointerDown=ds.bind(this),this._onPointerUp=ms.bind(this),this._onContextMenu=xs.bind(this),this._onMouseWheel=bs.bind(this),this._onKeyDown=Ts.bind(this),this._onTouchStart=ys.bind(this),this._onTouchMove=vs.bind(this),this._onMouseDown=gs.bind(this),this._onMouseMove=_s.bind(this),this._interceptControlDown=Ss.bind(this),this._interceptControlUp=ws.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=y.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Tt),this.update(),this.state=y.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;M.copy(t).sub(this.target),M.applyQuaternion(this._quat),this._spherical.setFromVector3(M),this.autoRotate&&this.state===y.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(s)&&isFinite(i)&&(s<-Math.PI?s+=P:s>Math.PI&&(s-=P),i<-Math.PI?i+=P:i>Math.PI&&(i-=P),s<=i?this._spherical.theta=Math.max(s,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+i)/2?Math.max(s,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=o!=this._spherical.radius}if(M.setFromSpherical(this._spherical),M.applyQuaternion(this._quatInverse),t.copy(this.target).add(M),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let r=M.length();o=this._clampDistance(r*this._scale);let a=r-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),n=!!a}else if(this.object.isOrthographicCamera){let r=new B(this._mouse.x,this._mouse.y,0);r.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=a!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=M.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(le.origin.copy(this.object.position),le.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(le.direction))<fs?this.object.lookAt(this.target):(yt.setFromNormalAndCoplanarPoint(this.object.up,this.target),le.intersectPlane(yt,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>Te||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Te||this._lastTargetPosition.distanceToSquared(this.target)>Te?(this.dispatchEvent(Tt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?P/60*this.autoRotateSpeed*e:P/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){M.setFromMatrixColumn(t,0),M.multiplyScalar(-e),this._panOffset.add(M)}_panUp(e,t){this.screenSpacePanning===!0?M.setFromMatrixColumn(t,1):(M.setFromMatrixColumn(t,0),M.crossVectors(this.object.up,M)),M.multiplyScalar(e),this._panOffset.add(M)}_pan(e,t){let s=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;M.copy(i).sub(this.target);let n=M.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*n/s.clientHeight,this.object.matrix),this._panUp(2*t*n/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let s=this.domElement.getBoundingClientRect(),i=e-s.left,n=t-s.top,o=s.width,r=s.height;this._mouse.x=i/o*2-1,this._mouse.y=-(n/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(P*this._rotateDelta.x/t.clientHeight),this._rotateUp(P*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-P*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(s,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(s,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,n=Math.sqrt(s*s+i*i);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let s=this._getSecondPointerPosition(e),i=.5*(e.pageX+s.x),n=.5*(e.pageY+s.y);this._rotateEnd.set(i,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(P*this._rotateDelta.x/t.clientHeight),this._rotateUp(P*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(s,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),s=e.pageX-t.x,i=e.pageY-t.y,n=Math.sqrt(s*s+i*i);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new I,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}};function ds(c){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(c.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(c)&&(this._addPointer(c),c.pointerType==="touch"?this._onTouchStart(c):this._onMouseDown(c),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ps(c){this.enabled!==!1&&(c.pointerType==="touch"?this._onTouchMove(c):this._onMouseMove(c))}function ms(c){switch(this._removePointer(c),this._pointers.length){case 0:this.domElement.releasePointerCapture(c.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vt),this.state=y.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gs(c){let e;switch(c.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case q.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(c),this.state=y.DOLLY;break;case q.ROTATE:if(c.ctrlKey||c.metaKey||c.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(c),this.state=y.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(c),this.state=y.ROTATE}break;case q.PAN:if(c.ctrlKey||c.metaKey||c.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(c),this.state=y.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(c),this.state=y.PAN}break;default:this.state=y.NONE}this.state!==y.NONE&&this.dispatchEvent(ve)}function _s(c){switch(this.state){case y.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(c);break;case y.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(c);break;case y.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(c);break}}function bs(c){this.enabled===!1||this.enableZoom===!1||this.state!==y.NONE||(c.preventDefault(),this.dispatchEvent(ve),this._handleMouseWheel(this._customWheelEvent(c)),this.dispatchEvent(vt))}function Ts(c){this.enabled!==!1&&this._handleKeyDown(c)}function ys(c){switch(this._trackPointer(c),this._pointers.length){case 1:switch(this.touches.ONE){case W.ROTATE:if(this.enableRotate===!1){this.state=y.NONE;break}this._handleTouchStartRotate(c),this.state=y.TOUCH_ROTATE;break;case W.PAN:if(this.enablePan===!1){this.state=y.NONE;break}this._handleTouchStartPan(c),this.state=y.TOUCH_PAN;break;default:this.state=y.NONE}break;case 2:switch(this.touches.TWO){case W.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(c),this.state=y.TOUCH_DOLLY_PAN;break;case W.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(c),this.state=y.TOUCH_DOLLY_ROTATE;break;default:this.state=y.NONE}break;default:this.state=y.NONE}this.state!==y.NONE&&this.dispatchEvent(ve)}function vs(c){switch(this._trackPointer(c),this.state){case y.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(c),this.update();break;case y.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(c),this.update();break;case y.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(c),this.update();break;case y.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(c),this.update();break;default:this.state=y.NONE}}function xs(c){this.enabled!==!1&&c.preventDefault()}function Ss(c){c.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ws(c){c.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}import{BackSide as As,BoxGeometry as Es,BufferGeometry as Ms,Color as xe,Float32BufferAttribute as xt,HalfFloatType as Rs,LinearFilter as Cs,LinearMipmapLinearFilter as Ps,Mesh as St,OrthographicCamera as Ls,RedFormat as Os,RepeatWrapping as wt,ShaderMaterial as At,UniformsUtils as Ds,Vector3 as Et,Vector4 as Is,WebGLRenderTarget as Ns,warnOnce as Bs}from"../three/index.js";var we=512,Rt=32,Mt=new Is;function ks(c,e){let t=c.value;Object.defineProperty(c,"value",{get:()=>t,set:s=>{Bs(e),t=s}})}var ce=class c extends St{constructor(){let e=c.SkyShader,t=new At({name:e.name,uniforms:Ds.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:As,depthWrite:!1});super(new Es(1,1,1),t),ks(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new Ns(we,we,{type:Rs,format:Os,depthBuffer:!1,generateMipmaps:!0,minFilter:Ps,magFilter:Cs,wrapS:wt,wrapT:wt});let s=new Ms;s.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute("uv",new xt([0,2,0,0,2,0],2)),this._noiseMesh=new St(s,new At({name:Se.name,vertexShader:Se.vertexShader,fragmentShader:Se.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let i=new Ls(-1,1,1,-1,0,1),n=this._noiseTarget,o=this._noiseMesh,r=!0;t.uniforms.noiseMap.value=n.texture,t.onBeforeRender=function(l,u,h){r===!0&&(r=!1,a(l,h)),l.getCurrentViewport(Mt),t.uniforms.pixelAngle.value=2/(h.projectionMatrix.elements[5]*Mt.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(h.matrixWorld,2).negate()};function a(l,u){let h=l.getRenderTarget(),f=l.getActiveCubeFace(),d=l.getActiveMipmapLevel(),m=l.xr.enabled,p=l.shadowMap.autoUpdate;l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,l.setRenderTarget(n),l.render(o,i),l.xr.enabled=m,l.shadowMap.autoUpdate=p,l.setRenderTarget(h,f,d);let g=u.viewport;g!==void 0&&l.state.viewport(g)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},Se={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Rt}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};ce.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new xe(.451084,.681483,1)},mieAlbedo:{value:new xe(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new xe(.3125,1,.04375)},sunPosition:{value:new Et},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new Et(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${we}.0;
		const float NOISE_CELLS = ${Rt}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};import{BoxGeometry as Fs,Vector3 as $}from"../three/index.js";var J=new $;function O(c,e,t,s,i,n){let o=2*Math.PI*i/4,r=Math.max(n-2*i,0),a=Math.PI/4;J.copy(e),J[s]=0,J.normalize();let l=.5*o/(o+r),u=1-J.angleTo(c)/a;return Math.sign(J[t])===1?u*l:r/(o+r)+l+l*(1-u)}var Ae=class c extends Fs{constructor(e=1,t=1,s=1,i=2,n=.1){let o=i*2+1;if(n=Math.min(e/2,t/2,s/2,n),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:s,segments:i,radius:n},o===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new $,l=new $,u=new $(e,t,s).divideScalar(2).subScalar(n),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,p=new $,g=.5/o;for(let _=0,T=0;_<h.length;_+=3,T+=2)switch(a.fromArray(h,_),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[_+0]=u.x*Math.sign(a.x)+l.x*n,h[_+1]=u.y*Math.sign(a.y)+l.y*n,h[_+2]=u.z*Math.sign(a.z)+l.z*n,f[_+0]=l.x,f[_+1]=l.y,f[_+2]=l.z,Math.floor(_/m)){case 0:p.set(1,0,0),d[T+0]=O(p,l,"z","y",n,s),d[T+1]=1-O(p,l,"y","z",n,t);break;case 1:p.set(-1,0,0),d[T+0]=1-O(p,l,"z","y",n,s),d[T+1]=1-O(p,l,"y","z",n,t);break;case 2:p.set(0,1,0),d[T+0]=1-O(p,l,"x","z",n,e),d[T+1]=O(p,l,"z","x",n,s);break;case 3:p.set(0,-1,0),d[T+0]=1-O(p,l,"x","z",n,e),d[T+1]=1-O(p,l,"z","x",n,s);break;case 4:p.set(0,0,1),d[T+0]=1-O(p,l,"x","y",n,e),d[T+1]=1-O(p,l,"y","x",n,t);break;case 5:p.set(0,0,-1),d[T+0]=O(p,l,"x","y",n,e),d[T+1]=1-O(p,l,"y","x",n,t);break}}static fromJSON(e){return new c(e.width,e.height,e.depth,e.segments,e.radius)}};import{BackSide as Us,BoxGeometry as Hs,InstancedMesh as zs,Mesh as j,MeshLambertMaterial as js,MeshStandardMaterial as Ct,PointLight as Vs,Scene as Gs,Object3D as Ks}from"../three/index.js";var Ee=class extends Gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Hs;e.deleteAttribute("uv");let t=new Ct({side:Us}),s=new Ct,i=new Vs(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let n=new j(e,t);n.position.set(-.757,13.219,.717),n.scale.set(31.713,28.305,28.591),this.add(n);let o=new zs(e,s,6),r=new Ks;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),o.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),o.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),o.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),o.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),o.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),o.setMatrixAt(5,r.matrix),this.add(o);let a=new j(e,Y(50));a.position.set(-16.116,14.37,8.208),a.scale.set(.1,2.428,2.739),this.add(a);let l=new j(e,Y(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new j(e,Y(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new j(e,Y(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new j(e,Y(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new j(e,Y(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Y(c){return new js({color:0,emissive:16777215,emissiveIntensity:c})}import{HalfFloatType as Js,NoBlending as $s,Timer as ei,Vector2 as Ot,WebGLRenderTarget as ti}from"../three/index.js";var Z={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};import{ShaderMaterial as Lt,UniformsUtils as Qs}from"../three/index.js";import{BufferGeometry as Xs,Float32BufferAttribute as Pt,OrthographicCamera as Ws,Mesh as qs}from"../three/index.js";var L=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ys=new Ws(-1,1,1,-1,0,1),Me=class extends Xs{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}},Zs=new Me,U=class{constructor(e){this._mesh=new qs(Zs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ys)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ue=class extends L{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qs.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new U(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ee=class extends L{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),n.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),n.buffers.stencil.setClear(r),n.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(i.EQUAL,1,4294967295),n.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),n.buffers.stencil.setLocked(!0)}},he=class extends L{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Re=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new Ot);this._width=s.width,this._height=s.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Js}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ue(Z),this.copyPass.material.blending=$s,this.timer=new ei}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,n=this.passes.length;i<n;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){let r=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ee!==void 0&&(o instanceof ee?s=!0:o instanceof he&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};import{Color as si}from"../three/index.js";var Ce=class extends L{constructor(e,t,s=null,i=null,n=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new si}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let n,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};import{AdditiveBlending as ni,Color as It,HalfFloatType as Pe,MeshBasicMaterial as oi,ShaderMaterial as fe,UniformsUtils as Nt,Vector2 as H,Vector3 as te,WebGLRenderTarget as Le}from"../three/index.js";import{Color as ii}from"../three/index.js";var Dt={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ii(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var se=class c extends L{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new H(e.x,e.y):new H(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(n,o,{type:Pe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Le(n,o,{type:Pe,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Le(n,o,{type:Pe,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),o=Math.round(o/2)}let r=Dt;this.highPassUniforms=Nt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fe({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];n=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new H(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new te(1,1,1),new te(1,1,1),new te(1,1,1),new te(1,1,1),new te(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Nt.clone(Z.uniforms),this.blendMaterial=new fe({uniforms:this.copyUniforms,vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,premultipliedAlpha:!0,blending:ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new U(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(s,i),this.renderTargetsVertical[n].setSize(s,i),this.separableBlurMaterials[n].uniforms.invSize.value=new H(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,n){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[a].uniforms.direction.value=c.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=c.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(s*s))/s);let i=[],n=[];for(let o=1;o<e;o+=2){let r=t[o],a=o+1<e?t[o+1]:0,l=r+a;i.push((o*r+(o+1)*a)/l),n.push(l)}return new fe({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:n}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new fe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};se.BlurDirectionX=new H(1,0);se.BlurDirectionY=new H(0,1);import{ColorManagement as ri,RawShaderMaterial as ai,UniformsUtils as li,LinearToneMapping as ci,ReinhardToneMapping as ui,CineonToneMapping as hi,AgXToneMapping as fi,ACESFilmicToneMapping as di,NeutralToneMapping as pi,CustomToneMapping as mi,SRGBTransfer as gi}from"../three/index.js";var ie={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Oe=class extends L{constructor(){super(),this.isOutputPass=!0,this.uniforms=li.clone(ie.uniforms),this.material=new ai({name:ie.name,uniforms:this.uniforms,vertexShader:ie.vertexShader,fragmentShader:ie.fragmentShader}),this._fsQuad=new U(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===gi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ci?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};import{AnimationClip as yi,Bone as vi,Box3 as xi,BufferAttribute as Ie,BufferGeometry as Yt,ClampToEdgeWrapping as Si,Color as K,ColorManagement as Ut,DirectionalLight as wi,DoubleSide as Ai,FileLoader as Zt,FrontSide as Ei,Group as Ne,ImageBitmapLoader as Mi,InstancedMesh as Ri,InterleavedBuffer as Ci,InterleavedBufferAttribute as Pi,Interpolant as Li,InterpolateDiscrete as Oi,InterpolateLinear as Qt,Line as Di,LineBasicMaterial as Ii,LineLoop as Ni,LineSegments as Bi,LinearFilter as He,LinearMipmapLinearFilter as Jt,LinearMipmapNearestFilter as ki,LinearSRGBColorSpace as F,Loader as Fi,LoaderUtils as re,Material as Be,MathUtils as Ui,Matrix4 as de,Mesh as Hi,MeshBasicMaterial as oe,MeshPhysicalMaterial as N,MeshStandardMaterial as $t,MirroredRepeatWrapping as zi,NearestFilter as es,NearestMipmapLinearFilter as ji,NearestMipmapNearestFilter as Vi,NumberKeyframeTrack as Ht,Object3D as ts,OrthographicCamera as Gi,PerspectiveCamera as Ki,PointLight as Xi,Points as Wi,PointsMaterial as qi,PropertyBinding as Yi,Quaternion as ss,QuaternionKeyframeTrack as zt,RepeatWrapping as ze,Skeleton as Zi,SkinnedMesh as Qi,Sphere as Ji,SpotLight as $i,Texture as jt,TextureLoader as en,TriangleFanDrawMode as tn,TriangleStripDrawMode as sn,Vector2 as is,Vector3 as G,VectorKeyframeTrack as Vt,SRGBColorSpace as ae,InstancedBufferAttribute as Gt}from"../three/index.js";import{BufferAttribute as $n,BufferGeometry as eo,Float32BufferAttribute as to,FloatType as so,InstancedBufferAttribute as io,InterleavedBuffer as no,InterleavedBufferAttribute as oo,MathUtils as ro,TriangleFanDrawMode as Bt,TriangleStripDrawMode as _i,TrianglesDrawMode as bi,Uint16BufferAttribute as ao,Uint32BufferAttribute as lo,Vector3 as co,Vector4 as uo}from"../three/index.js";var Ti=new Float64Array(1),ho=new Int32Array(Ti.buffer);function De(c,e){if(e===bi)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),c;if(e===Bt||e===_i){let t=c.getIndex();if(t===null){let n=[],o=c.getAttribute("position");if(o!==void 0){for(let r=0;r<o.count;r++)n.push(r);c.setIndex(n),t=c.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),c}let s=t.count-2,i=[];if(e===Bt)for(let n=1;n<=s;n++)i.push(t.getX(0)),i.push(t.getX(n)),i.push(t.getX(n+1));else for(let n=0;n<s;n++)n%2===0?(i.push(t.getX(n)),i.push(t.getX(n+1)),i.push(t.getX(n+2))):(i.push(t.getX(n+2)),i.push(t.getX(n+1)),i.push(t.getX(n)));return i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),c.setIndex(i),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),c}import{AnimationClip as mo,AnimationMixer as go,Matrix4 as _o,Quaternion as bo,QuaternionKeyframeTrack as To,SkeletonHelper as yo,Vector3 as vo,VectorKeyframeTrack as xo}from"../three/index.js";function kt(c){let e=new Map,t=new Map,s=c.clone();return Ft(c,s,function(i,n){e.set(n,i),t.set(i,n)}),s.traverse(function(i){if(!i.isSkinnedMesh)return;let n=i,o=e.get(i),r=o.skeleton.bones;n.skeleton=o.skeleton.clone(),n.bindMatrix.copy(o.bindMatrix),n.skeleton.bones=r.map(function(a){return t.get(a)}),n.bind(n.skeleton,n.bindMatrix)}),s}function Ft(c,e,t){t(c,e);for(let s=0;s<c.children.length;s++)Ft(c.children[s],e.children[s],t)}var je=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xe(t)}),this.register(function(t){return new We(t)}),this.register(function(t){return new qe(t)}),this.register(function(t){return new it(t)}),this.register(function(t){return new nt(t)}),this.register(function(t){return new ot(t)}),this.register(function(t){return new Ze(t)}),this.register(function(t){return new Qe(t)}),this.register(function(t){return new Je(t)}),this.register(function(t){return new $e(t)}),this.register(function(t){return new Ke(t)}),this.register(function(t){return new et(t)}),this.register(function(t){return new Ye(t)}),this.register(function(t){return new st(t)}),this.register(function(t){return new tt(t)}),this.register(function(t){return new Ve(t)}),this.register(function(t){return new pe(t,b.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pe(t,b.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new rt(t)})}load(e,t,s,i){let n=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=re.extractUrlBase(e);o=re.resolveURL(l,this.path)}else o=re.extractUrlBase(e);this.manager.itemStart(e);let r=function(l){i?i(l):console.error(l),n.manager.itemError(e),n.manager.itemEnd(e)},a=new Zt(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{n.parse(l,o,function(u){t(u),n.manager.itemEnd(e)},r)}catch(u){r(u)}},s,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,s,i){let n,o={},r={},a=new TextDecoder;if(typeof e=="string")n=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===ns){try{o[b.KHR_BINARY_GLTF]=new at(e)}catch(h){i&&i(h);return}n=JSON.parse(o[b.KHR_BINARY_GLTF].content)}else n=JSON.parse(a.decode(e));else n=e;if(n.asset===void 0||n.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new pt(n,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[h.name]=h,o[h.name]=!0}if(n.extensionsUsed)for(let u=0;u<n.extensionsUsed.length;++u){let h=n.extensionsUsed[u],f=n.extensionsRequired||[];switch(h){case b.KHR_MATERIALS_UNLIT:o[h]=new Ge;break;case b.KHR_DRACO_MESH_COMPRESSION:o[h]=new lt(n,this.dracoLoader);break;case b.KHR_TEXTURE_TRANSFORM:o[h]=new ct;break;case b.KHR_MESH_QUANTIZATION:o[h]=new ut;break;default:f.indexOf(h)>=0&&r[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(r),l.parse(s,i)}parseAsync(e,t){let s=this;return new Promise(function(i,n){s.parse(e,t,i,n)})}};function nn(){let c={};return{get:function(e){return c[e]},add:function(e,t){c[e]=t},remove:function(e){delete c[e]},removeAll:function(){c={}}}}function A(c,e,t){let s=c.json.materials[e];return s.extensions&&s.extensions[t]?s.extensions[t]:null}var b={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ve=class{constructor(e){this.parser=e,this.name=b.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let s=0,i=t.length;s<i;s++){let n=t[s];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(e){let t=this.parser,s="light:"+e,i=t.cache.get(s);if(i)return i;let n=t.json,a=((n.extensions&&n.extensions[this.name]||{}).lights||[])[e],l,u=new K(16777215);a.color!==void 0&&u.setRGB(a.color[0],a.color[1],a.color[2],F);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new wi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xi(u),l.distance=h;break;case"spot":l=new $i(u),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return l.position.set(0,0,0),k(l,a),a.intensity!==void 0&&(l.intensity=a.intensity),l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(s,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,s=this.parser,n=s.json.nodes[e],r=(n.extensions&&n.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(a){return s._getNodeRef(t.cache,r,a)})}},Ge=class{constructor(){this.name=b.KHR_MATERIALS_UNLIT}getMaterialType(){return oe}extendParams(e,t,s){let i=[];e.color=new K(1,1,1),e.opacity=1;let n=t.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){let o=n.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],F),e.opacity=o[3]}n.baseColorTexture!==void 0&&i.push(s.assignTexture(e,"map",n.baseColorTexture,ae))}return Promise.all(i)}},Ke=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);return s===null||s.emissiveStrength!==void 0&&(t.emissiveIntensity=s.emissiveStrength),Promise.resolve()}},Xe=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let n=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new is(n,n)}return Promise.all(i)}},We=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];return t.diffuseRoughness=s.diffuseRoughnessFactor!==void 0?s.diffuseRoughnessFactor:0,s.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",s.diffuseRoughnessTexture)),Promise.all(i)}},qe=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_DISPERSION}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);return s===null||(t.dispersion=s.dispersion!==void 0?s.dispersion:0),Promise.resolve()}},Ye=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(i)}},Ze=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_SHEEN}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,s.sheenColorFactor!==void 0){let n=s.sheenColorFactor;t.sheenColor.setRGB(n[0],n[1],n[2],F)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",s.sheenColorTexture,ae)),s.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(i)}},Qe=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(i)}},Je=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_VOLUME}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let n=s.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(n[0],n[1],n[2],F),Promise.all(i)}},$e=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_IOR}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);return s===null||(t.ior=s.ior!==void 0?s.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},et=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_SPECULAR}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",s.specularTexture));let n=s.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(n[0],n[1],n[2],F),s.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",s.specularColorTexture,ae)),Promise.all(i)}},tt=class{constructor(e){this.parser=e,this.name=b.EXT_MATERIALS_BUMP}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(i)}},st=class{constructor(e){this.parser=e,this.name=b.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return A(this.parser,e,this.name)!==null?N:null}extendMaterialParams(e,t){let s=A(this.parser,e,this.name);if(s===null)return Promise.resolve();let i=[];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(i)}},it=class{constructor(e){this.parser=e,this.name=b.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,s=t.json,i=s.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let n=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,n.source,o)}},nt=class{constructor(e){this.parser=e,this.name=b.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,s=this.parser,i=s.json,n=i.textures[e];if(!n.extensions||!n.extensions[t])return null;let o=n.extensions[t],r=i.images[o.source],a=s.textureLoader;if(r.uri){let l=s.options.manager.getHandler(r.uri);l!==null&&(a=l)}return s.loadTextureImage(e,o.source,a)}},ot=class{constructor(e){this.parser=e,this.name=b.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,s=this.parser,i=s.json,n=i.textures[e];if(!n.extensions||!n.extensions[t])return null;let o=n.extensions[t],r=i.images[o.source],a=s.textureLoader;if(r.uri){let l=s.options.manager.getHandler(r.uri);l!==null&&(a=l)}return s.loadTextureImage(e,o.source,a)}},pe=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,s=t.bufferViews[e];if(s.extensions&&s.extensions[this.name]){let i=s.extensions[this.name],n=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(r){let a=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(r,a,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},rt=class{constructor(e){this.name=b.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,s=t.nodes[e];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let i=t.meshes[s.mesh];for(let l of i.primitives)if(l.mode!==D.TRIANGLES&&l.mode!==D.TRIANGLE_STRIP&&l.mode!==D.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=s.extensions[this.name].attributes,r=[],a={};for(let l in o)r.push(this.parser.getDependency("accessor",o[l]).then(u=>(a[l]=u,a[l])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let p=new de,g=new G,_=new ss,T=new G(1,1,1),x=new Ri(m.geometry,m.material,f);for(let w=0;w<f;w++)a.TRANSLATION&&g.fromBufferAttribute(a.TRANSLATION,w),a.ROTATION&&_.fromBufferAttribute(a.ROTATION,w),a.SCALE&&T.fromBufferAttribute(a.SCALE,w),x.setMatrixAt(w,p.compose(g,_,T));let v=null;for(let w in a)if(w==="_COLOR_0"){let R=a[w];x.instanceColor=new Gt(R.array,R.itemSize,R.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let S=x.geometry;v=new Yt,v.name=S.name;for(let C in S.attributes)v.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)v.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&v.setIndex(S.index),v.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)v.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(v.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(v.boundingSphere=S.boundingSphere.clone()),v.drawRange.start=S.drawRange.start,v.drawRange.count=S.drawRange.count,v.userData=Object.assign({},S.userData),x.geometry=v}let R=a[w];v.setAttribute(w,new Gt(R.array,R.itemSize,R.normalized))}ts.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},ns="glTF",ne=12,Kt={JSON:1313821514,BIN:5130562},at=class{constructor(e){this.name=b.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ne),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ns)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ne,n=new DataView(e,ne),o=0;for(;o<i;){let r=n.getUint32(o,!0);o+=4;let a=n.getUint32(o,!0);if(o+=4,a===Kt.JSON){let l=new Uint8Array(e,ne+o,r);this.content=s.decode(l)}else if(a===Kt.BIN){let l=ne+o;this.body=e.slice(l,l+r)}o+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lt=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=b.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let s=this.json,i=this.dracoLoader,n=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,r={},a={},l={};for(let u in o){let h=ft[u]||u.toLowerCase();r[h]=o[u]}for(let u in e.attributes){let h=ft[u]||u.toLowerCase();if(o[u]!==void 0){let f=s.accessors[e.attributes[u]],d=Q[f.componentType];l[h]=d.name,a[h]=f.normalized===!0}}return t.getDependency("bufferView",n).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let p=d.attributes[m],g=a[m];g!==void 0&&(p.normalized=g)}h(d)},r,l,F,f)})})}},ct=class{constructor(){this.name=b.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let s=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*s,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*s,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ut=class{constructor(){this.name=b.KHR_MESH_QUANTIZATION}},me=class extends Li{constructor(e,t,s,i){super(e,t,s,i)}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,i=this.valueSize,n=e*i*3+i;for(let o=0;o!==i;o++)t[o]=s[n+o];return t}interpolate_(e,t,s,i){let n=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=r*2,l=r*3,u=i-t,h=(s-t)/u,f=h*h,d=f*h,m=e*l,p=m-l,g=-2*d+3*f,_=d-f,T=1-g,x=_-f+h;for(let v=0;v!==r;v++){let w=o[p+v+r],R=o[p+v+a]*u,S=o[m+v+r],C=o[m+v]*u;n[v]=T*w+x*R+g*S+_*C}return n}},on=new ss,ht=class extends me{interpolate_(e,t,s,i){let n=super.interpolate_(e,t,s,i);return on.fromArray(n).normalize().toArray(n),n}},D={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Q={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xt={9728:es,9729:He,9984:Vi,9985:ki,9986:ji,9987:Jt},Wt={33071:Si,33648:zi,10497:ze},ke={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ft={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},z={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rn={CUBICSPLINE:void 0,LINEAR:Qt,STEP:Oi},Fe={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function an(c){return c.DefaultMaterial===void 0&&(c.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),c.DefaultMaterial}function V(c,e,t){for(let s in t.extensions)c[s]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[s]=t.extensions[s])}function k(c,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(c.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ln(c,e,t){let s=!1,i=!1,n=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(s=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(n=!0),s&&i&&n)break}if(!s&&!i&&!n)return Promise.resolve(c);let o=[],r=[],a=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(s){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):c.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):c.attributes.normal;r.push(f)}if(n){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):c.attributes.color;a.push(f)}}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(a)]).then(function(l){let u=l[0],h=l[1],f=l[2];return s&&(c.morphAttributes.position=u),i&&(c.morphAttributes.normal=h),n&&(c.morphAttributes.color=f),c.morphTargetsRelative=!0,c})}function cn(c,e){if(c.updateMorphTargets(),e.weights!==void 0)for(let t=0,s=e.weights.length;t<s;t++)c.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(c.morphTargetInfluences.length===t.length){c.morphTargetDictionary={};for(let s=0,i=t.length;s<i;s++)c.morphTargetDictionary[t[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function un(c){let e,t=c.extensions&&c.extensions[b.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ue(t.attributes):e=c.indices+":"+Ue(c.attributes)+":"+c.mode,c.targets!==void 0)for(let s=0,i=c.targets.length;s<i;s++)e+=":"+Ue(c.targets[s]);return e}function Ue(c){let e="",t=Object.keys(c).sort();for(let s=0,i=t.length;s<i;s++)e+=t[s]+":"+c[t[s]]+";";return e}function dt(c){switch(c){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hn(c){return c.search(/\.jpe?g($|\?)/i)>0||c.search(/^data\:image\/jpeg/)===0?"image/jpeg":c.search(/\.webp($|\?)/i)>0||c.search(/^data\:image\/webp/)===0?"image/webp":c.search(/\.ktx2($|\?)/i)>0||c.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fn=new de,pt=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nn,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let s=!1,i=-1,n=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let r=navigator.userAgent;s=/^((?!chrome|android).)*safari/i.test(r)===!0;let a=r.match(/Version\/(\d+)/);i=s&&a?parseInt(a[1],10):-1,n=r.indexOf("Firefox")>-1,o=n?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||s&&i<17||n&&o<98?(this.textureLoader=new en(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zt(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let s=this,i=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(o){let r={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:s,userData:{}};return V(n,r,i),k(r,i),Promise.all(s._invokeAll(function(a){return a.afterRoot&&a.afterRoot(r)})).then(function(){for(let a of r.scenes)a.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],s=this.json.meshes||[];for(let i=0,n=t.length;i<n;i++){let o=t[i].joints;for(let r=0,a=o.length;r<a;r++)e[o[r]].isBone=!0}for(let i=0,n=e.length;i<n;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(s[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,s){if(e.refs[t]<=1)return s;let i=s.clone(),n=(o,r)=>{let a=this.associations.get(o);a!=null&&this.associations.set(r,a);for(let[l,u]of o.children.entries())n(u,r.children[l])};return n(s,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let s=0;s<t.length;s++){let i=e(t[s]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let s=[];for(let i=0;i<t.length;i++){let n=e(t[i]);n&&s.push(n)}return s}getDependency(e,t){let s=e+":"+t,i=this.cache.get(s);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(n){return n.loadNode&&n.loadNode(t)});break;case"mesh":i=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(s,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let s=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(n,o){return s.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],s=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[b.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(n,o){s.load(re.resolveURL(t.uri,i.path),n,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(s){let i=t.byteLength||0,n=t.byteOffset||0;return s.slice(n,n+i)})}loadAccessor(e){let t=this,s=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ke[i.type],r=Q[i.componentType],a=i.normalized===!0,l=new r(i.count*o);return Promise.resolve(new Ie(l,o,a))}let n=[];return i.bufferView!==void 0?n.push(this.getDependency("bufferView",i.bufferView)):n.push(null),i.sparse!==void 0&&(n.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(n).then(function(o){let r=o[0],a=ke[i.type],l=Q[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*a,f=i.byteOffset||0,d=i.bufferView!==void 0?s.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,p,g;if(d&&d!==h){let _=Math.floor(f/d),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,x=t.cache.get(T);x||(p=new l(r,_*d,i.count*d/u),x=new Ci(p,d/u),t.cache.add(T,x)),g=new Pi(x,a,f%d/u,m)}else r===null?p=new l(i.count*a):p=new l(r,f,i.count*a),g=new Ie(p,a,m);if(i.sparse!==void 0){let _=ke.SCALAR,T=Q[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new T(o[1],x,i.sparse.count*_),R=new l(o[2],v,i.sparse.count*a);r!==null&&(g=new Ie(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=w.length;S<C;S++){let X=w[S];if(g.setX(X,R[S*a]),a>=2&&g.setY(X,R[S*a+1]),a>=3&&g.setZ(X,R[S*a+2]),a>=4&&g.setW(X,R[S*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,s=this.options,n=t.textures[e].source,o=t.images[n],r=this.textureLoader;if(o.uri){let a=s.manager.getHandler(o.uri);a!==null&&(r=a)}return this.loadTextureImage(e,n,r)}loadTextureImage(e,t,s){let i=this,n=this.json,o=n.textures[e],r=n.images[t],a=(r.uri||r.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,s).then(function(u){u.flipY=!1,u.name=o.name||r.name||"",u.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(u.name=r.uri);let f=(n.samplers||{})[o.sampler]||{};return u.magFilter=Xt[f.magFilter]||He,u.minFilter=Xt[f.minFilter]||Jt,u.wrapS=Wt[f.wrapS]||ze,u.wrapT=Wt[f.wrapT]||ze,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==es&&u.minFilter!==He,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let s=this,i=this.json,n=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],r=self.URL||self.webkitURL,a=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=s.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)a=s.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return a=r.createObjectURL(d),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(a).then(function(f){return new Promise(function(d,m){let p=d;t.isImageBitmapLoader===!0&&(p=function(g){let _=new jt(g);_.needsUpdate=!0,d(_)}),t.load(re.resolveURL(f,n.path),p,void 0,m)})})}let h=u.then(function(f){return l===!0&&r.revokeObjectURL(a),k(f,o),f.userData.mimeType=o.mimeType||hn(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),f});return this.sourceCache[e]=h,h}assignTexture(e,t,s,i){let n=this;return this.getDependency("texture",s.index).then(function(o){if(!o)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(o=o.clone(),o.channel=s.texCoord),n.extensions[b.KHR_TEXTURE_TRANSFORM]){let r=s.extensions!==void 0?s.extensions[b.KHR_TEXTURE_TRANSFORM]:void 0;if(r){let a=n.associations.get(o);o=n.extensions[b.KHR_TEXTURE_TRANSFORM].extendTexture(o,r),n.associations.set(o,a)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,s=e.material,i=t.attributes.tangent===void 0,n=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let r="PointsMaterial:"+s.uuid,a=this.cache.get(r);a||(a=new qi,Be.prototype.copy.call(a,s),a.color.copy(s.color),a.map=s.map,a.sizeAttenuation=!1,this.cache.add(r,a)),s=a}else if(e.isLine){let r="LineBasicMaterial:"+s.uuid,a=this.cache.get(r);a||(a=new Ii,Be.prototype.copy.call(a,s),a.color.copy(s.color),a.map=s.map,this.cache.add(r,a)),s=a}if(i||n||o){let r="ClonedMaterial:"+s.uuid+":";i&&(r+="derivative-tangents:"),n&&(r+="vertex-colors:"),o&&(r+="flat-shading:");let a=this.cache.get(r);a||(a=s.clone(),n&&(a.vertexColors=!0),o&&(a.flatShading=!0),i&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(r,a),this.associations.set(a,this.associations.get(s))),s=a}e.material=s}getMaterialType(){return $t}loadMaterial(e){let t=this,s=this.json,i=this.extensions,n=s.materials[e],o,r={},a=n.extensions||{},l=[];if(a[b.KHR_MATERIALS_UNLIT]){let h=i[b.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(r,n,t))}else{let h=n.pbrMetallicRoughness||{};if(r.color=new K(1,1,1),r.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;r.color.setRGB(f[0],f[1],f[2],F),r.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(r,"map",h.baseColorTexture,ae)),r.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,r.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(r,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(r,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,r)})))}n.doubleSided===!0&&(r.side=Ai);let u=n.alphaMode||Fe.OPAQUE;if(u===Fe.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,u===Fe.MASK&&(r.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&o!==oe&&(l.push(t.assignTexture(r,"normalMap",n.normalTexture)),r.normalScale=new is(1,1),n.normalTexture.scale!==void 0)){let h=n.normalTexture.scale;r.normalScale.set(h,h)}if(n.occlusionTexture!==void 0&&o!==oe&&(l.push(t.assignTexture(r,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&o!==oe){let h=n.emissiveFactor;r.emissive=new K().setRGB(h[0],h[1],h[2],F)}return n.emissiveTexture!==void 0&&o!==oe&&l.push(t.assignTexture(r,"emissiveMap",n.emissiveTexture,ae)),Promise.all(l).then(function(){let h=new o(r);return n.name&&(h.name=n.name),k(h,n),t.associations.set(h,{materials:e}),n.extensions&&V(i,h,n),h})}createUniqueName(e){let t=Yi.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let s=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,s),t+"_"+s}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,s=this.extensions,i=this.primitiveCache;function n(r){return s[b.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(a){return qt(a,r,t)})}let o=[];for(let r=0,a=e.length;r<a;r++){let l=e[r],u=un(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[b.KHR_DRACO_MESH_COMPRESSION]?f=n(l):f=qt(new Yt,l,t),l.mode===D.TRIANGLE_STRIP?f=f.then(d=>De(d,sn)):l.mode===D.TRIANGLE_FAN&&(f=f.then(d=>De(d,tn))),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,s=this.json,i=this.extensions,n=s.meshes[e],o=n.primitives,r=[];for(let a=0,l=o.length;a<l;a++){let u=o[a].material===void 0?an(this.cache):this.getDependency("material",o[a].material);r.push(u)}return r.push(t.loadGeometries(o)),Promise.all(r).then(async function(a){let l=a.slice(0,a.length-1),u=a[a.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let p=u[d],g=o[d],_,T=l[d];if(g.mode===D.TRIANGLES||g.mode===D.TRIANGLE_STRIP||g.mode===D.TRIANGLE_FAN||g.mode===void 0){let x=n.isSkinnedMesh===!0,v=p.hasAttribute("skinIndex")&&p.hasAttribute("skinWeight");x&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=x&&v?new Qi(p,T):new Hi(p,T),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(g.mode===D.LINES)_=new Bi(p,T);else if(g.mode===D.LINE_STRIP)_=new Di(p,T);else if(g.mode===D.LINE_LOOP)_=new Ni(p,T);else if(g.mode===D.POINTS)_=new Wi(p,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(_.geometry.morphAttributes).length>0&&cn(_,n),_.name=t.createUniqueName(n.name||"mesh_"+e),k(_,n),g.extensions&&V(i,_,g),t.assignFinalMaterial(_),h.push(_)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return n.extensions&&V(i,h[0],n),h[0];let f=new Ne;n.extensions&&V(i,f,n),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,s=this.json.cameras[e],i=s[s.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?t=new Ki(Ui.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):s.type==="orthographic"&&(t=new Gi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),s.name&&(t.name=this.createUniqueName(s.name)),k(t,s),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],s=[];for(let i=0,n=t.joints.length;i<n;i++)s.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",t.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(i){let n=i.pop(),o=i,r=[],a=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){r.push(h);let f=new de;n!==null&&f.fromArray(n.array,l*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zi(r,a)})}loadAnimation(e){let t=this.json,s=this,i=t.animations[e],n=i.name?i.name:"animation_"+e,o=[],r=[],a=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],m=i.samplers[d.sampler],p=d.target,g=p.node,_=i.parameters!==void 0?i.parameters[m.input]:m.input,T=i.parameters!==void 0?i.parameters[m.output]:m.output;p.node!==void 0&&(o.push(this.getDependency("node",g)),r.push(this.getDependency("accessor",_)),a.push(this.getDependency("accessor",T)),l.push(m),u.push(p))}return Promise.all([Promise.all(o),Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],p=h[3],g=h[4],_=[];for(let x=0,v=f.length;x<v;x++){let w=f[x],R=d[x],S=m[x],C=p[x],X=g[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let _e=s._createAnimationTracks(w,R,S,C,X);if(_e)for(let be=0;be<_e.length;be++)_.push(_e[be])}let T=new yi(n,void 0,_);return k(T,i),T})}createNodeMesh(e){let t=this.json,s=this,i=t.nodes[e];return i.mesh===void 0?null:s.getDependency("mesh",i.mesh).then(function(n){let o=s._getNodeRef(s.meshCache,i.mesh,n);return i.weights!==void 0&&o.traverse(function(r){if(r.isMesh)for(let a=0,l=i.weights.length;a<l;a++)r.morphTargetInfluences[a]=i.weights[a]}),o})}loadNode(e){let t=this.json,s=this,i=t.nodes[e],n=s._loadNodeShallow(e),o=[],r=i.children||[];for(let l=0,u=r.length;l<u;l++)o.push(s.getDependency("node",r[l]));let a=i.skin===void 0?Promise.resolve(null):s.getDependency("skin",i.skin);return Promise.all([n,Promise.all(o),a]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,fn)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new G().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,s=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let n=t.nodes[e],o=n.name?i.createUniqueName(n.name):"",r=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return a&&r.push(a),n.camera!==void 0&&r.push(i.getDependency("camera",n.camera).then(function(l){return i._getNodeRef(i.cameraCache,n.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){r.push(l)}),this.nodeCache[e]=Promise.all(r).then(function(l){let u;if(n.isBone===!0?u=new vi:l.length>1?u=new Ne:l.length===1?u=l[0]:u=new ts,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(n.name&&(u.userData.name=n.name,u.name=o),k(u,n),n.extensions&&V(s,u,n),n.matrix!==void 0){let h=new de;h.fromArray(n.matrix),u.applyMatrix4(h)}else n.translation!==void 0&&u.position.fromArray(n.translation),n.rotation!==void 0&&u.quaternion.fromArray(n.rotation),n.scale!==void 0&&u.scale.fromArray(n.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(n.mesh!==void 0&&i.meshCache.refs[n.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,s=this.json.scenes[e],i=this,n=new Ne;s.name&&(n.name=i.createUniqueName(s.name)),k(n,s),s.extensions&&V(t,n,s);let o=s.nodes||[],r=[];for(let a=0,l=o.length;a<l;a++)r.push(i.getDependency("node",o[a]));return Promise.all(r).then(function(a){for(let u=0,h=a.length;u<h;u++){let f=a[u];f.parent!==null?n.add(kt(f)):n.add(f)}let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Be||f instanceof jt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(n),n})}_createAnimationTracks(e,t,s,i,n){let o=[],r=e.name?e.name:e.uuid,a=[];function l(d){d.morphTargetInfluences&&a.push(d.name?d.name:d.uuid)}z[n.path]===z.weights?(l(e),e.isGroup&&e.children.forEach(l)):a.push(r);let u;switch(z[n.path]){case z.weights:u=Ht;break;case z.rotation:u=zt;break;case z.translation:case z.scale:u=Vt;break;default:s.itemSize===1?u=Ht:u=Vt;break}let h=i.interpolation!==void 0?rn[i.interpolation]:Qt,f=this._getArrayFromAccessor(s);for(let d=0,m=a.length;d<m;d++){let p=new u(a[d]+"."+z[n.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let s=dt(t.constructor),i=new Float32Array(t.length);for(let n=0,o=t.length;n<o;n++)i[n]=t[n]*s;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(s){let i=this instanceof zt?ht:me;return new i(this.times,this.values,this.getValueSize()/3,s)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dn(c,e,t){let s=e.attributes,i=new xi;if(s.POSITION!==void 0){let r=t.json.accessors[s.POSITION],a=r.min,l=r.max;if(a!==void 0&&l!==void 0){if(i.set(new G(a[0],a[1],a[2]),new G(l[0],l[1],l[2])),r.normalized){let u=dt(Q[r.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let n=e.targets;if(n!==void 0){let r=new G,a=new G;for(let l=0,u=n.length;l<u;l++){let h=n[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let p=dt(Q[f.componentType]);a.multiplyScalar(p)}r.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(r)}c.boundingBox=i;let o=new Ji;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,c.boundingSphere=o}function qt(c,e,t){let s=e.attributes,i=[];function n(o,r){return t.getDependency("accessor",o).then(function(a){c.setAttribute(r,a)})}for(let o in s){let r=ft[o]||o.toLowerCase();r in c.attributes||i.push(n(s[o],r))}if(e.indices!==void 0&&!c.index){let o=t.getDependency("accessor",e.indices).then(function(r){c.setIndex(r)});i.push(o)}return Ut.workingColorSpace!==F&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ut.workingColorSpace}" not supported.`),k(c,e),dn(c,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ln(c,e.targets,t):c})}import{Triangle as pn,Vector2 as gt,Vector3 as mn}from"../three/index.js";var E=new pn,ge=new mn,os=new gt,rs=new gt,as=new gt,mt=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,s=this.weightAttribute,i=e?e.count/3:t.count/3,n=new Float32Array(i);for(let a=0;a<i;a++){let l=1,u=3*a,h=3*a+1,f=3*a+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),s&&(l=s.getX(u)+s.getX(h)+s.getX(f)),E.a.fromBufferAttribute(t,u),E.b.fromBufferAttribute(t,h),E.c.fromBufferAttribute(t,f),l*=E.getArea(),n[a]=l}let o=new Float32Array(i),r=0;for(let a=0;a<i;a++)r+=n[a],o[a]=r;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,s,i){let n=this._sampleFaceIndex();return this._sampleFace(n,e,t,s,i)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,s=0,i=t.length-1,n=-1;for(;s<=i;){let o=Math.ceil((s+i)/2);if(o===0||t[o-1]<=e&&t[o]>e){n=o;break}else e<t[o]?i=o-1:s=o+1}return n}_sampleFace(e,t,s,i,n){let o=this.randomFunction(),r=this.randomFunction();o+r>1&&(o=1-o,r=1-r);let a=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return a&&(l=a.getX(l),u=a.getX(u),h=a.getX(h)),E.a.fromBufferAttribute(this.positionAttribute,l),E.b.fromBufferAttribute(this.positionAttribute,u),E.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(E.a,o).addScaledVector(E.b,r).addScaledVector(E.c,1-(o+r)),s!==void 0&&(this.normalAttribute!==void 0?(E.a.fromBufferAttribute(this.normalAttribute,l),E.b.fromBufferAttribute(this.normalAttribute,u),E.c.fromBufferAttribute(this.normalAttribute,h),s.set(0,0,0).addScaledVector(E.a,o).addScaledVector(E.b,r).addScaledVector(E.c,1-(o+r)).normalize()):E.getNormal(s)),i!==void 0&&this.colorAttribute!==void 0&&(E.a.fromBufferAttribute(this.colorAttribute,l),E.b.fromBufferAttribute(this.colorAttribute,u),E.c.fromBufferAttribute(this.colorAttribute,h),ge.set(0,0,0).addScaledVector(E.a,o).addScaledVector(E.b,r).addScaledVector(E.c,1-(o+r)),i.r=ge.x,i.g=ge.y,i.b=ge.z),n!==void 0&&this.uvAttribute!==void 0&&(os.fromBufferAttribute(this.uvAttribute,l),rs.fromBufferAttribute(this.uvAttribute,u),as.fromBufferAttribute(this.uvAttribute,h),n.set(0,0).addScaledVector(os,o).addScaledVector(rs,r).addScaledVector(as,1-(o+r))),this}};export{Re as EffectComposer,je as GLTFLoader,mt as MeshSurfaceSampler,ye as OrbitControls,Oe as OutputPass,Ce as RenderPass,Ee as RoomEnvironment,Ae as RoundedBoxGeometry,ce as Sky,se as UnrealBloomPass};
