var eg=Object.defineProperty;var tg=(r,e,t)=>e in r?eg(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Le=(r,e,t)=>tg(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();var Sf="1.3.32";function S0(r,e,t){return Math.max(r,Math.min(e,t))}function ng(r,e,t){return(1-t)*r+t*e}function ig(r,e,t,n){return ng(r,e,1-Math.exp(-t*n))}function Mf(r,e){return(r%e+e)%e}const rg=.05;var sg=class{constructor(){Le(this,"isRunning",!1);Le(this,"value",0);Le(this,"from",0);Le(this,"to",0);Le(this,"currentTime",0);Le(this,"lerp");Le(this,"duration");Le(this,"easing");Le(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=S0(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=ig(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<rg&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=a}};function ag(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var og=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Le(this,"wrapper");Le(this,"content");Le(this,"width",0);Le(this,"height",0);Le(this,"scrollHeight",0);Le(this,"scrollWidth",0);Le(this,"debouncedResize");Le(this,"wrapperResizeObserver");Le(this,"contentResizeObserver");Le(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Le(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Le(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=ag(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},M0=class{constructor(){Le(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const bf=40,lg=.875,cg=new Set(["button","checkbox","image","reset","submit"]);function ug(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&cg.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function hg({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;const s=t*lg;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:bf};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:bf,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}const fg=100/6,gr={passive:!1};function Ef(r,e){return r===1?fg:r===2?e:1}var dg=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Le(this,"element");Le(this,"options");Le(this,"touchStart",{x:0,y:0});Le(this,"lastDelta",{x:0,y:0});Le(this,"window",{width:0,height:0});Le(this,"emitter",new M0);Le(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Le(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Le(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Le(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:t,deltaY:n}=r;const i=Ef(e,this.window.width),s=Ef(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})});Le(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,gr),this.element.addEventListener("touchstart",this.onTouchStart,gr),this.element.addEventListener("touchmove",this.onTouchMove,gr),this.element.addEventListener("touchend",this.onTouchEnd,gr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,gr),this.element.removeEventListener("touchstart",this.onTouchStart,gr),this.element.removeEventListener("touchmove",this.onTouchMove,gr),this.element.removeEventListener("touchend",this.onTouchEnd,gr)}};const wf=r=>Math.min(1,1.001-2**(-10*r)),xa=new WeakMap;var pg=class b0{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:g,virtualScroll:y,overscroll:S=!0,autoRaf:x=!1,anchors:E=!1,autoToggle:b=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:C=M,stopInertiaOnNavigate:A=!1,respectReducedMotion:L=!0,smoothKeyboard:N=!1}={}){Le(this,"_isScrolling",!1);Le(this,"_isStopped",!1);Le(this,"_isLocked",!1);Le(this,"_isManuallyLocked",!1);Le(this,"_preventNextNativeScrollEvent",!1);Le(this,"_resetVelocityTimeout",null);Le(this,"_rafId",null);Le(this,"_isDraggingSelection",!1);Le(this,"_pressedNode",null);Le(this,"nestedInstances",new Set);Le(this,"_nestedSweepFrame",0);Le(this,"_adopter",null);Le(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Le(this,"isTouching");Le(this,"isIos");Le(this,"time",0);Le(this,"userData",{});Le(this,"lastVelocity",0);Le(this,"velocity",0);Le(this,"direction",0);Le(this,"options");Le(this,"targetScroll");Le(this,"animatedScroll");Le(this,"animate",new sg);Le(this,"emitter",new M0);Le(this,"dimensions");Le(this,"virtualScroll");Le(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Le(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Le(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Le(this,"onClick",e=>{const t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=i,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Le(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Le(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Le(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Le(this,"onKeyDown",e=>{var s;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(ug(t[0],e.key))return;const n=(s=this._pressedNode)==null?void 0:s.deref();if(t[0]===document.body&&(n!=null&&n.isConnected)){t=[];for(let a=n;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const i=hg(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Mf(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)});Le(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const a=s.type.includes("touch"),o=s.type.includes("wheel"),l=s.type==="keydown";if(a&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&a&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||u&&!d)return;const f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;const h=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,_=b=>{var v,M,C,A,L,N;return typeof m=="function"&&(m==null?void 0:m(b))||((v=b.hasAttribute)==null?void 0:v.call(b,"data-lenis-prevent"))||f==="vertical"&&((M=b.hasAttribute)==null?void 0:M.call(b,"data-lenis-prevent-vertical"))||f==="horizontal"&&((C=b.hasAttribute)==null?void 0:C.call(b,"data-lenis-prevent-horizontal"))||a&&((A=b.hasAttribute)==null?void 0:A.call(b,"data-lenis-prevent-touch"))||o&&((L=b.hasAttribute)==null?void 0:L.call(b,"data-lenis-prevent-wheel"))||l&&((N=b.hasAttribute)==null?void 0:N.call(b,"data-lenis-prevent-keyboard"))},p=h.find(b=>b instanceof HTMLElement&&(_(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(p){d&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!h.slice(h.indexOf(p)).some(b=>b instanceof HTMLElement&&_(b))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;const g=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,y=!g&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!y){s.cancelable&&s.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let S=i;this.options.gestureOrientation==="both"?S=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(S=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:i)>0||this.animatedScroll===this.limit&&(this._adopter?S:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const x=a&&this.options.syncTouch,E=a&&s.type==="touchend";E&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...x?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Le(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Le(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Sf,window.lenis||(window.lenis={}),window.lenis.version=Sf,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=wf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:h,orientation:f,touchMultiplier:m,wheelMultiplier:_,autoResize:p,prevent:g,virtualScroll:y,overscroll:S,autoRaf:x,anchors:E,autoToggle:b,allowNestedScroll:v,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:L,smoothKeyboard:N},this.dimensions=new og(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new dg(n,{touchMultiplier:m,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),xa.set(this.rootElement,this)}static get(e){return xa.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),xa.get(this.rootElement)===this&&xa.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let h=e,m=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let _=null;if(typeof h=="string"?(_=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),_||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(_=h),_){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?E.left:E.top}const p=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),S=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);h=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(x)?0:x)}}if(typeof h=="number"){if(h+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const _=h-this.animatedScroll;_>this.limit/2?h-=this.limit:_<-this.limit/2&&(h+=this.limit)}}else h=S0(0,h,this.limit);if(h===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=h),typeof o=="number"&&typeof l!="function"?l=wf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(xa.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=(c=window.lenis)==null?void 0:c.horizontal,l=new b0({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,u,d,f,h,m,_;if(i-(s.time??0)>2e3){s.time=Date.now();const v=window.getComputedStyle(e);if(s.computedStyle=v,a=["auto","overlay","scroll"].includes(v.overflowX),o=["auto","overlay","scroll"].includes(v.overflowY),u=["auto"].includes(v.overscrollBehaviorX),d=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;f=e.scrollWidth,h=e.scrollHeight,m=e.clientWidth,_=e.clientHeight,l=f>m,c=h>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=h,s.clientWidth=m,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,f=s.scrollWidth,h=s.scrollHeight,m=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let g,y,S,x,E,b;if(p==="horizontal")g=Math.round(e.scrollLeft),y=f-m,S=t,x=a,E=l,b=u;else if(p==="vertical")g=Math.round(e.scrollTop),y=h-_,S=n,x=o,E=c,b=d;else return!1;return!b&&(g>=y||g<=0)?!0:(S>0?g<y:g>0)&&x&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Mf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Qi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function E0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},to={duration:.5,overwrite:!1,delay:0},Sh,fn,Lt,_i=1e8,bt=1/_i,iu=Math.PI*2,mg=iu/4,gg=0,w0=Math.sqrt,_g=Math.cos,vg=Math.sin,ln=function(e){return typeof e=="string"},Ht=function(e){return typeof e=="function"},ur=function(e){return typeof e=="number"},Mh=function(e){return typeof e>"u"},Hi=function(e){return typeof e=="object"},zn=function(e){return e!==!1},bh=function(){return typeof window<"u"},Lo=function(e){return Ht(e)||ln(e)},T0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bn=Array.isArray,xg=/random\([^)]+\)/g,yg=/,\s*/g,Tf=/(?:-?\.?\d|\.)+/gi,A0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ws=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,sc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,R0=/[+-]=-?[.\d]+/,Sg=/[^,'"\[\]\s]+/gi,Mg=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ut,Li,ru,Eh,ci={},Dl={},C0,P0=function(e){return(Dl=na(e,ci))&&Xn},wh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},no=function(e,t){return!t&&console.warn(e)},L0=function(e,t){return e&&(ci[e]=t)&&Dl&&(Dl[e]=t)||ci},io=function(){return 0},bg={suppressEvents:!0,isStart:!0,kill:!1},gl={suppressEvents:!0,kill:!1},Eg={suppressEvents:!0},Th={},Ir=[],su={},D0,Qn={},ac={},Af=30,_l=[],Ah="",Rh=function(e){var t=e[0],n,i;if(Hi(t)||Ht(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=_l.length;i--&&!_l[i].targetTest(t););n=_l[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new ep(e[i],n)))||e.splice(i,1);return e},as=function(e){return e._gsap||Rh(vi(e))[0]._gsap},N0=function(e,t,n){return(n=e[t])&&Ht(n)?e[t]():Mh(n)&&e.getAttribute&&e.getAttribute(t)||n},kn=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},It=function(e){return Math.round(e*1e7)/1e7||0},$s=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},wg=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Nl=function(){var e=Ir.length,t=Ir.slice(0),n,i;for(su={},Ir.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Ch=function(e){return!!(e._initted||e._startAt||e.add)},I0=function(e,t,n,i){Ir.length&&!fn&&Nl(),e.render(t,n,!!(fn&&t<0&&Ch(e))),Ir.length&&!fn&&Nl()},U0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Sg).length<2?t:ln(e)?e.trim():e},O0=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Tg=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},na=function(e,t){for(var n in t)e[n]=t[n];return e},Rf=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Hi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Il=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ha=function(e){var t=e.parent||Ut,n=e.keyframes?Tg(bn(e.keyframes)):ui;if(zn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ag=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},F0=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Jl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Br=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},os=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Rg=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},au=function(e,t,n,i){return e._startAt&&(fn?e._startAt.revert(gl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Cg=function r(e){return!e||e._ts&&r(e.parent)},Cf=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,t){var n=Math.floor(e=It(e/t));return e&&n===e?n-1:n},Ul=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ql=function(e){return e._end=It(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},jl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=It(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ql(e),n._dirty||os(n,e)),e},B0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Ul(e.rawTime(),t),(!t._dur||bo(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),os(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},Ii=function(e,t,n,i){return t.parent&&Br(t),t._start=It((ur(n)?n:!n&&Ol(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ut?di(e,n,t):e._time)+t._delay),t._end=It(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),F0(e,t,"_first","_last",e._sort?"_start":0),Ol(t)||(e._recent=t),i||B0(e,t),e._ts<0&&jl(e,e._tTime),e},z0=function(e,t){return(ci.ScrollTrigger||wh("scrollTrigger",t))&&ci.ScrollTrigger.create(t,e)},k0=function(e,t,n,i,s){if(Lh(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!fn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&D0!==ni.frame)return Ir.push(e),e._lazy=[s,i],1},Pg=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Ol=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Lg=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&Pg(e)&&!(!e._initted&&Ol(e))||(e._ts<0||e._dp._ts<0)&&!Ol(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=bo(0,e._tDur,t),u=ia(l,o),e._yoyo&&u&1&&(a=1-a),u!==ia(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||fn||i||e._zTime===bt||!t&&e._zTime){if(!e._initted&&k0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&au(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Br(e,1),!n&&!fn&&(ri(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Dg=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ra=function(e,t,n,i){var s=e._repeat,a=It(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:It(a*(s+1)+e._rDelay*s):a,o>0&&!i&&jl(e,e._tTime=e._tDur*o),e.parent&&Ql(e),n||os(e.parent,e),e},Pf=function(e){return e instanceof On?os(e):ra(e,e._dur)},Ng={_start:0,endTime:io,totalDuration:io},di=function r(e,t,n){var i=e.labels,s=e._recent||Ng,a=e.duration()>=_i?s.endTime(!1):e._dur,o,l,c;return ln(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(bn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Ga=function(e,t,n){var i=ur(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=zn(l.vars.inherit)&&l.parent;a.immediateRender=zn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Kt(t[0],a,t[s+1])},Wr=function(e,t){return e||e===0?t(e):t},bo=function(e,t,n){return n<e?e:n>t?t:n},Sn=function(e,t){return!ln(e)||!(t=Mg.exec(e))?"":t[1]},Ig=function(e,t,n){return Wr(n,function(i){return bo(e,t,i)})},ou=[].slice,H0=function(e,t){return e&&Hi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Hi(e[0]))&&!e.nodeType&&e!==Li},Ug=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return ln(i)&&!t||H0(i,1)?(s=n).push.apply(s,vi(i)):n.push(i)})||n},vi=function(e,t,n){return Lt&&!t&&Lt.selector?Lt.selector(e):ln(e)&&!n&&(ru||!sa())?ou.call((t||Eh).querySelectorAll(e),0):bn(e)?Ug(e,n):H0(e)?ou.call(e,0):e?[e]:[]},lu=function(e){return e=vi(e)[0]||no("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vi(t,n.querySelectorAll?n:n===e?no("Invalid scope")||Eh.createElement("div"):e)}},G0=function(e){return e.sort(function(){return .5-Math.random()})},V0=function(e){if(Ht(e))return e;var t=Hi(e)?e:{each:e},n=ls(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return ln(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(f,h,m){var _=(m||t).length,p=a[_],g,y,S,x,E,b,v,M,C;if(!p){if(C=t.grid==="auto"?0:(t.grid||[1,_i])[1],!C){for(v=-_i;v<(v=m[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(p=a[_]=[],g=l?Math.min(C,_)*u-.5:i%C,y=C===_i?0:l?_*d/C-.5:i/C|0,v=0,M=_i,b=0;b<_;b++)S=b%C-g,x=y-(b/C|0),p[b]=E=c?Math.abs(c==="y"?x:S):w0(S*S+x*x),E>v&&(v=E),E<M&&(M=E);i==="random"&&G0(p),p.max=v-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Sn(t.amount||t.each)||0,n=n&&_<0?Yg(n):n}return _=(p[f]-p.min)/p.max||0,It(p.b+(n?n(_):_)*p.v)+p.u}},cu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=It(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ur(n)?0:Sn(n))}},W0=function(e,t){var n=bn(e),i,s;return!n&&Hi(e)&&(i=n=e.radius||_i,e.values?(e=vi(e.values),(s=!ur(e[0]))&&(i*=i)):e=cu(e.increment)),Wr(t,n?Ht(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=_i,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:a,s||u===a||ur(a)?u:u+Sn(a)}:cu(e))},X0=function(e,t,n,i){return Wr(bn(e)?!t:n===!0?!!(n=0):!i,function(){return bn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Og=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},Fg=function(e,t){return function(n){return e(parseFloat(n))+(t||Sn(n))}},Bg=function(e,t,n){return $0(e,t,0,1,n)},q0=function(e,t,n){return Wr(n,function(i){return e[~~t(i)]})},zg=function r(e,t,n){var i=t-e;return bn(e)?q0(e,r(0,e.length),t):Wr(n,function(s){return(i+(s-e)%i)%i+e})},kg=function r(e,t,n){var i=t-e,s=i*2;return bn(e)?q0(e,r(0,e.length-1),t):Wr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},ro=function(e){return e.replace(xg,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(yg);return X0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},$0=function(e,t,n,i,s){var a=t-e,o=i-n;return Wr(s,function(l){return n+((l-e)/a*o||0)})},Hg=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=ln(e),o={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(bn(e)&&!bn(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(m){m*=d;var _=Math.min(f,~~m);return u[_](m-_)},n=t}else i||(e=na(bn(e)?[]:{},e));if(!u){for(l in t)Ph.call(o,e,l,"get",t[l]);s=function(m){return Ih(m,o)||(a?e.p:e)}}}return Wr(n,s)},Lf=function(e,t,n){var i=e.labels,s=_i,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ri=function(e,t,n){var i=e.vars,s=i[t],a=Lt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ir.length&&Nl(),o&&(Lt=o),u=l?s.apply(c,l):s.call(c),Lt=a,u},Ca=function(e){return Br(e),e.scrollTrigger&&e.scrollTrigger.kill(!!fn),e.progress()<1&&ri(e,"onInterrupt"),e},Xs,Y0=[],K0=function(e){if(e)if(e=!e.name&&e.default||e,bh()||e.headless){var t=e.name,n=Ht(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:io,render:Ih,add:Ph,kill:r_,modifier:i_,rawVars:0},a={targetTest:0,get:0,getSetter:Nh,aliases:{},register:0};if(sa(),e!==i){if(Qn[t])return;ui(i,ui(Il(e,s),a)),na(i.prototype,na(s,Il(e,a))),Qn[i.prop=t]=i,e.targetTest&&(_l.push(i),Th[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}L0(t,i),e.register&&e.register(Xn,i,Hn)}else Y0.push(e)},At=255,Pa={aqua:[0,At,At],lime:[0,At,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,At],navy:[0,0,128],white:[At,At,At],olive:[128,128,0],yellow:[At,At,0],orange:[At,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[At,0,0],pink:[At,192,203],cyan:[0,At,At],transparent:[At,At,At,0]},oc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*At+.5|0},Z0=function(e,t,n){var i=e?ur(e)?[e>>16,e>>8&At,e&At]:0:Pa.black,s,a,o,l,c,u,d,f,h,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Pa[e])i=Pa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&At,i&At,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&At,e&At]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(Tf),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=oc(l+1/3,s,a),i[1]=oc(l,s,a),i[2]=oc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(A0),n&&i.length<4&&(i[3]=1),i}else i=e.match(Tf)||Pa.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/At,a=i[1]/At,o=i[2]/At,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},J0=function(e){var t=[],n=[],i=-1;return e.split(Ur).forEach(function(s){var a=s.match(Ws)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Df=function(e,t,n){var i="",s=(e+i).match(Ur),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=Z0(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=J0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Ur,"1").split(Ws),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Ur),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Ur=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Pa)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Gg=/hsl[a]?\(/,Q0=function(e){var t=e.join(" "),n;if(Ur.lastIndex=0,Ur.test(t))return n=Gg.test(t),e[1]=Df(e[1],n),e[0]=Df(e[0],n,J0(e[1])),!0},so,ni=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,f,h,m=function _(p){var g=r()-i,y=p===!0,S,x,E,b;if((g>e||g<0)&&(n+=g-t),i+=g,E=i-n,S=E-a,(S>0||y)&&(b=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=S+(S>=s?0:s-S),x=1),y||(l=c(_)),x)for(h=0;h<o.length;h++)o[h](E,f,b,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){C0&&(!ru&&bh()&&(Li=ru=window,Eh=Li.document||{},ci.gsap=Xn,(Li.gsapVersions||(Li.gsapVersions=[])).push(Xn.version),P0(Dl||Li.GreenSockGlobals||!Li.gsap&&Li||{}),Y0.forEach(K0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},so=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),so=0,c=io},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,g,y){var S=g?function(x,E,b,v){p(x,E,b,v),d.remove(S)}:p;return d.remove(p),o[y?"unshift":"push"](S),sa(),S},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&h>=g&&h--},_listeners:o},d})(),sa=function(){return!so&&ni.wake()},dt={},Vg=/^[\d.\-M][\d.\-,\s]/,Wg=/["']/g,Xg=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(Wg,"").trim():+c,i=l.substr(o+1).trim();return t},qg=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},$g=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Xg(t[1])]:qg(e).split(",").map(U0)):dt._CE&&Vg.test(e)?dt._CE("",e):n},Yg=function(e){return function(t){return 1-e(1-t)}},ls=function(e,t){return e&&(Ht(e)?e:dt[e]||$g(e))||t},Ss=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return kn(e,function(o){dt[o]=ci[o]=s,dt[a=o.toLowerCase()]=n;for(var l in s)dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=dt[o+"."+l]=s[l]}),s},j0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},lc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/iu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*vg((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:j0(o);return s=iu/s,l.config=function(c,u){return r(e,c,u)},l},cc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:j0(n);return i.config=function(s){return r(e,s)},i};kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ss(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;Ss("Elastic",lc("in"),lc("out"),lc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Ss("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Ss("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ss("Circ",function(r){return-(w0(1-r*r)-1)});Ss("Sine",function(r){return r===1?1:-_g(r*mg)+1});Ss("Back",cc("in"),cc("out"),cc());dt.SteppedEase=dt.steps=ci.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-bt;return function(o){return((i*bo(0,a,o)|0)+s)*n}}};to.ease=dt["quad.out"];kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ah+=r+","+r+"Params,"});var ep=function(e,t){this.id=gg++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:N0,this.set=t?t.getSetter:Nh},ao=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ra(this,+t.duration,1,1),this.data=t.data,Lt&&(this._ctx=Lt,Lt.data.push(this)),so||ni.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ra(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(sa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(jl(this,n),!s._dp||s.parent||B0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ii(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),I0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Cf(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Cf(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ia(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ul(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(bo(-Math.abs(this._delay),o,s),i!==!1),Ql(this),Rg(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{sa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==bt,a;if(s)for(this._tTime-=bt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+bt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=It(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ii(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(zn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ul(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Eg);var i=fn;return fn=n,Ch(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),fn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Pf(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Pf(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(di(this,n),zn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,zn(i)),this._dur||(this._zTime=-bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-bt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Ht(n)?n:O0,l=function(){var u=i.then;i.then=null,s&&s(),Ht(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ca(this)},r})();ui(ao.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var On=(function(r){E0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=zn(n.sortChildren),Ut&&Ii(n.parent||Ut,Qi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&z0(Qi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Ga(0,arguments,this),this},t.from=function(i,s,a){return Ga(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Ga(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,Ha(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(i,s,di(this,a),1),this},t.call=function(i,s,a){return Ii(this,Kt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Kt(i,a,di(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,Ha(a).immediateRender=zn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,Ha(o).immediateRender=zn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:It(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,m,_,p,g,y,S,x,E,b,v;if(this!==Ut&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,x=this._start,S=this._ts,g=!S,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(f=It(u%p),u===l?(_=this._repeat,f=c):(E=It(u/p),_=~~E,_&&_===E&&(f=c,_--),f>c&&(f=c)),E=ia(this._tTime,p),!o&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),b&&_&1&&(f=c-f,v=1),_!==E&&!this._lock){var M=b&&E&1,C=M===(b&&_&1);if(_<E&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(v?0:It(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Dg(this,It(o),It(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!E&&(ri(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(h=this._first;h;){if(m=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!g){y=0,m&&(u+=this._zTime=-bt);break}}h=m}else{h=this._last;for(var A=i<0?i:f;h;){if(m=h._prev,(h._act||A<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,a||fn&&Ch(h)),f!==this._time||!this._ts&&!g){y=0,m&&(u+=this._zTime=A?-bt:bt);break}}h=m}}if(y&&!s&&(this.pause(),y.render(f>=o?0:-bt)._zTime=f>=o?1:-1,this._ts))return this._start=x,Ql(this),this.render(i,s,a);this._onUpdate&&!s&&ri(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(x===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Br(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ri(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(ur(s)||(s=di(this,s,i)),!(i instanceof ao)){if(bn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(ln(i))return this.addLabel(i,s);if(Ht(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Ii(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-_i);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Kt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return ln(i)?this.removeLabel(i):Ht(i)?this.killTweensOf(i):(i.parent===this&&Jl(this,i),i===this._recent&&(this._recent=this._last),os(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=It(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=di(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=Kt.delayedCall(0,s||io,a);return o.data="isPause",this._hasPause=1,Ii(this,o,di(this,i))},t.removePause=function(i){var s=this._first;for(i=di(this,i);s;)s._start===i&&s.data==="isPause"&&Br(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Rr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=vi(i),l=this._first,c=ur(s),u;l;)l instanceof Kt?wg(l._targets,o)&&(c?(!Rr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=di(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,m=Kt.to(a,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||bt,onStart:function(){if(a.pause(),!h){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&ra(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,d||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,ui({startAt:{time:di(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Lf(this,di(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Lf(this,di(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=It(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return os(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),os(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=_i,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ii(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=It(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ra(a,a===Ut&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ut._ts&&(I0(Ut,Ul(i,Ut)),D0=ni.frame),ni.frame>=Af){Af+=oi.autoSleep||120;var s=Ut._first;if((!s||!s._ts)&&oi.autoSleep&&ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ni.sleep()}}},e})(ao);ui(On.prototype,{_lock:0,_hasPause:0,_forcing:0});var Kg=function(e,t,n,i,s,a,o){var l=new Hn(this._pt,e,t,0,1,sp,null,s),c=0,u=0,d,f,h,m,_,p,g,y;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=ro(i)),a&&(y=[n,i],a(y,e,t),n=y[0],i=y[1]),f=n.match(sc)||[];d=sc.exec(i);)m=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),m!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?$s(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=sc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(R0.test(i)||g)&&(l.e=0),this._pt=l,l},Ph=function(e,t,n,i,s,a,o,l,c,u){Ht(i)&&(i=i(s||0,e,a));var d=e[t],f=n!=="get"?n:Ht(d)?c?e[t.indexOf("set")||!Ht(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=Ht(d)?c?e_:ip:Dh,m;if(ln(i)&&(~i.indexOf("random(")&&(i=ro(i)),i.charAt(1)==="="&&(m=$s(f,i)+(Sn(f)||0),(m||m===0)&&(i=m))),!u||f!==i||uu)return!isNaN(f*i)&&i!==""?(m=new Hn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?n_:rp,0,h),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&wh(t,i),Kg.call(this,e,t,f,i,h,l||oi.stringFilter,c))},Zg=function(e,t,n,i,s){if(Ht(e)&&(e=Va(e,s,t,n,i)),!Hi(e)||e.style&&e.nodeType||bn(e)||T0(e))return ln(e)?Va(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Va(e[o],s,t,n,i);return a},tp=function(e,t,n,i,s,a){var o,l,c,u;if(Qn[e]&&(o=new Qn[e]).init(s,o.rawVars?t[e]:Zg(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Hn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Xs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Rr,uu,Lh=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,y=g&&g.data==="nested"?g.vars.targets:p,S=e._overwrite==="auto"&&!Sh,x=e.timeline,E=i.easeReverse||d,b,v,M,C,A,L,N,H,D,U,k,O,J;if(x&&(!f||!s)&&(s="none"),e._ease=ls(s,to.ease),e._rEase=E&&(ls(E)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||f&&!i.stagger){if(H=p[0]?as(p[0]).harness:0,O=H&&i[H.prop],b=Il(i,Th),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!h?_.render(-1,!0):_.revert(u&&m?gl:bg),_._lazy=0),a){if(Br(e._startAt=Kt.set(p,ui({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&zn(l),startAt:null,delay:0,onUpdate:c&&function(){return ri(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(fn||!o&&!h)&&e._startAt.revert(gl),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(o=!1),M=ui({overwrite:!1,data:"isFromStart",lazy:o&&!_&&zn(l),immediateRender:o,stagger:0,parent:g},b),O&&(M[H.prop]=O),Br(e._startAt=Kt.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(fn?e._startAt.revert(gl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&zn(l)||l&&!m,v=0;v<p.length;v++){if(A=p[v],N=A._gsap||Rh(p)[v]._gsap,e._ptLookup[v]=U={},su[N.id]&&Ir.length&&Nl(),k=y===p?v:y.indexOf(A),H&&(D=new H).init(A,O||b,e,k,y)!==!1&&(e._pt=C=new Hn(e._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(W){U[W]=C}),D.priority&&(L=1)),!H||O)for(M in b)Qn[M]&&(D=tp(M,b,e,k,A,y))?D.priority&&(L=1):U[M]=C=Ph.call(e,A,M,"get",b[M],k,y,0,i.stringFilter);e._op&&e._op[v]&&e.kill(A,e._op[v]),S&&e._pt&&(Rr=e,Ut.killTweensOf(A,U,e.globalTime(t)),J=!e.parent,Rr=0),e._pt&&l&&(su[N.id]=1)}L&&ap(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,f&&t<=0&&x.render(_i,!0,!0)},Jg=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return uu=1,e.vars[t]="+=0",Lh(e,o),uu=0,l?no(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Gt(n)+Sn(d.e)),d.b&&(d.b=u.s+Sn(d.b))},Qg=function(e,t){var n=e[0]?as(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=na({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},jg=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(bn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Va=function(e,t,n,i,s){return Ht(e)?e.call(t,n,i,s):ln(e)&&~e.indexOf("random(")?ro(e):e},Fl=Ah+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",np={};kn(Fl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return np[r]=1});Fl=Fl.split(",");var Kt=(function(r){E0(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:Ha(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=i.parent||Ut,y=(bn(n)||T0(n)?ur(n[0]):"length"in i)?[n]:vi(n),S,x,E,b,v,M,C,A;if(o._targets=y.length?Rh(y):no("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,m||f||Lo(c)||Lo(u)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(S=o.timeline=new On({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),S.kill(),S.parent=S._dp=Qi(o),S._start=0,f||Lo(c)||Lo(u)){if(b=y.length,C=f&&V0(f),Hi(f))for(v in f)~Fl.indexOf(v)&&(A||(A={}),A[v]=f[v]);for(x=0;x<b;x++)E=Il(i,np),E.stagger=0,L&&(E.easeReverse=L),A&&na(E,A),M=y[x],E.duration=+Va(c,Qi(o),x,M,y),E.delay=(+Va(u,Qi(o),x,M,y)||0)-o._delay,!f&&b===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),S.to(M,E,C?C(x,M,y):0),S._ease=dt.none;S.duration()?c=u=0:o.timeline=0}else if(m){Ha(ui(S.vars.defaults,{ease:"none"})),S._ease=ls(m.ease||i.ease||"none");var N=0,H,D,U;if(bn(m))m.forEach(function(k){return S.to(y,k,">")}),S.duration();else{E={};for(v in m)v==="ease"||v==="easeEach"||jg(v,m[v],E,m.easeEach);for(v in E)for(H=E[v].sort(function(k,O){return k.t-O.t}),N=0,x=0;x<H.length;x++)D=H[x],U={ease:D.e,duration:(D.t-(x?H[x-1].t:0))/100*c},U[v]=D.v,S.to(y,U,N),N+=U.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return h===!0&&!Sh&&(Rr=Qi(o),Ut.killTweensOf(y),Rr=0),Ii(g,Qi(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!m&&o._start===It(g._time)&&zn(d)&&Cg(Qi(o))&&g.data!=="nested")&&(o._tTime=-bt,o.render(Math.max(0,-u)||0)),p&&z0(Qi(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-bt&&!u?l:i<bt?0:i,f,h,m,_,p,g,y,S;if(!c)Lg(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(f=It(d%_),d===l?(m=this._repeat,f=c):(p=It(d/_),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=ia(this._tTime,_),f===o&&!a&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=a=1,this.render(It(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(k0(this,u?i:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=f<o;if(x!==this._inv){var E=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(x?-1:1)/E:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(ri(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;S&&S.render(i<0?i:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&au(this,i,s,a),ri(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&ri(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&au(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Br(this,1),!s&&!(u&&!o)&&(d||o||g)&&(ri(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){so||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Lh(this,c),u=this._ease(c/this._dur),Jg(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(jl(this,0),this.parent||F0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ca(this):this.scrollTrigger&&this.scrollTrigger.kill(!!fn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Rr&&Rr.vars.overwrite!==!0)._first||Ca(this),this.parent&&a!==this.timeline.totalDuration()&&ra(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?vi(i):o,c=this._ptLookup,u=this._pt,d,f,h,m,_,p,g;if((!s||s==="all")&&Ag(o,l))return s==="all"&&(this._pt=0),Ca(this);for(d=this._op=this._op||[],s!=="all"&&(ln(s)&&(_={},kn(s,function(y){return _[y]=1}),s=_),s=Qg(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],s==="all"?(d[g]=s,m=f,h={}):(h=d[g]=d[g]||{},m=s);for(_ in m)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Jl(this,p,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Ca(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Ga(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Ga(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Ut.killTweensOf(i,s,a)},e})(ao);ui(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});kn("staggerTo,staggerFrom,staggerFromTo",function(r){Kt[r]=function(){var e=new On,t=ou.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Dh=function(e,t,n){return e[t]=n},ip=function(e,t,n){return e[t](n)},e_=function(e,t,n,i){return e[t](i.fp,n)},t_=function(e,t,n){return e.setAttribute(t,n)},Nh=function(e,t){return Ht(e[t])?ip:Mh(e[t])&&e.setAttribute?t_:Dh},rp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},n_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},sp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Ih=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},i_=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},r_=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Jl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},s_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},ap=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Hn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||rp,this.d=l||this,this.set=c||Dh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=s_,this.m=n,this.mt=s,this.tween=i},r})();kn(Ah+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Th[r]=1});ci.TweenMax=ci.TweenLite=Kt;ci.TimelineLite=ci.TimelineMax=On;Ut=new On({sortChildren:!1,defaults:to,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Q0;var cs=[],vl={},a_=[],Nf=0,o_=0,uc=function(e){return(vl[e]||a_).map(function(t){return t()})},oo=function(){var e=Date.now(),t=[];e-Nf>2&&(uc("matchMediaInit"),cs.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Li.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),uc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Nf=e,uc("matchMedia"))},op=(function(){function r(t,n){this.selector=n&&lu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=o_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Ht(n)&&(s=i,i=n,n=Ht);var a=this,o=function(){var c=Lt,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=lu(s)),Lt=a,d=i.apply(a,arguments),Ht(d)&&a._r.push(d),Lt=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Ht?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Lt;Lt=null,n(this),Lt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof On?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=cs.length;a--;)cs[a].id===this.id&&cs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(oo):o.removeEventListener("change",oo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),l_=(function(){function r(t){this.contexts=[],this.scope=t,Lt&&Lt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Hi(n)||(n={matches:n});var a=new op(0,s||this.scope),o=a.conditions={},l,c,u;Lt&&!a.selector&&(a.selector=Lt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Li.matchMedia(n[c]),l&&(cs.indexOf(a)<0&&cs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(oo):l.addEventListener("change",oo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Bl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return K0(i)})},timeline:function(e){return new On(e)},getTweensOf:function(e,t){return Ut.getTweensOf(e,t)},getProperty:function(e,t,n,i){ln(e)&&(e=vi(e)[0]);var s=as(e||{}).get,a=n?O0:U0;return n==="native"&&(n=""),e&&(t?a((Qn[t]&&Qn[t].get||s)(e,t,n,i)):function(o,l,c){return a((Qn[o]&&Qn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=vi(e),e.length>1){var i=e.map(function(u){return Xn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=Qn[t],o=as(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;Xs._pt=0,d.init(e,n?u+n:u,Xs,0,[e]),d.render(1,d),Xs._pt&&Ih(1,Xs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Xn.to(e,ui((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ut.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ls(e.ease,to.ease)),Rf(to,e||{})},config:function(e){return Rf(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Qn[o]&&!ci[o]&&no(t+" effect requires "+o+" plugin.")}),ac[t]=function(o,l,c){return n(vi(o),ui(l||{},s),c)},a&&(On.prototype[t]=function(o,l,c){return this.add(ac[t](o,Hi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){dt[e]=ls(t)},parseEase:function(e,t){return arguments.length?ls(e,t):dt},getById:function(e){return Ut.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new On(e),i,s;for(n.smoothChildTiming=zn(e.smoothChildTiming),Ut.remove(n),n._dp=0,n._time=n._tTime=Ut._time,i=Ut._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Ii(n,i,i._start-i._delay),i=s;return Ii(Ut,n,0),n},context:function(e,t){return e?new op(e,t):Lt},matchMedia:function(e){return new l_(e)},matchMediaRefresh:function(){return cs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||oo()},addEventListener:function(e,t){var n=vl[e]||(vl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=vl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:zg,wrapYoyo:kg,distribute:V0,random:X0,snap:W0,normalize:Bg,getUnit:Sn,clamp:Ig,splitColor:Z0,toArray:vi,selector:lu,mapRange:$0,pipe:Og,unitize:Fg,interpolate:Hg,shuffle:G0},install:P0,effects:ac,ticker:ni,updateRoot:On.updateRoot,plugins:Qn,globalTimeline:Ut,core:{PropTween:Hn,globals:L0,Tween:Kt,Timeline:On,Animation:ao,getCache:as,_removeLinkedListItem:Jl,reverting:function(){return fn},context:function(e){return e&&Lt&&(Lt.data.push(e),e._ctx=Lt),Lt},suppressOverwrites:function(e){return Sh=e}}};kn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Bl[r]=Kt[r]});ni.add(On.updateRoot);Xs=Bl.to({},{duration:0});var c_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},u_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=c_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},hc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(ln(s)&&(l={},kn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}u_(o,s)}}}},Xn=Bl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)fn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},hc("roundProps",cu),hc("modifiers"),hc("snap",W0))||Bl;Kt.version=On.version=Xn.version="3.15.1";C0=1;bh()&&sa();dt.Power0;dt.Power1;dt.Power2;dt.Power3;dt.Power4;dt.Linear;dt.Quad;dt.Cubic;dt.Quart;dt.Quint;dt.Strong;dt.Elastic;dt.Back;dt.SteppedEase;dt.Bounce;dt.Sine;dt.Expo;dt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var If,Cr,Ys,Uh,is,Uf,Oh,h_=function(){return typeof window<"u"},hr={},es=180/Math.PI,Ks=Math.PI/180,Es=Math.atan2,Of=1e8,Fh=/([A-Z])/g,f_=/(left|right|width|margin|padding|x)/i,d_=/[\s,\(]\S/,Ui={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},hu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},p_=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},m_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},g_=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},__=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},lp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},cp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},v_=function(e,t,n){return e.style[t]=n},x_=function(e,t,n){return e.style.setProperty(t,n)},y_=function(e,t,n){return e._gsap[t]=n},S_=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},M_=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},b_=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Ot="transform",Gn=Ot+"Origin",E_=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in hr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ui[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ji(i,o)}):this.tfm[e]=a.x?a[e]:ji(i,e),e===Gn&&(this.tfm.zOrigin=a.zOrigin);else return Ui.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Ot)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Gn,t,"")),e=Ot}(s||t)&&this.props.push(e,t,s[e])},up=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},w_=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Fh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Oh(),(!s||!s.isStart)&&!n[Ot]&&(up(n),i.zOrigin&&n[Gn]&&(n[Gn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},hp=function(e,t){var n={target:e,props:[],revert:w_,save:E_};return e._gsap||Xn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},fp,fu=function(e,t){var n=Cr.createElementNS?Cr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Cr.createElement(e);return n&&n.style?n:Cr.createElement(e)},si=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Fh,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,aa(t)||t,1)||""},Ff="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,t,n){var i=t||is,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ff[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Ff[a]:"")+e},du=function(){h_()&&window.document&&(If=window,Cr=If.document,Ys=Cr.documentElement,is=fu("div")||{style:{}},fu("div"),Ot=aa(Ot),Gn=Ot+"Origin",is.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",fp=!!aa("perspective"),Oh=Xn.core.reverting,Uh=1)},Bf=function(e){var t=e.ownerSVGElement,n=fu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ys.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ys.removeChild(n),s},zf=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},dp=function(e){var t,n;try{t=e.getBBox()}catch{t=Bf(e),n=1}return t&&(t.width||t.height)||n||(t=Bf(e)),t&&!t.width&&!t.x&&!t.y?{x:+zf(e,["x","cx","x1"])||0,y:+zf(e,["y","cy","y1"])||0,width:0,height:0}:t},pp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&dp(e))},zr=function(e,t){if(t){var n=e.style,i;t in hr&&t!==Gn&&(t=Ot),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Fh,"-$1").toLowerCase())):n.removeAttribute(t)}},Pr=function(e,t,n,i,s,a){var o=new Hn(e._pt,t,n,0,1,a?cp:lp);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},kf={deg:1,rad:1,turn:1},T_={grid:1,flex:1},kr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=is.style,l=f_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",m,_,p,g;if(i===a||!s||kf[i]||kf[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),g=e.getCTM&&pp(e),(h||a==="%")&&(hr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Gt(h?s/m*d:s/100*m);if(o[l?"width":"height"]=d+(f?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Cr||!_.appendChild)&&(_=Cr.body),p=_._gsap,p&&h&&p.width&&l&&p.time===ni.time&&!p.uncache)return Gt(s/p.width*d);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+i,m=e[u],y?e.style[t]=y:zr(e,t)}else(h||a==="%")&&!T_[si(_,"display")]&&(o.position=si(e,"position")),_===e&&(o.position="static"),_.appendChild(is),m=is[u],_.removeChild(is),o.position="absolute";return l&&h&&(p=as(_),p.time=ni.time,p.width=_[u]),Gt(f?m*s/d:m&&s?d/m*s:0)},ji=function(e,t,n,i){var s;return Uh||du(),t in Ui&&t!=="transform"&&(t=Ui[t],~t.indexOf(",")&&(t=t.split(",")[0])),hr[t]&&t!=="transform"?(s=co(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:kl(si(e,Gn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=zl[t]&&zl[t](e,t,n)||si(e,t)||N0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?kr(e,t,s,n)+n:s},A_=function(e,t,n,i){if(!n||n==="none"){var s=aa(t,e,1),a=s&&si(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=si(e,"borderTopColor"))}var o=new Hn(this._pt,e.style,t,0,1,sp),l=0,c=0,u,d,f,h,m,_,p,g,y,S,x,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=si(e,t)||i,_?e.style[t]=_:zr(e,t)),u=[n,i],Q0(u),n=u[0],i=u[1],f=n.match(Ws)||[],E=i.match(Ws)||[],E.length){for(;d=Ws.exec(i);)p=d[0],y=i.substring(l,d.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(_=f[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),p.charAt(1)==="="&&(p=$s(h,p)+x),g=parseFloat(p),S=p.substr((g+"").length),l=Ws.lastIndex-S.length,S||(S=S||oi.units[t]||x,l===i.length&&(i+=S,o.e+=S)),x!==S&&(h=kr(e,t,_,S)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:h,c:g-h,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?cp:lp;return R0.test(i)&&(o.e=0),this._pt=o,o},Hf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},R_=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Hf[n]||n,t[1]=Hf[i]||i,t.join(" ")},C_=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],hr[o]&&(l=1,o=o==="transformOrigin"?Gn:Ot),zr(n,o);l&&(zr(n,Ot),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",co(n,1),a.uncache=1,up(i)))}},zl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Hn(e._pt,t,n,0,0,C_);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},lo=[1,0,0,1,0,0],mp={},gp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Gf=function(e){var t=si(e,Ot);return gp(t)?lo:t.substr(7).match(A0).map(Gt)},Bh=function(e,t){var n=e._gsap||as(e),i=e.style,s=Gf(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?lo:s):(s===lo&&!e.offsetParent&&e!==Ys&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ys.appendChild(e)),s=Gf(e),l?i.display=l:zr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ys.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},pu=function(e,t,n,i,s,a){var o=e._gsap,l=s||Bh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],m=l[1],_=l[2],p=l[3],g=l[4],y=l[5],S=t.split(" "),x=parseFloat(S[0])||0,E=parseFloat(S[1])||0,b,v,M,C;n?l!==lo&&(v=h*p-m*_)&&(M=x*(p/v)+E*(-_/v)+(_*y-p*g)/v,C=x*(-m/v)+E*(h/v)-(h*y-m*g)/v,x=M,E=C):(b=dp(e),x=b.x+(~S[0].indexOf("%")?x/100*b.width:x),E=b.y+(~(S[1]||S[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&o.smooth?(g=x-c,y=E-u,o.xOffset=d+(g*h+y*_)-g,o.yOffset=f+(g*m+y*p)-y):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Gn]="0px 0px",a&&(Pr(a,o,"xOrigin",c,x),Pr(a,o,"yOrigin",u,E),Pr(a,o,"xOffset",d,o.xOffset),Pr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},co=function(e,t){var n=e._gsap||new ep(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=si(e,Gn)||"0",u,d,f,h,m,_,p,g,y,S,x,E,b,v,M,C,A,L,N,H,D,U,k,O,J,W,P,Q,be,Ne,Y,le;return u=d=f=_=p=g=y=S=x=0,h=m=1,n.svg=!!(e.getCTM&&pp(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ot]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ot]!=="none"?l[Ot]:"")),i.scale=i.rotate=i.translate="none"),v=Bh(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),pu(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,v)),E=n.xOrigin||0,b=n.yOrigin||0,v!==lo&&(L=v[0],N=v[1],H=v[2],D=v[3],u=U=v[4],d=k=v[5],v.length===6?(h=Math.sqrt(L*L+N*N),m=Math.sqrt(D*D+H*H),_=L||N?Es(N,L)*es:0,y=H||D?Es(H,D)*es+_:0,y&&(m*=Math.abs(Math.cos(y*Ks))),n.svg&&(u-=E-(E*L+b*H),d-=b-(E*N+b*D))):(le=v[6],Ne=v[7],P=v[8],Q=v[9],be=v[10],Y=v[11],u=v[12],d=v[13],f=v[14],M=Es(le,be),p=M*es,M&&(C=Math.cos(-M),A=Math.sin(-M),O=U*C+P*A,J=k*C+Q*A,W=le*C+be*A,P=U*-A+P*C,Q=k*-A+Q*C,be=le*-A+be*C,Y=Ne*-A+Y*C,U=O,k=J,le=W),M=Es(-H,be),g=M*es,M&&(C=Math.cos(-M),A=Math.sin(-M),O=L*C-P*A,J=N*C-Q*A,W=H*C-be*A,Y=D*A+Y*C,L=O,N=J,H=W),M=Es(N,L),_=M*es,M&&(C=Math.cos(M),A=Math.sin(M),O=L*C+N*A,J=U*C+k*A,N=N*C-L*A,k=k*C-U*A,L=O,U=J),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),h=Gt(Math.sqrt(L*L+N*N+H*H)),m=Gt(Math.sqrt(k*k+le*le)),M=Es(U,k),y=Math.abs(M)>2e-4?M*es:0,x=Y?1/(Y<0?-Y:Y):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!gp(si(e,Ot)),O&&e.setAttribute("transform",O))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Gt(h),n.scaleY=Gt(m),n.rotation=Gt(_)+o,n.rotationX=Gt(p)+o,n.rotationY=Gt(g)+o,n.skewX=y+o,n.skewY=S+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Gn]=kl(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?L_:fp?_p:P_,n.uncache=0,n},kl=function(e){return(e=e.split(" "))[0]+" "+e[1]},fc=function(e,t,n){var i=Sn(t);return Gt(parseFloat(t)+parseFloat(kr(e,"x",n+"px",i)))+i},P_=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,_p(e,t)},$r="0deg",ya="0px",Yr=") ",_p=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,y=n.target,S=n.zOrigin,x="",E=g==="auto"&&e&&e!==1||g===!0;if(S&&(d!==$r||u!==$r)){var b=parseFloat(u)*Ks,v=Math.sin(b),M=Math.cos(b),C;b=parseFloat(d)*Ks,C=Math.cos(b),a=fc(y,a,v*C*-S),o=fc(y,o,-Math.sin(b)*-S),l=fc(y,l,M*C*-S+S)}p!==ya&&(x+="perspective("+p+Yr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||a!==ya||o!==ya||l!==ya)&&(x+=l!==ya||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Yr),c!==$r&&(x+="rotate("+c+Yr),u!==$r&&(x+="rotateY("+u+Yr),d!==$r&&(x+="rotateX("+d+Yr),(f!==$r||h!==$r)&&(x+="skew("+f+", "+h+Yr),(m!==1||_!==1)&&(x+="scale("+m+", "+_+Yr),y.style[Ot]=x||"translate(0, 0)"},L_=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,y=n.forceCSS,S=parseFloat(a),x=parseFloat(o),E,b,v,M,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ks,c*=Ks,E=Math.cos(l)*d,b=Math.sin(l)*d,v=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Ks,C=Math.tan(c-u),C=Math.sqrt(1+C*C),v*=C,M*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),E*=C,b*=C)),E=Gt(E),b=Gt(b),v=Gt(v),M=Gt(M)):(E=d,M=f,b=v=0),(S&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(S=kr(h,"x",a,"px"),x=kr(h,"y",o,"px")),(m||_||p||g)&&(S=Gt(S+m-(m*E+_*v)+p),x=Gt(x+_-(m*b+_*M)+g)),(i||s)&&(C=h.getBBox(),S=Gt(S+i/100*C.width),x=Gt(x+s/100*C.height)),C="matrix("+E+","+b+","+v+","+M+","+S+","+x+")",h.setAttribute("transform",C),y&&(h.style[Ot]=C)},D_=function(e,t,n,i,s){var a=360,o=ln(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?es:1),c=l-i,u=i+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Of)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Of)%a-~~(c/a)*a)),e._pt=f=new Hn(e._pt,t,n,i,c,p_),f.e=u,f.u="deg",e._props.push(n),f},Vf=function(e,t){for(var n in t)e[n]=t[n];return e},N_=function(e,t,n){var i=Vf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ot]=t,o=co(n,1),zr(n,Ot),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ot],a[Ot]=t,o=co(n,1),a[Ot]=c);for(l in hr)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=Sn(c),m=Sn(u),d=h!==m?kr(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new Hn(e._pt,o,l,d,f-d,hu),e._pt.u=m||0,e._props.push(l));Vf(o,i)};kn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});zl[e>1?"border"+r:r]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(m){return ji(o,m,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(m,_){return h[m]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,h,d)}});var vp={name:"css",register:du,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,m,_,p,g,y,S,x,E,b,v,M,C;Uh||du(),this.styles=this.styles||hp(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Qn[_]&&tp(_,t,n,i,e,s)))){if(h=typeof u,m=zl[_],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ro(u)),m)m(this,e,_,u,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Ur.lastIndex=0,Ur.test(c)||(p=Sn(c),g=Sn(u),g?p!==g&&(c=kr(e,_,c,g)+g):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),M.push(_,0,o[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],ln(c)&&~c.indexOf("random(")&&(c=ro(c)),Sn(c+"")||c==="auto"||(c+=oi.units[_]||Sn(ji(e,_))||""),(c+"").charAt(1)==="="&&(c=ji(e,_))):c=ji(e,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in Ui&&(_==="autoAlpha"&&(f===1&&ji(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),Pr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=Ui[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in hr,S){if(this.styles.save(_),C=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=si(e,"perspective"),A?e.style.perspective=A:zr(e,"perspective")}d=parseFloat(u)}if(x||(E=e._gsap,E.renderTransform&&!t.parseTransform||co(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new Hn(this._pt,o,Ot,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Hn(this._pt,E,"scaleY",E.scaleY,(y?$s(E.scaleY,y+d):d)-E.scaleY||0,hu),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(Gn,0,o[Gn]),u=R_(u),E.svg?pu(e,u,0,b,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Pr(this,E,"zOrigin",E.zOrigin,g),Pr(this,o,_,kl(c),kl(u)));continue}else if(_==="svgOrigin"){pu(e,u,1,b,0,this);continue}else if(_ in mp){D_(this,E,_,f,y?$s(f,y+u):u);continue}else if(_==="smoothOrigin"){Pr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){N_(this,u,e);continue}}else _ in o||(_=aa(_)||_);if(S||(d||d===0)&&(f||f===0)&&!d_.test(u)&&_ in o)p=(c+"").substr((f+"").length),d||(d=0),g=Sn(u)||(_ in oi.units?oi.units[_]:p),p!==g&&(f=kr(e,_,c,g)),this._pt=new Hn(this._pt,S?E:o,_,f,(y?$s(f,y+d):d)-f,!S&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?__:hu),this._pt.u=g||0,S&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=g_):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=m_);else if(_ in o)A_.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,i,s);else if(_!=="parseTransform"){wh(_,u);continue}S||(_ in o?M.push(_,0,o[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),a.push(_)}}v&&ap(this)},render:function(e,t){if(t.tween._time||!Oh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ji,aliases:Ui,getSetter:function(e,t,n){var i=Ui[t];return i&&i.indexOf(",")<0&&(t=i),t in hr&&t!==Gn&&(e._gsap.x||ji(e,"x"))?n&&Uf===n?t==="scale"?S_:y_:(Uf=n||{})&&(t==="scale"?M_:b_):e.style&&!Mh(e.style[t])?v_:~t.indexOf("-")?x_:Nh(e,t)},core:{_removeProperty:zr,_getMatrix:Bh}};Xn.utils.checkPrefix=aa;Xn.core.getStyleSaver=hp;(function(r,e,t,n){var i=kn(r+","+e+","+t,function(s){hr[s]=1});kn(e,function(s){oi.units[s]="deg",mp[s]=1}),Ui[i[13]]=r+","+e,kn(n,function(s){var a=s.split(":");Ui[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Xn.registerPlugin(vp);var oa=Xn.registerPlugin(vp)||Xn;oa.core.Tween;function I_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function U_(r,e,t){return e&&I_(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var un,xl,Fn,Lr,Dr,Zs,xp,ts,Js,yp,ir,Ei,Sp,Mp=function(){return un||typeof window<"u"&&(un=window.gsap)&&un.registerPlugin&&un},bp=1,qs=[],at=[],zi=[],Wa=Date.now,mu=function(e,t){return t},O_=function(){var e=Js.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,at),i.push.apply(i,zi),at=n,zi=i,mu=function(a,o){return t[a](o)}},Or=function(e,t){return~zi.indexOf(e)&&zi[zi.indexOf(e)+1][t]},Xa=function(e){return!!~yp.indexOf(e)},An=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Do="scrollLeft",No="scrollTop",gu=function(){return ir&&ir.isPressed||at.cache++},Hl=function(e,t){var n=function i(s){if(s||s===0){bp&&Fn.history.scrollRestoration!=="manual"&&(Fn.history.scrollRestoration="manual");var a=ir&&ir.isPressed;s=i.v=Math.round(s)||(ir&&ir.iOS?1:0),e(s),i.cacheID=at.cache,a&&mu("ss",s)}else(t||at.cache!==i.cacheID||mu("ref"))&&(i.cacheID=at.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Nn={s:Do,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Hl(function(r){return arguments.length?Fn.scrollTo(r,en.sc()):Fn.pageXOffset||Lr[Do]||Dr[Do]||Zs[Do]||0})},en={s:No,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Hl(function(r){return arguments.length?Fn.scrollTo(Nn.sc(),r):Fn.pageYOffset||Lr[No]||Dr[No]||Zs[No]||0})},Un=function(e,t){return(t&&t._ctx&&t._ctx.selector||un.utils.toArray)(e)[0]||(typeof e=="string"&&un.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},F_=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Hr=function(e,t){var n=t.s,i=t.sc;Xa(e)&&(e=Lr.scrollingElement||Dr);var s=at.indexOf(e),a=i===en.sc?1:2;!~s&&(s=at.push(e)-1),at[s+a]||An(e,"scroll",gu);var o=at[s+a],l=o||(at[s+a]=Hl(Or(e,n),!0)||(Xa(e)?i:Hl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=un.getProperty(e,"scrollBehavior")==="smooth"),l},_u=function(e,t,n){var i=e,s=e,a=Wa(),o=a,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=Wa();_||p-a>l?(s=i,i=m,o=a,a=p):n?i+=m:i=s+(m-s)/(p-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},f=function(m){var _=o,p=s,g=Wa();return(m||m===0)&&m!==i&&u(m),a===o||g-o>c?0:(i+(n?p:-p))/((n?g:a)-_)*1e3};return{update:u,reset:d,getVelocity:f}},Sa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Wf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Ep=function(){Js=un.core.globals().ScrollTrigger,Js&&Js.core&&O_()},wp=function(e){return un=e||Mp(),!xl&&un&&typeof document<"u"&&document.body&&(Fn=window,Lr=document,Dr=Lr.documentElement,Zs=Lr.body,yp=[Fn,Lr,Dr,Zs],un.utils.clamp,Sp=un.core.context||function(){},ts="onpointerenter"in Zs?"pointer":"mouse",xp=Vt.isTouch=Fn.matchMedia&&Fn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Fn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ei=Vt.eventTypes=("ontouchstart"in Dr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Dr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return bp=0},500),xl=1),Js||Ep(),xl};Nn.op=en;at.cache=0;var Vt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){xl||wp(un)||console.warn("Please gsap.registerPlugin(Observer)"),Js||Ep();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,y=n.onDrag,S=n.onPress,x=n.onRelease,E=n.onRight,b=n.onLeft,v=n.onUp,M=n.onDown,C=n.onChangeX,A=n.onChangeY,L=n.onChange,N=n.onToggleX,H=n.onToggleY,D=n.onHover,U=n.onHoverEnd,k=n.onMove,O=n.ignoreCheck,J=n.isNormalizer,W=n.onGestureStart,P=n.onGestureEnd,Q=n.onWheel,be=n.onEnable,Ne=n.onDisable,Y=n.onClick,le=n.scrollSpeed,Me=n.capture,Ae=n.allowClicks,ge=n.lockAxis,Ie=n.onLockAxis;this.target=o=Un(o)||Dr,this.vars=n,h&&(h=un.utils.toArray(h)),i=i||1e-9,s=s||0,m=m||1,le=le||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Fn.getComputedStyle(Zs).lineHeight)||22);var pt,Ue,We,De,j,ce,ue,z=this,de=0,Xe=0,Oe=n.passive||!u&&n.passive!==!1,Ge=Hr(o,Nn),Ze=Hr(o,en),et=Ge(),B=Ze(),it=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ei[0]==="pointerdown",Ye=Xa(o),$e=o.ownerDocument||Lr,pe=[0,0,0],ht=[0,0,0],ze=0,qe=function(){return ze=Wa()},R=function(xe,se){return(z.event=xe)&&h&&F_(xe.target,h)||se&&it&&xe.pointerType!=="touch"||O&&O(xe,se)},w=function(){z._vx.reset(),z._vy.reset(),Ue.pause(),d&&d(z)},X=function(){var xe=z.deltaX=Wf(pe),se=z.deltaY=Wf(ht),ne=Math.abs(xe)>=i,Se=Math.abs(se)>=i;L&&(ne||Se)&&L(z,xe,se,pe,ht),ne&&(E&&z.deltaX>0&&E(z),b&&z.deltaX<0&&b(z),C&&C(z),N&&z.deltaX<0!=de<0&&N(z),de=z.deltaX,pe[0]=pe[1]=pe[2]=0),Se&&(M&&z.deltaY>0&&M(z),v&&z.deltaY<0&&v(z),A&&A(z),H&&z.deltaY<0!=Xe<0&&H(z),Xe=z.deltaY,ht[0]=ht[1]=ht[2]=0),(De||We)&&(k&&k(z),We&&(p&&We===1&&p(z),y&&y(z),We=0),De=!1),ce&&!(ce=!1)&&Ie&&Ie(z),j&&(Q(z),j=!1),pt=0},ae=function(xe,se,ne){pe[ne]+=xe,ht[ne]+=se,z._vx.update(xe),z._vy.update(se),c?pt||(pt=requestAnimationFrame(X)):X()},re=function(xe,se){ge&&!ue&&(z.axis=ue=Math.abs(xe)>Math.abs(se)?"x":"y",ce=!0),ue!=="y"&&(pe[2]+=xe,z._vx.update(xe,!0)),ue!=="x"&&(ht[2]+=se,z._vy.update(se,!0)),c?pt||(pt=requestAnimationFrame(X)):X()},me=function(xe){if(!R(xe,1)){xe=Sa(xe,u);var se=xe.clientX,ne=xe.clientY,Se=se-z.x,ie=ne-z.y,Ce=z.isDragging;z.x=se,z.y=ne,(Ce||(Se||ie)&&(Math.abs(z.startX-se)>=s||Math.abs(z.startY-ne)>=s))&&(We||(We=Ce?2:1),Ce||(z.isDragging=!0),re(Se,ie))}},ye=z.onPress=function(oe){R(oe,1)||oe&&oe.button||(z.axis=ue=null,Ue.pause(),z.isPressed=!0,oe=Sa(oe),de=Xe=0,z.startX=z.x=oe.clientX,z.startY=z.y=oe.clientY,z._vx.reset(),z._vy.reset(),An(J?o:$e,Ei[1],me,Oe,!0),z.deltaX=z.deltaY=0,S&&S(z))},q=z.onRelease=function(oe){if(!R(oe,1)){Tn(J?o:$e,Ei[1],me,!0);var xe=!isNaN(z.y-z.startY),se=z.isDragging,ne=se&&(Math.abs(z.x-z.startX)>3||Math.abs(z.y-z.startY)>3),Se=Sa(oe);!ne&&xe&&(z._vx.reset(),z._vy.reset(),u&&Ae&&un.delayedCall(.08,function(){if(Wa()-ze>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if($e.createEvent){var ie=$e.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,Fn,1,Se.screenX,Se.screenY,Se.clientX,Se.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ie)}}})),z.isDragging=z.isGesturing=z.isPressed=!1,d&&se&&!J&&Ue.restart(!0),We&&X(),g&&se&&g(z),x&&x(z,ne)}},te=function(xe){return xe.touches&&xe.touches.length>1&&(z.isGesturing=!0)&&W(xe,z.isDragging)},fe=function(){return(z.isGesturing=!1)||P(z)},I=function(xe){if(!R(xe)){var se=Ge(),ne=Ze();ae((se-et)*le,(ne-B)*le,1),et=se,B=ne,d&&Ue.restart(!0)}},ee=function(xe){if(!R(xe)){xe=Sa(xe,u),Q&&(j=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?Fn.innerHeight:1)*m;ae(xe.deltaX*se,xe.deltaY*se,0),d&&!J&&Ue.restart(!0)}},Z=function(xe){if(!R(xe)){var se=xe.clientX,ne=xe.clientY,Se=se-z.x,ie=ne-z.y;z.x=se,z.y=ne,De=!0,d&&Ue.restart(!0),(Se||ie)&&re(Se,ie)}},_e=function(xe){z.event=xe,D(z)},he=function(xe){z.event=xe,U(z)},ve=function(xe){return R(xe)||Sa(xe,u)&&Y(z)};Ue=z._dc=un.delayedCall(f||.25,w).pause(),z.deltaX=z.deltaY=0,z._vx=_u(0,50,!0),z._vy=_u(0,50,!0),z.scrollX=Ge,z.scrollY=Ze,z.isDragging=z.isGesturing=z.isPressed=!1,Sp(this),z.enable=function(oe){return z.isEnabled||(An(Ye?$e:o,"scroll",gu),a.indexOf("scroll")>=0&&An(Ye?$e:o,"scroll",I,Oe,Me),a.indexOf("wheel")>=0&&An(o,"wheel",ee,Oe,Me),(a.indexOf("touch")>=0&&xp||a.indexOf("pointer")>=0)&&(An(o,Ei[0],ye,Oe,Me),An($e,Ei[2],q),An($e,Ei[3],q),Ae&&An(o,"click",qe,!0,!0),Y&&An(o,"click",ve),W&&An($e,"gesturestart",te),P&&An($e,"gestureend",fe),D&&An(o,ts+"enter",_e),U&&An(o,ts+"leave",he),k&&An(o,ts+"move",Z)),z.isEnabled=!0,z.isDragging=z.isGesturing=z.isPressed=De=We=!1,z._vx.reset(),z._vy.reset(),et=Ge(),B=Ze(),oe&&oe.type&&ye(oe),be&&be(z)),z},z.disable=function(){z.isEnabled&&(qs.filter(function(oe){return oe!==z&&Xa(oe.target)}).length||Tn(Ye?$e:o,"scroll",gu),z.isPressed&&(z._vx.reset(),z._vy.reset(),Tn(J?o:$e,Ei[1],me,!0)),Tn(Ye?$e:o,"scroll",I,Me),Tn(o,"wheel",ee,Me),Tn(o,Ei[0],ye,Me),Tn($e,Ei[2],q),Tn($e,Ei[3],q),Tn(o,"click",qe,!0),Tn(o,"click",ve),Tn($e,"gesturestart",te),Tn($e,"gestureend",fe),Tn(o,ts+"enter",_e),Tn(o,ts+"leave",he),Tn(o,ts+"move",Z),z.isEnabled=z.isPressed=z.isDragging=!1,Ne&&Ne(z))},z.kill=z.revert=function(){z.disable();var oe=qs.indexOf(z);oe>=0&&qs.splice(oe,1),ir===z&&(ir=0)},qs.push(z),J&&Xa(o)&&(ir=z),z.enable(_)},U_(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Vt.version="3.15.1";Vt.create=function(r){return new Vt(r)};Vt.register=wp;Vt.getAll=function(){return qs.slice()};Vt.getById=function(r){return qs.filter(function(e){return e.vars.id===r})[0]};Mp()&&un.registerPlugin(Vt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,Hs,st,St,ei,yt,zh,Gl,uo,qa,La,Io,xn,ec,vu,Pn,Xf,qf,Gs,Tp,dc,Ap,Cn,xu,Rp,Cp,Er,yu,kh,Qs,Hh,Fr,Su,pc,Uo=1,yn=Date.now,mc=yn(),xi=0,Da=0,$f=function(e,t,n){var i=Jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Yf=function(e,t){return t&&(!Jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},B_=function r(){return Da&&requestAnimationFrame(r)},Kf=function(){return ec=1},Zf=function(){return ec=0},Di=function(e){return e},Na=function(e){return Math.round(e*1e5)/1e5||0},Pp=function(){return typeof window<"u"},Lp=function(){return Fe||Pp()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},ps=function(e){return!!~zh.indexOf(e)},Dp=function(e){return(e==="Height"?Hh:st["inner"+e])||ei["client"+e]||yt["client"+e]},Np=function(e){return Or(e,"getBoundingClientRect")||(ps(e)?function(){return El.width=st.innerWidth,El.height=Hh,El}:function(){return er(e)})},z_=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=Or(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?Dp(s):e["client"+s])||0}},k_=function(e,t){return!t||~zi.indexOf(e)?Np(e):function(){return El}},Oi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Or(e,n))?a()-Np(e)()[s]:ps(e)?(ei[n]||yt[n])-Dp(i):e[n]-e["offset"+i])},Oo=function(e,t){for(var n=0;n<Gs.length;n+=3)(!t||~t.indexOf(Gs[n+1]))&&e(Gs[n],Gs[n+1],Gs[n+2])},Jn=function(e){return typeof e=="string"},Mn=function(e){return typeof e=="function"},Ia=function(e){return typeof e=="number"},ns=function(e){return typeof e=="object"},Ma=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},ws=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Ts=Math.abs,Ip="left",Up="top",Gh="right",Vh="bottom",us="width",hs="height",$a="Right",Ya="Left",Ka="Top",Za="Bottom",Yt="padding",mi="margin",la="Width",Wh="Height",jt="px",gi=function(e){return st.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},H_=function(e){var t=gi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Jf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},er=function(e,t){var n=t&&gi(e)[vu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Vl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Op=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},G_=function(e){return function(t){return Fe.utils.snap(Op(e),t)}},Xh=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},V_=function(e){return function(t,n){return Xh(Op(e))(t,n.direction)}},Fo=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},on=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},an=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Bo=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Qf={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},zo={toggleActions:"play",anticipatePin:0},Wl={top:0,left:0,center:.5,bottom:1,right:1},yl=function(e,t){if(Jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Wl?Wl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ko=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,m=St.createElement("div"),_=ps(n)||Or(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?yt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,S=y?c:u,x="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===en?Gh:Vh)+":"+(a+parseFloat(f))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=y,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=x,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+i.op.d2],Sl(m,0,i,y),m},Sl=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+la]=1,s["border"+o+la]=0,s[n.p]=t+"px",Fe.set(e,s)},rt=[],Mu={},ho,jf=function(){return yn()-xi>34&&(ho||(ho=requestAnimationFrame(or)))},As=function(){(!Cn||!Cn.isPressed||Cn.startX>yt.clientWidth)&&(at.cache++,Cn?ho||(ho=requestAnimationFrame(or)):or(),xi||gs("scrollStart"),xi=yn())},gc=function(){Cp=st.innerWidth,Rp=st.innerHeight},Ua=function(e){at.cache++,(e===!0||!xn&&!Ap&&!St.fullscreenElement&&!St.webkitFullscreenElement&&(!xu||Cp!==st.innerWidth||Math.abs(st.innerHeight-Rp)>st.innerHeight*.25))&&Gl.restart(!0)},ms={},W_=[],Fp=function r(){return an(nt,"scrollEnd",r)||rs(!0)},gs=function(e){return ms[e]&&ms[e].map(function(t){return t()})||W_},Zn=[],Bp=function(e){for(var t=0;t<Zn.length;t+=5)(!e||Zn[t+4]&&Zn[t+4].query===e)&&(Zn[t].style.cssText=Zn[t+1],Zn[t].getBBox&&Zn[t].setAttribute("transform",Zn[t+2]||""),Zn[t+3].uncache=1)},zp=function(){at.cache++,at.forEach(function(e){return Mn(e)&&(e.rec=e())})},qh=function(e,t){var n;for(Pn=0;Pn<rt.length;Pn++)n=rt[Pn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Fr=!0,t&&Bp(t),t||gs("revert")},kp=function(e,t){at.cache++,(t||!Ln)&&at.forEach(function(n){return Mn(n)&&n.cacheID++&&(n.rec=0)}),Jn(e)&&(kh=e,st.history.scrollRestoration!==e&&(st.history.scrollRestoration=e))},Ln,fs=0,ed,X_=function(){if(ed!==fs){var e=ed=fs;requestAnimationFrame(function(){return e===fs&&rs(!0)})}},Hp=function(){yt.appendChild(Qs),Hh=!Cn&&Qs.offsetHeight||st.innerHeight,yt.removeChild(Qs)},td=function(e){return uo(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},rs=function(e,t){if(ei=St.documentElement,yt=St.body,zh=[st,St,ei,yt],xi&&!e&&!Fr){on(nt,"scrollEnd",Fp);return}Hp(),Ln=nt.isRefreshing=!0,Fr||zp();var n=gs("refreshInit");Tp&&nt.sort(),t||qh(),at.forEach(function(i){Mn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),rt.slice(0).forEach(function(i){return i.refresh()}),Fr=!1,rt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Su=1,td(!0),rt.forEach(function(i){var s=Oi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),td(!1),Su=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),at.forEach(function(i){Mn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),kp(kh,1),Gl.pause(),fs++,Ln=2,or(2),rt.forEach(function(i){return Mn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Ln=nt.isRefreshing=!1,gs("refresh")},bu=0,Ml=1,Ja,or=function(e){if(e===2||!Ln&&!Fr){nt.isUpdating=!0,Ja&&Ja.update(0);var t=rt.length,n=yn(),i=n-mc>=50,s=t&&rt[0].scroll();if(Ml=bu>s?-1:1,Ln||(bu=s),i&&(xi&&!ec&&n-xi>200&&(xi=0,gs("scrollEnd")),La=mc,mc=n),Ml<0){for(Pn=t;Pn-- >0;)rt[Pn]&&rt[Pn].update(0,i);Ml=1}else for(Pn=0;Pn<t;Pn++)rt[Pn]&&rt[Pn].update(0,i);nt.isUpdating=!1}ho=0},Eu=[Ip,Up,Vh,Gh,mi+Za,mi+$a,mi+Ka,mi+Ya,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],bl=Eu.concat([us,hs,"boxSizing","max"+la,"max"+Wh,"position",mi,Yt,Yt+Ka,Yt+$a,Yt+Za,Yt+Ya]),q_=function(e,t,n){js(n);var i=e._gsap;if(i.spacerIsNative)js(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},_c=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Eu.length,a=t.style,o=e.style,l;s--;)l=Eu[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Vh]=o[Gh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[us]=Vl(e,Nn)+jt,a[hs]=Vl(e,en)+jt,a[Yt]=o[mi]=o[Up]=o[Ip]="0",js(i),o[us]=o["max"+la]=n[us],o[hs]=o["max"+Wh]=n[hs],o[Yt]=n[Yt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},$_=/([A-Z])/g,js=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace($_,"-$1").toLowerCase())}},Ho=function(e){for(var t=bl.length,n=e.style,i=[],s=0;s<t;s++)i.push(bl[s],n[bl[s]]);return i.t=e,i},Y_=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},El={left:0,top:0},nd=function(e,t,n,i,s,a,o,l,c,u,d,f,h,m){Mn(e)&&(e=e(l)),Jn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?yl("0"+e.substr(3),n):0));var _=h?h.time():0,p,g,y;if(h&&h.seek(0),isNaN(e)||(e=+e),Ia(e))h&&(e=Fe.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&Sl(o,n,i,!0);else{Mn(t)&&(t=t(l));var S=(e||"0").split(" "),x,E,b,v;y=Un(t,l)||yt,x=er(y)||{},(!x||!x.left&&!x.top)&&gi(y).display==="none"&&(v=y.style.display,y.style.display="block",x=er(y),v?y.style.display=v:y.style.removeProperty("display")),E=yl(S[0],x[i.d]),b=yl(S[1]||"0",n),e=x[i.p]-c[i.p]-u+E+s-b,o&&Sl(o,b,i,n-b<20||o._isStart&&b>20),n-=n-b}if(m&&(l[m]=e||-.001,e<0&&(e=0)),a){var M=e+n,C=a._isStart;p="scroll"+i.d2,Sl(a,M,i,C&&M>20||!C&&(d?Math.max(yt[p],ei[p]):a.parentNode[p])<=M+1),d&&(c=er(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+jt))}return h&&y&&(p=er(y),h.seek(f),g=er(y),h._caScrollDist=p[i.p]-g[i.p],e=e/h._caScrollDist*f),h&&h.seek(_),h?e:Math.round(e)},K_=/(webkit|moz|length|cssText|inset)/i,id=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===yt){e._stOrig=s.cssText,o=gi(e);for(a in o)!+a&&!K_.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},Gp=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Go=function(e,t,n){var i={};i[t.p]="+="+n,Fe.set(e,i)},rd=function(e,t){var n=Hr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,m={};c=c||n();var _=Gp(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=m,m[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){at.cache++,a.tween&&or()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Fe.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},on(e,"wheel",n.wheelHandler),nt.isTouch&&on(e,"touchmove",n.wheelHandler),s},nt=(function(){function r(t,n){Hs||r.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),yu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Da){this.update=this.refresh=this.kill=Di;return}n=Jf(Jn(n)||Ia(n)||n.nodeType?{trigger:n}:n,zo);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,y=s.onSnapComplete,S=s.once,x=s.snap,E=s.pinReparent,b=s.pinSpacer,v=s.containerAnimation,M=s.fastScrollEnd,C=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:en,L=!d&&d!==0,N=Un(n.scroller||st),H=Fe.core.getCache(N),D=ps(N),U=("pinType"in n?n.pinType:Or(N,"pinType")||D&&"fixed")==="fixed",k=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=L&&n.toggleActions.split(" "),J="markers"in n?n.markers:zo.markers,W=D?0:parseFloat(gi(N)["border"+A.p2+la])||0,P=this,Q=n.onRefreshInit&&function(){return n.onRefreshInit(P)},be=z_(N,D,A),Ne=k_(N,D),Y=0,le=0,Me=0,Ae=Hr(N,A),ge,Ie,pt,Ue,We,De,j,ce,ue,z,de,Xe,Oe,Ge,Ze,et,B,it,Ye,$e,pe,ht,ze,qe,R,w,X,ae,re,me,ye,q,te,fe,I,ee,Z,_e,he;if(P._startClamp=P._endClamp=!1,P._dir=A,p*=45,P.scroller=N,P.scroll=v?v.time.bind(v):Ae,Ue=Ae(),Fr&&Ae.rec==null&&(Ae.rec=Ue),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(Tp=1,n.refreshPriority===-9999&&(Ja=P)),H.tweenScroll=H.tweenScroll||{top:rd(N,en),left:rd(N,Nn)},P.tweenTo=ge=H.tweenScroll[A.p],P.scrubDuration=function(ne){te=Ia(ne)&&ne,te?q?q.duration(ne):q=Fe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return g&&g(P)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),me=0,l||(l=i.vars.id)),x&&((!ns(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in yt.style&&Fe.set(D?[yt,ei]:N,{scrollBehavior:"auto"}),at.forEach(function(ne){return Mn(ne)&&ne.target===(D?St.scrollingElement||ei:N)&&(ne.smooth=!1)}),pt=Mn(x.snapTo)?x.snapTo:x.snapTo==="labels"?G_(i):x.snapTo==="labelsDirectional"?V_(i):x.directional!==!1?function(ne,Se){return Xh(x.snapTo)(ne,yn()-le<500?0:Se.direction)}:Fe.utils.snap(x.snapTo),fe=x.duration||{min:.1,max:2},fe=ns(fe)?qa(fe.min,fe.max):qa(fe,fe),I=Fe.delayedCall(x.delay||te/2||.1,function(){var ne=Ae(),Se=yn()-le<500,ie=ge.tween;if((Se||Math.abs(P.getVelocity())<10)&&!ie&&!ec&&Y!==ne){var Ce=(ne-De)/Ge,ot=i&&!L?i.totalProgress():Ce,Qe=Se?0:(ot-ye)/(yn()-La)*1e3||0,Ct=Fe.utils.clamp(-Ce,1-Ce,Ts(Qe/2)*Qe/.185),Wt=Ce+(x.inertia===!1?0:Ct),Pt,Et,xt=x,Zt=xt.onStart,wt=xt.onInterrupt,pn=xt.onComplete;if(Pt=pt(Wt,P),Ia(Pt)||(Pt=Wt),Et=Math.max(0,Math.round(De+Pt*Ge)),ne<=j&&ne>=De&&Et!==ne){if(ie&&!ie._initted&&ie.data<=Ts(Et-ne))return;x.inertia===!1&&(Ct=Pt-Ce),ge(Et,{duration:fe(Ts(Math.max(Ts(Wt-ot),Ts(Pt-ot))*.185/Qe/.05||0)),ease:x.ease||"power3",data:Ts(Et-ne),onInterrupt:function(){return I.restart(!0)&&wt&&ws(P,wt)},onComplete:function(){P.update(),Y=Ae(),i&&!L&&(q?q.resetTo("totalProgress",Pt,i._tTime/i._tDur):i.progress(Pt)),me=ye=i&&!L?i.totalProgress():P.progress,y&&y(P),pn&&ws(P,pn)}},ne,Ct*Ge,Et-ne-Ct*Ge),Zt&&ws(P,Zt,ge.tween)}}else P.isActive&&Y!==ne&&I.restart(!0)}).pause()),l&&(Mu[l]=P),f=P.trigger=Un(f||h!==!0&&h),he=f&&f._gsap&&f._gsap.stRevert,he&&(he=he(P)),h=h===!0?f:Un(h),Jn(o)&&(o={targets:f,className:o}),h&&(m===!1||m===mi||(m=!m&&h.parentNode&&h.parentNode.style&&gi(h.parentNode).display==="flex"?!1:Yt),P.pin=h,Ie=Fe.core.getCache(h),Ie.spacer?Ze=Ie.pinState:(b&&(b=Un(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Ie.spacerIsNative=!!b,b&&(Ie.spacerState=Ho(b))),Ie.spacer=it=b||St.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),Ie.pinState=Ze=Ho(h)),n.force3D!==!1&&Fe.set(h,{force3D:!0}),P.spacer=it=Ie.spacer,re=gi(h),qe=re[m+A.os2],$e=Fe.getProperty(h),pe=Fe.quickSetter(h,A.a,jt),_c(h,it,re),B=Ho(h)),J){Xe=ns(J)?Jf(J,Qf):Qf,z=ko("scroller-start",l,N,A,Xe,0),de=ko("scroller-end",l,N,A,Xe,0,z),Ye=z["offset"+A.op.d2];var ve=Un(Or(N,"content")||N);ce=this.markerStart=ko("start",l,ve,A,Xe,Ye,0,v),ue=this.markerEnd=ko("end",l,ve,A,Xe,Ye,0,v),v&&(_e=Fe.quickSetter([ce,ue],A.a,jt)),!U&&!(zi.length&&Or(N,"fixedMarkers")===!0)&&(H_(D?yt:N),Fe.set([z,de],{force3D:!0}),w=Fe.quickSetter(z,A.a,jt),ae=Fe.quickSetter(de,A.a,jt))}if(v){var oe=v.vars.onUpdate,xe=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){P.update(0,0,1),oe&&oe.apply(v,xe||[])})}if(P.previous=function(){return rt[rt.indexOf(P)-1]},P.next=function(){return rt[rt.indexOf(P)+1]},P.revert=function(ne,Se){if(!Se)return P.kill(!0);var ie=ne!==!1||!P.enabled,Ce=xn;ie!==P.isReverted&&(ie&&(ee=Math.max(Ae(),P.scroll.rec||0),Me=P.progress,Z=i&&i.progress()),ce&&[ce,ue,z,de].forEach(function(ot){return ot.style.display=ie?"none":"block"}),ie&&(xn=P,P.update(ie)),h&&(!E||!P.isActive)&&(ie?q_(h,it,Ze):_c(h,it,gi(h),R)),ie||P.update(ie),xn=Ce,P.isReverted=ie)},P.refresh=function(ne,Se,ie,Ce){if(!((xn||!P.enabled)&&!Se)){if(h&&ne&&xi){on(r,"scrollEnd",Fp);return}!Ln&&Q&&Q(P),xn=P,ge.tween&&!ie&&(ge.tween.kill(),ge.tween=0),q&&q.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ot=be(),Qe=Ne(),Ct=v?v.duration():Oi(N,A),Wt=Ge<=.01||!Ge,Pt=0,Et=Ce||0,xt=ns(ie)?ie.end:n.end,Zt=n.endTrigger||f,wt=ns(ie)?ie.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),pn=P.pinnedContainer=n.pinnedContainer&&Un(n.pinnedContainer,P),qn=f&&Math.max(0,rt.indexOf(P))||0,zt=qn,Xt,Jt,$n,bs,Qt,kt,hi,va,Co,pr,T,F,K;for(J&&ns(ie)&&(F=Fe.getProperty(z,A.p),K=Fe.getProperty(de,A.p));zt-- >0;)kt=rt[zt],kt.end||kt.refresh(0,1)||(xn=P),hi=kt.pin,hi&&(hi===f||hi===h||hi===pn)&&!kt.isReverted&&(pr||(pr=[]),pr.unshift(kt),kt.revert(!0,!0)),kt!==rt[zt]&&(qn--,zt--);for(Mn(wt)&&(wt=wt(P)),wt=$f(wt,"start",P),De=nd(wt,f,ot,A,Ae(),ce,z,P,Qe,W,U,Ct,v,P._startClamp&&"_startClamp")||(h?-.001:0),Mn(xt)&&(xt=xt(P)),Jn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(Jn(wt)?wt.split(" ")[0]:"")+xt:(Pt=yl(xt.substr(2),ot),xt=Jn(wt)?wt:(v?Fe.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,De):De)+Pt,Zt=f)),xt=$f(xt,"end",P),j=Math.max(De,nd(xt||(Zt?"100% 0":Ct),Zt,ot,A,Ae()+Pt,ue,de,P,Qe,W,U,Ct,v,P._endClamp&&"_endClamp"))||-.001,Pt=0,zt=qn;zt--;)kt=rt[zt]||{},hi=kt.pin,hi&&kt.start-kt._pinPush<=De&&!v&&kt.end>0&&(Xt=kt.end-(P._startClamp?Math.max(0,kt.start):kt.start),(hi===f&&kt.start-kt._pinPush<De||hi===pn)&&isNaN(wt)&&(Pt+=Xt*(1-kt.progress)),hi===h&&(Et+=Xt));if(De+=Pt,j+=Pt,P._startClamp&&(P._startClamp+=Pt),P._endClamp&&!Ln&&(P._endClamp=j||-.001,j=Math.min(j,Oi(N,A))),Ge=j-De||(De-=.01)&&.001,Wt&&(Me=Fe.utils.clamp(0,1,Fe.utils.normalize(De,j,ee))),P._pinPush=Et,ce&&Pt&&(Xt={},Xt[A.a]="+="+Pt,pn&&(Xt[A.p]="-="+Ae()),Fe.set([ce,ue],Xt)),h&&!(Su&&P.end>=Oi(N,A)))Xt=gi(h),bs=A===en,$n=Ae(),ht=parseFloat($e(A.a))+Et,!Ct&&j>1&&(T=(D?St.scrollingElement||ei:N).style,T={style:T,value:T["overflow"+A.a.toUpperCase()]},D&&gi(yt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+A.a.toUpperCase()]="scroll")),_c(h,it,Xt),B=Ho(h),Jt=er(h,!0),va=U&&Hr(N,bs?Nn:en)(),m?(R=[m+A.os2,Ge+Et+jt],R.t=it,zt=m===Yt?Vl(h,A)+Ge+Et:0,zt&&(R.push(A.d,zt+jt),it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+jt)),js(R),pn&&rt.forEach(function(V){V.pin===pn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),U&&Ae(ee)):(zt=Vl(h,A),zt&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+jt)),U&&(Qt={top:Jt.top+(bs?$n-De:va)+jt,left:Jt.left+(bs?va:$n-De)+jt,boxSizing:"border-box",position:"fixed"},Qt[us]=Qt["max"+la]=Math.ceil(Jt.width)+jt,Qt[hs]=Qt["max"+Wh]=Math.ceil(Jt.height)+jt,Qt[mi]=Qt[mi+Ka]=Qt[mi+$a]=Qt[mi+Za]=Qt[mi+Ya]="0",Qt[Yt]=Xt[Yt],Qt[Yt+Ka]=Xt[Yt+Ka],Qt[Yt+$a]=Xt[Yt+$a],Qt[Yt+Za]=Xt[Yt+Za],Qt[Yt+Ya]=Xt[Yt+Ya],et=Y_(Ze,Qt,E),Ln&&Ae(0)),i?(Co=i._initted,dc(1),i.render(i.duration(),!0,!0),ze=$e(A.a)-ht+Ge+Et,X=Math.abs(Ge-ze)>1,U&&X&&et.splice(et.length-2,2),i.render(0,!0,!0),Co||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),dc(0)):ze=Ge,T&&(T.value?T.style["overflow"+A.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+A.a));else if(f&&Ae()&&!v)for(Jt=f.parentNode;Jt&&Jt!==yt;)Jt._pinOffset&&(De-=Jt._pinOffset,j-=Jt._pinOffset),Jt=Jt.parentNode;pr&&pr.forEach(function(V){return V.revert(!1,!0)}),P.start=De,P.end=j,Ue=We=Ln?ee:Ae(),!v&&!Ln&&!Fr&&(Ue<ee&&Ae(ee),P.scroll.rec=0),P.revert(!1,!0),le=yn(),I&&(Y=-1,I.restart(!0)),xn=0,i&&L&&(i._initted||Z)&&i.progress()!==Z&&i.progress(Z||0,!0).render(i.time(),!0,!0),(Wt||Me!==P.progress||v||_||i&&!i._initted)&&(i&&!L&&(i._initted||Me||i.vars.immediateRender!==!1)&&i.totalProgress(v&&De<-.001&&!Me?Fe.utils.normalize(De,j,0):Me,!0),P.progress=Wt||(Ue-De)/Ge===Me?0:Me),h&&m&&(it._pinOffset=Math.round(P.progress*ze)),q&&q.invalidate(),isNaN(F)||(F-=Fe.getProperty(z,A.p),K-=Fe.getProperty(de,A.p),Go(z,A,F),Go(ce,A,F-(Ce||0)),Go(de,A,K),Go(ue,A,K-(Ce||0))),Wt&&!Ln&&P.update(),u&&!Ln&&!Oe&&(Oe=!0,u(P),Oe=!1)}},P.getVelocity=function(){return(Ae()-We)/(yn()-La)*1e3||0},P.endAnimation=function(){Ma(P.callbackAnimation),i&&(q?q.progress(1):i.paused()?L||Ma(i,P.direction<0,1):Ma(i,i.reversed()))},P.labelToScroll=function(ne){return i&&i.labels&&(De||P.refresh()||De)+i.labels[ne]/i.duration()*Ge||0},P.getTrailing=function(ne){var Se=rt.indexOf(P),ie=P.direction>0?rt.slice(0,Se).reverse():rt.slice(Se+1);return(Jn(ne)?ie.filter(function(Ce){return Ce.vars.preventOverlaps===ne}):ie).filter(function(Ce){return P.direction>0?Ce.end<=De:Ce.start>=j})},P.update=function(ne,Se,ie){if(!(v&&!ie&&!ne)){var Ce=Ln===!0?ee:P.scroll(),ot=ne?0:(Ce-De)/Ge,Qe=ot<0?0:ot>1?1:ot||0,Ct=P.progress,Wt,Pt,Et,xt,Zt,wt,pn,qn;if(Se&&(We=Ue,Ue=v?Ae():Ce,x&&(ye=me,me=i&&!L?i.totalProgress():Qe)),p&&h&&!xn&&!Uo&&xi&&(!Qe&&De<Ce+(Ce-We)/(yn()-La)*p?Qe=1e-4:Qe===1&&j>Ce+(Ce-We)/(yn()-La)*p&&(Qe=.9999)),Qe!==Ct&&P.enabled){if(Wt=P.isActive=!!Qe&&Qe<1,Pt=!!Ct&&Ct<1,wt=Wt!==Pt,Zt=wt||!!Qe!=!!Ct,P.direction=Qe>Ct?1:-1,P.progress=Qe,Zt&&!xn&&(Et=Qe&&!Ct?0:Qe===1?1:Ct===1?2:3,L&&(xt=!wt&&O[Et+1]!=="none"&&O[Et+1]||O[Et],qn=i&&(xt==="complete"||xt==="reset"||xt in i))),C&&(wt||qn)&&(qn||d||!i)&&(Mn(C)?C(P):P.getTrailing(C).forEach(function($n){return $n.endAnimation()})),L||(q&&!xn&&!Uo?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",Qe,i._tTime/i._tDur):(q.vars.totalProgress=Qe,q.invalidate().restart())):i&&i.totalProgress(Qe,!!(xn&&(le||ne)))),h){if(ne&&m&&(it.style[m+A.os2]=qe),!U)pe(Na(ht+ze*Qe));else if(Zt){if(pn=!ne&&Qe>Ct&&j+1>Ce&&Ce+1>=Oi(N,A),E)if(!ne&&(Wt||pn)){var zt=er(h,!0),Xt=Ce-De;id(h,yt,zt.top+(A===en?Xt:0)+jt,zt.left+(A===en?0:Xt)+jt)}else id(h,it);js(Wt||pn?et:B),X&&Qe<1&&Wt||pe(ht+(Qe===1&&!pn?ze:0))}}x&&!ge.tween&&!xn&&!Uo&&I.restart(!0),o&&(wt||S&&Qe&&(Qe<1||!pc))&&uo(o.targets).forEach(function($n){return $n.classList[Wt||S?"add":"remove"](o.className)}),a&&!L&&!ne&&a(P),Zt&&!xn?(L&&(qn&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),a&&a(P)),(wt||!pc)&&(c&&wt&&ws(P,c),k[Et]&&ws(P,k[Et]),S&&(Qe===1?P.kill(!1,1):k[Et]=0),wt||(Et=Qe===1?1:3,k[Et]&&ws(P,k[Et]))),M&&!Wt&&Math.abs(P.getVelocity())>(Ia(M)?M:2500)&&(Ma(P.callbackAnimation),q?q.progress(1):Ma(i,xt==="reverse"?1:!Qe,1))):L&&a&&!xn&&a(P)}if(ae){var Jt=v?Ce/v.duration()*(v._caScrollDist||0):Ce;w(Jt+(z._isFlipped?1:0)),ae(Jt)}_e&&_e(-Ce/v.duration()*(v._caScrollDist||0))}},P.enable=function(ne,Se){P.enabled||(P.enabled=!0,on(N,"resize",Ua),D||on(N,"scroll",As),Q&&on(r,"refreshInit",Q),ne!==!1&&(P.progress=Me=0,Ue=We=Y=Ae()),Se!==!1&&P.refresh())},P.getTween=function(ne){return ne&&ge?ge.tween:q},P.setPositions=function(ne,Se,ie,Ce){if(v){var ot=v.scrollTrigger,Qe=v.duration(),Ct=ot.end-ot.start;ne=ot.start+Ct*ne/Qe,Se=ot.start+Ct*Se/Qe}P.refresh(!1,!1,{start:Yf(ne,ie&&!!P._startClamp),end:Yf(Se,ie&&!!P._endClamp)},Ce),P.update()},P.adjustPinSpacing=function(ne){if(R&&ne){var Se=R.indexOf(A.d)+1;R[Se]=parseFloat(R[Se])+ne+jt,R[1]=parseFloat(R[1])+ne+jt,js(R)}},P.disable=function(ne,Se){if(ne!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,Se||q&&q.pause(),ee=0,Ie&&(Ie.uncache=1),Q&&an(r,"refreshInit",Q),I&&(I.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!D)){for(var ie=rt.length;ie--;)if(rt[ie].scroller===N&&rt[ie]!==P)return;an(N,"resize",Ua),D||an(N,"scroll",As)}},P.kill=function(ne,Se){P.disable(ne,Se),q&&!Se&&q.kill(),l&&delete Mu[l];var ie=rt.indexOf(P);ie>=0&&rt.splice(ie,1),ie===Pn&&Ml>0&&Pn--,ie=0,rt.forEach(function(Ce){return Ce.scroller===P.scroller&&(ie=1)}),ie||Ln||Fr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,ne&&i.revert({kill:!1}),Se||i.kill()),ce&&[ce,ue,z,de].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Ja===P&&(Ja=0),h&&(Ie&&(Ie.uncache=1),ie=0,rt.forEach(function(Ce){return Ce.pin===h&&ie++}),ie||(Ie.spacer=0)),n.onKill&&n.onKill(P)},rt.push(P),P.enable(!1,!1),he&&he(P),i&&i.add&&!Ge){var se=P.update;P.update=function(){P.update=se,at.cache++,De||j||P.refresh()},Fe.delayedCall(.01,P.update),Ge=.01,De=j=0}else P.refresh();h&&X_()},r.register=function(n){return Hs||(Fe=n||Lp(),Pp()&&window.document&&r.enable(),Hs=Da),Hs},r.defaults=function(n){if(n)for(var i in n)zo[i]=n[i];return zo},r.disable=function(n,i){Da=0,rt.forEach(function(a){return a[i?"kill":"disable"](n)}),an(st,"wheel",As),an(St,"scroll",As),clearInterval(Io),an(St,"touchcancel",Di),an(yt,"touchstart",Di),Fo(an,St,"pointerdown,touchstart,mousedown",Kf),Fo(an,St,"pointerup,touchend,mouseup",Zf),Gl.kill(),Oo(an);for(var s=0;s<at.length;s+=3)Bo(an,at[s],at[s+1]),Bo(an,at[s],at[s+2])},r.enable=function(){if(st=window,St=document,ei=St.documentElement,yt=St.body,Fe){if(uo=Fe.utils.toArray,qa=Fe.utils.clamp,yu=Fe.core.context||Di,dc=Fe.core.suppressOverwrites||Di,kh=st.history.scrollRestoration||"auto",bu=st.pageYOffset||0,Fe.core.globals("ScrollTrigger",r),yt){Da=1,Qs=document.createElement("div"),Qs.style.height="100vh",Qs.style.position="absolute",Hp(),B_(),Vt.register(Fe),r.isTouch=Vt.isTouch,Er=Vt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),xu=Vt.isTouch===1,on(st,"wheel",As),zh=[st,St,ei,yt],Fe.matchMedia?(r.matchMedia=function(u){var d=Fe.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Fe.addEventListener("matchMediaInit",function(){zp(),qh()}),Fe.addEventListener("matchMediaRevert",function(){return Bp()}),Fe.addEventListener("matchMedia",function(){rs(0,1),gs("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return gc(),gc})):console.warn("Requires GSAP 3.11.0 or later"),gc(),on(St,"scroll",As);var n=yt.hasAttribute("style"),i=yt.style,s=i.borderTopStyle,a=Fe.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=er(yt),en.m=Math.round(o.top+en.sc())||0,Nn.m=Math.round(o.left+Nn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(yt.setAttribute("style",""),yt.removeAttribute("style")),Io=setInterval(jf,250),Fe.delayedCall(.5,function(){return Uo=0}),on(St,"touchcancel",Di),on(yt,"touchstart",Di),Fo(on,St,"pointerdown,touchstart,mousedown",Kf),Fo(on,St,"pointerup,touchend,mouseup",Zf),vu=Fe.utils.checkPrefix("transform"),bl.push(vu),Hs=yn(),Gl=Fe.delayedCall(.2,rs).pause(),Gs=[St,"visibilitychange",function(){var u=st.innerWidth,d=st.innerHeight;St.hidden?(Xf=u,qf=d):(Xf!==u||qf!==d)&&Ua()},St,"DOMContentLoaded",rs,st,"load",rs,st,"resize",Ua],Oo(on),rt.forEach(function(u){return u.enable(0,1)}),l=0;l<at.length;l+=3)Bo(an,at[l],at[l+1]),Bo(an,at[l],at[l+2])}else if(St){var c=function u(){r.enable(),St.removeEventListener("DOMContentLoaded",u)};St.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(pc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Io)||(Io=i)&&setInterval(jf,i),"ignoreMobileResize"in n&&(xu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Oo(an)||Oo(on,n.autoRefreshEvents||"none"),Ap=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Un(n),a=at.indexOf(s),o=ps(s);~a&&at.splice(a,o?6:2),i&&(o?zi.unshift(st,i,yt,i,ei,i):zi.unshift(s,i))},r.clearMatchMedia=function(n){rt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(Jn(n)?Un(n):n).getBoundingClientRect(),o=a[s?us:hs]*i||0;return s?a.right-o>0&&a.left+o<st.innerWidth:a.bottom-o>0&&a.top+o<st.innerHeight},r.positionInViewport=function(n,i,s){Jn(n)&&(n=Un(n));var a=n.getBoundingClientRect(),o=a[s?us:hs],l=i==null?o/2:i in Wl?Wl[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/st.innerWidth:(a.top+l)/st.innerHeight},r.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ms.killAll||[];ms={},i.forEach(function(s){return s()})}},r})();nt.version="3.15.1";nt.saveStyles=function(r){return r?uo(r).forEach(function(e){if(e&&e.style){var t=Zn.indexOf(e);t>=0&&Zn.splice(t,5),Zn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),yu())}}):Zn};nt.revert=function(r,e){return qh(!r,e)};nt.create=function(r,e){return new nt(r,e)};nt.refresh=function(r){return r?Ua(!0):(Hs||nt.register())&&rs(!0)};nt.update=function(r){return++at.cache&&or(r===!0?2:0)};nt.clearScrollMemory=kp;nt.maxScroll=function(r,e){return Oi(r,e?Nn:en)};nt.getScrollFunc=function(r,e){return Hr(Un(r),e?Nn:en)};nt.getById=function(r){return Mu[r]};nt.getAll=function(){return rt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};nt.isScrolling=function(){return!!xi};nt.snapDirectional=Xh;nt.addEventListener=function(r,e){var t=ms[r]||(ms[r]=[]);~t.indexOf(e)||t.push(e)};nt.removeEventListener=function(r,e){var t=ms[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};nt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Fe.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(m){d.length||h.restart(!0),d.push(m.trigger),f.push(m),s<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Mn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Mn(s)&&(s=s(),on(nt,"refresh",function(){return s=e.batchMax()})),uo(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(nt.create(c))}),t};var sd=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},vc=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Vt.isTouch?" pinch-zoom":""):"none",e===ei&&r(yt,t)},Vo={auto:1,scroll:1},Z_=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Fe.core.getCache(s),o=yn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==yt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Vo[(l=gi(s)).overflowY]||Vo[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!ps(s)&&(Vo[(l=gi(s)).overflowY]||Vo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Vp=function(e,t,n,i){return Vt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Z_,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&on(St,Vt.eventTypes[0],od,!1,!0)},onDisable:function(){return an(St,Vt.eventTypes[0],od,!0)}})},J_=/(input|label|select|textarea)/i,ad,od=function(e){var t=J_.test(e.target.tagName);(t||ad)&&(e._gsapAllow=!0,ad=t)},Q_=function(e){ns(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Un(e.target)||ei,u=Fe.core.globals().ScrollSmoother,d=u&&u.get(),f=Er&&(e.content&&Un(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=Hr(c,en),m=Hr(c,Nn),_=1,p=(Vt.isTouch&&st.visualViewport?st.visualViewport.scale*st.visualViewport.width:st.outerWidth)/st.innerWidth,g=0,y=Mn(i)?function(){return i(o)}:function(){return i||2.8},S,x,E=Vp(c,e.type,!0,s),b=function(){return x=!1},v=Di,M=Di,C=function(){l=Oi(c,en),M=qa(Er?1:0,l),n&&(v=qa(0,Oi(c,Nn))),S=fs},A=function(){f._gsap.y=Na(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(x){requestAnimationFrame(b);var J=Na(o.deltaY/2),W=M(h.v-J);if(f&&W!==h.v+h.offset){h.offset=W-h.v;var P=Na((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",h.cacheID=at.cache,or()}return!0}h.offset&&A(),x=!0},N,H,D,U,k=function(){C(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Fe.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return Er&&O.type==="touchmove"&&L()||_>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){x=!1;var O=_;_=Na((st.visualViewport&&st.visualViewport.scale||1)/p),N.pause(),O!==_&&vc(c,_>1.01?!0:n?!1:"x"),H=m(),D=h(),C(),S=fs},e.onRelease=e.onGestureStart=function(O,J){if(h.offset&&A(),!J)U.restart(!0);else{at.cache++;var W=y(),P,Q;n&&(P=m(),Q=P+W*.05*-O.velocityX/.227,W*=sd(m,P,Q,Oi(c,Nn)),N.vars.scrollX=v(Q)),P=h(),Q=P+W*.05*-O.velocityY/.227,W*=sd(h,P,Q,Oi(c,en)),N.vars.scrollY=M(Q),N.invalidate().duration(W).play(.01),(Er&&N.vars.scrollY>=l||P>=l-1)&&Fe.to({},{onUpdate:k,duration:W})}a&&a(O)},e.onWheel=function(){N._ts&&N.pause(),yn()-g>1e3&&(S=0,g=yn())},e.onChange=function(O,J,W,P,Q){if(fs!==S&&C(),J&&n&&m(v(P[2]===J?H+(O.startX-O.x):m()+J-P[1])),W){h.offset&&A();var be=Q[2]===W,Ne=be?D+O.startY-O.y:h()+W-Q[1],Y=M(Ne);be&&Ne!==Y&&(D+=Y-Ne),h(Y)}(W||J)&&or()},e.onEnable=function(){vc(c,n?!1:"x"),nt.addEventListener("refresh",k),on(st,"resize",k),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){vc(c,!0),an(st,"resize",k),nt.removeEventListener("refresh",k),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new Vt(e),o.iOS=Er,Er&&!h()&&h(1),Er&&Fe.ticker.add(Di),U=o._dc,N=Fe.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Gp(h,h(),function(){return N.pause()})},onUpdate:or,onComplete:U.vars.onComplete}),o};nt.sort=function(r){if(Mn(r))return rt.sort(r);var e=st.pageYOffset||0;return nt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+st.innerHeight}),rt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};nt.observe=function(r){return new Vt(r)};nt.normalizeScroll=function(r){if(typeof r>"u")return Cn;if(r===!0&&Cn)return Cn.enable();if(r===!1){Cn&&Cn.kill(),Cn=r;return}var e=r instanceof Vt?r:Q_(r);return Cn&&Cn.target===e.target&&Cn.kill(),ps(e.target)&&(Cn=e),e};nt.core={_getVelocityProp:_u,_inputObserver:Vp,_scrollers:at,_proxies:zi,bridge:{ss:function(){xi||gs("scrollStart"),xi=yn()},ref:function(){return xn}}};Lp()&&Fe.registerPlugin(nt);const j_={"al-amal":{pack:[{src:"/dina-sallam/media/pieces/al-amal-1.webp",size:[1086,1448]},{src:"/dina-sallam/media/pieces/al-amal-2.webp",size:[1199,1312]}],worn:[{src:"/dina-sallam/media/worn/al-amal-3.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-7.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-12.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-14.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-22.webp",size:[1067,1600]}]},"al-elham":{pack:[{src:"/dina-sallam/media/pieces/al-elham-1.webp",size:[1199,1312]}],worn:[{src:"/dina-sallam/media/worn/al-elham-19.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-elham-28.webp",size:[1067,1600]}]},"al-sondos":{pack:[{src:"/dina-sallam/media/pieces/al-sondos-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-sondos-11.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-sondos-26.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-sondos-31.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-sondos-38.webp",size:[1067,1600]}]},"al-amina":{pack:[{src:"/dina-sallam/media/pieces/al-amina-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-amina-20.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amina-29.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amina-36.webp",size:[1067,1600]}]},"al-safeya":{pack:[{src:"/dina-sallam/media/pieces/al-safeya-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-safeya-4.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-safeya-6.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-safeya-21.webp",size:[1067,1600]}]},"al-mona":{pack:[{src:"/dina-sallam/media/pieces/al-mona-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-mona-1.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-mona-17.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-mona-27.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-mona-33.webp",size:[1200,1600]}]},"al-amarna":{pack:[{src:"/dina-sallam/media/pieces/al-amarna-1.webp",size:[1024,1536]}],worn:[{src:"/dina-sallam/media/worn/al-amarna-2.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-13.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-16.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-18.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-23.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-25.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-amarna-37.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-39.webp",size:[1067,1600]}]},"al-hala":{pack:[{src:"/dina-sallam/media/pieces/al-hala-1.webp",size:[1200,1800]},{src:"/dina-sallam/media/pieces/al-hala-2.webp",size:[1200,1800]},{src:"/dina-sallam/media/pieces/al-hala-3.webp",size:[1200,1800]}],worn:[{src:"/dina-sallam/media/worn/al-hala-10.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-15.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-30.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-32.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-hala-34.webp",size:[1067,1600]}]}},Ar={concept:["Every place holds untold tales, shaped by the beings that inhabit it, the spaces they occupy, and the lives they lead.","We explore the relationship between beings and their contexts, uncovering stories hidden within architecture, traditions, crafts, nature, and everyday rituals.","Through jewelry, we translate these layers into forms, capturing the essence of places and the lives within them. Each piece reveals a fragment of a bigger story, bringing overlooked details and forgotten narratives into a new light."],signoff:"Untold Tales: stories of places, beings, and everything that connects them.",material:"925 sterling silver, finished with 14K gold plating along with gemstones.",year:"Two thousand + twenty-six",city:"Cairo, Egypt"},tc=[{id:"lips",meaning:"Consumption, speech, breath and romance. It is interaction, and the door to the soul.",img:"/dina-sallam/elements/lips-hi.webp",ar:2e3/987,pieces:[["al-mona",28,30,.39],["al-amarna",70,70,.35]]},{id:"snake",meaning:"Rebirth, transformation and immortality, symbolizing the continual renewal of life.",img:"/dina-sallam/elements/snake-hi.webp",ar:1583/1674,pieces:[["al-amina",44,14,.39],["al-elham",86,88,.34]]},{id:"tree",meaning:"Strength and expression, calmness and growth. The interconnectedness of everything.",img:"/dina-sallam/elements/tree-hi.webp",ar:1901/1583,pieces:[["al-hala",30,30,.31],["al-sondos",70,28,.31]]},{id:"key",meaning:"The path to knowledge and success, unlocking new possibilities down different tales.",img:"/dina-sallam/elements/key-hi.webp",ar:1611/1715,pieces:[["al-amal",72,18,.36],["al-safeya",24,78,.34]]}],ld=r=>pi.chapters.find(e=>e.pieces.some(([t])=>t===r)),pi={name:"Beings in Context",place:"Al Amarna",lead:"A city of contrasts. A story waiting to be rediscovered.",body:["Al Amarna holds more than what remains of its past. Beneath its ruins lies a world of forgotten narratives, shaped by women, traditions, crafts, and the rhythm of everyday life.","Inspired by its distinctive landscape, its relationship with the Nile, and the legacy of Akhenaten and Nefertiti, this collection explores the beauty of a place caught between two worlds.","Order meets chaos. Ancient forms meet organic expressions. What is visible meets what remains untold.","Through abstract shapes, textures, and symbols, Al Amarna translates the essence of a place into jewelry, revealing fragments of a story that deserves to be seen."],chapters:[{n:"01",pieces:[["al-amarna",86,24,.34],["al-hala",14,78,.32]],img:"/dina-sallam/media/wt/bic-01.webp",alt:"Collage: a veiled woman before the sun of Aten, with a red serpent and a hand",text:"In the enchanting realm of Amarna, women weave their influence through five essential crafts. The exquisite artifacts of Akhenaten echo a captivating narrative beneath the gaze of his renowned queen."},{n:"02",pieces:[["al-amal",14,26,.32],["al-amina",86,76,.34]],img:"/dina-sallam/media/wt/bic-02.webp",alt:"Collage: a woman in a dark veil, a palm and a clay pot on the land",text:"Amidst this landscape, chaos and unconventional forms dance together, reflecting the very essence of life within the city."},{n:"03",pieces:[["al-elham",86,22,.32],["al-sondos",14,78,.3]],img:"/dina-sallam/media/wt/bic-03.webp",alt:"Collage: a hand holding a golden serpent before a tree and the sun",text:"The sun’s division, much like the Nile that flows through the heart of this site, carves a distinctive urban fabric, a harmony of light and water."},{n:"04",pieces:[["al-mona",14,24,.3],["al-safeya",86,76,.32]],img:"/dina-sallam/media/wt/bic-04.webp",alt:"Collage: a veiled woman behind purple flowers held by a hand",text:"The ethereal presence of women weaves an enchanting aura of allure and mystery around the untold tales."}],crafts:["Pottery","Weaving","Cooking","Perfume-making","Faience"]},_r=(r,e)=>({id:r,...e,media:j_[r]}),ai=[_r("al-amarna",{weight:"≈ 20 g the pair",name:"Al Amarna",price:6950,gems:!0,finish:"Silver and gold, gemstone arc",line:"The Nile flows through the land, connecting its many layers like a thread through time.",story:"Inspired by Amarna’s urban landscape, this piece captures the relationship between the river, the land, and the life that surrounds it. The sun of Aten takes centre stage, while circles of different sizes celebrate the women whose stories have shaped history.",themes:["nile","aten","women","landscape"]}),_r("al-hala",{weight:"≈ 24 g the pair",name:"Al Hala",price:7e3,gems:!0,finish:"Black enamel, five gemstones",line:"Inspired by the beautiful unpredictability of life in Amarna.",story:"This piece transforms the city’s urban fabric into an organic geometry. Five openings and five gemstones pay tribute to the crafts that shaped everyday life: pottery, weaving, cooking, perfume-making, and faience.",themes:["crafts","fabric","chaos"]}),_r("al-mona",{weight:"≈ 9 g the pair",name:"Al Mona",price:4350,gems:!1,finish:"14K gold plated",line:"A tribute to the quiet beauty of Amarna.",story:"Soft, flowing curves emerge from the city’s urban landscape, capturing its simplicity and the feminine presence woven into its history. A study of form, softness, and understated elegance.",themes:["women","landscape","softness"]}),_r("al-elham",{weight:"≈ 17 g the pair",name:"Al Elham",price:6350,gems:!0,finish:"Silver loop, gold sun, gemstone bar",line:"Where order meets chaos.",story:"Inspired by Akhenaten’s vision of a new world, this piece moves from the precision of the sun’s geometry into more unpredictable forms. Five gemstones honour the crafts that continue to connect generations: pottery, weaving, cooking, perfume-making, and faience.",themes:["aten","order","chaos","crafts"]}),_r("al-sondos",{weight:"≈ 15 g the pair",name:"Al Sondos",price:5750,gems:!1,finish:"Textured silver, gold river",line:"Like a river drawing everything towards it.",story:"The Nile brings the different layers of Amarna together. This piece reimagines the city’s landscape as a collection of distinct forms, each with its own character, yet all connected by one flowing element.",themes:["nile","landscape","fabric"]}),_r("al-amina",{weight:"≈ 11 g the pair",name:"Al Amina",price:4750,gems:!1,finish:"Mismatched pair, silver and enamel",line:"Two earrings, two different expressions.",story:"Inspired by the separation between contrasting worlds, this pair moves from familiar circular forms into more organic, unexpected shapes. A meeting of order and chaos, distance and connection.",themes:["order","chaos","two-worlds"]}),_r("al-amal",{weight:"≈ 16 g the pair",name:"Al Amal",price:5950,gems:!1,finish:"Silver frame, textured gold",line:"Life rarely follows a perfect pattern.",story:"Inspired by the organic rhythm of Amarna, this piece transforms the city’s urban fabric into an expressive geometry. Its irregular forms celebrate the beauty of imperfection and the unexpected.",themes:["fabric","imperfection","chaos"]}),_r("al-safeya",{weight:"≈ 13 g the pair",name:"Al Safeya",price:5550,gems:!0,finish:"Gemstone frame, gold drop",line:"Two forms occupying the same space, yet telling different stories.",story:"Inspired by the disconnect between Amarna’s people and the richness of their surroundings, this piece brings contrasting shapes together. A reflection on different perspectives, shared spaces, and stories waiting to be discovered.",themes:["two-worlds","women","riches"]})],ev={nile:"The Nile",aten:"The sun of Aten",women:"The women of Amarna",landscape:"Urban landscape",crafts:"The five crafts",fabric:"Urban fabric",chaos:"Chaos",order:"Order",softness:"Softness","two-worlds":"Two worlds",imperfection:"Imperfection",riches:"Untold riches"},ca=[{id:"cairo",label:"Cairo and Giza",fee:0,eta:"2–4 working days"},{id:"egypt",label:"Other governorates",fee:0,eta:"5–7 working days"}],Dn=r=>`EGP ${r.toLocaleString("en-US")}`,Kr={hours:"Sunday to Thursday, 11:00 to 19:00 (Cairo time)",company:"Dina Sallam",address:"Cairo, Egypt"},cd=["Complimentary delivery anywhere in Egypt","Every piece arrives gift-wrapped","Pay with Apple Pay, cards, Meeza, wallets or instalments","Returns within 14 days of delivery"],tv=r=>r.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Wp="ds-wish-v1";let wr=(()=>{try{return JSON.parse(localStorage.getItem(Wp))||[]}catch{return[]}})();const xc=new Set,_s={has:r=>wr.includes(r),toggle(r){wr=wr.includes(r)?wr.filter(e=>e!==r):[...wr,r],localStorage.setItem(Wp,JSON.stringify(wr)),xc.forEach(e=>e())},get items(){return wr.map(r=>ai.find(e=>e.id===r)).filter(Boolean)},on(r){return xc.add(r),()=>xc.delete(r)}},$h=r=>`<button class="heart${_s.has(r)?" is-on":""}" data-wish="${r}" aria-label="Save to wishlist" aria-pressed="${_s.has(r)}">
  <svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg></button>`;function yc(){document.querySelectorAll("[data-wish]").forEach(r=>{const e=_s.has(r.dataset.wish);r.classList.toggle("is-on",e),r.setAttribute("aria-pressed",e)}),document.querySelectorAll("[data-wish-count]").forEach(r=>r.textContent=wr.length||"")}function nv(){const r=document.querySelector("[data-topbar]");let e=0;setInterval(()=>{r.classList.add("is-out"),setTimeout(()=>{e=(e+1)%cd.length,r.textContent=cd[e],r.classList.remove("is-out")},450)},4200);const t=document.querySelector(".drawer");document.querySelector("[data-drawer-pieces]").innerHTML='<span class="label">The pieces</span>'+ai.map(u=>`<a href="#/piece/${u.id}"><img src="${u.media.pack[0].src}" alt="" loading="lazy" /><span>${u.name}</span></a>`).join("");const n=(u,d)=>{u.classList.toggle("is-open",d),u.setAttribute("aria-hidden",String(!d)),document.documentElement.classList.toggle("lock",d)},i=document.querySelector(".search"),s=i.querySelector("[data-search-input]"),a=i.querySelector("[data-search-results]"),o=()=>{const u=s.value.trim().toLowerCase(),d=ai.filter(f=>!u||[f.name,f.line,f.story,f.finish,...f.themes||[]].join(" ").toLowerCase().includes(u));a.innerHTML=d.length?d.map(f=>`<a href="#/piece/${f.id}" class="search__hit"><img src="${f.media.pack[0].src}" alt="" /><span class="display">${f.name}</span><span class="label">${Dn(f.price)}</span></a>`).join(""):`<p class="ital" style="font-size:22px">Nothing matches “${tv(s.value)}”. Try gold, silver, gemstones or Nile.</p>`};s.addEventListener("input",o),document.addEventListener("click",u=>{u.target.closest("[data-open-menu]")&&n(t,!0),(u.target.closest("[data-close-menu]")||u.target.closest(".drawer a"))&&n(t,!1),u.target.closest("[data-open-search]")&&(n(i,!0),o(),setTimeout(()=>s.focus(),50)),(u.target.closest("[data-close-search]")||u.target.closest(".search__hit")||u.target===i)&&n(i,!1);const d=u.target.closest("[data-wish]");d&&(u.preventDefault(),u.stopPropagation(),_s.toggle(d.dataset.wish))},!0),addEventListener("keydown",u=>{u.key==="Escape"&&(n(t,!1),n(i,!1))}),addEventListener("hashchange",()=>{n(t,!1),n(i,!1)}),_s.on(yc),yc(),new MutationObserver(yc).observe(document.getElementById("app"),{childList:!0});const l=document.querySelector("[data-cookie]");localStorage.getItem("ds-cookie-ok")||(l.hidden=!1),l.querySelector("[data-cookie-ok]").addEventListener("click",()=>{localStorage.setItem("ds-cookie-ok","1"),l.hidden=!0}),document.addEventListener("submit",async u=>{const d=u.target.closest("[data-news]");if(!d)return;u.preventDefault();const f=d.querySelector(".foot__newsmsg");try{if(!(await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:d.email.value})})).ok)throw new Error;d.reset(),f.textContent="Thank you. Your first letter is on its way."}catch{f.textContent="We could not sign you up right now. Please try again in a moment."}});const c=()=>document.body.classList.toggle("scrolled",scrollY>40);addEventListener("scroll",c,{passive:!0}),c()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yh="187",iv=0,ud=1,rv=2,wl=1,sv=2,Oa=3,vs=0,Vn=1,tr=2,ea=0,Qa=1,hd=2,fd=3,dd=4,av=5,Vs=100,ov=101,lv=102,cv=103,uv=104,hv=200,fv=201,dv=202,pv=203,Xp=204,qp=205,mv=206,gv=207,_v=208,vv=209,xv=210,yv=211,Sv=212,Mv=213,bv=214,wu=0,Tu=1,Au=2,fo=3,Ru=4,Cu=5,Pu=6,Lu=7,Kh=0,Ev=1,wv=2,lr=0,$p=1,Yp=2,Kp=3,Zp=4,Jp=5,Qp=6,jp=7,em=300,ua=301,po=302,Sc=303,Mc=304,Du=1e3,rr=1001,Nu=1002,hn=1003,Tv=1004,Wo=1005,Bn=1006,bc=1007,sr=1008,ii=1009,tm=1010,nm=1011,mo=1012,Zh=1013,Gi=1014,Fi=1015,Vi=1016,Jh=1017,Qh=1018,ha=1020,im=35902,rm=35899,sm=1021,am=1022,Bi=1023,Gr=1026,Nr=1027,om=1028,jh=1029,xs=1030,ef=1031,tf=1033,Tl=33776,Al=33777,Rl=33778,Cl=33779,Iu=35840,Uu=35841,Ou=35842,Fu=35843,Bu=36196,zu=37492,ku=37496,Hu=37488,Gu=37489,Xl=37490,Vu=37491,Wu=37808,Xu=37809,qu=37810,$u=37811,Yu=37812,Ku=37813,Zu=37814,Ju=37815,Qu=37816,ju=37817,eh=37818,th=37819,nh=37820,ih=37821,rh=36492,sh=36494,ah=36495,oh=36283,lh=36284,ql=36285,ch=36286,Av=3200,uh=0,Rv=1,nr="",jn="srgb",$l="srgb-linear",Yl="linear",Mt="srgb",Ec=7680,Cv=519,Pv=512,Lv=513,Dv=514,lm=515,Nv=516,Iv=517,cm=518,um=519,Uv=35044,pd="300 es",Ri=2e3,go=2001;function Ov(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _o(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fv(){const r=_o("canvas");return r.style.display="block",r}const md={};function gd(...r){const e="THREE."+r.shift();console.log(e,...r)}function hm(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ke(...r){r=hm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function _t(...r){r=hm(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Pl(...r){const e=r.join(" ");e in md||(md[e]=!0,Ke(...r))}function Bv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const zv={[wu]:wu,[Au]:Pu,[Ru]:Ru,[fo]:Cu,[Tu]:Tu,[Pu]:Au,[Lu]:Lu,[Cu]:fo};class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=Math.PI/180,hh=180/Math.PI;function ma(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function lt(r,e,t){return Math.max(e,Math.min(t,r))}function kv(r,e){return(r%e+e)%e}function Tc(r,e,t){return(1-t)*r+t*e}function Hv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function nf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gv(r,e){if(e.constructor===Float32Array)return r;const t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Vv(r,e){if(e.constructor===Float32Array)return r;const t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const gf=class gf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gf.prototype.isVector2=!0;let Te=gf;class ga{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[a+0],h=s[a+1],m=s[a+2],_=s[a+3];if(d!==_||l!==f||c!==h||u!==m){let p=l*f+c*h+u*m+d*_;p<0&&(f=-f,h=-h,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const y=Math.acos(p),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+f*o,c=c*g+h*o,u=u*g+m*o,d=d*g+_*o}else{l=l*g+f*o,c=c*g+h*o,u=u*g+m*o,d=d*g+_*o;const y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[t]=o*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-o*h,e[t+2]=c*m+u*h+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),f=l(n/2),h=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){const h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(s+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _f=class _f{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_f.prototype.isVector3=!0;let G=_f;const Ac=new G,_d=new ga,vf=class vf{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],_=i[0],p=i[3],g=i[6],y=i[1],S=i[4],x=i[7],E=i[2],b=i[5],v=i[8];return s[0]=a*_+o*y+l*E,s[3]=a*p+o*S+l*b,s[6]=a*g+o*x+l*v,s[1]=c*_+u*y+d*E,s[4]=c*p+u*S+d*b,s[7]=c*g+u*x+d*v,s[2]=f*_+h*y+m*E,s[5]=f*p+h*S+m*b,s[8]=f*g+h*x+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,m=t*d+n*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return Pl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return Pl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vf.prototype.isMatrix3=!0;let Je=vf;const Rc=new Je,vd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wv(){const r={enabled:!0,workingColorSpace:$l,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=ta(i.r),i.g=ta(i.g),i.b=ta(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===nr?Yl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[$l]:{primaries:e,whitePoint:n,transfer:Yl,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),r}const ft=Wv();function cr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ta(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Rs;class Xv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=_o("canvas")),Rs.width=e.width,Rs.height=e.height;const i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=cr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cr(t[n]/255)*255):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qv=0;class rf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Cc(i[a].image)):s.push(Cc(i[a]))}else s=Cc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Cc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xv.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let $v=0;const Pc=new G;class dn extends Ms{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,n=rr,i=rr,s=Bn,a=sr,o=Bi,l=ii,c=dn.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=ma(),this.name="",this.source=new rf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Du:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Du:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=em;dn.DEFAULT_ANISOTROPY=1;const xf=class xf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,x=(h+1)/2,E=(g+1)/2,b=(u+f)/4,v=(d+_)/4,M=(m+p)/4;return S>x&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=v/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=M/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=M/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xf.prototype.isVector4=!0;let Ft=xf;class Yv extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new dn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new rf(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Yv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fm extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kv extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zl=class Zl{constructor(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p)}set(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,h=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,m=c*u,_=c*d;t[0]=f+_*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,m=c*u,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,h=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-f*d,t[8]=m*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zv,e,Jv)}lookAt(e,t,n){const i=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vr.crossVectors(n,Yn),vr.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vr.crossVectors(n,Yn)),vr.normalize(),Xo.crossVectors(Yn,vr),i[0]=vr.x,i[4]=Xo.x,i[8]=Yn.x,i[1]=vr.y,i[5]=Xo.y,i[9]=Yn.y,i[2]=vr.z,i[6]=Xo.z,i[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],S=n[7],x=n[11],E=n[15],b=i[0],v=i[4],M=i[8],C=i[12],A=i[1],L=i[5],N=i[9],H=i[13],D=i[2],U=i[6],k=i[10],O=i[14],J=i[3],W=i[7],P=i[11],Q=i[15];return s[0]=a*b+o*A+l*D+c*J,s[4]=a*v+o*L+l*U+c*W,s[8]=a*M+o*N+l*k+c*P,s[12]=a*C+o*H+l*O+c*Q,s[1]=u*b+d*A+f*D+h*J,s[5]=u*v+d*L+f*U+h*W,s[9]=u*M+d*N+f*k+h*P,s[13]=u*C+d*H+f*O+h*Q,s[2]=m*b+_*A+p*D+g*J,s[6]=m*v+_*L+p*U+g*W,s[10]=m*M+_*N+p*k+g*P,s[14]=m*C+_*H+p*O+g*Q,s[3]=y*b+S*A+x*D+E*J,s[7]=y*v+S*L+x*U+E*W,s[11]=y*M+S*N+x*k+E*P,s[15]=y*C+S*H+x*O+E*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],_=e[7],p=e[11],g=e[15],y=l*h-c*f,S=o*h-c*d,x=o*f-l*d,E=a*h-c*u,b=a*f-l*u,v=a*d-o*u;return t*(_*y-p*S+g*x)-n*(m*y-p*E+g*b)+i*(m*S-_*E+g*v)-s*(m*x-_*b+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],_=e[13],p=e[14],g=e[15],y=t*o-n*a,S=t*l-i*a,x=t*c-s*a,E=n*l-i*o,b=n*c-s*o,v=i*c-s*l,M=u*_-d*m,C=u*p-f*m,A=u*g-h*m,L=d*p-f*_,N=d*g-h*_,H=f*g-h*p,D=y*H-S*N+x*L+E*A-b*C+v*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/D;return e[0]=(o*H-l*N+c*L)*U,e[1]=(i*N-n*H-s*L)*U,e[2]=(_*v-p*b+g*E)*U,e[3]=(f*b-d*v-h*E)*U,e[4]=(l*A-a*H-c*C)*U,e[5]=(t*H-i*A+s*C)*U,e[6]=(p*x-m*v-g*S)*U,e[7]=(u*v-f*x+h*S)*U,e[8]=(a*N-o*A+c*M)*U,e[9]=(n*A-t*N-s*M)*U,e[10]=(m*b-_*x+g*y)*U,e[11]=(d*x-u*b-h*y)*U,e[12]=(o*C-a*L-l*M)*U,e[13]=(t*L-n*C+i*M)*U,e[14]=(_*S-m*E-p*y)*U,e[15]=(u*E-d*S+f*y)*U,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,m=s*d,_=a*u,p=a*d,g=o*d,y=l*c,S=l*u,x=l*d,E=n.x,b=n.y,v=n.z;return i[0]=(1-(_+g))*E,i[1]=(h+x)*E,i[2]=(m-S)*E,i[3]=0,i[4]=(h-x)*b,i[5]=(1-(f+g))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(m+S)*v,i[9]=(p-y)*v,i[10]=(1-(f+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(i[0],i[1],i[2]).length();const o=Cs.set(i[4],i[5],i[6]).length(),l=Cs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Si.copy(this);const c=1/a,u=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===Ri)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===go)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===Ri)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===go)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zl.prototype.isMatrix4=!0;let Dt=Zl;const Cs=new G,Si=new Dt,Zv=new G(0,0,0),Jv=new G(1,1,1),vr=new G,Xo=new G,Yn=new G,yd=new Dt,Sd=new ga;class Vr{constructor(e=0,t=0,n=0,i=Vr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vr.DEFAULT_ORDER="XYZ";class dm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qv=0;const Md=new G,Ps=new ga,$i=new Dt,qo=new G,ba=new G,jv=new G,e1=new ga,bd=new G(1,0,0),Ed=new G(0,1,0),wd=new G(0,0,1),Td={type:"added"},t1={type:"removed"},Ls={type:"childadded",child:null},Lc={type:"childremoved",child:null};class En extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new G,t=new Vr,n=new ga,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Je}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ba,qo,this.up):$i.lookAt(qo,ba,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix($i),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t1),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}En.DEFAULT_UP=new G(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Fa extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Fa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Nc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=kv(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Nc(a,s,e+1/3),this.g=Nc(a,s,e),this.b=Nc(a,s,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=jn){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const n=pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return ft.workingToColorSpace(vn.copy(this),e),Math.round(lt(vn.r*255,0,255))*65536+Math.round(lt(vn.g*255,0,255))*256+Math.round(lt(vn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(vn.copy(this),t);const n=vn.r,i=vn.g,s=vn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=jn){ft.workingToColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,i=vn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL($o);const n=Tc(xr.h,$o.h,t),i=Tc(xr.s,$o.s,t),s=Tc(xr.l,$o.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new mt;mt.NAMES=pm;class i1 extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new G,Yi=new G,Ic=new G,Ki=new G,Ds=new G,Ns=new G,Ad=new G,Uc=new G,Oc=new G,Fc=new G,Bc=new Ft,zc=new Ft,kc=new Ft;class Ai{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mi.subVectors(e,t),i.cross(Mi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Mi.subVectors(i,t),Yi.subVectors(n,t),Ic.subVectors(e,t);const a=Mi.dot(Mi),o=Mi.dot(Yi),l=Mi.dot(Ic),c=Yi.dot(Yi),u=Yi.dot(Ic),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Bc,s.x),a.addScaledVector(zc,s.y),a.addScaledVector(kc,s.z),a}static isFrontFacing(e,t,n,i){return Mi.subVectors(n,t),Yi.subVectors(e,t),Mi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Ds.subVectors(i,n),Ns.subVectors(s,n),Uc.subVectors(e,n);const l=Ds.dot(Uc),c=Ns.dot(Uc);if(l<=0&&c<=0)return t.copy(n);Oc.subVectors(e,i);const u=Ds.dot(Oc),d=Ns.dot(Oc);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ds,a);Fc.subVectors(e,s);const h=Ds.dot(Fc),m=Ns.dot(Fc);if(m>=0&&h<=m)return t.copy(s);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ns,o);const p=u*m-h*d;if(p<=0&&d-u>=0&&h-m>=0)return Ad.subVectors(s,i),o=(d-u)/(d-u+(h-m)),t.copy(i).addScaledVector(Ad,o);const g=1/(p+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Eo{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Ko.subVectors(this.max,Ea),Is.subVectors(e.a,Ea),Us.subVectors(e.b,Ea),Os.subVectors(e.c,Ea),yr.subVectors(Us,Is),Sr.subVectors(Os,Us),Zr.subVectors(Is,Os);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-Zr.z,Zr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,Zr.z,0,-Zr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-Zr.y,Zr.x,0];return!Hc(t,Is,Us,Os,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,Is,Us,Os,Ko))?!1:(Zo.crossVectors(yr,Sr),t=[Zo.x,Zo.y,Zo.z],Hc(t,Is,Us,Os,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new G,new G,new G,new G,new G,new G,new G,new G],bi=new G,Yo=new Eo,Is=new G,Us=new G,Os=new G,yr=new G,Sr=new G,Zr=new G,Ea=new G,Ko=new G,Zo=new G,Jr=new G;function Hc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Jr.fromArray(r,s);const o=i.x*Math.abs(Jr.x)+i.y*Math.abs(Jr.y)+i.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $t=new G,Jo=new Te;let r1=0;class ds extends Ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uv,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?nf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vv(e,this.array)}}class mm extends ds{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gm extends ds{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Wn extends ds{constructor(e,t,n){super(new Float32Array(e),t,n)}}const s1=new Eo,wa=new G,Gc=new G;class sf{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):s1.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(wa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Gc)),this.expandByPoint(wa.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let a1=0;const fi=new Dt,Vc=new En,Fs=new G,Kn=new Eo,Ta=new Eo,sn=new G;class dr extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ov(e)?gm:mm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wn(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Kn.min,Ta.min),Kn.expandByPoint(sn),sn.addVectors(Kn.max,Ta.max),Kn.expandByPoint(sn)):(Kn.expandByPoint(Ta.min),Kn.expandByPoint(Ta.max))}Kn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),sn.add(Fs)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ds(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;const u=new G,d=new G,f=new G,h=new Te,m=new Te,_=new Te,p=new G,g=new G;function y(C,A,L){c[C]=c[A]=c[L]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),h.fromBufferAttribute(s,C),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,L),d.sub(u),f.sub(u),m.sub(h),_.sub(h);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(N),o[C].add(p),o[A].add(p),o[L].add(p),l[C].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,A=S.length;C<A;++C){const L=S[C],N=L.start,H=L.count;for(let D=N,U=N+H;D<U;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new G,E=new G,b=new G,v=new G;function M(C){b.fromBufferAttribute(i,C),v.copy(b);const A=o[C];x.copy(A),x.sub(b.multiplyScalar(b.dot(A))).normalize(),E.crossVectors(v,A);const N=E.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ds(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new G,s=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[h++]}return new ds(f,u,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dr,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wc=new G,o1=new G,l1=new Je;class Tr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Wc.subVectors(n,t).cross(o1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||l1.getNormalMatrix(e),i=this.coplanarPoint(Wc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let c1=0;class wo extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=Qa,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xp,this.blendDst=qp,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new G,Xc=new G,Qo=new G,jo=new G;class u1{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xc.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Xc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),o=jo.dot(this.direction),l=-jo.dot(Qo),c=jo.lengthSq(),u=Math.abs(1-a*a);let d,f,h,m;if(u>0)if(d=a*l-o,f=a*o-l,m=s*u,d>=0)if(f>=-m)if(f<=m){const _=1/u;d*=_,f*=_,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xc).addScaledVector(Qo,f),h}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(u);let v,M,C,A,L,N,H,D,U,k,O,J;if(x>=E&&x>=b?(C=l,N=d,U=m,J=g,l>=0?(v=c,M=u,A=f,L=h,H=_,D=p,k=y,O=S):(v=u,M=c,A=h,L=f,H=p,D=_,k=S,O=y)):E>=b?(C=c,N=f,U=_,J=y,c>=0?(v=u,M=l,A=h,L=d,H=p,D=m,k=S,O=g):(v=l,M=u,A=d,L=h,H=m,D=p,k=g,O=S)):(C=u,N=h,U=p,J=S,u>=0?(v=l,M=c,A=d,L=f,H=m,D=_,k=g,O=y):(v=c,M=l,A=f,L=d,H=_,D=m,k=y,O=g)),C===0)return null;const W=v/C,P=M/C,Q=1/C,be=A-W*N,Ne=L-P*N,Y=H-W*U,le=D-P*U,Me=k-W*J,Ae=O-P*J,ge=Me*le-Ae*Y,Ie=be*Ae-Ne*Me,pt=Y*Ne-le*be;if(i){if(ge<0||Ie<0||pt<0)return null}else if((ge<0||Ie<0||pt<0)&&(ge>0||Ie>0||pt>0))return null;const Ue=ge+Ie+pt;if(Ue===0)return null;const We=Q*(ge*N+Ie*U+pt*J);return(Ue>0?We<0:We>0)?null:this.at(We/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class h1 extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rd=new Dt,Qr=new u1,el=new sf,Cd=new G,tl=new G,nl=new G,il=new G,qc=new G,rl=new G,Pd=new G,sl=new G;class Wi extends En{constructor(e=new dr,t=new h1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(qc.fromBufferAttribute(d,e),a?rl.addScaledVector(qc,u):rl.addScaledVector(qc.sub(t),u))}t.add(rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(el.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(el,Cd)===null||Qr.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],y=Math.max(p.start,h.start),S=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=S;x<E;x+=3){const b=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);i=al(this,g,e,n,c,u,d,b,v,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const y=o.getX(p),S=o.getX(p+1),x=o.getX(p+2);i=al(this,a,e,n,c,u,d,y,S,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],y=Math.max(p.start,h.start),S=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=S;x<E;x+=3){const b=x,v=x+1,M=x+2;i=al(this,g,e,n,c,u,d,b,v,M),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const y=p,S=p+1,x=p+2;i=al(this,a,e,n,c,u,d,y,S,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function f1(r,e,t,n,i,s,a,o){let l;if(e.side===Vn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===vs,o),l===null)return null;sl.copy(o),sl.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:r}}function al(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,tl),r.getVertexPosition(l,nl),r.getVertexPosition(c,il);const u=f1(r,e,t,n,tl,nl,il,Pd);if(u){const d=new G;Ai.getBarycoord(Pd,tl,nl,il,d),i&&(u.uv=Ai.getInterpolatedAttribute(i,o,l,c,d,new Te)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,o,l,c,d,new Te)),a&&(u.normal=Ai.getInterpolatedAttribute(a,o,l,c,d,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new G,materialIndex:0};Ai.getNormal(tl,nl,il,f.normal),u.face=f,u.barycoord=d}return u}class d1 extends dn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=hn,u=hn,d,f){super(null,a,o,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jr=new sf,p1=new Te(.5,.5),ol=new G;class vo{constructor(e=new Tr,t=new Tr,n=new Tr,i=new Tr,s=new Tr,a=new Tr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],m=s[8],_=s[9],p=s[10],g=s[11],y=s[12],S=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-a,h-u,g-m,E-y).normalize(),i[1].setComponents(c+a,h+u,g+m,E+y).normalize(),i[2].setComponents(c+o,h+d,g+_,E+S).normalize(),i[3].setComponents(c-o,h-d,g-_,E-S).normalize(),n)i[4].setComponents(l,f,p,x).normalize(),i[5].setComponents(c-l,h-f,g-p,E-x).normalize();else if(i[4].setComponents(c-l,h-f,g-p,E-x).normalize(),t===Ri)i[5].setComponents(c+l,h+f,g+p,E+x).normalize();else if(t===go)i[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const t=p1.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ol.x=i.normal.x>0?e.max.x:e.min.x,ol.y=i.normal.y>0?e.max.y:e.min.y,ol.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ld=new Dt;class af{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];Ld.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new vo),n[i].setFromProjectionMatrix(Ld,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new vo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new af().copy(this)}}class _m extends dn{constructor(e=[],t=ua,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m1 extends dn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fa extends dn{constructor(e,t,n=Gi,i,s,a,o=hn,l=hn,c,u=Gr,d=1){if(u!==Gr&&u!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vm extends fa{constructor(e,t=Gi,n=ua,i,s,a=hn,o=hn,l,c=Gr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xm extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class To extends dr{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wn(c,3)),this.setAttribute("normal",new Wn(u,3)),this.setAttribute("uv",new Wn(d,2));function m(_,p,g,y,S,x,E,b,v,M,C){const A=x/v,L=E/M,N=x/2,H=E/2,D=b/2,U=v+1,k=M+1;let O=0,J=0;const W=new G;for(let P=0;P<k;P++){const Q=P*L-H;for(let be=0;be<U;be++){const Ne=be*A-N;W[_]=Ne*y,W[p]=Q*S,W[g]=D,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=b>0?1:-1,u.push(W.x,W.y,W.z),d.push(be/v),d.push(1-P/M),O+=1}}for(let P=0;P<M;P++)for(let Q=0;Q<v;Q++){const be=f+Q+U*P,Ne=f+Q+U*(P+1),Y=f+(Q+1)+U*(P+1),le=f+(Q+1)+U*P;l.push(be,Ne,le),l.push(Ne,Y,le),J+=6}o.addGroup(h,J,C),h+=J,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class of extends dr{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],d=[],f=[],h=[];let m=0;const _=[],p=n/2;let g=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Wn(d,3)),this.setAttribute("normal",new Wn(f,3)),this.setAttribute("uv",new Wn(h,2));function y(){const x=new G,E=new G;let b=0;const v=(t-e)/n;for(let M=0;M<=s;M++){const C=[],A=M/s,L=A*(t-e)+e;for(let N=0;N<=i;N++){const H=N/i,D=H*l+o,U=Math.sin(D),k=Math.cos(D);E.x=L*U,E.y=-A*n+p,E.z=L*k,d.push(E.x,E.y,E.z),x.set(U,v,k).normalize(),f.push(x.x,x.y,x.z),h.push(H,1-A),C.push(m++)}_.push(C)}for(let M=0;M<i;M++)for(let C=0;C<s;C++){const A=_[C][M],L=_[C+1][M],N=_[C+1][M+1],H=_[C][M+1];(e>0||C!==0)&&(u.push(A,L,H),b+=3),(t>0||C!==s-1)&&(u.push(L,N,H),b+=3)}c.addGroup(g,b,0),g+=b}function S(x){const E=m,b=new Te,v=new G;let M=0;const C=x===!0?e:t,A=x===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,p*A,0),f.push(0,A,0),h.push(.5,.5),m++;const L=m;for(let N=0;N<=i;N++){const D=N/i*l+o,U=Math.cos(D),k=Math.sin(D);v.x=C*k,v.y=p*A,v.z=C*U,d.push(v.x,v.y,v.z),f.push(0,A,0),b.x=U*.5+.5,b.y=k*.5*A+.5,h.push(b.x,b.y),m++}for(let N=0;N<i;N++){const H=E+N,D=L+N;x===!0?u.push(D,D+1,H):u.push(D+1,D,H),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new of(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Te:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,i=[],s=[],a=[],o=new G,l=new Dt;for(let h=0;h<=e;h++){const m=h/e;i[h]=this.getTangentAt(m,new G)}s[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(lt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],h*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class lf extends Xi{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class g1 extends lf{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function cf(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Dd=new G,Nd=new G,$c=new cf,Yc=new cf,Kc=new cf;class _1 extends Xi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(Nd.subVectors(i[0],i[1]).add(i[0]),c=Nd);const d=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Dd.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Dd),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),$c.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,_,p),Yc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,_,p),Kc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Yc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Kc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set($c.calc(l),Yc.calc(l),Kc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Id(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function v1(r,e){const t=1-r;return t*t*e}function x1(r,e){return 2*(1-r)*r*e}function y1(r,e){return r*r*e}function ja(r,e,t,n){return v1(r,e)+x1(r,t)+y1(r,n)}function S1(r,e){const t=1-r;return t*t*t*e}function M1(r,e){const t=1-r;return 3*t*t*r*e}function b1(r,e){return 3*(1-r)*r*r*e}function E1(r,e){return r*r*r*e}function eo(r,e,t,n,i){return S1(r,e)+M1(r,t)+b1(r,n)+E1(r,i)}class ym extends Xi{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(eo(e,i.x,s.x,a.x,o.x),eo(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class w1 extends Xi{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(eo(e,i.x,s.x,a.x,o.x),eo(e,i.y,s.y,a.y,o.y),eo(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sm extends Xi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class T1 extends Xi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mm extends Xi{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,i.x,s.x,a.x),ja(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class A1 extends Xi{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ja(e,i.x,s.x,a.x),ja(e,i.y,s.y,a.y),ja(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bm extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Id(o,l.x,c.x,u.x,d.x),Id(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Te().fromArray(i))}return this}}var fh=Object.freeze({__proto__:null,ArcCurve:g1,CatmullRomCurve3:_1,CubicBezierCurve:ym,CubicBezierCurve3:w1,EllipseCurve:lf,LineCurve:Sm,LineCurve3:T1,QuadraticBezierCurve:Mm,QuadraticBezierCurve3:A1,SplineCurve:bm});class R1 extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new fh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class dh extends R1{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Sm(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Mm(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new ym(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const c=new lf(e,t,n,i,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Em extends dh{constructor(e){super(e),this.uuid=ma(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new dh().fromJSON(i))}return this}}function C1(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=wm(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=I1(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let u=o,d=l;for(let f=t;f<i;f+=t){const h=r[f],m=r[f+1];h<o&&(o=h),m<l&&(l=m),h>u&&(u=h),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return xo(s,a,t,o,l,c,0),a}function wm(r,e,t,n,i){let s;if(i===X1(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Ud(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Ud(a/n|0,r[a],r[a+1],s);return s&&da(s,s.next)&&(So(s),s=s.next),s}function ys(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(da(t,t.next)||Bt(t.prev,t,t.next)===0)){if(So(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&z1(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?L1(r,n,i,s):P1(r)){e.push(l.i,r.i,c.i),So(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=D1(ys(r),e),xo(r,e,t,n,i,s,2)):a===2&&N1(r,e,t,n,i,s):xo(ys(r),e,t,n,i,s,1);break}}}function P1(r){const e=r.prev,t=r,n=r.next;if(Bt(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,s,a),d=Math.min(o,l,c),f=Math.max(i,s,a),h=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&Ba(i,o,s,l,a,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function L1(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Bt(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,u=i.y,d=s.y,f=a.y,h=Math.min(o,l,c),m=Math.min(u,d,f),_=Math.max(o,l,c),p=Math.max(u,d,f),g=ph(h,m,e,t,n),y=ph(_,p,e,t,n);let S=r.prevZ,x=r.nextZ;for(;S&&S.z>=g&&x&&x.z<=y;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==i&&S!==a&&Ba(o,u,l,d,c,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=h&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&Ba(o,u,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=g;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==i&&S!==a&&Ba(o,u,l,d,c,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&Ba(o,u,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function D1(r,e){let t=r;do{const n=t.prev,i=t.next.next;!da(n,i)&&Am(n,t,t.next,i)&&yo(n,i)&&yo(i,n)&&(e.push(n.i,t.i,i.i),So(t),So(t.next),t=r=i),t=t.next}while(t!==r);return ys(t)}function N1(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G1(a,o)){let l=Rm(a,o);a=ys(a,a.next),l=ys(l,l.next),xo(a,e,t,n,i,s,0),xo(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function I1(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=wm(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(H1(c))}i.sort(U1);for(let s=0;s<i.length;s++)t=O1(i[s],t);return t}function U1(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function O1(r,e){const t=F1(r,e);if(!t)return e;const n=Rm(t,r);return ys(n,n.next),ys(t,t.next)}function F1(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(da(r,t))return t;do{if(da(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);yo(t,r)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&B1(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function B1(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function z1(r,e,t,n){let i=r;do i.z===0&&(i.z=ph(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,k1(i)}function k1(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function ph(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function H1(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Tm(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ba(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Tm(r,e,t,n,i,s,a,o)}function G1(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!V1(r,e)&&(yo(r,e)&&yo(e,r)&&W1(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||da(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function da(r,e){return r.x===e.x&&r.y===e.y}function Am(r,e,t,n){const i=cl(Bt(r,e,t)),s=cl(Bt(r,e,n)),a=cl(Bt(t,n,r)),o=cl(Bt(t,n,e));return!!(i!==s&&a!==o||i===0&&ll(r,t,e)||s===0&&ll(r,n,e)||a===0&&ll(t,r,n)||o===0&&ll(t,e,n))}function ll(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function cl(r){return r>0?1:r<0?-1:0}function V1(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Am(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function yo(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function W1(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Rm(r,e){const t=mh(r.i,r.x,r.y),n=mh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ud(r,e,t,n){const i=mh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function So(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function mh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X1(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class q1{static triangulate(e,t,n=2){return C1(e,t,n)}}class ar{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return ar.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Od(e),Fd(n,e);let a=e.length;t.forEach(Od);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Fd(n,t[l]);const o=q1.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Od(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Fd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class uf extends dr{constructor(e=new Em([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Wn(i,3)),this.setAttribute("uv",new Wn(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$1;let S,x=!1,E,b,v,M;if(g){S=g.getSpacedPoints(u),x=!0,f=!1;const j=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,j),b=new G,v=new G,M=new G}f||(p=0,h=0,m=0,_=0);const C=o.extractPoints(c);let A=C.shape;const L=C.holes;if(!ar.isClockWise(A)){A=A.reverse();for(let j=0,ce=L.length;j<ce;j++){const ue=L[j];ar.isClockWise(ue)&&(L[j]=ue.reverse())}}function H(j){const ue=10000000000000001e-36;let z=j[0];for(let de=1;de<=j.length;de++){const Xe=de%j.length,Oe=j[Xe],Ge=Oe.x-z.x,Ze=Oe.y-z.y,et=Ge*Ge+Ze*Ze,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(z.x),Math.abs(z.y)),it=ue*B*B;if(et<=it){j.splice(Xe,1),de--;continue}z=Oe}}H(A),L.forEach(H);const D=L.length,U=A;for(let j=0;j<D;j++){const ce=L[j];A=A.concat(ce)}function k(j,ce,ue){return ce||_t("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,ue)}const O=A.length;function J(j,ce,ue){let z,de,Xe;const Oe=j.x-ce.x,Ge=j.y-ce.y,Ze=ue.x-j.x,et=ue.y-j.y,B=Oe*Oe+Ge*Ge,it=Oe*et-Ge*Ze;if(Math.abs(it)>Number.EPSILON){const Ye=Math.sqrt(B),$e=Math.sqrt(Ze*Ze+et*et),pe=ce.x-Ge/Ye,ht=ce.y+Oe/Ye,ze=ue.x-et/$e,qe=ue.y+Ze/$e,R=((ze-pe)*et-(qe-ht)*Ze)/(Oe*et-Ge*Ze);z=pe+Oe*R-j.x,de=ht+Ge*R-j.y;const w=z*z+de*de;if(w<=2)return new Te(z,de);Xe=Math.sqrt(w/2)}else{let Ye=!1;Oe>Number.EPSILON?Ze>Number.EPSILON&&(Ye=!0):Oe<-Number.EPSILON?Ze<-Number.EPSILON&&(Ye=!0):Math.sign(Ge)===Math.sign(et)&&(Ye=!0),Ye?(z=-Ge,de=Oe,Xe=Math.sqrt(B)):(z=Oe,de=Ge,Xe=Math.sqrt(B/2))}return new Te(z/Xe,de/Xe)}const W=[];for(let j=0,ce=U.length,ue=ce-1,z=j+1;j<ce;j++,ue++,z++)ue===ce&&(ue=0),z===ce&&(z=0),W[j]=J(U[j],U[ue],U[z]);const P=[];let Q,be=W.concat();for(let j=0,ce=D;j<ce;j++){const ue=L[j];Q=[];for(let z=0,de=ue.length,Xe=de-1,Oe=z+1;z<de;z++,Xe++,Oe++)Xe===de&&(Xe=0),Oe===de&&(Oe=0),Q[z]=J(ue[z],ue[Xe],ue[Oe]);P.push(Q),be=be.concat(Q)}let Ne;if(p===0)Ne=ar.triangulateShape(U,L);else{const j=[],ce=[];for(let ue=0;ue<p;ue++){const z=ue/p,de=h*Math.cos(z*Math.PI/2),Xe=m*Math.sin(z*Math.PI/2)+_;for(let Oe=0,Ge=U.length;Oe<Ge;Oe++){const Ze=k(U[Oe],W[Oe],Xe);Ie(Ze.x,Ze.y,-de),z===0&&j.push(Ze)}for(let Oe=0,Ge=D;Oe<Ge;Oe++){const Ze=L[Oe];Q=P[Oe];const et=[];for(let B=0,it=Ze.length;B<it;B++){const Ye=k(Ze[B],Q[B],Xe);Ie(Ye.x,Ye.y,-de),z===0&&et.push(Ye)}z===0&&ce.push(et)}}Ne=ar.triangulateShape(j,ce)}const Y=Ne.length,le=m+_;for(let j=0;j<O;j++){const ce=f?k(A[j],be[j],le):A[j];x?(v.copy(E.normals[0]).multiplyScalar(ce.x),b.copy(E.binormals[0]).multiplyScalar(ce.y),M.copy(S[0]).add(v).add(b),Ie(M.x,M.y,M.z)):Ie(ce.x,ce.y,0)}for(let j=1;j<=u;j++)for(let ce=0;ce<O;ce++){const ue=f?k(A[ce],be[ce],le):A[ce];x?(v.copy(E.normals[j]).multiplyScalar(ue.x),b.copy(E.binormals[j]).multiplyScalar(ue.y),M.copy(S[j]).add(v).add(b),Ie(M.x,M.y,M.z)):Ie(ue.x,ue.y,d/u*j)}for(let j=p-1;j>=0;j--){const ce=j/p,ue=h*Math.cos(ce*Math.PI/2),z=m*Math.sin(ce*Math.PI/2)+_;for(let de=0,Xe=U.length;de<Xe;de++){const Oe=k(U[de],W[de],z);Ie(Oe.x,Oe.y,d+ue)}for(let de=0,Xe=L.length;de<Xe;de++){const Oe=L[de];Q=P[de];for(let Ge=0,Ze=Oe.length;Ge<Ze;Ge++){const et=k(Oe[Ge],Q[Ge],z);x?Ie(et.x,et.y+S[u-1].y,S[u-1].x+ue):Ie(et.x,et.y,d+ue)}}}Me(),Ae();function Me(){const j=i.length/3;if(f){let ce=0,ue=O*ce;for(let z=0;z<Y;z++){const de=Ne[z];pt(de[2]+ue,de[1]+ue,de[0]+ue)}ce=u+p*2,ue=O*ce;for(let z=0;z<Y;z++){const de=Ne[z];pt(de[0]+ue,de[1]+ue,de[2]+ue)}}else{for(let ce=0;ce<Y;ce++){const ue=Ne[ce];pt(ue[2],ue[1],ue[0])}for(let ce=0;ce<Y;ce++){const ue=Ne[ce];pt(ue[0]+O*u,ue[1]+O*u,ue[2]+O*u)}}n.addGroup(j,i.length/3-j,0)}function Ae(){const j=i.length/3;let ce=0;ge(U,ce),ce+=U.length;for(let ue=0,z=L.length;ue<z;ue++){const de=L[ue];ge(de,ce),ce+=de.length}n.addGroup(j,i.length/3-j,1)}function ge(j,ce){let ue=j.length;for(;--ue>=0;){const z=ue;let de=ue-1;de<0&&(de=j.length-1);for(let Xe=0,Oe=u+p*2;Xe<Oe;Xe++){const Ge=O*Xe,Ze=O*(Xe+1),et=ce+z+Ge,B=ce+de+Ge,it=ce+de+Ze,Ye=ce+z+Ze;Ue(et,B,it,Ye)}}}function Ie(j,ce,ue){l.push(j),l.push(ce),l.push(ue)}function pt(j,ce,ue){We(j),We(ce),We(ue);const z=i.length/3,de=y.generateTopUV(n,i,z-3,z-2,z-1);De(de[0]),De(de[1]),De(de[2])}function Ue(j,ce,ue,z){We(j),We(ce),We(z),We(ce),We(ue),We(z);const de=i.length/3,Xe=y.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);De(Xe[0]),De(Xe[1]),De(Xe[3]),De(Xe[1]),De(Xe[2]),De(Xe[3])}function We(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function De(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Y1(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new fh[i.type]().fromJSON(i)),new uf(n,e.options)}}const $1={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(s,a),new Te(o,l),new Te(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],h=e[i*3+1],m=e[i*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(f,1-m),new Te(_,1-g)]:[new Te(o,1-l),new Te(u,1-d),new Te(h,1-m),new Te(p,1-g)]}};function Y1(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ao extends dr{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,f=t/l,h=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const y=g*f-a;for(let S=0;S<c;S++){const x=S*d-s;m.push(x,-y,0),_.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const S=y+c*g,x=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;h.push(S,x,b),h.push(x,E,b)}this.setIndex(h),this.setAttribute("position",new Wn(m,3)),this.setAttribute("normal",new Wn(_,3)),this.setAttribute("uv",new Wn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.width,e.height,e.widthSegments,e.heightSegments)}}function pa(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Bd(i))i.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bd(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Rn(r){const e={};for(let t=0;t<r.length;t++){const n=pa(r[t]);for(const i in n)e[i]=n[i]}return e}function Bd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function K1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Cm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Z1={clone:pa,merge:Rn};var J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fr extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class j1 extends fr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ex extends wo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=Kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tx extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Av,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nx extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zc={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(zd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!zd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function zd(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ix{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const rx=new ix;class hf{constructor(e){this.manager=e!==void 0?e:rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}hf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bs=new WeakMap;class sx extends hf{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Zc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Bs.get(a);d===void 0&&(d=[],Bs.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=_o("img");function l(){u(),t&&t(this);const d=Bs.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}Bs.delete(this),s.manager.itemEnd(e)}function c(d){u(),i&&i(d),Zc.remove(`image:${e}`);const f=Bs.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onError&&m.onError(d)}Bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class ax extends hf{constructor(e){super(e)}load(e,t,n,i){const s=new dn,a=new sx(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Pm extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Jc=new Dt,kd=new G,Hd=new G;class ox{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===go||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ul=new G,hl=new ga,Ci=new G;class Lm extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,hl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,hl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ul,hl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,hl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new G,Gd=new Te,Vd=new Te;class Ti extends Lm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Dm extends Lm{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lx extends ox{constructor(){super(new Dm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cx extends Pm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new lx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ux extends Pm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const zs=-90,ks=1;class gh extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ti(zs,ks,e,t);i.layers=this.layers,this.add(i);const s=new Ti(zs,ks,e,t);s.layers=this.layers,this.add(s);const a=new Ti(zs,ks,e,t);a.layers=this.layers,this.add(a);const o=new Ti(zs,ks,e,t);o.layers=this.layers,this.add(o);const l=new Ti(zs,ks,e,t);l.layers=this.layers,this.add(l);const c=new Ti(zs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class hx extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Wd(r,e,t,n){const i=fx(n);switch(t){case sm:return r*e;case om:return r*e/i.components*i.byteLength;case jh:return r*e/i.components*i.byteLength;case xs:return r*e*2/i.components*i.byteLength;case ef:return r*e*2/i.components*i.byteLength;case am:return r*e*3/i.components*i.byteLength;case Bi:return r*e*4/i.components*i.byteLength;case tf:return r*e*4/i.components*i.byteLength;case Tl:case Al:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Cl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uu:case Fu:return Math.max(r,16)*Math.max(e,8)/4;case Iu:case Ou:return Math.max(r,8)*Math.max(e,8)/2;case Bu:case zu:case Hu:case Gu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ku:case Xl:case Vu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case $u:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ju:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case eh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case th:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ih:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case rh:case sh:case ah:return Math.ceil(r/4)*Math.ceil(e/4)*16;case oh:case lh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ql:case ch:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(r){switch(r){case ii:case tm:return{byteLength:1,components:1};case mo:case nm:case Vi:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case Gi:case Zh:case Fi:return{byteLength:4,components:1};case im:case rm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yh}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function dx(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],_=d[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const _=d[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,t3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s3=`#ifdef USE_ENVMAP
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
#endif`,a3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u3=`PhysicalMaterial material;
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
#endif`,h3=`uniform sampler2D dfgLUT;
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
}`,f3=`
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
#endif`,d3=`#if defined( RE_IndirectDiffuse )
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b3=`#if defined( USE_POINTS_UV )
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
#endif`,E3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A3=`#if defined( USE_MORPHCOLORS )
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
#endif`,R3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C3=`#ifdef USE_MORPHTARGETS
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
#endif`,P3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O3=`#ifdef USE_NORMALMAP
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
#endif`,F3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q3=`float getShadowMask() {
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
}`,j3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform float backgroundBlurriness;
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,zy=`#define TOON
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
}`,ky=`#define TOON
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
}`,Hy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,Xy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:_x,alphatest_fragment:vx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:Sx,batching_pars_vertex:Mx,batching_vertex:bx,begin_vertex:Ex,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:Dx,color_fragment:Nx,color_pars_fragment:Ix,color_pars_vertex:Ux,color_vertex:Ox,common:Fx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:zx,displacementmap_vertex:kx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Gx,colorspace_fragment:Vx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:$x,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:s3,envmap_vertex:Kx,fog_vertex:Zx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:jx,gradientmap_pars_fragment:e3,lightmap_pars_fragment:t3,lights_lambert_fragment:n3,lights_lambert_pars_fragment:i3,lights_pars_begin:r3,lights_toon_fragment:a3,lights_toon_pars_fragment:o3,lights_phong_fragment:l3,lights_phong_pars_fragment:c3,lights_physical_fragment:u3,lights_physical_pars_fragment:h3,lights_fragment_begin:f3,lights_fragment_maps:d3,lights_fragment_end:p3,lightprobes_pars_fragment:m3,logdepthbuf_fragment:g3,logdepthbuf_pars_fragment:_3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:x3,map_fragment:y3,map_pars_fragment:S3,map_particle_fragment:M3,map_particle_pars_fragment:b3,metalnessmap_fragment:E3,metalnessmap_pars_fragment:w3,morphinstance_vertex:T3,morphcolor_vertex:A3,morphnormal_vertex:R3,morphtarget_pars_vertex:C3,morphtarget_vertex:P3,normal_fragment_begin:L3,normal_fragment_maps:D3,normal_pars_fragment:N3,normal_pars_vertex:I3,normal_vertex:U3,normalmap_pars_fragment:O3,clearcoat_normal_fragment_begin:F3,clearcoat_normal_fragment_maps:B3,clearcoat_pars_fragment:z3,iridescence_pars_fragment:k3,opaque_fragment:H3,packing:G3,premultiplied_alpha_fragment:V3,project_vertex:W3,dithering_fragment:X3,dithering_pars_fragment:q3,roughnessmap_fragment:$3,roughnessmap_pars_fragment:Y3,shadowmap_pars_fragment:K3,shadowmap_pars_vertex:Z3,shadowmap_vertex:J3,shadowmask_pars_fragment:Q3,skinbase_vertex:j3,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:ry,tonemapping_fragment:sy,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:uy,uv_vertex:hy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:_y,cube_frag:vy,depth_vert:xy,depth_frag:yy,distance_vert:Sy,distance_frag:My,equirect_vert:by,equirect_frag:Ey,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Py,meshmatcap_vert:Ly,meshmatcap_frag:Dy,meshnormal_vert:Ny,meshnormal_frag:Iy,meshphong_vert:Uy,meshphong_frag:Oy,meshphysical_vert:Fy,meshphysical_frag:By,meshtoon_vert:zy,meshtoon_frag:ky,points_vert:Hy,points_frag:Gy,shadow_vert:Vy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},Re={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ni={basic:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Rn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Rn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new mt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Rn([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Rn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Rn([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Rn([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Rn([Re.common,Re.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Rn([Re.lights,Re.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ni.physical={uniforms:Rn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const fl={r:0,b:0,g:0},$y=new Dt,Im=new Je;Im.set(-1,0,0,0,1,0,0,0,1);function Yy(r,e,t,n,i,s){const a=new mt(0);let o=i===!0?0:1,l,c,u=null,d=0,f=null;function h(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const x=y.backgroundBlurriness>0;S=e.get(S,x)}return S}function m(y){let S=!1;const x=h(y);x===null?p(a,o):x&&x.isColor&&(p(x,1),S=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(y,S){const x=h(S);x&&x.isCubeTexture?(c===void 0&&(c=new Wi(new To(1,1,1),new fr({name:"BackgroundCubeMaterial",uniforms:pa(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,(u!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wi(new Ao(2,2),new fr({name:"BackgroundMaterial",uniforms:pa(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(fl,Cm(r)),t.buffers.color.setClear(fl.r,fl.g,fl.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:_,dispose:g}}function Ky(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(L,N,H,D,U){let k=!1;const O=d(L,D,H,N);s!==O&&(s=O,c(s.object)),k=h(L,D,H,U),k&&m(L,D,H,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(L,N,H,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function d(L,N,H,D){const U=D.wireframe===!0;let k=n[N.id];k===void 0&&(k={},n[N.id]=k);const O=L.isInstancedMesh===!0?L.id:0;let J=k[O];J===void 0&&(J={},k[O]=J);let W=J[H.id];W===void 0&&(W={},J[H.id]=W);let P=W[U];return P===void 0&&(P=f(l()),W[U]=P),P}function f(L){const N=[],H=[],D=[];for(let U=0;U<t;U++)N[U]=0,H[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function h(L,N,H,D){const U=s.attributes,k=N.attributes;let O=0;const J=H.getAttributes();for(const W in J)if(J[W].location>=0){const Q=U[W];let be=k[W];if(be===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(be=L.instanceColor)),Q===void 0||Q.attribute!==be||be&&Q.data!==be.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function m(L,N,H,D){const U={},k=N.attributes;let O=0;const J=H.getAttributes();for(const W in J)if(J[W].location>=0){let Q=k[W];Q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));const be={};be.attribute=Q,Q&&Q.data&&(be.data=Q.data),U[W]=be,O++}s.attributes=U,s.attributesNum=O,s.index=D}function _(){const L=s.newAttributes;for(let N=0,H=L.length;N<H;N++)L[N]=0}function p(L){g(L,0)}function g(L,N){const H=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;H[L]=1,D[L]===0&&(r.enableVertexAttribArray(L),D[L]=1),U[L]!==N&&(r.vertexAttribDivisor(L,N),U[L]=N)}function y(){const L=s.newAttributes,N=s.enabledAttributes;for(let H=0,D=N.length;H<D;H++)N[H]!==L[H]&&(r.disableVertexAttribArray(H),N[H]=0)}function S(L,N,H,D,U,k,O){O===!0?r.vertexAttribIPointer(L,N,H,U,k):r.vertexAttribPointer(L,N,H,D,U,k)}function x(L,N,H,D){_();const U=D.attributes,k=H.getAttributes(),O=N.defaultAttributeValues;for(const J in k){const W=k[J];if(W.location>=0){let P=U[J];if(P===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),P!==void 0){const Q=P.normalized,be=P.itemSize,Ne=e.get(P);if(Ne===void 0)continue;const Y=Ne.buffer,le=Ne.type,Me=Ne.bytesPerElement,Ae=le===r.INT||le===r.UNSIGNED_INT||P.gpuType===Zh;if(P.isInterleavedBufferAttribute){const ge=P.data,Ie=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,pt=P.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ue=0;Ue<W.locationSize;Ue++)g(W.location+Ue,ge.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ue=0;Ue<W.locationSize;Ue++)p(W.location+Ue);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ue=0;Ue<W.locationSize;Ue++)S(W.location+Ue,be/W.locationSize,le,Q,Ie*Me,(pt+be/W.locationSize*Ue)*Me,Ae)}else{if(P.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)g(W.location+ge,P.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ge=0;ge<W.locationSize;ge++)p(W.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ge=0;ge<W.locationSize;ge++)S(W.location+ge,be/W.locationSize,le,Q,be*Me,be/W.locationSize*ge*Me,Ae)}}else if(O!==void 0){const Q=O[J];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(W.location,Q);break;case 3:r.vertexAttrib3fv(W.location,Q);break;case 4:r.vertexAttrib4fv(W.location,Q);break;default:r.vertexAttrib1fv(W.location,Q)}}}}y()}function E(){C();for(const L in n){const N=n[L];for(const H in N){const D=N[H];for(const U in D){const k=D[U];for(const O in k)u(k[O].object),delete k[O];delete D[U]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;const N=n[L.id];for(const H in N){const D=N[H];for(const U in D){const k=D[U];for(const O in k)u(k[O].object),delete k[O];delete D[U]}}delete n[L.id]}function v(L){for(const N in n){const H=n[N];for(const D in H){const U=H[D];if(U[L.id]===void 0)continue;const k=U[L.id];for(const O in k)u(k[O].object),delete k[O];delete U[L.id]}}}function M(L){for(const N in n){const H=n[N],D=L.isInstancedMesh===!0?L.id:0,U=H[D];if(U!==void 0){for(const k in U){const O=U[k];for(const J in O)u(O[J].object),delete O[J];delete U[k]}delete H[D],Object.keys(H).length===0&&delete n[N]}}}function C(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Zy(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Jy(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Bi&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Fi&&!M&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:E,samples:b}}function Qy(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Tr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!i||m===null||m.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,S=y*4;let x=g.clippingState||null;l.value=x,x=u(m,f,S,h);for(let E=0;E!==S;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,m){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=h+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,x=h;S!==_;++S,x+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class ff extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _m(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new To(5,5,5),s=new fr({name:"CubemapFromEquirect",uniforms:pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:ea});s.uniforms.tEquirect.value=t;const a=new Wi(i,s),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Bn),new gh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Xd=256,jy=3,e2=20,Um=256,Om=16,t2=3,n2=new G,i2=new mt;class Kl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gh(1,10,null),this._boxMesh=new Wi(new To(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=n2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(i2));const p=new gh(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,Hv(e))}_fromTexture(e,t){e.mapping===ua||e.mapping===po?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=qd(e,!1,!1),n=Math.log2(e)-jy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ua||e.mapping===po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r2(),this._integrationMaterial=s2());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Om);for(let a=0;a<=n;a++){const o=Kl.lodToRoughness(a,n);if(a>n-t2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Um*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a2());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function qd(r,e,t){return new ff(r,{minFilter:sr,generateMipmaps:e,type:Vi,colorSpace:$l,depthBuffer:t})}function Ro(r,e,t){return new fr({name:r,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Vn,blending:ea,depthTest:!1,depthWrite:!1})}function r2(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function s2(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function a2(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e2}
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
	`)}function $d(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o2(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Sc||h===Mc)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new ff(m.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Sc||h===Mc,_=h===ua||h===po;if(m||_){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Kl(r)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const y=f.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Kl(r)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Sc?f.mapping=ua:h===Mc&&(f.mapping=po),f}function l(f){let h=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function l2(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Pl("WebGLRenderer: "+n+" extension not supported."),i}}}function c2(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const y=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?gm:mm,x=new S(Math.ceil(y/3)*6,1),E=x.array;if(_!==null){const v=_.array;g=_.version;for(let M=0,C=0;M<y;M+=3){const A=v[M+0],L=v[M+1],N=v[M+2];E[C++]=A,E[C++]=L,E[C++]=L,E[C++]=N,E[C++]=N,E[C++]=A}}else{g=p.version;for(let v=0,M=0;v<y;v+=3){const C=v+0,A=v+1,L=v+2;E[M++]=C,E[M++]=A,E[M++]=A,E[M++]=L,E[M++]=L,E[M++]=C}}x.version=g;const b=s.get(m);b&&e.remove(b),s.set(m,x)}function f(m){const _=s.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return s.get(m)}function h(){for(const m in i){const _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function u2(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(r.drawElementsInstanced(n,f,s,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let _=0;for(let p=0;p<h;p++)_+=f[p];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function h2(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function f2(r,e,t){const n=new WeakMap,i=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let A=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var h=A;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let E=o.attributes.position.count*x,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*b*4*d),M=new fm(v,E,b,d);M.type=Fi,M.needsUpdate=!0;const C=x*4;for(let L=0;L<d;L++){const N=g[L],H=y[L],D=S[L],U=E*b*4*L;for(let k=0;k<N.count;k++){const O=k*C;m===!0&&(i.fromBufferAttribute(N,k),v[U+O+0]=i.x,v[U+O+1]=i.y,v[U+O+2]=i.z,v[U+O+3]=0),_===!0&&(i.fromBufferAttribute(H,k),v[U+O+4]=i.x,v[U+O+5]=i.y,v[U+O+6]=i.z,v[U+O+7]=0),p===!0&&(i.fromBufferAttribute(D,k),v[U+O+8]=i.x,v[U+O+9]=i.y,v[U+O+10]=i.z,v[U+O+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:M,size:new Te(E,b)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function d2(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const p2={[$p]:"LINEAR_TONE_MAPPING",[Yp]:"REINHARD_TONE_MAPPING",[Kp]:"CINEON_TONE_MAPPING",[Zp]:"ACES_FILMIC_TONE_MAPPING",[Qp]:"AGX_TONE_MAPPING",[jp]:"NEUTRAL_TONE_MAPPING",[Jp]:"CUSTOM_TONE_MAPPING"};function m2(r,e,t,n,i,s){const a=new ki(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new dr;u.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wn([0,2,0,0,2,0],2));const d=new j1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wi(u,d),h=new Dm(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,y=null,S=[],x=!1;this.setSize=function(E,b){a.setSize(E,b),o!==null&&o.setSize(E,b),l!==null&&l.setSize(E,b);for(let v=0;v<S.length;v++){const M=S[v];M.setSize&&M.setSize(E,b)}},this.setEffects=function(E){S=E,x=S.length>0&&S[0].isRenderPass===!0;const b=a.width,v=a.height;S.length>0&&o===null&&(o=new ki(b,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new ki(b,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));const M=i===!0&&S.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new fa(b,v),s===!0&&(c.format=Nr,c.type=ha)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<S.length;C++){const A=S[C];A.setSize&&A.setSize(b,v),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,b){if(p||E.toneMapping===lr&&S.length===0)return!1;if(y=b,b!==null){const v=b.width,M=b.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return x===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=lr,!0},this.hasRenderPass=function(){return x},this.end=function(E,b){E.toneMapping=g,p=!0;let v=a,M=o;for(let C=0;C<S.length;C++){const A=S[C];A.enabled!==!1&&(A.render(E,M,v,b),A.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,d.defines={},ft.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");const C=p2[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(f,h),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Fm=new dn,Bm=new fa(1,1),zm=new vm(1),km=new fm,Hm=new Kv,Gm=new _m,Kd=[],Zd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),jd=new Float32Array(4);function _a(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Kd[i];if(s===void 0&&(s=new Float32Array(i),Kd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function nn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function nc(r,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function g2(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2fv(this.addr,e),nn(t,e)}}function v2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;r.uniform3fv(this.addr,e),nn(t,e)}}function x2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4fv(this.addr,e),nn(t,e)}}function y2(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;jd.set(n),r.uniformMatrix2fv(this.addr,!1,jd),nn(t,n)}}function S2(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Qd.set(n),r.uniformMatrix3fv(this.addr,!1,Qd),nn(t,n)}}function M2(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Jd.set(n),r.uniformMatrix4fv(this.addr,!1,Jd),nn(t,n)}}function b2(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function E2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2iv(this.addr,e),nn(t,e)}}function w2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3iv(this.addr,e),nn(t,e)}}function T2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4iv(this.addr,e),nn(t,e)}}function A2(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function R2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2uiv(this.addr,e),nn(t,e)}}function C2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3uiv(this.addr,e),nn(t,e)}}function P2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4uiv(this.addr,e),nn(t,e)}}function ic(r){return r.version===0&&(r.compareFunction=um,r.needsUpdate=!0),r}function L2(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=ic(Bm):s=Fm,t.setTexture2D(e||s,i)}function D2(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hm,i)}function N2(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ic(zm):s=Gm,t.setTextureCube(e||s,i)}function I2(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||km,i)}function U2(r){switch(r){case 5126:return g2;case 35664:return _2;case 35665:return v2;case 35666:return x2;case 35674:return y2;case 35675:return S2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return E2;case 35668:case 35672:return w2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return R2;case 36295:return C2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return I2}}function O2(r,e){r.uniform1fv(this.addr,e)}function F2(r,e){const t=_a(e,this.size,2);r.uniform2fv(this.addr,t)}function B2(r,e){const t=_a(e,this.size,3);r.uniform3fv(this.addr,t)}function z2(r,e){const t=_a(e,this.size,4);r.uniform4fv(this.addr,t)}function k2(r,e){const t=_a(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function H2(r,e){const t=_a(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function G2(r,e){const t=_a(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function V2(r,e){r.uniform1iv(this.addr,e)}function W2(r,e){r.uniform2iv(this.addr,e)}function X2(r,e){r.uniform3iv(this.addr,e)}function q2(r,e){r.uniform4iv(this.addr,e)}function $2(r,e){r.uniform1uiv(this.addr,e)}function Y2(r,e){r.uniform2uiv(this.addr,e)}function K2(r,e){r.uniform3uiv(this.addr,e)}function Z2(r,e){r.uniform4uiv(this.addr,e)}function J2(r,e,t){const n=this.cache,i=e.length,s=nc(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=ic(Bm):a=Fm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Q2(r,e,t){const n=this.cache,i=e.length,s=nc(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Hm,s[a])}function j2(r,e,t){const n=this.cache,i=e.length,s=nc(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=ic(zm):a=Gm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function eS(r,e,t){const n=this.cache,i=e.length,s=nc(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||km,s[a])}function tS(r){switch(r){case 5126:return O2;case 35664:return F2;case 35665:return B2;case 35666:return z2;case 35674:return k2;case 35675:return H2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return W2;case 35668:case 35672:return X2;case 35669:case 35673:return q2;case 5125:return $2;case 36294:return Y2;case 36295:return K2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return eS}}class nS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U2(t.type)}}class iS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tS(t.type)}}class rS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function e0(r,e){r.seq.push(e),r.map[e.id]=e}function sS(r,e,t){const n=r.name,i=n.length;for(Qc.lastIndex=0;;){const s=Qc.exec(n),a=Qc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){e0(t,c===void 0?new nS(o,r,e):new iS(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new rS(o),e0(t,d)),t=d}}}class Ll{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sS(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function t0(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const aS=37297;let oS=0;function lS(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const n0=new Je;function cS(r){ft._getMatrix(n0,ft.workingColorSpace,r);const e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(r)){case Yl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function i0(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lS(r.getShaderSource(e),o)}else return s}function uS(r,e){const t=cS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hS={[$p]:"Linear",[Yp]:"Reinhard",[Kp]:"Cineon",[Zp]:"ACESFilmic",[Qp]:"AgX",[jp]:"Neutral",[Jp]:"Custom"};function fS(r,e){const t=hS[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dl=new G;function dS(){ft.getLuminanceCoefficients(dl);const r=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function mS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function za(r){return r!==""}function r0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _S=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(r){return r.replace(_S,vS)}function vS(r,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _h(t)}const xS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(r){return r.replace(xS,yS)}function yS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function o0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const SS={[wl]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function MS(r){return SS[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bS={[po]:"ENVMAP_MODE_REFRACTION"};function ES(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":bS[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wS={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Ev]:"ENVMAP_BLENDING_MIX",[wv]:"ENVMAP_BLENDING_ADD"};function TS(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":wS[r.combine]||"ENVMAP_BLENDING_NONE"}function AS(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=MS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ES(t),d=TS(t),f=pS(t),h=mS(s),m=i.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(za).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(za).join(`
`),p.length>0&&(p+=`
`)):(_=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?tt.tonemapping_pars_fragment:"",t.toneMapping!==lr?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,uS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),a=_h(a),a=r0(a,t),a=s0(a,t),o=_h(o),o=r0(o,t),o=s0(o,t),a=a0(a),o=a0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=g+_+a,S=g+p+o,x=t0(i,i.VERTEX_SHADER,y),E=t0(i,i.FRAGMENT_SHADER,S);i.attachShader(m,x),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(A){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(m)||"",N=i.getShaderInfoLog(x)||"",H=i.getShaderInfoLog(E)||"",D=L.trim(),U=N.trim(),k=H.trim();let O=!0,J=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,x,E);else{const W=i0(i,x,"vertex"),P=i0(i,E,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+W+`
`+P)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(J=!1);J&&(A.diagnostics={runnable:O,programLog:D,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:p}})}i.deleteShader(x),i.deleteShader(E),v=new Ll(i,m),M=gS(i,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,aS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=E,this}let RS=0;class CS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new PS(e),t.set(e,n)),n}}class PS{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}}function LS(r){return r===xs||r===Xl||r===ql}function DS(r,e,t,n,i,s){const a=new dm,o=new CS,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,C,A,L,N){const H=A.fog,D=L.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,k),J=f[v.type];let W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));const P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=P!==void 0?P.length:0;let be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let Ne,Y,le,Me;if(J){const ie=Ni[J];Ne=ie.vertexShader,Y=ie.fragmentShader}else{Ne=v.vertexShader,Y=v.fragmentShader;const ie=o.getVertexShaderStage(v),Ce=o.getFragmentShaderStage(v);o.update(v,ie,Ce),le=ie.id,Me=Ce.id}const Ae=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),Ie=L.isInstancedMesh===!0,pt=L.isBatchedMesh===!0,Ue=!!v.map,We=!!v.matcap,De=!!O,j=De&&O.isPMREMTexture===!0,ce=!!v.aoMap,ue=!!v.lightMap,z=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,Xe=!!v.displacementMap,Oe=!!v.emissiveMap,Ge=!!v.metalnessMap,Ze=!!v.roughnessMap,et=v.anisotropy>0,B=v.clearcoat>0,it=v.diffuseRoughness>0,Ye=v.dispersion>0,$e=v.retroreflectivity>0,pe=v.iridescence>0,ht=v.sheen>0,ze=v.transmission>0,qe=et&&!!v.anisotropyMap,R=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,X=B&&!!v.clearcoatRoughnessMap,ae=it&&!!v.diffuseRoughnessMap,re=pe&&!!v.iridescenceMap,me=pe&&!!v.iridescenceThicknessMap,ye=ht&&!!v.sheenColorMap,q=ht&&!!v.sheenRoughnessMap,te=!!v.specularMap,fe=!!v.specularColorMap,I=!!v.specularIntensityMap,ee=ze&&!!v.transmissionMap,Z=ze&&!!v.thicknessMap,_e=!!v.gradientMap,he=!!v.alphaMap,ve=v.alphaTest>0,oe=!!v.alphaHash,xe=!!v.extensions;let se=lr;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=r.toneMapping);const ne=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Se={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:Y,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:Me,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:pt,batchingColor:pt&&L._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&L.instanceColor!==null,instancingMorph:Ie&&L.morphTexture!==null,outputColorSpace:Ae===null?r.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:We,envMap:De,envMapMode:De&&O.mapping,envMapPMREM:j,envMapMaxLod:j?ne.length-1:null,envMapSize:j?ne[0].width:null,aoMap:ce,lightMap:ue,bumpMap:z,normalMap:de,displacementMap:Xe,emissiveMap:Oe,normalMapObjectSpace:de&&v.normalMapType===Rv,normalMapTangentSpace:de&&v.normalMapType===uh,packedNormalMap:de&&v.normalMapType===uh&&LS(v.normalMap.format),metalnessMap:Ge,roughnessMap:Ze,anisotropy:et,anisotropyMap:qe,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:it,diffuseRoughnessMap:ae,dispersion:Ye,retroreflection:$e,iridescence:pe,iridescenceMap:re,iridescenceThicknessMap:me,sheen:ht,sheenColorMap:ye,sheenRoughnessMap:q,specularMap:te,specularColorMap:fe,specularIntensityMap:I,transmission:ze,transmissionMap:ee,thicknessMap:Z,gradientMap:_e,opaque:v.transparent===!1&&v.blending===Qa&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:oe,combine:v.combine,mapUv:Ue&&h(v.map.channel),aoMapUv:ce&&h(v.aoMap.channel),lightMapUv:ue&&h(v.lightMap.channel),bumpMapUv:z&&h(v.bumpMap.channel),normalMapUv:de&&h(v.normalMap.channel),displacementMapUv:Xe&&h(v.displacementMap.channel),emissiveMapUv:Oe&&h(v.emissiveMap.channel),metalnessMapUv:Ge&&h(v.metalnessMap.channel),roughnessMapUv:Ze&&h(v.roughnessMap.channel),anisotropyMapUv:qe&&h(v.anisotropyMap.channel),clearcoatMapUv:R&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&h(v.sheenRoughnessMap.channel),specularMapUv:te&&h(v.specularMap.channel),specularColorMapUv:fe&&h(v.specularColorMap.channel),specularIntensityMapUv:I&&h(v.specularIntensityMap.channel),transmissionMapUv:ee&&h(v.transmissionMap.channel),thicknessMapUv:Z&&h(v.thicknessMap.channel),alphaMapUv:he&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||et),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ue||he),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tr,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&v.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function _(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(M,v),g(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const M=f[v.type];let C;if(M){const A=Ni[M];C=Z1.clone(A.uniforms)}else C=v.uniforms;return C}function S(v,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new AS(r,M,v,i),c.push(C),u.set(M,C)),C}function x(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:b}}function NS(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function IS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function l0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function c0(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,_,p,g){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},r[e]=y):(y.id=f.id,y.object=f,y.geometry=h,y.material=m,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,h,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);const S=o(f,h,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?i.push(S):t.push(S)}function c(f,h,m,_,p,g){const y=o(f,h,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,h){t.length>1&&t.sort(f||IS),n.length>1&&n.sort(h||l0),i.length>1&&i.sort(h||l0)}function d(){for(let f=e,h=r.length;f<h;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function US(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new c0,r.set(n,[a])):i>=s.length?(a=new c0,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function OS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new mt};break;case"SpotLight":t={position:new G,direction:new G,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function FS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let BS=0;function zS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function kS(r){const e=new OS,t=FS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const i=new G,s=new Dt,a=new Dt;function o(c){let u=0,d=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,m=0,_=0,p=0,g=0,y=0,S=0,x=0,E=0,b=0,v=0,M=0,C=0,A=0;c.sort(zS);for(let N=0,H=c.length;N<H;N++){const D=c[N],U=D.color,k=D.intensity,O=D.distance;let J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===xs?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*k,d+=U.g*k,f+=U.b*k;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],k);A++}else if(D.isSunLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=J;const be=P.getViewportCount();for(let Ne=0;Ne<be;Ne++)n.sunShadowMatrix[_+Ne]=P.getMatrix(Ne),n.sunShadowCascade[_+Ne]=P._cascadeData[Ne];_+=be,m++}n.sun[h]=W,h++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=W,p++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(U).multiplyScalar(k),W.distance=O,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[y]=W;const P=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,P.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=P.matrix,D.castShadow){const Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=J,v++}y++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(U).multiplyScalar(k),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=W,S++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,Q.shadowCameraNear=P.camera.near,Q.shadowCameraFar=P.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=W,g++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(k),W.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[x]=W,x++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.sunLength!==h||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==x||L.numSunShadows!==m||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,L.sunLength=h,L.directionalLength=p,L.pointLength=g,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=x,L.numSunShadows=m,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=A,n.version=BS++)}function l(c,u){let d=0,f=0,h=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){const x=c[y];if(x.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),d++}else if(x.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),f++}else if(x.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),m++}else if(x.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function u0(r){const e=new kS(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function HS(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new u0(r),e.set(i,[o])):s>=a.length?(o=new u0(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const GS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`,WS=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],XS=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],h0=new Dt,Aa=new G,jc=new G;function qS(r,e,t){let n=new vo;const i=new Te,s=new Te,a=new Ft,o=new tx,l=new nx,c={},u=t.maxTextureSize,d={[vs]:Vn,[Vn]:vs,[tr]:tr},f=new fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:GS,fragmentShader:VS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new dr;m.setAttribute("position",new ds(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Wi(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let g=this.type;this.render=function(b,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===sv&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wl);const C=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(ea),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=g!==this.type;H&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=b.length;D<U;D++){const k=b[D],O=k.shadow;if(O===void 0){Ke("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const J=O.getFrameExtents();i.multiply(J),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/J.x),i.x=s.x*J.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/J.y),i.y=s.y*J.y,O.mapSize.y=s.y));const W=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Oa){if(k.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ki(i.x,i.y,{format:xs,type:Vi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new fa(i.x,i.y,Fi),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Gr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn}else k.isPointLight?(O.map=new ff(i.x),O.map.depthTexture=new vm(i.x,Gi)):(O.map=new ki(i.x,i.y),O.map.depthTexture=new fa(i.x,i.y,Gi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Gr,this.type===wl?(O.map.depthTexture.compareFunction=W?cm:lm,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);const P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,M);const Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let be=0;be<P;be++){const Ne=O.getCamera(be);if(k.isPointLight){const Y=O.camera,le=O.matrix,Me=k.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),Aa.setFromMatrixPosition(k.matrixWorld),Y.position.copy(Aa),jc.copy(Y.position),jc.add(WS[be]),Y.up.copy(XS[be]),Y.lookAt(jc),Y.updateMatrixWorld(),le.makeTranslation(-Aa.x,-Aa.y,-Aa.z),h0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(h0,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,be),r.clear();else{be===0&&(r.setRenderTarget(O.map),r.clear());const Y=O.getViewport(be);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),N.viewport(a)}n=O.getFrustum(be),x(v,M,Ne,k,Q,this.type)}O.isPointLightShadow!==!0&&this.type===Oa&&y(O,M),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(C,A,L)};function y(b,v){const M=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new ki(i.x,i.y,{format:xs,type:Vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(v,null,M,f,_,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(v,null,M,h,_,null)}function S(b,v,M,C){let A=null;const L=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=A.uuid,H=v.uuid;let D=c[N];D===void 0&&(D={},c[N]=D);let U=D[H];U===void 0&&(U=A.clone(),D[H]=U,v.addEventListener("dispose",E)),A=U}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Oa?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=r.properties.get(A);N.light=M}return A}function x(b,v,M,C,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Oa)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const D=e.update(b),U=b.material;if(Array.isArray(U)){const k=D.groups;for(let O=0,J=k.length;O<J;O++){const W=k[O],P=U[W.materialIndex];if(P&&P.visible){const Q=S(b,P,C,L);b.onBeforeShadow(r,b,v,M,D,Q,W),r.renderBufferDirect(M,null,D,Q,b,W),b.onAfterShadow(r,b,v,M,D,Q,W)}}}else if(U.visible){const k=S(b,U,C,L);b.onBeforeShadow(r,b,v,M,D,k,null),r.renderBufferDirect(M,null,D,k,b,null),b.onAfterShadow(r,b,v,M,D,k,null)}}const H=b.children;for(let D=0,U=H.length;D<U;D++)x(H[D],v,M,C,A,L)}function E(b){b.target.removeEventListener("dispose",E);for(const M in c){const C=c[M],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function $S(r,e){function t(){let I=!1;const ee=new Ft;let Z=null;const _e=new Ft(0,0,0,0);return{setMask:function(he){Z!==he&&!I&&(r.colorMask(he,he,he,he),Z=he)},setLocked:function(he){I=he},setClear:function(he,ve,oe,xe,se){se===!0&&(he*=xe,ve*=xe,oe*=xe),ee.set(he,ve,oe,xe),_e.equals(ee)===!1&&(r.clearColor(he,ve,oe,xe),_e.copy(ee))},reset:function(){I=!1,Z=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,Z=null,_e=null,he=null;return{setReversed:function(ve){if(ee!==ve){const oe=e.get("EXT_clip_control");ve?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;const xe=he;he=null,this.setClear(xe)}},getReversed:function(){return ee},setTest:function(ve){ve?ge(r.DEPTH_TEST):Ie(r.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!I&&(r.depthMask(ve),Z=ve)},setFunc:function(ve){if(ee&&(ve=zv[ve]),_e!==ve){switch(ve){case wu:r.depthFunc(r.NEVER);break;case Tu:r.depthFunc(r.ALWAYS);break;case Au:r.depthFunc(r.LESS);break;case fo:r.depthFunc(r.LEQUAL);break;case Ru:r.depthFunc(r.EQUAL);break;case Cu:r.depthFunc(r.GEQUAL);break;case Pu:r.depthFunc(r.GREATER);break;case Lu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=ve}},setLocked:function(ve){I=ve},setClear:function(ve){he!==ve&&(he=ve,ee&&(ve=1-ve),r.clearDepth(ve))},reset:function(){I=!1,Z=null,_e=null,he=null,ee=!1}}}function i(){let I=!1,ee=null,Z=null,_e=null,he=null,ve=null,oe=null,xe=null,se=null;return{setTest:function(ne){I||(ne?ge(r.STENCIL_TEST):Ie(r.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!I&&(r.stencilMask(ne),ee=ne)},setFunc:function(ne,Se,ie){(Z!==ne||_e!==Se||he!==ie)&&(r.stencilFunc(ne,Se,ie),Z=ne,_e=Se,he=ie)},setOp:function(ne,Se,ie){(ve!==ne||oe!==Se||xe!==ie)&&(r.stencilOp(ne,Se,ie),ve=ne,oe=Se,xe=ie)},setLocked:function(ne){I=ne},setClear:function(ne){se!==ne&&(r.clearStencil(ne),se=ne)},reset:function(){I=!1,ee=null,Z=null,_e=null,he=null,ve=null,oe=null,xe=null,se=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,m=[],_=null,p=!1,g=null,y=null,S=null,x=null,E=null,b=null,v=null,M=new mt(0,0,0),C=0,A=!1,L=null,N=null,H=null,D=null,U=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,J=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=J>=2);let P=null,Q={};const be=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),Y=new Ft().fromArray(be),le=new Ft().fromArray(Ne);function Me(I,ee,Z,_e){const he=new Uint8Array(4),ve=r.createTexture();r.bindTexture(I,ve),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let oe=0;oe<Z;oe++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,he):r.texImage2D(ee+oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,he);return ve}const Ae={};Ae[r.TEXTURE_2D]=Me(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=Me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=Me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=Me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(r.DEPTH_TEST),a.setFunc(fo),z(!1),de(ud),ge(r.CULL_FACE),ce(ea);function ge(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Ie(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function pt(I,ee){return f[I]!==ee?(r.bindFramebuffer(I,ee),f[I]=ee,I===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),I===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ue(I,ee){let Z=m,_e=!1;if(I){Z=h.get(ee),Z===void 0&&(Z=[],h.set(ee,Z));const he=I.textures;if(Z.length!==he.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,oe=he.length;ve<oe;ve++)Z[ve]=r.COLOR_ATTACHMENT0+ve;Z.length=he.length,_e=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,_e=!0);_e&&r.drawBuffers(Z)}function We(I){return _!==I?(r.useProgram(I),_=I,!0):!1}const De={[Vs]:r.FUNC_ADD,[ov]:r.FUNC_SUBTRACT,[lv]:r.FUNC_REVERSE_SUBTRACT};De[cv]=r.MIN,De[uv]=r.MAX;const j={[hv]:r.ZERO,[fv]:r.ONE,[dv]:r.SRC_COLOR,[Xp]:r.SRC_ALPHA,[xv]:r.SRC_ALPHA_SATURATE,[_v]:r.DST_COLOR,[mv]:r.DST_ALPHA,[pv]:r.ONE_MINUS_SRC_COLOR,[qp]:r.ONE_MINUS_SRC_ALPHA,[vv]:r.ONE_MINUS_DST_COLOR,[gv]:r.ONE_MINUS_DST_ALPHA,[yv]:r.CONSTANT_COLOR,[Sv]:r.ONE_MINUS_CONSTANT_COLOR,[Mv]:r.CONSTANT_ALPHA,[bv]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(I,ee,Z,_e,he,ve,oe,xe,se,ne){if(I===ea){p===!0&&(Ie(r.BLEND),p=!1);return}if(p===!1&&(ge(r.BLEND),p=!0),I!==av){if(I!==g||ne!==A){if((y!==Vs||E!==Vs)&&(r.blendEquation(r.FUNC_ADD),y=Vs,E=Vs),ne)switch(I){case Qa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hd:r.blendFunc(r.ONE,r.ONE);break;case fd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:_t("WebGLState: Invalid blending: ",I);break}else switch(I){case Qa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hd:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case fd:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",I);break}S=null,x=null,b=null,v=null,M.set(0,0,0),C=0,g=I,A=ne}return}he=he||ee,ve=ve||Z,oe=oe||_e,(ee!==y||he!==E)&&(r.blendEquationSeparate(De[ee],De[he]),y=ee,E=he),(Z!==S||_e!==x||ve!==b||oe!==v)&&(r.blendFuncSeparate(j[Z],j[_e],j[ve],j[oe]),S=Z,x=_e,b=ve,v=oe),(xe.equals(M)===!1||se!==C)&&(r.blendColor(xe.r,xe.g,xe.b,se),M.copy(xe),C=se),g=I,A=!1}function ue(I,ee){I.side===tr?Ie(r.CULL_FACE):ge(r.CULL_FACE);let Z=I.side===Vn;ee&&(Z=!Z),z(Z),I.blending===Qa&&I.transparent===!1?ce(ea):ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):Ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function z(I){L!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),L=I)}function de(I){I!==iv?(ge(r.CULL_FACE),I!==N&&(I===ud?r.cullFace(r.BACK):I===rv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ie(r.CULL_FACE),N=I}function Xe(I){I!==H&&(O&&r.lineWidth(I),H=I)}function Oe(I,ee,Z){I?(ge(r.POLYGON_OFFSET_FILL),(D!==ee||U!==Z)&&(D=ee,U=Z,a.getReversed()&&(ee=-ee,Z=-Z),r.polygonOffset(ee,Z))):Ie(r.POLYGON_OFFSET_FILL)}function Ge(I){I?ge(r.SCISSOR_TEST):Ie(r.SCISSOR_TEST)}function Ze(I){I===void 0&&(I=r.TEXTURE0+k-1),P!==I&&(r.activeTexture(I),P=I)}function et(I,ee,Z){Z===void 0&&(P===null?Z=r.TEXTURE0+k-1:Z=P);let _e=Q[Z];_e===void 0&&(_e={type:void 0,texture:void 0},Q[Z]=_e),(_e.type!==I||_e.texture!==ee)&&(P!==Z&&(r.activeTexture(Z),P=Z),r.bindTexture(I,ee||Ae[I]),_e.type=I,_e.texture=ee)}function B(){const I=Q[P];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function it(){try{r.compressedTexImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function Ye(){try{r.compressedTexImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function $e(){try{r.texSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function pe(){try{r.texSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function ze(){try{r.compressedTexSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function qe(){try{r.texStorage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function R(){try{r.texStorage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function w(){try{r.texImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function X(){try{r.texImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function ae(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function re(I,ee){d[I]!==ee&&(r.pixelStorei(I,ee),d[I]=ee)}function me(I){Y.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ye(I){le.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function q(I,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let _e=Z.get(I);_e===void 0&&(_e=r.getUniformBlockIndex(ee,I.name),r.uniformBlockBinding(ee,_e,_e),Z.set(I,_e))}function te(I,ee,Z){const he=c.get(ee).get(I);l[he]!==Z&&(r.bindBufferBase(r.UNIFORM_BUFFER,he,Z),l[he]=Z)}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,Q={},f={},l={},h=new WeakMap,m=[],_=null,p=!1,g=null,y=null,S=null,x=null,E=null,b=null,v=null,M=new mt(0,0,0),C=0,A=!1,L=null,N=null,H=null,D=null,U=null,Y.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Ie,bindFramebuffer:pt,drawBuffers:Ue,useProgram:We,setBlending:ce,setMaterial:ue,setFlipSided:z,setCullFace:de,setLineWidth:Xe,setPolygonOffset:Oe,setScissorTest:Ge,activeTexture:Ze,bindTexture:et,unbindTexture:B,compressedTexImage2D:it,compressedTexImage3D:Ye,texImage2D:w,texImage3D:X,pixelStorei:re,getParameter:ae,updateUBOMapping:q,uniformBlockBinding:te,texStorage2D:qe,texStorage3D:R,texSubImage2D:$e,texSubImage3D:pe,compressedTexSubImage2D:ht,compressedTexSubImage3D:ze,scissor:me,viewport:ye,reset:fe}}function YS(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,d=new Set;let f;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):_o("canvas")}function y(R,w,X){let ae=1;const re=qe(R);if((re.width>X||re.height>X)&&(ae=X/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const me=Math.floor(ae*re.width),ye=Math.floor(ae*re.height);f===void 0&&(f=g(me,ye));const q=w?g(me,ye):f;return q.width=me,q.height=ye,q.getContext("2d").drawImage(R,0,0,me,ye),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+ye+")."),q}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function S(R){return R.generateMipmaps}function x(R){r.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(R,w,X,ae,re,me=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===r.RED&&(X===r.FLOAT&&(q=r.R32F),X===r.HALF_FLOAT&&(q=r.R16F),X===r.UNSIGNED_BYTE&&(q=r.R8),X===r.UNSIGNED_SHORT&&ye&&(q=ye.R16_EXT),X===r.SHORT&&ye&&(q=ye.R16_SNORM_EXT)),w===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.R8UI),X===r.UNSIGNED_SHORT&&(q=r.R16UI),X===r.UNSIGNED_INT&&(q=r.R32UI),X===r.BYTE&&(q=r.R8I),X===r.SHORT&&(q=r.R16I),X===r.INT&&(q=r.R32I)),w===r.RG&&(X===r.FLOAT&&(q=r.RG32F),X===r.HALF_FLOAT&&(q=r.RG16F),X===r.UNSIGNED_BYTE&&(q=r.RG8),X===r.UNSIGNED_SHORT&&ye&&(q=ye.RG16_EXT),X===r.SHORT&&ye&&(q=ye.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RG8UI),X===r.UNSIGNED_SHORT&&(q=r.RG16UI),X===r.UNSIGNED_INT&&(q=r.RG32UI),X===r.BYTE&&(q=r.RG8I),X===r.SHORT&&(q=r.RG16I),X===r.INT&&(q=r.RG32I)),w===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGB8UI),X===r.UNSIGNED_SHORT&&(q=r.RGB16UI),X===r.UNSIGNED_INT&&(q=r.RGB32UI),X===r.BYTE&&(q=r.RGB8I),X===r.SHORT&&(q=r.RGB16I),X===r.INT&&(q=r.RGB32I)),w===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),X===r.UNSIGNED_INT&&(q=r.RGBA32UI),X===r.BYTE&&(q=r.RGBA8I),X===r.SHORT&&(q=r.RGBA16I),X===r.INT&&(q=r.RGBA32I)),w===r.RGB&&(X===r.UNSIGNED_SHORT&&ye&&(q=ye.RGB16_EXT),X===r.SHORT&&ye&&(q=ye.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),w===r.RGBA){const te=me?Yl:ft.getTransfer(re);X===r.FLOAT&&(q=r.RGBA32F),X===r.HALF_FLOAT&&(q=r.RGBA16F),X===r.UNSIGNED_BYTE&&(q=te===Mt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&ye&&(q=ye.RGBA16_EXT),X===r.SHORT&&ye&&(q=ye.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(R,w){let X;return R?w===null||w===Gi||w===ha?X=r.DEPTH24_STENCIL8:w===Fi?X=r.DEPTH32F_STENCIL8:w===mo&&(X=r.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===ha?X=r.DEPTH_COMPONENT24:w===Fi?X=r.DEPTH_COMPONENT32F:w===mo&&(X=r.DEPTH_COMPONENT16),X}function M(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);n.get(R).__ref=w,m.add(w),_.register(R,w,w)}function A(R){const w=n.get(R).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function L(R){H(R.target)}function N(R){D(R.target)}function H(R){R.removeEventListener("dispose",L),A(R),k(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",N),A(R),J(R)}function U(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):H(w))}m.clear(),d.clear()}function k(R){const w=n.get(R);if(w.__webglInit===void 0)return;const X=R.source,ae=h.get(X);if(ae){const re=ae[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(R),Object.keys(ae).length===0&&h.delete(X)}n.remove(R)}function O(R){const w=n.get(R);r.deleteTexture(w.__webglTexture);const X=R.source,ae=h.get(X);delete ae[w.__cacheKey],a.memory.textures--}function J(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&H(X),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)r.deleteFramebuffer(w.__webglFramebuffer[re][me]);else r.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)r.deleteFramebuffer(w.__webglFramebuffer[re]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=R.textures;for(let re=0,me=ae.length;re<me;re++){const ye=n.get(ae[re]);ye.__webglTexture&&(r.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ae[re])}n.remove(R)}let W=0;function P(){W=0}function Q(){return W}function be(R){W=R}function Ne(){const R=W;return R>=i.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function Y(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function le(R,w){const X=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const ae=R.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(X,R,w);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+w)}function Me(R,w){const X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ue(X,R,w);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+w)}function Ae(R,w){const X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){ue(X,R,w);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+w)}function ge(R,w){const X=n.get(R);if(R.version>0&&X.__version!==R.version){z(X,R,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+w)}const Ie={[Du]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[Nu]:r.MIRRORED_REPEAT},pt={[hn]:r.NEAREST,[Tv]:r.NEAREST_MIPMAP_NEAREST,[Wo]:r.NEAREST_MIPMAP_LINEAR,[Bn]:r.LINEAR,[bc]:r.LINEAR_MIPMAP_NEAREST,[sr]:r.LINEAR_MIPMAP_LINEAR},Ue={[Pv]:r.NEVER,[um]:r.ALWAYS,[Lv]:r.LESS,[lm]:r.LEQUAL,[Dv]:r.EQUAL,[cm]:r.GEQUAL,[Nv]:r.GREATER,[Iv]:r.NOTEQUAL};function We(R,w){if(w.type===Fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===bc||w.magFilter===Wo||w.magFilter===sr||w.minFilter===Bn||w.minFilter===bc||w.minFilter===Wo||w.minFilter===sr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Ie[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Ie[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Ie[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,pt[w.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==Wo&&w.minFilter!==sr||w.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),C(w));const ae=w.source;let re=h.get(ae);re===void 0&&(re={},h.set(ae,re));const me=Y(w);if(me!==R.__cacheKey){re[me]===void 0&&(re[me]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[me].usedTimes++;const ye=re[R.__cacheKey];ye!==void 0&&(re[R.__cacheKey].usedTimes--,ye.usedTimes===0&&O(w)),R.__cacheKey=me,R.__webglTexture=re[me].texture}return X}function j(R,w,X){return Math.floor(Math.floor(R/X)/w)}function ce(R,w,X,ae){const me=R.updateRanges;if(me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,X,ae,w.data);else{me.sort((I,ee)=>I.start-ee.start);let ye=0;for(let I=1;I<me.length;I++){const ee=me[ye],Z=me[I],_e=ee.start+ee.count,he=j(Z.start,w.width,4),ve=j(ee.start,w.width,4);Z.start<=_e+1&&he===ve&&j(Z.start+Z.count-1,w.width,4)===he?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ye,me[ye]=Z)}me.length=ye+1;const q=t.getParameter(r.UNPACK_ROW_LENGTH),te=t.getParameter(r.UNPACK_SKIP_PIXELS),fe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let I=0,ee=me.length;I<ee;I++){const Z=me[I],_e=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),ve=_e%w.width,oe=Math.floor(_e/w.width),xe=he,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(r.TEXTURE_2D,0,ve,oe,xe,se,X,ae,w.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,te),t.pixelStorei(r.UNPACK_SKIP_ROWS,fe)}}function ue(R,w,X){let ae=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=r.TEXTURE_3D);const re=De(R,w),me=w.source;t.bindTexture(ae,R.__webglTexture,r.TEXTURE0+X);const ye=n.get(me);if(me.version!==ye.__version||re===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=ft.getPrimaries(ft.workingColorSpace),ne=w.colorSpace===nr?null:ft.getPrimaries(w.colorSpace),Se=w.colorSpace===nr||se===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let te=y(w.image,!1,i.maxTextureSize);te=ze(w,te);const fe=s.convert(w.format,w.colorSpace),I=s.convert(w.type);let ee=b(w.internalFormat,fe,I,w.normalized,w.colorSpace,w.isVideoTexture);We(ae,w);let Z;const _e=w.mipmaps,he=w.isVideoTexture!==!0,ve=ye.__version===void 0||re===!0,oe=me.dataReady,xe=M(w,te);if(w.isDepthTexture)ee=v(w.format===Nr,w.type),ve&&(he?t.texStorage2D(r.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,fe,I,null));else if(w.isDataTexture)if(_e.length>0){he&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],he?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,fe,I,Z.data);w.generateMipmaps=!1}else he?(ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,te.width,te.height),oe&&ce(w,te,fe,I)):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,fe,I,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ee,_e[0].width,_e[0].height,te.depth);for(let se=0,ne=_e.length;se<ne;se++)if(Z=_e[se],w.format!==Bi)if(fe!==null)if(he){if(oe)if(w.layerUpdates.size>0){const Se=Wd(Z.width,Z.height,w.format,w.type);for(const ie of w.layerUpdates){const Ce=Z.data.subarray(ie*Se/Z.data.BYTES_PER_ELEMENT,(ie+1)*Se/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ie,Z.width,Z.height,1,fe,Ce)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,te.depth,fe,Z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,te.depth,fe,I,Z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,te.depth,0,fe,I,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],w.format!==Bi?fe!==null?he?oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,Z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,fe,I,Z.data)}else if(w.isDataArrayTexture)if(he){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ee,te.width,te.height,te.depth),oe)if(w.layerUpdates.size>0){const se=Wd(te.width,te.height,w.format,w.type);for(const ne of w.layerUpdates){const Se=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,fe,I,Se)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,I,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,fe,I,te.data);else if(w.isData3DTexture)he?(ve&&t.texStorage3D(r.TEXTURE_3D,xe,ee,te.width,te.height,te.depth),oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,I,te.data)):t.texImage3D(r.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,fe,I,te.data);else if(w.isFramebufferTexture){if(ve)if(he)t.texStorage2D(r.TEXTURE_2D,xe,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let Se=0;Se<xe;Se++)t.texImage2D(r.TEXTURE_2D,Se,ee,se,ne,0,fe,I,null),se>>=1,ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){const se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(w),se.onpaint=ne=>{const Se=ne.changedElements;for(const ie of d)Se.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,te);else{const Se=r.RGBA,ie=r.RGBA,Ce=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Se,ie,Ce,te)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(_e.length>0){if(he&&ve){const se=qe(_e[0]);t.texStorage2D(r.TEXTURE_2D,xe,ee,se.width,se.height)}for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],he?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,fe,I,Z):t.texImage2D(r.TEXTURE_2D,se,ee,fe,I,Z);w.generateMipmaps=!1}else if(he){if(ve){const se=qe(te);t.texStorage2D(r.TEXTURE_2D,xe,ee,se.width,se.height)}oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,fe,I,te)}else t.texImage2D(r.TEXTURE_2D,0,ee,fe,I,te);S(w)&&w.mipmapsAutoUpdate===!0&&x(ae),ye.__version=me.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function z(R,w,X){if(w.image.length!==6)return;const ae=De(R,w),re=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);const me=n.get(re);if(re.version!==me.__version||ae===!0){t.activeTexture(r.TEXTURE0+X);const ye=ft.getPrimaries(ft.workingColorSpace),q=w.colorSpace===nr?null:ft.getPrimaries(w.colorSpace),te=w.colorSpace===nr||ye===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!fe&&!I?ee[ie]=y(w.image[ie],!0,i.maxCubemapSize):ee[ie]=I?w.image[ie].image:w.image[ie],ee[ie]=ze(w,ee[ie]);const Z=ee[0],_e=s.convert(w.format,w.colorSpace),he=s.convert(w.type);let ve=b(w.internalFormat,_e,he,w.normalized,w.colorSpace);const oe=w.isVideoTexture!==!0,xe=me.__version===void 0||ae===!0,se=re.dataReady;let ne=M(w,Z);We(r.TEXTURE_CUBE_MAP,w);let Se;if(w.isDepthTexture){if(ve=v(w.format===Nr,w.type),xe)if(oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ve,Z.width,Z.height);else for(let ie=0;ie<6;ie++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,Z.width,Z.height,0,_e,he,null)}else if(fe){oe&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,Z.width,Z.height);for(let ie=0;ie<6;ie++){Se=ee[ie].mipmaps;for(let Ce=0;Ce<Se.length;Ce++){const ot=Se[Ce];w.format!==Bi?_e!==null?oe?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ot.width,ot.height,_e,ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,ot.width,ot.height,0,ot.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ot.width,ot.height,_e,he,ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,ot.width,ot.height,0,_e,he,ot.data)}}}else{if(Se=w.mipmaps,oe&&xe){Se.length>0&&ne++;const ie=qe(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(I){oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,_e,he,ee[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,_e,he,ee[ie].data);for(let Ce=0;Ce<Se.length;Ce++){const Qe=Se[Ce].image[ie].image;oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Qe.width,Qe.height,_e,he,Qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,Qe.width,Qe.height,0,_e,he,Qe.data)}}else{oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e,he,ee[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,_e,he,ee[ie]);for(let Ce=0;Ce<Se.length;Ce++){const ot=Se[Ce];oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,_e,he,ot.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,_e,he,ot.image[ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function de(R,w,X,ae,re,me){const ye=s.convert(X.format,X.colorSpace),q=s.convert(X.type),te=b(X.internalFormat,ye,q,X.normalized,X.colorSpace),fe=n.get(w),I=n.get(X);if(I.__renderTarget=w,!fe.__hasExternalTextures){const ee=Math.max(1,w.width>>me),Z=Math.max(1,w.height>>me);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,me,te,ee,Z,w.depth,0,ye,q,null):t.texImage2D(re,me,te,ee,Z,0,ye,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,re,I.__webglTexture,0,$e(w)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,re,I.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(R,w,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){const ae=w.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,me=v(w.stencilBuffer,re),ye=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(w),me,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(w),me,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,me,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,R)}else{const ae=w.textures;for(let re=0;re<ae.length;re++){const me=ae[re],ye=s.convert(me.format,me.colorSpace),q=s.convert(me.type),te=b(me.internalFormat,ye,q,me.normalized,me.colorSpace);pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(w),te,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(w),te,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,te,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Oe(R,w,X){const ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(w.depthTexture);re.__renderTarget=w;const me=ae?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),ae?ge(w.depthTexture,0):le(w.depthTexture,0);const ye=re.__webglTexture,q=$e(w),te=ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,fe=w.depthTexture.format===Nr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gr)pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,te,ye,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,fe,te,ye,0);else if(w.depthTexture.format===Nr)pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,te,ye,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,fe,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){const w=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ae=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ae}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)Oe(w.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?Oe(w.__webglFramebuffer[0],R,0):Oe(w.__webglFramebuffer,R,0);else if(X){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=r.createRenderbuffer(),Xe(w.__webglDepthbuffer[ae],R,!1);else{const re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Xe(w.__webglDepthbuffer,R,!1);else{const re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(R,w,X){const ae=n.get(R);w!==void 0&&de(ae.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ge(R)}function et(R){const w=R.texture,X=n.get(R),ae=n.get(w);R.addEventListener("dispose",N),C(R);const re=R.textures,me=R.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=w.version,a.memory.textures++),me){X.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps.length>0){X.__webglFramebuffer[q]=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[q][te]=r.createFramebuffer()}else X.__webglFramebuffer[q]=r.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)X.__webglFramebuffer[q]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(ye)for(let q=0,te=re.length;q<te;q++){const fe=n.get(re[q]);fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let q=0;q<re.length;q++){const te=re[q];X.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[q]);const fe=s.convert(te.format,te.colorSpace),I=s.convert(te.type),ee=b(te.internalFormat,fe,I,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Z=$e(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,X.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Xe(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),We(r.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)de(X.__webglFramebuffer[q][te],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,te);else de(X.__webglFramebuffer[q],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);S(w)?x(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let q=0,te=re.length;q<te;q++){const fe=re[q],I=n.get(fe);let ee=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),We(ee,fe),de(X.__webglFramebuffer,R,fe,r.COLOR_ATTACHMENT0+q,ee,0),S(fe)&&x(ee)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,ae.__webglTexture),We(q,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)de(X.__webglFramebuffer[te],R,w,r.COLOR_ATTACHMENT0,q,te);else de(X.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,q,0);S(w)?x(q):w.mipmaps.length>0&&r.texParameteri(q,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function B(R){const w=R.textures;for(let X=0,ae=w.length;X<ae;X++){const re=w[X];if(S(re)&&re.mipmapsAutoUpdate===!0){const me=E(R),ye=n.get(re).__webglTexture;t.bindTexture(me,ye),x(me),t.unbindTexture()}}}const it=[];function Ye(R){if(R.samples>0){if(pe(R)===!1){const w=R.textures,X=R.width,ae=R.height;let re=r.COLOR_BUFFER_BIT;const me=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(R),q=w.length>1;if(q)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const I=n.get(w[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,X,ae,0,0,X,ae,re,r.NEAREST),l===!0&&(it.length=0,it.push(r.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&it.push(me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const I=n.get(w[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,I,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function $e(R){return Math.min(i.maxSamples,R.samples)}function pe(R){const w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){const w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function ze(R,w){const X=R.colorSpace,ae=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==$l&&X!==nr&&(ft.getTransfer(X)===Mt?(ae!==Bi||re!==ii)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",X)),w}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=P,this.getTextureUnits=Q,this.setTextureUnits=be,this.setTexture2D=le,this.setTexture2DArray=Me,this.setTexture3D=Ae,this.setTextureCube=ge,this.rebindTextures=Ze,this.setupRenderTarget=et,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=de,this.useMultisampledRTT=pe,this.dispose=U}function KS(r,e){function t(n,i=nr){let s;const a=ft.getTransfer(i);if(n===ii)return r.UNSIGNED_BYTE;if(n===Jh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Qh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===im)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rm)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===tm)return r.BYTE;if(n===nm)return r.SHORT;if(n===mo)return r.UNSIGNED_SHORT;if(n===Zh)return r.INT;if(n===Gi)return r.UNSIGNED_INT;if(n===Fi)return r.FLOAT;if(n===Vi)return r.HALF_FLOAT;if(n===sm)return r.ALPHA;if(n===am)return r.RGB;if(n===Bi)return r.RGBA;if(n===Gr)return r.DEPTH_COMPONENT;if(n===Nr)return r.DEPTH_STENCIL;if(n===om)return r.RED;if(n===jh)return r.RED_INTEGER;if(n===xs)return r.RG;if(n===ef)return r.RG_INTEGER;if(n===tf)return r.RGBA_INTEGER;if(n===Tl||n===Al||n===Rl||n===Cl)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Iu||n===Uu||n===Ou||n===Fu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Iu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bu||n===zu||n===ku||n===Hu||n===Gu||n===Xl||n===Vu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bu||n===zu)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ku)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hu)return s.COMPRESSED_R11_EAC;if(n===Gu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xl)return s.COMPRESSED_RG11_EAC;if(n===Vu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wu||n===Xu||n===qu||n===$u||n===Yu||n===Ku||n===Zu||n===Ju||n===Qu||n===ju||n===eh||n===th||n===nh||n===ih)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ku)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ju)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ju)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===sh||n===ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rh)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===lh||n===ql||n===ch)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ch)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JS=`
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

}`;class QS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fr({vertexShader:ZS,fragmentShader:JS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wi(new Ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jS extends Ms{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",p=new QS,g={},y=t.getContextAttributes();let S=null,x=null;const E=[],b=[],v=new Te;let M=null,C=null;const A=new Ti;A.viewport=new Ft;const L=new Ti;L.viewport=new Ft;const N=[A,L],H=new hx;let D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=E[Y];return le===void 0&&(le=new Dc,E[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=E[Y];return le===void 0&&(le=new Dc,E[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=E[Y];return le===void 0&&(le=new Dc,E[Y]=le),le.getHandSpace()};function k(Y){const le=b.indexOf(Y.inputSource);if(le===-1)return;const Me=E[le];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<E.length;Y++){const le=b[Y];le!==null&&(b[Y]=null,E[Y].disconnect(le))}D=null,U=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(S),h=null,f=null,d=null,i=null,x=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),C!==null){const Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ae=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?Nr:Gr,Ae=y.stencil?ha:Gi);const Ie={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ki(f.textureWidth,f.textureHeight,{format:Bi,type:ii,depthTexture:new fa(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new ki(h.framebufferWidth,h.framebufferHeight,{format:Bi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Y){for(let le=0;le<Y.removed.length;le++){const Me=Y.removed[le],Ae=b.indexOf(Me);Ae>=0&&(b[Ae]=null,E[Ae].disconnect(Me))}for(let le=0;le<Y.added.length;le++){const Me=Y.added[le];let Ae=b.indexOf(Me);if(Ae===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=b.length){b.push(Me),Ae=Ie;break}else if(b[Ie]===null){b[Ie]=Me,Ae=Ie;break}if(Ae===-1)break}const ge=E[Ae];ge&&ge.connect(Me)}}function W(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let le=Y.near,Me=Y.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),H.near=L.near=A.near=le,H.far=L.far=A.far=Me,(D!==H.near||U!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,U=H.far),H.layers.mask=Y.layers.mask|6,A.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;const Ae=Y.parent,ge=H.cameras;W(H,Ae);for(let Ie=0;Ie<ge.length;Ie++)W(ge[Ie],Ae);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),P(Y,H,Ae)};function P(Y,le,Me){Me===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hh*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Y){return g[Y]};let Q=null;function be(Y,le){if(u=le.getViewerPose(c||a),m=le,u!==null){const Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Ae=!1;Me.length!==H.cameras.length&&(H.cameras.length=0,Ae=!0);for(let Ue=0;Ue<Me.length;Ue++){const We=Me[Ue];let De=null;if(h!==null)De=h.getViewport(We);else{const ce=d.getViewSubImage(f,We);De=ce.viewport,Ue===0&&(e.setRenderTargetTextures(x,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(x))}let j=N[Ue];j===void 0&&(j=new Ti,j.layers.enable(Ue),j.viewport=new Ft,N[Ue]=j),j.matrix.fromArray(We.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(We.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(De.x,De.y,De.width,De.height),Ue===0&&(H.matrix.copy(j.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ae===!0&&H.cameras.push(j)}const ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ue=d.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,i.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<Me.length;Ue++){const We=Me[Ue].camera;if(We){let De=g[We];De||(De=new xm,g[We]=De);const j=d.getCameraImage(We);De.sourceTexture=j}}}}for(let Me=0;Me<E.length;Me++){const Ae=b[Me],ge=E[Me];Ae!==null&&ge!==void 0&&ge.update(Ae,le,c||a)}Q&&Q(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}const Ne=new Nm;Ne.setAnimationLoop(be),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}}const eM=new Dt,Vm=new Je;Vm.set(-1,0,0,0,1,0,0,0,1);function tM(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Cm(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,S,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=e.get(g),S=y.envMap,x=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nM(r,e,t,n){let i={},s={};function a(y,S){const x=S.program;n.uniformBlockBinding(y,x,i[y.id])}function o(y,S){let x=i[y.id];x===void 0&&(m(y),x=l(y),i[y.id]=x,y.addEventListener("dispose",p));const E=S.program;n.updateUBOMapping(y,E);const b=e.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){const S=r.createBuffer(),x=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,x,E),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){const S=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,v=x.length;b<v;b++){const M=x[b];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)u(M[C],b,C,E);else u(M,b,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,S,x,E){if(f(y,S,x,E)===!0){const b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){const A=v[C],L=_(A,!0);d(A,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,y.__data)}}function d(y,S,x){typeof y=="number"||typeof y=="boolean"?S[x]=y:y.isMatrix3?(S[x]=y.elements[0],S[x+1]=y.elements[1],S[x+2]=y.elements[2],S[x+3]=0,S[x+4]=y.elements[3],S[x+5]=y.elements[4],S[x+6]=y.elements[5],S[x+7]=0,S[x+8]=y.elements[6],S[x+9]=y.elements[7],S[x+10]=y.elements[8],S[x+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-x),x):y.toArray(S,x)}function f(y,S,x,E){const b=y.value,v=S+"_"+x;if(Array.isArray(b)){E[v]===void 0&&(E[v]=[]);const M=E[v];let C=!1;for(let A=0;A<b.length;A++)h(b[A],M,A)===!0&&(C=!0);return C}return h(b,E,v)}function h(y,S,x){if(S[x]===void 0)return typeof y=="number"||typeof y=="boolean"?S[x]=y:ArrayBuffer.isView(y)?S[x]=y.slice():S[x]=y.clone(),!0;{const E=S[x];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){const S=y.uniforms;let x=0;const E=16;for(let v=0,M=S.length;v<M;v++){const C=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,L=C.length;A<L;A++){const N=C[A],H=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(S[v])||Array.isArray(N.value);let U=x;for(let O=0,J=H.length;O<J;O++){const W=H[O],P=_(W,D),Q=x%E,be=Q%P.boundary,Ne=Q+be;x+=be,Ne!==0&&E-Ne<P.storage&&(x+=E-Ne),O===0&&(U=x),x+=P.storage}const k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((x-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}const b=x%E;return b>0&&(x+=E-b),y.__size=x,y.__cache={},this}function _(y,S){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(y){const S=y.target;S.removeEventListener("dispose",p),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function g(){for(const y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:a,update:o,dispose:g}}const iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function rM(){return Pi===null&&(Pi=new d1(iM,16,16,xs,Vi),Pi.name="DFG_LUT",Pi.minFilter=Bn,Pi.magFilter=Bn,Pi.wrapS=rr,Pi.wrapT=rr,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class sM{constructor(e={}){const{canvas:t=Fv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ii}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=h,p=new Set([tf,ef,jh]),g=new Set([ii,Gi,mo,ha,Jh,Qh]),y=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,b=null;const v=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,N=null,H=null,D=null,U=null;this._outputColorSpace=jn;let k=0,O=0,J=null,W=-1,P=null;const Q=new Ft,be=new Ft;let Ne=null;const Y=new mt(0);let le=0,Me=t.width,Ae=t.height,ge=1,Ie=null,pt=null;const Ue=new Ft(0,0,Me,Ae),We=new Ft(0,0,Me,Ae);let De=!1;const j=new vo,ce=new af;let ue=!1,z=!1;const de=new Dt,Xe=new G,Oe=new Ft,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function et(){return J===null?ge:1}let B=n;function it(T,F){return t.getContext(T,F)}let Ye,$e,pe,ht,ze,qe,R,w,X,ae,re,me,ye,q,te,fe,I,ee,Z,_e,he,ve,oe;try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yh}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ie,!1),B===null){const F="webgl2";if(B=it(F,T),B===null)throw it(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(T){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),_t("WebGLRenderer: "+T.message),T}function xe(){Ye=new l2(B),Ye.init(),he=new KS(B,Ye),$e=new Jy(B,Ye,e,he),pe=new $S(B,Ye),$e.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),U=B.createFramebuffer(),ht=new h2(B),ze=new NS,qe=new YS(B,Ye,pe,ze,$e,he,ht),R=new o2(A),w=new dx(B),ve=new Ky(B,w),X=new c2(B,w,ht,ve),ae=new d2(B,X,w,ve,ht),ee=new f2(B,$e,qe),te=new Qy(ze),re=new DS(A,R,Ye,$e,ve,te),me=new tM(A,ze),ye=new US,q=new HS(Ye),I=new Yy(A,R,pe,ae,m,l),fe=new qS(A,ae,$e),oe=new nM(B,ht,$e,pe),Z=new Zy(B,Ye,ht),_e=new u2(B,Ye,ht),ht.programs=re.programs,A.capabilities=$e,A.extensions=Ye,A.properties=ze,A.renderLists=ye,A.shadowMap=fe,A.state=pe,A.info=ht}_!==ii&&(C=new m2(_,t.width,t.height,o,i,s));const se=new jS(A,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(Me,Ae,!1))},this.getSize=function(T){return T.set(Me,Ae)},this.setSize=function(T,F,K=!0){if(se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Ae=F,t.width=Math.floor(T*ge),t.height=Math.floor(F*ge),K===!0&&(t.style.width=T+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Me*ge,Ae*ge).floor()},this.setDrawingBufferSize=function(T,F,K){Me=T,Ae=F,ge=K,t.width=Math.floor(T*K),t.height=Math.floor(F*K),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Ue)},this.setViewport=function(T,F,K,V){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,F,K,V),pe.viewport(Q.copy(Ue).multiplyScalar(et()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,F,K,V){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,F,K,V),pe.scissor(be.copy(We).multiplyScalar(et()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){pe.setScissorTest(De=T)},this.setOpaqueSort=function(T){Ie=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,K=!0){let V=0;if(T){let $=!1;if(J!==null){const we=J.texture.format;$=p.has(we)}if($){const we=J.texture.type,Be=g.has(we),Ee=I.getClearColor(),Pe=I.getClearAlpha(),Ve=Ee.r,je=Ee.g,ct=Ee.b;Be?(y[0]=Ve,y[1]=je,y[2]=ct,y[3]=Pe,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=Ve,S[1]=je,S[2]=ct,S[3]=Pe,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}F&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),I.dispose(),ye.dispose(),q.dispose(),qe.dispose(),ze.dispose(),R.dispose(),ae.dispose(),X.dispose(),ve.dispose(),oe.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Et),se.removeEventListener("sessionend",xt),Zt.stop()};function ne(T){T.preventDefault(),gd("WebGLRenderer: Context Lost."),L=!0}function Se(){gd("WebGLRenderer: Context Restored."),L=!1;const T=ht.autoReset,F=fe.enabled,K=fe.autoUpdate,V=fe.needsUpdate,$=fe.type;xe(),ht.autoReset=T,fe.enabled=F,fe.autoUpdate=K,fe.needsUpdate=V,fe.type=$}function ie(T){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){const F=T.target;F.removeEventListener("dispose",Ce),ot(F)}function ot(T){Qe(T),ze.remove(T)}function Qe(T){const F=ze.get(T).programs;F!==void 0&&(F.forEach(function(K){re.releaseProgram(K)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,K,V,$,we){F===null&&(F=Ge);const Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=hi(T,F,K,V,$);pe.setMaterial(V,Be);let Pe=K.index,Ve=1;if(V.wireframe===!0){if(Pe=X.getWireframeAttribute(K),Pe===void 0)return;Ve=2}const je=K.drawRange,ct=K.attributes.position;let ke=je.start*Ve,ut=(je.start+je.count)*Ve;we!==null&&(ke=Math.max(ke,we.start*Ve),ut=Math.min(ut,(we.start+we.count)*Ve)),Pe!==null?(ke=Math.max(ke,0),ut=Math.min(ut,Pe.count)):ct!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,ct.count));const qt=ut-ke;if(qt<0||qt===1/0)return;ve.setup($,V,Ee,K,Pe);let Rt,Tt=Z;if(Pe!==null&&(Rt=w.get(Pe),Tt=_e,Tt.setIndex(Rt)),$.isMesh)V.wireframe===!0?(pe.setLineWidth(V.wireframeLinewidth*et()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if($.isLine){let mn=V.linewidth;mn===void 0&&(mn=1),pe.setLineWidth(mn*et()),$.isLineSegments?Tt.setMode(B.LINES):$.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else $.isPoints?Tt.setMode(B.POINTS):$.isSprite&&Tt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const mn=$._multiDrawStarts,He=$._multiDrawCounts,wn=$._multiDrawCount,vt=Pe?w.get(Pe).bytesPerElement:1,Xr=ze.get(V).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)Xr.setValue(B,"_gl_DrawID",gn),Tt.render(mn[gn]/vt,He[gn])}else if($.isInstancedMesh)Tt.renderInstances(ke,qt,$.count);else if(K.isInstancedBufferGeometry){const mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,mn);Tt.renderInstances(ke,qt,He)}else Tt.render(ke,qt)};function Ct(T,F,K,V){N!==null&&T.isNodeMaterial&&N.setObject(V,T),ue===!0&&te.setState(T,K,!1),T.transparent===!0&&T.side===tr&&T.forceSinglePass===!1?(T.side=Vn,T.needsUpdate=!0,$n(T,F,V),T.side=vs,T.needsUpdate=!0,$n(T,F,V),T.side=tr):$n(T,F,V)}this.compile=function(T,F,K=null){K===null&&(K=T),N!==null&&N.renderStart(T,F,K),b=q.get(K),b.init(F),M.push(b),K.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),T!==K&&T.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),z=this.localClippingEnabled,ue=te.init(this.clippingPlanes,z),ue===!0&&te.setGlobalState(this.clippingPlanes,F),N!==null&&fe.render(b.state.shadowsArray,K,F);const V=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const we=$.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){const Ee=we[Be];Ct(Ee,K,F,$),V.add(Ee)}else Ct(we,K,F,$),V.add(we)}),b=M.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(T,F,K=null){const V=this.compile(T,F,K);return new Promise($=>{function we(){if(V.forEach(function(Be){const Pe=ze.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&V.delete(Be)}),V.size===0){$(T);return}setTimeout(we,10)}Ye.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Wt=null;function Pt(T){Wt&&Wt(T)}function Et(){Zt.stop()}function xt(){Zt.start()}const Zt=new Nm;Zt.setAnimationLoop(Pt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){Wt=T,se.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},se.addEventListener("sessionstart",Et),se.addEventListener("sessionend",xt),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(T,F);const K=se.enabled===!0&&se.isPresenting===!0,V=C!==null&&(J===null||K)&&C.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,J),b=q.get(T,M.length),b.init(F),b.state.textureUnits=qe.getTextureUnits(),M.push(b),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ce.setFromArrayCamera(F):j.setFromProjectionMatrix(de,Ri,F.reversedDepth),z=this.localClippingEnabled,ue=te.init(this.clippingPlanes,z),E=ye.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Be=A.xr.getDepthSensingMesh();Be!==null&&wt(Be,F,-1/0,A.sortObjects)}wt(T,F,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Ie,pt),Ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ze&&I.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ue===!0&&te.beginShadows();const $=b.state.shadowsArray;if(fe.render($,T,F),ue===!0&&te.endShadows(),(V&&C.hasRenderPass())===!1){const Be=E.opaque,Ee=E.transmissive;if(b.setupLights(),F.isArrayCamera){const Pe=F.cameras;if(Ee.length>0)for(let Ve=0,je=Pe.length;Ve<je;Ve++){const ct=Pe[Ve];qn(Be,Ee,T,ct)}Ze&&I.render(T);for(let Ve=0,je=Pe.length;Ve<je;Ve++){const ct=Pe[Ve];pn(E,T,ct,ct.viewport)}}else Ee.length>0&&qn(Be,Ee,T,F),Ze&&I.render(T),pn(E,T,F)}J!==null&&O===0&&(qe.updateMultisampleRenderTarget(J),qe.updateRenderTargetMipmap(J)),V&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),ve.resetDefaultState(),W=-1,P=null,M.pop(),M.length>0?(b=M[M.length-1],qe.setTextureUnits(b.state.textureUnits),ue===!0&&te.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function wt(T,F,K,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Be=F.isArrayCamera?ce:j;if(!T.frustumCulled||T.intersectsFrustum(Be)){V&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);const Ee=ae.update(T),Pe=T.material;Pe.visible&&E.push(T,Ee,Pe,K,Oe.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Be=F.isArrayCamera?ce:j;if(!T.frustumCulled||T.intersectsFrustum(Be)){const Ee=ae.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Oe.copy(Ee.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Pe)){const Ve=Ee.groups;for(let je=0,ct=Ve.length;je<ct;je++){const ke=Ve[je],ut=Pe[ke.materialIndex];ut&&ut.visible&&E.push(T,Ee,ut,K,Oe.z,ke,F)}}else Pe.visible&&E.push(T,Ee,Pe,K,Oe.z,null,F)}}}const we=T.children;for(let Be=0,Ee=we.length;Be<Ee;Be++)wt(we[Be],F,K,V)}function pn(T,F,K,V){const{opaque:$,transmissive:we,transparent:Be}=T;b.setupLightsView(K),ue===!0&&te.setGlobalState(A.clippingPlanes,K),V&&pe.viewport(Q.copy(V)),$.length>0&&zt($,F,K),we.length>0&&zt(we,F,K),Be.length>0&&zt(Be,F,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qn(T,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){const ke=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new ki(1,1,{generateMipmaps:!0,type:ke?Vi:ii,minFilter:sr,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const we=b.state.transmissionRenderTarget[V.id],Be=V.viewport||Q;we.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);const Ee=A.getRenderTarget(),Pe=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(Y),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&I.render(K);const je=A.toneMapping;A.toneMapping=lr;const ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),ue===!0&&te.setGlobalState(A.clippingPlanes,V),zt(T,K,V),qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,qt=F.length;ut<qt;ut++){const Rt=F[ut],{object:Tt,geometry:mn,material:He,group:wn}=Rt;if(He.side===tr&&Tt.layers.test(V.layers)){const vt=He.side;He.side=Vn,He.needsUpdate=!0,Xt(Tt,K,V,mn,He,wn),He.side=vt,He.needsUpdate=!0,ke=!0}}ke===!0&&(qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we))}A.setRenderTarget(Ee,Pe,Ve),A.setClearColor(Y,le),ct!==void 0&&(V.viewport=ct),A.toneMapping=je}function zt(T,F,K){const V=F.isScene===!0?F.overrideMaterial:null;for(let $=0,we=T.length;$<we;$++){const Be=T[$],{object:Ee,geometry:Pe,group:Ve}=Be;let je=Be.material;je.allowOverride===!0&&V!==null&&(je=V),Ee.layers.test(K.layers)&&Xt(Ee,F,K,Pe,je,Ve)}}function Xt(T,F,K,V,$,we){N!==null&&$.isNodeMaterial&&N.setObject(T,$),T.onBeforeRender(A,F,K,V,$,we),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(A,F,K,V,T,we),$.transparent===!0&&$.side===tr&&$.forceSinglePass===!1?($.side=Vn,$.needsUpdate=!0,A.renderBufferDirect(K,F,V,$,T,we),$.side=vs,$.needsUpdate=!0,A.renderBufferDirect(K,F,V,$,T,we),$.side=tr):A.renderBufferDirect(K,F,V,$,T,we),T.onAfterRender(A,F,K,V,$,we)}function Jt(T){let F=0;for(const K of T)K.texture!==null&&F++;return F}function $n(T,F,K){F.isScene!==!0&&(F=Ge);const V=ze.get(T),$=b.state.lights,we=b.state.shadowsArray,Be=$.state.version,Ee=re.getParameters(T,$.state,we,F,K,b.state.lightProbeGridArray),Pe=re.getProgramCacheKey(Ee);let Ve=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,je),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ce),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let ct=Ve.get(Pe);if(ct!==void 0){if(V.currentProgram===ct&&V.lightsStateVersion===Be)return kt(T,Ee),ct}else Ee.uniforms=re.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,K,Ee),T.onBeforeCompile(Ee,A),ct=re.acquireProgram(Ee,Pe),Ve.set(Pe,ct),V.uniforms=Ee.uniforms;const ke=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=te.uniform),kt(T,Ee),V.needsLights=Co(T),V.lightsStateVersion=Be,V.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),V.numLightProbeGrids=Jt(b.state.lightProbeGridArray),V.currentProgram=ct,V.uniformsList=null,ct}function bs(T,F,K,V,$){const we=ze.get(T),Be=we.currentProgram.id+","+V+","+$;let Ee=we.programVariants.get(Be);return Ee===void 0?(Ee=$n(T,F,K),we.programVariants.set(Be,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=V,we.toneMapping=$),Ee}function Qt(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Ll.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function kt(T,F){const K=ze.get(T);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function hi(T,F,K,V,$){F.isScene!==!0&&(F=Ge),qe.resetTextureUnits();const we=F.fog,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Ee=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ft.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=R.get(V.envMap||Be,Pe),je=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ke=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,qt=!!K.morphAttributes.color;let Rt=lr;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mn=Tt!==void 0?Tt.length:0,He=ze.get(V),wn=b.state.lights;if(ue===!0&&(z===!0||T!==P)){const Nt=T===P&&V.id===W;te.setState(V,T,Nt)}let vt=!1,Xr=!1;V.version===He.__version?He.needsLights&&He.lightsStateVersion!==wn.state.version||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==Ve||V.fog===!0&&He.fog!==we||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==te.numPlanes||He.numIntersection!==te.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==ct||He.morphTargets!==ke||He.morphNormals!==ut||He.morphColors!==qt||He.morphTargetsCount!==mn||He.numLightProbeGrids!==Jt(b.state.lightProbeGridArray)?vt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Rt)&&(Xr=!0):(vt=!0,He.__version=V.version);let gn=He.currentProgram;(vt===!0||Xr===!0)&&(gn=Xr===!0?bs(V,F,$,Ee,Rt):$n(V,F,$),N&&V.isNodeMaterial&&N.onUpdateProgram(V,gn,He));let Po=!1,mr=!1,qr=!1;const gt=gn.getUniforms(),cn=He.uniforms;if(pe.useProgram(gn.program)&&(Po=!0,mr=!0,qr=!0),V.id!==W&&(W=V.id,mr=!0),Po||P!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",T.projectionMatrix),gt.setValue(B,"viewMatrix",T.matrixWorldInverse);const rn=gt.map.cameraPosition;rn!==void 0&&rn.setValue(B,Xe.setFromMatrixPosition(T.matrixWorld)),$e.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),P!==T&&(P=T,mr=!0,qr=!0)}if(He.needsLights&&(wn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",wn.state.sunShadowMap,qe),wn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",wn.state.directionalShadowMap,qe),wn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",wn.state.spotShadowMap,qe),wn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",wn.state.pointShadowMap,qe)),$.isSkinnedMesh){gt.setOptional(B,$,"bindMatrix"),gt.setOptional(B,$,"bindMatrixInverse");const Nt=$.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(B,"boneTexture",Nt.boneTexture,qe))}$.isBatchedMesh&&(gt.setOptional(B,$,"batchingTexture"),gt.setValue(B,"batchingTexture",$._matricesTexture,qe),gt.setOptional(B,$,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",$._indirectTexture,qe),gt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",$._colorsTexture,qe));const yi=K.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ee.update($,K,gn),(mr||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,gt.setValue(B,"receiveShadow",$.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=rM()),mr){if(gt.setValue(B,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&va(cn,qr),we&&V.fog===!0&&me.refreshFogUniforms(cn,we),me.refreshMaterialUniforms(cn,V,ge,Ae,b.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Nt=x;let rn=0;for(const qi of b.state.lightProbeGridArray)qi.texture!==null&&(Nt.textures[rn]=qi.texture,Nt.min[rn]=qi.boundingBox.min,Nt.max[rn]=qi.boundingBox.max,Nt.resolution[rn]=qi.resolution,rn++);for(const qi in Nt)Nt[qi].length=rn;cn.probesSH.value=Nt.textures,cn.probesMin.value=Nt.min,cn.probesMax.value=Nt.max,cn.probesResolution.value=Nt.resolution}Ll.upload(B,Qt(He),cn,qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ll.upload(B,Qt(He),cn,qe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(B,"center",$.center),gt.setValue(B,"modelViewMatrix",$.modelViewMatrix),gt.setValue(B,"normalMatrix",$.normalMatrix),gt.setValue(B,"modelMatrix",$.matrixWorld),V.uniformsGroups!==void 0){const Nt=V.uniformsGroups;for(let rn=0,qi=Nt.length;rn<qi;rn++){const yf=Nt[rn];oe.update(yf,gn),oe.bind(yf,gn)}}return gn}function va(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Co(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,F,K){const V=ze.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=F,ze.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const K=ze.get(T);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,K=0){J=T,k=F,O=K;let V=null,$=!1,we=!1;if(T){const Ee=ze.get(T);if(Ee.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,Ee.__webglFramebuffer),Q.copy(T.viewport),be.copy(T.scissor),Ne=T.scissorTest,pe.viewport(Q),pe.scissor(be),pe.setScissorTest(Ne),W=-1;return}else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(Ee.__hasExternalTextures)qe.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const je=T.depthTexture;if(Ee.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);const Ve=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?V=Ve[F][K]:V=Ve[F],$=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?V=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[K]:V=Ve,Q.copy(T.viewport),be.copy(T.scissor),Ne=T.scissorTest}else Q.copy(Ue).multiplyScalar(ge).floor(),be.copy(We).multiplyScalar(ge).floor(),Ne=De;if(K!==0&&(V=H),pe.bindFramebuffer(B.FRAMEBUFFER,V)&&pe.drawBuffers(T,V),pe.viewport(Q),pe.scissor(be),pe.setScissorTest(Ne),$){const Ee=ze.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,K)}else if(we){const Ee=F;for(let Pe=0;Pe<T.textures.length;Pe++){const Ve=ze.get(T.textures[Pe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,K,Ee)}}else if(T!==null&&K!==0){const Ee=ze.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,K)}W=-1};function pr(T){const F=ze.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=$e.textureFormatReadable(T.format),F.__typeReadable=$e.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,K,V,$,we,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){pe.bindFramebuffer(B.FRAMEBUFFER,Pe);try{const Ve=T.textures[Ee],je=Ve.format,ct=Ve.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const ke=pr(Ve);if(ke.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&K>=0&&K<=T.height-$&&B.readPixels(F,K,V,$,he.convert(je),he.convert(ct),we)}finally{const Ve=J!==null?ze.get(J).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,F,K,V,$,we,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(F>=0&&F<=T.width-V&&K>=0&&K<=T.height-$){pe.bindFramebuffer(B.FRAMEBUFFER,Pe);const Ve=T.textures[Ee],je=Ve.format,ct=Ve.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ee);const ke=pr(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(F,K,V,$,he.convert(je),he.convert(ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const qt=J!==null?ze.get(J).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,qt);const Rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bv(B,Rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,K=0){const V=Math.pow(2,-K),$=Math.floor(T.image.width*V),we=Math.floor(T.image.height*V),Be=F!==null?F.x:0,Ee=F!==null?F.y:0;qe.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Be,Ee,$,we),pe.unbindTexture()},this.copyTextureToTexture=function(T,F,K=null,V=null,$=0,we=0){let Be,Ee,Pe,Ve,je,ct,ke,ut,qt;const Rt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(K!==null)Be=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,je=K.min.y,ct=K.isBox3?K.min.z:0;else{const gt=Math.pow(2,-$);Be=Math.floor(Rt.width*gt),Ee=Math.floor(Rt.height*gt),T.isDataArrayTexture?Pe=Rt.depth:T.isData3DTexture?Pe=Math.floor(Rt.depth*gt):Pe=1,Ve=0,je=0,ct=0}V!==null?(ke=V.x,ut=V.y,qt=V.z):(ke=0,ut=0,qt=0);const Tt=he.convert(F.format),mn=he.convert(F.type);let He;F.isData3DTexture?(qe.setTexture3D(F,0),He=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qe.setTexture2DArray(F,0),He=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(F,0),He=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=pe.getParameter(B.UNPACK_ROW_LENGTH),vt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),Xr=pe.getParameter(B.UNPACK_SKIP_PIXELS),gn=pe.getParameter(B.UNPACK_SKIP_ROWS),Po=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(B.UNPACK_SKIP_ROWS,je),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);const mr=T.isDataArrayTexture||T.isData3DTexture,qr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const gt=ze.get(T),cn=ze.get(F),yi=ze.get(gt.__renderTarget),Nt=ze.get(cn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,yi.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let rn=0;rn<Pe;rn++)mr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,$,ct+rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,we,qt+rn)),B.blitFramebuffer(Ve,je,Ve+Be,je+Ee,ke,ut,ke+Be,ut+Ee,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||ze.has(T)){const gt=ze.get(T),cn=ze.get(F);pe.bindFramebuffer(B.READ_FRAMEBUFFER,D),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let yi=0;yi<Pe;yi++)mr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,$,ct+yi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,$),qr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,we,qt+yi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,we),$!==0?B.blitFramebuffer(Ve,je,Ve+Be,je+Ee,ke,ut,ke+Be,ut+Ee,B.COLOR_BUFFER_BIT,B.NEAREST):qr?B.copyTexSubImage3D(He,we,ke,ut,qt+yi,Ve,je,Be,Ee):B.copyTexSubImage2D(He,we,ke,ut,Ve,je,Be,Ee);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qr?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,mn,Rt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,Rt.data):B.texSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,mn,Rt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,ke,ut,Be,Ee,Tt,mn,Rt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,ke,ut,Rt.width,Rt.height,Tt,Rt.data):B.texSubImage2D(B.TEXTURE_2D,we,ke,ut,Be,Ee,Tt,mn,Rt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,wn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Xr),pe.pixelStorei(B.UNPACK_SKIP_ROWS,gn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,Po),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(He),pe.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){k=0,O=0,J=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const aM=`
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`,oM=`
  precision highp float;
  uniform sampler2D uMap;
  uniform vec2  uTexel;
  uniform vec3  uLight;       // light position, in plane space (-1..1, z toward viewer)
  uniform vec3  uLightColor;
  uniform vec3  uAmbient;
  uniform float uRelief;
  uniform float uSheen;       // 0..1 position of a sweeping highlight band
  uniform float uOpacity;
  uniform float uKeyWhite;    // 1 = treat near-white as background (packshots)
  uniform float uMetal;       // how much of the surface is treated as metal
  uniform float uGloss;
  uniform vec3  uPaper;       // sampled background colour of a packshot
  varying vec2 vUv;

  float lum(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
  float h(vec2 uv){ vec4 t = texture2D(uMap, uv); return lum(t.rgb) * t.a; }

  void main(){
    vec4 tex = texture2D(uMap, vUv);
    float a = tex.a;
    if (a < .01) discard;
    if (uKeyWhite < .5) a = smoothstep(.3, .95, a);   // a clean edge: no pale fringe on dark grounds

    // normals from the engraving
    float hx = h(vUv + vec2(uTexel.x,0.)) - h(vUv - vec2(uTexel.x,0.));
    float hy = h(vUv + vec2(0.,uTexel.y)) - h(vUv - vec2(0.,uTexel.y));
    vec3 N = normalize(vec3(-hx * uRelief, -hy * uRelief, 1.0));

    vec3 P = vec3(vUv * 2. - 1., 0.);
    vec3 L = normalize(uLight - P);
    vec3 V = vec3(0.,0.,1.);
    vec3 H = normalize(L + V);

    float metal = uMetal;
    float keep = 1.;      // 1 = the piece, 0 = paper
    float shade = 0.;     // the piece's own cast shadow, kept as transparency
    if (uKeyWhite > .5) {
      float d = distance(tex.rgb, uPaper);
      keep = smoothstep(.06, .17, d);
      float dark = clamp((lum(uPaper) - lum(tex.rgb)) * 2.6, 0., 1.);
      shade = dark * (1. - keep);
      metal *= keep;
      vec2 e = min(vUv, 1. - vUv);
      float edge = smoothstep(0., .05, min(e.x, e.y));
      keep *= edge; shade *= edge;
    }

    float diff = max(dot(N, L), 0.);
    float spec = pow(max(dot(N, H), 0.), uGloss) * 1.6;
    float fres = pow(1. - max(dot(N, V), 0.), 2.);
    // sweeping band, like light travelling across foil as you scroll
    float band = smoothstep(.14, 0., abs((vUv.x + (1. - vUv.y)) * .5 - uSheen)) * .55;

    vec3 base = tex.rgb;
    vec3 goldSpec = mix(vec3(1.), base * 1.6 + .15, .55);   // metals tint their own highlights
    vec3 col = base * (uAmbient + diff * uLightColor * .55);
    col += (spec * uLightColor + band * uLightColor + fres * .25) * goldSpec * metal;
    col = mix(base, col, max(metal, .35));
    if (uKeyWhite > .5) {
      float alpha = max(keep, shade * .55);
      col = mix(vec3(.06,.05,.045), col, keep / max(alpha, .001));
      gl_FragColor = vec4(col, alpha * a * uOpacity);
      return;
    }
    gl_FragColor = vec4(col, a * uOpacity);
  }
`,lM=new ax;function cM(r){const e=document.createElement("canvas"),t=24;e.width=e.height=200;const n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(r,0,0,200,200);const i=[];for(const[o,l]of[[0,0],[200-t,0],[0,200-t],[200-t,200-t]]){const c=n.getImageData(o,l,t,t).data;for(let u=0;u<c.length;u+=4)i.push([c[u],c[u+1],c[u+2]])}const s=o=>{const l=i.map(c=>c[o]).sort((c,u)=>c-u);return l[l.length>>1]/255},a=o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4;return[a(s(0)),a(s(1)),a(s(2))]}const Mo={daylight:{label:"Daylight",color:[1,.98,.95],ambient:[.78,.78,.78],gloss:60,bg:"#e9e6e1"},golden:{label:"Golden hour",color:[1.15,.86,.58],ambient:[.7,.6,.5],gloss:40,bg:"#e6d6c2"},candle:{label:"Candlelight",color:[1.2,.72,.38],ambient:[.42,.33,.27],gloss:28,bg:"#3a2c24"},studio:{label:"Studio",color:[1.25,1.25,1.3],ambient:[.88,.88,.9],gloss:90,bg:"#f1f0ee"},evening:{label:"Evening",color:[.8,.85,1.05],ambient:[.36,.38,.46],gloss:50,bg:"#2c2e33"}};class Wm{constructor(e,{dpr:t=Math.min(devicePixelRatio,2),transparent:n=!0}={}){this.canvas=e,this.renderer=new sM({canvas:e,antialias:!0,alpha:n,powerPreference:"high-performance"}),this.renderer.setPixelRatio(t),this.renderer.setClearColor(0,0),this.scene=new i1,this.camera=new Ti(30,1,1,1e4),this.items=[],this.light=new G(.4,.6,1.4),this.lightTarget=this.light.clone(),this.preset=Mo.daylight,this._raf=0,this._dead=!1,this.resize(),this._onResize=()=>this.resize(),addEventListener("resize",this._onResize)}async add(e,t={}){const n=await lM.loadAsync(e);n.colorSpace=jn,n.anisotropy=4;const{width:i,height:s}=n.image,a=t.keyWhite?cM(n.image):[1,1,1],o=new fr({vertexShader:aM,fragmentShader:oM,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:n},uTexel:{value:new Te((t.keyWhite?3:1.5)/i,(t.keyWhite?3:1.5)/s)},uPaper:{value:new G(...a)},uLight:{value:this.light},uLightColor:{value:new G(...this.preset.color)},uAmbient:{value:new G(...this.preset.ambient)},uRelief:{value:t.relief??9},uSheen:{value:-1},uOpacity:{value:1},uKeyWhite:{value:t.keyWhite?1:0},uMetal:{value:t.metal??1},uGloss:{value:this.preset.gloss}}}),l=new Wi(new Ao(1,1),o);return l.userData.aspect=i/s,this.scene.add(l),this.items.push(l),l}place(e,{x:t,y:n,w:i,rx:s=0,ry:a=0,rz:o=0,opacity:l=1}){const c=i/e.userData.aspect;e.scale.set(i,c,1),e.position.set(t-this.w/2,this.h/2-n,0),e.rotation.set(s,a,o),e.material.uniforms.uOpacity.value=l}setLight(e){const t=Mo[e];if(t){this.preset=t;for(const n of this.items)n.material.uniforms.uLightColor.value.set(...t.color),n.material.uniforms.uAmbient.value.set(...t.ambient),n.material.uniforms.uGloss.value=t.gloss}}setSheen(e){for(const t of this.items)t.material.uniforms.uSheen.value=e}pointLight(e,t){this.lightTarget.set(e*1.6,t*1.6,1.25)}resize(){const e=this.canvas.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.renderer.setSize(this.w,this.h,!1);const t=this.camera.fov*Math.PI/180;this.camera.aspect=this.w/this.h,this.camera.position.z=this.h/2/Math.tan(t/2),this.camera.near=this.camera.position.z*.35,this.camera.far=this.camera.position.z*2,this.camera.updateProjectionMatrix()}start(e){const t=n=>{this._dead||(this.paused||(this.light.lerp(this.lightTarget,.08),e&&e(n),this.renderer.render(this.scene,this.camera)),this._raf=requestAnimationFrame(t))};this._raf=requestAnimationFrame(t)}destroy(){this._dead=!0,cancelAnimationFrame(this._raf),removeEventListener("resize",this._onResize);for(const e of this.items)e.material.uniforms.uMap.value.dispose(),e.material.dispose(),e.geometry.dispose();this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}function Xm(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}const vh=new Set,ka={x:0,y:0,live:!1};let Ra=null,pl=null,f0=!1;const d0=r=>Math.max(-1,Math.min(1,r));function uM(r){if(r.beta==null||r.gamma==null)return;const e=screen.orientation&&screen.orientation.angle||window.orientation||0;let t=r.gamma,n=r.beta;e===90?(t=r.beta,n=-r.gamma):(e===-90||e===270)&&(t=-r.beta,n=r.gamma),Ra===null&&(Ra=n,pl=t),Ra+=(n-Ra)*.004,pl+=(t-pl)*.002,ka.x=d0((t-pl)/30),ka.y=d0(-(n-Ra)/30),ka.live=!0,vh.forEach(i=>i(ka))}function xh(){addEventListener("deviceorientation",uM,!0)}const li={state:ka,get supported(){return typeof DeviceOrientationEvent<"u"&&matchMedia("(pointer: coarse)").matches},on(r){return vh.add(r),()=>vh.delete(r)},async request(){if(!(f0||!li.supported)){f0=!0;try{typeof DeviceOrientationEvent.requestPermission=="function"?await DeviceOrientationEvent.requestPermission()==="granted"&&xh():xh()}catch{}}}};if(li.supported&&(xh(),typeof DeviceOrientationEvent.requestPermission=="function")){const r=()=>{li.request(),removeEventListener("touchend",r,!0),removeEventListener("click",r,!0)};addEventListener("touchend",r,!0),addEventListener("click",r,!0)}const hM=r=>r.media.pack[0].src.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/"),fM=r=>ai.find(e=>e.id===r);function df(r,{pieces:e=!0,focus:t=null,open:n=!1,cls:i=""}={}){return`
  <div class="logo ${i}${n?" is-open":""}" data-logo="${r.id}" style="--ar:${r.ar}">
    <img class="logo__img" src="${r.img}" alt="" draggable="false" />
    <canvas class="logo__gl" aria-hidden="true"></canvas>
    ${e?r.pieces.map(([s,a,o,l],c)=>{const u=fM(s);return`
    <a class="logo__piece${s===t?" is-focus":""}" href="#/piece/${s}" style="--x:${a}%;--y:${o}%;--s:${l};--i:${c}">
      <img src="${hM(u)}" alt="${u.name}" loading="lazy" draggable="false" /><span>${u.name}</span></a>`}).join(""):""}
  </div>`}const dM=r=>tc.find(e=>e.id===r);function pf(r,{tapToOpen:e=!0}={}){const t=[...r.querySelectorAll(".logo")],n=[],i=Xm(),s=matchMedia("(pointer: coarse)").matches;let a=!1;const o=t.map(_=>{const p=dM(_.dataset.logo),g={el:_,sym:p,stage:null,mesh:null,visible:!1,lx:0,ly:.3};if(i){const y=_.querySelector(".logo__gl");g.stage=new Wm(y),g.stage.add(p.img,{relief:7,metal:1}).then(S=>{g.mesh=S,g.drawn=0}).catch(()=>_.classList.remove("is-lit")),y.addEventListener("webglcontextlost",()=>{_.classList.remove("is-lit"),g.mesh=null}),g.stage.paused=!0,g.stage.start(()=>{if(!g.mesh)return;const{w:S,h:x}=g.stage;g.stage.pointLight(g.lx,g.ly);const E=a?-li.state.y*.18:0,b=a?li.state.x*.28:0;g.stage.place(g.mesh,{x:S/2,y:x/2,w:Math.min(S,x*p.ar)/1.08,rx:E,ry:b}),g.stage.setSheen(.5+g.lx*.45),++g.drawn===2&&_.classList.add("is-lit")})}return g}),l=new IntersectionObserver(_=>_.forEach(p=>{const g=o.find(y=>y.el===p.target);g&&(g.visible=p.isIntersecting,g.stage&&(g.stage.paused=!p.isIntersecting))}),{rootMargin:"100px"});o.forEach(_=>l.observe(_.el));const c=_=>{a||o.forEach(p=>{if(!p.visible)return;const g=p.el.getBoundingClientRect();p.lx=Math.max(-1.4,Math.min(1.4,(_.clientX-g.left)/g.width*2-1)),p.ly=Math.max(-1.4,Math.min(1.4,-((_.clientY-g.top)/g.height*2-1))),p.el.style.setProperty("--lx",((p.lx+1)*50).toFixed(1)+"%"),p.el.style.setProperty("--ly",((1-p.ly)*50).toFixed(1)+"%")})};addEventListener("pointermove",c,{passive:!0}),n.push(()=>removeEventListener("pointermove",c)),n.push(li.on(_=>{a=!0,o.forEach(p=>{p.lx=_.x*1.3,p.ly=.35+_.y*1.1,p.el.style.setProperty("--lx",((p.lx+1)*50).toFixed(1)+"%"),p.el.style.setProperty("--ly",((1-p.ly)*50).toFixed(1)+"%"),p.el.style.setProperty("--tx",_.x.toFixed(3)),p.el.style.setProperty("--ty",_.y.toFixed(3))})}));let u=performance.now(),d;const f=_=>{!a&&_-h>2500&&o.forEach((p,g)=>{const y=(_-u)/1e3+g*1.3;p.lx=Math.sin(y*.55)*.9,p.ly=.35+Math.cos(y*.4)*.35}),d=requestAnimationFrame(f)};let h=-1e9;const m=()=>h=performance.now();return addEventListener("pointermove",m,{passive:!0}),d=requestAnimationFrame(f),n.push(()=>{cancelAnimationFrame(d),removeEventListener("pointermove",m)}),e&&t.forEach(_=>{if(s){const p=g=>{if(g.target.closest(".logo__piece")&&_.classList.contains("is-open"))return;g.preventDefault();const y=_.classList.contains("is-open");t.forEach(S=>S.classList.remove("is-open")),_.classList.toggle("is-open",!y)};_.addEventListener("click",p),n.push(()=>_.removeEventListener("click",p))}else{const p=()=>_.classList.add("is-open"),g=()=>_.classList.remove("is-open");_.addEventListener("pointerenter",p),_.addEventListener("pointerleave",g),_.addEventListener("focusin",p),_.addEventListener("focusout",g)}}),()=>{l.disconnect(),n.forEach(_=>_()),o.forEach(_=>_.stage&&_.stage.destroy())}}const pM=r=>r.media.pack[0].src.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/"),qm=r=>ai.find(e=>e.id===r),mM='<span class="lockup"><img src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" /><span>DINA SALLAM</span></span>',gM="The perception of unfinished tales, where the imperfections add allure.",$m="Where the imperfections add allure. The elegance of life’s unique journey. Enriched from the treasures of Egypt. Refined everyday pieces, telling a perception of unfinished tales.";function Ym(r,{focus:e=null}={}){return`
  <figure class="bic__art">
    <img class="bic__collage" src="${r.img}" alt="${r.alt}" loading="lazy" />
    ${r.pieces.map(([t,n,i,s],a)=>{const o=qm(t);return`
    <a class="bic__piece${t===e?" is-focus":""}" href="#/piece/${t}" style="--x:${n}%;--y:${i}%;--s:${s};--i:${a}">
      <img src="${pM(o)}" alt="${o.name}" loading="lazy" draggable="false" /><span>${o.name}</span></a>`}).join("")}
  </figure>`}const Km=`
  <span class="sp__tale sp__tale--1"><i>(01)</i>Beings<br/>in context</span>
  <span class="sp__tale sp__tale--2"><i>(02)</i>Beyond the<br/>surface</span>`;function p0(){return`
  <section class="h-hero" data-nav="light">
    <div class="h-hero__frame">
      <video class="h-hero__film" muted playsinline loop autoplay preload="auto" src="/dina-sallam/media/video/reel1.mp4"></video>
      <div class="h-hero__shade"></div>
      <div class="h-hero__foot">
        <h1 class="sr">Dina Sallam, ${pi.name}</h1>
        <a class="btn btn--glass" href="#/collection">Discover the pieces</a>
      </div>
    </div>
  </section>

  <section class="sp sp--opener" data-nav="light" aria-label="Dina Sallam">
    <img class="sp__bg" src="/dina-sallam/media/deck/opener.webp" alt="Two faces in motion, a silver earring" loading="lazy" />
  </section>

  <section class="h-symbols dark" id="tales">
    <div class="h-symbols__head">
      <h2 class="display caps h-symbols__title">The Untold<br/>Tales</h2>
      <div class="h-symbols__tales">${Km}</div>
      <hr class="h-symbols__rule" />
      <span class="h-symbols__by">DINA SALLAM</span>
    </div>
    <div class="h-symbols__row">
      ${tc.map((r,e)=>`
      <div class="h-sym">
        ${df(r,{pieces:!1})}
        <p class="h-sym__txt"><i>0${e+1}</i>${r.meaning}</p>
      </div>`).join("")}
    </div>
    <img class="h-symbols__mark" src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
  </section>

  <section class="h-tale">
    <a class="h-tale__emblem" href="#/map" aria-label="Open the tale map"><img src="/dina-sallam/brand/emblem-ink.png" alt="The Untold Tales emblem" /></a>
    <div class="h-tale__txt">
      <span class="label">The tale of ${pi.place}</span>
      <h2 class="display caps">A city of contrasts</h2>
      <p>${pi.body[0]}</p>
      <p>${pi.body[2]}</p>
    </div>
  </section>

  <section class="bic" aria-labelledby="bic-title">
    <div class="bic__head">
      <span class="label">The first collection</span>
      <h2 class="display caps" id="bic-title">Beings<br/>in Context</h2>
      <p class="lede">${pi.body[1]}</p>
    </div>
    ${pi.chapters.map((r,e)=>`
    <article class="bic__ch${e%2?" is-r":""}">
      ${Ym(r)}
      <div class="bic__txt"><span class="bic__n">(${r.n})</span><p>${r.text}</p>
        <div class="bic__names">${r.pieces.map(([t])=>`<a href="#/piece/${t}" class="label">${qm(t).name}</a>`).join("")}</div></div>
    </article>`).join("")}
    <div class="bic__crafts"><span class="label">The five crafts</span><p>${pi.crafts.join(", ").replace(/, ([^,]*)$/," and $1")}</p></div>
  </section>

  <section class="sp sp--branch dark" aria-label="Where the imperfections add allure">
    <img class="sp__art" src="/dina-sallam/media/deck/branch.webp" alt="Collage: a branch across a woman's face veiled in silver foil" loading="lazy" />
    <p class="sp__manifesto">${$m}</p>
  </section>

  <section class="h-shop" id="collection">
    <div class="h-head">
      <div><span class="label">${pi.name}, ${pi.place}</span><h2 class="display caps">The pieces</h2></div>
      <p class="lede">${pi.lead}</p>
    </div>
    <div class="h-shop__grid">
      ${ai.map(r=>`
      <a class="pc" href="#/piece/${r.id}">
        <div class="pc__img">${$h(r.id)}
          <img class="pack" src="${r.media.pack[0].src}" alt="${r.name} earrings" loading="lazy" />
          <img class="worn" src="${r.media.worn[0].src}" alt="${r.name} worn" loading="lazy" />
        </div>
        <div class="pc__meta"><span class="display">${r.name}</span><span class="label">${Dn(r.price)}</span></div>
      </a>`).join("")}
    </div>
  </section>

  <section class="sp sp--hand" data-nav="light" aria-label="The Untold Tales">
    <img class="sp__bg" src="/dina-sallam/media/deck/hand.webp" alt="A hand under water wearing two gold rings" loading="lazy" />
    <h2 class="sp__untold"><span class="display">THE</span><em>Untold</em><span class="display">TALES</span></h2>
  </section>

  <section class="sp sp--wall" data-nav="light" aria-label="Unlocking the allure">
    <img class="sp__bg" src="/dina-sallam/media/deck/wall.webp" alt="A gold and pearl earring hanging on a sunlit wall" loading="lazy" />
    ${m0()}
  </section>

  <section class="sp sp--treasures" aria-label="Enriched from the treasures of Egypt">
    <img class="sp__art" src="/dina-sallam/media/deck/treasures.webp" alt="Collage: a veiled woman with a bird and purple flowers, enriched from the treasures of Egypt" loading="lazy" />
  </section>

  <section class="sp sp--ear" data-nav="light" aria-label="The Untold Tales, unlocking the allure">
    <img class="sp__bg" src="/dina-sallam/media/deck/ear.webp" alt="An ear with silver climbers, a golden serpent and a purple flower" loading="lazy" />
    ${m0({logo:!0})}
  </section>
  ${rc()}`}function m0({logo:r=!1}={}){return`
    <div class="sp__type">
      <h2 class="display sp__title">THE UNTOLD<br/>TALES</h2>
      ${Km}
      <div class="sp__note sp__note--l"><i>(04)</i><span>The elegance of life. The untold stories.</span><span>${$m}</span><b>${Ar.year}</b></div>
      <div class="sp__note sp__note--a">${gM}</div>
      ${r?`<div class="sp__logo">${mM}</div>`:'<div class="sp__logo sp__logo--mark"><img src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" /></div>'}
      <span class="sp__tale sp__tale--3"><i>(03)</i>Beneath the<br/>riches</span>
      <h3 class="display sp__allure">UNLOCKING THE<br/>ALLURE</h3>
    </div>`}function rc(){const r=(e,t)=>`<div><span class="label">${e}</span>${t.map(([n,i])=>`<a href="${n}">${i}</a>`).join("")}</div>`;return`
  <footer class="foot dark">
    <div class="foot__top">
      <div class="foot__help">
        <span class="label">May we help you?</span>
        <a href="#/contact">Contact us</a><a href="#/faq">FAQ</a>
      </div>
      <form class="foot__news" data-news>
        <span class="label">Sign up for Dina Sallam updates</span>
        <p>New tales, new pieces and private events, first.</p>
        <div class="foot__newsrow"><input type="email" name="email" placeholder="Email address" required aria-label="Email address" /><button class="foot__send" type="submit">Sign up</button></div>
        <label class="check"><input type="checkbox" required /><span>I agree to receive emails and have read the <a href="#/privacy">privacy notice</a>.</span></label>
        <p class="foot__newsmsg" aria-live="polite"></p>
      </form>
    </div>
    <div class="foot__grid">
      ${r("Client services",[["#/delivery","Delivery"],["#/returns","Returns"],["#/care","Jewellery care"],["#/faq","FAQ"]])}
      ${r("The house",[["#/","Home"],["#/about","About Dina Sallam"],["#/map","Tale map"],["#/collection","Beings in Context"]])}
      ${r("Legal",[["#/terms","Terms of sale"],["#/privacy","Privacy and cookies"]])}
      <div><span class="label">Payment</span><p>Apple Pay, Visa, Mastercard, Meeza, mobile wallets, instalments and cash on delivery.</p><p>Delivery included anywhere in Egypt.</p></div>
    </div>
    <div class="foot__base label"><span>© Dina Sallam, ${Ar.year}</span><span>Egypt, EGP</span></div>
    <img class="foot__giant" src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
  </footer>`}function g0(r){const e=[];e.push(pf(r.querySelector(".h-symbols"),{tapToOpen:!1}));const t=new IntersectionObserver(a=>a.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-in"),t.unobserve(o.target))}),{rootMargin:"0px 0px -8% 0px"});r.querySelectorAll(".pc, .h-tale > *, .bic__ch, .h-sym, .sp__type, .sp__manifesto, .sp__untold").forEach(a=>{a.classList.add("fade"),t.observe(a)}),e.push(()=>t.disconnect());const n=[...r.querySelectorAll(".bic__collage")],i=(a,o)=>n.forEach((l,c)=>{const u=c%2?-1:1;l.style.transform=`translate3d(${a*10*u}px, ${o*8}px, 0) scale(1.04)`});e.push(li.on(a=>i(a.x,-a.y)));const s=a=>{li.state.live||i(a.clientX/innerWidth*2-1,a.clientY/innerHeight*2-1)};return addEventListener("pointermove",s,{passive:!0}),e.push(()=>removeEventListener("pointermove",s)),()=>e.forEach(a=>a())}const _M={"al-amal-1":{aspect:1.28217,rings:[[[.6157,.7515],[.6043,.7518],[.5962,.7436],[.5869,.7271],[.5786,.7015],[.53,.6223],[.5248,.6081],[.5247,.5897],[.5322,.5604],[.5512,.5256],[.5614,.4998],[.567,.4652],[.5619,.4267],[.5544,.4011],[.5457,.3814],[.5263,.348],[.5226,.337],[.522,.3095],[.5257,.2899],[.5462,.2546],[.6057,.185],[.625,.152],[.6275,.141],[.6243,.1363],[.5771,.1188],[.5671,.1118],[.5429,.1025],[.5377,.0952],[.5373,.0879],[.54,.0839],[.5457,.0834],[.5743,.0987],[.6214,.1158],[.6343,.1234],[.64,.1218],[.6486,.1087],[.6614,.0955],[.6829,.0833],[.7914,.0829],[.8043,.0873],[.8242,.1026],[.8278,.1099],[.8336,.1337],[.8414,.1479],[.8629,.1694],[.8871,.1984],[.8986,.2133],[.9133,.2399],[.9173,.2729],[.9138,.3132],[.9141,.3352],[.9172,.3462],[.9272,.3645],[.935,.3974],[.9317,.5],[.9229,.5199],[.8929,.563],[.8671,.6109],[.8471,.6405],[.8321,.6538],[.8157,.6601],[.8057,.6669],[.7786,.6719],[.7443,.6845],[.7186,.7141],[.7054,.7234],[.6829,.7241],[.6757,.7205],[.6671,.7205],[.64,.7331],[.6157,.7515]],[[.1729,.9142],[.16,.9089],[.1505,.8974],[.1301,.848],[.0953,.7967],[.0773,.7656],[.0735,.7527],[.0738,.7344],[.0807,.7106],[.103,.6667],[.1128,.6374],[.1135,.6062],[.103,.5586],[.0726,.5018],[.0668,.4835],[.0637,.467],[.0665,.4432],[.0729,.4266],[.0964,.3864],[.1186,.357],[.1503,.3223],[.177,.2656],[.1743,.2588],[.1671,.2563],[.1057,.2122],[.1025,.207],[.1024,.2015],[.1057,.1971],[.1143,.1974],[.1843,.2451],[.1929,.2443],[.21,.2299],[.2414,.221],[.2529,.2249],[.2843,.2249],[.2929,.2211],[.3071,.2207],[.3143,.217],[.3414,.2168],[.3557,.2214],[.3842,.2436],[.3905,.2546],[.402,.2894],[.4084,.3004],[.4686,.362],[.4857,.3768],[.4922,.3919],[.4956,.4121],[.4958,.4304],[.4914,.4689],[.4945,.4799],[.5094,.511],[.517,.5421],[.5171,.5897],[.5148,.6081],[.5171,.63],[.5163,.6502],[.5114,.6667],[.5041,.6795],[.467,.7271],[.4441,.7656],[.4114,.8037],[.3671,.8212],[.3557,.8221],[.3271,.8343],[.2757,.8731],[.2657,.8779],[.2486,.8782],[.24,.8746],[.2195,.8791],[.1943,.8968],[.1814,.9097],[.1729,.9142]],[[.6919,.6337],[.697,.6282],[.6997,.619],[.7022,.5549],[.6971,.5317],[.6914,.5201],[.6862,.5018],[.6877,.4634],[.6718,.4066],[.6784,.3626],[.6785,.3407],[.6648,.2949],[.6666,.2509],[.6623,.2253],[.6617,.2033],[.66,.2005],[.6526,.2106],[.6483,.2234],[.6448,.2674],[.627,.3407],[.6196,.3791],[.6171,.4066],[.6223,.4341],[.6356,.4689],[.6289,.5183],[.6291,.5458],[.6428,.5733],[.6474,.5897],[.651,.6172],[.6557,.6254],[.6614,.6301],[.6743,.6347],[.6919,.6337]],[[.7819,.5696],[.8,.539],[.8088,.5183],[.809,.5055],[.8026,.478],[.8021,.4597],[.809,.4158],[.8057,.4002],[.7918,.3755],[.7835,.3553],[.7835,.3297],[.7925,.3004],[.7923,.2857],[.7899,.2766],[.7547,.2234],[.7426,.207],[.7386,.2052],[.7361,.2088],[.7311,.2454],[.7312,.2821],[.7382,.315],[.7493,.3407],[.7504,.3645],[.759,.4029],[.7591,.4194],[.7527,.4469],[.7527,.4615],[.7573,.4817],[.773,.5275],[.7767,.5678],[.7786,.5709],[.7819,.5696]],[[.2573,.793],[.2643,.7875],[.2722,.7656],[.268,.7399],[.2701,.7015],[.2539,.6557],[.253,.6007],[.2373,.5623],[.2371,.5348],[.2413,.5183],[.2415,.5055],[.2343,.4714],[.2206,.4359],[.2226,.4048],[.2135,.3626],[.2153,.326],[.2129,.3204],[.21,.3194],[.2001,.3352],[.1947,.3571],[.1939,.3956],[.1806,.4505],[.1684,.5128],[.1684,.5495],[.1738,.5769],[.1917,.6154],[.1918,.6447],[.1872,.6758],[.1927,.7106],[.2057,.7327],[.2141,.7674],[.2229,.7828],[.2329,.7889],[.2573,.793]],[[.3528,.7308],[.3711,.6996],[.3791,.6722],[.3794,.6374],[.3777,.6264],[.3887,.5696],[.3886,.5522],[.3814,.5348],[.3671,.5182],[.3585,.5018],[.3584,.4762],[.3652,.4487],[.3649,.4359],[.3614,.4238],[.3457,.3972],[.3257,.3759],[.3071,.362],[.2929,.3388],[.2886,.3363],[.2846,.3773],[.2848,.4121],[.2926,.4432],[.3099,.4744],[.3129,.4908],[.3134,.5183],[.3198,.5458],[.3154,.5879],[.3157,.619],[.3228,.641],[.3343,.6572],[.3404,.6722],[.3417,.7033],[.3467,.7289],[.35,.7326],[.3528,.7308]]]},"al-amal-2":{aspect:1.23344,rings:[[[.6943,.6604],[.67,.6607],[.65,.6498],[.6186,.6372],[.6071,.6376],[.5886,.6489],[.5757,.6504],[.57,.6477],[.5612,.632],[.5534,.5951],[.5419,.5599],[.5105,.4912],[.5068,.4701],[.507,.4489],[.5105,.4384],[.5271,.4155],[.5468,.3961],[.56,.3627],[.5569,.3239],[.5537,.3116],[.5369,.2782],[.5249,.2412],[.5246,.2183],[.5286,.2018],[.5446,.1796],[.5643,.1619],[.6242,.1232],[.6455,.0968],[.6629,.0852],[.6757,.0804],[.7086,.0808],[.7604,.1074],[.7871,.1175],[.8086,.134],[.8243,.1547],[.8433,.2077],[.8857,.2618],[.9057,.293],[.9182,.3222],[.919,.3504],[.9133,.382],[.9133,.4032],[.9299,.4419],[.9339,.4648],[.931,.4965],[.9338,.5511],[.9275,.5704],[.9214,.5793],[.8839,.6109],[.87,.6282],[.8586,.6359],[.8486,.6386],[.8314,.6521],[.82,.6569],[.783,.6567],[.7571,.6419],[.7429,.6372],[.7286,.6371],[.7229,.639],[.7043,.6551],[.6943,.6604]],[[.6977,.5968],[.7011,.5951],[.7022,.5898],[.6942,.5704],[.6936,.5528],[.6992,.5246],[.6994,.507],[.6848,.4577],[.6901,.419],[.687,.4032],[.673,.3715],[.6736,.3627],[.6843,.3252],[.6847,.3011],[.6806,.2835],[.67,.2553],[.6728,.2113],[.6701,.1954],[.6699,.1796],[.6728,.1602],[.6714,.1534],[.6671,.1511],[.6597,.1567],[.6529,.1743],[.6422,.2271],[.6172,.2905],[.6109,.3204],[.6112,.3504],[.6253,.3926],[.625,.4049],[.6171,.4313],[.6137,.4595],[.62,.4824],[.6307,.5035],[.6341,.5229],[.6345,.544],[.6386,.5563],[.6534,.5757],[.68,.5918],[.69,.5963],[.6977,.5968]],[[.7616,.5845],[.77,.5794],[.796,.5528],[.8059,.5299],[.8064,.4912],[.8122,.4472],[.8058,.4155],[.7953,.3908],[.7945,.382],[.7981,.3592],[.8058,.338],[.8063,.331],[.7843,.2774],[.7537,.2306],[.7404,.1866],[.7329,.1777],[.7293,.1831],[.7291,.2148],[.7237,.2359],[.7204,.2746],[.7243,.2954],[.7379,.3292],[.7383,.3592],[.7422,.3838],[.7405,.3979],[.7325,.4208],[.7324,.4401],[.7555,.4965],[.7589,.5176],[.7588,.5669],[.7562,.5792],[.7571,.5828],[.7616,.5845]],[[.2514,.9174],[.24,.917],[.2257,.9126],[.1814,.8895],[.1557,.8981],[.1443,.905],[.1329,.9049],[.1286,.9015],[.1189,.8838],[.108,.8345],[.0935,.7993],[.0713,.7553],[.0647,.7236],[.0646,.7007],[.0657,.6943],[.0729,.6803],[.0945,.6585],[.1101,.6373],[.1179,.6109],[.1179,.5792],[.1142,.5546],[.0919,.5106],[.0829,.4859],[.0795,.4648],[.0838,.4454],[.1,.4233],[.1186,.4065],[.1786,.3719],[.2143,.3337],[.2329,.3214],[.2457,.3171],[.2657,.3167],[.3386,.3501],[.3571,.3619],[.3686,.3726],[.3841,.3944],[.4014,.4485],[.4116,.4665],[.454,.5282],[.4729,.5619],[.4793,.5792],[.48,.5863],[.4799,.6144],[.4743,.6373],[.4744,.6532],[.494,.6989],[.4976,.7183],[.4977,.7394],[.4919,.7711],[.4977,.8099],[.4931,.8292],[.4786,.8483],[.4457,.8704],[.4314,.884],[.3857,.9127],[.3471,.9131],[.3114,.898],[.29,.8934],[.2857,.8944],[.2771,.904],[.2643,.9126],[.2514,.9174]],[[.2613,.8521],[.2631,.8415],[.2582,.831],[.2545,.8134],[.2548,.8011],[.2602,.7764],[.2603,.7588],[.2566,.743],[.2456,.7148],[.2456,.6919],[.2485,.6778],[.2483,.6496],[.2381,.632],[.2339,.6197],[.2342,.6039],[.2424,.5722],[.2426,.537],[.2415,.5299],[.2309,.5035],[.2309,.4859],[.2336,.4736],[.2336,.4384],[.2309,.4243],[.2306,.3944],[.2271,.3898],[.2138,.4067],[.2046,.4437],[.2031,.4595],[.1972,.4754],[.1836,.5],[.1751,.5229],[.1687,.5493],[.169,.6021],[.1862,.6514],[.1857,.662],[.1748,.7007],[.1744,.7148],[.1785,.7324],[.1884,.7553],[.1915,.7676],[.1924,.7923],[.1973,.8099],[.21,.827],[.2229,.836],[.2386,.8426],[.2529,.8523],[.2613,.8521]],[[.3197,.8468],[.3457,.8243],[.3657,.7968],[.3698,.7817],[.3672,.7412],[.373,.7077],[.373,.6901],[.3693,.6708],[.3564,.6373],[.3554,.6303],[.3558,.6162],[.364,.588],[.3641,.5669],[.3606,.5511],[.3512,.5299],[.3177,.4754],[.3011,.4225],[.2843,.4016],[.2818,.4067],[.2898,.4349],[.2901,.4525],[.2815,.493],[.2813,.5194],[.2848,.5387],[.2957,.5651],[.2963,.6004],[.3019,.6303],[.2934,.669],[.2932,.6989],[.3,.7199],[.3102,.7394],[.3163,.7606],[.3167,.8222],[.3139,.8415],[.3157,.8476],[.3197,.8468]]]},"al-amarna-1":{aspect:1.52743,rings:[[[.8971,.6555],[.8729,.6571],[.8663,.655],[.8543,.6404],[.8257,.5834],[.8159,.5786],[.8171,.5714],[.8214,.5743],[.8243,.5728],[.8288,.583],[.8343,.5888],[.8429,.5777],[.85,.578],[.8556,.5699],[.8734,.5],[.877,.4738],[.8629,.4506],[.8443,.4373],[.8329,.4254],[.8171,.4218],[.8057,.4069],[.7971,.4033],[.7814,.3821],[.777,.3712],[.7585,.3428],[.7414,.3303],[.7334,.3406],[.7263,.3581],[.7258,.369],[.73,.3822],[.74,.3971],[.7471,.4027],[.7477,.4148],[.7457,.4205],[.7429,.4218],[.7329,.4133],[.7319,.3996],[.7171,.3793],[.7114,.3769],[.7071,.379],[.6982,.3908],[.6995,.4345],[.7017,.441],[.7009,.4563],[.7061,.4738],[.7065,.5175],[.7089,.524],[.7139,.5808],[.7214,.5908],[.7343,.5883],[.7582,.5437],[.7849,.5087],[.788,.4956],[.7871,.486],[.7714,.4642],[.7629,.4654],[.7619,.4629],[.7657,.4522],[.7729,.4425],[.7829,.4562],[.7895,.4585],[.7971,.4719],[.8271,.5078],[.8304,.5175],[.8307,.5262],[.8271,.5489],[.8229,.5487],[.8179,.5349],[.8071,.5223],[.7843,.5332],[.7788,.5415],[.7743,.5562],[.7592,.5808],[.7596,.5873],[.7632,.5939],[.7626,.6004],[.7656,.6135],[.7614,.619],[.7186,.6192],[.7086,.6253],[.6857,.6254],[.6738,.6179],[.6643,.6075],[.65,.6065],[.62,.6251],[.6057,.6254],[.5971,.6197],[.5857,.6181],[.5768,.6114],[.5686,.6005],[.5622,.5786],[.5591,.5546],[.5623,.5328],[.5803,.4629],[.5833,.4367],[.5839,.3974],[.5873,.3755],[.6057,.3316],[.6257,.3099],[.6452,.2227],[.66,.1904],[.6943,.1896],[.72,.2153],[.7341,.238],[.7471,.2385],[.7671,.2237],[.7738,.2074],[.773,.1965],[.7584,.1485],[.7586,.1149],[.7686,.1009],[.79,.1003],[.8029,.1078],[.8101,.1157],[.7986,.1411],[.7814,.1328],[.7765,.1397],[.7774,.1485],[.7859,.1616],[.79,.1616],[.7986,.1475],[.81,.1559],[.8143,.1559],[.8217,.1441],[.8219,.1332],[.8197,.1266],[.8214,.1259],[.8422,.1528],[.8586,.1812],[.8886,.2201],[.9023,.2555],[.9162,.2838],[.9227,.3122],[.9344,.441],[.934,.4934],[.9308,.5218],[.9212,.5655],[.9203,.5939],[.9172,.6157],[.91,.6398],[.8971,.6555]],[[.665,.2576],[.6757,.2459],[.6957,.2459],[.7057,.2532],[.712,.2424],[.7029,.2263],[.6899,.214],[.6757,.2102],[.6671,.216],[.6571,.2314],[.6542,.2402],[.6552,.2489],[.6614,.258],[.665,.2576]],[[.8409,.2948],[.8452,.2882],[.848,.2773],[.8422,.2576],[.8286,.2375],[.8071,.228],[.8008,.2402],[.8,.2674],[.8057,.2751],[.8343,.2938],[.8409,.2948]],[[.6939,.3581],[.7086,.3566],[.7143,.3491],[.7227,.3275],[.7259,.3079],[.7171,.2821],[.7114,.2736],[.7,.2651],[.6829,.2629],[.6671,.2735],[.6572,.2882],[.6553,.2948],[.6552,.3144],[.66,.3341],[.6701,.3559],[.6857,.3597],[.6939,.3581]],[[.8703,.4367],[.8771,.427],[.8792,.417],[.8779,.3821],[.88,.369],[.8783,.3515],[.8803,.3406],[.8755,.3319],[.8471,.3233],[.8257,.3029],[.7914,.2847],[.78,.2958],[.7629,.3069],[.7575,.3144],[.7593,.3231],[.7729,.3472],[.7716,.3537],[.7771,.3631],[.79,.3619],[.7986,.3671],[.8114,.3782],[.8229,.395],[.8543,.4189],[.8643,.4329],[.8703,.4367]],[[.603,.4301],[.6102,.4192],[.6314,.3662],[.6435,.3515],[.6422,.3406],[.6343,.3287],[.63,.3285],[.6201,.3384],[.6029,.3624],[.5963,.3777],[.592,.4061],[.5956,.4236],[.6,.4301],[.603,.4301]],[[.12,.8976],[.1043,.8974],[.0929,.8892],[.0791,.8581],[.0757,.8362],[.0748,.7948],[.0643,.7183],[.0642,.6747],[.0815,.5459],[.0843,.5411],[.09,.5464],[.1057,.5279],[.1143,.5281],[.12,.5203],[.1206,.5131],[.1129,.5005],[.0943,.5133],[.0904,.5131],[.0896,.5087],[.1177,.4498],[.1459,.4148],[.1757,.368],[.19,.3548],[.2029,.3475],[.21,.3466],[.2171,.341],[.2329,.3415],[.2402,.3493],[.2461,.3646],[.246,.393],[.2391,.4127],[.2333,.441],[.2366,.4541],[.2446,.4651],[.2647,.4847],[.2714,.4855],[.2786,.478],[.2886,.4573],[.2983,.4432],[.3257,.4293],[.3329,.4304],[.3471,.4435],[.3564,.4629],[.3621,.4847],[.3655,.548],[.3686,.5639],[.3743,.5726],[.3814,.5751],[.3857,.5802],[.3957,.6011],[.4011,.6004],[.4114,.6406],[.4177,.679],[.4159,.7183],[.4339,.7817],[.4335,.8384],[.4229,.8631],[.4086,.8783],[.39,.8779],[.3686,.8598],[.3471,.8721],[.3071,.8724],[.2943,.8783],[.2871,.8727],[.2743,.8717],[.2643,.8642],[.2443,.8378],[.22,.7849],[.2086,.7722],[.1957,.7651],[.1871,.765],[.1829,.7686],[.1786,.7777],[.1768,.8122],[.1733,.8275],[.1643,.8484],[.1514,.8705],[.14,.8838],[.1343,.89],[.12,.8976]],[[.582,.5786],[.5874,.5699],[.6286,.465],[.6514,.3996],[.6605,.3799],[.6578,.369],[.6518,.3603],[.6471,.3627],[.6386,.3757],[.6048,.4607],[.5886,.4837],[.5822,.5022],[.5724,.5371],[.571,.5502],[.5742,.5721],[.5786,.5791],[.582,.5786]],[[.2018,.4017],[.2062,.393],[.202,.3843],[.201,.3755],[.1929,.3649],[.1878,.3734],[.1915,.3865],[.1892,.393],[.1943,.4009],[.2018,.4017]],[[.2172,.3996],[.2295,.3843],[.2297,.3777],[.2243,.369],[.2114,.3746],[.2057,.3843],[.2138,.3996],[.2172,.3996]],[[.693,.5852],[.6991,.5764],[.7007,.5677],[.6977,.5459],[.6927,.5349],[.6938,.5087],[.685,.4913],[.6907,.4476],[.6873,.4214],[.687,.3952],[.6814,.3858],[.6771,.3834],[.6714,.391],[.6272,.5044],[.6113,.5393],[.62,.5512],[.6329,.5529],[.6386,.5597],[.6586,.5671],[.6686,.5809],[.693,.5852]],[[.19,.4279],[.1958,.4192],[.1962,.4148],[.185,.3974],[.1814,.3969],[.1755,.4061],[.1756,.4105],[.19,.4279]],[[.343,.5175],[.3475,.5087],[.3457,.4829],[.3371,.4672],[.33,.4613],[.32,.4589],[.3086,.464],[.2986,.4731],[.2886,.4891],[.2943,.4986],[.3171,.5016],[.33,.508],[.34,.5184],[.343,.5175]],[[.1362,.4913],[.1406,.4847],[.1416,.4782],[.1371,.4676],[.1314,.4615],[.1256,.4694],[.1232,.4782],[.1329,.4909],[.1362,.4913]],[[.1574,.5371],[.1757,.527],[.1871,.5283],[.2007,.5153],[.202,.5109],[.1997,.5022],[.1995,.4803],[.1949,.4716],[.1929,.4704],[.1814,.4777],[.1637,.4956],[.1564,.5066],[.1497,.5262],[.1543,.5366],[.1574,.5371]],[[.315,.6135],[.3343,.5938],[.3375,.5742],[.3359,.548],[.3214,.5278],[.3143,.5245],[.3029,.5221],[.2829,.5311],[.2774,.5393],[.274,.5568],[.2757,.5736],[.2814,.5954],[.29,.6081],[.3014,.6146],[.315,.6135]],[[.1457,.6834],[.153,.6725],[.1557,.6625],[.17,.6495],[.1771,.6485],[.1859,.631],[.1931,.6223],[.2129,.603],[.2229,.6015],[.2465,.5699],[.2467,.5633],[.24,.5538],[.2214,.5469],[.2057,.5305],[.1929,.5405],[.1357,.5658],[.1273,.5786],[.1252,.5873],[.1249,.6659],[.1271,.6762],[.1319,.6834],[.1457,.6834]],[[.3937,.6572],[.3978,.6507],[.3978,.6463],[.3786,.6066],[.3671,.5919],[.36,.5865],[.3563,.5873],[.3522,.5939],[.3517,.6048],[.3625,.6288],[.3714,.6419],[.3764,.6441],[.3829,.6556],[.3937,.6572]],[[.1538,.8253],[.1592,.8166],[.1623,.8013],[.1618,.7948],[.1578,.786],[.1598,.7664],[.1714,.748],[.1814,.7389],[.1886,.7263],[.2001,.7249],[.2171,.6966],[.2191,.6878],[.2318,.6703],[.2408,.6507],[.2529,.636],[.2652,.6048],[.2586,.5898],[.2529,.592],[.1771,.6707],[.1329,.7115],[.1284,.7183],[.1295,.762],[.1357,.7751],[.1369,.7882],[.1422,.7969],[.1433,.8122],[.15,.8255],[.1538,.8253]],[[.418,.8297],[.4244,.821],[.4248,.7969],[.4229,.786],[.4129,.7597],[.4031,.7096],[.3957,.6938],[.3759,.6703],[.3708,.6681],[.3633,.6507],[.3529,.6351],[.35,.6352],[.3453,.6441],[.3503,.6703],[.3607,.69],[.3879,.7664],[.3946,.7773],[.4111,.821],[.418,.8297]],[[.2777,.8428],[.2847,.8319],[.2897,.7686],[.2975,.7511],[.2977,.7358],[.2938,.7183],[.2991,.7074],[.3005,.6616],[.2943,.6493],[.27,.6445],[.2625,.6528],[.2577,.6681],[.2535,.6747],[.2457,.6807],[.24,.6893],[.2387,.7009],[.2306,.7096],[.2209,.7293],[.2238,.7402],[.221,.7467],[.2357,.7688],[.2429,.7841],[.248,.8035],[.2629,.8331],[.2714,.8441],[.2777,.8428]],[[.3161,.8515],[.3314,.8282],[.3343,.8178],[.3443,.8114],[.3514,.8116],[.3729,.8246],[.3867,.8472],[.3914,.851],[.3971,.8501],[.4019,.8406],[.3957,.8275],[.3856,.7948],[.3771,.7809],[.3636,.7424],[.3531,.7293],[.3536,.7183],[.3397,.6878],[.3388,.6812],[.33,.6611],[.3214,.6498],[.3142,.6616],[.3049,.8384],[.31,.848],[.3161,.8515]]]},"al-amina-1":{aspect:2.08551,rings:[[[.2,.7745],[.1829,.7758],[.1714,.7664],[.1392,.7173],[.1214,.698],[.0771,.6858],[.0677,.6726],[.0643,.6518],[.0699,.619],[.0774,.5952],[.0857,.579],[.0929,.5719],[.1014,.572],[.1129,.5897],[.1243,.5942],[.1629,.562],[.18,.5618],[.1986,.5709],[.212,.5685],[.2132,.4732],[.2084,.4077],[.2082,.372],[.2029,.3363],[.1946,.3125],[.1894,.2887],[.1864,.2589],[.1865,.2143],[.1916,.1875],[.2043,.1579],[.23,.1337],[.2443,.1333],[.2671,.1542],[.2804,.1845],[.2862,.2113],[.2863,.2679],[.2751,.3125],[.2695,.3542],[.2695,.3899],[.2718,.4048],[.2747,.4732],[.2798,.5119],[.2845,.5298],[.2914,.5371],[.3014,.5331],[.3371,.5068],[.36,.4967],[.3986,.4968],[.4171,.5113],[.4271,.5295],[.4331,.5536],[.4331,.5833],[.4297,.5982],[.4235,.6101],[.4,.6345],[.4001,.6488],[.4113,.6667],[.415,.6786],[.4159,.6964],[.4114,.7173],[.4014,.736],[.3914,.7459],[.3671,.7474],[.3557,.7368],[.33,.6986],[.3071,.697],[.2857,.7072],[.2314,.7562],[.2,.7745]],[[.6386,.8639],[.6271,.8642],[.6186,.859],[.6077,.8393],[.6071,.8047],[.6141,.7738],[.614,.7589],[.6114,.7505],[.6071,.7486],[.5929,.7548],[.5843,.7801],[.5786,.779],[.574,.7708],[.5703,.75],[.5703,.7232],[.5757,.6943],[.5795,.6815],[.5914,.6589],[.6043,.6461],[.6214,.6368],[.6429,.6358],[.6643,.6271],[.6943,.6266],[.7014,.6204],[.7028,.6131],[.6954,.5863],[.6819,.503],[.6676,.4613],[.6525,.4315],[.6468,.4107],[.6438,.3929],[.6437,.3631],[.6521,.3452],[.6529,.3332],[.6471,.3249],[.6014,.2857],[.5976,.2738],[.5973,.2649],[.6029,.2513],[.6086,.2515],[.67,.2999],[.6857,.2961],[.7086,.2975],[.7214,.3117],[.7391,.3542],[.7686,.3794],[.7742,.375],[.7871,.3373],[.7943,.3254],[.8071,.3199],[.82,.3249],[.8272,.3363],[.8341,.372],[.8342,.3958],[.8265,.4554],[.8165,.494],[.8057,.5157],[.7971,.524],[.7857,.5239],[.7729,.508],[.7682,.5089],[.7659,.5208],[.7705,.5536],[.77,.568],[.7619,.5536],[.7557,.5554],[.7471,.5744],[.7532,.5923],[.77,.5946],[.7829,.603],[.8314,.5578],[.8714,.5561],[.8886,.5265],[.8986,.5198],[.911,.5208],[.9229,.5346],[.9338,.5685],[.9343,.5932],[.9282,.622],[.8829,.6859],[.858,.7738],[.8543,.7802],[.8329,.7941],[.8114,.7897],[.7714,.7715],[.7114,.7722],[.6871,.7887],[.6628,.8482],[.6514,.859],[.6386,.8639]],[[.6654,.4226],[.6629,.3719],[.66,.3671],[.6543,.3688],[.6502,.378],[.6515,.3958],[.6586,.4201],[.6629,.4253],[.6654,.4226]],[[.6913,.4851],[.7057,.4654],[.7059,.4583],[.7,.4554],[.6886,.4673],[.6856,.4821],[.6913,.4851]],[[.7293,.6101],[.7414,.5993],[.7429,.5923],[.7291,.5536],[.7243,.5496],[.7215,.5595],[.7286,.5793],[.7305,.5952],[.7229,.6003],[.7115,.5952],[.7078,.6042],[.7129,.6125],[.7293,.6101]]]},"al-elham-1":{aspect:1.53882,rings:[[[.2886,.7649],[.2757,.7665],[.2643,.7622],[.2414,.7608],[.2143,.7427],[.2029,.7262],[.1914,.7189],[.1743,.7021],[.1414,.6903],[.1157,.6714],[.0986,.6484],[.0794,.6154],[.0677,.5758],[.0646,.556],[.0644,.5253],[.0705,.4879],[.0879,.4198],[.0968,.3956],[.11,.3739],[.1414,.3429],[.1557,.3195],[.1886,.2317],[.2129,.1904],[.2343,.1678],[.2486,.1402],[.2771,.1111],[.2971,.1004],[.3243,.1003],[.3371,.107],[.3631,.1319],[.3729,.149],[.39,.1978],[.396,.2352],[.3933,.2967],[.3986,.3363],[.399,.3846],[.418,.4945],[.4183,.5473],[.4118,.5868],[.4017,.6176],[.3688,.6879],[.3428,.7319],[.3371,.7408],[.3243,.7518],[.3043,.7613],[.2886,.7649]],[[.8314,.8972],[.8129,.898],[.7935,.8923],[.7686,.8738],[.76,.8619],[.7471,.8517],[.7243,.851],[.7143,.8465],[.69,.8462],[.6486,.8313],[.6429,.8267],[.6186,.7961],[.604,.7714],[.5892,.7275],[.5828,.6835],[.5858,.6308],[.5935,.589],[.6,.5165],[.6083,.4835],[.6157,.465],[.6343,.4393],[.67,.4093],[.7,.3788],[.7214,.3433],[.7386,.3235],[.7517,.2879],[.77,.2572],[.79,.2378],[.8143,.227],[.8329,.2272],[.8543,.2374],[.8723,.2527],[.8906,.2835],[.9,.3051],[.9085,.3385],[.9142,.3692],[.9151,.3978],[.9275,.4352],[.9339,.4769],[.9307,.5231],[.9177,.5824],[.9123,.6396],[.9148,.6637],[.9228,.7011],[.9226,.7275],[.9162,.7692],[.9028,.8154],[.8831,.8637],[.8629,.8828],[.8314,.8972]],[[.1629,.6154],[.167,.6088],[.1755,.5802],[.2104,.4484],[.2396,.3538],[.2414,.3385],[.2398,.3297],[.2293,.3055],[.2243,.2987],[.22,.3007],[.2086,.3199],[.194,.3495],[.1805,.3846],[.1729,.3907],[.1529,.3967],[.1322,.4154],[.1156,.444],[.1042,.4901],[.1019,.5165],[.1036,.5363],[.1071,.5538],[.1157,.578],[.1229,.5902],[.1371,.605],[.1557,.6157],[.1629,.6154]],[[.2823,.7077],[.2971,.7044],[.3143,.6947],[.3229,.6857],[.3311,.6615],[.3414,.6176],[.3486,.6003],[.3719,.5604],[.3757,.5486],[.376,.5165],[.36,.4462],[.36,.4066],[.3653,.378],[.3653,.3604],[.3629,.3552],[.3414,.3713],[.3243,.3788],[.3129,.3887],[.305,.4022],[.235,.6615],[.2346,.6769],[.2386,.6857],[.2643,.7048],[.2771,.7094],[.2823,.7077]],[[.6797,.7692],[.6908,.7451],[.7005,.6989],[.7578,.4769],[.7577,.4593],[.7452,.422],[.7409,.3934],[.7357,.3825],[.7292,.3868],[.7043,.451],[.6943,.4681],[.6786,.4794],[.6557,.4854],[.6486,.4906],[.6343,.5139],[.6305,.5319],[.63,.6044],[.6165,.6681],[.617,.6989],[.6257,.728],[.64,.7515],[.6571,.7657],[.67,.7711],[.6797,.7692]],[[.8387,.8352],[.8518,.8264],[.867,.8066],[.8833,.7582],[.8862,.7319],[.8835,.7011],[.8703,.6549],[.8699,.633],[.8753,.6044],[.876,.5538],[.8969,.4923],[.8977,.4703],[.8957,.4635],[.8929,.4638],[.8686,.4931],[.8571,.5027],[.84,.5102],[.8295,.5231],[.8013,.622],[.7615,.7758],[.7629,.7981],[.8014,.8357],[.8387,.8352]]]},"al-hala-1":{aspect:1.24074,rings:[[[.7971,.6987],[.77,.6988],[.7514,.6898],[.6957,.6892],[.6657,.6716],[.6514,.6665],[.6386,.666],[.6271,.6608],[.6143,.6513],[.6042,.6383],[.599,.6277],[.5937,.6082],[.5932,.5656],[.6016,.5372],[.6122,.516],[.6154,.5018],[.6008,.4238],[.6008,.3599],[.6037,.3387],[.6087,.3209],[.6242,.2766],[.63,.2673],[.6471,.2668],[.66,.275],[.6686,.2757],[.6886,.2668],[.71,.2663],[.7171,.2623],[.7343,.2616],[.7557,.253],[.7671,.2522],[.7871,.2415],[.7923,.2323],[.7985,.2039],[.8057,.1846],[.8299,.1489],[.8389,.1277],[.8471,.115],[.8557,.0916],[.8604,.0833],[.8643,.0809],[.8771,.0914],[.8849,.1064],[.8877,.1259],[.8811,.1525],[.881,.1649],[.9093,.2163],[.9226,.2801],[.9257,.3227],[.9323,.3528],[.9353,.3812],[.9324,.4078],[.9236,.4415],[.9279,.4805],[.9278,.5053],[.9251,.5319],[.9189,.555],[.9071,.5729],[.9042,.5833],[.9053,.6312],[.9023,.6454],[.8848,.6738],[.87,.6846],[.8271,.6851],[.7971,.6987]],[[.2443,.9172],[.2214,.9172],[.1886,.9036],[.17,.9037],[.1614,.9081],[.14,.9082],[.1271,.9023],[.1114,.883],[.1019,.8652],[.0983,.8387],[.1023,.8067],[.0986,.7952],[.089,.7855],[.0838,.7766],[.0788,.7606],[.0783,.7252],[.0759,.7074],[.0782,.6631],[.0689,.6312],[.0639,.5975],[.0662,.5727],[.0729,.5479],[.0787,.4752],[.0839,.4504],[.0896,.4344],[.115,.3901],[.1155,.3688],[.1109,.3457],[.114,.3245],[.1386,.2921],[.1457,.2857],[.15,.2869],[.1563,.2979],[.1843,.3683],[.2014,.3911],[.2133,.4131],[.2195,.4379],[.23,.4565],[.2457,.4659],[.26,.4668],[.2814,.4755],[.3143,.4759],[.3371,.4849],[.36,.4847],[.3829,.4718],[.3914,.472],[.3975,.4787],[.4086,.5114],[.4219,.5319],[.4302,.5674],[.4331,.5904],[.4329,.6152],[.4138,.7181],[.42,.7324],[.4386,.7583],[.4422,.7713],[.4429,.7966],[.435,.828],[.4175,.8599],[.4029,.8706],[.3943,.8713],[.3871,.8754],[.3657,.8808],[.3271,.9033],[.3171,.9037],[.3057,.9082],[.2962,.9078],[.2886,.9036],[.2743,.9038],[.2443,.9172]],[[.9081,.4078],[.9158,.4025],[.9167,.3936],[.9016,.3652],[.8843,.3422],[.8771,.3276],[.8741,.3156],[.8657,.3057],[.8457,.2976],[.8415,.305],[.8428,.328],[.8614,.3652],[.8643,.3903],[.87,.397],[.8786,.4011],[.89,.4031],[.8986,.4078],[.9081,.4078]],[[.6521,.4557],[.6614,.4481],[.6943,.4477],[.7014,.4424],[.7089,.4309],[.7271,.4137],[.7347,.4007],[.7365,.3954],[.7355,.383],[.7423,.3706],[.74,.3615],[.73,.3549],[.7186,.3552],[.7129,.359],[.7057,.3599],[.6857,.3773],[.6629,.3833],[.6486,.3952],[.6343,.4206],[.6331,.4362],[.6392,.4557],[.6521,.4557]],[[.7305,.5319],[.7429,.5252],[.7871,.4929],[.83,.4806],[.8359,.4734],[.8362,.4521],[.8314,.4476],[.8186,.4475],[.8,.4516],[.7857,.4579],[.7671,.4582],[.74,.4748],[.73,.4861],[.7234,.5053],[.7213,.5195],[.7223,.5248],[.7305,.5319]],[[.1061,.6259],[.1229,.6159],[.1386,.6111],[.1429,.6059],[.1471,.5785],[.1654,.5443],[.1645,.5177],[.16,.5116],[.1404,.5213],[.1343,.528],[.1265,.5479],[.1073,.5762],[.0906,.6064],[.0918,.6188],[.0986,.6256],[.1061,.6259]],[[.8268,.6436],[.8322,.6418],[.8367,.6365],[.8391,.6259],[.8451,.617],[.8468,.6099],[.8629,.5898],[.8661,.578],[.8668,.5727],[.8601,.5603],[.857,.539],[.8486,.5309],[.8357,.5326],[.8314,.5372],[.8243,.5567],[.82,.5851],[.8089,.5904],[.7976,.6046],[.7997,.6117],[.8002,.6365],[.8071,.643],[.8268,.6436]],[[.7101,.6454],[.7146,.6383],[.7118,.6259],[.6947,.6117],[.6882,.594],[.688,.5851],[.6814,.5758],[.6804,.5638],[.6753,.5567],[.6614,.5508],[.6371,.5597],[.6243,.5579],[.62,.5629],[.6203,.5691],[.6271,.578],[.6317,.5887],[.6338,.6135],[.6386,.6211],[.6529,.6223],[.6671,.6287],[.6857,.6304],[.7014,.6457],[.7101,.6454]],[[.3916,.6649],[.3932,.6596],[.3931,.6365],[.3901,.6223],[.37,.5937],[.3629,.5921],[.3543,.5963],[.34,.5971],[.3257,.6041],[.3177,.5993],[.3071,.5841],[.2986,.5786],[.2857,.5786],[.2793,.5851],[.2786,.6017],[.2813,.617],[.2843,.6231],[.3014,.6301],[.3257,.6473],[.3386,.6443],[.3486,.6567],[.36,.6574],[.3814,.6661],[.3916,.6649]],[[.2945,.7447],[.2979,.7358],[.2946,.7145],[.2898,.7039],[.2771,.6926],[.2486,.6768],[.2343,.6775],[.21,.6685],[.1914,.6661],[.1857,.668],[.1824,.672],[.1816,.6897],[.1871,.6978],[.2257,.7087],[.2529,.7236],[.28,.7421],[.2871,.7429],[.2914,.7462],[.2945,.7447]],[[.197,.8652],[.2086,.8627],[.2157,.8557],[.2167,.8493],[.2143,.8393],[.1954,.8156],[.1795,.7695],[.17,.7596],[.1586,.7565],[.1537,.7624],[.1501,.7819],[.1425,.7996],[.1529,.8191],[.1521,.8245],[.1543,.8285],[.1616,.8298],[.1686,.8435],[.1814,.8607],[.1886,.8656],[.197,.8652]],[[.329,.8599],[.3371,.8512],[.3514,.8419],[.3911,.8351],[.3946,.8298],[.394,.8191],[.3982,.805],[.4049,.7926],[.4041,.789],[.3978,.7819],[.3871,.779],[.38,.7716],[.3729,.768],[.3614,.7713],[.3571,.7766],[.3508,.7979],[.3407,.8191],[.3343,.8268],[.32,.8326],[.315,.8387],[.3136,.8528],[.32,.8583],[.329,.8599]]]},"al-hala-2":{aspect:1.25727,rings:[[[.2557,.6933],[.2414,.6931],[.23,.6864],[.1957,.6861],[.1886,.687],[.1786,.6934],[.16,.6938],[.1422,.684],[.1213,.6589],[.1163,.6409],[.1146,.5961],[.1102,.5871],[.1,.5745],[.0878,.5494],[.0829,.5117],[.082,.465],[.0665,.4111],[.0665,.3698],[.0704,.3465],[.0706,.2693],[.08,.2298],[.0931,.2065],[.0986,.1909],[.0988,.1724],[.0919,.1454],[.0921,.1293],[.1,.1063],[.1157,.0881],[.1257,.0875],[.1314,.0906],[.1498,.1311],[.1845,.1741],[.2003,.2047],[.2071,.2248],[.2171,.2412],[.2443,.2431],[.2543,.2475],[.2629,.2433],[.2857,.2429],[.3,.2505],[.34,.2506],[.3471,.2497],[.3543,.2438],[.37,.2395],[.3828,.246],[.3971,.2711],[.4042,.2783],[.4154,.2998],[.4198,.316],[.4248,.3465],[.4249,.3932],[.4214,.4129],[.4169,.465],[.4214,.4812],[.4329,.4956],[.4446,.5189],[.4454,.5673],[.4392,.5925],[.4286,.6125],[.4186,.6219],[.4043,.6247],[.3971,.6305],[.3857,.6325],[.37,.6408],[.3486,.6611],[.3371,.6641],[.3286,.6703],[.3014,.6713],[.2943,.6771],[.28,.6794],[.2743,.6845],[.2629,.6875],[.2557,.6933]],[[.7843,.9107],[.7657,.9115],[.7529,.9041],[.7243,.9036],[.7114,.8963],[.6843,.8952],[.6771,.8893],[.6657,.8862],[.6529,.874],[.6357,.8722],[.6271,.8658],[.6129,.8634],[.5991,.8474],[.5871,.8236],[.5858,.8043],[.5871,.7666],[.5957,.7421],[.6086,.7162],[.6104,.7056],[.6098,.6912],[.5984,.6302],[.5989,.5745],[.6034,.5494],[.6193,.5027],[.6305,.4776],[.7243,.4759],[.7357,.4692],[.7529,.4673],[.7614,.4613],[.7857,.4587],[.7944,.4434],[.8022,.4147],[.8265,.368],[.84,.3505],[.8671,.3003],[.8771,.2977],[.8847,.3052],[.8944,.3268],[.8945,.3447],[.8877,.3716],[.8883,.3806],[.9143,.432],[.9233,.4668],[.924,.4973],[.9274,.5135],[.9282,.544],[.932,.5655],[.9321,.5961],[.9314,.6106],[.924,.6499],[.923,.7361],[.9107,.7899],[.9,.8146],[.8986,.841],[.8943,.8602],[.8814,.8856],[.8686,.8958],[.8186,.8963],[.8086,.9031],[.7914,.9048],[.7843,.9107]],[[.1065,.4147],[.1229,.4041],[.1357,.3995],[.1404,.3932],[.1421,.3698],[.1559,.3465],[.1576,.3393],[.1549,.3124],[.15,.3062],[.1361,.3142],[.13,.3212],[.1244,.3411],[.1081,.3716],[.0948,.4022],[.0947,.4075],[.0986,.4127],[.1065,.4147]],[[.3338,.4345],[.3514,.4207],[.3657,.4187],[.3714,.4125],[.3703,.4004],[.3606,.386],[.3627,.3788],[.3614,.3753],[.3572,.3716],[.35,.3739],[.3386,.3682],[.3071,.3695],[.2957,.3628],[.2871,.3526],[.2814,.3556],[.2757,.3662],[.28,.4004],[.2886,.4096],[.2957,.4052],[.3114,.407],[.3214,.4147],[.3223,.4255],[.3286,.434],[.3314,.4362],[.3338,.4345]],[[.2891,.5117],[.2923,.5045],[.2843,.4836],[.2743,.4713],[.2514,.4587],[.2443,.4556],[.23,.4568],[.2186,.4525],[.2029,.4508],[.1929,.4533],[.1882,.4596],[.1886,.4674],[.1971,.4766],[.2143,.4771],[.2243,.4803],[.2471,.4962],[.2643,.4986],[.2829,.512],[.2891,.5117]],[[.3383,.6212],[.3471,.6073],[.3557,.6007],[.38,.5964],[.3914,.5913],[.3998,.5799],[.4014,.5601],[.4059,.5476],[.4043,.5441],[.4,.5398],[.3929,.5393],[.3757,.5322],[.37,.5336],[.365,.5404],[.362,.5566],[.3492,.5871],[.3357,.5984],[.3294,.6068],[.3281,.6122],[.3295,.6158],[.3343,.6216],[.3383,.6212]],[[.8847,.614],[.8898,.605],[.8686,.5716],[.8595,.553],[.8514,.5456],[.8479,.553],[.8602,.5763],[.8627,.5871],[.8632,.6032],[.8686,.6098],[.8847,.614]],[[.2057,.6409],[.2243,.6326],[.2284,.6248],[.2239,.6158],[.1999,.5871],[.1857,.5527],[.1814,.5483],[.1771,.5502],[.1714,.5483],[.1663,.5548],[.1605,.5835],[.1873,.6194],[.1965,.6355],[.2014,.6414],[.2057,.6409]],[[.6418,.6607],[.6529,.6502],[.6729,.6499],[.6786,.6472],[.6857,.6535],[.69,.6531],[.7,.6258],[.7143,.6227],[.7214,.625],[.7343,.618],[.7399,.6086],[.7374,.5709],[.7286,.5615],[.7171,.558],[.6886,.5823],[.67,.5883],[.6514,.5907],[.6455,.5978],[.6327,.6284],[.634,.6535],[.6394,.6607],[.6418,.6607]],[[.7279,.7325],[.7514,.7201],[.7586,.7134],[.7714,.7114],[.78,.7059],[.7886,.6962],[.8157,.6917],[.8286,.6786],[.8292,.6697],[.8243,.6638],[.8171,.662],[.8014,.6655],[.7957,.671],[.7871,.6683],[.7671,.6703],[.7486,.6765],[.7429,.6805],[.7257,.7023],[.7195,.7271],[.7243,.7333],[.7279,.7325]],[[.8187,.8546],[.8286,.8399],[.8361,.833],[.839,.8259],[.838,.8205],[.8408,.8151],[.85,.8054],[.8553,.8043],[.8602,.7971],[.8484,.7792],[.8431,.7576],[.8357,.748],[.83,.7503],[.8229,.7594],[.8146,.7953],[.8071,.8122],[.7954,.8259],[.7922,.8402],[.7929,.8444],[.7986,.8515],[.8187,.8546]],[[.6909,.8528],[.6986,.8436],[.7007,.8366],[.6767,.8115],[.6729,.8007],[.6668,.7935],[.6714,.7846],[.6691,.772],[.6653,.7666],[.6543,.7604],[.6371,.7676],[.6286,.768],[.6196,.7756],[.6183,.7792],[.6263,.7953],[.6279,.8169],[.6314,.8224],[.6729,.8341],[.6794,.8384],[.687,.851],[.6909,.8528]]]},"al-hala-3":{aspect:1.21717,rings:[[[.24,.6905],[.2314,.6896],[.2243,.6844],[.2111,.6835],[.2,.6774],[.18,.6775],[.1686,.6838],[.1471,.6838],[.1214,.6623],[.1065,.6348],[.1045,.5809],[.0875,.5548],[.0811,.5287],[.0799,.447],[.0701,.4157],[.0658,.3878],[.0663,.3722],[.0726,.3357],[.0731,.2974],[.0762,.2817],[.0771,.2604],[.0854,.2296],[.0986,.2054],[.1071,.1951],[.1119,.1791],[.1122,.167],[.1057,.1391],[.1062,.127],[.11,.1139],[.1214,.0982],[.1386,.0836],[.1471,.0854],[.1571,.1146],[.1747,.1461],[.2026,.1843],[.2187,.2313],[.2266,.24],[.2346,.247],[.2471,.249],[.2543,.2542],[.3029,.2551],[.3114,.2606],[.3286,.2617],[.34,.2679],[.3514,.2673],[.38,.249],[.3857,.2496],[.3933,.2574],[.4037,.2852],[.4186,.3086],[.4301,.3583],[.4307,.3861],[.4278,.4],[.4267,.4226],[.4171,.4713],[.4166,.4887],[.42,.5014],[.4371,.5212],[.4409,.5287],[.4418,.5739],[.4369,.5965],[.4229,.623],[.4186,.6293],[.407,.6365],[.3943,.6386],[.3871,.6438],[.3729,.6451],[.3671,.6498],[.3574,.6522],[.3343,.6697],[.3193,.6713],[.31,.6771],[.27,.6776],[.2614,.6832],[.25,.6847],[.24,.6905]],[[.1079,.4052],[.12,.3979],[.1357,.3932],[.1408,.3878],[.1443,.3658],[.1607,.3391],[.1626,.3322],[.1605,.3061],[.1569,.3009],[.1543,.3002],[.14,.3075],[.1349,.313],[.1277,.3322],[.0936,.3913],[.0937,.3965],[.0986,.4028],[.1079,.4052]],[[.79,.915],[.7614,.9148],[.7529,.9092],[.73,.9082],[.7186,.902],[.6843,.9013],[.6381,.8765],[.6214,.8743],[.61,.8673],[.5914,.8481],[.5801,.8191],[.5793,.7948],[.5911,.7461],[.6029,.7278],[.6046,.72],[.6041,.6957],[.5939,.6417],[.5943,.5835],[.5983,.5617],[.6097,.527],[.6228,.4957],[.6286,.4872],[.65,.486],[.6614,.4919],[.6671,.4923],[.6771,.4864],[.6929,.4851],[.6986,.48],[.7086,.4816],[.7357,.4774],[.7486,.4689],[.7529,.4604],[.7629,.466],[.7873,.4643],[.7914,.4574],[.8043,.415],[.8252,.3774],[.8314,.3712],[.8471,.344],[.8543,.3363],[.8629,.3148],[.8668,.3096],[.87,.3092],[.8859,.3252],[.8897,.3391],[.8902,.3565],[.8842,.3826],[.8843,.391],[.9101,.44],[.9185,.4696],[.9223,.4887],[.9269,.553],[.9333,.5983],[.9292,.633],[.923,.6591],[.9227,.727],[.9159,.7774],[.9152,.8017],[.9138,.807],[.9022,.8191],[.8923,.8678],[.8828,.8852],[.87,.9002],[.8157,.9021],[.79,.915]],[[.3356,.4435],[.3443,.4425],[.3557,.4328],[.3757,.4343],[.3799,.4296],[.3736,.4035],[.364,.3878],[.3657,.3846],[.3714,.3868],[.3743,.3836],[.3757,.3809],[.3733,.3757],[.3657,.3697],[.3543,.3748],[.3457,.3735],[.33,.3762],[.3214,.3744],[.3137,.3704],[.31,.3609],[.3014,.3529],[.2846,.36],[.2788,.367],[.2763,.3774],[.28,.4065],[.2871,.4139],[.3029,.4154],[.3171,.4212],[.3209,.4261],[.3221,.4348],[.3257,.4402],[.33,.4447],[.3356,.4435]],[[.2923,.5183],[.2962,.513],[.2978,.4922],[.291,.4783],[.2814,.4687],[.2529,.4543],[.2371,.4554],[.1971,.4477],[.1886,.4483],[.1843,.4539],[.1857,.4659],[.1929,.4734],[.21,.4755],[.2314,.4833],[.2657,.5021],[.2743,.5132],[.2923,.5183]],[[.1979,.6348],[.2185,.6278],[.2214,.6226],[.2187,.6122],[.1986,.5877],[.1843,.5474],[.1757,.5389],[.1629,.5369],[.1586,.5426],[.1573,.5548],[.1509,.5757],[.1576,.5843],[.1615,.5965],[.1771,.6148],[.186,.633],[.19,.6362],[.1979,.6348]],[[.3315,.6278],[.3392,.6139],[.3457,.6097],[.37,.6076],[.3771,.6014],[.3857,.6039],[.3914,.6019],[.3974,.593],[.3968,.5791],[.4036,.5583],[.403,.5548],[.3943,.5458],[.3757,.5382],[.3614,.5393],[.3582,.5443],[.3567,.56],[.3496,.5687],[.3387,.5965],[.3243,.6043],[.3198,.6104],[.3183,.6191],[.3196,.6226],[.3243,.6271],[.3315,.6278]],[[.8971,.6313],[.9002,.6243],[.8883,.6052],[.8825,.5913],[.8671,.5703],[.8598,.553],[.8557,.5487],[.8457,.5481],[.8425,.553],[.8448,.5635],[.8587,.5913],[.8614,.6149],[.8671,.6203],[.8971,.6313]],[[.6357,.6696],[.6471,.659],[.66,.6562],[.6743,.6638],[.6886,.6631],[.701,.64],[.7143,.6365],[.72,.6293],[.7243,.6305],[.73,.6278],[.734,.6226],[.7365,.6104],[.7357,.5814],[.7271,.572],[.72,.5687],[.71,.5686],[.6814,.5923],[.6757,.5901],[.6657,.5956],[.6543,.5961],[.6429,.6013],[.627,.6365],[.6286,.6609],[.6314,.6667],[.6357,.6696]],[[.7316,.7374],[.7857,.7042],[.8014,.7013],[.8071,.6965],[.8214,.6959],[.8271,.6887],[.8275,.6765],[.8214,.6704],[.8129,.6701],[.8014,.6764],[.7943,.6708],[.78,.6763],[.7543,.6779],[.7329,.6959],[.7206,.713],[.7168,.7339],[.7214,.7388],[.7316,.7374]],[[.8189,.8591],[.8428,.8261],[.8443,.8185],[.85,.8137],[.8578,.8017],[.8587,.7948],[.8562,.7896],[.8576,.7843],[.8546,.7739],[.8496,.7583],[.8429,.7508],[.8286,.7535],[.8238,.7583],[.8148,.7722],[.8131,.7896],[.804,.8157],[.7912,.8296],[.789,.8487],[.7917,.8539],[.7971,.8574],[.8189,.8591]],[[.6886,.8574],[.6958,.8504],[.6974,.84],[.6806,.8209],[.6677,.7896],[.6643,.7741],[.6614,.7705],[.65,.7652],[.6314,.7726],[.6186,.7745],[.6129,.7809],[.6128,.7843],[.6206,.7983],[.6231,.8087],[.6227,.8226],[.6271,.8291],[.6729,.8419],[.6886,.8574]]]},"al-mona-1":{aspect:1.47466,rings:[[[.78,.7139],[.7514,.7135],[.7301,.7053],[.6914,.6812],[.67,.6802],[.6557,.6756],[.6329,.6564],[.6139,.6316],[.6057,.6253],[.5943,.6207],[.5686,.6202],[.5614,.6151],[.56,.5326],[.5493,.4632],[.5491,.4274],[.5529,.4126],[.5633,.3979],[.5964,.3642],[.61,.3461],[.6233,.3158],[.6293,.2779],[.6293,.2421],[.6267,.2295],[.6268,.1853],[.6358,.1621],[.6443,.1514],[.6729,.136],[.73,.1233],[.7757,.0948],[.7929,.0942],[.8171,.1069],[.8457,.1371],[.8729,.1595],[.8844,.1747],[.8912,.1895],[.8949,.2021],[.8978,.2253],[.9012,.2737],[.9169,.3221],[.921,.3537],[.931,.3853],[.934,.4042],[.9341,.4295],[.9282,.4611],[.9155,.4842],[.9095,.5011],[.9093,.5137],[.912,.5284],[.9114,.5768],[.906,.5958],[.8936,.6253],[.8829,.6683],[.8686,.6796],[.8286,.6921],[.8129,.7021],[.78,.7139]],[[.7154,.6232],[.77,.5931],[.7843,.5929],[.8243,.6087],[.8329,.6058],[.8406,.5958],[.8483,.5705],[.8487,.5453],[.8475,.52],[.8385,.4632],[.8384,.4442],[.8579,.3832],[.864,.3432],[.8632,.3179],[.8419,.2463],[.8337,.2253],[.8229,.2116],[.8114,.2028],[.7829,.1889],[.7157,.1754],[.6957,.1829],[.6797,.2021],[.6742,.2463],[.6832,.2926],[.683,.3137],[.6792,.3305],[.6646,.3684],[.6618,.3832],[.6616,.4063],[.6593,.4189],[.64,.4549],[.6332,.4968],[.6209,.5242],[.619,.5347],[.6208,.5474],[.6271,.5628],[.6486,.5964],[.66,.6088],[.6714,.6175],[.6843,.6229],[.7154,.6232]],[[.3614,.9014],[.3543,.9015],[.3343,.8867],[.3229,.8821],[.2857,.8965],[.2671,.8966],[.2286,.8641],[.2186,.8598],[.1914,.8595],[.1757,.8555],[.1529,.8427],[.1414,.8345],[.122,.8084],[.1095,.7874],[.0984,.7621],[.0686,.725],[.0645,.7095],[.0721,.6695],[.0755,.6253],[.0785,.6126],[.0929,.5809],[.1044,.5642],[.113,.5453],[.1166,.5305],[.1202,.4926],[.1314,.4544],[.1457,.4306],[.1971,.3758],[.21,.3588],[.2271,.3247],[.2457,.2996],[.2686,.2853],[.2871,.281],[.31,.2806],[.32,.2772],[.3514,.2774],[.3629,.2825],[.3807,.2989],[.3996,.3389],[.4157,.3604],[.44,.3822],[.4687,.4211],[.4767,.4379],[.4764,.4653],[.47,.4821],[.4445,.5326],[.4336,.5621],[.4273,.5958],[.4274,.6126],[.4305,.6295],[.4543,.6867],[.4576,.7095],[.4543,.7337],[.4369,.7768],[.4181,.8063],[.4092,.8147],[.3924,.8379],[.3757,.8893],[.3686,.8988],[.3614,.9014]],[[.2821,.8105],[.3014,.8035],[.3214,.7899],[.3386,.7751],[.3462,.7621],[.3483,.7516],[.3487,.7095],[.3555,.6779],[.3537,.6274],[.3643,.5947],[.3697,.5874],[.3736,.5389],[.3717,.5284],[.3817,.5074],[.4079,.4695],[.4144,.4463],[.4143,.4358],[.41,.4209],[.3986,.4038],[.39,.3954],[.3243,.3556],[.2971,.3473],[.2871,.3477],[.26,.3638],[.2171,.4074],[.2057,.4239],[.1894,.4674],[.184,.4989],[.1836,.5242],[.1801,.5474],[.1761,.56],[.1392,.6253],[.1279,.6547],[.1242,.6737],[.1283,.6926],[.1386,.7058],[.1757,.7129],[.1829,.7189],[.2097,.7705],[.2271,.7916],[.2571,.8088],[.2821,.8105]]]},"al-safeya-1":{aspect:1.16805,rings:[[[.6957,.7151],[.6843,.7153],[.6743,.7094],[.6543,.6764],[.623,.6427],[.6184,.6344],[.6149,.6227],[.6151,.606],[.6186,.5951],[.6307,.5776],[.6362,.5659],[.6394,.5526],[.6301,.5292],[.61,.5008],[.6009,.4758],[.6068,.4508],[.6214,.4342],[.6572,.4157],[.6727,.4023],[.6727,.3973],[.6681,.3907],[.6626,.3756],[.6621,.3673],[.6657,.3548],[.6752,.3372],[.6764,.3205],[.6835,.3105],[.6833,.3055],[.6771,.3035],[.6386,.3121],[.6243,.3125],[.5986,.321],[.59,.3209],[.5829,.3172],[.5793,.3105],[.5761,.2938],[.5757,.2805],[.5649,.2104],[.5642,.187],[.5557,.1792],[.5443,.1818],[.52,.1814],[.5154,.177],[.515,.1703],[.52,.1645],[.5329,.1612],[.55,.1609],[.5579,.1569],[.5603,.1519],[.5597,.1336],[.5632,.1269],[.57,.1229],[.6929,.0954],[.7571,.0783],[.7729,.0751],[.7914,.0755],[.7976,.0835],[.8034,.1202],[.8094,.182],[.8145,.2104],[.8174,.2521],[.8136,.2604],[.8071,.2643],[.7171,.289],[.7122,.2922],[.7115,.2955],[.7153,.3072],[.7227,.3239],[.7235,.3422],[.7308,.3556],[.7339,.3689],[.7321,.3856],[.74,.3921],[.7829,.3925],[.7986,.3986],[.8107,.4073],[.8429,.4413],[.8695,.4558],[.8957,.4774],[.9034,.4908],[.9071,.5301],[.9129,.5426],[.9247,.5593],[.9281,.5693],[.934,.6093],[.934,.6227],[.9271,.6374],[.898,.6611],[.88,.683],[.8614,.697],[.8429,.7007],[.82,.695],[.7971,.6949],[.7586,.702],[.7243,.6979],[.7071,.705],[.6957,.7151]],[[.2943,.9222],[.2871,.9229],[.2743,.9197],[.2286,.9027],[.1729,.9052],[.1629,.9001],[.1371,.8939],[.1143,.8931],[.1029,.8872],[.0968,.8815],[.0937,.8748],[.089,.8447],[.0654,.788],[.0649,.7613],[.0686,.752],[.0757,.7441],[.0971,.7299],[.1129,.7129],[.117,.7045],[.1174,.6694],[.1092,.6361],[.1094,.621],[.1133,.6093],[.1186,.6015],[.1257,.5959],[.1443,.5857],[.1686,.5795],[.1843,.5788],[.2071,.5706],[.2091,.5626],[.2065,.5509],[.2068,.5376],[.2224,.5092],[.2235,.4958],[.2283,.4808],[.2271,.4758],[.2214,.4725],[.1257,.4724],[.1205,.4708],[.115,.4641],[.112,.4541],[.112,.2788],[.1157,.2688],[.1229,.2624],[.15,.259],[.1686,.2619],[.2086,.259],[.3557,.259],[.3643,.2623],[.3699,.2705],[.3703,.3272],[.373,.3406],[.3731,.4457],[.3693,.4624],[.3629,.4688],[.3486,.4724],[.2657,.4727],[.2629,.4746],[.262,.4808],[.2652,.5058],[.2774,.5292],[.2811,.5442],[.2714,.578],[.2857,.5874],[.3114,.5952],[.3314,.6075],[.3545,.6611],[.3825,.6978],[.3943,.7195],[.3949,.7513],[.3844,.7846],[.3896,.8063],[.3896,.8297],[.3845,.8431],[.3807,.8681],[.3718,.8815],[.3471,.8912],[.3114,.9158],[.2943,.9222]],[[.7827,.6644],[.807,.6511],[.8301,.6244],[.8486,.618],[.8714,.617],[.8786,.613],[.8807,.6093],[.8776,.5977],[.8636,.571],[.8405,.5476],[.8297,.5309],[.8254,.5075],[.8136,.4791],[.8057,.4707],[.7729,.4473],[.7529,.437],[.7343,.4372],[.6971,.4464],[.6714,.4556],[.6619,.4624],[.6566,.4708],[.6597,.4825],[.68,.5025],[.6893,.5192],[.6902,.5442],[.7007,.5743],[.701,.596],[.7036,.606],[.7038,.6344],[.7071,.643],[.7186,.6525],[.7471,.6646],[.7827,.6644]],[[.2334,.8681],[.2414,.8659],[.2614,.8523],[.2857,.841],[.32,.8489],[.3329,.8452],[.3362,.8414],[.3369,.8247],[.3335,.8063],[.3177,.7646],[.3177,.7346],[.323,.7112],[.3228,.7012],[.319,.6895],[.2939,.6477],[.2771,.6304],[.2671,.6269],[.25,.6265],[.2414,.6238],[.1843,.624],[.1743,.6276],[.1687,.6327],[.1622,.6477],[.1629,.6552],[.1754,.6795],[.1757,.6995],[.1652,.7329],[.1644,.7629],[.157,.7796],[.1558,.7997],[.1458,.8214],[.1456,.8314],[.1524,.8431],[.1618,.8531],[.1857,.8661],[.1971,.8697],[.2334,.8681]],[[.2051,.8948],[.22,.8924],[.2227,.8898],[.22,.8868],[.2,.8867],[.1829,.8836],[.1486,.8681],[.1314,.8643],[.1171,.8558],[.1086,.8556],[.105,.8598],[.1069,.8664],[.1143,.8722],[.1471,.8757],[.183,.8948],[.2051,.8948]]]},"al-sondos-1":{aspect:1.41944,rings:[[[.71,.6717],[.68,.6722],[.6386,.6537],[.6129,.6484],[.5957,.6357],[.5867,.6146],[.5854,.5842],[.5598,.5213],[.5535,.497],[.5497,.4726],[.5498,.4564],[.5562,.43],[.5796,.3813],[.5919,.3448],[.5924,.3083],[.5948,.2961],[.5924,.2819],[.5925,.2272],[.6019,.2008],[.6104,.1846],[.63,.1638],[.6829,.1323],[.7114,.1194],[.73,.1184],[.7457,.1047],[.7657,.0959],[.7829,.0916],[.7943,.092],[.8043,.0964],[.8148,.1055],[.8257,.1334],[.8457,.1493],[.8599,.1684],[.8692,.1927],[.8735,.2231],[.8797,.2475],[.8989,.2819],[.927,.3428],[.9333,.3671],[.9339,.3773],[.9336,.4037],[.9249,.4503],[.9339,.5051],[.9337,.5335],[.9281,.5659],[.9274,.5862],[.9205,.6045],[.9114,.6162],[.88,.6345],[.8443,.6598],[.8243,.6682],[.7914,.6687],[.7557,.6503],[.7457,.6492],[.74,.6504],[.7229,.6673],[.71,.6717]],[[.32,.9049],[.3071,.9053],[.2957,.8976],[.2886,.8875],[.28,.8863],[.2714,.8872],[.2429,.9014],[.2257,.906],[.2,.906],[.17,.8935],[.1386,.8714],[.1057,.8577],[.0957,.8497],[.087,.8337],[.0826,.8032],[.0709,.7586],[.0768,.6836],[.0731,.6633],[.065,.6369],[.0649,.5903],[.1246,.4462],[.1414,.3868],[.1509,.3692],[.1729,.3455],[.2029,.3281],[.2186,.3139],[.2371,.3018],[.2543,.2934],[.2757,.2937],[.3557,.3336],[.4075,.3651],[.4257,.3879],[.4364,.4199],[.4367,.4523],[.4248,.5193],[.4251,.5355],[.4314,.564],[.4501,.6045],[.4657,.6297],[.4702,.6511],[.4667,.6815],[.4605,.7059],[.4435,.7546],[.4372,.7789],[.4344,.8073],[.4363,.8215],[.4286,.8513],[.4229,.858],[.41,.8661],[.3743,.8796],[.3529,.8934],[.3343,.9014],[.32,.9049]]]}},vM=`
  uniform float uAspect;
  varying vec2 vUv; varying vec3 vN; varying vec3 vObjN; varying vec3 vPos;
  void main(){
    vUv = vec2(position.x + .5, position.y * uAspect + .5);
    vObjN = normal; vN = normalize(normalMatrix * normal); vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,xM=`
  precision highp float;
  uniform sampler2D uMap; uniform sampler2D uMetalMap;
  uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbient; uniform float uGloss;
  varying vec2 vUv; varying vec3 vN; varying vec3 vObjN; varying vec3 vPos;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  void main(){
    float gold = texture2D(uMetalMap, vUv).r;
    vec3 base = mix(vec3(.80,.79,.77), vec3(.86,.68,.40), gold);
    vec3 N = normalize(vN);
    vec3 L = normalize(vec3(uLight.x, uLight.y, max(uLight.z, .6)));
    vec3 V = vec3(0., 0., 1.), H = normalize(L + V);
    vec3 col;
    if (vObjN.z > .5) {
      // the front face sits right behind the photograph: same colours, so edges meet cleanly
      col = texture2D(uMap, vUv).rgb;
    } else if (vObjN.z < -.5) {
      // closed cast back: satin brushed, broad soft highlight
      float brush = noise(vec2(vUv.x * 900., vUv.y * 18.)) - .5;
      N = normalize(N + vec3(brush * .06, 0., 0.));
      float diff = max(dot(N, L), 0.);
      float spec = pow(max(dot(N, H), 0.), uGloss * .35) * .45;
      // brushed metal catches the room as a soft band that moves with the light
      float env = .62 + .38 * smoothstep(.0, 1., .5 + .5 * sin((vUv.x * 1.2 - vUv.y * .8) * 4.2 + uLight.x * 1.6));
      col = base * (uAmbient * .6 + diff * uLightColor * .42) * env + spec * env * uLightColor * mix(vec3(1.), base, .6) * .6;
      col *= .9 + .1 * (noise(vec2(vUv.x * 900., vUv.y * 18.)));
    } else {
      // the edge: polished cast metal
      float diff = max(dot(N, L), 0.);
      float spec = pow(max(dot(N, H), 0.), uGloss) * 1.3;
      float rim = pow(1. - abs(dot(N, V)), 2.) * .25;
      col = base * (uAmbient * .62 + diff * uLightColor * .6) + (spec + rim) * uLightColor * mix(vec3(1.), base, .6);
    }
    gl_FragColor = vec4(col, 1.);
  }
`;function yM(r){const t=160/Math.max(r.width,r.height),n=Math.max(1,Math.round(r.width*t)),i=Math.max(1,Math.round(r.height*t)),s=document.createElement("canvas");s.width=n,s.height=i;const a=s.getContext("2d");a.drawImage(r,0,0,n,i);const o=a.getImageData(0,0,n,i).data,l=new Int32Array(n*i).fill(-1),c=[];for(let f=0;f<n*i;f++){if(l[f]!==-1||o[f*4+3]<128)continue;const h=c.length,m=[f];let _=0,p=n,g=i,y=0,S=0,x=0;for(l[f]=h;m.length;){const E=m.pop(),b=E%n,v=E/n|0;_++,x+=b,p=Math.min(p,b),y=Math.max(y,b),g=Math.min(g,v),S=Math.max(S,v);for(const M of[E-1,E+1,E-n,E+n])M<0||M>=n*i||l[M]!==-1||o[M*4+3]<128||M===E-1&&b===0||M===E+1&&b===n-1||(l[M]=h,m.push(M))}c.push({n:_,x0:p/n,x1:(y+1)/n,y0:g/i,y1:(S+1)/i,cx:x/_/n})}const u=Math.max(...c.map(f=>f.n),1);return c.filter(f=>f.n>u*.18).sort((f,h)=>f.cx-h.cx).map(f=>{const h=f.y0+(f.y1-f.y0)*.2;let m=null;for(let _=h;_<f.y0+(f.y1-f.y0)*.45&&!m;_+=1/i){const p=Math.min(i-1,Math.round(_*i));let g=-1,y=1e9;for(let S=Math.round(f.x0*n);S<f.x1*n;S++){const x=p*n+S;if(o[x*4+3]<200)continue;const E=Math.abs(S/n-f.cx);E<y&&(y=E,g=S)}g>=0&&(m={x:g/n,y:p})}return{...f,px:m?m.x:f.cx,py:m?m.y/i:h,size:Math.max(f.x1-f.x0,(f.y1-f.y0)*.8)}})}function SM(r,e,t){const i=256/Math.max(r.width,r.height),s=Math.max(1,Math.round(r.width*i)),a=Math.max(1,Math.round(r.height*i)),o=document.createElement("canvas");o.width=s,o.height=a;const l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(r,0,0,s,a);const c=l.getImageData(0,0,s,a).data,u=new Float32Array(s*a),d=new Float32Array(s*a),f=new Int16Array(s*a).fill(-1),h=e.map(()=>({g:0,w:0}));for(let g=0;g<a;g++)for(let y=0;y<s;y++){const S=g*s+y;if(c[S*4+3]<128)continue;const x=c[S*4]/255,E=c[S*4+1]/255,b=c[S*4+2]/255,v=.299*x+.587*E+.114*b,M=x-b,C=Math.max(x,E,b)-Math.min(x,E,b);let A=-1;M>.12&&v>.32&&C<.55?A=1:M<.05&&v>.5&&C<.1&&(A=0);const L=e.findIndex(N=>y/s>=N.x0&&y/s<=N.x1&&g/a>=N.y0&&g/a<=N.y1);f[S]=L,!(A<0)&&(u[S]=A,d[S]=1,L>=0&&(h[L].g+=A,h[L].w+=1))}const m=(g,y)=>{const S=new Float32Array(g.length);for(let x=0;x<a;x++){let E=0;for(let b=-y;b<s;b++)b+y<s&&(E+=g[x*s+b+y]),b-y-1>=0&&(E-=g[x*s+b-y-1]),b>=0&&(S[x*s+b]=E)}for(let x=0;x<s;x++){let E=0;for(let b=-y;b<a;b++)b+y<a&&(E+=S[(b+y)*s+x]),b-y-1>=0&&(E-=S[(b-y-1)*s+x]),b>=0&&(g[b*s+x]=E)}};for(let g=0;g<3;g++)m(u,6),m(d,6);const _=l.createImageData(s,a);for(let g=0;g<s*a;g++){let y=d[g]>.001?u[g]/d[g]:.5;const S=f[g];if(S>=0&&h[S].w>20){const x=h[S].g/h[S].w;x>.62?y=1:x<.22&&(y=0)}y=Math.max(0,Math.min(1,(y-.5)*1.6+.5)),t.includes("silver")?t.includes("gold")||(y=0):y=1,_.data[g*4]=_.data[g*4+1]=_.data[g*4+2]=Math.round(y*255),_.data[g*4+3]=255}l.putImageData(_,0,0);const p=new m1(o);return p.colorSpace=nr,p}function MM(r,e){var o;const t=(((o=_M[r])==null?void 0:o.rings)||[]).map(l=>l.map(([c,u])=>new Te(c-.5,(.5-u)/e))),n=(l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){const h=c[d],m=c[f];h.y>l.y!=m.y>l.y&&l.x<(m.x-h.x)*(l.y-h.y)/(m.y-h.y)+h.x&&(u=!u)}return u},i=l=>Math.abs(ar.area(l)),s=t.map((l,c)=>{const u=t.map((d,f)=>f!==c&&i(d)>i(l)&&n(l[0],d)?f:-1).filter(d=>d>=0);return{r:l,depth:u.length,parent:u.sort((d,f)=>i(t[d])-i(t[f]))[0]}}),a=new Map;return s.forEach((l,c)=>{if(l.depth%2===0){const u=ar.isClockWise(l.r)?[...l.r].reverse():l.r;a.set(c,new Em(u))}}),s.forEach(l=>{if(l.depth%2===1&&a.has(l.parent)){const c=ar.isClockWise(l.r)?l.r:[...l.r].reverse();a.get(l.parent).holes.push(new dh(c))}}),[...a.values()]}async function bM(r,e,{metals:t=["silver","gold"],key:n,thick:i=.06,posts:s=!0}={}){const a=e.material.uniforms.uMap.value,o=a.image,l=o.width/o.height;a.generateMipmaps=!0,a.minFilter=sr,a.needsUpdate=!0;const c=yM(o),d=(c.length?c.reduce((b,v)=>b+v.size,0)/c.length:.5)*i,f=e.material.uniforms,h=SM(o,c,t),m=new Fa;r.scene.remove(e),m.add(e),e.position.z=d/2+d*.02,e.material.depthWrite=!0;const _=Math.min(d*.22,.0016),p=new uf(MM(n,l),{depth:d-_*2,steps:1,curveSegments:1,bevelEnabled:!0,bevelThickness:_,bevelSize:_,bevelOffset:-_,bevelSegments:2});p.translate(0,0,-(d-_*2)/2),p.computeVertexNormals();const g=new Wi(p,new fr({vertexShader:vM,fragmentShader:xM,uniforms:{uMap:{value:a},uMetalMap:{value:h},uAspect:{value:l},uLight:f.uLight,uLightColor:f.uLightColor,uAmbient:f.uAmbient,uGloss:f.uGloss}}));m.add(g);const y=new ex({color:12894651,specular:16777215,shininess:70}),S=s?c.map(b=>{const v=b.size*.011,M=b.size*.3,C=new Wi(new of(v,v,M,14),y);return C.rotation.x=Math.PI/2,C.position.set(b.px-.5,(.5-b.py)/l,-d/2-M/2),m.add(C),C}):[],x=new ux(16777215,.55),E=new cx(16777215,1.6);return r.scene.add(m,x,E),{group:m,aspect:l,parts:c,place({x:b,y:v,w:M,rx:C=0,ry:A=0,light:L}){m.scale.set(M,M,M),e.scale.set(1,1/l,1),m.position.set(b-r.w/2,r.h/2-v,0),m.rotation.set(C,A,0),L&&E.position.set(L.x,L.y,1)},dispose(){r.scene.remove(m,x,E),p.dispose(),g.material.dispose(),S.forEach(b=>b.geometry.dispose()),y.dispose(),h.dispose()}}}const Zm="ds-bag-v1";let wi=EM();const yh=new Set;function EM(){try{return JSON.parse(localStorage.getItem(Zm))||[]}catch{return[]}}function eu(){localStorage.setItem(Zm,JSON.stringify(wi)),yh.forEach(r=>r(wi))}const ti={get items(){return wi.map(r=>({...r,piece:ai.find(e=>e.id===r.id)})).filter(r=>r.piece)},add(r){const e=wi.find(t=>t.id===r);e?e.qty++:wi.push({id:r,qty:1}),eu()},set(r,e){wi=e<=0?wi.filter(t=>t.id!==r):wi.map(t=>t.id===r?{...t,qty:e}:t),eu()},clear(){wi=[],eu()},count(){return wi.reduce((r,e)=>r+e.qty,0)},subtotal(){return this.items.reduce((r,e)=>r+e.piece.price*e.qty,0)},shipping(r){const e=ca.find(t=>t.id===r)||ca[0];return this.items.length?e.fee:0},on(r){return yh.add(r),()=>yh.delete(r)}};function wM(){const r=document.querySelector(".bag"),e=r.querySelector(".bag__items"),t=r.querySelector(".bag__foot"),n=()=>{r.classList.add("is-open"),r.setAttribute("aria-hidden","false")},i=()=>{r.classList.remove("is-open"),r.setAttribute("aria-hidden","true")};document.addEventListener("click",a=>{a.target.closest("[data-open-bag]")&&n(),a.target.closest("[data-close-bag]")&&i();const o=a.target.closest("[data-qty]");if(o){const[l,c]=o.dataset.qty.split(":"),u=wi.find(d=>d.id===l);u&&ti.set(l,u.qty+Number(c))}}),addEventListener("keydown",a=>a.key==="Escape"&&i()),addEventListener("hashchange",i);const s=()=>{document.querySelectorAll("[data-bag-count]").forEach(o=>o.textContent=ti.count()),document.querySelectorAll("[data-bag-count-pad]").forEach(o=>o.textContent=String(ti.count()));const a=ti.items;if(!a.length){e.innerHTML='<div class="bag__empty"><p class="ital" style="font-size:22px">Your tale has not begun yet.</p><p class="label" style="margin-top:12px">The bag is empty</p></div>',t.innerHTML='<a class="btn btn--block" href="#/collection" data-close-bag>Discover the collection</a>';return}e.innerHTML=a.map(({piece:o,qty:l})=>`
      <div class="bag__item">
        <img src="${o.media.pack[0].src}" alt="${o.name}" />
        <div><div class="display">${o.name}</div><div class="label" style="opacity:.6">${o.finish}</div>
          <div class="qty"><button data-qty="${o.id}:-1" aria-label="One less">−</button>${l}<button data-qty="${o.id}:1" aria-label="One more">+</button></div></div>
        <div>${Dn(o.price*l)}</div>
      </div>`).join(""),t.innerHTML=`
      <div class="row-sb"><span class="label">Subtotal</span><span>${Dn(ti.subtotal())}</span></div>
      <p class="note">Delivery anywhere in Egypt is included.</p>
      <a class="btn btn--solid btn--block" href="#/checkout" data-close-bag>Checkout</a>`};return ti.on(s),s(),{open:n,close:i}}const tu={gold:["14K gold plating","#d9b25e"],silver:["925 sterling silver","#c9c9c6"],enamel:["Black enamel","#1e1f22"],brown:["Earth enamel","#5a3424"],gems:["Gemstones","conic-gradient(#c0392b,#2e5fb8,#2f8f5b,#e0a43a,#c0392b)"]},TM={"al-amarna":.045,"al-hala":.055,"al-mona":.07,"al-elham":.06,"al-sondos":.085,"al-amina":.06,"al-amal":.07,"al-safeya":.055},Jm={"al-amarna":["silver","gold","gems"],"al-hala":["enamel","gold","gems"],"al-mona":["gold"],"al-elham":["silver","gold","gems"],"al-sondos":["silver","gold"],"al-amina":["silver","gold","brown"],"al-amal":["silver","gold"],"al-safeya":["silver","gold","gems"]};function AM(r){const e=ai.findIndex(a=>a.id===r),t=ai[e];if(!t)return null;const n=ai[(e+1)%ai.length],i=Jm[t.id]||[],s=[...t.media.pack.map(a=>({...a,kind:"pack"})),...t.media.worn.slice(0,3).map(a=>({...a,kind:"worn"}))];return`
  <section class="piece">
    <div class="piece__view" style="background:${Mo.daylight.bg}">
      <div class="piece__shadow"></div>
      <canvas aria-label="${t.name}, drag to turn it in the light"></canvas>
      <div class="worn-layer"><img alt="${t.name} worn by the model" /></div>
      <span class="label vlabel">Light study</span>
      <div class="piece__lights" role="group" aria-label="Lighting">
        ${Object.entries(Mo).map(([a,o],l)=>`<button class="chip${l?"":" is-on"}" data-light="${a}">${o.label}</button>`).join("")}
      </div>
      <span class="label vhint">${matchMedia("(pointer: coarse)").matches?"Drag with your finger, scroll or tilt your phone to turn it":"Drag or scroll to turn it, move to move the light"}</span>
      <div class="piece__dial" aria-live="polite"><button class="chip" data-turn>Turn</button><span class="label" data-angle>Front, 0°</span></div>
      <div class="piece__thumbs">
        ${s.map((a,o)=>`<button class="${o?"":"is-on"}" data-view="${o}" data-kind="${a.kind}" data-src="${a.src}" aria-label="${a.kind==="pack"?"Product view":"Worn view"}"><img src="${a.src}" alt="" /></button>`).join("")}
      </div>
    </div>
    <div class="piece__info">
      <div class="piece__title"><div><span class="label">Beings in Context</span><h1 class="display">${t.name}</h1></div>${$h(t.id)}</div>
      <p class="piece__line">${t.line}</p>
      <div class="piece__price"><strong>${Dn(t.price)}</strong><span class="label">Pair of earrings</span></div>
      <button class="btn btn--solid btn--block" data-add="${t.id}">Add to bag</button>
      <ul class="piece__perks">
        <li>Complimentary delivery anywhere in Egypt</li>
        <li>Gift-wrapped in the signature box</li>
        <li>Returns within 14 days, <a href="#/returns">details</a></li>
      </ul>
      <p class="piece__story">${t.story}</p>
      <details class="acc" open><summary><span>Product details</span><i></i></summary><div class="acc__body"><dl class="specs">
        <dt>Material</dt><dd>925 sterling silver, finished with 14K gold plating${t.gems?", set with gemstones":""}</dd>
        <dt>Finish</dt><dd>${t.finish}</dd>
        <dt>Closure</dt><dd>Push-back post</dd>
        <dt>Made in</dt><dd>${Ar.city}, by hand</dd>
      </dl></div></details>
      <details class="acc"><summary><span>Delivery and returns</span><i></i></summary><div class="acc__body"><p>Included anywhere in Egypt: ${ca.map(a=>`${a.label.toLowerCase().replace(/^cairo/,"Cairo").replace("giza","Giza")} in ${a.eta}`).join(", ")}. Returns within 14 days of delivery, unworn and in the original packaging. <a href="#/delivery">Delivery</a>, <a href="#/returns">Returns</a></p></div></details>
      <details class="acc"><summary><span>Jewellery care</span><i></i></summary><div class="acc__body"><p>Put it on after perfume and creams, keep it dry, store it in its pouch and wipe it with a soft cloth. <a href="#/care">The full care guide</a></p></div></details>
      <div><span class="label">Colours and shades</span>
        <div class="tones">${i.map(a=>`<span class="tone" title="${tu[a][0]}" style="background:${tu[a][1]}"></span>`).join("")}</div>
        <p class="note" style="margin-top:8px">${i.map(a=>tu[a][0]).join(", ")}</p>
      </div>
      <div class="piece__home"><span class="label">Where it comes from in Beings in Context (${ld(t.id).n})</span>
        <div class="bic piece__bic">${Ym(ld(t.id),{focus:t.id})}</div>
        <div class="themes">${t.themes.map(a=>`<span class="label">${ev[a]}</span>`).join("")}</div>
        <a class="btn" href="#/map?focus=${t.id}">See it with the whole collection</a></div>
      <div><span class="label" style="display:block;margin-bottom:12px">Worn</span>
        <div class="worn-grid">${t.media.worn.map(a=>`<img src="${a.src}" alt="${t.name} worn" loading="lazy" />`).join("")}</div></div>
    </div>
  </section>
  <a class="next" href="#/piece/${n.id}"><span class="label">Next tale</span><span class="display">${n.name}</span></a>
  ${rc()}`}function RM(r,e){const t=ai.find(U=>U.id===e),n=r.querySelector(".piece__view"),i=n.querySelector("canvas"),s=n.querySelector(".worn-layer img"),a=[];if(r.querySelector("[data-add]").addEventListener("click",U=>{ti.add(t.id);const k=U.currentTarget;k.textContent="Added, view bag",k.setAttribute("data-open-bag",""),setTimeout(()=>{k.textContent="Add to bag",k.removeAttribute("data-open-bag")},2600)}),!Xm())return i.replaceWith(Object.assign(document.createElement("img"),{src:t.media.pack[0].src,alt:t.name,style:"width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply"})),()=>a.forEach(U=>U());const o=n.querySelector(".piece__shadow"),l=new Wm(i);let c=null,u=null,d=0,f=0,h=0,m=!1,_=0,p=.4,g=.5,y=0,S=null;const x=n.querySelector("[data-angle]"),E=async(U,k)=>{u&&(u.dispose(),l.items=l.items.filter(P=>P!==c),u=null,c=null);const O=U.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/"),J=await l.add(O,{relief:2.4,metal:.9}),W=O.split("/").pop().replace(".webp","");u=await bM(l,J,{key:W,thick:TM[t.id]||.06,metals:(Jm[t.id]||[]).filter(P=>P==="gold"||P==="silver")}),c=J,oa.fromTo(c.material.uniforms.uOpacity,{value:0},{value:1,duration:.8}),k&&b(Math.PI*2,5.5,.6)},b=(U,k=1.6,O=0)=>{S==null||S.kill();const J={v:d};S=oa.to(J,{v:d+U,duration:k,delay:O,ease:"power2.inOut",onUpdate:()=>{d=J.v,y=0},onComplete:()=>S=null})};E(t.media.pack[0].src,!0),n.querySelector("[data-turn]").addEventListener("click",()=>b(Math.PI/2*(Math.round(d/(Math.PI/2))%4===0?2:1)));let v=0,M=!1;a.push(li.on(U=>{M=!0,y=0,p=U.x*1.1,g=.35+U.y})),i.addEventListener("pointerdown",U=>{m=!0,S==null||S.kill(),S=null,_=U.clientX,h=0,i.setPointerCapture(U.pointerId)});const C=()=>{m=!1};i.addEventListener("pointerup",C),i.addEventListener("pointercancel",C),i.addEventListener("lostpointercapture",C),i.addEventListener("pointermove",U=>{const k=i.getBoundingClientRect();if(p=(U.clientX-k.left)/k.width*2-1,g=-((U.clientY-k.top)/k.height*2-1),y=0,m){const O=U.clientX-_;d+=O*.012,h=O*.006,_=U.clientX}});let A=scrollY;const L=()=>{const U=scrollY-A;A=scrollY;const k=n.getBoundingClientRect();k.bottom>0&&k.top<innerHeight&&!n.classList.contains("is-worn")&&(S==null||S.kill(),S=null,d+=U*.006,y=0)};addEventListener("scroll",L,{passive:!0}),a.push(()=>removeEventListener("scroll",L)),n.querySelectorAll("[data-light]").forEach(U=>U.addEventListener("click",()=>{n.querySelectorAll("[data-light]").forEach(k=>k.classList.toggle("is-on",k===U)),l.setLight(U.dataset.light),n.style.transition="background .8s",n.style.background=Mo[U.dataset.light].bg,n.style.color=["candle","evening"].includes(U.dataset.light)?"#f0eee9":""})),n.querySelectorAll("[data-view]").forEach(U=>U.addEventListener("click",()=>{n.querySelectorAll("[data-view]").forEach(k=>k.classList.toggle("is-on",k===U)),U.dataset.kind==="worn"?(s.src=U.dataset.src,n.classList.add("is-worn")):(n.classList.remove("is-worn"),E(U.dataset.src))}));const N=Math.PI*2;let H="";const D=performance.now();return l.start(U=>{if(!u)return;const k=(U-D)/1e3;if(y+=1/60,y>2.5&&!m&&!M&&(p=Math.sin(k*.6)*.9,g=.4+Math.cos(k*.45)*.4),v+=((M?li.state.x*1.15:0)-v)*.12,l.pointLight(p,g),!S&&(m||(h*=.95),d+=h,!m&&!M&&Math.abs(h)<.002&&y>4)){const Me=Math.round(d/Math.PI)*Math.PI;d+=(Me-d)*.03}f=M?-li.state.y*.25:g*.08;const O=d+v,J=l.w,W=l.h,P=u.aspect,Q=Math.min(J*.62,W*.5*P);u.place({x:J/2,y:W*.47,w:Q,ry:O,rx:f,light:{x:p,y:g}});const be=Math.abs(Math.cos(O));o.style.width=Q*(.12+.78*be)+"px",o.style.top=W*.47+Q/P*.5+"px",o.style.transform=`translate(calc(-50% + ${-p*18}px), -50%)`,l.setSheen(.5+Math.sin(O)*.9);const Ne=Math.round((O%N+N)%N*180/Math.PI/10)*10%360,le=`${Ne<=40||Ne>=320?"Front":Ne>=140&&Ne<=220?"Back":"Side"}, ${Ne}°`;le!==H&&(x.textContent=le,H=le)}),a.push(()=>l.destroy()),()=>a.forEach(U=>U())}const _0=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),CM=["Cairo","Giza","Alexandria","Qalyubia","Sharqia","Dakahlia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","Faiyum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh","North Sinai","South Sinai"],PM=[{id:"card",label:"Card",sub:"Visa, Mastercard, Meeza"},{id:"wallet",label:"Mobile wallet",sub:"Vodafone Cash, Orange, Etisalat, WE Pay, InstaPay"},{id:"installments",label:"Instalments",sub:"valU, Souhoola, bank instalments"},{id:"cod",label:"Cash on delivery",sub:"Cairo and Giza only"}];function LM(){return ti.items.length?`
  <section class="checkout">
    <form class="checkout__form" novalidate>
      <div><span class="label">Checkout</span><h1 class="display">Your tale</h1></div>

      <div>
        <button type="button" class="applepay" data-applepay hidden aria-label="Pay with Apple Pay"> Pay</button>
        <p class="note" data-applepay-note style="margin-top:8px">Apple Pay appears on iPhone, iPad and Mac with Safari.</p>
        <div class="or label" style="margin-top:22px">or pay below</div>
      </div>

      <fieldset><legend class="label">Contact</legend>
        <div class="f2"><label class="field"><span>First name</span><input name="first" autocomplete="given-name" required></label>
        <label class="field"><span>Last name</span><input name="last" autocomplete="family-name" required></label></div>
        <div class="f2"><label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="field"><span>Mobile</span><input name="phone" type="tel" autocomplete="tel" placeholder="+20" required></label></div>
      </fieldset>

      <fieldset><legend class="label">Delivery</legend>
        ${ca.map((r,e)=>`<label class="opt"><input type="radio" name="zone" value="${r.id}" ${e?"":"checked"}><div>${r.label}<small>${r.eta}</small></div><span>${r.fee?"+ "+Dn(r.fee):"Included"}</span></label>`).join("")}
        <div class="f2"><label class="field"><span>Governorate</span><select name="gov">${CM.map(r=>`<option>${r}</option>`).join("")}</select></label>
        <label class="field"><span>City / area</span><input name="city" autocomplete="address-level2" required></label></div>
        <label class="field"><span>Street, building, floor, apartment</span><input name="street" autocomplete="street-address" required></label>
        <label class="field" data-country hidden><span>Country</span><input name="country" autocomplete="country-name" value="Egypt"></label>
        <p class="note">Delivery anywhere in Egypt is included in every price. Each pair ships insured, in the Dina Sallam box and bag.</p>
      </fieldset>

      <fieldset><legend class="label">Payment</legend>
        ${PM.map((r,e)=>`<label class="opt" data-method="${r.id}"><input type="radio" name="method" value="${r.id}" ${e?"":"checked"}><div>${r.label}<small>${r.sub}</small></div><span></span></label>`).join("")}
        <p class="note">Payments are processed by Paymob, licensed by the Central Bank of Egypt. Card details are entered on Paymob's secure page and never reach this site.</p>
      </fieldset>

      <button class="btn btn--solid btn--block" type="submit" data-pay>Pay</button>
      <p class="note" data-msg></p>
    </form>
    <aside class="checkout__sum" data-sum></aside>
  </section>`:'<section class="done"><div><p class="display">Your bag is empty</p><a class="btn" style="margin-top:30px" href="#/collection">Discover the collection</a></div></section>'}function DM(r,e){const t=r.querySelector("form");if(!t)return()=>{};const n=r.querySelector("[data-sum]"),i=()=>Object.fromEntries(new FormData(t)),s=()=>0,a=()=>{const u=ti.subtotal(),d=ti.shipping(i().zone),f=s();return{s:u,sh:d,f,t:u+d+f}},o=()=>{const{s:u,sh:d,f,t:h}=a();n.innerHTML=`<span class="label">Summary</span>
      ${ti.items.map(({piece:p,qty:g})=>`<div class="sum__item"><img src="${p.media.pack[0].src}" alt=""><div><div class="display" style="font-size:26px">${p.name}</div><span class="label" style="opacity:.6">× ${g}</span></div><span>${Dn(p.price*g)}</span></div>`).join("")}
      <div class="row-sb"><span>Subtotal</span><span>${Dn(u)}</span></div>
      <div class="row-sb"><span>Delivery</span><span>${d?Dn(d):"Included"}</span></div>
      ${f?`<div class="row-sb"><span>Cash on delivery fee</span><span>${Dn(f)}</span></div>`:""}
      <div class="row-sb sum__total"><span>Total</span><strong>${Dn(h)}</strong></div>
      <p class="note">Prices include VAT and delivery within Egypt.</p>`,r.querySelector("[data-pay]").textContent=`Pay ${Dn(h)}`;const m=i().zone==="intl";r.querySelector("[data-country]").hidden=!m;const _=r.querySelector('[data-method="cod"]');_.style.display=i().zone==="cairo"?"":"none",i().zone!=="cairo"&&i().method==="cod"&&(t.querySelector('[value="card"]').checked=!0)};t.addEventListener("change",o),o();const l=r.querySelector("[data-applepay]");window.ApplePaySession&&ApplePaySession.canMakePayments&&ApplePaySession.canMakePayments()&&(l.hidden=!1,r.querySelector("[data-applepay-note]").hidden=!0),l.addEventListener("click",()=>c("apple_pay")),t.addEventListener("submit",u=>{u.preventDefault(),c(i().method)});async function c(u){const d=r.querySelector("[data-msg]"),f=i(),h=["first","last","email","phone","city","street"].filter(_=>!String(f[_]||"").trim());if(u!=="apple_pay"&&h.length){d.textContent="Please fill in your name, contact details and address.",t.querySelector(`[name="${h[0]}"]`).focus();return}const m={method:u,customer:{first:f.first,last:f.last,email:f.email,phone:f.phone},address:{zone:f.zone,gov:f.gov,city:f.city,street:f.street,country:f.country},items:ti.items.map(({piece:_,qty:p})=>({id:_.id,name:_.name,price:_.price,qty:p})),totals:a()};d.textContent="Opening secure payment…";try{const _=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});if(!_.ok)throw new Error("no server");const{redirect:p}=await _.json();location.href=p}catch{sessionStorage.setItem("ds-last-order",JSON.stringify({...m,demo:!0,ref:"DS-"+Date.now().toString(36).toUpperCase()})),ti.clear(),e("#/thank-you")}}return()=>{}}function NM(){let r=null;try{r=JSON.parse(sessionStorage.getItem("ds-last-order"))}catch{}return`<section class="done"><div>
    <img src="/dina-sallam/brand/emblem-ink.png" alt="">
    <span class="label">${r?`Order ${_0(r.ref)}`:"Thank you"}</span>
    <h1 class="display" style="margin:14px 0 18px">Your tale<br/>begins</h1>
    <p class="ital" style="font-size:22px">${r?`Thank you, ${_0(r.customer.first||"friend")}.`:""} A confirmation is on its way.</p>
    ${r&&r.demo?'<p class="note" style="margin-top:18px">Preview mode: no payment was taken. With the Paymob keys in place this step charges the buyer.</p>':""}
    <a class="btn" style="margin-top:34px" href="#/">Back to the tales</a></div></section>`}const IM=tc.find(r=>r.id==="snake"),v0={x:.866,y:.958},UM=r=>r.media.pack[0].src.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/");function OM(){return`<section class="tail">
    <div class="tail__head">
      <span class="label">Tale map</span>
      <h1 class="display caps">${pi.name}</h1>
      <p class="lede">Eight pieces, one tale. Each opens onto its own.</p>
    </div>
    <div class="tail__snake">${df(IM,{pieces:!1,cls:"logo--dark"})}</div>
    <svg class="tail__line" aria-hidden="true"><path class="tail__path"/></svg>
    ${ai.map((r,e)=>`
    <a class="tail__piece" href="#/piece/${r.id}" style="--i:${e}">
      <i class="tail__thread"></i>
      <img src="${UM(r)}" alt="" draggable="false" />
      <span class="display">${r.name}</span><span class="label">${Dn(r.price)}</span>
    </a>`).join("")}
  </section>`}function FM(r,e){const t=r.querySelector(".tail"),n=t.querySelector(".tail__snake .logo"),i=t.querySelector(".tail__line"),s=i.querySelector("path"),a=[...t.querySelectorAll(".tail__piece")],o=[pf(t,{tapToOpen:!1})];let l={x:0};function c(){const m=t.getBoundingClientRect(),_=innerWidth>860,p=n.getBoundingClientRect(),g=p.left-m.left+p.width*v0.x,y=p.top-m.top+p.height*v0.y,S=[],x=160;if(_){const b=m.width,v=b-60,M=m.height*.26;for(let C=0;C<=x;C++){const A=C/x,L=g+(v-g)*A,N=y+30*Math.sin(A*Math.PI)-(y-M)*A*.55+Math.sin(A*Math.PI*2.6+.3)*m.height*.1*A;S.push([L,N])}}else{const b=m.width,v=m.height,M=v-140;for(let C=0;C<=x;C++){const A=C/x,L=y+(M-y)*A,N=b/2+(g-b/2)*(1-A)**2+Math.sin(A*Math.PI*3.6)*b*.3*Math.min(1,A*4);S.push([N,L])}}i.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),i.setAttribute("width",m.width),i.setAttribute("height",m.height),s.setAttribute("d","M"+S.map(([b,v])=>`${b.toFixed(1)},${v.toFixed(1)}`).join(" L"));const E=s.getTotalLength();s.style.strokeDasharray=E,s.style.setProperty("--len",E),a.forEach((b,v)=>{const M=s.getPointAtLength(E*(.13+v*(.84/(a.length-1))*.98));b.style.left=M.x+"px",b.style.top=M.y+"px"})}const u=new ResizeObserver(()=>c());u.observe(t),o.push(()=>u.disconnect());const d=n.querySelector("img");d.complete||d.addEventListener("load",c,{once:!0}),c(),requestAnimationFrame(()=>t.classList.add("is-drawn"));const f=()=>a.forEach((m,_)=>m.style.setProperty("--sw",(l.x*(6+_%3*3)).toFixed(2)+"deg"));o.push(li.on(m=>{l={x:m.x,y:m.y},f()}));const h=m=>{li.state.live||(l={x:m.clientX/innerWidth*2-1,y:0},f())};if(addEventListener("pointermove",h,{passive:!0}),o.push(()=>removeEventListener("pointermove",h)),e){const m=a.find(_=>_.getAttribute("href")==="#/piece/"+e);m&&m.classList.add("is-focus")}return()=>o.forEach(m=>m())}const x0="December 2026",BM=[["contact","Contact us"],["faq","FAQ"],["delivery","Delivery"],["returns","Returns"],["care","Jewellery care"],["about","The House"],["terms","Terms of sale"],["privacy","Privacy and cookies"]],nu=()=>{const r=['<a href="#/contact">the contact form</a>'];return r.length>1?r.slice(0,-1).join(", ")+" or "+r.at(-1):r[0]},In=(r,e,t=!1)=>`<details class="acc"${t?" open":""}><summary><span>${r}</span><i></i></summary><div class="acc__body">${e}</div></details>`;function br(r,e,t,n){return`
  <section class="info">
    <aside class="info__nav"><span class="label">May we help you?</span>
      ${BM.map(([i,s])=>`<a href="#/${i}"${i===r?' class="is-on"':""}>${s}</a>`).join("")}
    </aside>
    <article class="info__body">
      <h1 class="display">${e}</h1>
      ${t?`<p class="info__intro ital">${t}</p>`:""}
      ${n}
    </article>
  </section>
  ${rc()}`}const mf={faq:()=>br("faq","Frequently asked questions","If your question is not here, our client advisors are happy to help.",`
    <h2 class="label info__h">Orders and payment</h2>
    ${In("Which payment methods do you accept?","<p>Apple Pay, Visa, Mastercard and Meeza cards, mobile wallets and instalments through our payment partner Paymob. In Cairo and Giza you can also pay cash on delivery, at no extra cost.</p>",!0)}
    ${In("Are prices final?","<p>Yes. Prices are in Egyptian pounds and include VAT and delivery anywhere in Egypt.</p>")}
    ${In("Is my payment secure?","<p>Payments are processed by Paymob on their secure checkout. Your card details go directly to them and are never seen or stored by us.</p>")}
    <h2 class="label info__h">Delivery</h2>
    ${In("How long does delivery take?",`<p>${ca.map(r=>`${r.label}: ${r.eta}`).join(". ")}. Orders placed before 14:00 on a working day leave the studio the same day when the piece is in stock.</p>`)}
    ${In("Do you deliver outside Egypt?","<p>Not yet. For now we deliver anywhere in Egypt.</p>")}
    ${In("Will my order arrive gift-wrapped?","<p>Every piece arrives in our signature box and pouch. Tell us at checkout if it is a gift and we leave the price out of the parcel.</p>")}
    <h2 class="label info__h">Returns</h2>
    ${In("Can I return a piece?",'<p>Yes, within 14 days of delivery, unworn, in its original condition and packaging, with the protective backs in place. We arrange the pick-up inside Egypt. See <a href="#/returns">Returns</a>.</p>')}
    ${In("What if my piece arrives damaged or has a defect?","<p>Contact us within 30 days of delivery with a photo. We repair, replace or refund it, and collect it at no cost.</p>")}
    <h2 class="label info__h">The pieces</h2>
    ${In("What are the pieces made of?",`<p>${Ar.material} Each piece is cast and finished by hand in Cairo.</p>`)}
    ${In("Will two pieces look exactly the same?","<p>Not exactly. Every piece is finished by hand, so small differences in texture and plating are part of it. The Untold Tales celebrate the imperfections that add allure.</p>")}
    ${In("Are the earrings suitable for sensitive ears?","<p>The posts are 925 sterling silver. If you know you react to certain metals, contact us before ordering and we will tell you exactly what each piece contains.</p>")}
    ${In("Do the earrings come as a pair?","<p>Yes, every price is for the pair. If you lose one, contact us and we will try to make a single for you.</p>")}
    ${In("Will the gold plating last?",'<p>With care, for a long time. Plating wears slowly with friction, perfume and water. Follow our <a href="#/care">care guide</a>, and ask us about re-plating when it is time.</p>')}
    <h2 class="label info__h">Visiting us</h2>
    ${In("Can I see the pieces in person?",'<p>Yes. Book a private appointment in Cairo and we will prepare the collection for you. <a href="#/contact?book=1">Request an appointment</a>.</p>')}`),delivery:()=>br("delivery","Delivery","Complimentary delivery anywhere in Egypt, with every piece gift-wrapped.",`
    <table class="info__table"><thead><tr><th>Destination</th><th>Time</th><th>Cost</th></tr></thead><tbody>
      ${ca.map(r=>`<tr><td>${r.label}</td><td>${r.eta}</td><td>${r.fee?Dn(r.fee):"Included"}</td></tr>`).join("")}
    </tbody></table>
    <h2 class="label info__h">When your order leaves</h2>
    <p>Orders placed before 14:00 on a working day (Sunday to Thursday) leave the studio the same day when the piece is in stock. You receive the tracking details by email and text message as soon as it ships.</p>
    <h2 class="label info__h">Cash on delivery</h2>
    <p>Available in Cairo and Giza, at no extra cost. Our courier accepts cash or card on the doorstep.</p>
    <h2 class="label info__h">Gifts</h2>
    <p>Every piece arrives in our signature box and pouch. If the order is a gift, say so at checkout: we leave the price out and add a handwritten card with your message.</p>`),returns:()=>br("returns","Returns","Changed your mind? You have 14 days from delivery.",`
    <h2 class="label info__h">Returns within 14 days</h2>
    <p>You can return any piece within 14 days of receiving it, without giving a reason, as Egypt's Consumer Protection Law (No. 181 of 2018) provides. The piece must be unworn, in its original condition, with its protective backs, box, pouch and receipt or order number.</p>
    <p>For hygiene, we cannot accept earrings that have been worn, unless they are defective.</p>
    <h2 class="label info__h">How to return</h2>
    <ol class="info__steps">
      <li>Contact us through ${nu()} with your order number and the piece you want to return.</li>
      <li>Inside Egypt, we arrange a courier to collect it from you at no cost.</li>
      <li>Once the piece arrives and we have checked it, we refund you within 7 working days.</li>
    </ol>
    <h2 class="label info__h">Refunds</h2>
    <p>We refund the full price to the original payment method. Orders paid in cash on delivery are refunded by bank transfer or mobile wallet, as you prefer. Your bank may take a few more days to show the refund.</p>
    <h2 class="label info__h">Exchanges</h2>
    <p>Prefer another piece? Tell us when you start the return and we send the new one as soon as the first is on its way back.</p>
    <h2 class="label info__h">Defective or damaged pieces</h2>
    <p>If a piece arrives damaged or develops a manufacturing defect, contact us within 30 days of delivery with a photo. We repair, replace or refund it, at no cost to you.</p>
`),privacy:()=>br("privacy","Privacy and cookies",`How we look after your personal data. Last updated ${x0}.`,`
    <h2 class="label info__h">Who we are</h2>
    <p>This website is run by ${Kr.company}, ${Kr.address}, which is responsible for your personal data under Egypt's Personal Data Protection Law (No. 151 of 2020). You can reach us about privacy through ${nu()}.</p>
    <h2 class="label info__h">What we collect, and why</h2>
    <table class="info__table"><thead><tr><th>Data</th><th>Why</th><th>Basis</th></tr></thead><tbody>
      <tr><td>Name, email, phone, delivery address, order details</td><td>To deliver your order, send updates and handle returns</td><td>Our contract with you</td></tr>
      <tr><td>Order and invoice records</td><td>Accounting and tax</td><td>Legal obligation</td></tr>
      <tr><td>Name, email and message from the contact form</td><td>To answer you</td><td>Your consent</td></tr>
      <tr><td>Email for the newsletter</td><td>To send news of new pieces and events</td><td>Your consent, which you can withdraw at any time</td></tr>
    </tbody></table>
    <h2 class="label info__h">Payments</h2>
    <p>Payments are handled by our payment partner Paymob. Your card or wallet details go directly to them; we never see or store them.</p>
    <h2 class="label info__h">Who we share it with</h2>
    <p>Only those who help us fulfil your order: Paymob for payment, our courier for delivery inside Egypt. We never sell your data or share it for advertising.</p>
    <h2 class="label info__h">How long we keep it</h2>
    <p>Order records: as long as Egyptian tax and accounting rules require. Contact messages: 12 months. Newsletter: until you unsubscribe.</p>
    <h2 class="label info__h">Cookies and device storage</h2>
    <p>The site stores three things on your device so it works: your bag, your wishlist and whether you have seen the cookie notice. It uses no advertising, tracking or analytics cookies. You can clear them at any time in your browser settings.</p>
    <h2 class="label info__h">Your rights</h2>
    <p>You have the right to know what data we hold about you, to receive a copy, to have it corrected or deleted, to withdraw your consent, to object to its use, and to be told if it is ever exposed in a breach. Ask us through ${nu()} and we will answer promptly and within the time the law sets.</p>
    <p>If you are not satisfied with our answer, you can complain to Egypt's Personal Data Protection Center.</p>
    <h2 class="label info__h">Security</h2>
    <p>The site is served over an encrypted connection, and access to order data is limited to the people who need it to serve you.</p>
    <h2 class="label info__h">Children</h2>
    <p>The site is not meant for anyone under 18, and we do not knowingly collect their data.</p>
    <h2 class="label info__h">Changes</h2>
    <p>If we change this notice, we update the date at the top. Significant changes are announced on the site.</p>`),terms:()=>br("terms","Terms of sale",`The terms that apply when you buy from this site. Last updated ${x0}.`,`
    <h2 class="label info__h">The seller</h2>
    <p>Pieces on this site are sold by ${Kr.company}, ${Kr.address}.</p>
    <h2 class="label info__h">Prices</h2>
    <p>Prices are in Egyptian pounds and include VAT and delivery anywhere in Egypt. The price that applies is the one shown when you place your order.</p>
    <h2 class="label info__h">Your order</h2>
    <p>Your order is accepted when you receive our order confirmation. If a piece turns out to be unavailable, we tell you straight away and refund any payment in full.</p>
    <h2 class="label info__h">Payment</h2>
    <p>Online payments are processed by Paymob. Cash on delivery is available in Cairo and Giza.</p>
    <h2 class="label info__h">Handmade pieces</h2>
    <p>Each piece is cast and finished by hand. Small variations in texture, plating and stones are part of the piece and not a defect. Photographs show the pieces as faithfully as possible; colours can look slightly different on screens.</p>
    <h2 class="label info__h">Returns and defects</h2>
    <p>See <a href="#/returns">Returns</a>. Nothing in these terms limits your rights under Egypt's Consumer Protection Law.</p>
    <h2 class="label info__h">Designs and images</h2>
    <p>The designs, the drawings of the house, the Arabic wordmark, photographs and films on this site belong to ${Kr.company} and may not be copied or used without permission.</p>
    <h2 class="label info__h">Law</h2>
    <p>These terms are governed by the laws of the Arab Republic of Egypt.</p>`),care:()=>br("care","Jewellery care","Small habits that keep silver bright and gold warm.",`
    <div class="care">
      ${[["Put them on last","Wear your pieces after perfume, creams and hairspray have settled, and take them off first."],["Keep them dry","Take them off before swimming, bathing, the gym or the hammam. Chlorine and salt water dull silver and wear plating."],["Store them apart","Keep each pair in its pouch, away from air and from other jewellery, so they do not scratch or tarnish."],["Clean gently","Wipe with a soft, dry cloth after wearing. No polishing cloths on gold-plated areas, and no ultrasonic cleaners on gemstones or enamel."],["Silver darkens, that is natural","Sterling silver tarnishes over time. A soft cloth brings it back; for deeper cleaning, bring it to us."],["Re-plating and repairs","When the gold softens with years of wear, contact us about re-plating and repairs in our Cairo studio."]].map(([r,e])=>`<div class="care__item"><h3 class="display">${r}</h3><p>${e}</p></div>`).join("")}
    </div>`),about:()=>`
  <section class="house">
    <div class="house__hero"><video src="/dina-sallam/media/video/reel1.mp4" muted playsinline loop autoplay></video></div>
    <div class="house__intro">
      <img src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
      <h1 class="display caps">The House</h1>
      <p class="ital">${Ar.signoff}</p>
    </div>
    <div class="house__cols">
      ${Ar.concept.map(r=>`<p>${r}</p>`).join("")}
    </div>
    <div class="house__symbols">
      ${tc.map(r=>df(r,{pieces:!1})).join("")}
    </div>
    <div class="house__made">
      <figure><img src="/dina-sallam/media/scenes/scene-13.webp" alt="The pieces hung along an old book" /></figure>
      <div><span class="label">Made in ${Ar.city}</span><h2 class="display">By hand, in Cairo</h2><p>${Ar.material} Each piece is cast and finished by hand, so no two are exactly alike.</p>
        <a class="btn" href="#/collection">Discover the collection</a></div>
    </div>
  </section>
  ${rc()}`,contact:r=>br("contact","Contact us",`Our client advisors answer ${Kr.hours}.`,`
    <div class="contact__ways">
      
      
      
    </div>
    <form class="form" data-contact>
      <div class="form__row"><label class="field"><span class="label">Name</span><input name="name" required autocomplete="name" /></label>
        <label class="field"><span class="label">Email</span><input name="email" type="email" required autocomplete="email" /></label></div>
      <div class="form__row"><label class="field"><span class="label">Phone (optional)</span><input name="phone" type="tel" autocomplete="tel" /></label>
        <label class="field"><span class="label">Subject</span><select name="topic">
          ${["An order","A piece","Private appointment","Returns","Press and collaborations","Something else"].map(e=>`<option${r.get("book")&&e==="Private appointment"?" selected":""}>${e}</option>`).join("")}
        </select></label></div>
      <label class="field" data-when ${r.get("book")?"":"hidden"}><span class="label">Preferred day and time</span><input name="when" placeholder="e.g. Thursday afternoon" /></label>
      <label class="field"><span class="label">Message</span><textarea name="message" rows="5" required></textarea></label>
      <label class="check"><input type="checkbox" required name="consent" /><span>I agree that ${Kr.company} uses these details to answer my message, as described in the <a href="#/privacy">privacy notice</a>.</span></label>
      <button class="btn btn--solid" type="submit">Send</button>
      <p class="form__msg" aria-live="polite"></p>
    </form>`),wishlist:()=>{const r=_s.items;return br("wishlist","Wishlist",r.length?"The pieces you saved, kept on this device.":"Tap the heart on any piece to save it here.",r.length?`
      <div class="wish__grid">${r.map(e=>`
        <a class="pc" href="#/piece/${e.id}"><div class="pc__img">${$h(e.id)}<img class="pack" src="${e.media.pack[0].src}" alt="${e.name}" /></div>
          <div class="pc__meta"><span class="display">${e.name}</span><span class="label">${Dn(e.price)}</span></div></a>`).join("")}</div>`:'<a class="btn" href="#/collection">Discover the collection</a>')}},zM=Object.keys(mf),kM=(r,e)=>mf[r](e);function HM(r,e){const t=[],n=r.querySelector(".house__symbols");n&&t.push(pf(n)),e==="wishlist"&&t.push(_s.on(()=>{r.innerHTML=mf.wishlist()}));const i=r.querySelector("[data-contact]");if(i){const s=i.querySelector("[data-when]");i.topic.addEventListener("change",()=>{s.hidden=i.topic.value!=="Private appointment"}),i.addEventListener("submit",async a=>{a.preventDefault();const o=i.querySelector(".form__msg"),l=Object.fromEntries(new FormData(i));try{if(!(await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)})).ok)throw new Error;i.reset(),o.textContent="Thank you. A client advisor will answer you shortly."}catch{o.textContent="We could not send this right now. Please try again in a moment."}})}return()=>t.forEach(s=>s())}oa.registerPlugin(nt);const y0=document.getElementById("app"),GM=matchMedia("(pointer: coarse)").matches;let ss=null;!GM&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(ss=new pg({lerp:.09,wheelMultiplier:.9}),ss.on("scroll",nt.update),oa.ticker.add(r=>ss.raf(r*1e3)),oa.ticker.lagSmoothing(0));wM();nv();let ml=null;const VM=r=>{location.hash=r};function Qm(r){const[e,t]=(location.hash.slice(1)||"/").split("?"),n=new URLSearchParams(t||"");ml&&(ml(),ml=null),nt.getAll().forEach(a=>a.kill()),document.body.classList.toggle("is-home",e==="/"||e==="/collection"||e==="/tales"),document.body.classList.toggle("is-dark",e==="/map"),document.querySelectorAll(".nav__links a").forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+e));let i,s;if(e==="/"||e==="/collection"||e==="/tales")i=p0(),s=a=>g0(a);else if(e.startsWith("/piece/")){const a=e.split("/")[2];i=AM(a),s=o=>RM(o,a)}else if(e==="/checkout")i=LM(),s=a=>DM(a,VM);else if(e==="/thank-you")i=NM(),s=()=>()=>{};else if(zM.includes(e.slice(1))){const a=e.slice(1);i=kM(a,n),s=o=>HM(o,a)}else e==="/map"&&(i=OM(),s=a=>FM(a,n.get("focus")));i||(i=p0(),s=a=>g0(a)),y0.innerHTML=i,ss?ss.scrollTo(0,{immediate:!0}):scrollTo(0,0),ml=s(y0),requestAnimationFrame(()=>{nt.refresh();const a=e==="/collection"?"#collection":e==="/tales"?"#tales":null;if(a){const l=document.querySelector(a).getBoundingClientRect().top+scrollY;ss?ss.scrollTo(l,{immediate:!0}):scrollTo(0,l)}jm()})}addEventListener("hashchange",()=>Qm());Qm();function jm(){const r=document.querySelector(".nav"),e=document.querySelector(".h-hero"),t=document.body.classList.contains("is-home"),n=e?e.offsetTop+e.offsetHeight-80:0,i=!t||!e||scrollY>n-10;r.classList.toggle("is-solid",i),document.body.classList.toggle("past-hero",i)}addEventListener("scroll",jm,{passive:!0});
