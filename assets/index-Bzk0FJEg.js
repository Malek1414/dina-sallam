var Km=Object.defineProperty;var Zm=(r,e,t)=>e in r?Km(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Le=(r,e,t)=>Zm(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();var Mf="1.3.32";function y0(r,e,t){return Math.max(r,Math.min(e,t))}function Jm(r,e,t){return(1-t)*r+t*e}function Qm(r,e,t,n){return Jm(r,e,1-Math.exp(-t*n))}function bf(r,e){return(r%e+e)%e}const jm=.05;var eg=class{constructor(){Le(this,"isRunning",!1);Le(this,"value",0);Le(this,"from",0);Le(this,"to",0);Le(this,"currentTime",0);Le(this,"lerp");Le(this,"duration");Le(this,"easing");Le(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=y0(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Qm(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<jm&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=a}};function tg(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var ng=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Le(this,"wrapper");Le(this,"content");Le(this,"width",0);Le(this,"height",0);Le(this,"scrollHeight",0);Le(this,"scrollWidth",0);Le(this,"debouncedResize");Le(this,"wrapperResizeObserver");Le(this,"contentResizeObserver");Le(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Le(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Le(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=tg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},S0=class{constructor(){Le(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Ef=40,ig=.875,rg=new Set(["button","checkbox","image","reset","submit"]);function sg(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&rg.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function ag({key:r,shiftKey:e},t,n,i){if(e&&r!==" ")return;const s=t*ig;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:Ef};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:Ef,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-n};if(r==="End")return{deltaX:0,deltaY:i-n}}const og=100/6,gr={passive:!1};function wf(r,e){return r===1?og:r===2?e:1}var lg=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Le(this,"element");Le(this,"options");Le(this,"touchStart",{x:0,y:0});Le(this,"lastDelta",{x:0,y:0});Le(this,"window",{width:0,height:0});Le(this,"emitter",new S0);Le(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Le(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Le(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Le(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:t,deltaY:n}=r;const i=wf(e,this.window.width),s=wf(e,this.window.height);t*=i,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:r})});Le(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,gr),this.element.addEventListener("touchstart",this.onTouchStart,gr),this.element.addEventListener("touchmove",this.onTouchMove,gr),this.element.addEventListener("touchend",this.onTouchEnd,gr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,gr),this.element.removeEventListener("touchstart",this.onTouchStart,gr),this.element.removeEventListener("touchmove",this.onTouchMove,gr),this.element.removeEventListener("touchend",this.onTouchEnd,gr)}};const Tf=r=>Math.min(1,1.001-2**(-10*r)),ya=new WeakMap;var cg=class M0{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:g,virtualScroll:y,overscroll:M=!0,autoRaf:x=!1,anchors:E=!1,autoToggle:b=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:S=!1,naiveDimensions:C=S,stopInertiaOnNavigate:A=!1,respectReducedMotion:N=!0,smoothKeyboard:L=!1}={}){Le(this,"_isScrolling",!1);Le(this,"_isStopped",!1);Le(this,"_isLocked",!1);Le(this,"_isManuallyLocked",!1);Le(this,"_preventNextNativeScrollEvent",!1);Le(this,"_resetVelocityTimeout",null);Le(this,"_rafId",null);Le(this,"_isDraggingSelection",!1);Le(this,"_pressedNode",null);Le(this,"nestedInstances",new Set);Le(this,"_nestedSweepFrame",0);Le(this,"_adopter",null);Le(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Le(this,"isTouching");Le(this,"isIos");Le(this,"time",0);Le(this,"userData",{});Le(this,"lastVelocity",0);Le(this,"velocity",0);Le(this,"direction",0);Le(this,"options");Le(this,"targetScroll");Le(this,"animatedScroll");Le(this,"animate",new eg);Le(this,"emitter",new S0);Le(this,"dimensions");Le(this,"virtualScroll");Le(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Le(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Le(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Le(this,"onClick",e=>{const t=e.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=i,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Le(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Le(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Le(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Le(this,"onKeyDown",e=>{var s;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(sg(t[0],e.key))return;const n=(s=this._pressedNode)==null?void 0:s.deref();if(t[0]===document.body&&(n!=null&&n.isConnected)){t=[];for(let a=n;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const i=ag(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?bf(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:e},t)});Le(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:i,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const a=s.type.includes("touch"),o=s.type.includes("wheel"),l=s.type==="keydown";if(a&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&i===0;if(this.options.syncTouch&&a&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const u=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||u&&!d)return;const f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;const h=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,_=b=>{var v,S,C,A,N,L;return typeof m=="function"&&(m==null?void 0:m(b))||((v=b.hasAttribute)==null?void 0:v.call(b,"data-lenis-prevent"))||f==="vertical"&&((S=b.hasAttribute)==null?void 0:S.call(b,"data-lenis-prevent-vertical"))||f==="horizontal"&&((C=b.hasAttribute)==null?void 0:C.call(b,"data-lenis-prevent-horizontal"))||a&&((A=b.hasAttribute)==null?void 0:A.call(b,"data-lenis-prevent-touch"))||o&&((N=b.hasAttribute)==null?void 0:N.call(b,"data-lenis-prevent-wheel"))||l&&((L=b.hasAttribute)==null?void 0:L.call(b,"data-lenis-prevent-keyboard"))},p=h.find(b=>b instanceof HTMLElement&&(_(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:n,deltaY:i})));if(p){d&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!h.slice(h.indexOf(p)).some(b=>b instanceof HTMLElement&&_(b))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;const g=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,y=!g&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!y){s.cancelable&&s.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let M=i;this.options.gestureOrientation==="both"?M=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(M=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?M:i)>0||this.animatedScroll===this.limit&&(this._adopter?M:i)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const x=a&&this.options.syncTouch,E=a&&s.type==="touchend";E&&(M=Math.sign(M)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+M,{programmatic:!1,...x?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Le(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Le(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Mf,window.lenis||(window.lenis={}),window.lenis.version=Mf,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Tf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:h,orientation:f,touchMultiplier:m,wheelMultiplier:_,autoResize:p,prevent:g,virtualScroll:y,overscroll:M,autoRaf:x,anchors:E,autoToggle:b,allowNestedScroll:v,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:N,smoothKeyboard:L},this.dimensions=new ng(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new lg(n,{touchMultiplier:m,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ya.set(this.rootElement,this)}static get(e){return ya.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ya.get(this.rootElement)===this&&ya.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let h=e,m=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let _=null;if(typeof h=="string"?(_=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),_||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(_=h),_){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?E.left:E.top}const p=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),M=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);h=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(x)?0:x)}}if(typeof h=="number"){if(h+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const _=h-this.animatedScroll;_>this.limit/2?h-=this.limit:_<-this.limit/2&&(h+=this.limit)}}else h=y0(0,h,this.limit);if(h===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=h),typeof o=="number"&&typeof l!="function"?l=Tf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,h,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ya.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=(c=window.lenis)==null?void 0:c.horizontal,l=new M0({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,u,d,f,h,m,_;if(i-(s.time??0)>2e3){s.time=Date.now();const v=window.getComputedStyle(e);if(s.computedStyle=v,a=["auto","overlay","scroll"].includes(v.overflowX),o=["auto","overlay","scroll"].includes(v.overflowY),u=["auto"].includes(v.overscrollBehaviorX),d=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;f=e.scrollWidth,h=e.scrollHeight,m=e.clientWidth,_=e.clientHeight,l=f>m,c=h>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=h,s.clientWidth=m,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,f=s.scrollWidth,h=s.scrollHeight,m=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let g,y,M,x,E,b;if(p==="horizontal")g=Math.round(e.scrollLeft),y=f-m,M=t,x=a,E=l,b=u;else if(p==="vertical")g=Math.round(e.scrollTop),y=h-_,M=n,x=o,E=c,b=d;else return!1;return!b&&(g>=y||g<=0)?!0:(M>0?g<y:g>0)&&x&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?bf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Qi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function b0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},no={duration:.5,overwrite:!1,delay:0},Eh,fn,Lt,gi=1e8,bt=1/gi,au=Math.PI*2,ug=au/4,hg=0,E0=Math.sqrt,fg=Math.cos,dg=Math.sin,ln=function(e){return typeof e=="string"},Ht=function(e){return typeof e=="function"},ur=function(e){return typeof e=="number"},wh=function(e){return typeof e>"u"},Hi=function(e){return typeof e=="object"},zn=function(e){return e!==!1},Th=function(){return typeof window<"u"},No=function(e){return Ht(e)||ln(e)},w0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bn=Array.isArray,pg=/random\([^)]+\)/g,mg=/,\s*/g,Af=/(?:-?\.?\d|\.)+/gi,T0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Xs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,lc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,A0=/[+-]=-?[.\d]+/,gg=/[^,'"\[\]\s]+/gi,_g=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ut,Li,ou,Ah,ci={},Il={},R0,C0=function(e){return(Il=ia(e,ci))&&Xn},Rh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},io=function(e,t){return!t&&console.warn(e)},P0=function(e,t){return e&&(ci[e]=t)&&Il&&(Il[e]=t)||ci},ro=function(){return 0},vg={suppressEvents:!0,isStart:!0,kill:!1},vl={suppressEvents:!0,kill:!1},xg={suppressEvents:!0},Ch={},Ur=[],lu={},L0,Qn={},cc={},Rf=30,xl=[],Ph="",Lh=function(e){var t=e[0],n,i;if(Hi(t)||Ht(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=xl.length;i--&&!xl[i].targetTest(t););n=xl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new j0(e[i],n)))||e.splice(i,1);return e},os=function(e){return e._gsap||Lh(_i(e))[0]._gsap},D0=function(e,t,n){return(n=e[t])&&Ht(n)?e[t]():wh(n)&&e.getAttribute&&e.getAttribute(t)||n},kn=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},It=function(e){return Math.round(e*1e7)/1e7||0},Ys=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},yg=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Ul=function(){var e=Ur.length,t=Ur.slice(0),n,i;for(lu={},Ur.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Dh=function(e){return!!(e._initted||e._startAt||e.add)},N0=function(e,t,n,i){Ur.length&&!fn&&Ul(),e.render(t,n,!!(fn&&t<0&&Dh(e))),Ur.length&&!fn&&Ul()},I0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(gg).length<2?t:ln(e)?e.trim():e},U0=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Sg=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ia=function(e,t){for(var n in t)e[n]=t[n];return e},Cf=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Hi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Ol=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ga=function(e){var t=e.parent||Ut,n=e.keyframes?Sg(bn(e.keyframes)):ui;if(zn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Mg=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},O0=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},jl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},zr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ls=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},bg=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},cu=function(e,t,n,i){return e._startAt&&(fn?e._startAt.revert(vl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Eg=function r(e){return!e||e._ts&&r(e.parent)},Pf=function(e){return e._repeat?ra(e._tTime,e=e.duration()+e._rDelay)*e:0},ra=function(e,t){var n=Math.floor(e=It(e/t));return e&&n===e?n-1:n},Fl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ec=function(e){return e._end=It(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},tc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=It(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ec(e),n._dirty||ls(n,e)),e},F0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Fl(e.rawTime(),t),(!t._dur||Eo(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),ls(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},Ii=function(e,t,n,i){return t.parent&&zr(t),t._start=It((ur(n)?n:!n&&Bl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ut?di(e,n,t):e._time)+t._delay),t._end=It(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),O0(e,t,"_first","_last",e._sort?"_start":0),Bl(t)||(e._recent=t),i||F0(e,t),e._ts<0&&tc(e,e._tTime),e},B0=function(e,t){return(ci.ScrollTrigger||Rh("scrollTrigger",t))&&ci.ScrollTrigger.create(t,e)},z0=function(e,t,n,i,s){if(Ih(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!fn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&L0!==ni.frame)return Ur.push(e),e._lazy=[s,i],1},wg=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Bl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Tg=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&wg(e)&&!(!e._initted&&Bl(e))||(e._ts<0||e._dp._ts<0)&&!Bl(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Eo(0,e._tDur,t),u=ra(l,o),e._yoyo&&u&1&&(a=1-a),u!==ra(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||fn||i||e._zTime===bt||!t&&e._zTime){if(!e._initted&&z0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&cu(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&zr(e,1),!n&&!fn&&(ri(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Ag=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},sa=function(e,t,n,i){var s=e._repeat,a=It(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:It(a*(s+1)+e._rDelay*s):a,o>0&&!i&&tc(e,e._tTime=e._tDur*o),e.parent&&ec(e),n||ls(e.parent,e),e},Lf=function(e){return e instanceof On?ls(e):sa(e,e._dur)},Rg={_start:0,endTime:ro,totalDuration:ro},di=function r(e,t,n){var i=e.labels,s=e._recent||Rg,a=e.duration()>=gi?s.endTime(!1):e._dur,o,l,c;return ln(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(bn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Va=function(e,t,n){var i=ur(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=zn(l.vars.inherit)&&l.parent;a.immediateRender=zn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Kt(t[0],a,t[s+1])},Xr=function(e,t){return e||e===0?t(e):t},Eo=function(e,t,n){return n<e?e:n>t?t:n},Sn=function(e,t){return!ln(e)||!(t=_g.exec(e))?"":t[1]},Cg=function(e,t,n){return Xr(n,function(i){return Eo(e,t,i)})},uu=[].slice,k0=function(e,t){return e&&Hi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Hi(e[0]))&&!e.nodeType&&e!==Li},Pg=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return ln(i)&&!t||k0(i,1)?(s=n).push.apply(s,_i(i)):n.push(i)})||n},_i=function(e,t,n){return Lt&&!t&&Lt.selector?Lt.selector(e):ln(e)&&!n&&(ou||!aa())?uu.call((t||Ah).querySelectorAll(e),0):bn(e)?Pg(e,n):k0(e)?uu.call(e,0):e?[e]:[]},hu=function(e){return e=_i(e)[0]||io("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return _i(t,n.querySelectorAll?n:n===e?io("Invalid scope")||Ah.createElement("div"):e)}},H0=function(e){return e.sort(function(){return .5-Math.random()})},G0=function(e){if(Ht(e))return e;var t=Hi(e)?e:{each:e},n=cs(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return ln(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(f,h,m){var _=(m||t).length,p=a[_],g,y,M,x,E,b,v,S,C;if(!p){if(C=t.grid==="auto"?0:(t.grid||[1,gi])[1],!C){for(v=-gi;v<(v=m[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(p=a[_]=[],g=l?Math.min(C,_)*u-.5:i%C,y=C===gi?0:l?_*d/C-.5:i/C|0,v=0,S=gi,b=0;b<_;b++)M=b%C-g,x=y-(b/C|0),p[b]=E=c?Math.abs(c==="y"?x:M):E0(M*M+x*x),E>v&&(v=E),E<S&&(S=E);i==="random"&&H0(p),p.max=v-S,p.min=S,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Sn(t.amount||t.each)||0,n=n&&_<0?Vg(n):n}return _=(p[f]-p.min)/p.max||0,It(p.b+(n?n(_):_)*p.v)+p.u}},fu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=It(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ur(n)?0:Sn(n))}},V0=function(e,t){var n=bn(e),i,s;return!n&&Hi(e)&&(i=n=e.radius||gi,e.values?(e=_i(e.values),(s=!ur(e[0]))&&(i*=i)):e=fu(e.increment)),Xr(t,n?Ht(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=gi,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:a,s||u===a||ur(a)?u:u+Sn(a)}:fu(e))},W0=function(e,t,n,i){return Xr(bn(e)?!t:n===!0?!!(n=0):!i,function(){return bn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Lg=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},Dg=function(e,t){return function(n){return e(parseFloat(n))+(t||Sn(n))}},Ng=function(e,t,n){return q0(e,t,0,1,n)},X0=function(e,t,n){return Xr(n,function(i){return e[~~t(i)]})},Ig=function r(e,t,n){var i=t-e;return bn(e)?X0(e,r(0,e.length),t):Xr(n,function(s){return(i+(s-e)%i)%i+e})},Ug=function r(e,t,n){var i=t-e,s=i*2;return bn(e)?X0(e,r(0,e.length-1),t):Xr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},so=function(e){return e.replace(pg,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(mg);return W0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},q0=function(e,t,n,i,s){var a=t-e,o=i-n;return Xr(s,function(l){return n+((l-e)/a*o||0)})},Og=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=ln(e),o={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(bn(e)&&!bn(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(m){m*=d;var _=Math.min(f,~~m);return u[_](m-_)},n=t}else i||(e=ia(bn(e)?[]:{},e));if(!u){for(l in t)Nh.call(o,e,l,"get",t[l]);s=function(m){return Fh(m,o)||(a?e.p:e)}}}return Xr(n,s)},Df=function(e,t,n){var i=e.labels,s=gi,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ri=function(e,t,n){var i=e.vars,s=i[t],a=Lt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ur.length&&Ul(),o&&(Lt=o),u=l?s.apply(c,l):s.call(c),Lt=a,u},Pa=function(e){return zr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!fn),e.progress()<1&&ri(e,"onInterrupt"),e},qs,$0=[],Y0=function(e){if(e)if(e=!e.name&&e.default||e,Th()||e.headless){var t=e.name,n=Ht(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ro,render:Fh,add:Nh,kill:jg,modifier:Qg,rawVars:0},a={targetTest:0,get:0,getSetter:Oh,aliases:{},register:0};if(aa(),e!==i){if(Qn[t])return;ui(i,ui(Ol(e,s),a)),ia(i.prototype,ia(s,Ol(e,a))),Qn[i.prop=t]=i,e.targetTest&&(xl.push(i),Ch[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}P0(t,i),e.register&&e.register(Xn,i,Hn)}else $0.push(e)},At=255,La={aqua:[0,At,At],lime:[0,At,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,At],navy:[0,0,128],white:[At,At,At],olive:[128,128,0],yellow:[At,At,0],orange:[At,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[At,0,0],pink:[At,192,203],cyan:[0,At,At],transparent:[At,At,At,0]},uc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*At+.5|0},K0=function(e,t,n){var i=e?ur(e)?[e>>16,e>>8&At,e&At]:0:La.black,s,a,o,l,c,u,d,f,h,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),La[e])i=La[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&At,i&At,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&At,e&At]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(Af),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=uc(l+1/3,s,a),i[1]=uc(l,s,a),i[2]=uc(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(T0),n&&i.length<4&&(i[3]=1),i}else i=e.match(Af)||La.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/At,a=i[1]/At,o=i[2]/At,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Z0=function(e){var t=[],n=[],i=-1;return e.split(Or).forEach(function(s){var a=s.match(Xs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Nf=function(e,t,n){var i="",s=(e+i).match(Or),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=K0(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Z0(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Or,"1").split(Xs),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Or),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Or=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in La)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Fg=/hsl[a]?\(/,J0=function(e){var t=e.join(" "),n;if(Or.lastIndex=0,Or.test(t))return n=Fg.test(t),e[1]=Nf(e[1],n),e[0]=Nf(e[0],n,Z0(e[1])),!0},ao,ni=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,f,h,m=function _(p){var g=r()-i,y=p===!0,M,x,E,b;if((g>e||g<0)&&(n+=g-t),i+=g,E=i-n,M=E-a,(M>0||y)&&(b=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=M+(M>=s?0:s-M),x=1),y||(l=c(_)),x)for(h=0;h<o.length;h++)o[h](E,f,b,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){R0&&(!ou&&Th()&&(Li=ou=window,Ah=Li.document||{},ci.gsap=Xn,(Li.gsapVersions||(Li.gsapVersions=[])).push(Xn.version),C0(Il||Li.GreenSockGlobals||!Li.gsap&&Li||{}),$0.forEach(Y0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},ao=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ao=0,c=ro},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,g,y){var M=g?function(x,E,b,v){p(x,E,b,v),d.remove(M)}:p;return d.remove(p),o[y?"unshift":"push"](M),aa(),M},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&h>=g&&h--},_listeners:o},d})(),aa=function(){return!ao&&ni.wake()},dt={},Bg=/^[\d.\-M][\d.\-,\s]/,zg=/["']/g,kg=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(zg,"").trim():+c,i=l.substr(o+1).trim();return t},Hg=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Gg=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[kg(t[1])]:Hg(e).split(",").map(I0)):dt._CE&&Bg.test(e)?dt._CE("",e):n},Vg=function(e){return function(t){return 1-e(1-t)}},cs=function(e,t){return e&&(Ht(e)?e:dt[e]||Gg(e))||t},Ms=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return kn(e,function(o){dt[o]=ci[o]=s,dt[a=o.toLowerCase()]=n;for(var l in s)dt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=dt[o+"."+l]=s[l]}),s},Q0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},hc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/au*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*dg((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Q0(o);return s=au/s,l.config=function(c,u){return r(e,c,u)},l},fc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Q0(n);return i.config=function(s){return r(e,s)},i};kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ms(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;Ms("Elastic",hc("in"),hc("out"),hc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};Ms("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Ms("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ms("Circ",function(r){return-(E0(1-r*r)-1)});Ms("Sine",function(r){return r===1?1:-fg(r*ug)+1});Ms("Back",fc("in"),fc("out"),fc());dt.SteppedEase=dt.steps=ci.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-bt;return function(o){return((i*Eo(0,a,o)|0)+s)*n}}};no.ease=dt["quad.out"];kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Ph+=r+","+r+"Params,"});var j0=function(e,t){this.id=hg++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:D0,this.set=t?t.getSetter:Oh},oo=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,sa(this,+t.duration,1,1),this.data=t.data,Lt&&(this._ctx=Lt,Lt.data.push(this)),ao||ni.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(aa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(tc(this,n),!s._dp||s.parent||F0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ii(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),N0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Pf(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Pf(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ra(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Fl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Eo(-Math.abs(this._delay),o,s),i!==!1),ec(this),bg(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{aa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==bt,a;if(s)for(this._tTime-=bt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+bt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=It(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ii(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(zn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=xg);var i=fn;return fn=n,Dh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),fn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Lf(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Lf(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(di(this,n),zn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,zn(i)),this._dur||(this._zTime=-bt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-bt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Ht(n)?n:U0,l=function(){var u=i.then;i.then=null,s&&s(),Ht(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Pa(this)},r})();ui(oo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var On=(function(r){b0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=zn(n.sortChildren),Ut&&Ii(n.parent||Ut,Qi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&B0(Qi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Va(0,arguments,this),this},t.from=function(i,s,a){return Va(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Va(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,Ga(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Kt(i,s,di(this,a),1),this},t.call=function(i,s,a){return Ii(this,Kt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Kt(i,a,di(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,Ga(a).immediateRender=zn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,Ga(o).immediateRender=zn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:It(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,m,_,p,g,y,M,x,E,b,v;if(this!==Ut&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),f=u,x=this._start,M=this._ts,g=!M,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(f=It(u%p),u===l?(_=this._repeat,f=c):(E=It(u/p),_=~~E,_&&_===E&&(f=c,_--),f>c&&(f=c)),E=ra(this._tTime,p),!o&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),b&&_&1&&(f=c-f,v=1),_!==E&&!this._lock){var S=b&&E&1,C=S===(b&&_&1);if(_<E&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(v?0:It(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Ag(this,It(o),It(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!E&&(ri(this,"onStart"),this._tTime!==u))return this;if(f>=o&&i>=0)for(h=this._first;h;){if(m=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!g){y=0,m&&(u+=this._zTime=-bt);break}}h=m}else{h=this._last;for(var A=i<0?i:f;h;){if(m=h._prev,(h._act||A<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,a);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,a||fn&&Dh(h)),f!==this._time||!this._ts&&!g){y=0,m&&(u+=this._zTime=A?-bt:bt);break}}h=m}}if(y&&!s&&(this.pause(),y.render(f>=o?0:-bt)._zTime=f>=o?1:-1,this._ts))return this._start=x,ec(this),this.render(i,s,a);this._onUpdate&&!s&&ri(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(x===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&zr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ri(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(ur(s)||(s=di(this,s,i)),!(i instanceof oo)){if(bn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(ln(i))return this.addLabel(i,s);if(Ht(i))i=Kt.delayedCall(0,i);else return this}return this!==i?Ii(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-gi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Kt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return ln(i)?this.removeLabel(i):Ht(i)?this.killTweensOf(i):(i.parent===this&&jl(this,i),i===this._recent&&(this._recent=this._last),ls(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=It(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=di(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=Kt.delayedCall(0,s||ro,a);return o.data="isPause",this._hasPause=1,Ii(this,o,di(this,i))},t.removePause=function(i){var s=this._first;for(i=di(this,i);s;)s._start===i&&s.data==="isPause"&&zr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Cr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=_i(i),l=this._first,c=ur(s),u;l;)l instanceof Kt?yg(l._targets,o)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=di(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,m=Kt.to(a,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||bt,onStart:function(){if(a.pause(),!h){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&sa(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,d||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,ui({startAt:{time:di(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Df(this,di(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Df(this,di(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=It(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return ls(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ls(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=gi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ii(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=It(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;sa(a,a===Ut&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ut._ts&&(N0(Ut,Fl(i,Ut)),L0=ni.frame),ni.frame>=Rf){Rf+=oi.autoSleep||120;var s=Ut._first;if((!s||!s._ts)&&oi.autoSleep&&ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ni.sleep()}}},e})(oo);ui(On.prototype,{_lock:0,_hasPause:0,_forcing:0});var Wg=function(e,t,n,i,s,a,o){var l=new Hn(this._pt,e,t,0,1,rp,null,s),c=0,u=0,d,f,h,m,_,p,g,y;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=so(i)),a&&(y=[n,i],a(y,e,t),n=y[0],i=y[1]),f=n.match(lc)||[];d=lc.exec(i);)m=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),m!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?Ys(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=lc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(A0.test(i)||g)&&(l.e=0),this._pt=l,l},Nh=function(e,t,n,i,s,a,o,l,c,u){Ht(i)&&(i=i(s||0,e,a));var d=e[t],f=n!=="get"?n:Ht(d)?c?e[t.indexOf("set")||!Ht(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=Ht(d)?c?Kg:np:Uh,m;if(ln(i)&&(~i.indexOf("random(")&&(i=so(i)),i.charAt(1)==="="&&(m=Ys(f,i)+(Sn(f)||0),(m||m===0)&&(i=m))),!u||f!==i||du)return!isNaN(f*i)&&i!==""?(m=new Hn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?Jg:ip,0,h),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&Rh(t,i),Wg.call(this,e,t,f,i,h,l||oi.stringFilter,c))},Xg=function(e,t,n,i,s){if(Ht(e)&&(e=Wa(e,s,t,n,i)),!Hi(e)||e.style&&e.nodeType||bn(e)||w0(e))return ln(e)?Wa(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Wa(e[o],s,t,n,i);return a},ep=function(e,t,n,i,s,a){var o,l,c,u;if(Qn[e]&&(o=new Qn[e]).init(s,o.rawVars?t[e]:Xg(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Hn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==qs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Cr,du,Ih=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,y=g&&g.data==="nested"?g.vars.targets:p,M=e._overwrite==="auto"&&!Eh,x=e.timeline,E=i.easeReverse||d,b,v,S,C,A,N,L,k,D,z,W,U,j;if(x&&(!f||!s)&&(s="none"),e._ease=cs(s,no.ease),e._rEase=E&&(cs(E)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||f&&!i.stagger){if(k=p[0]?os(p[0]).harness:0,U=k&&i[k.prop],b=Ol(i,Ch),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!h?_.render(-1,!0):_.revert(u&&m?vl:vg),_._lazy=0),a){if(zr(e._startAt=Kt.set(p,ui({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&zn(l),startAt:null,delay:0,onUpdate:c&&function(){return ri(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(fn||!o&&!h)&&e._startAt.revert(vl),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(o=!1),S=ui({overwrite:!1,data:"isFromStart",lazy:o&&!_&&zn(l),immediateRender:o,stagger:0,parent:g},b),U&&(S[k.prop]=U),zr(e._startAt=Kt.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(fn?e._startAt.revert(vl):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&zn(l)||l&&!m,v=0;v<p.length;v++){if(A=p[v],L=A._gsap||Lh(p)[v]._gsap,e._ptLookup[v]=z={},lu[L.id]&&Ur.length&&Ul(),W=y===p?v:y.indexOf(A),k&&(D=new k).init(A,U||b,e,W,y)!==!1&&(e._pt=C=new Hn(e._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(X){z[X]=C}),D.priority&&(N=1)),!k||U)for(S in b)Qn[S]&&(D=ep(S,b,e,W,A,y))?D.priority&&(N=1):z[S]=C=Nh.call(e,A,S,"get",b[S],W,y,0,i.stringFilter);e._op&&e._op[v]&&e.kill(A,e._op[v]),M&&e._pt&&(Cr=e,Ut.killTweensOf(A,z,e.globalTime(t)),j=!e.parent,Cr=0),e._pt&&l&&(lu[L.id]=1)}N&&sp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,f&&t<=0&&x.render(gi,!0,!0)},qg=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return du=1,e.vars[t]="+=0",Ih(e,o),du=0,l?io(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Gt(n)+Sn(d.e)),d.b&&(d.b=u.s+Sn(d.b))},$g=function(e,t){var n=e[0]?os(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=ia({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},Yg=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(bn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Wa=function(e,t,n,i,s){return Ht(e)?e.call(t,n,i,s):ln(e)&&~e.indexOf("random(")?so(e):e},zl=Ph+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",tp={};kn(zl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return tp[r]=1});zl=zl.split(",");var Kt=(function(r){b0(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:Ga(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=i.parent||Ut,y=(bn(n)||w0(n)?ur(n[0]):"length"in i)?[n]:_i(n),M,x,E,b,v,S,C,A;if(o._targets=y.length?Lh(y):io("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,m||f||No(c)||No(u)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(M=o.timeline=new On({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),M.kill(),M.parent=M._dp=Qi(o),M._start=0,f||No(c)||No(u)){if(b=y.length,C=f&&G0(f),Hi(f))for(v in f)~zl.indexOf(v)&&(A||(A={}),A[v]=f[v]);for(x=0;x<b;x++)E=Ol(i,tp),E.stagger=0,N&&(E.easeReverse=N),A&&ia(E,A),S=y[x],E.duration=+Wa(c,Qi(o),x,S,y),E.delay=(+Wa(u,Qi(o),x,S,y)||0)-o._delay,!f&&b===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),M.to(S,E,C?C(x,S,y):0),M._ease=dt.none;M.duration()?c=u=0:o.timeline=0}else if(m){Ga(ui(M.vars.defaults,{ease:"none"})),M._ease=cs(m.ease||i.ease||"none");var L=0,k,D,z;if(bn(m))m.forEach(function(W){return M.to(y,W,">")}),M.duration();else{E={};for(v in m)v==="ease"||v==="easeEach"||Yg(v,m[v],E,m.easeEach);for(v in E)for(k=E[v].sort(function(W,U){return W.t-U.t}),L=0,x=0;x<k.length;x++)D=k[x],z={ease:D.e,duration:(D.t-(x?k[x-1].t:0))/100*c},z[v]=D.v,M.to(y,z,L),L+=z.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return h===!0&&!Eh&&(Cr=Qi(o),Ut.killTweensOf(y),Cr=0),Ii(g,Qi(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!m&&o._start===It(g._time)&&zn(d)&&Eg(Qi(o))&&g.data!=="nested")&&(o._tTime=-bt,o.render(Math.max(0,-u)||0)),p&&B0(Qi(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-bt&&!u?l:i<bt?0:i,f,h,m,_,p,g,y,M;if(!c)Tg(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(f=It(d%_),d===l?(m=this._repeat,f=c):(p=It(d/_),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=ra(this._tTime,_),f===o&&!a&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=a=1,this.render(It(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(z0(this,u?i:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var x=f<o;if(x!==this._inv){var E=x?o:c-o;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(x?-1:1)/E:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(ri(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;M&&M.render(i<0?i:M._dur*M._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&cu(this,i,s,a),ri(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&ri(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&cu(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&zr(this,1),!s&&!(u&&!o)&&(d||o||g)&&(ri(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){ao||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ih(this,c),u=this._ease(c/this._dur),qg(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(tc(this,0),this.parent||O0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Pa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!fn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Cr&&Cr.vars.overwrite!==!0)._first||Pa(this),this.parent&&a!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?_i(i):o,c=this._ptLookup,u=this._pt,d,f,h,m,_,p,g;if((!s||s==="all")&&Mg(o,l))return s==="all"&&(this._pt=0),Pa(this);for(d=this._op=this._op||[],s!=="all"&&(ln(s)&&(_={},kn(s,function(y){return _[y]=1}),s=_),s=$g(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],s==="all"?(d[g]=s,m=f,h={}):(h=d[g]=d[g]||{},m=s);for(_ in m)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&jl(this,p,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Pa(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Va(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Va(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Ut.killTweensOf(i,s,a)},e})(oo);ui(Kt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});kn("staggerTo,staggerFrom,staggerFromTo",function(r){Kt[r]=function(){var e=new On,t=uu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Uh=function(e,t,n){return e[t]=n},np=function(e,t,n){return e[t](n)},Kg=function(e,t,n,i){return e[t](i.fp,n)},Zg=function(e,t,n){return e.setAttribute(t,n)},Oh=function(e,t){return Ht(e[t])?np:wh(e[t])&&e.setAttribute?Zg:Uh},ip=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Jg=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},rp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Fh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Qg=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},jg=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?jl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},e_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},sp=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Hn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||ip,this.d=l||this,this.set=c||Uh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=e_,this.m=n,this.mt=s,this.tween=i},r})();kn(Ph+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Ch[r]=1});ci.TweenMax=ci.TweenLite=Kt;ci.TimelineLite=ci.TimelineMax=On;Ut=new On({sortChildren:!1,defaults:no,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=J0;var us=[],yl={},t_=[],If=0,n_=0,dc=function(e){return(yl[e]||t_).map(function(t){return t()})},lo=function(){var e=Date.now(),t=[];e-If>2&&(dc("matchMediaInit"),us.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Li.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),dc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),If=e,dc("matchMedia"))},ap=(function(){function r(t,n){this.selector=n&&hu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=n_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Ht(n)&&(s=i,i=n,n=Ht);var a=this,o=function(){var c=Lt,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=hu(s)),Lt=a,d=i.apply(a,arguments),Ht(d)&&a._r.push(d),Lt=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Ht?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Lt;Lt=null,n(this),Lt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Kt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof On?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Kt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=us.length;a--;)us[a].id===this.id&&us.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(lo):o.removeEventListener("change",lo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),i_=(function(){function r(t){this.contexts=[],this.scope=t,Lt&&Lt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Hi(n)||(n={matches:n});var a=new ap(0,s||this.scope),o=a.conditions={},l,c,u;Lt&&!a.selector&&(a.selector=Lt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Li.matchMedia(n[c]),l&&(us.indexOf(a)<0&&us.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(lo):l.addEventListener("change",lo),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),kl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Y0(i)})},timeline:function(e){return new On(e)},getTweensOf:function(e,t){return Ut.getTweensOf(e,t)},getProperty:function(e,t,n,i){ln(e)&&(e=_i(e)[0]);var s=os(e||{}).get,a=n?U0:I0;return n==="native"&&(n=""),e&&(t?a((Qn[t]&&Qn[t].get||s)(e,t,n,i)):function(o,l,c){return a((Qn[o]&&Qn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=_i(e),e.length>1){var i=e.map(function(u){return Xn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=Qn[t],o=os(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;qs._pt=0,d.init(e,n?u+n:u,qs,0,[e]),d.render(1,d),qs._pt&&Fh(1,qs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Xn.to(e,ui((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ut.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=cs(e.ease,no.ease)),Cf(no,e||{})},config:function(e){return Cf(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Qn[o]&&!ci[o]&&io(t+" effect requires "+o+" plugin.")}),cc[t]=function(o,l,c){return n(_i(o),ui(l||{},s),c)},a&&(On.prototype[t]=function(o,l,c){return this.add(cc[t](o,Hi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){dt[e]=cs(t)},parseEase:function(e,t){return arguments.length?cs(e,t):dt},getById:function(e){return Ut.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new On(e),i,s;for(n.smoothChildTiming=zn(e.smoothChildTiming),Ut.remove(n),n._dp=0,n._time=n._tTime=Ut._time,i=Ut._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Kt&&i.vars.onComplete===i._targets[0]))&&Ii(n,i,i._start-i._delay),i=s;return Ii(Ut,n,0),n},context:function(e,t){return e?new ap(e,t):Lt},matchMedia:function(e){return new i_(e)},matchMediaRefresh:function(){return us.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||lo()},addEventListener:function(e,t){var n=yl[e]||(yl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=yl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Ig,wrapYoyo:Ug,distribute:G0,random:W0,snap:V0,normalize:Ng,getUnit:Sn,clamp:Cg,splitColor:K0,toArray:_i,selector:hu,mapRange:q0,pipe:Lg,unitize:Dg,interpolate:Og,shuffle:H0},install:C0,effects:cc,ticker:ni,updateRoot:On.updateRoot,plugins:Qn,globalTimeline:Ut,core:{PropTween:Hn,globals:P0,Tween:Kt,Timeline:On,Animation:oo,getCache:os,_removeLinkedListItem:jl,reverting:function(){return fn},context:function(e){return e&&Lt&&(Lt.data.push(e),e._ctx=Lt),Lt},suppressOverwrites:function(e){return Eh=e}}};kn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return kl[r]=Kt[r]});ni.add(On.updateRoot);qs=kl.to({},{duration:0});var r_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},s_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=r_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},pc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(ln(s)&&(l={},kn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}s_(o,s)}}}},Xn=kl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)fn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},pc("roundProps",fu),pc("modifiers"),pc("snap",V0))||kl;Kt.version=On.version=Xn.version="3.15.1";R0=1;Th()&&aa();dt.Power0;dt.Power1;dt.Power2;dt.Power3;dt.Power4;dt.Linear;dt.Quad;dt.Cubic;dt.Quart;dt.Quint;dt.Strong;dt.Elastic;dt.Back;dt.SteppedEase;dt.Bounce;dt.Sine;dt.Expo;dt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Uf,Pr,Ks,Bh,rs,Of,zh,a_=function(){return typeof window<"u"},hr={},ts=180/Math.PI,Zs=Math.PI/180,ws=Math.atan2,Ff=1e8,kh=/([A-Z])/g,o_=/(left|right|width|margin|padding|x)/i,l_=/[\s,\(]\S/,Ui={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},pu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},c_=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},u_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},h_=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},f_=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},op=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},lp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},d_=function(e,t,n){return e.style[t]=n},p_=function(e,t,n){return e.style.setProperty(t,n)},m_=function(e,t,n){return e._gsap[t]=n},g_=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},__=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},v_=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Ot="transform",Gn=Ot+"Origin",x_=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in hr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ui[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ji(i,o)}):this.tfm[e]=a.x?a[e]:ji(i,e),e===Gn&&(this.tfm.zOrigin=a.zOrigin);else return Ui.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Ot)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Gn,t,"")),e=Ot}(s||t)&&this.props.push(e,t,s[e])},cp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},y_=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(kh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=zh(),(!s||!s.isStart)&&!n[Ot]&&(cp(n),i.zOrigin&&n[Gn]&&(n[Gn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},up=function(e,t){var n={target:e,props:[],revert:y_,save:x_};return e._gsap||Xn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},hp,mu=function(e,t){var n=Pr.createElementNS?Pr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Pr.createElement(e);return n&&n.style?n:Pr.createElement(e)},si=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(kh,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,oa(t)||t,1)||""},Bf="O,Moz,ms,Ms,Webkit".split(","),oa=function(e,t,n){var i=t||rs,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Bf[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Bf[a]:"")+e},gu=function(){a_()&&window.document&&(Uf=window,Pr=Uf.document,Ks=Pr.documentElement,rs=mu("div")||{style:{}},mu("div"),Ot=oa(Ot),Gn=Ot+"Origin",rs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",hp=!!oa("perspective"),zh=Xn.core.reverting,Bh=1)},zf=function(e){var t=e.ownerSVGElement,n=mu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ks.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ks.removeChild(n),s},kf=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},fp=function(e){var t,n;try{t=e.getBBox()}catch{t=zf(e),n=1}return t&&(t.width||t.height)||n||(t=zf(e)),t&&!t.width&&!t.x&&!t.y?{x:+kf(e,["x","cx","x1"])||0,y:+kf(e,["y","cy","y1"])||0,width:0,height:0}:t},dp=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&fp(e))},kr=function(e,t){if(t){var n=e.style,i;t in hr&&t!==Gn&&(t=Ot),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(kh,"-$1").toLowerCase())):n.removeAttribute(t)}},Lr=function(e,t,n,i,s,a){var o=new Hn(e._pt,t,n,0,1,a?lp:op);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},Hf={deg:1,rad:1,turn:1},S_={grid:1,flex:1},Hr=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=rs.style,l=o_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",m,_,p,g;if(i===a||!s||Hf[i]||Hf[a])return s;if(a!=="px"&&!f&&(s=r(e,t,n,"px")),g=e.getCTM&&dp(e),(h||a==="%")&&(hr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Gt(h?s/m*d:s/100*m);if(o[l?"width":"height"]=d+(f?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Pr||!_.appendChild)&&(_=Pr.body),p=_._gsap,p&&h&&p.width&&l&&p.time===ni.time&&!p.uncache)return Gt(s/p.width*d);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+i,m=e[u],y?e.style[t]=y:kr(e,t)}else(h||a==="%")&&!S_[si(_,"display")]&&(o.position=si(e,"position")),_===e&&(o.position="static"),_.appendChild(rs),m=rs[u],_.removeChild(rs),o.position="absolute";return l&&h&&(p=os(_),p.time=ni.time,p.width=_[u]),Gt(f?m*s/d:m&&s?d/m*s:0)},ji=function(e,t,n,i){var s;return Bh||gu(),t in Ui&&t!=="transform"&&(t=Ui[t],~t.indexOf(",")&&(t=t.split(",")[0])),hr[t]&&t!=="transform"?(s=uo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Gl(si(e,Gn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Hl[t]&&Hl[t](e,t,n)||si(e,t)||D0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Hr(e,t,s,n)+n:s},M_=function(e,t,n,i){if(!n||n==="none"){var s=oa(t,e,1),a=s&&si(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=si(e,"borderTopColor"))}var o=new Hn(this._pt,e.style,t,0,1,rp),l=0,c=0,u,d,f,h,m,_,p,g,y,M,x,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=si(e,t)||i,_?e.style[t]=_:kr(e,t)),u=[n,i],J0(u),n=u[0],i=u[1],f=n.match(Xs)||[],E=i.match(Xs)||[],E.length){for(;d=Xs.exec(i);)p=d[0],y=i.substring(l,d.index),m?m=(m+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(m=1),p!==(_=f[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),p.charAt(1)==="="&&(p=Ys(h,p)+x),g=parseFloat(p),M=p.substr((g+"").length),l=Xs.lastIndex-M.length,M||(M=M||oi.units[t]||x,l===i.length&&(i+=M,o.e+=M)),x!==M&&(h=Hr(e,t,_,M)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:h,c:g-h,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?lp:op;return A0.test(i)&&(o.e=0),this._pt=o,o},Gf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},b_=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Gf[n]||n,t[1]=Gf[i]||i,t.join(" ")},E_=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],hr[o]&&(l=1,o=o==="transformOrigin"?Gn:Ot),kr(n,o);l&&(kr(n,Ot),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",uo(n,1),a.uncache=1,cp(i)))}},Hl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Hn(e._pt,t,n,0,0,E_);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},co=[1,0,0,1,0,0],pp={},mp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Vf=function(e){var t=si(e,Ot);return mp(t)?co:t.substr(7).match(T0).map(Gt)},Hh=function(e,t){var n=e._gsap||os(e),i=e.style,s=Vf(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?co:s):(s===co&&!e.offsetParent&&e!==Ks&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ks.appendChild(e)),s=Vf(e),l?i.display=l:kr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ks.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},_u=function(e,t,n,i,s,a){var o=e._gsap,l=s||Hh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],m=l[1],_=l[2],p=l[3],g=l[4],y=l[5],M=t.split(" "),x=parseFloat(M[0])||0,E=parseFloat(M[1])||0,b,v,S,C;n?l!==co&&(v=h*p-m*_)&&(S=x*(p/v)+E*(-_/v)+(_*y-p*g)/v,C=x*(-m/v)+E*(h/v)-(h*y-m*g)/v,x=S,E=C):(b=fp(e),x=b.x+(~M[0].indexOf("%")?x/100*b.width:x),E=b.y+(~(M[1]||M[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&o.smooth?(g=x-c,y=E-u,o.xOffset=d+(g*h+y*_)-g,o.yOffset=f+(g*m+y*p)-y):o.xOffset=o.yOffset=0,o.xOrigin=x,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Gn]="0px 0px",a&&(Lr(a,o,"xOrigin",c,x),Lr(a,o,"yOrigin",u,E),Lr(a,o,"xOffset",d,o.xOffset),Lr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},uo=function(e,t){var n=e._gsap||new j0(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=si(e,Gn)||"0",u,d,f,h,m,_,p,g,y,M,x,E,b,v,S,C,A,N,L,k,D,z,W,U,j,X,P,Q,Se,Oe,Y,he;return u=d=f=_=p=g=y=M=x=0,h=m=1,n.svg=!!(e.getCTM&&dp(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ot]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ot]!=="none"?l[Ot]:"")),i.scale=i.rotate=i.translate="none"),v=Hh(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),c=n.xOrigin-j.x+"px "+(n.yOrigin-j.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),_u(e,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,v)),E=n.xOrigin||0,b=n.yOrigin||0,v!==co&&(N=v[0],L=v[1],k=v[2],D=v[3],u=z=v[4],d=W=v[5],v.length===6?(h=Math.sqrt(N*N+L*L),m=Math.sqrt(D*D+k*k),_=N||L?ws(L,N)*ts:0,y=k||D?ws(k,D)*ts+_:0,y&&(m*=Math.abs(Math.cos(y*Zs))),n.svg&&(u-=E-(E*N+b*k),d-=b-(E*L+b*D))):(he=v[6],Oe=v[7],P=v[8],Q=v[9],Se=v[10],Y=v[11],u=v[12],d=v[13],f=v[14],S=ws(he,Se),p=S*ts,S&&(C=Math.cos(-S),A=Math.sin(-S),U=z*C+P*A,j=W*C+Q*A,X=he*C+Se*A,P=z*-A+P*C,Q=W*-A+Q*C,Se=he*-A+Se*C,Y=Oe*-A+Y*C,z=U,W=j,he=X),S=ws(-k,Se),g=S*ts,S&&(C=Math.cos(-S),A=Math.sin(-S),U=N*C-P*A,j=L*C-Q*A,X=k*C-Se*A,Y=D*A+Y*C,N=U,L=j,k=X),S=ws(L,N),_=S*ts,S&&(C=Math.cos(S),A=Math.sin(S),U=N*C+L*A,j=z*C+W*A,L=L*C-N*A,W=W*C-z*A,N=U,z=j),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),h=Gt(Math.sqrt(N*N+L*L+k*k)),m=Gt(Math.sqrt(W*W+he*he)),S=ws(z,W),y=Math.abs(S)>2e-4?S*ts:0,x=Y?1/(Y<0?-Y:Y):0),n.svg&&(U=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!mp(si(e,Ot)),U&&e.setAttribute("transform",U))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Gt(h),n.scaleY=Gt(m),n.rotation=Gt(_)+o,n.rotationX=Gt(p)+o,n.rotationY=Gt(g)+o,n.skewX=y+o,n.skewY=M+o,n.transformPerspective=x+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Gn]=Gl(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?T_:hp?gp:w_,n.uncache=0,n},Gl=function(e){return(e=e.split(" "))[0]+" "+e[1]},mc=function(e,t,n){var i=Sn(t);return Gt(parseFloat(t)+parseFloat(Hr(e,"x",n+"px",i)))+i},w_=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,gp(e,t)},Yr="0deg",Sa="0px",Kr=") ",gp=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,y=n.target,M=n.zOrigin,x="",E=g==="auto"&&e&&e!==1||g===!0;if(M&&(d!==Yr||u!==Yr)){var b=parseFloat(u)*Zs,v=Math.sin(b),S=Math.cos(b),C;b=parseFloat(d)*Zs,C=Math.cos(b),a=mc(y,a,v*C*-M),o=mc(y,o,-Math.sin(b)*-M),l=mc(y,l,S*C*-M+M)}p!==Sa&&(x+="perspective("+p+Kr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||a!==Sa||o!==Sa||l!==Sa)&&(x+=l!==Sa||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Kr),c!==Yr&&(x+="rotate("+c+Kr),u!==Yr&&(x+="rotateY("+u+Kr),d!==Yr&&(x+="rotateX("+d+Kr),(f!==Yr||h!==Yr)&&(x+="skew("+f+", "+h+Kr),(m!==1||_!==1)&&(x+="scale("+m+", "+_+Kr),y.style[Ot]=x||"translate(0, 0)"},T_=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,y=n.forceCSS,M=parseFloat(a),x=parseFloat(o),E,b,v,S,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Zs,c*=Zs,E=Math.cos(l)*d,b=Math.sin(l)*d,v=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(u*=Zs,C=Math.tan(c-u),C=Math.sqrt(1+C*C),v*=C,S*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),E*=C,b*=C)),E=Gt(E),b=Gt(b),v=Gt(v),S=Gt(S)):(E=d,S=f,b=v=0),(M&&!~(a+"").indexOf("px")||x&&!~(o+"").indexOf("px"))&&(M=Hr(h,"x",a,"px"),x=Hr(h,"y",o,"px")),(m||_||p||g)&&(M=Gt(M+m-(m*E+_*v)+p),x=Gt(x+_-(m*b+_*S)+g)),(i||s)&&(C=h.getBBox(),M=Gt(M+i/100*C.width),x=Gt(x+s/100*C.height)),C="matrix("+E+","+b+","+v+","+S+","+M+","+x+")",h.setAttribute("transform",C),y&&(h.style[Ot]=C)},A_=function(e,t,n,i,s){var a=360,o=ln(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ts:1),c=l-i,u=i+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*Ff)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Ff)%a-~~(c/a)*a)),e._pt=f=new Hn(e._pt,t,n,i,c,c_),f.e=u,f.u="deg",e._props.push(n),f},Wf=function(e,t){for(var n in t)e[n]=t[n];return e},R_=function(e,t,n){var i=Wf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ot]=t,o=uo(n,1),kr(n,Ot),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ot],a[Ot]=t,o=uo(n,1),a[Ot]=c);for(l in hr)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=Sn(c),m=Sn(u),d=h!==m?Hr(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new Hn(e._pt,o,l,d,f-d,pu),e._pt.u=m||0,e._props.push(l));Wf(o,i)};kn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Hl[e>1?"border"+r:r]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(m){return ji(o,m,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(m,_){return h[m]=f[_]=f[_]||f[(_-1)/2|0]}),o.init(l,h,d)}});var _p={name:"css",register:gu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,m,_,p,g,y,M,x,E,b,v,S,C;Bh||gu(),this.styles=this.styles||up(e),S=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Qn[_]&&ep(_,t,n,i,e,s)))){if(h=typeof u,m=Hl[_],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=so(u)),m)m(this,e,_,u,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Or.lastIndex=0,Or.test(c)||(p=Sn(c),g=Sn(u),g?p!==g&&(c=Hr(e,_,c,g)+g):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),S.push(_,0,o[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],ln(c)&&~c.indexOf("random(")&&(c=so(c)),Sn(c+"")||c==="auto"||(c+=oi.units[_]||Sn(ji(e,_))||""),(c+"").charAt(1)==="="&&(c=ji(e,_))):c=ji(e,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in Ui&&(_==="autoAlpha"&&(f===1&&ji(e,"visibility")==="hidden"&&d&&(f=0),S.push("visibility",0,o.visibility),Lr(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=Ui[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in hr,M){if(this.styles.save(_),C=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=si(e,"perspective"),A?e.style.perspective=A:kr(e,"perspective")}d=parseFloat(u)}if(x||(E=e._gsap,E.renderTransform&&!t.parseTransform||uo(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new Hn(this._pt,o,Ot,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Hn(this._pt,E,"scaleY",E.scaleY,(y?Ys(E.scaleY,y+d):d)-E.scaleY||0,pu),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(Gn,0,o[Gn]),u=b_(u),E.svg?_u(e,u,0,b,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Lr(this,E,"zOrigin",E.zOrigin,g),Lr(this,o,_,Gl(c),Gl(u)));continue}else if(_==="svgOrigin"){_u(e,u,1,b,0,this);continue}else if(_ in pp){A_(this,E,_,f,y?Ys(f,y+u):u);continue}else if(_==="smoothOrigin"){Lr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){R_(this,u,e);continue}}else _ in o||(_=oa(_)||_);if(M||(d||d===0)&&(f||f===0)&&!l_.test(u)&&_ in o)p=(c+"").substr((f+"").length),d||(d=0),g=Sn(u)||(_ in oi.units?oi.units[_]:p),p!==g&&(f=Hr(e,_,c,g)),this._pt=new Hn(this._pt,M?E:o,_,f,(y?Ys(f,y+d):d)-f,!M&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?f_:pu),this._pt.u=g||0,M&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=h_):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=u_);else if(_ in o)M_.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,i,s);else if(_!=="parseTransform"){Rh(_,u);continue}M||(_ in o?S.push(_,0,o[_]):typeof e[_]=="function"?S.push(_,2,e[_]()):S.push(_,1,c||e[_])),a.push(_)}}v&&sp(this)},render:function(e,t){if(t.tween._time||!zh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ji,aliases:Ui,getSetter:function(e,t,n){var i=Ui[t];return i&&i.indexOf(",")<0&&(t=i),t in hr&&t!==Gn&&(e._gsap.x||ji(e,"x"))?n&&Of===n?t==="scale"?g_:m_:(Of=n||{})&&(t==="scale"?__:v_):e.style&&!wh(e.style[t])?d_:~t.indexOf("-")?p_:Oh(e,t)},core:{_removeProperty:kr,_getMatrix:Hh}};Xn.utils.checkPrefix=oa;Xn.core.getStyleSaver=up;(function(r,e,t,n){var i=kn(r+","+e+","+t,function(s){hr[s]=1});kn(e,function(s){oi.units[s]="deg",pp[s]=1}),Ui[i[13]]=r+","+e,kn(n,function(s){var a=s.split(":");Ui[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Xn.registerPlugin(_p);var la=Xn.registerPlugin(_p)||Xn;la.core.Tween;function C_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function P_(r,e,t){return e&&C_(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var un,Sl,Fn,Dr,Nr,Js,vp,ns,Qs,xp,ir,bi,yp,Sp=function(){return un||typeof window<"u"&&(un=window.gsap)&&un.registerPlugin&&un},Mp=1,$s=[],at=[],zi=[],Xa=Date.now,vu=function(e,t){return t},L_=function(){var e=Qs.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,at),i.push.apply(i,zi),at=n,zi=i,vu=function(a,o){return t[a](o)}},Fr=function(e,t){return~zi.indexOf(e)&&zi[zi.indexOf(e)+1][t]},qa=function(e){return!!~xp.indexOf(e)},An=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Tn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Io="scrollLeft",Uo="scrollTop",xu=function(){return ir&&ir.isPressed||at.cache++},Vl=function(e,t){var n=function i(s){if(s||s===0){Mp&&Fn.history.scrollRestoration!=="manual"&&(Fn.history.scrollRestoration="manual");var a=ir&&ir.isPressed;s=i.v=Math.round(s)||(ir&&ir.iOS?1:0),e(s),i.cacheID=at.cache,a&&vu("ss",s)}else(t||at.cache!==i.cacheID||vu("ref"))&&(i.cacheID=at.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Nn={s:Io,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Vl(function(r){return arguments.length?Fn.scrollTo(r,en.sc()):Fn.pageXOffset||Dr[Io]||Nr[Io]||Js[Io]||0})},en={s:Uo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Vl(function(r){return arguments.length?Fn.scrollTo(Nn.sc(),r):Fn.pageYOffset||Dr[Uo]||Nr[Uo]||Js[Uo]||0})},Un=function(e,t){return(t&&t._ctx&&t._ctx.selector||un.utils.toArray)(e)[0]||(typeof e=="string"&&un.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},D_=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Gr=function(e,t){var n=t.s,i=t.sc;qa(e)&&(e=Dr.scrollingElement||Nr);var s=at.indexOf(e),a=i===en.sc?1:2;!~s&&(s=at.push(e)-1),at[s+a]||An(e,"scroll",xu);var o=at[s+a],l=o||(at[s+a]=Vl(Fr(e,n),!0)||(qa(e)?i:Vl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=un.getProperty(e,"scrollBehavior")==="smooth"),l},yu=function(e,t,n){var i=e,s=e,a=Xa(),o=a,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=Xa();_||p-a>l?(s=i,i=m,o=a,a=p):n?i+=m:i=s+(m-s)/(p-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},f=function(m){var _=o,p=s,g=Xa();return(m||m===0)&&m!==i&&u(m),a===o||g-o>c?0:(i+(n?p:-p))/((n?g:a)-_)*1e3};return{update:u,reset:d,getVelocity:f}},Ma=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Xf=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},bp=function(){Qs=un.core.globals().ScrollTrigger,Qs&&Qs.core&&L_()},Ep=function(e){return un=e||Sp(),!Sl&&un&&typeof document<"u"&&document.body&&(Fn=window,Dr=document,Nr=Dr.documentElement,Js=Dr.body,xp=[Fn,Dr,Nr,Js],un.utils.clamp,yp=un.core.context||function(){},ns="onpointerenter"in Js?"pointer":"mouse",vp=Vt.isTouch=Fn.matchMedia&&Fn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Fn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,bi=Vt.eventTypes=("ontouchstart"in Nr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Nr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Mp=0},500),Sl=1),Qs||bp(),Sl};Nn.op=en;at.cache=0;var Vt=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){Sl||Ep(un)||console.warn("Please gsap.registerPlugin(Observer)"),Qs||bp();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,y=n.onDrag,M=n.onPress,x=n.onRelease,E=n.onRight,b=n.onLeft,v=n.onUp,S=n.onDown,C=n.onChangeX,A=n.onChangeY,N=n.onChange,L=n.onToggleX,k=n.onToggleY,D=n.onHover,z=n.onHoverEnd,W=n.onMove,U=n.ignoreCheck,j=n.isNormalizer,X=n.onGestureStart,P=n.onGestureEnd,Q=n.onWheel,Se=n.onEnable,Oe=n.onDisable,Y=n.onClick,he=n.scrollSpeed,be=n.capture,Ae=n.allowClicks,ge=n.lockAxis,Ne=n.onLockAxis;this.target=o=Un(o)||Nr,this.vars=n,h&&(h=un.utils.toArray(h)),i=i||1e-9,s=s||0,m=m||1,he=he||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Fn.getComputedStyle(Js).lineHeight)||22);var pt,Ie,We,De,J,le,ce,B=this,de=0,Xe=0,Ue=n.passive||!u&&n.passive!==!1,Ge=Gr(o,Nn),Ze=Gr(o,en),et=Ge(),F=Ze(),it=~a.indexOf("touch")&&!~a.indexOf("pointer")&&bi[0]==="pointerdown",Ye=qa(o),$e=o.ownerDocument||Dr,pe=[0,0,0],ht=[0,0,0],ze=0,qe=function(){return ze=Xa()},R=function(xe,se){return(B.event=xe)&&h&&D_(xe.target,h)||se&&it&&xe.pointerType!=="touch"||U&&U(xe,se)},w=function(){B._vx.reset(),B._vy.reset(),Ie.pause(),d&&d(B)},V=function(){var xe=B.deltaX=Xf(pe),se=B.deltaY=Xf(ht),ne=Math.abs(xe)>=i,Me=Math.abs(se)>=i;N&&(ne||Me)&&N(B,xe,se,pe,ht),ne&&(E&&B.deltaX>0&&E(B),b&&B.deltaX<0&&b(B),C&&C(B),L&&B.deltaX<0!=de<0&&L(B),de=B.deltaX,pe[0]=pe[1]=pe[2]=0),Me&&(S&&B.deltaY>0&&S(B),v&&B.deltaY<0&&v(B),A&&A(B),k&&B.deltaY<0!=Xe<0&&k(B),Xe=B.deltaY,ht[0]=ht[1]=ht[2]=0),(De||We)&&(W&&W(B),We&&(p&&We===1&&p(B),y&&y(B),We=0),De=!1),le&&!(le=!1)&&Ne&&Ne(B),J&&(Q(B),J=!1),pt=0},ae=function(xe,se,ne){pe[ne]+=xe,ht[ne]+=se,B._vx.update(xe),B._vy.update(se),c?pt||(pt=requestAnimationFrame(V)):V()},re=function(xe,se){ge&&!ce&&(B.axis=ce=Math.abs(xe)>Math.abs(se)?"x":"y",le=!0),ce!=="y"&&(pe[2]+=xe,B._vx.update(xe,!0)),ce!=="x"&&(ht[2]+=se,B._vy.update(se,!0)),c?pt||(pt=requestAnimationFrame(V)):V()},me=function(xe){if(!R(xe,1)){xe=Ma(xe,u);var se=xe.clientX,ne=xe.clientY,Me=se-B.x,ie=ne-B.y,Ce=B.isDragging;B.x=se,B.y=ne,(Ce||(Me||ie)&&(Math.abs(B.startX-se)>=s||Math.abs(B.startY-ne)>=s))&&(We||(We=Ce?2:1),Ce||(B.isDragging=!0),re(Me,ie))}},ye=B.onPress=function(oe){R(oe,1)||oe&&oe.button||(B.axis=ce=null,Ie.pause(),B.isPressed=!0,oe=Ma(oe),de=Xe=0,B.startX=B.x=oe.clientX,B.startY=B.y=oe.clientY,B._vx.reset(),B._vy.reset(),An(j?o:$e,bi[1],me,Ue,!0),B.deltaX=B.deltaY=0,M&&M(B))},q=B.onRelease=function(oe){if(!R(oe,1)){Tn(j?o:$e,bi[1],me,!0);var xe=!isNaN(B.y-B.startY),se=B.isDragging,ne=se&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Me=Ma(oe);!ne&&xe&&(B._vx.reset(),B._vy.reset(),u&&Ae&&un.delayedCall(.08,function(){if(Xa()-ze>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if($e.createEvent){var ie=$e.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,Fn,1,Me.screenX,Me.screenY,Me.clientX,Me.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ie)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,d&&se&&!j&&Ie.restart(!0),We&&V(),g&&se&&g(B),x&&x(B,ne)}},te=function(xe){return xe.touches&&xe.touches.length>1&&(B.isGesturing=!0)&&X(xe,B.isDragging)},fe=function(){return(B.isGesturing=!1)||P(B)},I=function(xe){if(!R(xe)){var se=Ge(),ne=Ze();ae((se-et)*he,(ne-F)*he,1),et=se,F=ne,d&&Ie.restart(!0)}},ee=function(xe){if(!R(xe)){xe=Ma(xe,u),Q&&(J=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?Fn.innerHeight:1)*m;ae(xe.deltaX*se,xe.deltaY*se,0),d&&!j&&Ie.restart(!0)}},Z=function(xe){if(!R(xe)){var se=xe.clientX,ne=xe.clientY,Me=se-B.x,ie=ne-B.y;B.x=se,B.y=ne,De=!0,d&&Ie.restart(!0),(Me||ie)&&re(Me,ie)}},_e=function(xe){B.event=xe,D(B)},ue=function(xe){B.event=xe,z(B)},ve=function(xe){return R(xe)||Ma(xe,u)&&Y(B)};Ie=B._dc=un.delayedCall(f||.25,w).pause(),B.deltaX=B.deltaY=0,B._vx=yu(0,50,!0),B._vy=yu(0,50,!0),B.scrollX=Ge,B.scrollY=Ze,B.isDragging=B.isGesturing=B.isPressed=!1,yp(this),B.enable=function(oe){return B.isEnabled||(An(Ye?$e:o,"scroll",xu),a.indexOf("scroll")>=0&&An(Ye?$e:o,"scroll",I,Ue,be),a.indexOf("wheel")>=0&&An(o,"wheel",ee,Ue,be),(a.indexOf("touch")>=0&&vp||a.indexOf("pointer")>=0)&&(An(o,bi[0],ye,Ue,be),An($e,bi[2],q),An($e,bi[3],q),Ae&&An(o,"click",qe,!0,!0),Y&&An(o,"click",ve),X&&An($e,"gesturestart",te),P&&An($e,"gestureend",fe),D&&An(o,ns+"enter",_e),z&&An(o,ns+"leave",ue),W&&An(o,ns+"move",Z)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=De=We=!1,B._vx.reset(),B._vy.reset(),et=Ge(),F=Ze(),oe&&oe.type&&ye(oe),Se&&Se(B)),B},B.disable=function(){B.isEnabled&&($s.filter(function(oe){return oe!==B&&qa(oe.target)}).length||Tn(Ye?$e:o,"scroll",xu),B.isPressed&&(B._vx.reset(),B._vy.reset(),Tn(j?o:$e,bi[1],me,!0)),Tn(Ye?$e:o,"scroll",I,be),Tn(o,"wheel",ee,be),Tn(o,bi[0],ye,be),Tn($e,bi[2],q),Tn($e,bi[3],q),Tn(o,"click",qe,!0),Tn(o,"click",ve),Tn($e,"gesturestart",te),Tn($e,"gestureend",fe),Tn(o,ns+"enter",_e),Tn(o,ns+"leave",ue),Tn(o,ns+"move",Z),B.isEnabled=B.isPressed=B.isDragging=!1,Oe&&Oe(B))},B.kill=B.revert=function(){B.disable();var oe=$s.indexOf(B);oe>=0&&$s.splice(oe,1),ir===B&&(ir=0)},$s.push(B),j&&qa(o)&&(ir=B),B.enable(_)},P_(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Vt.version="3.15.1";Vt.create=function(r){return new Vt(r)};Vt.register=Ep;Vt.getAll=function(){return $s.slice()};Vt.getById=function(r){return $s.filter(function(e){return e.vars.id===r})[0]};Sp()&&un.registerPlugin(Vt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,Gs,st,St,ei,yt,Gh,Wl,ho,$a,Da,Oo,xn,nc,Su,Pn,qf,$f,Vs,wp,gc,Tp,Cn,Mu,Ap,Rp,wr,bu,Vh,js,Wh,Br,Eu,_c,Fo=1,yn=Date.now,vc=yn(),vi=0,Na=0,Yf=function(e,t,n){var i=Jn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Kf=function(e,t){return t&&(!Jn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},N_=function r(){return Na&&requestAnimationFrame(r)},Zf=function(){return nc=1},Jf=function(){return nc=0},Di=function(e){return e},Ia=function(e){return Math.round(e*1e5)/1e5||0},Cp=function(){return typeof window<"u"},Pp=function(){return Fe||Cp()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},ms=function(e){return!!~Gh.indexOf(e)},Lp=function(e){return(e==="Height"?Wh:st["inner"+e])||ei["client"+e]||yt["client"+e]},Dp=function(e){return Fr(e,"getBoundingClientRect")||(ms(e)?function(){return Tl.width=st.innerWidth,Tl.height=Wh,Tl}:function(){return er(e)})},I_=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=Fr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?Lp(s):e["client"+s])||0}},U_=function(e,t){return!t||~zi.indexOf(e)?Dp(e):function(){return Tl}},Oi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Fr(e,n))?a()-Dp(e)()[s]:ms(e)?(ei[n]||yt[n])-Lp(i):e[n]-e["offset"+i])},Bo=function(e,t){for(var n=0;n<Vs.length;n+=3)(!t||~t.indexOf(Vs[n+1]))&&e(Vs[n],Vs[n+1],Vs[n+2])},Jn=function(e){return typeof e=="string"},Mn=function(e){return typeof e=="function"},Ua=function(e){return typeof e=="number"},is=function(e){return typeof e=="object"},ba=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ts=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},As=Math.abs,Np="left",Ip="top",Xh="right",qh="bottom",hs="width",fs="height",Ya="Right",Ka="Left",Za="Top",Ja="Bottom",Yt="padding",pi="margin",ca="Width",$h="Height",jt="px",mi=function(e){return st.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},O_=function(e){var t=mi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Qf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},er=function(e,t){var n=t&&mi(e)[Su]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Xl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Up=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},F_=function(e){return function(t){return Fe.utils.snap(Up(e),t)}},Yh=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},B_=function(e){return function(t,n){return Yh(Up(e))(t,n.direction)}},zo=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},on=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},an=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ko=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},jf={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ho={toggleActions:"play",anticipatePin:0},ql={top:0,left:0,center:.5,bottom:1,right:1},Ml=function(e,t){if(Jn(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in ql?ql[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Go=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,m=St.createElement("div"),_=ms(n)||Fr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?yt:n.tagName==="IFRAME"?n.contentDocument.body:n,y=e.indexOf("start")!==-1,M=y?c:u,x="border-color:"+M+";font-size:"+d+";color:"+M+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===en?Xh:qh)+":"+(a+parseFloat(f))+"px;"),o&&(x+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=y,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=x,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+i.op.d2],bl(m,0,i,y),m},bl=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+ca]=1,s["border"+o+ca]=0,s[n.p]=t+"px",Fe.set(e,s)},rt=[],wu={},fo,ed=function(){return yn()-vi>34&&(fo||(fo=requestAnimationFrame(or)))},Rs=function(){(!Cn||!Cn.isPressed||Cn.startX>yt.clientWidth)&&(at.cache++,Cn?fo||(fo=requestAnimationFrame(or)):or(),vi||_s("scrollStart"),vi=yn())},xc=function(){Rp=st.innerWidth,Ap=st.innerHeight},Oa=function(e){at.cache++,(e===!0||!xn&&!Tp&&!St.fullscreenElement&&!St.webkitFullscreenElement&&(!Mu||Rp!==st.innerWidth||Math.abs(st.innerHeight-Ap)>st.innerHeight*.25))&&Wl.restart(!0)},gs={},z_=[],Op=function r(){return an(nt,"scrollEnd",r)||ss(!0)},_s=function(e){return gs[e]&&gs[e].map(function(t){return t()})||z_},Zn=[],Fp=function(e){for(var t=0;t<Zn.length;t+=5)(!e||Zn[t+4]&&Zn[t+4].query===e)&&(Zn[t].style.cssText=Zn[t+1],Zn[t].getBBox&&Zn[t].setAttribute("transform",Zn[t+2]||""),Zn[t+3].uncache=1)},Bp=function(){at.cache++,at.forEach(function(e){return Mn(e)&&(e.rec=e())})},Kh=function(e,t){var n;for(Pn=0;Pn<rt.length;Pn++)n=rt[Pn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Br=!0,t&&Fp(t),t||_s("revert")},zp=function(e,t){at.cache++,(t||!Ln)&&at.forEach(function(n){return Mn(n)&&n.cacheID++&&(n.rec=0)}),Jn(e)&&(Vh=e,st.history.scrollRestoration!==e&&(st.history.scrollRestoration=e))},Ln,ds=0,td,k_=function(){if(td!==ds){var e=td=ds;requestAnimationFrame(function(){return e===ds&&ss(!0)})}},kp=function(){yt.appendChild(js),Wh=!Cn&&js.offsetHeight||st.innerHeight,yt.removeChild(js)},nd=function(e){return ho(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ss=function(e,t){if(ei=St.documentElement,yt=St.body,Gh=[st,St,ei,yt],vi&&!e&&!Br){on(nt,"scrollEnd",Op);return}kp(),Ln=nt.isRefreshing=!0,Br||Bp();var n=_s("refreshInit");wp&&nt.sort(),t||Kh(),at.forEach(function(i){Mn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),rt.slice(0).forEach(function(i){return i.refresh()}),Br=!1,rt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Eu=1,nd(!0),rt.forEach(function(i){var s=Oi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),nd(!1),Eu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),at.forEach(function(i){Mn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),zp(Vh,1),Wl.pause(),ds++,Ln=2,or(2),rt.forEach(function(i){return Mn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Ln=nt.isRefreshing=!1,_s("refresh")},Tu=0,El=1,Qa,or=function(e){if(e===2||!Ln&&!Br){nt.isUpdating=!0,Qa&&Qa.update(0);var t=rt.length,n=yn(),i=n-vc>=50,s=t&&rt[0].scroll();if(El=Tu>s?-1:1,Ln||(Tu=s),i&&(vi&&!nc&&n-vi>200&&(vi=0,_s("scrollEnd")),Da=vc,vc=n),El<0){for(Pn=t;Pn-- >0;)rt[Pn]&&rt[Pn].update(0,i);El=1}else for(Pn=0;Pn<t;Pn++)rt[Pn]&&rt[Pn].update(0,i);nt.isUpdating=!1}fo=0},Au=[Np,Ip,qh,Xh,pi+Ja,pi+Ya,pi+Za,pi+Ka,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],wl=Au.concat([hs,fs,"boxSizing","max"+ca,"max"+$h,"position",pi,Yt,Yt+Za,Yt+Ya,Yt+Ja,Yt+Ka]),H_=function(e,t,n){ea(n);var i=e._gsap;if(i.spacerIsNative)ea(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},yc=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Au.length,a=t.style,o=e.style,l;s--;)l=Au[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[qh]=o[Xh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[hs]=Xl(e,Nn)+jt,a[fs]=Xl(e,en)+jt,a[Yt]=o[pi]=o[Ip]=o[Np]="0",ea(i),o[hs]=o["max"+ca]=n[hs],o[fs]=o["max"+$h]=n[fs],o[Yt]=n[Yt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},G_=/([A-Z])/g,ea=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(G_,"-$1").toLowerCase())}},Vo=function(e){for(var t=wl.length,n=e.style,i=[],s=0;s<t;s++)i.push(wl[s],n[wl[s]]);return i.t=e,i},V_=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},Tl={left:0,top:0},id=function(e,t,n,i,s,a,o,l,c,u,d,f,h,m){Mn(e)&&(e=e(l)),Jn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Ml("0"+e.substr(3),n):0));var _=h?h.time():0,p,g,y;if(h&&h.seek(0),isNaN(e)||(e=+e),Ua(e))h&&(e=Fe.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&bl(o,n,i,!0);else{Mn(t)&&(t=t(l));var M=(e||"0").split(" "),x,E,b,v;y=Un(t,l)||yt,x=er(y)||{},(!x||!x.left&&!x.top)&&mi(y).display==="none"&&(v=y.style.display,y.style.display="block",x=er(y),v?y.style.display=v:y.style.removeProperty("display")),E=Ml(M[0],x[i.d]),b=Ml(M[1]||"0",n),e=x[i.p]-c[i.p]-u+E+s-b,o&&bl(o,b,i,n-b<20||o._isStart&&b>20),n-=n-b}if(m&&(l[m]=e||-.001,e<0&&(e=0)),a){var S=e+n,C=a._isStart;p="scroll"+i.d2,bl(a,S,i,C&&S>20||!C&&(d?Math.max(yt[p],ei[p]):a.parentNode[p])<=S+1),d&&(c=er(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+jt))}return h&&y&&(p=er(y),h.seek(f),g=er(y),h._caScrollDist=p[i.p]-g[i.p],e=e/h._caScrollDist*f),h&&h.seek(_),h?e:Math.round(e)},W_=/(webkit|moz|length|cssText|inset)/i,rd=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===yt){e._stOrig=s.cssText,o=mi(e);for(a in o)!+a&&!W_.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},Hp=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Wo=function(e,t,n){var i={};i[t.p]="+="+n,Fe.set(e,i)},sd=function(e,t){var n=Gr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,m={};c=c||n();var _=Hp(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[i]=o,l.inherit=!1,l.modifiers=m,m[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){at.cache++,a.tween&&or()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Fe.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},on(e,"wheel",n.wheelHandler),nt.isTouch&&on(e,"touchmove",n.wheelHandler),s},nt=(function(){function r(t,n){Gs||r.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),bu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Na){this.update=this.refresh=this.kill=Di;return}n=Qf(Jn(n)||Ua(n)||n.nodeType?{trigger:n}:n,Ho);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,y=s.onSnapComplete,M=s.once,x=s.snap,E=s.pinReparent,b=s.pinSpacer,v=s.containerAnimation,S=s.fastScrollEnd,C=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:en,N=!d&&d!==0,L=Un(n.scroller||st),k=Fe.core.getCache(L),D=ms(L),z=("pinType"in n?n.pinType:Fr(L,"pinType")||D&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=N&&n.toggleActions.split(" "),j="markers"in n?n.markers:Ho.markers,X=D?0:parseFloat(mi(L)["border"+A.p2+ca])||0,P=this,Q=n.onRefreshInit&&function(){return n.onRefreshInit(P)},Se=I_(L,D,A),Oe=U_(L,D),Y=0,he=0,be=0,Ae=Gr(L,A),ge,Ne,pt,Ie,We,De,J,le,ce,B,de,Xe,Ue,Ge,Ze,et,F,it,Ye,$e,pe,ht,ze,qe,R,w,V,ae,re,me,ye,q,te,fe,I,ee,Z,_e,ue;if(P._startClamp=P._endClamp=!1,P._dir=A,p*=45,P.scroller=L,P.scroll=v?v.time.bind(v):Ae,Ie=Ae(),Br&&Ae.rec==null&&(Ae.rec=Ie),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(wp=1,n.refreshPriority===-9999&&(Qa=P)),k.tweenScroll=k.tweenScroll||{top:sd(L,en),left:sd(L,Nn)},P.tweenTo=ge=k.tweenScroll[A.p],P.scrubDuration=function(ne){te=Ua(ne)&&ne,te?q?q.duration(ne):q=Fe.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return g&&g(P)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),me=0,l||(l=i.vars.id)),x&&((!is(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in yt.style&&Fe.set(D?[yt,ei]:L,{scrollBehavior:"auto"}),at.forEach(function(ne){return Mn(ne)&&ne.target===(D?St.scrollingElement||ei:L)&&(ne.smooth=!1)}),pt=Mn(x.snapTo)?x.snapTo:x.snapTo==="labels"?F_(i):x.snapTo==="labelsDirectional"?B_(i):x.directional!==!1?function(ne,Me){return Yh(x.snapTo)(ne,yn()-he<500?0:Me.direction)}:Fe.utils.snap(x.snapTo),fe=x.duration||{min:.1,max:2},fe=is(fe)?$a(fe.min,fe.max):$a(fe,fe),I=Fe.delayedCall(x.delay||te/2||.1,function(){var ne=Ae(),Me=yn()-he<500,ie=ge.tween;if((Me||Math.abs(P.getVelocity())<10)&&!ie&&!nc&&Y!==ne){var Ce=(ne-De)/Ge,ot=i&&!N?i.totalProgress():Ce,Qe=Me?0:(ot-ye)/(yn()-Da)*1e3||0,Ct=Fe.utils.clamp(-Ce,1-Ce,As(Qe/2)*Qe/.185),Wt=Ce+(x.inertia===!1?0:Ct),Pt,Et,xt=x,Zt=xt.onStart,wt=xt.onInterrupt,pn=xt.onComplete;if(Pt=pt(Wt,P),Ua(Pt)||(Pt=Wt),Et=Math.max(0,Math.round(De+Pt*Ge)),ne<=J&&ne>=De&&Et!==ne){if(ie&&!ie._initted&&ie.data<=As(Et-ne))return;x.inertia===!1&&(Ct=Pt-Ce),ge(Et,{duration:fe(As(Math.max(As(Wt-ot),As(Pt-ot))*.185/Qe/.05||0)),ease:x.ease||"power3",data:As(Et-ne),onInterrupt:function(){return I.restart(!0)&&wt&&Ts(P,wt)},onComplete:function(){P.update(),Y=Ae(),i&&!N&&(q?q.resetTo("totalProgress",Pt,i._tTime/i._tDur):i.progress(Pt)),me=ye=i&&!N?i.totalProgress():P.progress,y&&y(P),pn&&Ts(P,pn)}},ne,Ct*Ge,Et-ne-Ct*Ge),Zt&&Ts(P,Zt,ge.tween)}}else P.isActive&&Y!==ne&&I.restart(!0)}).pause()),l&&(wu[l]=P),f=P.trigger=Un(f||h!==!0&&h),ue=f&&f._gsap&&f._gsap.stRevert,ue&&(ue=ue(P)),h=h===!0?f:Un(h),Jn(o)&&(o={targets:f,className:o}),h&&(m===!1||m===pi||(m=!m&&h.parentNode&&h.parentNode.style&&mi(h.parentNode).display==="flex"?!1:Yt),P.pin=h,Ne=Fe.core.getCache(h),Ne.spacer?Ze=Ne.pinState:(b&&(b=Un(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Ne.spacerIsNative=!!b,b&&(Ne.spacerState=Vo(b))),Ne.spacer=it=b||St.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),Ne.pinState=Ze=Vo(h)),n.force3D!==!1&&Fe.set(h,{force3D:!0}),P.spacer=it=Ne.spacer,re=mi(h),qe=re[m+A.os2],$e=Fe.getProperty(h),pe=Fe.quickSetter(h,A.a,jt),yc(h,it,re),F=Vo(h)),j){Xe=is(j)?Qf(j,jf):jf,B=Go("scroller-start",l,L,A,Xe,0),de=Go("scroller-end",l,L,A,Xe,0,B),Ye=B["offset"+A.op.d2];var ve=Un(Fr(L,"content")||L);le=this.markerStart=Go("start",l,ve,A,Xe,Ye,0,v),ce=this.markerEnd=Go("end",l,ve,A,Xe,Ye,0,v),v&&(_e=Fe.quickSetter([le,ce],A.a,jt)),!z&&!(zi.length&&Fr(L,"fixedMarkers")===!0)&&(O_(D?yt:L),Fe.set([B,de],{force3D:!0}),w=Fe.quickSetter(B,A.a,jt),ae=Fe.quickSetter(de,A.a,jt))}if(v){var oe=v.vars.onUpdate,xe=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){P.update(0,0,1),oe&&oe.apply(v,xe||[])})}if(P.previous=function(){return rt[rt.indexOf(P)-1]},P.next=function(){return rt[rt.indexOf(P)+1]},P.revert=function(ne,Me){if(!Me)return P.kill(!0);var ie=ne!==!1||!P.enabled,Ce=xn;ie!==P.isReverted&&(ie&&(ee=Math.max(Ae(),P.scroll.rec||0),be=P.progress,Z=i&&i.progress()),le&&[le,ce,B,de].forEach(function(ot){return ot.style.display=ie?"none":"block"}),ie&&(xn=P,P.update(ie)),h&&(!E||!P.isActive)&&(ie?H_(h,it,Ze):yc(h,it,mi(h),R)),ie||P.update(ie),xn=Ce,P.isReverted=ie)},P.refresh=function(ne,Me,ie,Ce){if(!((xn||!P.enabled)&&!Me)){if(h&&ne&&vi){on(r,"scrollEnd",Op);return}!Ln&&Q&&Q(P),xn=P,ge.tween&&!ie&&(ge.tween.kill(),ge.tween=0),q&&q.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ot=Se(),Qe=Oe(),Ct=v?v.duration():Oi(L,A),Wt=Ge<=.01||!Ge,Pt=0,Et=Ce||0,xt=is(ie)?ie.end:n.end,Zt=n.endTrigger||f,wt=is(ie)?ie.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),pn=P.pinnedContainer=n.pinnedContainer&&Un(n.pinnedContainer,P),qn=f&&Math.max(0,rt.indexOf(P))||0,zt=qn,Xt,Jt,$n,Es,Qt,kt,hi,xa,Lo,pr,T,O,K;for(j&&is(ie)&&(O=Fe.getProperty(B,A.p),K=Fe.getProperty(de,A.p));zt-- >0;)kt=rt[zt],kt.end||kt.refresh(0,1)||(xn=P),hi=kt.pin,hi&&(hi===f||hi===h||hi===pn)&&!kt.isReverted&&(pr||(pr=[]),pr.unshift(kt),kt.revert(!0,!0)),kt!==rt[zt]&&(qn--,zt--);for(Mn(wt)&&(wt=wt(P)),wt=Yf(wt,"start",P),De=id(wt,f,ot,A,Ae(),le,B,P,Qe,X,z,Ct,v,P._startClamp&&"_startClamp")||(h?-.001:0),Mn(xt)&&(xt=xt(P)),Jn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(Jn(wt)?wt.split(" ")[0]:"")+xt:(Pt=Ml(xt.substr(2),ot),xt=Jn(wt)?wt:(v?Fe.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,De):De)+Pt,Zt=f)),xt=Yf(xt,"end",P),J=Math.max(De,id(xt||(Zt?"100% 0":Ct),Zt,ot,A,Ae()+Pt,ce,de,P,Qe,X,z,Ct,v,P._endClamp&&"_endClamp"))||-.001,Pt=0,zt=qn;zt--;)kt=rt[zt]||{},hi=kt.pin,hi&&kt.start-kt._pinPush<=De&&!v&&kt.end>0&&(Xt=kt.end-(P._startClamp?Math.max(0,kt.start):kt.start),(hi===f&&kt.start-kt._pinPush<De||hi===pn)&&isNaN(wt)&&(Pt+=Xt*(1-kt.progress)),hi===h&&(Et+=Xt));if(De+=Pt,J+=Pt,P._startClamp&&(P._startClamp+=Pt),P._endClamp&&!Ln&&(P._endClamp=J||-.001,J=Math.min(J,Oi(L,A))),Ge=J-De||(De-=.01)&&.001,Wt&&(be=Fe.utils.clamp(0,1,Fe.utils.normalize(De,J,ee))),P._pinPush=Et,le&&Pt&&(Xt={},Xt[A.a]="+="+Pt,pn&&(Xt[A.p]="-="+Ae()),Fe.set([le,ce],Xt)),h&&!(Eu&&P.end>=Oi(L,A)))Xt=mi(h),Es=A===en,$n=Ae(),ht=parseFloat($e(A.a))+Et,!Ct&&J>1&&(T=(D?St.scrollingElement||ei:L).style,T={style:T,value:T["overflow"+A.a.toUpperCase()]},D&&mi(yt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+A.a.toUpperCase()]="scroll")),yc(h,it,Xt),F=Vo(h),Jt=er(h,!0),xa=z&&Gr(L,Es?Nn:en)(),m?(R=[m+A.os2,Ge+Et+jt],R.t=it,zt=m===Yt?Xl(h,A)+Ge+Et:0,zt&&(R.push(A.d,zt+jt),it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+jt)),ea(R),pn&&rt.forEach(function(G){G.pin===pn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),z&&Ae(ee)):(zt=Xl(h,A),zt&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=zt+jt)),z&&(Qt={top:Jt.top+(Es?$n-De:xa)+jt,left:Jt.left+(Es?xa:$n-De)+jt,boxSizing:"border-box",position:"fixed"},Qt[hs]=Qt["max"+ca]=Math.ceil(Jt.width)+jt,Qt[fs]=Qt["max"+$h]=Math.ceil(Jt.height)+jt,Qt[pi]=Qt[pi+Za]=Qt[pi+Ya]=Qt[pi+Ja]=Qt[pi+Ka]="0",Qt[Yt]=Xt[Yt],Qt[Yt+Za]=Xt[Yt+Za],Qt[Yt+Ya]=Xt[Yt+Ya],Qt[Yt+Ja]=Xt[Yt+Ja],Qt[Yt+Ka]=Xt[Yt+Ka],et=V_(Ze,Qt,E),Ln&&Ae(0)),i?(Lo=i._initted,gc(1),i.render(i.duration(),!0,!0),ze=$e(A.a)-ht+Ge+Et,V=Math.abs(Ge-ze)>1,z&&V&&et.splice(et.length-2,2),i.render(0,!0,!0),Lo||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),gc(0)):ze=Ge,T&&(T.value?T.style["overflow"+A.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+A.a));else if(f&&Ae()&&!v)for(Jt=f.parentNode;Jt&&Jt!==yt;)Jt._pinOffset&&(De-=Jt._pinOffset,J-=Jt._pinOffset),Jt=Jt.parentNode;pr&&pr.forEach(function(G){return G.revert(!1,!0)}),P.start=De,P.end=J,Ie=We=Ln?ee:Ae(),!v&&!Ln&&!Br&&(Ie<ee&&Ae(ee),P.scroll.rec=0),P.revert(!1,!0),he=yn(),I&&(Y=-1,I.restart(!0)),xn=0,i&&N&&(i._initted||Z)&&i.progress()!==Z&&i.progress(Z||0,!0).render(i.time(),!0,!0),(Wt||be!==P.progress||v||_||i&&!i._initted)&&(i&&!N&&(i._initted||be||i.vars.immediateRender!==!1)&&i.totalProgress(v&&De<-.001&&!be?Fe.utils.normalize(De,J,0):be,!0),P.progress=Wt||(Ie-De)/Ge===be?0:be),h&&m&&(it._pinOffset=Math.round(P.progress*ze)),q&&q.invalidate(),isNaN(O)||(O-=Fe.getProperty(B,A.p),K-=Fe.getProperty(de,A.p),Wo(B,A,O),Wo(le,A,O-(Ce||0)),Wo(de,A,K),Wo(ce,A,K-(Ce||0))),Wt&&!Ln&&P.update(),u&&!Ln&&!Ue&&(Ue=!0,u(P),Ue=!1)}},P.getVelocity=function(){return(Ae()-We)/(yn()-Da)*1e3||0},P.endAnimation=function(){ba(P.callbackAnimation),i&&(q?q.progress(1):i.paused()?N||ba(i,P.direction<0,1):ba(i,i.reversed()))},P.labelToScroll=function(ne){return i&&i.labels&&(De||P.refresh()||De)+i.labels[ne]/i.duration()*Ge||0},P.getTrailing=function(ne){var Me=rt.indexOf(P),ie=P.direction>0?rt.slice(0,Me).reverse():rt.slice(Me+1);return(Jn(ne)?ie.filter(function(Ce){return Ce.vars.preventOverlaps===ne}):ie).filter(function(Ce){return P.direction>0?Ce.end<=De:Ce.start>=J})},P.update=function(ne,Me,ie){if(!(v&&!ie&&!ne)){var Ce=Ln===!0?ee:P.scroll(),ot=ne?0:(Ce-De)/Ge,Qe=ot<0?0:ot>1?1:ot||0,Ct=P.progress,Wt,Pt,Et,xt,Zt,wt,pn,qn;if(Me&&(We=Ie,Ie=v?Ae():Ce,x&&(ye=me,me=i&&!N?i.totalProgress():Qe)),p&&h&&!xn&&!Fo&&vi&&(!Qe&&De<Ce+(Ce-We)/(yn()-Da)*p?Qe=1e-4:Qe===1&&J>Ce+(Ce-We)/(yn()-Da)*p&&(Qe=.9999)),Qe!==Ct&&P.enabled){if(Wt=P.isActive=!!Qe&&Qe<1,Pt=!!Ct&&Ct<1,wt=Wt!==Pt,Zt=wt||!!Qe!=!!Ct,P.direction=Qe>Ct?1:-1,P.progress=Qe,Zt&&!xn&&(Et=Qe&&!Ct?0:Qe===1?1:Ct===1?2:3,N&&(xt=!wt&&U[Et+1]!=="none"&&U[Et+1]||U[Et],qn=i&&(xt==="complete"||xt==="reset"||xt in i))),C&&(wt||qn)&&(qn||d||!i)&&(Mn(C)?C(P):P.getTrailing(C).forEach(function($n){return $n.endAnimation()})),N||(q&&!xn&&!Fo?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",Qe,i._tTime/i._tDur):(q.vars.totalProgress=Qe,q.invalidate().restart())):i&&i.totalProgress(Qe,!!(xn&&(he||ne)))),h){if(ne&&m&&(it.style[m+A.os2]=qe),!z)pe(Ia(ht+ze*Qe));else if(Zt){if(pn=!ne&&Qe>Ct&&J+1>Ce&&Ce+1>=Oi(L,A),E)if(!ne&&(Wt||pn)){var zt=er(h,!0),Xt=Ce-De;rd(h,yt,zt.top+(A===en?Xt:0)+jt,zt.left+(A===en?0:Xt)+jt)}else rd(h,it);ea(Wt||pn?et:F),V&&Qe<1&&Wt||pe(ht+(Qe===1&&!pn?ze:0))}}x&&!ge.tween&&!xn&&!Fo&&I.restart(!0),o&&(wt||M&&Qe&&(Qe<1||!_c))&&ho(o.targets).forEach(function($n){return $n.classList[Wt||M?"add":"remove"](o.className)}),a&&!N&&!ne&&a(P),Zt&&!xn?(N&&(qn&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),a&&a(P)),(wt||!_c)&&(c&&wt&&Ts(P,c),W[Et]&&Ts(P,W[Et]),M&&(Qe===1?P.kill(!1,1):W[Et]=0),wt||(Et=Qe===1?1:3,W[Et]&&Ts(P,W[Et]))),S&&!Wt&&Math.abs(P.getVelocity())>(Ua(S)?S:2500)&&(ba(P.callbackAnimation),q?q.progress(1):ba(i,xt==="reverse"?1:!Qe,1))):N&&a&&!xn&&a(P)}if(ae){var Jt=v?Ce/v.duration()*(v._caScrollDist||0):Ce;w(Jt+(B._isFlipped?1:0)),ae(Jt)}_e&&_e(-Ce/v.duration()*(v._caScrollDist||0))}},P.enable=function(ne,Me){P.enabled||(P.enabled=!0,on(L,"resize",Oa),D||on(L,"scroll",Rs),Q&&on(r,"refreshInit",Q),ne!==!1&&(P.progress=be=0,Ie=We=Y=Ae()),Me!==!1&&P.refresh())},P.getTween=function(ne){return ne&&ge?ge.tween:q},P.setPositions=function(ne,Me,ie,Ce){if(v){var ot=v.scrollTrigger,Qe=v.duration(),Ct=ot.end-ot.start;ne=ot.start+Ct*ne/Qe,Me=ot.start+Ct*Me/Qe}P.refresh(!1,!1,{start:Kf(ne,ie&&!!P._startClamp),end:Kf(Me,ie&&!!P._endClamp)},Ce),P.update()},P.adjustPinSpacing=function(ne){if(R&&ne){var Me=R.indexOf(A.d)+1;R[Me]=parseFloat(R[Me])+ne+jt,R[1]=parseFloat(R[1])+ne+jt,ea(R)}},P.disable=function(ne,Me){if(ne!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,Me||q&&q.pause(),ee=0,Ne&&(Ne.uncache=1),Q&&an(r,"refreshInit",Q),I&&(I.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!D)){for(var ie=rt.length;ie--;)if(rt[ie].scroller===L&&rt[ie]!==P)return;an(L,"resize",Oa),D||an(L,"scroll",Rs)}},P.kill=function(ne,Me){P.disable(ne,Me),q&&!Me&&q.kill(),l&&delete wu[l];var ie=rt.indexOf(P);ie>=0&&rt.splice(ie,1),ie===Pn&&El>0&&Pn--,ie=0,rt.forEach(function(Ce){return Ce.scroller===P.scroller&&(ie=1)}),ie||Ln||Br||(P.scroll.rec=0),i&&(i.scrollTrigger=null,ne&&i.revert({kill:!1}),Me||i.kill()),le&&[le,ce,B,de].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Qa===P&&(Qa=0),h&&(Ne&&(Ne.uncache=1),ie=0,rt.forEach(function(Ce){return Ce.pin===h&&ie++}),ie||(Ne.spacer=0)),n.onKill&&n.onKill(P)},rt.push(P),P.enable(!1,!1),ue&&ue(P),i&&i.add&&!Ge){var se=P.update;P.update=function(){P.update=se,at.cache++,De||J||P.refresh()},Fe.delayedCall(.01,P.update),Ge=.01,De=J=0}else P.refresh();h&&k_()},r.register=function(n){return Gs||(Fe=n||Pp(),Cp()&&window.document&&r.enable(),Gs=Na),Gs},r.defaults=function(n){if(n)for(var i in n)Ho[i]=n[i];return Ho},r.disable=function(n,i){Na=0,rt.forEach(function(a){return a[i?"kill":"disable"](n)}),an(st,"wheel",Rs),an(St,"scroll",Rs),clearInterval(Oo),an(St,"touchcancel",Di),an(yt,"touchstart",Di),zo(an,St,"pointerdown,touchstart,mousedown",Zf),zo(an,St,"pointerup,touchend,mouseup",Jf),Wl.kill(),Bo(an);for(var s=0;s<at.length;s+=3)ko(an,at[s],at[s+1]),ko(an,at[s],at[s+2])},r.enable=function(){if(st=window,St=document,ei=St.documentElement,yt=St.body,Fe){if(ho=Fe.utils.toArray,$a=Fe.utils.clamp,bu=Fe.core.context||Di,gc=Fe.core.suppressOverwrites||Di,Vh=st.history.scrollRestoration||"auto",Tu=st.pageYOffset||0,Fe.core.globals("ScrollTrigger",r),yt){Na=1,js=document.createElement("div"),js.style.height="100vh",js.style.position="absolute",kp(),N_(),Vt.register(Fe),r.isTouch=Vt.isTouch,wr=Vt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mu=Vt.isTouch===1,on(st,"wheel",Rs),Gh=[st,St,ei,yt],Fe.matchMedia?(r.matchMedia=function(u){var d=Fe.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Fe.addEventListener("matchMediaInit",function(){Bp(),Kh()}),Fe.addEventListener("matchMediaRevert",function(){return Fp()}),Fe.addEventListener("matchMedia",function(){ss(0,1),_s("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return xc(),xc})):console.warn("Requires GSAP 3.11.0 or later"),xc(),on(St,"scroll",Rs);var n=yt.hasAttribute("style"),i=yt.style,s=i.borderTopStyle,a=Fe.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=er(yt),en.m=Math.round(o.top+en.sc())||0,Nn.m=Math.round(o.left+Nn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(yt.setAttribute("style",""),yt.removeAttribute("style")),Oo=setInterval(ed,250),Fe.delayedCall(.5,function(){return Fo=0}),on(St,"touchcancel",Di),on(yt,"touchstart",Di),zo(on,St,"pointerdown,touchstart,mousedown",Zf),zo(on,St,"pointerup,touchend,mouseup",Jf),Su=Fe.utils.checkPrefix("transform"),wl.push(Su),Gs=yn(),Wl=Fe.delayedCall(.2,ss).pause(),Vs=[St,"visibilitychange",function(){var u=st.innerWidth,d=st.innerHeight;St.hidden?(qf=u,$f=d):(qf!==u||$f!==d)&&Oa()},St,"DOMContentLoaded",ss,st,"load",ss,st,"resize",Oa],Bo(on),rt.forEach(function(u){return u.enable(0,1)}),l=0;l<at.length;l+=3)ko(an,at[l],at[l+1]),ko(an,at[l],at[l+2])}else if(St){var c=function u(){r.enable(),St.removeEventListener("DOMContentLoaded",u)};St.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(_c=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Oo)||(Oo=i)&&setInterval(ed,i),"ignoreMobileResize"in n&&(Mu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Bo(an)||Bo(on,n.autoRefreshEvents||"none"),Tp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Un(n),a=at.indexOf(s),o=ms(s);~a&&at.splice(a,o?6:2),i&&(o?zi.unshift(st,i,yt,i,ei,i):zi.unshift(s,i))},r.clearMatchMedia=function(n){rt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(Jn(n)?Un(n):n).getBoundingClientRect(),o=a[s?hs:fs]*i||0;return s?a.right-o>0&&a.left+o<st.innerWidth:a.bottom-o>0&&a.top+o<st.innerHeight},r.positionInViewport=function(n,i,s){Jn(n)&&(n=Un(n));var a=n.getBoundingClientRect(),o=a[s?hs:fs],l=i==null?o/2:i in ql?ql[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/st.innerWidth:(a.top+l)/st.innerHeight},r.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=gs.killAll||[];gs={},i.forEach(function(s){return s()})}},r})();nt.version="3.15.1";nt.saveStyles=function(r){return r?ho(r).forEach(function(e){if(e&&e.style){var t=Zn.indexOf(e);t>=0&&Zn.splice(t,5),Zn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),bu())}}):Zn};nt.revert=function(r,e){return Kh(!r,e)};nt.create=function(r,e){return new nt(r,e)};nt.refresh=function(r){return r?Oa(!0):(Gs||nt.register())&&ss(!0)};nt.update=function(r){return++at.cache&&or(r===!0?2:0)};nt.clearScrollMemory=zp;nt.maxScroll=function(r,e){return Oi(r,e?Nn:en)};nt.getScrollFunc=function(r,e){return Gr(Un(r),e?Nn:en)};nt.getById=function(r){return wu[r]};nt.getAll=function(){return rt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};nt.isScrolling=function(){return!!vi};nt.snapDirectional=Yh;nt.addEventListener=function(r,e){var t=gs[r]||(gs[r]=[]);~t.indexOf(e)||t.push(e)};nt.removeEventListener=function(r,e){var t=gs[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};nt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Fe.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(m){d.length||h.restart(!0),d.push(m.trigger),f.push(m),s<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Mn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Mn(s)&&(s=s(),on(nt,"refresh",function(){return s=e.batchMax()})),ho(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(nt.create(c))}),t};var ad=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Sc=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Vt.isTouch?" pinch-zoom":""):"none",e===ei&&r(yt,t)},Xo={auto:1,scroll:1},X_=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Fe.core.getCache(s),o=yn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==yt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Xo[(l=mi(s)).overflowY]||Xo[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!ms(s)&&(Xo[(l=mi(s)).overflowY]||Xo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Gp=function(e,t,n,i){return Vt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&X_,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&on(St,Vt.eventTypes[0],ld,!1,!0)},onDisable:function(){return an(St,Vt.eventTypes[0],ld,!0)}})},q_=/(input|label|select|textarea)/i,od,ld=function(e){var t=q_.test(e.target.tagName);(t||od)&&(e._gsapAllow=!0,od=t)},$_=function(e){is(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Un(e.target)||ei,u=Fe.core.globals().ScrollSmoother,d=u&&u.get(),f=wr&&(e.content&&Un(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=Gr(c,en),m=Gr(c,Nn),_=1,p=(Vt.isTouch&&st.visualViewport?st.visualViewport.scale*st.visualViewport.width:st.outerWidth)/st.innerWidth,g=0,y=Mn(i)?function(){return i(o)}:function(){return i||2.8},M,x,E=Gp(c,e.type,!0,s),b=function(){return x=!1},v=Di,S=Di,C=function(){l=Oi(c,en),S=$a(wr?1:0,l),n&&(v=$a(0,Oi(c,Nn))),M=ds},A=function(){f._gsap.y=Ia(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(x){requestAnimationFrame(b);var j=Ia(o.deltaY/2),X=S(h.v-j);if(f&&X!==h.v+h.offset){h.offset=X-h.v;var P=Ia((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",f._gsap.y=P+"px",h.cacheID=at.cache,or()}return!0}h.offset&&A(),x=!0},L,k,D,z,W=function(){C(),L.isActive()&&L.vars.scrollY>l&&(h()>l?L.progress(1)&&h(l):L.resetTo("scrollY",l))};return f&&Fe.set(f,{y:"+=0"}),e.ignoreCheck=function(U){return wr&&U.type==="touchmove"&&N()||_>1.05&&U.type!=="touchstart"||o.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){x=!1;var U=_;_=Ia((st.visualViewport&&st.visualViewport.scale||1)/p),L.pause(),U!==_&&Sc(c,_>1.01?!0:n?!1:"x"),k=m(),D=h(),C(),M=ds},e.onRelease=e.onGestureStart=function(U,j){if(h.offset&&A(),!j)z.restart(!0);else{at.cache++;var X=y(),P,Q;n&&(P=m(),Q=P+X*.05*-U.velocityX/.227,X*=ad(m,P,Q,Oi(c,Nn)),L.vars.scrollX=v(Q)),P=h(),Q=P+X*.05*-U.velocityY/.227,X*=ad(h,P,Q,Oi(c,en)),L.vars.scrollY=S(Q),L.invalidate().duration(X).play(.01),(wr&&L.vars.scrollY>=l||P>=l-1)&&Fe.to({},{onUpdate:W,duration:X})}a&&a(U)},e.onWheel=function(){L._ts&&L.pause(),yn()-g>1e3&&(M=0,g=yn())},e.onChange=function(U,j,X,P,Q){if(ds!==M&&C(),j&&n&&m(v(P[2]===j?k+(U.startX-U.x):m()+j-P[1])),X){h.offset&&A();var Se=Q[2]===X,Oe=Se?D+U.startY-U.y:h()+X-Q[1],Y=S(Oe);Se&&Oe!==Y&&(D+=Y-Oe),h(Y)}(X||j)&&or()},e.onEnable=function(){Sc(c,n?!1:"x"),nt.addEventListener("refresh",W),on(st,"resize",W),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){Sc(c,!0),an(st,"resize",W),nt.removeEventListener("refresh",W),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new Vt(e),o.iOS=wr,wr&&!h()&&h(1),wr&&Fe.ticker.add(Di),z=o._dc,L=Fe.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Hp(h,h(),function(){return L.pause()})},onUpdate:or,onComplete:z.vars.onComplete}),o};nt.sort=function(r){if(Mn(r))return rt.sort(r);var e=st.pageYOffset||0;return nt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+st.innerHeight}),rt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};nt.observe=function(r){return new Vt(r)};nt.normalizeScroll=function(r){if(typeof r>"u")return Cn;if(r===!0&&Cn)return Cn.enable();if(r===!1){Cn&&Cn.kill(),Cn=r;return}var e=r instanceof Vt?r:$_(r);return Cn&&Cn.target===e.target&&Cn.kill(),ms(e.target)&&(Cn=e),e};nt.core={_getVelocityProp:yu,_inputObserver:Gp,_scrollers:at,_proxies:zi,bridge:{ss:function(){vi||_s("scrollStart"),vi=yn()},ref:function(){return xn}}};Pp()&&Fe.registerPlugin(nt);const Y_={"al-amal":{pack:[{src:"/dina-sallam/media/pieces/al-amal-1.webp",size:[1086,1448]},{src:"/dina-sallam/media/pieces/al-amal-2.webp",size:[1199,1312]}],worn:[{src:"/dina-sallam/media/worn/al-amal-3.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-7.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-12.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-14.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amal-22.webp",size:[1067,1600]}]},"al-elham":{pack:[{src:"/dina-sallam/media/pieces/al-elham-1.webp",size:[1199,1312]}],worn:[{src:"/dina-sallam/media/worn/al-elham-19.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-elham-28.webp",size:[1067,1600]}]},"al-sondos":{pack:[{src:"/dina-sallam/media/pieces/al-sondos-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-sondos-11.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-sondos-26.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-sondos-31.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-sondos-38.webp",size:[1067,1600]}]},"al-amina":{pack:[{src:"/dina-sallam/media/pieces/al-amina-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-amina-20.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amina-29.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amina-36.webp",size:[1067,1600]}]},"al-safeya":{pack:[{src:"/dina-sallam/media/pieces/al-safeya-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-safeya-4.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-safeya-6.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-safeya-21.webp",size:[1067,1600]}]},"al-mona":{pack:[{src:"/dina-sallam/media/pieces/al-mona-1.webp",size:[1312,1199]}],worn:[{src:"/dina-sallam/media/worn/al-mona-1.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-mona-17.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-mona-27.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-mona-33.webp",size:[1200,1600]}]},"al-amarna":{pack:[{src:"/dina-sallam/media/pieces/al-amarna-1.webp",size:[1024,1536]}],worn:[{src:"/dina-sallam/media/worn/al-amarna-2.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-13.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-16.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-18.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-23.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-25.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-amarna-37.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-amarna-39.webp",size:[1067,1600]}]},"al-hala":{pack:[{src:"/dina-sallam/media/pieces/al-hala-1.webp",size:[1200,1800]},{src:"/dina-sallam/media/pieces/al-hala-2.webp",size:[1200,1800]},{src:"/dina-sallam/media/pieces/al-hala-3.webp",size:[1200,1800]}],worn:[{src:"/dina-sallam/media/worn/al-hala-10.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-15.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-30.webp",size:[1067,1600]},{src:"/dina-sallam/media/worn/al-hala-32.webp",size:[1200,1600]},{src:"/dina-sallam/media/worn/al-hala-34.webp",size:[1067,1600]}]}},Rr={promise:"Unlocking the allure of the untold riches of Egypt.",concept:["Every place holds untold tales, shaped by the beings that inhabit it, the spaces they occupy, and the lives they lead.","We explore the relationship between beings and their contexts, uncovering stories hidden within architecture, traditions, crafts, nature, and everyday rituals.","Through jewelry, we translate these layers into forms, capturing the essence of places and the lives within them. Each piece reveals a fragment of a bigger story, bringing overlooked details and forgotten narratives into a new light."],signoff:"Untold Tales: stories of places, beings, and everything that connects them.",material:"925 sterling silver, finished with 14K gold plating along with gemstones.",year:"Two thousand + twenty-six",city:"Cairo, Egypt"},wo=[{id:"lips",img:"/dina-sallam/elements/lips-hi.webp",ar:2e3/987,pieces:[["al-mona",28,30,.39],["al-amarna",70,70,.35]]},{id:"snake",img:"/dina-sallam/elements/snake-hi.webp",ar:1583/1674,pieces:[["al-amina",44,14,.39],["al-elham",86,88,.34]]},{id:"tree",img:"/dina-sallam/elements/tree-hi.webp",ar:1901/1583,pieces:[["al-hala",30,30,.31],["al-sondos",70,28,.31]]},{id:"key",img:"/dina-sallam/elements/key-hi.webp",ar:1611/1715,pieces:[["al-amal",72,18,.36],["al-safeya",24,78,.34]]}],K_=r=>wo.find(e=>e.pieces.some(([t])=>t===r)),Ei={name:"Beings in Context",place:"Al Amarna",lead:"A city of contrasts. A story waiting to be rediscovered.",body:["Al Amarna holds more than what remains of its past. Beneath its ruins lies a world of forgotten narratives, shaped by women, traditions, crafts, and the rhythm of everyday life.","Inspired by its distinctive landscape, its relationship with the Nile, and the legacy of Akhenaten and Nefertiti, this collection explores the beauty of a place caught between two worlds.","Order meets chaos. Ancient forms meet organic expressions. What is visible meets what remains untold.","Through abstract shapes, textures, and symbols, Al Amarna translates the essence of a place into jewelry, revealing fragments of a story that deserves to be seen."],chapters:[{n:"01",img:"/dina-sallam/media/wt/bic-01.webp",alt:"Collage: a veiled woman before the sun of Aten, with a red serpent and a hand",text:"In the enchanting realm of Amarna, women weave their influence through five essential crafts. The exquisite artifacts of Akhenaten echo a captivating narrative beneath the gaze of his renowned queen."},{n:"02",img:"/dina-sallam/media/wt/bic-02.webp",alt:"Collage: a woman in a dark veil, a palm and a clay pot on the land",text:"Amidst this landscape, chaos and unconventional forms dance together, reflecting the very essence of life within the city."},{n:"03",img:"/dina-sallam/media/wt/bic-03.webp",alt:"Collage: a hand holding a golden serpent before a tree and the sun",text:"The sun’s division, much like the Nile that flows through the heart of this site, carves a distinctive urban fabric, a harmony of light and water."},{n:"04",img:"/dina-sallam/media/wt/bic-04.webp",alt:"Collage: a veiled woman behind purple flowers held by a hand",text:"The ethereal presence of women weaves an enchanting aura of allure and mystery around the untold tales."}],crafts:["Pottery","Weaving","Cooking","Perfume-making","Faience"]},_r=(r,e)=>({id:r,...e,media:Y_[r]}),ai=[_r("al-amarna",{weight:"≈ 20 g the pair",name:"Al Amarna",price:6950,gems:!0,finish:"Silver and gold, gemstone arc",line:"The Nile flows through the land, connecting its many layers like a thread through time.",story:"Inspired by Amarna’s urban landscape, this piece captures the relationship between the river, the land, and the life that surrounds it. The sun of Aten takes centre stage, while circles of different sizes celebrate the women whose stories have shaped history.",themes:["nile","aten","women","landscape"]}),_r("al-hala",{weight:"≈ 24 g the pair",name:"Al Hala",price:7e3,gems:!0,finish:"Black enamel, five gemstones",line:"Inspired by the beautiful unpredictability of life in Amarna.",story:"This piece transforms the city’s urban fabric into an organic geometry. Five openings and five gemstones pay tribute to the crafts that shaped everyday life: pottery, weaving, cooking, perfume-making, and faience.",themes:["crafts","fabric","chaos"]}),_r("al-mona",{weight:"≈ 9 g the pair",name:"Al Mona",price:4350,gems:!1,finish:"14K gold plated",line:"A tribute to the quiet beauty of Amarna.",story:"Soft, flowing curves emerge from the city’s urban landscape, capturing its simplicity and the feminine presence woven into its history. A study of form, softness, and understated elegance.",themes:["women","landscape","softness"]}),_r("al-elham",{weight:"≈ 17 g the pair",name:"Al Elham",price:6350,gems:!0,finish:"Silver loop, gold sun, gemstone bar",line:"Where order meets chaos.",story:"Inspired by Akhenaten’s vision of a new world, this piece moves from the precision of the sun’s geometry into more unpredictable forms. Five gemstones honour the crafts that continue to connect generations: pottery, weaving, cooking, perfume-making, and faience.",themes:["aten","order","chaos","crafts"]}),_r("al-sondos",{weight:"≈ 15 g the pair",name:"Al Sondos",price:5750,gems:!1,finish:"Textured silver, gold river",line:"Like a river drawing everything towards it.",story:"The Nile brings the different layers of Amarna together. This piece reimagines the city’s landscape as a collection of distinct forms, each with its own character, yet all connected by one flowing element.",themes:["nile","landscape","fabric"]}),_r("al-amina",{weight:"≈ 11 g the pair",name:"Al Amina",price:4750,gems:!1,finish:"Mismatched pair, silver and enamel",line:"Two earrings, two different expressions.",story:"Inspired by the separation between contrasting worlds, this pair moves from familiar circular forms into more organic, unexpected shapes. A meeting of order and chaos, distance and connection.",themes:["order","chaos","two-worlds"]}),_r("al-amal",{weight:"≈ 16 g the pair",name:"Al Amal",price:5950,gems:!1,finish:"Silver frame, textured gold",line:"Life rarely follows a perfect pattern.",story:"Inspired by the organic rhythm of Amarna, this piece transforms the city’s urban fabric into an expressive geometry. Its irregular forms celebrate the beauty of imperfection and the unexpected.",themes:["fabric","imperfection","chaos"]}),_r("al-safeya",{weight:"≈ 13 g the pair",name:"Al Safeya",price:5550,gems:!0,finish:"Gemstone frame, gold drop",line:"Two forms occupying the same space, yet telling different stories.",story:"Inspired by the disconnect between Amarna’s people and the richness of their surroundings, this piece brings contrasting shapes together. A reflection on different perspectives, shared spaces, and stories waiting to be discovered.",themes:["two-worlds","women","riches"]})],Z_={nile:"The Nile",aten:"The sun of Aten",women:"The women of Amarna",landscape:"Urban landscape",crafts:"The five crafts",fabric:"Urban fabric",chaos:"Chaos",order:"Order",softness:"Softness","two-worlds":"Two worlds",imperfection:"Imperfection",riches:"Untold riches"},ua=[{id:"cairo",label:"Cairo and Giza",fee:0,eta:"2–4 working days"},{id:"egypt",label:"Other governorates",fee:0,eta:"5–7 working days"}],Dn=r=>`EGP ${r.toLocaleString("en-US")}`,Zr={hours:"Sunday to Thursday, 11:00 to 19:00 (Cairo time)",company:"Dina Sallam",address:"Cairo, Egypt"},cd=["Complimentary delivery anywhere in Egypt","Every piece arrives gift-wrapped","Pay with Apple Pay, cards, Meeza, wallets or instalments","Returns within 14 days of delivery"],J_=r=>r.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Vp="ds-wish-v1";let Tr=(()=>{try{return JSON.parse(localStorage.getItem(Vp))||[]}catch{return[]}})();const Mc=new Set,vs={has:r=>Tr.includes(r),toggle(r){Tr=Tr.includes(r)?Tr.filter(e=>e!==r):[...Tr,r],localStorage.setItem(Vp,JSON.stringify(Tr)),Mc.forEach(e=>e())},get items(){return Tr.map(r=>ai.find(e=>e.id===r)).filter(Boolean)},on(r){return Mc.add(r),()=>Mc.delete(r)}},Zh=r=>`<button class="heart${vs.has(r)?" is-on":""}" data-wish="${r}" aria-label="Save to wishlist" aria-pressed="${vs.has(r)}">
  <svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg></button>`;function bc(){document.querySelectorAll("[data-wish]").forEach(r=>{const e=vs.has(r.dataset.wish);r.classList.toggle("is-on",e),r.setAttribute("aria-pressed",e)}),document.querySelectorAll("[data-wish-count]").forEach(r=>r.textContent=Tr.length||"")}function Q_(){const r=document.querySelector("[data-topbar]");let e=0;setInterval(()=>{r.classList.add("is-out"),setTimeout(()=>{e=(e+1)%cd.length,r.textContent=cd[e],r.classList.remove("is-out")},450)},4200);const t=document.querySelector(".drawer");document.querySelector("[data-drawer-pieces]").innerHTML='<span class="label">The pieces</span>'+ai.map(u=>`<a href="#/piece/${u.id}"><img src="${u.media.pack[0].src}" alt="" loading="lazy" /><span>${u.name}</span></a>`).join("");const n=(u,d)=>{u.classList.toggle("is-open",d),u.setAttribute("aria-hidden",String(!d)),document.documentElement.classList.toggle("lock",d)},i=document.querySelector(".search"),s=i.querySelector("[data-search-input]"),a=i.querySelector("[data-search-results]"),o=()=>{const u=s.value.trim().toLowerCase(),d=ai.filter(f=>!u||[f.name,f.line,f.story,f.finish,...f.themes||[]].join(" ").toLowerCase().includes(u));a.innerHTML=d.length?d.map(f=>`<a href="#/piece/${f.id}" class="search__hit"><img src="${f.media.pack[0].src}" alt="" /><span class="display">${f.name}</span><span class="label">${Dn(f.price)}</span></a>`).join(""):`<p class="ital" style="font-size:22px">Nothing matches “${J_(s.value)}”. Try gold, silver, gemstones or Nile.</p>`};s.addEventListener("input",o),document.addEventListener("click",u=>{u.target.closest("[data-open-menu]")&&n(t,!0),(u.target.closest("[data-close-menu]")||u.target.closest(".drawer a"))&&n(t,!1),u.target.closest("[data-open-search]")&&(n(i,!0),o(),setTimeout(()=>s.focus(),50)),(u.target.closest("[data-close-search]")||u.target.closest(".search__hit")||u.target===i)&&n(i,!1);const d=u.target.closest("[data-wish]");d&&(u.preventDefault(),u.stopPropagation(),vs.toggle(d.dataset.wish))},!0),addEventListener("keydown",u=>{u.key==="Escape"&&(n(t,!1),n(i,!1))}),addEventListener("hashchange",()=>{n(t,!1),n(i,!1)}),vs.on(bc),bc(),new MutationObserver(bc).observe(document.getElementById("app"),{childList:!0});const l=document.querySelector("[data-cookie]");localStorage.getItem("ds-cookie-ok")||(l.hidden=!1),l.querySelector("[data-cookie-ok]").addEventListener("click",()=>{localStorage.setItem("ds-cookie-ok","1"),l.hidden=!0}),document.addEventListener("submit",async u=>{const d=u.target.closest("[data-news]");if(!d)return;u.preventDefault();const f=d.querySelector(".foot__newsmsg");try{if(!(await fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:d.email.value})})).ok)throw new Error;d.reset(),f.textContent="Thank you. Your first letter is on its way."}catch{f.textContent="We could not sign you up right now. Please try again in a moment."}});const c=()=>document.body.classList.toggle("scrolled",scrollY>40);addEventListener("scroll",c,{passive:!0}),c()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jh="187",j_=0,ud=1,e1=2,Al=1,t1=2,Fa=3,xs=0,Vn=1,tr=2,ta=0,ja=1,hd=2,fd=3,dd=4,n1=5,Ws=100,i1=101,r1=102,s1=103,a1=104,o1=200,l1=201,c1=202,u1=203,Wp=204,Xp=205,h1=206,f1=207,d1=208,p1=209,m1=210,g1=211,_1=212,v1=213,x1=214,Ru=0,Cu=1,Pu=2,po=3,Lu=4,Du=5,Nu=6,Iu=7,Qh=0,y1=1,S1=2,lr=0,qp=1,$p=2,Yp=3,Kp=4,Zp=5,Jp=6,Qp=7,jp=300,ha=301,mo=302,Ec=303,wc=304,Uu=1e3,rr=1001,Ou=1002,hn=1003,M1=1004,qo=1005,Bn=1006,Tc=1007,sr=1008,ii=1009,em=1010,tm=1011,go=1012,jh=1013,Gi=1014,Fi=1015,Vi=1016,ef=1017,tf=1018,fa=1020,nm=35902,im=35899,rm=1021,sm=1022,Bi=1023,Vr=1026,Ir=1027,am=1028,nf=1029,ys=1030,rf=1031,sf=1033,Rl=33776,Cl=33777,Pl=33778,Ll=33779,Fu=35840,Bu=35841,zu=35842,ku=35843,Hu=36196,Gu=37492,Vu=37496,Wu=37488,Xu=37489,$l=37490,qu=37491,$u=37808,Yu=37809,Ku=37810,Zu=37811,Ju=37812,Qu=37813,ju=37814,eh=37815,th=37816,nh=37817,ih=37818,rh=37819,sh=37820,ah=37821,oh=36492,lh=36494,ch=36495,uh=36283,hh=36284,Yl=36285,fh=36286,b1=3200,dh=0,E1=1,nr="",jn="srgb",Kl="srgb-linear",Zl="linear",Mt="srgb",Ac=7680,w1=519,T1=512,A1=513,R1=514,om=515,C1=516,P1=517,lm=518,cm=519,L1=35044,pd="300 es",Ri=2e3,_o=2001;function D1(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function vo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function N1(){const r=vo("canvas");return r.style.display="block",r}const md={};function gd(...r){const e="THREE."+r.shift();console.log(e,...r)}function um(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ke(...r){r=um(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function _t(...r){r=um(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function Dl(...r){const e=r.join(" ");e in md||(md[e]=!0,Ke(...r))}function I1(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const U1={[Ru]:Ru,[Pu]:Nu,[Lu]:Lu,[po]:Du,[Cu]:Cu,[Nu]:Pu,[Iu]:Iu,[Du]:po};class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rc=Math.PI/180,ph=180/Math.PI;function ga(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function lt(r,e,t){return Math.max(e,Math.min(t,r))}function O1(r,e){return(r%e+e)%e}function Cc(r,e,t){return(1-t)*r+t*e}function F1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function af(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B1(r,e){if(e.constructor===Float32Array)return r;const t=af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function z1(r,e){if(e.constructor===Float32Array)return r;const t=af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const _f=class _f{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_f.prototype.isVector2=!0;let Te=_f;class _a{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[a+0],h=s[a+1],m=s[a+2],_=s[a+3];if(d!==_||l!==f||c!==h||u!==m){let p=l*f+c*h+u*m+d*_;p<0&&(f=-f,h=-h,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){const y=Math.acos(p),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+f*o,c=c*g+h*o,u=u*g+m*o,d=d*g+_*o}else{l=l*g+f*o,c=c*g+h*o,u=u*g+m*o,d=d*g+_*o;const y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[t]=o*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-o*h,e[t+2]=c*m+u*h+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),f=l(n/2),h=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-i)*h}else if(n>o&&n>d){const h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(s+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-o);this._w=(a-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vf=class vf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vf.prototype.isVector3=!0;let H=vf;const Pc=new H,_d=new _a,xf=class xf{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],_=i[0],p=i[3],g=i[6],y=i[1],M=i[4],x=i[7],E=i[2],b=i[5],v=i[8];return s[0]=a*_+o*y+l*E,s[3]=a*p+o*M+l*b,s[6]=a*g+o*x+l*v,s[1]=c*_+u*y+d*E,s[4]=c*p+u*M+d*b,s[7]=c*g+u*x+d*v,s[2]=f*_+h*y+m*E,s[5]=f*p+h*M+m*b,s[8]=f*g+h*x+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,m=t*d+n*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Dl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return Dl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return Dl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xf.prototype.isMatrix3=!0;let Je=xf;const Lc=new Je,vd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k1(){const r={enabled:!0,workingColorSpace:Kl,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=na(i.r),i.g=na(i.g),i.b=na(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===nr?Zl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Kl]:{primaries:e,whitePoint:n,transfer:Zl,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:vd,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),r}const ft=k1();function cr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function na(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Cs;class H1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=vo("canvas")),Cs.width=e.width,Cs.height=e.height;const i=Cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=cr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cr(t[n]/255)*255):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let G1=0;class of{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Dc(i[a].image)):s.push(Dc(i[a]))}else s=Dc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Dc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?H1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let V1=0;const Nc=new H;class dn extends bs{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,n=rr,i=rr,s=Bn,a=sr,o=Bi,l=ii,c=dn.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=ga(),this.name="",this.source=new of(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uu:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case Ou:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uu:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case Ou:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=jp;dn.DEFAULT_ANISOTROPY=1;const yf=class yf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(h+1)/2,E=(g+1)/2,b=(u+f)/4,v=(d+_)/4,S=(m+p)/4;return M>x&&M>E?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=b/n,s=v/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=S/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=S/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;let Ft=yf;class W1 extends bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new dn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new of(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends W1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hm extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class X1 extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ql=class Ql{constructor(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p)}set(e,t,n,i,s,a,o,l,c,u,d,f,h,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,h=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,m=c*u,_=c*d;t[0]=f+_*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-m,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,m=c*u,_=c*d;t[0]=f-_*o,t[4]=-a*d,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,h=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-f*d,t[8]=m*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*l,h=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=o*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q1,e,$1)}lookAt(e,t,n){const i=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vr.crossVectors(n,Yn),vr.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vr.crossVectors(n,Yn)),vr.normalize(),$o.crossVectors(Yn,vr),i[0]=vr.x,i[4]=$o.x,i[8]=Yn.x,i[1]=vr.y,i[5]=$o.y,i[9]=Yn.y,i[2]=vr.z,i[6]=$o.z,i[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],_=n[6],p=n[10],g=n[14],y=n[3],M=n[7],x=n[11],E=n[15],b=i[0],v=i[4],S=i[8],C=i[12],A=i[1],N=i[5],L=i[9],k=i[13],D=i[2],z=i[6],W=i[10],U=i[14],j=i[3],X=i[7],P=i[11],Q=i[15];return s[0]=a*b+o*A+l*D+c*j,s[4]=a*v+o*N+l*z+c*X,s[8]=a*S+o*L+l*W+c*P,s[12]=a*C+o*k+l*U+c*Q,s[1]=u*b+d*A+f*D+h*j,s[5]=u*v+d*N+f*z+h*X,s[9]=u*S+d*L+f*W+h*P,s[13]=u*C+d*k+f*U+h*Q,s[2]=m*b+_*A+p*D+g*j,s[6]=m*v+_*N+p*z+g*X,s[10]=m*S+_*L+p*W+g*P,s[14]=m*C+_*k+p*U+g*Q,s[3]=y*b+M*A+x*D+E*j,s[7]=y*v+M*N+x*z+E*X,s[11]=y*S+M*L+x*W+E*P,s[15]=y*C+M*k+x*U+E*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],_=e[7],p=e[11],g=e[15],y=l*h-c*f,M=o*h-c*d,x=o*f-l*d,E=a*h-c*u,b=a*f-l*u,v=a*d-o*u;return t*(_*y-p*M+g*x)-n*(m*y-p*E+g*b)+i*(m*M-_*E+g*v)-s*(m*x-_*b+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],_=e[13],p=e[14],g=e[15],y=t*o-n*a,M=t*l-i*a,x=t*c-s*a,E=n*l-i*o,b=n*c-s*o,v=i*c-s*l,S=u*_-d*m,C=u*p-f*m,A=u*g-h*m,N=d*p-f*_,L=d*g-h*_,k=f*g-h*p,D=y*k-M*L+x*N+E*A-b*C+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return e[0]=(o*k-l*L+c*N)*z,e[1]=(i*L-n*k-s*N)*z,e[2]=(_*v-p*b+g*E)*z,e[3]=(f*b-d*v-h*E)*z,e[4]=(l*A-a*k-c*C)*z,e[5]=(t*k-i*A+s*C)*z,e[6]=(p*x-m*v-g*M)*z,e[7]=(u*v-f*x+h*M)*z,e[8]=(a*L-o*A+c*S)*z,e[9]=(n*A-t*L-s*S)*z,e[10]=(m*b-_*x+g*y)*z,e[11]=(d*x-u*b-h*y)*z,e[12]=(o*C-a*N-l*S)*z,e[13]=(t*N-n*C+i*S)*z,e[14]=(_*M-m*E-p*y)*z,e[15]=(u*E-d*M+f*y)*z,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,m=s*d,_=a*u,p=a*d,g=o*d,y=l*c,M=l*u,x=l*d,E=n.x,b=n.y,v=n.z;return i[0]=(1-(_+g))*E,i[1]=(h+x)*E,i[2]=(m-M)*E,i[3]=0,i[4]=(h-x)*b,i[5]=(1-(f+g))*b,i[6]=(p+y)*b,i[7]=0,i[8]=(m+M)*v,i[9]=(p-y)*v,i[10]=(1-(f+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(i[0],i[1],i[2]).length();const o=Ps.set(i[4],i[5],i[6]).length(),l=Ps.set(i[8],i[9],i[10]).length();s<0&&(a=-a),yi.copy(this);const c=1/a,u=1/o,d=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===Ri)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===_o)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===Ri)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===_o)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ql.prototype.isMatrix4=!0;let Dt=Ql;const Ps=new H,yi=new Dt,q1=new H(0,0,0),$1=new H(1,1,1),vr=new H,$o=new H,Yn=new H,yd=new Dt,Sd=new _a;class Wr{constructor(e=0,t=0,n=0,i=Wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wr.DEFAULT_ORDER="XYZ";class fm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y1=0;const Md=new H,Ls=new _a,$i=new Dt,Yo=new H,Ea=new H,K1=new H,Z1=new _a,bd=new H(1,0,0),Ed=new H(0,1,0),wd=new H(0,0,1),Td={type:"added"},J1={type:"removed"},Ds={type:"childadded",child:null},Ic={type:"childremoved",child:null};class En extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new H,t=new Wr,n=new _a,i=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Je}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Ea,Yo,this.up):$i.lookAt(Yo,Ea,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix($i),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J1),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,K1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Z1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}En.DEFAULT_UP=new H(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ba extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q1={type:"move"};class Uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ba;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Oc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=O1(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Oc(a,s,e+1/3),this.g=Oc(a,s,e),this.b=Oc(a,s,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=jn){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const n=dm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return ft.workingToColorSpace(vn.copy(this),e),Math.round(lt(vn.r*255,0,255))*65536+Math.round(lt(vn.g*255,0,255))*256+Math.round(lt(vn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(vn.copy(this),t);const n=vn.r,i=vn.g,s=vn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=jn){ft.workingToColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,i=vn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Ko);const n=Cc(xr.h,Ko.h,t),i=Cc(xr.s,Ko.s,t),s=Cc(xr.l,Ko.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new mt;mt.NAMES=dm;class j1 extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new H,Yi=new H,Fc=new H,Ki=new H,Ns=new H,Is=new H,Ad=new H,Bc=new H,zc=new H,kc=new H,Hc=new Ft,Gc=new Ft,Vc=new Ft;class Ai{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Si.subVectors(e,t),i.cross(Si);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Si.subVectors(i,t),Yi.subVectors(n,t),Fc.subVectors(e,t);const a=Si.dot(Si),o=Si.dot(Yi),l=Si.dot(Fc),c=Yi.dot(Yi),u=Yi.dot(Fc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Hc,s.x),a.addScaledVector(Gc,s.y),a.addScaledVector(Vc,s.z),a}static isFrontFacing(e,t,n,i){return Si.subVectors(n,t),Yi.subVectors(e,t),Si.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Si.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Ns.subVectors(i,n),Is.subVectors(s,n),Bc.subVectors(e,n);const l=Ns.dot(Bc),c=Is.dot(Bc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,i);const u=Ns.dot(zc),d=Is.dot(zc);if(u>=0&&d<=u)return t.copy(i);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ns,a);kc.subVectors(e,s);const h=Ns.dot(kc),m=Is.dot(kc);if(m>=0&&h<=m)return t.copy(s);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Is,o);const p=u*m-h*d;if(p<=0&&d-u>=0&&h-m>=0)return Ad.subVectors(s,i),o=(d-u)/(d-u+(h-m)),t.copy(i).addScaledVector(Ad,o);const g=1/(p+_+f);return a=_*g,o=f*g,t.copy(n).addScaledVector(Ns,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class To{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),Jo.subVectors(this.max,wa),Us.subVectors(e.a,wa),Os.subVectors(e.b,wa),Fs.subVectors(e.c,wa),yr.subVectors(Os,Us),Sr.subVectors(Fs,Os),Jr.subVectors(Us,Fs);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-Jr.z,Jr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,Jr.z,0,-Jr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-Jr.y,Jr.x,0];return!Wc(t,Us,Os,Fs,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Us,Os,Fs,Jo))?!1:(Qo.crossVectors(yr,Sr),t=[Qo.x,Qo.y,Qo.z],Wc(t,Us,Os,Fs,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new H,new H,new H,new H,new H,new H,new H,new H],Mi=new H,Zo=new To,Us=new H,Os=new H,Fs=new H,yr=new H,Sr=new H,Jr=new H,wa=new H,Jo=new H,Qo=new H,Qr=new H;function Wc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Qr.fromArray(r,s);const o=i.x*Math.abs(Qr.x)+i.y*Math.abs(Qr.y)+i.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=n.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const $t=new H,jo=new Te;let ev=0;class ps extends bs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ev++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=L1,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?af(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):B1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):z1(e,this.array)}}class pm extends ps{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mm extends ps{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Wn extends ps{constructor(e,t,n){super(new Float32Array(e),t,n)}}const tv=new To,Ta=new H,Xc=new H;class lf{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);const t=Ta.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ta,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Xc)),this.expandByPoint(Ta.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nv=0;const fi=new Dt,qc=new En,Bs=new H,Kn=new To,Aa=new To,sn=new H;class dr extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D1(e)?mm:pm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wn(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Kn.min,Aa.min),Kn.expandByPoint(sn),sn.addVectors(Kn.max,Aa.max),Kn.expandByPoint(sn)):(Kn.expandByPoint(Aa.min),Kn.expandByPoint(Aa.max))}Kn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(e,c),sn.add(Bs)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ps(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,l[C]=new H;const u=new H,d=new H,f=new H,h=new Te,m=new Te,_=new Te,p=new H,g=new H;function y(C,A,N){c[C]=c[A]=c[N]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,N),h.fromBufferAttribute(s,C),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,N),d.sub(u),f.sub(u),m.sub(h),_.sub(h);const L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(L),o[C].add(p),o[A].add(p),o[N].add(p),l[C].add(g),l[A].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,A=M.length;C<A;++C){const N=M[C],L=N.start,k=N.count;for(let D=L,z=L+k;D<z;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const x=new H,E=new H,b=new H,v=new H;function S(C){b.fromBufferAttribute(i,C),v.copy(b);const A=o[C];x.copy(A),x.sub(b.multiplyScalar(b.dot(A))).normalize(),E.crossVectors(v,A);const L=E.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ps(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,d=new H;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[h++]}return new ps(f,u,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dr,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new H,iv=new H,rv=new Je;class Ar{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=$c.subVectors(n,t).cross(iv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta($c),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rv.getNormalMatrix(e),i=this.coplanarPoint($c).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let sv=0;class Ao extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=ja,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wp,this.blendDst=Xp,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ar().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ji=new H,Yc=new H,el=new H,tl=new H;class av{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yc.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Yc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),u=Math.abs(1-a*a);let d,f,h,m;if(u>0)if(d=a*l-o,f=a*o-l,m=s*u,d>=0)if(f>=-m)if(f<=m){const _=1/u;d*=_,f*=_,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Yc).addScaledVector(el,f),h}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,x=Math.abs(l),E=Math.abs(c),b=Math.abs(u);let v,S,C,A,N,L,k,D,z,W,U,j;if(x>=E&&x>=b?(C=l,L=d,z=m,j=g,l>=0?(v=c,S=u,A=f,N=h,k=_,D=p,W=y,U=M):(v=u,S=c,A=h,N=f,k=p,D=_,W=M,U=y)):E>=b?(C=c,L=f,z=_,j=y,c>=0?(v=u,S=l,A=h,N=d,k=p,D=m,W=M,U=g):(v=l,S=u,A=d,N=h,k=m,D=p,W=g,U=M)):(C=u,L=h,z=p,j=M,u>=0?(v=l,S=c,A=d,N=f,k=m,D=_,W=g,U=y):(v=c,S=l,A=f,N=d,k=_,D=m,W=y,U=g)),C===0)return null;const X=v/C,P=S/C,Q=1/C,Se=A-X*L,Oe=N-P*L,Y=k-X*z,he=D-P*z,be=W-X*j,Ae=U-P*j,ge=be*he-Ae*Y,Ne=Se*Ae-Oe*be,pt=Y*Oe-he*Se;if(i){if(ge<0||Ne<0||pt<0)return null}else if((ge<0||Ne<0||pt<0)&&(ge>0||Ne>0||pt>0))return null;const Ie=ge+Ne+pt;if(Ie===0)return null;const We=Q*(ge*L+Ne*z+pt*j);return(Ie>0?We<0:We>0)?null:this.at(We/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ov extends Ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rd=new Dt,jr=new av,nl=new lf,Cd=new H,il=new H,rl=new H,sl=new H,Kc=new H,al=new H,Pd=new H,ol=new H;class Wi extends En{constructor(e=new dr,t=new ov){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){al.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Kc.fromBufferAttribute(d,e),a?al.addScaledVector(Kc,u):al.addScaledVector(Kc.sub(t),u))}t.add(al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(nl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(nl,Cd)===null||jr.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],y=Math.max(p.start,h.start),M=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=M;x<E;x+=3){const b=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);i=ll(this,g,e,n,c,u,d,b,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const y=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);i=ll(this,a,e,n,c,u,d,y,M,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=a[p.materialIndex],y=Math.max(p.start,h.start),M=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=M;x<E;x+=3){const b=x,v=x+1,S=x+2;i=ll(this,g,e,n,c,u,d,b,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const y=p,M=p+1,x=p+2;i=ll(this,a,e,n,c,u,d,y,M,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function lv(r,e,t,n,i,s,a,o){let l;if(e.side===Vn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===xs,o),l===null)return null;ol.copy(o),ol.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:r}}function ll(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,il),r.getVertexPosition(l,rl),r.getVertexPosition(c,sl);const u=lv(r,e,t,n,il,rl,sl,Pd);if(u){const d=new H;Ai.getBarycoord(Pd,il,rl,sl,d),i&&(u.uv=Ai.getInterpolatedAttribute(i,o,l,c,d,new Te)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,o,l,c,d,new Te)),a&&(u.normal=Ai.getInterpolatedAttribute(a,o,l,c,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new H,materialIndex:0};Ai.getNormal(il,rl,sl,f.normal),u.face=f,u.barycoord=d}return u}class cv extends dn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=hn,u=hn,d,f){super(null,a,o,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new lf,uv=new Te(.5,.5),cl=new H;class xo{constructor(e=new Ar,t=new Ar,n=new Ar,i=new Ar,s=new Ar,a=new Ar){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],m=s[8],_=s[9],p=s[10],g=s[11],y=s[12],M=s[13],x=s[14],E=s[15];if(i[0].setComponents(c-a,h-u,g-m,E-y).normalize(),i[1].setComponents(c+a,h+u,g+m,E+y).normalize(),i[2].setComponents(c+o,h+d,g+_,E+M).normalize(),i[3].setComponents(c-o,h-d,g-_,E-M).normalize(),n)i[4].setComponents(l,f,p,x).normalize(),i[5].setComponents(c-l,h-f,g-p,E-x).normalize();else if(i[4].setComponents(c-l,h-f,g-p,E-x).normalize(),t===Ri)i[5].setComponents(c+l,h+f,g+p,E+x).normalize();else if(t===_o)i[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=uv.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(cl.x=i.normal.x>0?e.max.x:e.min.x,cl.y=i.normal.y>0?e.max.y:e.min.y,cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ld=new Dt;class cf{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];Ld.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new xo),n[i].setFromProjectionMatrix(Ld,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new cf().copy(this)}}class gm extends dn{constructor(e=[],t=ha,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hv extends dn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends dn{constructor(e,t,n=Gi,i,s,a,o=hn,l=hn,c,u=Vr,d=1){if(u!==Vr&&u!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new of(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _m extends da{constructor(e,t=Gi,n=ha,i,s,a=hn,o=hn,l,c=Vr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vm extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ro extends dr{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Wn(c,3)),this.setAttribute("normal",new Wn(u,3)),this.setAttribute("uv",new Wn(d,2));function m(_,p,g,y,M,x,E,b,v,S,C){const A=x/v,N=E/S,L=x/2,k=E/2,D=b/2,z=v+1,W=S+1;let U=0,j=0;const X=new H;for(let P=0;P<W;P++){const Q=P*N-k;for(let Se=0;Se<z;Se++){const Oe=Se*A-L;X[_]=Oe*y,X[p]=Q*M,X[g]=D,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=b>0?1:-1,u.push(X.x,X.y,X.z),d.push(Se/v),d.push(1-P/S),U+=1}}for(let P=0;P<S;P++)for(let Q=0;Q<v;Q++){const Se=f+Q+z*P,Oe=f+Q+z*(P+1),Y=f+(Q+1)+z*(P+1),he=f+(Q+1)+z*P;l.push(Se,Oe,he),l.push(Oe,Y,he),j+=6}o.addGroup(h,j,C),h+=j,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class uf extends dr{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],d=[],f=[],h=[];let m=0;const _=[],p=n/2;let g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Wn(d,3)),this.setAttribute("normal",new Wn(f,3)),this.setAttribute("uv",new Wn(h,2));function y(){const x=new H,E=new H;let b=0;const v=(t-e)/n;for(let S=0;S<=s;S++){const C=[],A=S/s,N=A*(t-e)+e;for(let L=0;L<=i;L++){const k=L/i,D=k*l+o,z=Math.sin(D),W=Math.cos(D);E.x=N*z,E.y=-A*n+p,E.z=N*W,d.push(E.x,E.y,E.z),x.set(z,v,W).normalize(),f.push(x.x,x.y,x.z),h.push(k,1-A),C.push(m++)}_.push(C)}for(let S=0;S<i;S++)for(let C=0;C<s;C++){const A=_[C][S],N=_[C+1][S],L=_[C+1][S+1],k=_[C][S+1];(e>0||C!==0)&&(u.push(A,N,k),b+=3),(t>0||C!==s-1)&&(u.push(N,L,k),b+=3)}c.addGroup(g,b,0),g+=b}function M(x){const E=m,b=new Te,v=new H;let S=0;const C=x===!0?e:t,A=x===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,p*A,0),f.push(0,A,0),h.push(.5,.5),m++;const N=m;for(let L=0;L<=i;L++){const D=L/i*l+o,z=Math.cos(D),W=Math.sin(D);v.x=C*W,v.y=p*A,v.z=C*z,d.push(v.x,v.y,v.z),f.push(0,A,0),b.x=z*.5+.5,b.y=W*.5*A+.5,h.push(b.x,b.y),m++}for(let L=0;L<i;L++){const k=E+L,D=N+L;x===!0?u.push(D,D+1,k):u.push(D+1,D,k),S+=3}c.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const u=n[i],f=n[i+1]-u,h=(a-u)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Te:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,i=[],s=[],a=[],o=new H,l=new Dt;for(let h=0;h<=e;h++){const m=h/e;i[h]=this.getTangentAt(m,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(i[h-1],i[h]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(lt(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],h*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class hf extends Xi{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fv extends hf{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ff(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+d)+(l-o)/d;f*=u,h*=u,i(a,o,f,h)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const Dd=new H,Nd=new H,Zc=new ff,Jc=new ff,Qc=new ff;class dv extends Xi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new H){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%s]:(Nd.subVectors(i[0],i[1]).add(i[0]),c=Nd);const d=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?u=i[(o+2)%s]:(Dd.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Dd),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Zc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,_,p),Jc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,_,p),Qc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Jc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Qc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),Jc.calc(l),Qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new H().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Id(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function pv(r,e){const t=1-r;return t*t*e}function mv(r,e){return 2*(1-r)*r*e}function gv(r,e){return r*r*e}function eo(r,e,t,n){return pv(r,e)+mv(r,t)+gv(r,n)}function _v(r,e){const t=1-r;return t*t*t*e}function vv(r,e){const t=1-r;return 3*t*t*r*e}function xv(r,e){return 3*(1-r)*r*r*e}function yv(r,e){return r*r*r*e}function to(r,e,t,n,i){return _v(r,e)+vv(r,t)+xv(r,n)+yv(r,i)}class xm extends Xi{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(to(e,i.x,s.x,a.x,o.x),to(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sv extends Xi{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(to(e,i.x,s.x,a.x,o.x),to(e,i.y,s.y,a.y,o.y),to(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ym extends Xi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mv extends Xi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sm extends Xi{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(eo(e,i.x,s.x,a.x),eo(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bv extends Xi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(eo(e,i.x,s.x,a.x),eo(e,i.y,s.y,a.y),eo(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mm extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Id(o,l.x,c.x,u.x,d.x),Id(o,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Te().fromArray(i))}return this}}var mh=Object.freeze({__proto__:null,ArcCurve:fv,CatmullRomCurve3:dv,CubicBezierCurve:xm,CubicBezierCurve3:Sv,EllipseCurve:hf,LineCurve:ym,LineCurve3:Mv,QuadraticBezierCurve:Sm,QuadraticBezierCurve3:bv,SplineCurve:Mm});class Ev extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new mh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class gh extends Ev{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ym(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Sm(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new xm(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Mm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){const c=new hf(e,t,n,i,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bm extends gh{constructor(e){super(e),this.uuid=ga(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new gh().fromJSON(i))}return this}}function wv(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Em(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Pv(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let u=o,d=l;for(let f=t;f<i;f+=t){const h=r[f],m=r[f+1];h<o&&(o=h),m<l&&(l=m),h>u&&(u=h),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return yo(s,a,t,o,l,c,0),a}function Em(r,e,t,n,i){let s;if(i===Hv(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=Ud(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Ud(a/n|0,r[a],r[a+1],s);return s&&pa(s,s.next)&&(Mo(s),s=s.next),s}function Ss(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(pa(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yo(r,e,t,n,i,s,a){if(!r)return;!a&&s&&Uv(r,n,i,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?Av(r,n,i,s):Tv(r)){e.push(l.i,r.i,c.i),Mo(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Rv(Ss(r),e),yo(r,e,t,n,i,s,2)):a===2&&Cv(r,e,t,n,i,s):yo(Ss(r),e,t,n,i,s,1);break}}}function Tv(r){const e=r.prev,t=r,n=r.next;if(Bt(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(i,s,a),d=Math.min(o,l,c),f=Math.max(i,s,a),h=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&za(i,o,s,l,a,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Av(r,e,t,n){const i=r.prev,s=r,a=r.next;if(Bt(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,u=i.y,d=s.y,f=a.y,h=Math.min(o,l,c),m=Math.min(u,d,f),_=Math.max(o,l,c),p=Math.max(u,d,f),g=_h(h,m,e,t,n),y=_h(_,p,e,t,n);let M=r.prevZ,x=r.nextZ;for(;M&&M.z>=g&&x&&x.z<=y;){if(M.x>=h&&M.x<=_&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&za(o,u,l,d,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=h&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&za(o,u,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=h&&M.x<=_&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&za(o,u,l,d,c,f,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=_&&x.y>=m&&x.y<=p&&x!==i&&x!==a&&za(o,u,l,d,c,f,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rv(r,e){let t=r;do{const n=t.prev,i=t.next.next;!pa(n,i)&&Tm(n,t,t.next,i)&&So(n,i)&&So(i,n)&&(e.push(n.i,t.i,i.i),Mo(t),Mo(t.next),t=r=i),t=t.next}while(t!==r);return Ss(t)}function Cv(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bv(a,o)){let l=Am(a,o);a=Ss(a,a.next),l=Ss(l,l.next),yo(a,e,t,n,i,s,0),yo(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Pv(r,e,t,n){const i=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=Em(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Fv(c))}i.sort(Lv);for(let s=0;s<i.length;s++)t=Dv(i[s],t);return t}function Lv(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Dv(r,e){const t=Nv(r,e);if(!t)return e;const n=Am(t,r);return Ss(n,n.next),Ss(t,t.next)}function Nv(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,a;if(pa(r,t))return t;do{if(pa(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wm(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);So(t,r)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Iv(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Iv(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function Uv(r,e,t,n){let i=r;do i.z===0&&(i.z=_h(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Ov(i)}function Ov(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function _h(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Fv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function wm(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function za(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&wm(r,e,t,n,i,s,a,o)}function Bv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!zv(r,e)&&(So(r,e)&&So(e,r)&&kv(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||pa(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function pa(r,e){return r.x===e.x&&r.y===e.y}function Tm(r,e,t,n){const i=hl(Bt(r,e,t)),s=hl(Bt(r,e,n)),a=hl(Bt(t,n,r)),o=hl(Bt(t,n,e));return!!(i!==s&&a!==o||i===0&&ul(r,t,e)||s===0&&ul(r,n,e)||a===0&&ul(t,r,n)||o===0&&ul(t,e,n))}function ul(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function hl(r){return r>0?1:r<0?-1:0}function zv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Tm(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function So(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function kv(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Am(r,e){const t=vh(r.i,r.x,r.y),n=vh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ud(r,e,t,n){const i=vh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function vh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hv(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class Gv{static triangulate(e,t,n=2){return wv(e,t,n)}}class ar{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return ar.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Od(e),Fd(n,e);let a=e.length;t.forEach(Od);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Fd(n,t[l]);const o=Gv.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Od(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Fd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class df extends dr{constructor(e=new bm([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Wn(i,3)),this.setAttribute("uv",new Wn(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Vv;let M,x=!1,E,b,v,S;if(g){M=g.getSpacedPoints(u),x=!0,f=!1;const J=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,J),b=new H,v=new H,S=new H}f||(p=0,h=0,m=0,_=0);const C=o.extractPoints(c);let A=C.shape;const N=C.holes;if(!ar.isClockWise(A)){A=A.reverse();for(let J=0,le=N.length;J<le;J++){const ce=N[J];ar.isClockWise(ce)&&(N[J]=ce.reverse())}}function k(J){const ce=10000000000000001e-36;let B=J[0];for(let de=1;de<=J.length;de++){const Xe=de%J.length,Ue=J[Xe],Ge=Ue.x-B.x,Ze=Ue.y-B.y,et=Ge*Ge+Ze*Ze,F=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(B.x),Math.abs(B.y)),it=ce*F*F;if(et<=it){J.splice(Xe,1),de--;continue}B=Ue}}k(A),N.forEach(k);const D=N.length,z=A;for(let J=0;J<D;J++){const le=N[J];A=A.concat(le)}function W(J,le,ce){return le||_t("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(le,ce)}const U=A.length;function j(J,le,ce){let B,de,Xe;const Ue=J.x-le.x,Ge=J.y-le.y,Ze=ce.x-J.x,et=ce.y-J.y,F=Ue*Ue+Ge*Ge,it=Ue*et-Ge*Ze;if(Math.abs(it)>Number.EPSILON){const Ye=Math.sqrt(F),$e=Math.sqrt(Ze*Ze+et*et),pe=le.x-Ge/Ye,ht=le.y+Ue/Ye,ze=ce.x-et/$e,qe=ce.y+Ze/$e,R=((ze-pe)*et-(qe-ht)*Ze)/(Ue*et-Ge*Ze);B=pe+Ue*R-J.x,de=ht+Ge*R-J.y;const w=B*B+de*de;if(w<=2)return new Te(B,de);Xe=Math.sqrt(w/2)}else{let Ye=!1;Ue>Number.EPSILON?Ze>Number.EPSILON&&(Ye=!0):Ue<-Number.EPSILON?Ze<-Number.EPSILON&&(Ye=!0):Math.sign(Ge)===Math.sign(et)&&(Ye=!0),Ye?(B=-Ge,de=Ue,Xe=Math.sqrt(F)):(B=Ue,de=Ge,Xe=Math.sqrt(F/2))}return new Te(B/Xe,de/Xe)}const X=[];for(let J=0,le=z.length,ce=le-1,B=J+1;J<le;J++,ce++,B++)ce===le&&(ce=0),B===le&&(B=0),X[J]=j(z[J],z[ce],z[B]);const P=[];let Q,Se=X.concat();for(let J=0,le=D;J<le;J++){const ce=N[J];Q=[];for(let B=0,de=ce.length,Xe=de-1,Ue=B+1;B<de;B++,Xe++,Ue++)Xe===de&&(Xe=0),Ue===de&&(Ue=0),Q[B]=j(ce[B],ce[Xe],ce[Ue]);P.push(Q),Se=Se.concat(Q)}let Oe;if(p===0)Oe=ar.triangulateShape(z,N);else{const J=[],le=[];for(let ce=0;ce<p;ce++){const B=ce/p,de=h*Math.cos(B*Math.PI/2),Xe=m*Math.sin(B*Math.PI/2)+_;for(let Ue=0,Ge=z.length;Ue<Ge;Ue++){const Ze=W(z[Ue],X[Ue],Xe);Ne(Ze.x,Ze.y,-de),B===0&&J.push(Ze)}for(let Ue=0,Ge=D;Ue<Ge;Ue++){const Ze=N[Ue];Q=P[Ue];const et=[];for(let F=0,it=Ze.length;F<it;F++){const Ye=W(Ze[F],Q[F],Xe);Ne(Ye.x,Ye.y,-de),B===0&&et.push(Ye)}B===0&&le.push(et)}}Oe=ar.triangulateShape(J,le)}const Y=Oe.length,he=m+_;for(let J=0;J<U;J++){const le=f?W(A[J],Se[J],he):A[J];x?(v.copy(E.normals[0]).multiplyScalar(le.x),b.copy(E.binormals[0]).multiplyScalar(le.y),S.copy(M[0]).add(v).add(b),Ne(S.x,S.y,S.z)):Ne(le.x,le.y,0)}for(let J=1;J<=u;J++)for(let le=0;le<U;le++){const ce=f?W(A[le],Se[le],he):A[le];x?(v.copy(E.normals[J]).multiplyScalar(ce.x),b.copy(E.binormals[J]).multiplyScalar(ce.y),S.copy(M[J]).add(v).add(b),Ne(S.x,S.y,S.z)):Ne(ce.x,ce.y,d/u*J)}for(let J=p-1;J>=0;J--){const le=J/p,ce=h*Math.cos(le*Math.PI/2),B=m*Math.sin(le*Math.PI/2)+_;for(let de=0,Xe=z.length;de<Xe;de++){const Ue=W(z[de],X[de],B);Ne(Ue.x,Ue.y,d+ce)}for(let de=0,Xe=N.length;de<Xe;de++){const Ue=N[de];Q=P[de];for(let Ge=0,Ze=Ue.length;Ge<Ze;Ge++){const et=W(Ue[Ge],Q[Ge],B);x?Ne(et.x,et.y+M[u-1].y,M[u-1].x+ce):Ne(et.x,et.y,d+ce)}}}be(),Ae();function be(){const J=i.length/3;if(f){let le=0,ce=U*le;for(let B=0;B<Y;B++){const de=Oe[B];pt(de[2]+ce,de[1]+ce,de[0]+ce)}le=u+p*2,ce=U*le;for(let B=0;B<Y;B++){const de=Oe[B];pt(de[0]+ce,de[1]+ce,de[2]+ce)}}else{for(let le=0;le<Y;le++){const ce=Oe[le];pt(ce[2],ce[1],ce[0])}for(let le=0;le<Y;le++){const ce=Oe[le];pt(ce[0]+U*u,ce[1]+U*u,ce[2]+U*u)}}n.addGroup(J,i.length/3-J,0)}function Ae(){const J=i.length/3;let le=0;ge(z,le),le+=z.length;for(let ce=0,B=N.length;ce<B;ce++){const de=N[ce];ge(de,le),le+=de.length}n.addGroup(J,i.length/3-J,1)}function ge(J,le){let ce=J.length;for(;--ce>=0;){const B=ce;let de=ce-1;de<0&&(de=J.length-1);for(let Xe=0,Ue=u+p*2;Xe<Ue;Xe++){const Ge=U*Xe,Ze=U*(Xe+1),et=le+B+Ge,F=le+de+Ge,it=le+de+Ze,Ye=le+B+Ze;Ie(et,F,it,Ye)}}}function Ne(J,le,ce){l.push(J),l.push(le),l.push(ce)}function pt(J,le,ce){We(J),We(le),We(ce);const B=i.length/3,de=y.generateTopUV(n,i,B-3,B-2,B-1);De(de[0]),De(de[1]),De(de[2])}function Ie(J,le,ce,B){We(J),We(le),We(B),We(le),We(ce),We(B);const de=i.length/3,Xe=y.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);De(Xe[0]),De(Xe[1]),De(Xe[3]),De(Xe[1]),De(Xe[2]),De(Xe[3])}function We(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function De(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wv(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new mh[i.type]().fromJSON(i)),new df(n,e.options)}}const Vv={generateTopUV:function(r,e,t,n,i){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(s,a),new Te(o,l),new Te(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],h=e[i*3+1],m=e[i*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(f,1-m),new Te(_,1-g)]:[new Te(o,1-l),new Te(u,1-d),new Te(h,1-m),new Te(p,1-g)]}};function Wv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Co extends dr{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,f=t/l,h=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const y=g*f-a;for(let M=0;M<c;M++){const x=M*d-s;m.push(x,-y,0),_.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const M=y+c*g,x=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;h.push(M,x,b),h.push(x,E,b)}this.setIndex(h),this.setAttribute("position",new Wn(m,3)),this.setAttribute("normal",new Wn(_,3)),this.setAttribute("uv",new Wn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.widthSegments,e.heightSegments)}}function ma(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(Bd(i))i.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bd(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Rn(r){const e={};for(let t=0;t<r.length;t++){const n=ma(r[t]);for(const i in n)e[i]=n[i]}return e}function Bd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Xv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Rm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const qv={clone:ma,merge:Rn};var $v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fr extends Ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$v,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=Xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Kv extends fr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zv extends Ao{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=Qh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jv extends Ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qv extends Ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jc={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(zd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!zd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function zd(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class jv{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&i.onStart!==void 0&&i.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ex=new jv;class pf{constructor(e){this.manager=e!==void 0?e:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}pf.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class tx extends pf{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=jc.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=zs.get(a);d===void 0&&(d=[],zs.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=vo("img");function l(){u(),t&&t(this);const d=zs.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}zs.delete(this),s.manager.itemEnd(e)}function c(d){u(),i&&i(d),jc.remove(`image:${e}`);const f=zs.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onError&&m.onError(d)}zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jc.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class nx extends pf{constructor(e){super(e)}load(e,t,n,i){const s=new dn,a=new tx(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Cm extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const eu=new Dt,kd=new H,Hd=new H;class ix{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===_o||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const fl=new H,dl=new _a,Ci=new H;class Pm extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fl,dl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new H,Gd=new Te,Vd=new Te;class Ti extends Pm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ph*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ph*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lm extends Pm{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rx extends ix{constructor(){super(new Lm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sx extends Cm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new rx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ax extends Cm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ks=-90,Hs=1;class xh extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ti(ks,Hs,e,t);i.layers=this.layers,this.add(i);const s=new Ti(ks,Hs,e,t);s.layers=this.layers,this.add(s);const a=new Ti(ks,Hs,e,t);a.layers=this.layers,this.add(a);const o=new Ti(ks,Hs,e,t);o.layers=this.layers,this.add(o);const l=new Ti(ks,Hs,e,t);l.layers=this.layers,this.add(l);const c=new Ti(ks,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ox extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Wd(r,e,t,n){const i=lx(n);switch(t){case rm:return r*e;case am:return r*e/i.components*i.byteLength;case nf:return r*e/i.components*i.byteLength;case ys:return r*e*2/i.components*i.byteLength;case rf:return r*e*2/i.components*i.byteLength;case sm:return r*e*3/i.components*i.byteLength;case Bi:return r*e*4/i.components*i.byteLength;case sf:return r*e*4/i.components*i.byteLength;case Rl:case Cl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bu:case ku:return Math.max(r,16)*Math.max(e,8)/4;case Fu:case zu:return Math.max(r,8)*Math.max(e,8)/2;case Hu:case Gu:case Wu:case Xu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vu:case $l:case qu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ju:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case oh:case lh:case ch:return Math.ceil(r/4)*Math.ceil(e/4)*16;case uh:case hh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Yl:case fh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(r){switch(r){case ii:case em:return{byteLength:1,components:1};case go:case tm:case Vi:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case Gi:case jh:case Fi:return{byteLength:4,components:1};case nm:case im:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jh}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dm(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function cx(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],_=d[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const _=d[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nx=`#define PI 3.141592653589793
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t3=`#ifdef USE_ENVMAP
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
#endif`,n3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a3=`PhysicalMaterial material;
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
#endif`,o3=`uniform sampler2D dfgLUT;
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
}`,l3=`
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
#endif`,c3=`#if defined( RE_IndirectDiffuse )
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
#endif`,u3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x3=`#if defined( USE_POINTS_UV )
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
#endif`,y3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b3=`#if defined( USE_MORPHCOLORS )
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
#endif`,E3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w3=`#ifdef USE_MORPHTARGETS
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
#endif`,T3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D3=`#ifdef USE_NORMALMAP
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
#endif`,N3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y3=`float getShadowMask() {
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
}`,K3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z3=`#ifdef USE_SKINNING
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
#endif`,J3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,j3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u2=`uniform sampler2D t2D;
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`uniform float backgroundBlurriness;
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`#include <common>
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
}`,g2=`#if DEPTH_PACKING == 3200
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
}`,_2=`#define DISTANCE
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
}`,v2=`#define DISTANCE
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
}`,x2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S2=`uniform float scale;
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
}`,M2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,w2=`#define LAMBERT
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
}`,T2=`#define LAMBERT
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
}`,A2=`#define MATCAP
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
}`,R2=`#define MATCAP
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
}`,C2=`#define NORMAL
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
}`,P2=`#define NORMAL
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
}`,L2=`#define PHONG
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
}`,D2=`#define PHONG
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
}`,N2=`#define STANDARD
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
}`,I2=`#define STANDARD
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
}`,U2=`#define TOON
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
}`,O2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,B2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,H2=`uniform float rotation;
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
}`,G2=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:ux,alphahash_pars_fragment:hx,alphamap_fragment:fx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:_x,batching_pars_vertex:vx,batching_vertex:xx,begin_vertex:yx,beginnormal_vertex:Sx,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Px,color_pars_vertex:Lx,color_vertex:Dx,common:Nx,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Ux,displacementmap_vertex:Ox,emissivemap_fragment:Fx,emissivemap_pars_fragment:Bx,colorspace_fragment:zx,colorspace_pars_fragment:kx,envmap_fragment:Hx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:t3,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:$x,fog_fragment:Yx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:jx,lights_pars_begin:e3,lights_toon_fragment:n3,lights_toon_pars_fragment:i3,lights_phong_fragment:r3,lights_phong_pars_fragment:s3,lights_physical_fragment:a3,lights_physical_pars_fragment:o3,lights_fragment_begin:l3,lights_fragment_maps:c3,lights_fragment_end:u3,lightprobes_pars_fragment:h3,logdepthbuf_fragment:f3,logdepthbuf_pars_fragment:d3,logdepthbuf_pars_vertex:p3,logdepthbuf_vertex:m3,map_fragment:g3,map_pars_fragment:_3,map_particle_fragment:v3,map_particle_pars_fragment:x3,metalnessmap_fragment:y3,metalnessmap_pars_fragment:S3,morphinstance_vertex:M3,morphcolor_vertex:b3,morphnormal_vertex:E3,morphtarget_pars_vertex:w3,morphtarget_vertex:T3,normal_fragment_begin:A3,normal_fragment_maps:R3,normal_pars_fragment:C3,normal_pars_vertex:P3,normal_vertex:L3,normalmap_pars_fragment:D3,clearcoat_normal_fragment_begin:N3,clearcoat_normal_fragment_maps:I3,clearcoat_pars_fragment:U3,iridescence_pars_fragment:O3,opaque_fragment:F3,packing:B3,premultiplied_alpha_fragment:z3,project_vertex:k3,dithering_fragment:H3,dithering_pars_fragment:G3,roughnessmap_fragment:V3,roughnessmap_pars_fragment:W3,shadowmap_pars_fragment:X3,shadowmap_pars_vertex:q3,shadowmap_vertex:$3,shadowmask_pars_fragment:Y3,skinbase_vertex:K3,skinning_pars_vertex:Z3,skinning_vertex:J3,skinnormal_vertex:Q3,specularmap_fragment:j3,specularmap_pars_fragment:e2,tonemapping_fragment:t2,tonemapping_pars_fragment:n2,transmission_fragment:i2,transmission_pars_fragment:r2,uv_pars_fragment:s2,uv_pars_vertex:a2,uv_vertex:o2,worldpos_vertex:l2,background_vert:c2,background_frag:u2,backgroundCube_vert:h2,backgroundCube_frag:f2,cube_vert:d2,cube_frag:p2,depth_vert:m2,depth_frag:g2,distance_vert:_2,distance_frag:v2,equirect_vert:x2,equirect_frag:y2,linedashed_vert:S2,linedashed_frag:M2,meshbasic_vert:b2,meshbasic_frag:E2,meshlambert_vert:w2,meshlambert_frag:T2,meshmatcap_vert:A2,meshmatcap_frag:R2,meshnormal_vert:C2,meshnormal_frag:P2,meshphong_vert:L2,meshphong_frag:D2,meshphysical_vert:N2,meshphysical_frag:I2,meshtoon_vert:U2,meshtoon_frag:O2,points_vert:F2,points_frag:B2,shadow_vert:z2,shadow_frag:k2,sprite_vert:H2,sprite_frag:G2},Re={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ni={basic:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Rn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Rn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new mt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Rn([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Rn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Rn([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Rn([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Rn([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Rn([Re.lights,Re.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ni.physical={uniforms:Rn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const pl={r:0,b:0,g:0},V2=new Dt,Nm=new Je;Nm.set(-1,0,0,0,1,0,0,0,1);function W2(r,e,t,n,i,s){const a=new mt(0);let o=i===!0?0:1,l,c,u=null,d=0,f=null;function h(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const x=y.backgroundBlurriness>0;M=e.get(M,x)}return M}function m(y){let M=!1;const x=h(y);x===null?p(a,o):x&&x.isColor&&(p(x,1),M=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(y,M){const x=h(M);x&&x.isCubeTexture?(c===void 0&&(c=new Wi(new Ro(1,1,1),new fr({name:"BackgroundCubeMaterial",uniforms:ma(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V2.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nm),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,(u!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wi(new Co(2,2),new fr({name:"BackgroundMaterial",uniforms:ma(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(pl,Rm(r)),t.buffers.color.setClear(pl.r,pl.g,pl.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:_,dispose:g}}function X2(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(N,L,k,D,z){let W=!1;const U=d(N,D,k,L);s!==U&&(s=U,c(s.object)),W=h(N,D,k,z),W&&m(N,D,k,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(N,L,k,D),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function d(N,L,k,D){const z=D.wireframe===!0;let W=n[L.id];W===void 0&&(W={},n[L.id]=W);const U=N.isInstancedMesh===!0?N.id:0;let j=W[U];j===void 0&&(j={},W[U]=j);let X=j[k.id];X===void 0&&(X={},j[k.id]=X);let P=X[z];return P===void 0&&(P=f(l()),X[z]=P),P}function f(N){const L=[],k=[],D=[];for(let z=0;z<t;z++)L[z]=0,k[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:D,object:N,attributes:{},index:null}}function h(N,L,k,D){const z=s.attributes,W=L.attributes;let U=0;const j=k.getAttributes();for(const X in j)if(j[X].location>=0){const Q=z[X];let Se=W[X];if(Se===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),Q===void 0||Q.attribute!==Se||Se&&Q.data!==Se.data)return!0;U++}return s.attributesNum!==U||s.index!==D}function m(N,L,k,D){const z={},W=L.attributes;let U=0;const j=k.getAttributes();for(const X in j)if(j[X].location>=0){let Q=W[X];Q===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));const Se={};Se.attribute=Q,Q&&Q.data&&(Se.data=Q.data),z[X]=Se,U++}s.attributes=z,s.attributesNum=U,s.index=D}function _(){const N=s.newAttributes;for(let L=0,k=N.length;L<k;L++)N[L]=0}function p(N){g(N,0)}function g(N,L){const k=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;k[N]=1,D[N]===0&&(r.enableVertexAttribArray(N),D[N]=1),z[N]!==L&&(r.vertexAttribDivisor(N,L),z[N]=L)}function y(){const N=s.newAttributes,L=s.enabledAttributes;for(let k=0,D=L.length;k<D;k++)L[k]!==N[k]&&(r.disableVertexAttribArray(k),L[k]=0)}function M(N,L,k,D,z,W,U){U===!0?r.vertexAttribIPointer(N,L,k,z,W):r.vertexAttribPointer(N,L,k,D,z,W)}function x(N,L,k,D){_();const z=D.attributes,W=k.getAttributes(),U=L.defaultAttributeValues;for(const j in W){const X=W[j];if(X.location>=0){let P=z[j];if(P===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){const Q=P.normalized,Se=P.itemSize,Oe=e.get(P);if(Oe===void 0)continue;const Y=Oe.buffer,he=Oe.type,be=Oe.bytesPerElement,Ae=he===r.INT||he===r.UNSIGNED_INT||P.gpuType===jh;if(P.isInterleavedBufferAttribute){const ge=P.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,pt=P.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ie=0;Ie<X.locationSize;Ie++)g(X.location+Ie,ge.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ie=0;Ie<X.locationSize;Ie++)p(X.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ie=0;Ie<X.locationSize;Ie++)M(X.location+Ie,Se/X.locationSize,he,Q,Ne*be,(pt+Se/X.locationSize*Ie)*be,Ae)}else{if(P.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge,P.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ge=0;ge<X.locationSize;ge++)p(X.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ge=0;ge<X.locationSize;ge++)M(X.location+ge,Se/X.locationSize,he,Q,Se*be,Se/X.locationSize*ge*be,Ae)}}else if(U!==void 0){const Q=U[j];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(X.location,Q);break;case 3:r.vertexAttrib3fv(X.location,Q);break;case 4:r.vertexAttrib4fv(X.location,Q);break;default:r.vertexAttrib1fv(X.location,Q)}}}}y()}function E(){C();for(const N in n){const L=n[N];for(const k in L){const D=L[k];for(const z in D){const W=D[z];for(const U in W)u(W[U].object),delete W[U];delete D[z]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;const L=n[N.id];for(const k in L){const D=L[k];for(const z in D){const W=D[z];for(const U in W)u(W[U].object),delete W[U];delete D[z]}}delete n[N.id]}function v(N){for(const L in n){const k=n[L];for(const D in k){const z=k[D];if(z[N.id]===void 0)continue;const W=z[N.id];for(const U in W)u(W[U].object),delete W[U];delete z[N.id]}}}function S(N){for(const L in n){const k=n[L],D=N.isInstancedMesh===!0?N.id:0,z=k[D];if(z!==void 0){for(const W in z){const U=z[W];for(const j in U)u(U[j].object),delete U[j];delete z[W]}delete k[D],Object.keys(k).length===0&&delete n[L]}}}function C(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function q2(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $2(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Bi&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Fi&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,maxSamples:E,samples:b}}function Y2(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Ar,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=r.get(d);if(!i||m===null||m.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,M=y*4;let x=g.clippingState||null;l.value=x,x=u(m,f,M,h);for(let E=0;E!==M;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,m){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=h+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,x=h;M!==_;++M,x+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class mf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ro(5,5,5),s=new fr({name:"CubemapFromEquirect",uniforms:ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:ta});s.uniforms.tEquirect.value=t;const a=new Wi(i,s),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Bn),new xh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Xd=256,K2=3,Z2=20,Im=256,Um=16,J2=3,Q2=new H,j2=new mt;class Jl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xh(1,10,null),this._boxMesh=new Wi(new Ro(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Q2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(j2));const p=new xh(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,F1(e))}_fromTexture(e,t){e.mapping===ha||e.mapping===mo?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=qd(e,!1,!1),n=Math.log2(e)-K2;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ha||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ey(),this._integrationMaterial=ty());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Um);for(let a=0;a<=n;a++){const o=Jl.lodToRoughness(a,n);if(a>n-J2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ny());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function qd(r,e,t){return new mf(r,{minFilter:sr,generateMipmaps:e,type:Vi,colorSpace:Kl,depthBuffer:t})}function Po(r,e,t){return new fr({name:r,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Vn,blending:ta,depthTest:!1,depthWrite:!1})}function ey(){return Po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function ty(){return Po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Um}},`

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
	`)}function ny(){return Po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z2}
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
	`)}function $d(){return Po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return Po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iy(r){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Ec||h===wc)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new mf(m.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Ec||h===wc,_=h===ha||h===mo;if(m||_){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Jl(r)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const y=f.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Jl(r)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Ec?f.mapping=ha:h===wc&&(f.mapping=mo),f}function l(f){let h=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function ry(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Dl("WebGLRenderer: "+n+" extension not supported."),i}}}function sy(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const y=_!==null?_.array.length:p.array.length/3-1,M=p.count>=65535?mm:pm,x=new M(Math.ceil(y/3)*6,1),E=x.array;if(_!==null){const v=_.array;g=_.version;for(let S=0,C=0;S<y;S+=3){const A=v[S+0],N=v[S+1],L=v[S+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=L,E[C++]=L,E[C++]=A}}else{g=p.version;for(let v=0,S=0;v<y;v+=3){const C=v+0,A=v+1,N=v+2;E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=N,E[S++]=N,E[S++]=C}}x.version=g;const b=s.get(m);b&&e.remove(b),s.set(m,x)}function f(m){const _=s.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return s.get(m)}function h(){for(const m in i){const _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function ay(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(r.drawElementsInstanced(n,f,s,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let _=0;for(let p=0;p<h;p++)_+=f[p];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function oy(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ly(r,e,t){const n=new WeakMap,i=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let A=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var h=A;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let E=o.attributes.position.count*x,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*b*4*d),S=new hm(v,E,b,d);S.type=Fi,S.needsUpdate=!0;const C=x*4;for(let N=0;N<d;N++){const L=g[N],k=y[N],D=M[N],z=E*b*4*N;for(let W=0;W<L.count;W++){const U=W*C;m===!0&&(i.fromBufferAttribute(L,W),v[z+U+0]=i.x,v[z+U+1]=i.y,v[z+U+2]=i.z,v[z+U+3]=0),_===!0&&(i.fromBufferAttribute(k,W),v[z+U+4]=i.x,v[z+U+5]=i.y,v[z+U+6]=i.z,v[z+U+7]=0),p===!0&&(i.fromBufferAttribute(D,W),v[z+U+8]=i.x,v[z+U+9]=i.y,v[z+U+10]=i.z,v[z+U+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:S,size:new Te(E,b)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function cy(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const uy={[qp]:"LINEAR_TONE_MAPPING",[$p]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[Kp]:"ACES_FILMIC_TONE_MAPPING",[Jp]:"AGX_TONE_MAPPING",[Qp]:"NEUTRAL_TONE_MAPPING",[Zp]:"CUSTOM_TONE_MAPPING"};function hy(r,e,t,n,i,s){const a=new ki(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new dr;u.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wn([0,2,0,0,2,0],2));const d=new Kv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wi(u,d),h=new Lm(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,y=null,M=[],x=!1;this.setSize=function(E,b){a.setSize(E,b),o!==null&&o.setSize(E,b),l!==null&&l.setSize(E,b);for(let v=0;v<M.length;v++){const S=M[v];S.setSize&&S.setSize(E,b)}},this.setEffects=function(E){M=E,x=M.length>0&&M[0].isRenderPass===!0;const b=a.width,v=a.height;M.length>0&&o===null&&(o=new ki(b,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new ki(b,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new da(b,v),s===!0&&(c.format=Ir,c.type=fa)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){const A=M[C];A.setSize&&A.setSize(b,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,b){if(p||E.toneMapping===lr&&M.length===0)return!1;if(y=b,b!==null){const v=b.width,S=b.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=lr,!0},this.hasRenderPass=function(){return x},this.end=function(E,b){E.toneMapping=g,p=!0;let v=a,S=o;for(let C=0;C<M.length;C++){const A=M[C];A.enabled!==!1&&(A.render(E,S,v,b),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,d.defines={},ft.getTransfer(m)===Mt&&(d.defines.SRGB_TRANSFER="");const C=uy[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(f,h),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Om=new dn,Fm=new da(1,1),Bm=new _m(1),zm=new hm,km=new X1,Hm=new gm,Kd=[],Zd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),jd=new Float32Array(4);function va(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Kd[i];if(s===void 0&&(s=new Float32Array(i),Kd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function tn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function nn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ic(r,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function fy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function dy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2fv(this.addr,e),nn(t,e)}}function py(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;r.uniform3fv(this.addr,e),nn(t,e)}}function my(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4fv(this.addr,e),nn(t,e)}}function gy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;jd.set(n),r.uniformMatrix2fv(this.addr,!1,jd),nn(t,n)}}function _y(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Qd.set(n),r.uniformMatrix3fv(this.addr,!1,Qd),nn(t,n)}}function vy(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Jd.set(n),r.uniformMatrix4fv(this.addr,!1,Jd),nn(t,n)}}function xy(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2iv(this.addr,e),nn(t,e)}}function Sy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3iv(this.addr,e),nn(t,e)}}function My(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4iv(this.addr,e),nn(t,e)}}function by(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ey(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;r.uniform2uiv(this.addr,e),nn(t,e)}}function wy(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;r.uniform3uiv(this.addr,e),nn(t,e)}}function Ty(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;r.uniform4uiv(this.addr,e),nn(t,e)}}function rc(r){return r.version===0&&(r.compareFunction=cm,r.needsUpdate=!0),r}function Ay(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=rc(Fm):s=Om,t.setTexture2D(e||s,i)}function Ry(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||km,i)}function Cy(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=rc(Bm):s=Hm,t.setTextureCube(e||s,i)}function Py(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zm,i)}function Ly(r){switch(r){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return _y;case 35676:return vy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return Sy;case 35669:case 35673:return My;case 5125:return by;case 36294:return Ey;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Py}}function Dy(r,e){r.uniform1fv(this.addr,e)}function Ny(r,e){const t=va(e,this.size,2);r.uniform2fv(this.addr,t)}function Iy(r,e){const t=va(e,this.size,3);r.uniform3fv(this.addr,t)}function Uy(r,e){const t=va(e,this.size,4);r.uniform4fv(this.addr,t)}function Oy(r,e){const t=va(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Fy(r,e){const t=va(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function By(r,e){const t=va(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zy(r,e){r.uniform1iv(this.addr,e)}function ky(r,e){r.uniform2iv(this.addr,e)}function Hy(r,e){r.uniform3iv(this.addr,e)}function Gy(r,e){r.uniform4iv(this.addr,e)}function Vy(r,e){r.uniform1uiv(this.addr,e)}function Wy(r,e){r.uniform2uiv(this.addr,e)}function Xy(r,e){r.uniform3uiv(this.addr,e)}function qy(r,e){r.uniform4uiv(this.addr,e)}function $y(r,e,t){const n=this.cache,i=e.length,s=ic(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=rc(Fm):a=Om;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Yy(r,e,t){const n=this.cache,i=e.length,s=ic(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||km,s[a])}function Ky(r,e,t){const n=this.cache,i=e.length,s=ic(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=rc(Bm):a=Hm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function Zy(r,e,t){const n=this.cache,i=e.length,s=ic(t,i);tn(n,s)||(r.uniform1iv(this.addr,s),nn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zm,s[a])}function Jy(r){switch(r){case 5126:return Dy;case 35664:return Ny;case 35665:return Iy;case 35666:return Uy;case 35674:return Oy;case 35675:return Fy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Zy}}class Qy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}}class jy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}}class eS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const tu=/(\w+)(\])?(\[|\.)?/g;function e0(r,e){r.seq.push(e),r.map[e.id]=e}function tS(r,e,t){const n=r.name,i=n.length;for(tu.lastIndex=0;;){const s=tu.exec(n),a=tu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){e0(t,c===void 0?new Qy(o,r,e):new jy(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new eS(o),e0(t,d)),t=d}}}class Nl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tS(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function t0(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const nS=37297;let iS=0;function rS(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const n0=new Je;function sS(r){ft._getMatrix(n0,ft.workingColorSpace,r);const e=`mat3( ${n0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(r)){case Zl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function i0(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+rS(r.getShaderSource(e),o)}else return s}function aS(r,e){const t=sS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const oS={[qp]:"Linear",[$p]:"Reinhard",[Yp]:"Cineon",[Kp]:"ACESFilmic",[Jp]:"AgX",[Qp]:"Neutral",[Zp]:"Custom"};function lS(r,e){const t=oS[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ml=new H;function cS(){ft.getLuminanceCoefficients(ml);const r=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function hS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ka(r){return r!==""}function r0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(r){return r.replace(dS,pS)}function pS(r,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}const mS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(r){return r.replace(mS,gS)}function gS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function o0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const _S={[Al]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function vS(r){return _S[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xS={[mo]:"ENVMAP_MODE_REFRACTION"};function yS(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":xS[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const SS={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[y1]:"ENVMAP_BLENDING_MIX",[S1]:"ENVMAP_BLENDING_ADD"};function MS(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":SS[r.combine]||"ENVMAP_BLENDING_NONE"}function bS(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=vS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yS(t),d=MS(t),f=uS(t),h=hS(s),m=i.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ka).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(_=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[o0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?tt.tonemapping_pars_fragment:"",t.toneMapping!==lr?lS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,aS("linearToOutputTexel",t.outputColorSpace),cS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),a=yh(a),a=r0(a,t),a=s0(a,t),o=yh(o),o=r0(o,t),o=s0(o,t),a=a0(a),o=a0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=g+_+a,M=g+p+o,x=t0(i,i.VERTEX_SHADER,y),E=t0(i,i.FRAGMENT_SHADER,M);i.attachShader(m,x),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(A){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(m)||"",L=i.getShaderInfoLog(x)||"",k=i.getShaderInfoLog(E)||"",D=N.trim(),z=L.trim(),W=k.trim();let U=!0,j=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,x,E);else{const X=i0(i,x,"vertex"),P=i0(i,E,"fragment");_t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+X+`
`+P)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(z===""||W==="")&&(j=!1);j&&(A.diagnostics={runnable:U,programLog:D,vertexShader:{log:z,prefix:_},fragmentShader:{log:W,prefix:p}})}i.deleteShader(x),i.deleteShader(E),v=new Nl(i,m),S=fS(i,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(m,nS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=E,this}let ES=0;class wS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new TS(e),t.set(e,n)),n}}class TS{constructor(e){this.id=ES++,this.code=e,this.usedTimes=0}}function AS(r){return r===ys||r===$l||r===Yl}function RS(r,e,t,n,i,s){const a=new fm,o=new wS,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,C,A,N,L){const k=A.fog,D=N.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||z,W),j=f[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Q=P!==void 0?P.length:0;let Se=0;D.morphAttributes.position!==void 0&&(Se=1),D.morphAttributes.normal!==void 0&&(Se=2),D.morphAttributes.color!==void 0&&(Se=3);let Oe,Y,he,be;if(j){const ie=Ni[j];Oe=ie.vertexShader,Y=ie.fragmentShader}else{Oe=v.vertexShader,Y=v.fragmentShader;const ie=o.getVertexShaderStage(v),Ce=o.getFragmentShaderStage(v);o.update(v,ie,Ce),he=ie.id,be=Ce.id}const Ae=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,Ie=!!v.map,We=!!v.matcap,De=!!U,J=De&&U.isPMREMTexture===!0,le=!!v.aoMap,ce=!!v.lightMap,B=!!v.bumpMap&&v.wireframe===!1,de=!!v.normalMap,Xe=!!v.displacementMap,Ue=!!v.emissiveMap,Ge=!!v.metalnessMap,Ze=!!v.roughnessMap,et=v.anisotropy>0,F=v.clearcoat>0,it=v.diffuseRoughness>0,Ye=v.dispersion>0,$e=v.retroreflectivity>0,pe=v.iridescence>0,ht=v.sheen>0,ze=v.transmission>0,qe=et&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,V=F&&!!v.clearcoatRoughnessMap,ae=it&&!!v.diffuseRoughnessMap,re=pe&&!!v.iridescenceMap,me=pe&&!!v.iridescenceThicknessMap,ye=ht&&!!v.sheenColorMap,q=ht&&!!v.sheenRoughnessMap,te=!!v.specularMap,fe=!!v.specularColorMap,I=!!v.specularIntensityMap,ee=ze&&!!v.transmissionMap,Z=ze&&!!v.thicknessMap,_e=!!v.gradientMap,ue=!!v.alphaMap,ve=v.alphaTest>0,oe=!!v.alphaHash,xe=!!v.extensions;let se=lr;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=r.toneMapping);const ne=J?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Me={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Oe,fragmentShader:Y,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,outputColorSpace:Ae===null?r.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ie,matcap:We,envMap:De,envMapMode:De&&U.mapping,envMapPMREM:J,envMapMaxLod:J?ne.length-1:null,envMapSize:J?ne[0].width:null,aoMap:le,lightMap:ce,bumpMap:B,normalMap:de,displacementMap:Xe,emissiveMap:Ue,normalMapObjectSpace:de&&v.normalMapType===E1,normalMapTangentSpace:de&&v.normalMapType===dh,packedNormalMap:de&&v.normalMapType===dh&&AS(v.normalMap.format),metalnessMap:Ge,roughnessMap:Ze,anisotropy:et,anisotropyMap:qe,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:it,diffuseRoughnessMap:ae,dispersion:Ye,retroreflection:$e,iridescence:pe,iridescenceMap:re,iridescenceThicknessMap:me,sheen:ht,sheenColorMap:ye,sheenRoughnessMap:q,specularMap:te,specularColorMap:fe,specularIntensityMap:I,transmission:ze,transmissionMap:ee,thicknessMap:Z,gradientMap:_e,opaque:v.transparent===!1&&v.blending===ja&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:ve,alphaHash:oe,combine:v.combine,mapUv:Ie&&h(v.map.channel),aoMapUv:le&&h(v.aoMap.channel),lightMapUv:ce&&h(v.lightMap.channel),bumpMapUv:B&&h(v.bumpMap.channel),normalMapUv:de&&h(v.normalMap.channel),displacementMapUv:Xe&&h(v.displacementMap.channel),emissiveMapUv:Ue&&h(v.emissiveMap.channel),metalnessMapUv:Ge&&h(v.metalnessMap.channel),roughnessMapUv:Ze&&h(v.roughnessMap.channel),anisotropyMapUv:qe&&h(v.anisotropyMap.channel),clearcoatMapUv:R&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&h(v.sheenRoughnessMap.channel),specularMapUv:te&&h(v.specularMap.channel),specularColorMapUv:fe&&h(v.specularColorMap.channel),specularIntensityMapUv:I&&h(v.specularIntensityMap.channel),transmissionMapUv:ee&&h(v.transmissionMap.channel),thicknessMapUv:Z&&h(v.thicknessMap.channel),alphaMapUv:ue&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||et),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ie||ue),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ie&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tr,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&v.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v),S.push(r.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const S=f[v.type];let C;if(S){const A=Ni[S];C=qv.clone(A.uniforms)}else C=v.uniforms;return C}function M(v,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new bS(r,S,v,i),c.push(C),u.set(S,C)),C}function x(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:b}}function CS(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function PS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function l0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function c0(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,_,p,g){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},r[e]=y):(y.id=f.id,y.object=f,y.geometry=h,y.material=m,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=g),e++,y}function l(f,h,m,_,p,g,y){y.reversedDepth===!0&&(p=-p);const M=o(f,h,m,_,p,g);m.transmission>0?n.push(M):m.transparent===!0?i.push(M):t.push(M)}function c(f,h,m,_,p,g){const y=o(f,h,m,_,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function u(f,h){t.length>1&&t.sort(f||PS),n.length>1&&n.sort(h||l0),i.length>1&&i.sort(h||l0)}function d(){for(let f=e,h=r.length;f<h;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function LS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new c0,r.set(n,[a])):i>=s.length?(a=new c0,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function DS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new mt};break;case"SpotLight":t={position:new H,direction:new H,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[e.id]=t,t}}}function NS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let IS=0;function US(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function OS(r){const e=new DS,t=NS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const i=new H,s=new Dt,a=new Dt;function o(c){let u=0,d=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let h=0,m=0,_=0,p=0,g=0,y=0,M=0,x=0,E=0,b=0,v=0,S=0,C=0,A=0;c.sort(US);for(let L=0,k=c.length;L<k;L++){const D=c[L],z=D.color,W=D.intensity,U=D.distance;let j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*W,d+=z.g*W,f+=z.b*W;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],W);A++}else if(D.isSunLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=j;const Se=P.getViewportCount();for(let Oe=0;Oe<Se;Oe++)n.sunShadowMatrix[_+Oe]=P.getMatrix(Oe),n.sunShadowCascade[_+Oe]=P._cascadeData[Oe];_+=Se,m++}n.sun[h]=X,h++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=X,p++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(z).multiplyScalar(W),X.distance=U,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[y]=X;const P=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,P.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=P.matrix,D.castShadow){const Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=j,v++}y++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(z).multiplyScalar(W),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=X,M++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const P=D.shadow,Q=t.get(D);Q.shadowIntensity=P.intensity,Q.shadowBias=P.bias,Q.shadowNormalBias=P.normalBias,Q.shadowRadius=P.radius,Q.shadowMapSize=P.mapSize,Q.shadowCameraNear=P.camera.near,Q.shadowCameraFar=P.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=X,g++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(W),X.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[x]=X,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.sunLength!==h||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==M||N.hemiLength!==x||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==b||N.numSpotShadows!==v||N.numSpotMaps!==S||N.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,N.sunLength=h,N.directionalLength=p,N.pointLength=g,N.spotLength=y,N.rectAreaLength=M,N.hemiLength=x,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=b,N.numSpotShadows=v,N.numSpotMaps=S,N.numLightProbes=A,n.version=IS++)}function l(c,u){let d=0,f=0,h=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const x=c[y];if(x.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),d++}else if(x.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),f++}else if(x.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(g),m++}else if(x.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function u0(r){const e=new OS(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function FS(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new u0(r),e.set(i,[o])):s>=a.length?(o=new u0(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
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
}`,kS=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],HS=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],h0=new Dt,Ra=new H,nu=new H;function GS(r,e,t){let n=new xo;const i=new Te,s=new Te,a=new Ft,o=new Jv,l=new Qv,c={},u=t.maxTextureSize,d={[xs]:Vn,[Vn]:xs,[tr]:tr},f=new fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:BS,fragmentShader:zS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new dr;m.setAttribute("position",new ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Wi(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let g=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===t1&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Al);const C=r.getRenderTarget(),A=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),L=r.state;L.setBlending(ta),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const k=g!==this.type;k&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=b.length;D<z;D++){const W=b[D],U=W.shadow;if(U===void 0){Ke("WebGLShadowMap:",W,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);const j=U.getFrameExtents();i.multiply(j),s.copy(U.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/j.x),i.x=s.x*j.x,U.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/j.y),i.y=s.y*j.y,U.mapSize.y=s.y));const X=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=X,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Fa){if(W.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ki(i.x,i.y,{format:ys,type:Vi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),U.map.texture.name=W.name+".shadowMap",U.map.depthTexture=new da(i.x,i.y,Fi),U.map.depthTexture.name=W.name+".shadowMapDepth",U.map.depthTexture.format=Vr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hn,U.map.depthTexture.magFilter=hn}else W.isPointLight?(U.map=new mf(i.x),U.map.depthTexture=new _m(i.x,Gi)):(U.map=new ki(i.x,i.y),U.map.depthTexture=new da(i.x,i.y,Gi)),U.map.depthTexture.name=W.name+".shadowMap",U.map.depthTexture.format=Vr,this.type===Al?(U.map.depthTexture.compareFunction=X?lm:om,U.map.depthTexture.minFilter=Bn,U.map.depthTexture.magFilter=Bn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=hn,U.map.depthTexture.magFilter=hn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);const P=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();W.isPointLight!==!0&&U.updateMatrices(W,S);const Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let Se=0;Se<P;Se++){const Oe=U.getCamera(Se);if(W.isPointLight){const Y=U.camera,he=U.matrix,be=W.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),Ra.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Ra),nu.copy(Y.position),nu.add(kS[Se]),Y.up.copy(HS[Se]),Y.lookAt(nu),Y.updateMatrixWorld(),he.makeTranslation(-Ra.x,-Ra.y,-Ra.z),h0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(h0,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,Se),r.clear();else{Se===0&&(r.setRenderTarget(U.map),r.clear());const Y=U.getViewport(Se);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),L.viewport(a)}n=U.getFrustum(Se),x(v,S,Oe,W,Q,this.type)}U.isPointLightShadow!==!0&&this.type===Fa&&y(U,S),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(C,A,N)};function y(b,v){const S=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new ki(i.x,i.y,{format:ys,type:Vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(v,null,S,f,_,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(v,null,S,h,_,null)}function M(b,v,S,C){let A=null;const N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=A.uuid,k=v.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let z=D[k];z===void 0&&(z=A.clone(),D[k]=z,v.addEventListener("dispose",E)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Fa?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const L=r.properties.get(A);L.light=S}return A}function x(b,v,S,C,A,N){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Fa)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const D=e.update(b),z=b.material;if(Array.isArray(z)){const W=D.groups;for(let U=0,j=W.length;U<j;U++){const X=W[U],P=z[X.materialIndex];if(P&&P.visible){const Q=M(b,P,C,N);b.onBeforeShadow(r,b,v,S,D,Q,X),r.renderBufferDirect(S,null,D,Q,b,X),b.onAfterShadow(r,b,v,S,D,Q,X)}}}else if(z.visible){const W=M(b,z,C,N);b.onBeforeShadow(r,b,v,S,D,W,null),r.renderBufferDirect(S,null,D,W,b,null),b.onAfterShadow(r,b,v,S,D,W,null)}}const k=b.children;for(let D=0,z=k.length;D<z;D++)x(k[D],v,S,C,A,N)}function E(b){b.target.removeEventListener("dispose",E);for(const S in c){const C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function VS(r,e){function t(){let I=!1;const ee=new Ft;let Z=null;const _e=new Ft(0,0,0,0);return{setMask:function(ue){Z!==ue&&!I&&(r.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){I=ue},setClear:function(ue,ve,oe,xe,se){se===!0&&(ue*=xe,ve*=xe,oe*=xe),ee.set(ue,ve,oe,xe),_e.equals(ee)===!1&&(r.clearColor(ue,ve,oe,xe),_e.copy(ee))},reset:function(){I=!1,Z=null,_e.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,Z=null,_e=null,ue=null;return{setReversed:function(ve){if(ee!==ve){const oe=e.get("EXT_clip_control");ve?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;const xe=ue;ue=null,this.setClear(xe)}},getReversed:function(){return ee},setTest:function(ve){ve?ge(r.DEPTH_TEST):Ne(r.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!I&&(r.depthMask(ve),Z=ve)},setFunc:function(ve){if(ee&&(ve=U1[ve]),_e!==ve){switch(ve){case Ru:r.depthFunc(r.NEVER);break;case Cu:r.depthFunc(r.ALWAYS);break;case Pu:r.depthFunc(r.LESS);break;case po:r.depthFunc(r.LEQUAL);break;case Lu:r.depthFunc(r.EQUAL);break;case Du:r.depthFunc(r.GEQUAL);break;case Nu:r.depthFunc(r.GREATER);break;case Iu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=ve}},setLocked:function(ve){I=ve},setClear:function(ve){ue!==ve&&(ue=ve,ee&&(ve=1-ve),r.clearDepth(ve))},reset:function(){I=!1,Z=null,_e=null,ue=null,ee=!1}}}function i(){let I=!1,ee=null,Z=null,_e=null,ue=null,ve=null,oe=null,xe=null,se=null;return{setTest:function(ne){I||(ne?ge(r.STENCIL_TEST):Ne(r.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!I&&(r.stencilMask(ne),ee=ne)},setFunc:function(ne,Me,ie){(Z!==ne||_e!==Me||ue!==ie)&&(r.stencilFunc(ne,Me,ie),Z=ne,_e=Me,ue=ie)},setOp:function(ne,Me,ie){(ve!==ne||oe!==Me||xe!==ie)&&(r.stencilOp(ne,Me,ie),ve=ne,oe=Me,xe=ie)},setLocked:function(ne){I=ne},setClear:function(ne){se!==ne&&(r.clearStencil(ne),se=ne)},reset:function(){I=!1,ee=null,Z=null,_e=null,ue=null,ve=null,oe=null,xe=null,se=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,m=[],_=null,p=!1,g=null,y=null,M=null,x=null,E=null,b=null,v=null,S=new mt(0,0,0),C=0,A=!1,N=null,L=null,k=null,D=null,z=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,j=0;const X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=j>=2);let P=null,Q={};const Se=r.getParameter(r.SCISSOR_BOX),Oe=r.getParameter(r.VIEWPORT),Y=new Ft().fromArray(Se),he=new Ft().fromArray(Oe);function be(I,ee,Z,_e){const ue=new Uint8Array(4),ve=r.createTexture();r.bindTexture(I,ve),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let oe=0;oe<Z;oe++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(ee+oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return ve}const Ae={};Ae[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(r.DEPTH_TEST),a.setFunc(po),B(!1),de(ud),ge(r.CULL_FACE),le(ta);function ge(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Ne(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function pt(I,ee){return f[I]!==ee?(r.bindFramebuffer(I,ee),f[I]=ee,I===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),I===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(I,ee){let Z=m,_e=!1;if(I){Z=h.get(ee),Z===void 0&&(Z=[],h.set(ee,Z));const ue=I.textures;if(Z.length!==ue.length||Z[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,oe=ue.length;ve<oe;ve++)Z[ve]=r.COLOR_ATTACHMENT0+ve;Z.length=ue.length,_e=!0}}else Z[0]!==r.BACK&&(Z[0]=r.BACK,_e=!0);_e&&r.drawBuffers(Z)}function We(I){return _!==I?(r.useProgram(I),_=I,!0):!1}const De={[Ws]:r.FUNC_ADD,[i1]:r.FUNC_SUBTRACT,[r1]:r.FUNC_REVERSE_SUBTRACT};De[s1]=r.MIN,De[a1]=r.MAX;const J={[o1]:r.ZERO,[l1]:r.ONE,[c1]:r.SRC_COLOR,[Wp]:r.SRC_ALPHA,[m1]:r.SRC_ALPHA_SATURATE,[d1]:r.DST_COLOR,[h1]:r.DST_ALPHA,[u1]:r.ONE_MINUS_SRC_COLOR,[Xp]:r.ONE_MINUS_SRC_ALPHA,[p1]:r.ONE_MINUS_DST_COLOR,[f1]:r.ONE_MINUS_DST_ALPHA,[g1]:r.CONSTANT_COLOR,[_1]:r.ONE_MINUS_CONSTANT_COLOR,[v1]:r.CONSTANT_ALPHA,[x1]:r.ONE_MINUS_CONSTANT_ALPHA};function le(I,ee,Z,_e,ue,ve,oe,xe,se,ne){if(I===ta){p===!0&&(Ne(r.BLEND),p=!1);return}if(p===!1&&(ge(r.BLEND),p=!0),I!==n1){if(I!==g||ne!==A){if((y!==Ws||E!==Ws)&&(r.blendEquation(r.FUNC_ADD),y=Ws,E=Ws),ne)switch(I){case ja:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hd:r.blendFunc(r.ONE,r.ONE);break;case fd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:_t("WebGLState: Invalid blending: ",I);break}else switch(I){case ja:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hd:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case fd:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",I);break}M=null,x=null,b=null,v=null,S.set(0,0,0),C=0,g=I,A=ne}return}ue=ue||ee,ve=ve||Z,oe=oe||_e,(ee!==y||ue!==E)&&(r.blendEquationSeparate(De[ee],De[ue]),y=ee,E=ue),(Z!==M||_e!==x||ve!==b||oe!==v)&&(r.blendFuncSeparate(J[Z],J[_e],J[ve],J[oe]),M=Z,x=_e,b=ve,v=oe),(xe.equals(S)===!1||se!==C)&&(r.blendColor(xe.r,xe.g,xe.b,se),S.copy(xe),C=se),g=I,A=!1}function ce(I,ee){I.side===tr?Ne(r.CULL_FACE):ge(r.CULL_FACE);let Z=I.side===Vn;ee&&(Z=!Z),B(Z),I.blending===ja&&I.transparent===!1?le(ta):le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):Ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function B(I){N!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),N=I)}function de(I){I!==j_?(ge(r.CULL_FACE),I!==L&&(I===ud?r.cullFace(r.BACK):I===e1?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ne(r.CULL_FACE),L=I}function Xe(I){I!==k&&(U&&r.lineWidth(I),k=I)}function Ue(I,ee,Z){I?(ge(r.POLYGON_OFFSET_FILL),(D!==ee||z!==Z)&&(D=ee,z=Z,a.getReversed()&&(ee=-ee,Z=-Z),r.polygonOffset(ee,Z))):Ne(r.POLYGON_OFFSET_FILL)}function Ge(I){I?ge(r.SCISSOR_TEST):Ne(r.SCISSOR_TEST)}function Ze(I){I===void 0&&(I=r.TEXTURE0+W-1),P!==I&&(r.activeTexture(I),P=I)}function et(I,ee,Z){Z===void 0&&(P===null?Z=r.TEXTURE0+W-1:Z=P);let _e=Q[Z];_e===void 0&&(_e={type:void 0,texture:void 0},Q[Z]=_e),(_e.type!==I||_e.texture!==ee)&&(P!==Z&&(r.activeTexture(Z),P=Z),r.bindTexture(I,ee||Ae[I]),_e.type=I,_e.texture=ee)}function F(){const I=Q[P];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function it(){try{r.compressedTexImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function Ye(){try{r.compressedTexImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function $e(){try{r.texSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function pe(){try{r.texSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function ht(){try{r.compressedTexSubImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function ze(){try{r.compressedTexSubImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function qe(){try{r.texStorage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function R(){try{r.texStorage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function w(){try{r.texImage2D(...arguments)}catch(I){_t("WebGLState:",I)}}function V(){try{r.texImage3D(...arguments)}catch(I){_t("WebGLState:",I)}}function ae(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function re(I,ee){d[I]!==ee&&(r.pixelStorei(I,ee),d[I]=ee)}function me(I){Y.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ye(I){he.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),he.copy(I))}function q(I,ee){let Z=c.get(ee);Z===void 0&&(Z=new WeakMap,c.set(ee,Z));let _e=Z.get(I);_e===void 0&&(_e=r.getUniformBlockIndex(ee,I.name),r.uniformBlockBinding(ee,_e,_e),Z.set(I,_e))}function te(I,ee,Z){const ue=c.get(ee).get(I);l[ue]!==Z&&(r.bindBufferBase(r.UNIFORM_BUFFER,ue,Z),l[ue]=Z)}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,Q={},f={},l={},h=new WeakMap,m=[],_=null,p=!1,g=null,y=null,M=null,x=null,E=null,b=null,v=null,S=new mt(0,0,0),C=0,A=!1,N=null,L=null,k=null,D=null,z=null,Y.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Ne,bindFramebuffer:pt,drawBuffers:Ie,useProgram:We,setBlending:le,setMaterial:ce,setFlipSided:B,setCullFace:de,setLineWidth:Xe,setPolygonOffset:Ue,setScissorTest:Ge,activeTexture:Ze,bindTexture:et,unbindTexture:F,compressedTexImage2D:it,compressedTexImage3D:Ye,texImage2D:w,texImage3D:V,pixelStorei:re,getParameter:ae,updateUBOMapping:q,uniformBlockBinding:te,texStorage2D:qe,texStorage3D:R,texSubImage2D:$e,texSubImage3D:pe,compressedTexSubImage2D:ht,compressedTexSubImage3D:ze,scissor:me,viewport:ye,reset:fe}}function WS(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,d=new Set;let f;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):vo("canvas")}function y(R,w,V){let ae=1;const re=qe(R);if((re.width>V||re.height>V)&&(ae=V/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const me=Math.floor(ae*re.width),ye=Math.floor(ae*re.height);f===void 0&&(f=g(me,ye));const q=w?g(me,ye):f;return q.width=me,q.height=ye,q.getContext("2d").drawImage(R,0,0,me,ye),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+ye+")."),q}else return"data"in R&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function M(R){return R.generateMipmaps}function x(R){r.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(R,w,V,ae,re,me=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8),V===r.UNSIGNED_SHORT&&ye&&(q=ye.R16_EXT),V===r.SHORT&&ye&&(q=ye.R16_SNORM_EXT)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),w===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8),V===r.UNSIGNED_SHORT&&ye&&(q=ye.RG16_EXT),V===r.SHORT&&ye&&(q=ye.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),w===r.RGB&&(V===r.UNSIGNED_SHORT&&ye&&(q=ye.RGB16_EXT),V===r.SHORT&&ye&&(q=ye.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),w===r.RGBA){const te=me?Zl:ft.getTransfer(re);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=te===Mt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&ye&&(q=ye.RGBA16_EXT),V===r.SHORT&&ye&&(q=ye.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(R,w){let V;return R?w===null||w===Gi||w===fa?V=r.DEPTH24_STENCIL8:w===Fi?V=r.DEPTH32F_STENCIL8:w===go&&(V=r.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===fa?V=r.DEPTH_COMPONENT24:w===Fi?V=r.DEPTH_COMPONENT32F:w===go&&(V=r.DEPTH_COMPONENT16),V}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);n.get(R).__ref=w,m.add(w),_.register(R,w,w)}function A(R){const w=n.get(R).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function N(R){k(R.target)}function L(R){D(R.target)}function k(R){R.removeEventListener("dispose",N),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",L),A(R),j(R)}function z(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):k(w))}m.clear(),d.clear()}function W(R){const w=n.get(R);if(w.__webglInit===void 0)return;const V=R.source,ae=h.get(V);if(ae){const re=ae[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(R),Object.keys(ae).length===0&&h.delete(V)}n.remove(R)}function U(R){const w=n.get(R);r.deleteTexture(w.__webglTexture);const V=R.source,ae=h.get(V);delete ae[w.__cacheKey],a.memory.textures--}function j(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const V=R.depthTexture;if(V&&V.renderTarget===R&&k(V),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)r.deleteFramebuffer(w.__webglFramebuffer[re][me]);else r.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)r.deleteFramebuffer(w.__webglFramebuffer[re]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=R.textures;for(let re=0,me=ae.length;re<me;re++){const ye=n.get(ae[re]);ye.__webglTexture&&(r.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ae[re])}n.remove(R)}let X=0;function P(){X=0}function Q(){return X}function Se(R){X=R}function Oe(){const R=X;return R>=i.maxTextures&&Ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function Y(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function he(R,w){const V=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){const ae=R.image;if(ae===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function be(R,w){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ce(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function Ae(R,w){const V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ce(V,R,w);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function ge(R,w){const V=n.get(R);if(R.version>0&&V.__version!==R.version){B(V,R,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}const Ne={[Uu]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[Ou]:r.MIRRORED_REPEAT},pt={[hn]:r.NEAREST,[M1]:r.NEAREST_MIPMAP_NEAREST,[qo]:r.NEAREST_MIPMAP_LINEAR,[Bn]:r.LINEAR,[Tc]:r.LINEAR_MIPMAP_NEAREST,[sr]:r.LINEAR_MIPMAP_LINEAR},Ie={[T1]:r.NEVER,[cm]:r.ALWAYS,[A1]:r.LESS,[om]:r.LEQUAL,[R1]:r.EQUAL,[lm]:r.GEQUAL,[C1]:r.GREATER,[P1]:r.NOTEQUAL};function We(R,w){if(w.type===Fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===Tc||w.magFilter===qo||w.magFilter===sr||w.minFilter===Bn||w.minFilter===Tc||w.minFilter===qo||w.minFilter===sr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Ne[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Ne[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Ne[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,pt[w.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===hn||w.minFilter!==qo&&w.minFilter!==sr||w.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",N),C(w));const ae=w.source;let re=h.get(ae);re===void 0&&(re={},h.set(ae,re));const me=Y(w);if(me!==R.__cacheKey){re[me]===void 0&&(re[me]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[me].usedTimes++;const ye=re[R.__cacheKey];ye!==void 0&&(re[R.__cacheKey].usedTimes--,ye.usedTimes===0&&U(w)),R.__cacheKey=me,R.__webglTexture=re[me].texture}return V}function J(R,w,V){return Math.floor(Math.floor(R/V)/w)}function le(R,w,V,ae){const me=R.updateRanges;if(me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,V,ae,w.data);else{me.sort((I,ee)=>I.start-ee.start);let ye=0;for(let I=1;I<me.length;I++){const ee=me[ye],Z=me[I],_e=ee.start+ee.count,ue=J(Z.start,w.width,4),ve=J(ee.start,w.width,4);Z.start<=_e+1&&ue===ve&&J(Z.start+Z.count-1,w.width,4)===ue?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++ye,me[ye]=Z)}me.length=ye+1;const q=t.getParameter(r.UNPACK_ROW_LENGTH),te=t.getParameter(r.UNPACK_SKIP_PIXELS),fe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let I=0,ee=me.length;I<ee;I++){const Z=me[I],_e=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),ve=_e%w.width,oe=Math.floor(_e/w.width),xe=ue,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(r.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(r.TEXTURE_2D,0,ve,oe,xe,se,V,ae,w.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,te),t.pixelStorei(r.UNPACK_SKIP_ROWS,fe)}}function ce(R,w,V){let ae=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=r.TEXTURE_3D);const re=De(R,w),me=w.source;t.bindTexture(ae,R.__webglTexture,r.TEXTURE0+V);const ye=n.get(me);if(me.version!==ye.__version||re===!0){if(t.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=ft.getPrimaries(ft.workingColorSpace),ne=w.colorSpace===nr?null:ft.getPrimaries(w.colorSpace),Me=w.colorSpace===nr||se===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let te=y(w.image,!1,i.maxTextureSize);te=ze(w,te);const fe=s.convert(w.format,w.colorSpace),I=s.convert(w.type);let ee=b(w.internalFormat,fe,I,w.normalized,w.colorSpace,w.isVideoTexture);We(ae,w);let Z;const _e=w.mipmaps,ue=w.isVideoTexture!==!0,ve=ye.__version===void 0||re===!0,oe=me.dataReady,xe=S(w,te);if(w.isDepthTexture)ee=v(w.format===Ir,w.type),ve&&(ue?t.texStorage2D(r.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,fe,I,null));else if(w.isDataTexture)if(_e.length>0){ue&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],ue?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,fe,I,Z.data);w.generateMipmaps=!1}else ue?(ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,te.width,te.height),oe&&le(w,te,fe,I)):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,fe,I,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ee,_e[0].width,_e[0].height,te.depth);for(let se=0,ne=_e.length;se<ne;se++)if(Z=_e[se],w.format!==Bi)if(fe!==null)if(ue){if(oe)if(w.layerUpdates.size>0){const Me=Wd(Z.width,Z.height,w.format,w.type);for(const ie of w.layerUpdates){const Ce=Z.data.subarray(ie*Me/Z.data.BYTES_PER_ELEMENT,(ie+1)*Me/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ie,Z.width,Z.height,1,fe,Ce)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,te.depth,fe,Z.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,te.depth,fe,I,Z.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,ee,Z.width,Z.height,te.depth,0,fe,I,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],w.format!==Bi?fe!==null?ue?oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,Z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,I,Z.data):t.texImage2D(r.TEXTURE_2D,se,ee,Z.width,Z.height,0,fe,I,Z.data)}else if(w.isDataArrayTexture)if(ue){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,ee,te.width,te.height,te.depth),oe)if(w.layerUpdates.size>0){const se=Wd(te.width,te.height,w.format,w.type);for(const ne of w.layerUpdates){const Me=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,fe,I,Me)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,I,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,fe,I,te.data);else if(w.isData3DTexture)ue?(ve&&t.texStorage3D(r.TEXTURE_3D,xe,ee,te.width,te.height,te.depth),oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,I,te.data)):t.texImage3D(r.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,fe,I,te.data);else if(w.isFramebufferTexture){if(ve)if(ue)t.texStorage2D(r.TEXTURE_2D,xe,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let Me=0;Me<xe;Me++)t.texImage2D(r.TEXTURE_2D,Me,ee,se,ne,0,fe,I,null),se>>=1,ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){const se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(w),se.onpaint=ne=>{const Me=ne.changedElements;for(const ie of d)Me.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,te);else{const Me=r.RGBA,ie=r.RGBA,Ce=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Me,ie,Ce,te)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ue&&ve){const se=qe(_e[0]);t.texStorage2D(r.TEXTURE_2D,xe,ee,se.width,se.height)}for(let se=0,ne=_e.length;se<ne;se++)Z=_e[se],ue?oe&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,fe,I,Z):t.texImage2D(r.TEXTURE_2D,se,ee,fe,I,Z);w.generateMipmaps=!1}else if(ue){if(ve){const se=qe(te);t.texStorage2D(r.TEXTURE_2D,xe,ee,se.width,se.height)}oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,fe,I,te)}else t.texImage2D(r.TEXTURE_2D,0,ee,fe,I,te);M(w)&&w.mipmapsAutoUpdate===!0&&x(ae),ye.__version=me.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function B(R,w,V){if(w.image.length!==6)return;const ae=De(R,w),re=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+V);const me=n.get(re);if(re.version!==me.__version||ae===!0){t.activeTexture(r.TEXTURE0+V);const ye=ft.getPrimaries(ft.workingColorSpace),q=w.colorSpace===nr?null:ft.getPrimaries(w.colorSpace),te=w.colorSpace===nr||ye===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!fe&&!I?ee[ie]=y(w.image[ie],!0,i.maxCubemapSize):ee[ie]=I?w.image[ie].image:w.image[ie],ee[ie]=ze(w,ee[ie]);const Z=ee[0],_e=s.convert(w.format,w.colorSpace),ue=s.convert(w.type);let ve=b(w.internalFormat,_e,ue,w.normalized,w.colorSpace);const oe=w.isVideoTexture!==!0,xe=me.__version===void 0||ae===!0,se=re.dataReady;let ne=S(w,Z);We(r.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(ve=v(w.format===Ir,w.type),xe)if(oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ve,Z.width,Z.height);else for(let ie=0;ie<6;ie++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,Z.width,Z.height,0,_e,ue,null)}else if(fe){oe&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,Z.width,Z.height);for(let ie=0;ie<6;ie++){Me=ee[ie].mipmaps;for(let Ce=0;Ce<Me.length;Ce++){const ot=Me[Ce];w.format!==Bi?_e!==null?oe?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ot.width,ot.height,_e,ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,ot.width,ot.height,0,ot.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,ot.width,ot.height,_e,ue,ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,ot.width,ot.height,0,_e,ue,ot.data)}}}else{if(Me=w.mipmaps,oe&&xe){Me.length>0&&ne++;const ie=qe(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(I){oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,_e,ue,ee[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,_e,ue,ee[ie].data);for(let Ce=0;Ce<Me.length;Ce++){const Qe=Me[Ce].image[ie].image;oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Qe.width,Qe.height,_e,ue,Qe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,Qe.width,Qe.height,0,_e,ue,Qe.data)}}else{oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e,ue,ee[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,_e,ue,ee[ie]);for(let Ce=0;Ce<Me.length;Ce++){const ot=Me[Ce];oe?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,_e,ue,ot.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,_e,ue,ot.image[ie])}}}M(w)&&w.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function de(R,w,V,ae,re,me){const ye=s.convert(V.format,V.colorSpace),q=s.convert(V.type),te=b(V.internalFormat,ye,q,V.normalized,V.colorSpace),fe=n.get(w),I=n.get(V);if(I.__renderTarget=w,!fe.__hasExternalTextures){const ee=Math.max(1,w.width>>me),Z=Math.max(1,w.height>>me);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,me,te,ee,Z,w.depth,0,ye,q,null):t.texImage2D(re,me,te,ee,Z,0,ye,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,re,I.__webglTexture,0,$e(w)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,re,I.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(R,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){const ae=w.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,me=v(w.stencilBuffer,re),ye=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(w),me,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(w),me,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,me,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,R)}else{const ae=w.textures;for(let re=0;re<ae.length;re++){const me=ae[re],ye=s.convert(me.format,me.colorSpace),q=s.convert(me.type),te=b(me.internalFormat,ye,q,me.normalized,me.colorSpace);pe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$e(w),te,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,$e(w),te,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,te,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ue(R,w,V){const ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(w.depthTexture);re.__renderTarget=w;const me=ae?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),ae?ge(w.depthTexture,0):he(w.depthTexture,0);const ye=re.__webglTexture,q=$e(w),te=ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,fe=w.depthTexture.format===Ir?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vr)pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,te,ye,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,fe,te,ye,0);else if(w.depthTexture.format===Ir)pe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,te,ye,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,fe,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){const w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ae=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ae}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)Ue(w.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],R,0):Ue(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=r.createRenderbuffer(),Xe(w.__webglDepthbuffer[ae],R,!1);else{const re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Xe(w.__webglDepthbuffer,R,!1);else{const re=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(R,w,V){const ae=n.get(R);w!==void 0&&de(ae.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ge(R)}function et(R){const w=R.texture,V=n.get(R),ae=n.get(w);R.addEventListener("dispose",L),C(R);const re=R.textures,me=R.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=w.version,a.memory.textures++),me){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[q][te]=r.createFramebuffer()}else V.__webglFramebuffer[q]=r.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)V.__webglFramebuffer[q]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(ye)for(let q=0,te=re.length;q<te;q++){const fe=n.get(re[q]);fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<re.length;q++){const te=re[q];V.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[q]);const fe=s.convert(te.format,te.colorSpace),I=s.convert(te.type),ee=b(te.internalFormat,fe,I,te.normalized,te.colorSpace,R.isXRRenderTarget===!0),Z=$e(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,V.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),We(r.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)de(V.__webglFramebuffer[q][te],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,te);else de(V.__webglFramebuffer[q],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(w)?x(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let q=0,te=re.length;q<te;q++){const fe=re[q],I=n.get(fe);let ee=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),We(ee,fe),de(V.__webglFramebuffer,R,fe,r.COLOR_ATTACHMENT0+q,ee,0),M(fe)&&x(ee)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,ae.__webglTexture),We(q,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)de(V.__webglFramebuffer[te],R,w,r.COLOR_ATTACHMENT0,q,te);else de(V.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,q,0);M(w)?x(q):w.mipmaps.length>0&&r.texParameteri(q,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function F(R){const w=R.textures;for(let V=0,ae=w.length;V<ae;V++){const re=w[V];if(M(re)&&re.mipmapsAutoUpdate===!0){const me=E(R),ye=n.get(re).__webglTexture;t.bindTexture(me,ye),x(me),t.unbindTexture()}}}const it=[];function Ye(R){if(R.samples>0){if(pe(R)===!1){const w=R.textures,V=R.width,ae=R.height;let re=r.COLOR_BUFFER_BIT;const me=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(R),q=w.length>1;if(q)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const I=n.get(w[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,V,ae,0,0,V,ae,re,r.NEAREST),l===!0&&(it.length=0,it.push(r.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&it.push(me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);const I=n.get(w[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,I,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function $e(R){return Math.min(i.maxSamples,R.samples)}function pe(R){const w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){const w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function ze(R,w){const V=R.colorSpace,ae=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Kl&&V!==nr&&(ft.getTransfer(V)===Mt?(ae!==Bi||re!==ii)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",V)),w}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=P,this.getTextureUnits=Q,this.setTextureUnits=Se,this.setTexture2D=he,this.setTexture2DArray=be,this.setTexture3D=Ae,this.setTextureCube=ge,this.rebindTextures=Ze,this.setupRenderTarget=et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=de,this.useMultisampledRTT=pe,this.dispose=z}function XS(r,e){function t(n,i=nr){let s;const a=ft.getTransfer(i);if(n===ii)return r.UNSIGNED_BYTE;if(n===ef)return r.UNSIGNED_SHORT_4_4_4_4;if(n===tf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===nm)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===im)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===em)return r.BYTE;if(n===tm)return r.SHORT;if(n===go)return r.UNSIGNED_SHORT;if(n===jh)return r.INT;if(n===Gi)return r.UNSIGNED_INT;if(n===Fi)return r.FLOAT;if(n===Vi)return r.HALF_FLOAT;if(n===rm)return r.ALPHA;if(n===sm)return r.RGB;if(n===Bi)return r.RGBA;if(n===Vr)return r.DEPTH_COMPONENT;if(n===Ir)return r.DEPTH_STENCIL;if(n===am)return r.RED;if(n===nf)return r.RED_INTEGER;if(n===ys)return r.RG;if(n===rf)return r.RG_INTEGER;if(n===sf)return r.RGBA_INTEGER;if(n===Rl||n===Cl||n===Pl||n===Ll)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ll)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===Bu||n===zu||n===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===$l||n===qu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hu||n===Gu)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wu)return s.COMPRESSED_R11_EAC;if(n===Xu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===$l)return s.COMPRESSED_RG11_EAC;if(n===qu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$u||n===Yu||n===Ku||n===Zu||n===Ju||n===Qu||n===ju||n===eh||n===th||n===nh||n===ih||n===rh||n===sh||n===ah)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$u)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ku)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ju)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ju)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===th)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===lh||n===ch)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===oh)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===hh||n===Yl||n===fh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const qS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$S=`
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

}`;class YS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new vm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fr({vertexShader:qS,fragmentShader:$S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wi(new Co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KS extends bs{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",p=new YS,g={},y=t.getContextAttributes();let M=null,x=null;const E=[],b=[],v=new Te;let S=null,C=null;const A=new Ti;A.viewport=new Ft;const N=new Ti;N.viewport=new Ft;const L=[A,N],k=new ox;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let he=E[Y];return he===void 0&&(he=new Uc,E[Y]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Y){let he=E[Y];return he===void 0&&(he=new Uc,E[Y]=he),he.getGripSpace()},this.getHand=function(Y){let he=E[Y];return he===void 0&&(he=new Uc,E[Y]=he),he.getHandSpace()};function W(Y){const he=b.indexOf(Y.inputSource);if(he===-1)return;const be=E[he];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){const he=b[Y];he!==null&&(b[Y]=null,E[Y].disconnect(he))}D=null,z=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(M),h=null,f=null,d=null,i=null,x=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){const Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",U),i.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ae=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Ir:Vr,Ae=y.stencil?fa:Gi);const Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ki(f.textureWidth,f.textureHeight,{format:Bi,type:ii,depthTexture:new da(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new ki(h.framebufferWidth,h.framebufferHeight,{format:Bi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(Y){for(let he=0;he<Y.removed.length;he++){const be=Y.removed[he],Ae=b.indexOf(be);Ae>=0&&(b[Ae]=null,E[Ae].disconnect(be))}for(let he=0;he<Y.added.length;he++){const be=Y.added[he];let Ae=b.indexOf(be);if(Ae===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=b.length){b.push(be),Ae=Ne;break}else if(b[Ne]===null){b[Ne]=be,Ae=Ne;break}if(Ae===-1)break}const ge=E[Ae];ge&&ge.connect(be)}}function X(Y,he){he===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(he.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let he=Y.near,be=Y.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(be=p.depthFar)),k.near=N.near=A.near=he,k.far=N.far=A.far=be,(D!==k.near||z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,z=k.far),k.layers.mask=Y.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;const Ae=Y.parent,ge=k.cameras;X(k,Ae);for(let Ne=0;Ne<ge.length;Ne++)X(ge[Ne],Ae);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),P(Y,k,Ae)};function P(Y,he,be){be===null?Y.matrix.copy(he.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(he.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(he.projectionMatrix),Y.projectionMatrixInverse.copy(he.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ph*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(Y){return g[Y]};let Q=null;function Se(Y,he){if(u=he.getViewerPose(c||a),m=he,u!==null){const be=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Ae=!1;be.length!==k.cameras.length&&(k.cameras.length=0,Ae=!0);for(let Ie=0;Ie<be.length;Ie++){const We=be[Ie];let De=null;if(h!==null)De=h.getViewport(We);else{const le=d.getViewSubImage(f,We);De=le.viewport,Ie===0&&(e.setRenderTargetTextures(x,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(x))}let J=L[Ie];J===void 0&&(J=new Ti,J.layers.enable(Ie),J.viewport=new Ft,L[Ie]=J),J.matrix.fromArray(We.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(We.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(De.x,De.y,De.width,De.height),Ie===0&&(k.matrix.copy(J.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ae===!0&&k.cameras.push(J)}const ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ie=d.getDepthInformation(be[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,i.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<be.length;Ie++){const We=be[Ie].camera;if(We){let De=g[We];De||(De=new vm,g[We]=De);const J=d.getCameraImage(We);De.sourceTexture=J}}}}for(let be=0;be<E.length;be++){const Ae=b[be],ge=E[be];Ae!==null&&ge!==void 0&&ge.update(Ae,he,c||a)}Q&&Q(Y,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}const Oe=new Dm;Oe.setAnimationLoop(Se),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}}const ZS=new Dt,Gm=new Je;Gm.set(-1,0,0,0,1,0,0,0,1);function JS(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rm(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,y,M,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&h(p,g,x)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=e.get(g),M=y.envMap,x=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function QS(r,e,t,n){let i={},s={};function a(y,M){const x=M.program;n.uniformBlockBinding(y,x,i[y.id])}function o(y,M){let x=i[y.id];x===void 0&&(m(y),x=l(y),i[y.id]=x,y.addEventListener("dispose",p));const E=M.program;n.updateUBOMapping(y,E);const b=e.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){const M=r.createBuffer(),x=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,x,E),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(y){const M=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let b=0,v=x.length;b<v;b++){const S=x[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],b,C,E);else u(S,b,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,M,x,E){if(f(y,M,x,E)===!0){const b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){const A=v[C],N=_(A,!0);d(A,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,y.__data)}}function d(y,M,x){typeof y=="number"||typeof y=="boolean"?M[x]=y:y.isMatrix3?(M[x]=y.elements[0],M[x+1]=y.elements[1],M[x+2]=y.elements[2],M[x+3]=0,M[x+4]=y.elements[3],M[x+5]=y.elements[4],M[x+6]=y.elements[5],M[x+7]=0,M[x+8]=y.elements[6],M[x+9]=y.elements[7],M[x+10]=y.elements[8],M[x+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-x),x):y.toArray(M,x)}function f(y,M,x,E){const b=y.value,v=M+"_"+x;if(Array.isArray(b)){E[v]===void 0&&(E[v]=[]);const S=E[v];let C=!1;for(let A=0;A<b.length;A++)h(b[A],S,A)===!0&&(C=!0);return C}return h(b,E,v)}function h(y,M,x){if(M[x]===void 0)return typeof y=="number"||typeof y=="boolean"?M[x]=y:ArrayBuffer.isView(y)?M[x]=y.slice():M[x]=y.clone(),!0;{const E=M[x];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){const M=y.uniforms;let x=0;const E=16;for(let v=0,S=M.length;v<S;v++){const C=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,N=C.length;A<N;A++){const L=C[A],k=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(M[v])||Array.isArray(L.value);let z=x;for(let U=0,j=k.length;U<j;U++){const X=k[U],P=_(X,D),Q=x%E,Se=Q%P.boundary,Oe=Q+Se;x+=Se,Oe!==0&&E-Oe<P.storage&&(x+=E-Oe),U===0&&(z=x),x+=P.storage}const W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((x-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}const b=x%E;return b>0&&(x+=E-b),y.__size=x,y.__cache={},this}function _(y,M){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(y){const M=y.target;M.removeEventListener("dispose",p),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function g(){for(const y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:a,update:o,dispose:g}}const jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function eM(){return Pi===null&&(Pi=new cv(jS,16,16,ys,Vi),Pi.name="DFG_LUT",Pi.minFilter=Bn,Pi.magFilter=Bn,Pi.wrapS=rr,Pi.wrapT=rr,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class tM{constructor(e={}){const{canvas:t=N1(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=ii}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=h,p=new Set([sf,rf,nf]),g=new Set([ii,Gi,go,fa,ef,tf]),y=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,b=null;const v=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,L=null,k=null,D=null,z=null;this._outputColorSpace=jn;let W=0,U=0,j=null,X=-1,P=null;const Q=new Ft,Se=new Ft;let Oe=null;const Y=new mt(0);let he=0,be=t.width,Ae=t.height,ge=1,Ne=null,pt=null;const Ie=new Ft(0,0,be,Ae),We=new Ft(0,0,be,Ae);let De=!1;const J=new xo,le=new cf;let ce=!1,B=!1;const de=new Dt,Xe=new H,Ue=new Ft,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function et(){return j===null?ge:1}let F=n;function it(T,O){return t.getContext(T,O)}let Ye,$e,pe,ht,ze,qe,R,w,V,ae,re,me,ye,q,te,fe,I,ee,Z,_e,ue,ve,oe;try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jh}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),F===null){const O="webgl2";if(F=it(O,T),F===null)throw it(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(T){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),_t("WebGLRenderer: "+T.message),T}function xe(){Ye=new ry(F),Ye.init(),ue=new XS(F,Ye),$e=new $2(F,Ye,e,ue),pe=new VS(F,Ye),$e.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),k=F.createFramebuffer(),D=F.createFramebuffer(),z=F.createFramebuffer(),ht=new oy(F),ze=new CS,qe=new WS(F,Ye,pe,ze,$e,ue,ht),R=new iy(A),w=new cx(F),ve=new X2(F,w),V=new sy(F,w,ht,ve),ae=new cy(F,V,w,ve,ht),ee=new ly(F,$e,qe),te=new Y2(ze),re=new RS(A,R,Ye,$e,ve,te),me=new JS(A,ze),ye=new LS,q=new FS(Ye),I=new W2(A,R,pe,ae,m,l),fe=new GS(A,ae,$e),oe=new QS(F,ht,$e,pe),Z=new q2(F,Ye,ht),_e=new ay(F,Ye,ht),ht.programs=re.programs,A.capabilities=$e,A.extensions=Ye,A.properties=ze,A.renderLists=ye,A.shadowMap=fe,A.state=pe,A.info=ht}_!==ii&&(C=new hy(_,t.width,t.height,o,i,s));const se=new KS(A,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(be,Ae,!1))},this.getSize=function(T){return T.set(be,Ae)},this.setSize=function(T,O,K=!0){if(se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=T,Ae=O,t.width=Math.floor(T*ge),t.height=Math.floor(O*ge),K===!0&&(t.style.width=T+"px",t.style.height=O+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(be*ge,Ae*ge).floor()},this.setDrawingBufferSize=function(T,O,K){be=T,Ae=O,ge=K,t.width=Math.floor(T*K),t.height=Math.floor(O*K),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,O,K,G){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,O,K,G),pe.viewport(Q.copy(Ie).multiplyScalar(et()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,O,K,G){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,O,K,G),pe.scissor(Se.copy(We).multiplyScalar(et()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){pe.setScissorTest(De=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,K=!0){let G=0;if(T){let $=!1;if(j!==null){const we=j.texture.format;$=p.has(we)}if($){const we=j.texture.type,Be=g.has(we),Ee=I.getClearColor(),Pe=I.getClearAlpha(),Ve=Ee.r,je=Ee.g,ct=Ee.b;Be?(y[0]=Ve,y[1]=je,y[2]=ct,y[3]=Pe,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=Ve,M[1]=je,M[2]=ct,M[3]=Pe,F.clearBufferiv(F.COLOR,0,M))}else G|=F.COLOR_BUFFER_BIT}O&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),I.dispose(),ye.dispose(),q.dispose(),qe.dispose(),ze.dispose(),R.dispose(),ae.dispose(),V.dispose(),ve.dispose(),oe.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Et),se.removeEventListener("sessionend",xt),Zt.stop()};function ne(T){T.preventDefault(),gd("WebGLRenderer: Context Lost."),N=!0}function Me(){gd("WebGLRenderer: Context Restored."),N=!1;const T=ht.autoReset,O=fe.enabled,K=fe.autoUpdate,G=fe.needsUpdate,$=fe.type;xe(),ht.autoReset=T,fe.enabled=O,fe.autoUpdate=K,fe.needsUpdate=G,fe.type=$}function ie(T){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){const O=T.target;O.removeEventListener("dispose",Ce),ot(O)}function ot(T){Qe(T),ze.remove(T)}function Qe(T){const O=ze.get(T).programs;O!==void 0&&(O.forEach(function(K){re.releaseProgram(K)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,K,G,$,we){O===null&&(O=Ge);const Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=hi(T,O,K,G,$);pe.setMaterial(G,Be);let Pe=K.index,Ve=1;if(G.wireframe===!0){if(Pe=V.getWireframeAttribute(K),Pe===void 0)return;Ve=2}const je=K.drawRange,ct=K.attributes.position;let ke=je.start*Ve,ut=(je.start+je.count)*Ve;we!==null&&(ke=Math.max(ke,we.start*Ve),ut=Math.min(ut,(we.start+we.count)*Ve)),Pe!==null?(ke=Math.max(ke,0),ut=Math.min(ut,Pe.count)):ct!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,ct.count));const qt=ut-ke;if(qt<0||qt===1/0)return;ve.setup($,G,Ee,K,Pe);let Rt,Tt=Z;if(Pe!==null&&(Rt=w.get(Pe),Tt=_e,Tt.setIndex(Rt)),$.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*et()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if($.isLine){let mn=G.linewidth;mn===void 0&&(mn=1),pe.setLineWidth(mn*et()),$.isLineSegments?Tt.setMode(F.LINES):$.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else $.isPoints?Tt.setMode(F.POINTS):$.isSprite&&Tt.setMode(F.TRIANGLES);if($.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const mn=$._multiDrawStarts,He=$._multiDrawCounts,wn=$._multiDrawCount,vt=Pe?w.get(Pe).bytesPerElement:1,qr=ze.get(G).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)qr.setValue(F,"_gl_DrawID",gn),Tt.render(mn[gn]/vt,He[gn])}else if($.isInstancedMesh)Tt.renderInstances(ke,qt,$.count);else if(K.isInstancedBufferGeometry){const mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,mn);Tt.renderInstances(ke,qt,He)}else Tt.render(ke,qt)};function Ct(T,O,K,G){L!==null&&T.isNodeMaterial&&L.setObject(G,T),ce===!0&&te.setState(T,K,!1),T.transparent===!0&&T.side===tr&&T.forceSinglePass===!1?(T.side=Vn,T.needsUpdate=!0,$n(T,O,G),T.side=xs,T.needsUpdate=!0,$n(T,O,G),T.side=tr):$n(T,O,G)}this.compile=function(T,O,K=null){K===null&&(K=T),L!==null&&L.renderStart(T,O,K),b=q.get(K),b.init(O),S.push(b),K.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),T!==K&&T.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),B=this.localClippingEnabled,ce=te.init(this.clippingPlanes,B),ce===!0&&te.setGlobalState(this.clippingPlanes,O),L!==null&&fe.render(b.state.shadowsArray,K,O);const G=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const we=$.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){const Ee=we[Be];Ct(Ee,K,O,$),G.add(Ee)}else Ct(we,K,O,$),G.add(we)}),b=S.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(T,O,K=null){const G=this.compile(T,O,K);return new Promise($=>{function we(){if(G.forEach(function(Be){const Pe=ze.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&G.delete(Be)}),G.size===0){$(T);return}setTimeout(we,10)}Ye.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Wt=null;function Pt(T){Wt&&Wt(T)}function Et(){Zt.stop()}function xt(){Zt.start()}const Zt=new Dm;Zt.setAnimationLoop(Pt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(T){Wt=T,se.setAnimationLoop(T),T===null?Zt.stop():Zt.start()},se.addEventListener("sessionstart",Et),se.addEventListener("sessionend",xt),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(T,O);const K=se.enabled===!0&&se.isPresenting===!0,G=C!==null&&(j===null||K)&&C.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,j),b=q.get(T,S.length),b.init(O),b.state.textureUnits=qe.getTextureUnits(),S.push(b),de.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?le.setFromArrayCamera(O):J.setFromProjectionMatrix(de,Ri,O.reversedDepth),B=this.localClippingEnabled,ce=te.init(this.clippingPlanes,B),E=ye.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Be=A.xr.getDepthSensingMesh();Be!==null&&wt(Be,O,-1/0,A.sortObjects)}wt(T,O,0,A.sortObjects),E.finish(),L!==null&&L.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Ne,pt),Ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ze&&I.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&te.beginShadows();const $=b.state.shadowsArray;if(fe.render($,T,O),ce===!0&&te.endShadows(),(G&&C.hasRenderPass())===!1){const Be=E.opaque,Ee=E.transmissive;if(b.setupLights(),O.isArrayCamera){const Pe=O.cameras;if(Ee.length>0)for(let Ve=0,je=Pe.length;Ve<je;Ve++){const ct=Pe[Ve];qn(Be,Ee,T,ct)}Ze&&I.render(T);for(let Ve=0,je=Pe.length;Ve<je;Ve++){const ct=Pe[Ve];pn(E,T,ct,ct.viewport)}}else Ee.length>0&&qn(Be,Ee,T,O),Ze&&I.render(T),pn(E,T,O)}j!==null&&U===0&&(qe.updateMultisampleRenderTarget(j),qe.updateRenderTargetMipmap(j)),G&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),ve.resetDefaultState(),X=-1,P=null,S.pop(),S.length>0?(b=S[S.length-1],qe.setTextureUnits(b.state.textureUnits),ce===!0&&te.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function wt(T,O,K,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Be=O.isArrayCamera?le:J;if(!T.frustumCulled||T.intersectsFrustum(Be)){G&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);const Ee=ae.update(T),Pe=T.material;Pe.visible&&E.push(T,Ee,Pe,K,Ue.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Be=O.isArrayCamera?le:J;if(!T.frustumCulled||T.intersectsFrustum(Be)){const Ee=ae.update(T),Pe=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ue.copy(Ee.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(Pe)){const Ve=Ee.groups;for(let je=0,ct=Ve.length;je<ct;je++){const ke=Ve[je],ut=Pe[ke.materialIndex];ut&&ut.visible&&E.push(T,Ee,ut,K,Ue.z,ke,O)}}else Pe.visible&&E.push(T,Ee,Pe,K,Ue.z,null,O)}}}const we=T.children;for(let Be=0,Ee=we.length;Be<Ee;Be++)wt(we[Be],O,K,G)}function pn(T,O,K,G){const{opaque:$,transmissive:we,transparent:Be}=T;b.setupLightsView(K),ce===!0&&te.setGlobalState(A.clippingPlanes,K),G&&pe.viewport(Q.copy(G)),$.length>0&&zt($,O,K),we.length>0&&zt(we,O,K),Be.length>0&&zt(Be,O,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qn(T,O,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){const ke=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new ki(1,1,{generateMipmaps:!0,type:ke?Vi:ii,minFilter:sr,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const we=b.state.transmissionRenderTarget[G.id],Be=G.viewport||Q;we.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);const Ee=A.getRenderTarget(),Pe=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(Y),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&I.render(K);const je=A.toneMapping;A.toneMapping=lr;const ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ce===!0&&te.setGlobalState(A.clippingPlanes,G),zt(T,K,G),qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,qt=O.length;ut<qt;ut++){const Rt=O[ut],{object:Tt,geometry:mn,material:He,group:wn}=Rt;if(He.side===tr&&Tt.layers.test(G.layers)){const vt=He.side;He.side=Vn,He.needsUpdate=!0,Xt(Tt,K,G,mn,He,wn),He.side=vt,He.needsUpdate=!0,ke=!0}}ke===!0&&(qe.updateMultisampleRenderTarget(we),qe.updateRenderTargetMipmap(we))}A.setRenderTarget(Ee,Pe,Ve),A.setClearColor(Y,he),ct!==void 0&&(G.viewport=ct),A.toneMapping=je}function zt(T,O,K){const G=O.isScene===!0?O.overrideMaterial:null;for(let $=0,we=T.length;$<we;$++){const Be=T[$],{object:Ee,geometry:Pe,group:Ve}=Be;let je=Be.material;je.allowOverride===!0&&G!==null&&(je=G),Ee.layers.test(K.layers)&&Xt(Ee,O,K,Pe,je,Ve)}}function Xt(T,O,K,G,$,we){L!==null&&$.isNodeMaterial&&L.setObject(T,$),T.onBeforeRender(A,O,K,G,$,we),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(A,O,K,G,T,we),$.transparent===!0&&$.side===tr&&$.forceSinglePass===!1?($.side=Vn,$.needsUpdate=!0,A.renderBufferDirect(K,O,G,$,T,we),$.side=xs,$.needsUpdate=!0,A.renderBufferDirect(K,O,G,$,T,we),$.side=tr):A.renderBufferDirect(K,O,G,$,T,we),T.onAfterRender(A,O,K,G,$,we)}function Jt(T){let O=0;for(const K of T)K.texture!==null&&O++;return O}function $n(T,O,K){O.isScene!==!0&&(O=Ge);const G=ze.get(T),$=b.state.lights,we=b.state.shadowsArray,Be=$.state.version,Ee=re.getParameters(T,$.state,we,O,K,b.state.lightProbeGridArray),Pe=re.getProgramCacheKey(Ee);let Ve=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;const je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=R.get(T.envMap||G.environment,je),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ce),Ve=new Map,G.programs=Ve,G.programVariants=new Map);let ct=Ve.get(Pe);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===Be)return kt(T,Ee),ct}else Ee.uniforms=re.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,K,Ee),T.onBeforeCompile(Ee,A),ct=re.acquireProgram(Ee,Pe),Ve.set(Pe,ct),G.uniforms=Ee.uniforms;const ke=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=te.uniform),kt(T,Ee),G.needsLights=Lo(T),G.lightsStateVersion=Be,G.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),G.numLightProbeGrids=Jt(b.state.lightProbeGridArray),G.currentProgram=ct,G.uniformsList=null,ct}function Es(T,O,K,G,$){const we=ze.get(T),Be=we.currentProgram.id+","+G+","+$;let Ee=we.programVariants.get(Be);return Ee===void 0?(Ee=$n(T,O,K),we.programVariants.set(Be,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=G,we.toneMapping=$),Ee}function Qt(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Nl.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function kt(T,O){const K=ze.get(T);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function hi(T,O,K,G,$){O.isScene!==!0&&(O=Ge),qe.resetTextureUnits();const we=O.fog,Be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ee=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ve=R.get(G.envMap||Be,Pe),je=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,qt=!!K.morphAttributes.color;let Rt=lr;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=A.toneMapping);const Tt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mn=Tt!==void 0?Tt.length:0,He=ze.get(G),wn=b.state.lights;if(ce===!0&&(B===!0||T!==P)){const Nt=T===P&&G.id===X;te.setState(G,T,Nt)}let vt=!1,qr=!1;G.version===He.__version?He.needsLights&&He.lightsStateVersion!==wn.state.version||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==Ve||G.fog===!0&&He.fog!==we||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==te.numPlanes||He.numIntersection!==te.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==ct||He.morphTargets!==ke||He.morphNormals!==ut||He.morphColors!==qt||He.morphTargetsCount!==mn||He.numLightProbeGrids!==Jt(b.state.lightProbeGridArray)?vt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Rt)&&(qr=!0):(vt=!0,He.__version=G.version);let gn=He.currentProgram;(vt===!0||qr===!0)&&(gn=qr===!0?Es(G,O,$,Ee,Rt):$n(G,O,$),L&&G.isNodeMaterial&&L.onUpdateProgram(G,gn,He));let Do=!1,mr=!1,$r=!1;const gt=gn.getUniforms(),cn=He.uniforms;if(pe.useProgram(gn.program)&&(Do=!0,mr=!0,$r=!0),G.id!==X&&(X=G.id,mr=!0),Do||P!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(F,"projectionMatrix",T.projectionMatrix),gt.setValue(F,"viewMatrix",T.matrixWorldInverse);const rn=gt.map.cameraPosition;rn!==void 0&&rn.setValue(F,Xe.setFromMatrixPosition(T.matrixWorld)),$e.logarithmicDepthBuffer&&gt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),P!==T&&(P=T,mr=!0,$r=!0)}if(He.needsLights&&(wn.state.sunShadowMap.length>0&&gt.setValue(F,"sunShadowMap",wn.state.sunShadowMap,qe),wn.state.directionalShadowMap.length>0&&gt.setValue(F,"directionalShadowMap",wn.state.directionalShadowMap,qe),wn.state.spotShadowMap.length>0&&gt.setValue(F,"spotShadowMap",wn.state.spotShadowMap,qe),wn.state.pointShadowMap.length>0&&gt.setValue(F,"pointShadowMap",wn.state.pointShadowMap,qe)),$.isSkinnedMesh){gt.setOptional(F,$,"bindMatrix"),gt.setOptional(F,$,"bindMatrixInverse");const Nt=$.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(F,"boneTexture",Nt.boneTexture,qe))}$.isBatchedMesh&&(gt.setOptional(F,$,"batchingTexture"),gt.setValue(F,"batchingTexture",$._matricesTexture,qe),gt.setOptional(F,$,"batchingIdTexture"),gt.setValue(F,"batchingIdTexture",$._indirectTexture,qe),gt.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&gt.setValue(F,"batchingColorTexture",$._colorsTexture,qe));const xi=K.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ee.update($,K,gn),(mr||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,gt.setValue(F,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(cn.envMapIntensity.value=O.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=eM()),mr){if(gt.setValue(F,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&xa(cn,$r),we&&G.fog===!0&&me.refreshFogUniforms(cn,we),me.refreshMaterialUniforms(cn,G,ge,Ae,b.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Nt=x;let rn=0;for(const qi of b.state.lightProbeGridArray)qi.texture!==null&&(Nt.textures[rn]=qi.texture,Nt.min[rn]=qi.boundingBox.min,Nt.max[rn]=qi.boundingBox.max,Nt.resolution[rn]=qi.resolution,rn++);for(const qi in Nt)Nt[qi].length=rn;cn.probesSH.value=Nt.textures,cn.probesMin.value=Nt.min,cn.probesMax.value=Nt.max,cn.probesResolution.value=Nt.resolution}Nl.upload(F,Qt(He),cn,qe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Nl.upload(F,Qt(He),cn,qe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(F,"center",$.center),gt.setValue(F,"modelViewMatrix",$.modelViewMatrix),gt.setValue(F,"normalMatrix",$.normalMatrix),gt.setValue(F,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){const Nt=G.uniformsGroups;for(let rn=0,qi=Nt.length;rn<qi;rn++){const Sf=Nt[rn];oe.update(Sf,gn),oe.bind(Sf,gn)}}return gn}function xa(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Lo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,O,K){const G=ze.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=O,ze.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const K=ze.get(T);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,K=0){j=T,W=O,U=K;let G=null,$=!1,we=!1;if(T){const Ee=ze.get(T);if(Ee.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),Q.copy(T.viewport),Se.copy(T.scissor),Oe=T.scissorTest,pe.viewport(Q),pe.scissor(Se),pe.setScissorTest(Oe),X=-1;return}else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(T);else if(Ee.__hasExternalTextures)qe.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const je=T.depthTexture;if(Ee.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(T)}}const Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);const Ve=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[O])?G=Ve[O][K]:G=Ve[O],$=!0):T.samples>0&&qe.useMultisampledRTT(T)===!1?G=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[K]:G=Ve,Q.copy(T.viewport),Se.copy(T.scissor),Oe=T.scissorTest}else Q.copy(Ie).multiplyScalar(ge).floor(),Se.copy(We).multiplyScalar(ge).floor(),Oe=De;if(K!==0&&(G=k),pe.bindFramebuffer(F.FRAMEBUFFER,G)&&pe.drawBuffers(T,G),pe.viewport(Q),pe.scissor(Se),pe.setScissorTest(Oe),$){const Ee=ze.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,K)}else if(we){const Ee=O;for(let Pe=0;Pe<T.textures.length;Pe++){const Ve=ze.get(T.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,K,Ee)}}else if(T!==null&&K!==0){const Ee=ze.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,K)}X=-1};function pr(T){const O=ze.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=$e.textureFormatReadable(T.format),O.__typeReadable=$e.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,K,G,$,we,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){pe.bindFramebuffer(F.FRAMEBUFFER,Pe);try{const Ve=T.textures[Ee],je=Ve.format,ct=Ve.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const ke=pr(Ve);if(ke.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&K>=0&&K<=T.height-$&&F.readPixels(O,K,G,$,ue.convert(je),ue.convert(ct),we)}finally{const Ve=j!==null?ze.get(j).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,O,K,G,$,we,Be,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(O>=0&&O<=T.width-G&&K>=0&&K<=T.height-$){pe.bindFramebuffer(F.FRAMEBUFFER,Pe);const Ve=T.textures[Ee],je=Ve.format,ct=Ve.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const ke=pr(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(O,K,G,$,ue.convert(je),ue.convert(ct),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const qt=j!==null?ze.get(j).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,qt);const Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await I1(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ut),F.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,K=0){const G=Math.pow(2,-K),$=Math.floor(T.image.width*G),we=Math.floor(T.image.height*G),Be=O!==null?O.x:0,Ee=O!==null?O.y:0;qe.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Be,Ee,$,we),pe.unbindTexture()},this.copyTextureToTexture=function(T,O,K=null,G=null,$=0,we=0){let Be,Ee,Pe,Ve,je,ct,ke,ut,qt;const Rt=T.isCompressedTexture?T.mipmaps[we]:T.image;if(K!==null)Be=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,je=K.min.y,ct=K.isBox3?K.min.z:0;else{const gt=Math.pow(2,-$);Be=Math.floor(Rt.width*gt),Ee=Math.floor(Rt.height*gt),T.isDataArrayTexture?Pe=Rt.depth:T.isData3DTexture?Pe=Math.floor(Rt.depth*gt):Pe=1,Ve=0,je=0,ct=0}G!==null?(ke=G.x,ut=G.y,qt=G.z):(ke=0,ut=0,qt=0);const Tt=ue.convert(O.format),mn=ue.convert(O.type);let He;O.isData3DTexture?(qe.setTexture3D(O,0),He=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),He=F.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),He=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const wn=pe.getParameter(F.UNPACK_ROW_LENGTH),vt=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),qr=pe.getParameter(F.UNPACK_SKIP_PIXELS),gn=pe.getParameter(F.UNPACK_SKIP_ROWS),Do=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(F.UNPACK_SKIP_ROWS,je),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,ct);const mr=T.isDataArrayTexture||T.isData3DTexture,$r=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const gt=ze.get(T),cn=ze.get(O),xi=ze.get(gt.__renderTarget),Nt=ze.get(cn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let rn=0;rn<Pe;rn++)mr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,$,ct+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,we,qt+rn)),F.blitFramebuffer(Ve,je,Ve+Be,je+Ee,ke,ut,ke+Be,ut+Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||ze.has(T)){const gt=ze.get(T),cn=ze.get(O);pe.bindFramebuffer(F.READ_FRAMEBUFFER,D),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let xi=0;xi<Pe;xi++)mr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.__webglTexture,$,ct+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,$),$r?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,we,qt+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,we),$!==0?F.blitFramebuffer(Ve,je,Ve+Be,je+Ee,ke,ut,ke+Be,ut+Ee,F.COLOR_BUFFER_BIT,F.NEAREST):$r?F.copyTexSubImage3D(He,we,ke,ut,qt+xi,Ve,je,Be,Ee):F.copyTexSubImage2D(He,we,ke,ut,Ve,je,Be,Ee);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else $r?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,mn,Rt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,Rt.data):F.texSubImage3D(He,we,ke,ut,qt,Be,Ee,Pe,Tt,mn,Rt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,we,ke,ut,Be,Ee,Tt,mn,Rt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,we,ke,ut,Rt.width,Rt.height,Tt,Rt.data):F.texSubImage2D(F.TEXTURE_2D,we,ke,ut,Be,Ee,Tt,mn,Rt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,wn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,qr),pe.pixelStorei(F.UNPACK_SKIP_ROWS,gn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,Do),we===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(He),pe.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qe.setTextureCube(T,0):T.isData3DTexture?qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qe.setTexture2DArray(T,0):qe.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){W=0,U=0,j=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const nM=`
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`,iM=`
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
`,rM=new nx;function sM(r){const e=document.createElement("canvas"),t=24;e.width=e.height=200;const n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(r,0,0,200,200);const i=[];for(const[o,l]of[[0,0],[200-t,0],[0,200-t],[200-t,200-t]]){const c=n.getImageData(o,l,t,t).data;for(let u=0;u<c.length;u+=4)i.push([c[u],c[u+1],c[u+2]])}const s=o=>{const l=i.map(c=>c[o]).sort((c,u)=>c-u);return l[l.length>>1]/255},a=o=>o<=.04045?o/12.92:((o+.055)/1.055)**2.4;return[a(s(0)),a(s(1)),a(s(2))]}const bo={daylight:{label:"Daylight",color:[1,.98,.95],ambient:[.78,.78,.78],gloss:60,bg:"#e9e6e1"},golden:{label:"Golden hour",color:[1.15,.86,.58],ambient:[.7,.6,.5],gloss:40,bg:"#e6d6c2"},candle:{label:"Candlelight",color:[1.2,.72,.38],ambient:[.42,.33,.27],gloss:28,bg:"#3a2c24"},studio:{label:"Studio",color:[1.25,1.25,1.3],ambient:[.88,.88,.9],gloss:90,bg:"#f1f0ee"},evening:{label:"Evening",color:[.8,.85,1.05],ambient:[.36,.38,.46],gloss:50,bg:"#2c2e33"}};class Vm{constructor(e,{dpr:t=Math.min(devicePixelRatio,2),transparent:n=!0}={}){this.canvas=e,this.renderer=new tM({canvas:e,antialias:!0,alpha:n,powerPreference:"high-performance"}),this.renderer.setPixelRatio(t),this.renderer.setClearColor(0,0),this.scene=new j1,this.camera=new Ti(30,1,1,1e4),this.items=[],this.light=new H(.4,.6,1.4),this.lightTarget=this.light.clone(),this.preset=bo.daylight,this._raf=0,this._dead=!1,this.resize(),this._onResize=()=>this.resize(),addEventListener("resize",this._onResize)}async add(e,t={}){const n=await rM.loadAsync(e);n.colorSpace=jn,n.anisotropy=4;const{width:i,height:s}=n.image,a=t.keyWhite?sM(n.image):[1,1,1],o=new fr({vertexShader:nM,fragmentShader:iM,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:n},uTexel:{value:new Te((t.keyWhite?3:1.5)/i,(t.keyWhite?3:1.5)/s)},uPaper:{value:new H(...a)},uLight:{value:this.light},uLightColor:{value:new H(...this.preset.color)},uAmbient:{value:new H(...this.preset.ambient)},uRelief:{value:t.relief??9},uSheen:{value:-1},uOpacity:{value:1},uKeyWhite:{value:t.keyWhite?1:0},uMetal:{value:t.metal??1},uGloss:{value:this.preset.gloss}}}),l=new Wi(new Co(1,1),o);return l.userData.aspect=i/s,this.scene.add(l),this.items.push(l),l}place(e,{x:t,y:n,w:i,rx:s=0,ry:a=0,rz:o=0,opacity:l=1}){const c=i/e.userData.aspect;e.scale.set(i,c,1),e.position.set(t-this.w/2,this.h/2-n,0),e.rotation.set(s,a,o),e.material.uniforms.uOpacity.value=l}setLight(e){const t=bo[e];if(t){this.preset=t;for(const n of this.items)n.material.uniforms.uLightColor.value.set(...t.color),n.material.uniforms.uAmbient.value.set(...t.ambient),n.material.uniforms.uGloss.value=t.gloss}}setSheen(e){for(const t of this.items)t.material.uniforms.uSheen.value=e}pointLight(e,t){this.lightTarget.set(e*1.6,t*1.6,1.25)}resize(){const e=this.canvas.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.renderer.setSize(this.w,this.h,!1);const t=this.camera.fov*Math.PI/180;this.camera.aspect=this.w/this.h,this.camera.position.z=this.h/2/Math.tan(t/2),this.camera.near=this.camera.position.z*.35,this.camera.far=this.camera.position.z*2,this.camera.updateProjectionMatrix()}start(e){const t=n=>{this._dead||(this.paused||(this.light.lerp(this.lightTarget,.08),e&&e(n),this.renderer.render(this.scene,this.camera)),this._raf=requestAnimationFrame(t))};this._raf=requestAnimationFrame(t)}destroy(){this._dead=!0,cancelAnimationFrame(this._raf),removeEventListener("resize",this._onResize);for(const e of this.items)e.material.uniforms.uMap.value.dispose(),e.material.dispose(),e.geometry.dispose();this.renderer.dispose()}}function Wm(){try{const r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}const Sh=new Set,Ha={x:0,y:0,live:!1};let Ca=null,gl=null,f0=!1;const d0=r=>Math.max(-1,Math.min(1,r));function aM(r){if(r.beta==null||r.gamma==null)return;const e=screen.orientation&&screen.orientation.angle||window.orientation||0;let t=r.gamma,n=r.beta;e===90?(t=r.beta,n=-r.gamma):(e===-90||e===270)&&(t=-r.beta,n=r.gamma),Ca===null&&(Ca=n,gl=t),Ca+=(n-Ca)*.004,gl+=(t-gl)*.002,Ha.x=d0((t-gl)/30),Ha.y=d0(-(n-Ca)/30),Ha.live=!0,Sh.forEach(i=>i(Ha))}function Mh(){addEventListener("deviceorientation",aM,!0)}const li={state:Ha,get supported(){return typeof DeviceOrientationEvent<"u"&&matchMedia("(pointer: coarse)").matches},on(r){return Sh.add(r),()=>Sh.delete(r)},async request(){if(!(f0||!li.supported)){f0=!0;try{typeof DeviceOrientationEvent.requestPermission=="function"?await DeviceOrientationEvent.requestPermission()==="granted"&&Mh():Mh()}catch{}}}};if(li.supported&&(Mh(),typeof DeviceOrientationEvent.requestPermission=="function")){const r=()=>{li.request(),removeEventListener("touchend",r,!0),removeEventListener("click",r,!0)};addEventListener("touchend",r,!0),addEventListener("click",r,!0)}const oM=r=>r.media.pack[0].src.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/"),lM=r=>ai.find(e=>e.id===r);function sc(r,{pieces:e=!0,focus:t=null,open:n=!1,cls:i=""}={}){return`
  <div class="logo ${i}${n?" is-open":""}" data-logo="${r.id}" style="--ar:${r.ar}">
    <img class="logo__img" src="${r.img}" alt="" draggable="false" />
    <canvas class="logo__gl" aria-hidden="true"></canvas>
    ${e?r.pieces.map(([s,a,o,l],c)=>{const u=lM(s);return`
    <a class="logo__piece${s===t?" is-focus":""}" href="#/piece/${s}" style="--x:${a}%;--y:${o}%;--s:${l};--i:${c}">
      <img src="${oM(u)}" alt="${u.name}" loading="lazy" draggable="false" /><span>${u.name}</span></a>`}).join(""):""}
  </div>`}const cM=r=>wo.find(e=>e.id===r);function ac(r,{tapToOpen:e=!0}={}){const t=[...r.querySelectorAll(".logo")],n=[],i=Wm(),s=matchMedia("(pointer: coarse)").matches;let a=!1;const o=t.map(_=>{const p=cM(_.dataset.logo),g={el:_,sym:p,stage:null,mesh:null,visible:!1,lx:0,ly:.3};if(i){const y=_.querySelector(".logo__gl");g.stage=new Vm(y),g.stage.add(p.img,{relief:7,metal:1}).then(M=>{g.mesh=M,_.classList.add("is-lit")}),g.stage.paused=!0,g.stage.start(()=>{if(!g.mesh)return;const{w:M,h:x}=g.stage;g.stage.pointLight(g.lx,g.ly);const E=a?-li.state.y*.18:0,b=a?li.state.x*.28:0;g.stage.place(g.mesh,{x:M/2,y:x/2,w:Math.min(M,x*p.ar)/1.08,rx:E,ry:b}),g.stage.setSheen(.5+g.lx*.45)})}return g}),l=new IntersectionObserver(_=>_.forEach(p=>{const g=o.find(y=>y.el===p.target);g&&(g.visible=p.isIntersecting,g.stage&&(g.stage.paused=!p.isIntersecting))}),{rootMargin:"100px"});o.forEach(_=>l.observe(_.el));const c=_=>{a||o.forEach(p=>{if(!p.visible)return;const g=p.el.getBoundingClientRect();p.lx=Math.max(-1.4,Math.min(1.4,(_.clientX-g.left)/g.width*2-1)),p.ly=Math.max(-1.4,Math.min(1.4,-((_.clientY-g.top)/g.height*2-1))),p.el.style.setProperty("--lx",((p.lx+1)*50).toFixed(1)+"%"),p.el.style.setProperty("--ly",((1-p.ly)*50).toFixed(1)+"%")})};addEventListener("pointermove",c,{passive:!0}),n.push(()=>removeEventListener("pointermove",c)),n.push(li.on(_=>{a=!0,o.forEach(p=>{p.lx=_.x*1.3,p.ly=.35+_.y*1.1,p.el.style.setProperty("--lx",((p.lx+1)*50).toFixed(1)+"%"),p.el.style.setProperty("--ly",((1-p.ly)*50).toFixed(1)+"%"),p.el.style.setProperty("--tx",_.x.toFixed(3)),p.el.style.setProperty("--ty",_.y.toFixed(3))})}));let u=performance.now(),d;const f=_=>{!a&&_-h>2500&&o.forEach((p,g)=>{const y=(_-u)/1e3+g*1.3;p.lx=Math.sin(y*.55)*.9,p.ly=.35+Math.cos(y*.4)*.35}),d=requestAnimationFrame(f)};let h=-1e9;const m=()=>h=performance.now();return addEventListener("pointermove",m,{passive:!0}),d=requestAnimationFrame(f),n.push(()=>{cancelAnimationFrame(d),removeEventListener("pointermove",m)}),e&&t.forEach(_=>{if(s){const p=g=>{if(g.target.closest(".logo__piece")&&_.classList.contains("is-open"))return;g.preventDefault();const y=_.classList.contains("is-open");t.forEach(M=>M.classList.remove("is-open")),_.classList.toggle("is-open",!y)};_.addEventListener("click",p),n.push(()=>_.removeEventListener("click",p))}else{const p=()=>_.classList.add("is-open"),g=()=>_.classList.remove("is-open");_.addEventListener("pointerenter",p),_.addEventListener("pointerleave",g),_.addEventListener("focusin",p),_.addEventListener("focusout",g)}}),()=>{l.disconnect(),n.forEach(_=>_()),o.forEach(_=>_.stage&&_.stage.destroy())}}const uM=()=>matchMedia("(pointer: coarse)").matches,hM=[{i:"/dina-sallam/media/scenes/scene-12.webp",alt:"Al Amal on a marble bowl of olives",cls:"tall"},{i:"/dina-sallam/media/scenes/scene-02.webp",alt:"Al Hala on river stones"},{i:"/dina-sallam/media/scenes/scene-07.webp",alt:"The collection laid out on white stone",cls:"big"},{i:"/dina-sallam/media/scenes/scene-10.webp",alt:"Al Mona and Al Amal on stone"},{i:"/dina-sallam/media/scenes/scene-05.webp",alt:"Al Mona hanging from a green chilli",cls:"big"},{i:"/dina-sallam/media/scenes/scene-13.webp",alt:"The pieces hung along an old book",cls:"tall"},{i:"/dina-sallam/media/scenes/scene-04.webp",alt:"Al Amal on a kiwi"},{i:"/dina-sallam/media/scenes/scene-09.webp",alt:"Al Hala and Al Sondos among river stones"}],br=ai.find(r=>r.id==="al-safeya");function p0(){return`
  <section class="h-hero" data-nav="light">
    <div class="h-hero__frame">
      <video class="h-hero__film" muted playsinline loop autoplay preload="auto" src="/dina-sallam/media/video/reel1.mp4"></video>
      <div class="h-hero__shade"></div>
      <div class="h-hero__foot">
        <h1 class="sr">Dina Sallam, ${Ei.name}</h1>
        <a class="btn btn--glass" href="#/collection">Discover the pieces</a>
      </div>
    </div>
  </section>

  <section class="h-symbols" id="tales">
    <div class="h-symbols__head">
      <img class="h-symbols__mark" src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
      <h2 class="display caps">The Untold Tales</h2>
      <p class="lede">${Rr.promise}</p>
    </div>
    <div class="h-symbols__row">
      ${wo.map(r=>sc(r)).join("")}
    </div>
    <p class="h-symbols__hint">${uM()?"Tap a drawing to find the pieces inside it. Tilt your phone to move the light.":"Rest on a drawing to find the pieces inside it."}</p>
  </section>

  <section class="bic" aria-labelledby="bic-title">
    <div class="bic__head">
      <span class="label">The first collection</span>
      <h2 class="display caps" id="bic-title">Beings<br/>in Context</h2>
      <p class="lede">${Ei.body[1]}</p>
    </div>
    ${Ei.chapters.map((r,e)=>`
    <article class="bic__ch${e%2?" is-r":""}">
      <figure class="bic__art"><img src="${r.img}" alt="${r.alt}" loading="lazy" /></figure>
      <div class="bic__txt"><span class="bic__n">(${r.n})</span><p>${r.text}</p></div>
    </article>`).join("")}
    <div class="bic__crafts"><span class="label">The five crafts</span><p>${Ei.crafts.join(", ").replace(/, ([^,]*)$/," and $1")}</p></div>
  </section>

  <section class="h-shop" id="collection">
    <div class="h-head">
      <div><span class="label">${Ei.name}, ${Ei.place}</span><h2 class="display caps">The pieces</h2></div>
      <p class="lede">${Ei.lead}</p>
    </div>
    <div class="h-shop__grid">
      ${ai.map(r=>`
      <a class="pc" href="#/piece/${r.id}">
        <div class="pc__img">${Zh(r.id)}
          <img class="pack" src="${r.media.pack[0].src}" alt="${r.name} earrings" loading="lazy" />
          <img class="worn" src="${r.media.worn[0].src}" alt="${r.name} worn" loading="lazy" />
        </div>
        <div class="pc__meta"><span class="display">${r.name}</span><span class="label">${Dn(r.price)}</span></div>
      </a>`).join("")}
    </div>
  </section>


  <section class="hang" aria-label="${br.name}">
    <figure class="hang__img"><img src="/dina-sallam/media/scenes/scene-11.webp" alt="${br.name} hanging from a red pepper" loading="lazy" /></figure>
    <div class="hang__txt">
      <span class="label">${br.finish}</span>
      <h2 class="display">${br.name}</h2>
      <p class="lede">${br.line}</p>
      <p>${br.story}</p>
      <a class="btn" href="#/piece/${br.id}">Discover ${br.name}</a>
    </div>
  </section>

  <section class="h-wall" aria-label="Photographs">
    ${hM.map(r=>`<figure class="${r.cls||""}"><img src="${r.i}" alt="${r.alt}" loading="lazy" /></figure>`).join("")}
  </section>

  <section class="h-tale">
    <a class="h-tale__emblem" href="#/map" aria-label="Open the tale map"><img src="/dina-sallam/brand/emblem-ink.png" alt="The Untold Tales emblem" /></a>
    <div class="h-tale__txt">
      <span class="label">The tale of ${Ei.place}</span>
      <h2 class="display caps">A city of contrasts</h2>
      <p>${Ei.body[0]}</p>
      <p>${Ei.body[2]}</p>
    </div>
  </section>
  ${oc()}`}function oc(){const r=(e,t)=>`<div><span class="label">${e}</span>${t.map(([n,i])=>`<a href="${n}">${i}</a>`).join("")}</div>`;return`
  <footer class="foot dark">
    <div class="foot__top">
      <div class="foot__help">
        <span class="label">May we help you?</span>
        <a href="#/contact">Contact us</a><a href="#/contact?book=1">Book a private appointment</a><a href="#/faq">FAQ</a>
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
    <div class="foot__base label"><span>© Dina Sallam, ${Rr.year}</span><span>Egypt, EGP</span></div>
    <img class="foot__giant" src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
  </footer>`}function m0(r){const e=[];e.push(ac(r.querySelector(".h-symbols")));const t=new IntersectionObserver(a=>a.forEach(o=>{o.isIntersecting&&(o.target.classList.add("is-in"),t.unobserve(o.target))}),{rootMargin:"0px 0px -8% 0px"});r.querySelectorAll(".pc, .h-wall figure, .h-tale > *, .bic__ch, .hang > *").forEach(a=>{a.classList.add("fade"),t.observe(a)}),e.push(()=>t.disconnect());const n=[...r.querySelectorAll(".bic__art img, .hang__img img")],i=(a,o)=>n.forEach((l,c)=>{const u=c%2?-1:1;l.style.transform=`translate3d(${a*10*u}px, ${o*8}px, 0) scale(1.04)`});e.push(li.on(a=>i(a.x,-a.y)));const s=a=>{li.state.live||i(a.clientX/innerWidth*2-1,a.clientY/innerHeight*2-1)};return addEventListener("pointermove",s,{passive:!0}),e.push(()=>removeEventListener("pointermove",s)),()=>e.forEach(a=>a())}const fM={"al-amal-1":{aspect:1.28217,rings:[[[.6157,.7515],[.6043,.7518],[.5962,.7436],[.5869,.7271],[.5786,.7015],[.53,.6223],[.5248,.6081],[.5247,.5897],[.5322,.5604],[.5512,.5256],[.5614,.4998],[.567,.4652],[.5619,.4267],[.5544,.4011],[.5457,.3814],[.5263,.348],[.5226,.337],[.522,.3095],[.5257,.2899],[.5462,.2546],[.6057,.185],[.625,.152],[.6275,.141],[.6243,.1363],[.5771,.1188],[.5671,.1118],[.5429,.1025],[.5377,.0952],[.5373,.0879],[.54,.0839],[.5457,.0834],[.5743,.0987],[.6214,.1158],[.6343,.1234],[.64,.1218],[.6486,.1087],[.6614,.0955],[.6829,.0833],[.7914,.0829],[.8043,.0873],[.8242,.1026],[.8278,.1099],[.8336,.1337],[.8414,.1479],[.8629,.1694],[.8871,.1984],[.8986,.2133],[.9133,.2399],[.9173,.2729],[.9138,.3132],[.9141,.3352],[.9172,.3462],[.9272,.3645],[.935,.3974],[.9317,.5],[.9229,.5199],[.8929,.563],[.8671,.6109],[.8471,.6405],[.8321,.6538],[.8157,.6601],[.8057,.6669],[.7786,.6719],[.7443,.6845],[.7186,.7141],[.7054,.7234],[.6829,.7241],[.6757,.7205],[.6671,.7205],[.64,.7331],[.6157,.7515]],[[.1729,.9142],[.16,.9089],[.1505,.8974],[.1301,.848],[.0953,.7967],[.0773,.7656],[.0735,.7527],[.0738,.7344],[.0807,.7106],[.103,.6667],[.1128,.6374],[.1135,.6062],[.103,.5586],[.0726,.5018],[.0668,.4835],[.0637,.467],[.0665,.4432],[.0729,.4266],[.0964,.3864],[.1186,.357],[.1503,.3223],[.177,.2656],[.1743,.2588],[.1671,.2563],[.1057,.2122],[.1025,.207],[.1024,.2015],[.1057,.1971],[.1143,.1974],[.1843,.2451],[.1929,.2443],[.21,.2299],[.2414,.221],[.2529,.2249],[.2843,.2249],[.2929,.2211],[.3071,.2207],[.3143,.217],[.3414,.2168],[.3557,.2214],[.3842,.2436],[.3905,.2546],[.402,.2894],[.4084,.3004],[.4686,.362],[.4857,.3768],[.4922,.3919],[.4956,.4121],[.4958,.4304],[.4914,.4689],[.4945,.4799],[.5094,.511],[.517,.5421],[.5171,.5897],[.5148,.6081],[.5171,.63],[.5163,.6502],[.5114,.6667],[.5041,.6795],[.467,.7271],[.4441,.7656],[.4114,.8037],[.3671,.8212],[.3557,.8221],[.3271,.8343],[.2757,.8731],[.2657,.8779],[.2486,.8782],[.24,.8746],[.2195,.8791],[.1943,.8968],[.1814,.9097],[.1729,.9142]],[[.6919,.6337],[.697,.6282],[.6997,.619],[.7022,.5549],[.6971,.5317],[.6914,.5201],[.6862,.5018],[.6877,.4634],[.6718,.4066],[.6784,.3626],[.6785,.3407],[.6648,.2949],[.6666,.2509],[.6623,.2253],[.6617,.2033],[.66,.2005],[.6526,.2106],[.6483,.2234],[.6448,.2674],[.627,.3407],[.6196,.3791],[.6171,.4066],[.6223,.4341],[.6356,.4689],[.6289,.5183],[.6291,.5458],[.6428,.5733],[.6474,.5897],[.651,.6172],[.6557,.6254],[.6614,.6301],[.6743,.6347],[.6919,.6337]],[[.7819,.5696],[.8,.539],[.8088,.5183],[.809,.5055],[.8026,.478],[.8021,.4597],[.809,.4158],[.8057,.4002],[.7918,.3755],[.7835,.3553],[.7835,.3297],[.7925,.3004],[.7923,.2857],[.7899,.2766],[.7547,.2234],[.7426,.207],[.7386,.2052],[.7361,.2088],[.7311,.2454],[.7312,.2821],[.7382,.315],[.7493,.3407],[.7504,.3645],[.759,.4029],[.7591,.4194],[.7527,.4469],[.7527,.4615],[.7573,.4817],[.773,.5275],[.7767,.5678],[.7786,.5709],[.7819,.5696]],[[.2573,.793],[.2643,.7875],[.2722,.7656],[.268,.7399],[.2701,.7015],[.2539,.6557],[.253,.6007],[.2373,.5623],[.2371,.5348],[.2413,.5183],[.2415,.5055],[.2343,.4714],[.2206,.4359],[.2226,.4048],[.2135,.3626],[.2153,.326],[.2129,.3204],[.21,.3194],[.2001,.3352],[.1947,.3571],[.1939,.3956],[.1806,.4505],[.1684,.5128],[.1684,.5495],[.1738,.5769],[.1917,.6154],[.1918,.6447],[.1872,.6758],[.1927,.7106],[.2057,.7327],[.2141,.7674],[.2229,.7828],[.2329,.7889],[.2573,.793]],[[.3528,.7308],[.3711,.6996],[.3791,.6722],[.3794,.6374],[.3777,.6264],[.3887,.5696],[.3886,.5522],[.3814,.5348],[.3671,.5182],[.3585,.5018],[.3584,.4762],[.3652,.4487],[.3649,.4359],[.3614,.4238],[.3457,.3972],[.3257,.3759],[.3071,.362],[.2929,.3388],[.2886,.3363],[.2846,.3773],[.2848,.4121],[.2926,.4432],[.3099,.4744],[.3129,.4908],[.3134,.5183],[.3198,.5458],[.3154,.5879],[.3157,.619],[.3228,.641],[.3343,.6572],[.3404,.6722],[.3417,.7033],[.3467,.7289],[.35,.7326],[.3528,.7308]]]},"al-amal-2":{aspect:1.23344,rings:[[[.6943,.6604],[.67,.6607],[.65,.6498],[.6186,.6372],[.6071,.6376],[.5886,.6489],[.5757,.6504],[.57,.6477],[.5612,.632],[.5534,.5951],[.5419,.5599],[.5105,.4912],[.5068,.4701],[.507,.4489],[.5105,.4384],[.5271,.4155],[.5468,.3961],[.56,.3627],[.5569,.3239],[.5537,.3116],[.5369,.2782],[.5249,.2412],[.5246,.2183],[.5286,.2018],[.5446,.1796],[.5643,.1619],[.6242,.1232],[.6455,.0968],[.6629,.0852],[.6757,.0804],[.7086,.0808],[.7604,.1074],[.7871,.1175],[.8086,.134],[.8243,.1547],[.8433,.2077],[.8857,.2618],[.9057,.293],[.9182,.3222],[.919,.3504],[.9133,.382],[.9133,.4032],[.9299,.4419],[.9339,.4648],[.931,.4965],[.9338,.5511],[.9275,.5704],[.9214,.5793],[.8839,.6109],[.87,.6282],[.8586,.6359],[.8486,.6386],[.8314,.6521],[.82,.6569],[.783,.6567],[.7571,.6419],[.7429,.6372],[.7286,.6371],[.7229,.639],[.7043,.6551],[.6943,.6604]],[[.6977,.5968],[.7011,.5951],[.7022,.5898],[.6942,.5704],[.6936,.5528],[.6992,.5246],[.6994,.507],[.6848,.4577],[.6901,.419],[.687,.4032],[.673,.3715],[.6736,.3627],[.6843,.3252],[.6847,.3011],[.6806,.2835],[.67,.2553],[.6728,.2113],[.6701,.1954],[.6699,.1796],[.6728,.1602],[.6714,.1534],[.6671,.1511],[.6597,.1567],[.6529,.1743],[.6422,.2271],[.6172,.2905],[.6109,.3204],[.6112,.3504],[.6253,.3926],[.625,.4049],[.6171,.4313],[.6137,.4595],[.62,.4824],[.6307,.5035],[.6341,.5229],[.6345,.544],[.6386,.5563],[.6534,.5757],[.68,.5918],[.69,.5963],[.6977,.5968]],[[.7616,.5845],[.77,.5794],[.796,.5528],[.8059,.5299],[.8064,.4912],[.8122,.4472],[.8058,.4155],[.7953,.3908],[.7945,.382],[.7981,.3592],[.8058,.338],[.8063,.331],[.7843,.2774],[.7537,.2306],[.7404,.1866],[.7329,.1777],[.7293,.1831],[.7291,.2148],[.7237,.2359],[.7204,.2746],[.7243,.2954],[.7379,.3292],[.7383,.3592],[.7422,.3838],[.7405,.3979],[.7325,.4208],[.7324,.4401],[.7555,.4965],[.7589,.5176],[.7588,.5669],[.7562,.5792],[.7571,.5828],[.7616,.5845]],[[.2514,.9174],[.24,.917],[.2257,.9126],[.1814,.8895],[.1557,.8981],[.1443,.905],[.1329,.9049],[.1286,.9015],[.1189,.8838],[.108,.8345],[.0935,.7993],[.0713,.7553],[.0647,.7236],[.0646,.7007],[.0657,.6943],[.0729,.6803],[.0945,.6585],[.1101,.6373],[.1179,.6109],[.1179,.5792],[.1142,.5546],[.0919,.5106],[.0829,.4859],[.0795,.4648],[.0838,.4454],[.1,.4233],[.1186,.4065],[.1786,.3719],[.2143,.3337],[.2329,.3214],[.2457,.3171],[.2657,.3167],[.3386,.3501],[.3571,.3619],[.3686,.3726],[.3841,.3944],[.4014,.4485],[.4116,.4665],[.454,.5282],[.4729,.5619],[.4793,.5792],[.48,.5863],[.4799,.6144],[.4743,.6373],[.4744,.6532],[.494,.6989],[.4976,.7183],[.4977,.7394],[.4919,.7711],[.4977,.8099],[.4931,.8292],[.4786,.8483],[.4457,.8704],[.4314,.884],[.3857,.9127],[.3471,.9131],[.3114,.898],[.29,.8934],[.2857,.8944],[.2771,.904],[.2643,.9126],[.2514,.9174]],[[.2613,.8521],[.2631,.8415],[.2582,.831],[.2545,.8134],[.2548,.8011],[.2602,.7764],[.2603,.7588],[.2566,.743],[.2456,.7148],[.2456,.6919],[.2485,.6778],[.2483,.6496],[.2381,.632],[.2339,.6197],[.2342,.6039],[.2424,.5722],[.2426,.537],[.2415,.5299],[.2309,.5035],[.2309,.4859],[.2336,.4736],[.2336,.4384],[.2309,.4243],[.2306,.3944],[.2271,.3898],[.2138,.4067],[.2046,.4437],[.2031,.4595],[.1972,.4754],[.1836,.5],[.1751,.5229],[.1687,.5493],[.169,.6021],[.1862,.6514],[.1857,.662],[.1748,.7007],[.1744,.7148],[.1785,.7324],[.1884,.7553],[.1915,.7676],[.1924,.7923],[.1973,.8099],[.21,.827],[.2229,.836],[.2386,.8426],[.2529,.8523],[.2613,.8521]],[[.3197,.8468],[.3457,.8243],[.3657,.7968],[.3698,.7817],[.3672,.7412],[.373,.7077],[.373,.6901],[.3693,.6708],[.3564,.6373],[.3554,.6303],[.3558,.6162],[.364,.588],[.3641,.5669],[.3606,.5511],[.3512,.5299],[.3177,.4754],[.3011,.4225],[.2843,.4016],[.2818,.4067],[.2898,.4349],[.2901,.4525],[.2815,.493],[.2813,.5194],[.2848,.5387],[.2957,.5651],[.2963,.6004],[.3019,.6303],[.2934,.669],[.2932,.6989],[.3,.7199],[.3102,.7394],[.3163,.7606],[.3167,.8222],[.3139,.8415],[.3157,.8476],[.3197,.8468]]]},"al-amarna-1":{aspect:1.52743,rings:[[[.8971,.6555],[.8729,.6571],[.8663,.655],[.8543,.6404],[.8257,.5834],[.8159,.5786],[.8171,.5714],[.8214,.5743],[.8243,.5728],[.8288,.583],[.8343,.5888],[.8429,.5777],[.85,.578],[.8556,.5699],[.8734,.5],[.877,.4738],[.8629,.4506],[.8443,.4373],[.8329,.4254],[.8171,.4218],[.8057,.4069],[.7971,.4033],[.7814,.3821],[.777,.3712],[.7585,.3428],[.7414,.3303],[.7334,.3406],[.7263,.3581],[.7258,.369],[.73,.3822],[.74,.3971],[.7471,.4027],[.7477,.4148],[.7457,.4205],[.7429,.4218],[.7329,.4133],[.7319,.3996],[.7171,.3793],[.7114,.3769],[.7071,.379],[.6982,.3908],[.6995,.4345],[.7017,.441],[.7009,.4563],[.7061,.4738],[.7065,.5175],[.7089,.524],[.7139,.5808],[.7214,.5908],[.7343,.5883],[.7582,.5437],[.7849,.5087],[.788,.4956],[.7871,.486],[.7714,.4642],[.7629,.4654],[.7619,.4629],[.7657,.4522],[.7729,.4425],[.7829,.4562],[.7895,.4585],[.7971,.4719],[.8271,.5078],[.8304,.5175],[.8307,.5262],[.8271,.5489],[.8229,.5487],[.8179,.5349],[.8071,.5223],[.7843,.5332],[.7788,.5415],[.7743,.5562],[.7592,.5808],[.7596,.5873],[.7632,.5939],[.7626,.6004],[.7656,.6135],[.7614,.619],[.7186,.6192],[.7086,.6253],[.6857,.6254],[.6738,.6179],[.6643,.6075],[.65,.6065],[.62,.6251],[.6057,.6254],[.5971,.6197],[.5857,.6181],[.5768,.6114],[.5686,.6005],[.5622,.5786],[.5591,.5546],[.5623,.5328],[.5803,.4629],[.5833,.4367],[.5839,.3974],[.5873,.3755],[.6057,.3316],[.6257,.3099],[.6452,.2227],[.66,.1904],[.6943,.1896],[.72,.2153],[.7341,.238],[.7471,.2385],[.7671,.2237],[.7738,.2074],[.773,.1965],[.7584,.1485],[.7586,.1149],[.7686,.1009],[.79,.1003],[.8029,.1078],[.8101,.1157],[.7986,.1411],[.7814,.1328],[.7765,.1397],[.7774,.1485],[.7859,.1616],[.79,.1616],[.7986,.1475],[.81,.1559],[.8143,.1559],[.8217,.1441],[.8219,.1332],[.8197,.1266],[.8214,.1259],[.8422,.1528],[.8586,.1812],[.8886,.2201],[.9023,.2555],[.9162,.2838],[.9227,.3122],[.9344,.441],[.934,.4934],[.9308,.5218],[.9212,.5655],[.9203,.5939],[.9172,.6157],[.91,.6398],[.8971,.6555]],[[.665,.2576],[.6757,.2459],[.6957,.2459],[.7057,.2532],[.712,.2424],[.7029,.2263],[.6899,.214],[.6757,.2102],[.6671,.216],[.6571,.2314],[.6542,.2402],[.6552,.2489],[.6614,.258],[.665,.2576]],[[.8409,.2948],[.8452,.2882],[.848,.2773],[.8422,.2576],[.8286,.2375],[.8071,.228],[.8008,.2402],[.8,.2674],[.8057,.2751],[.8343,.2938],[.8409,.2948]],[[.6939,.3581],[.7086,.3566],[.7143,.3491],[.7227,.3275],[.7259,.3079],[.7171,.2821],[.7114,.2736],[.7,.2651],[.6829,.2629],[.6671,.2735],[.6572,.2882],[.6553,.2948],[.6552,.3144],[.66,.3341],[.6701,.3559],[.6857,.3597],[.6939,.3581]],[[.8703,.4367],[.8771,.427],[.8792,.417],[.8779,.3821],[.88,.369],[.8783,.3515],[.8803,.3406],[.8755,.3319],[.8471,.3233],[.8257,.3029],[.7914,.2847],[.78,.2958],[.7629,.3069],[.7575,.3144],[.7593,.3231],[.7729,.3472],[.7716,.3537],[.7771,.3631],[.79,.3619],[.7986,.3671],[.8114,.3782],[.8229,.395],[.8543,.4189],[.8643,.4329],[.8703,.4367]],[[.603,.4301],[.6102,.4192],[.6314,.3662],[.6435,.3515],[.6422,.3406],[.6343,.3287],[.63,.3285],[.6201,.3384],[.6029,.3624],[.5963,.3777],[.592,.4061],[.5956,.4236],[.6,.4301],[.603,.4301]],[[.12,.8976],[.1043,.8974],[.0929,.8892],[.0791,.8581],[.0757,.8362],[.0748,.7948],[.0643,.7183],[.0642,.6747],[.0815,.5459],[.0843,.5411],[.09,.5464],[.1057,.5279],[.1143,.5281],[.12,.5203],[.1206,.5131],[.1129,.5005],[.0943,.5133],[.0904,.5131],[.0896,.5087],[.1177,.4498],[.1459,.4148],[.1757,.368],[.19,.3548],[.2029,.3475],[.21,.3466],[.2171,.341],[.2329,.3415],[.2402,.3493],[.2461,.3646],[.246,.393],[.2391,.4127],[.2333,.441],[.2366,.4541],[.2446,.4651],[.2647,.4847],[.2714,.4855],[.2786,.478],[.2886,.4573],[.2983,.4432],[.3257,.4293],[.3329,.4304],[.3471,.4435],[.3564,.4629],[.3621,.4847],[.3655,.548],[.3686,.5639],[.3743,.5726],[.3814,.5751],[.3857,.5802],[.3957,.6011],[.4011,.6004],[.4114,.6406],[.4177,.679],[.4159,.7183],[.4339,.7817],[.4335,.8384],[.4229,.8631],[.4086,.8783],[.39,.8779],[.3686,.8598],[.3471,.8721],[.3071,.8724],[.2943,.8783],[.2871,.8727],[.2743,.8717],[.2643,.8642],[.2443,.8378],[.22,.7849],[.2086,.7722],[.1957,.7651],[.1871,.765],[.1829,.7686],[.1786,.7777],[.1768,.8122],[.1733,.8275],[.1643,.8484],[.1514,.8705],[.14,.8838],[.1343,.89],[.12,.8976]],[[.582,.5786],[.5874,.5699],[.6286,.465],[.6514,.3996],[.6605,.3799],[.6578,.369],[.6518,.3603],[.6471,.3627],[.6386,.3757],[.6048,.4607],[.5886,.4837],[.5822,.5022],[.5724,.5371],[.571,.5502],[.5742,.5721],[.5786,.5791],[.582,.5786]],[[.2018,.4017],[.2062,.393],[.202,.3843],[.201,.3755],[.1929,.3649],[.1878,.3734],[.1915,.3865],[.1892,.393],[.1943,.4009],[.2018,.4017]],[[.2172,.3996],[.2295,.3843],[.2297,.3777],[.2243,.369],[.2114,.3746],[.2057,.3843],[.2138,.3996],[.2172,.3996]],[[.693,.5852],[.6991,.5764],[.7007,.5677],[.6977,.5459],[.6927,.5349],[.6938,.5087],[.685,.4913],[.6907,.4476],[.6873,.4214],[.687,.3952],[.6814,.3858],[.6771,.3834],[.6714,.391],[.6272,.5044],[.6113,.5393],[.62,.5512],[.6329,.5529],[.6386,.5597],[.6586,.5671],[.6686,.5809],[.693,.5852]],[[.19,.4279],[.1958,.4192],[.1962,.4148],[.185,.3974],[.1814,.3969],[.1755,.4061],[.1756,.4105],[.19,.4279]],[[.343,.5175],[.3475,.5087],[.3457,.4829],[.3371,.4672],[.33,.4613],[.32,.4589],[.3086,.464],[.2986,.4731],[.2886,.4891],[.2943,.4986],[.3171,.5016],[.33,.508],[.34,.5184],[.343,.5175]],[[.1362,.4913],[.1406,.4847],[.1416,.4782],[.1371,.4676],[.1314,.4615],[.1256,.4694],[.1232,.4782],[.1329,.4909],[.1362,.4913]],[[.1574,.5371],[.1757,.527],[.1871,.5283],[.2007,.5153],[.202,.5109],[.1997,.5022],[.1995,.4803],[.1949,.4716],[.1929,.4704],[.1814,.4777],[.1637,.4956],[.1564,.5066],[.1497,.5262],[.1543,.5366],[.1574,.5371]],[[.315,.6135],[.3343,.5938],[.3375,.5742],[.3359,.548],[.3214,.5278],[.3143,.5245],[.3029,.5221],[.2829,.5311],[.2774,.5393],[.274,.5568],[.2757,.5736],[.2814,.5954],[.29,.6081],[.3014,.6146],[.315,.6135]],[[.1457,.6834],[.153,.6725],[.1557,.6625],[.17,.6495],[.1771,.6485],[.1859,.631],[.1931,.6223],[.2129,.603],[.2229,.6015],[.2465,.5699],[.2467,.5633],[.24,.5538],[.2214,.5469],[.2057,.5305],[.1929,.5405],[.1357,.5658],[.1273,.5786],[.1252,.5873],[.1249,.6659],[.1271,.6762],[.1319,.6834],[.1457,.6834]],[[.3937,.6572],[.3978,.6507],[.3978,.6463],[.3786,.6066],[.3671,.5919],[.36,.5865],[.3563,.5873],[.3522,.5939],[.3517,.6048],[.3625,.6288],[.3714,.6419],[.3764,.6441],[.3829,.6556],[.3937,.6572]],[[.1538,.8253],[.1592,.8166],[.1623,.8013],[.1618,.7948],[.1578,.786],[.1598,.7664],[.1714,.748],[.1814,.7389],[.1886,.7263],[.2001,.7249],[.2171,.6966],[.2191,.6878],[.2318,.6703],[.2408,.6507],[.2529,.636],[.2652,.6048],[.2586,.5898],[.2529,.592],[.1771,.6707],[.1329,.7115],[.1284,.7183],[.1295,.762],[.1357,.7751],[.1369,.7882],[.1422,.7969],[.1433,.8122],[.15,.8255],[.1538,.8253]],[[.418,.8297],[.4244,.821],[.4248,.7969],[.4229,.786],[.4129,.7597],[.4031,.7096],[.3957,.6938],[.3759,.6703],[.3708,.6681],[.3633,.6507],[.3529,.6351],[.35,.6352],[.3453,.6441],[.3503,.6703],[.3607,.69],[.3879,.7664],[.3946,.7773],[.4111,.821],[.418,.8297]],[[.2777,.8428],[.2847,.8319],[.2897,.7686],[.2975,.7511],[.2977,.7358],[.2938,.7183],[.2991,.7074],[.3005,.6616],[.2943,.6493],[.27,.6445],[.2625,.6528],[.2577,.6681],[.2535,.6747],[.2457,.6807],[.24,.6893],[.2387,.7009],[.2306,.7096],[.2209,.7293],[.2238,.7402],[.221,.7467],[.2357,.7688],[.2429,.7841],[.248,.8035],[.2629,.8331],[.2714,.8441],[.2777,.8428]],[[.3161,.8515],[.3314,.8282],[.3343,.8178],[.3443,.8114],[.3514,.8116],[.3729,.8246],[.3867,.8472],[.3914,.851],[.3971,.8501],[.4019,.8406],[.3957,.8275],[.3856,.7948],[.3771,.7809],[.3636,.7424],[.3531,.7293],[.3536,.7183],[.3397,.6878],[.3388,.6812],[.33,.6611],[.3214,.6498],[.3142,.6616],[.3049,.8384],[.31,.848],[.3161,.8515]]]},"al-amina-1":{aspect:2.08551,rings:[[[.2,.7745],[.1829,.7758],[.1714,.7664],[.1392,.7173],[.1214,.698],[.0771,.6858],[.0677,.6726],[.0643,.6518],[.0699,.619],[.0774,.5952],[.0857,.579],[.0929,.5719],[.1014,.572],[.1129,.5897],[.1243,.5942],[.1629,.562],[.18,.5618],[.1986,.5709],[.212,.5685],[.2132,.4732],[.2084,.4077],[.2082,.372],[.2029,.3363],[.1946,.3125],[.1894,.2887],[.1864,.2589],[.1865,.2143],[.1916,.1875],[.2043,.1579],[.23,.1337],[.2443,.1333],[.2671,.1542],[.2804,.1845],[.2862,.2113],[.2863,.2679],[.2751,.3125],[.2695,.3542],[.2695,.3899],[.2718,.4048],[.2747,.4732],[.2798,.5119],[.2845,.5298],[.2914,.5371],[.3014,.5331],[.3371,.5068],[.36,.4967],[.3986,.4968],[.4171,.5113],[.4271,.5295],[.4331,.5536],[.4331,.5833],[.4297,.5982],[.4235,.6101],[.4,.6345],[.4001,.6488],[.4113,.6667],[.415,.6786],[.4159,.6964],[.4114,.7173],[.4014,.736],[.3914,.7459],[.3671,.7474],[.3557,.7368],[.33,.6986],[.3071,.697],[.2857,.7072],[.2314,.7562],[.2,.7745]],[[.6386,.8639],[.6271,.8642],[.6186,.859],[.6077,.8393],[.6071,.8047],[.6141,.7738],[.614,.7589],[.6114,.7505],[.6071,.7486],[.5929,.7548],[.5843,.7801],[.5786,.779],[.574,.7708],[.5703,.75],[.5703,.7232],[.5757,.6943],[.5795,.6815],[.5914,.6589],[.6043,.6461],[.6214,.6368],[.6429,.6358],[.6643,.6271],[.6943,.6266],[.7014,.6204],[.7028,.6131],[.6954,.5863],[.6819,.503],[.6676,.4613],[.6525,.4315],[.6468,.4107],[.6438,.3929],[.6437,.3631],[.6521,.3452],[.6529,.3332],[.6471,.3249],[.6014,.2857],[.5976,.2738],[.5973,.2649],[.6029,.2513],[.6086,.2515],[.67,.2999],[.6857,.2961],[.7086,.2975],[.7214,.3117],[.7391,.3542],[.7686,.3794],[.7742,.375],[.7871,.3373],[.7943,.3254],[.8071,.3199],[.82,.3249],[.8272,.3363],[.8341,.372],[.8342,.3958],[.8265,.4554],[.8165,.494],[.8057,.5157],[.7971,.524],[.7857,.5239],[.7729,.508],[.7682,.5089],[.7659,.5208],[.7705,.5536],[.77,.568],[.7619,.5536],[.7557,.5554],[.7471,.5744],[.7532,.5923],[.77,.5946],[.7829,.603],[.8314,.5578],[.8714,.5561],[.8886,.5265],[.8986,.5198],[.911,.5208],[.9229,.5346],[.9338,.5685],[.9343,.5932],[.9282,.622],[.8829,.6859],[.858,.7738],[.8543,.7802],[.8329,.7941],[.8114,.7897],[.7714,.7715],[.7114,.7722],[.6871,.7887],[.6628,.8482],[.6514,.859],[.6386,.8639]],[[.6654,.4226],[.6629,.3719],[.66,.3671],[.6543,.3688],[.6502,.378],[.6515,.3958],[.6586,.4201],[.6629,.4253],[.6654,.4226]],[[.6913,.4851],[.7057,.4654],[.7059,.4583],[.7,.4554],[.6886,.4673],[.6856,.4821],[.6913,.4851]],[[.7293,.6101],[.7414,.5993],[.7429,.5923],[.7291,.5536],[.7243,.5496],[.7215,.5595],[.7286,.5793],[.7305,.5952],[.7229,.6003],[.7115,.5952],[.7078,.6042],[.7129,.6125],[.7293,.6101]]]},"al-elham-1":{aspect:1.53882,rings:[[[.2886,.7649],[.2757,.7665],[.2643,.7622],[.2414,.7608],[.2143,.7427],[.2029,.7262],[.1914,.7189],[.1743,.7021],[.1414,.6903],[.1157,.6714],[.0986,.6484],[.0794,.6154],[.0677,.5758],[.0646,.556],[.0644,.5253],[.0705,.4879],[.0879,.4198],[.0968,.3956],[.11,.3739],[.1414,.3429],[.1557,.3195],[.1886,.2317],[.2129,.1904],[.2343,.1678],[.2486,.1402],[.2771,.1111],[.2971,.1004],[.3243,.1003],[.3371,.107],[.3631,.1319],[.3729,.149],[.39,.1978],[.396,.2352],[.3933,.2967],[.3986,.3363],[.399,.3846],[.418,.4945],[.4183,.5473],[.4118,.5868],[.4017,.6176],[.3688,.6879],[.3428,.7319],[.3371,.7408],[.3243,.7518],[.3043,.7613],[.2886,.7649]],[[.8314,.8972],[.8129,.898],[.7935,.8923],[.7686,.8738],[.76,.8619],[.7471,.8517],[.7243,.851],[.7143,.8465],[.69,.8462],[.6486,.8313],[.6429,.8267],[.6186,.7961],[.604,.7714],[.5892,.7275],[.5828,.6835],[.5858,.6308],[.5935,.589],[.6,.5165],[.6083,.4835],[.6157,.465],[.6343,.4393],[.67,.4093],[.7,.3788],[.7214,.3433],[.7386,.3235],[.7517,.2879],[.77,.2572],[.79,.2378],[.8143,.227],[.8329,.2272],[.8543,.2374],[.8723,.2527],[.8906,.2835],[.9,.3051],[.9085,.3385],[.9142,.3692],[.9151,.3978],[.9275,.4352],[.9339,.4769],[.9307,.5231],[.9177,.5824],[.9123,.6396],[.9148,.6637],[.9228,.7011],[.9226,.7275],[.9162,.7692],[.9028,.8154],[.8831,.8637],[.8629,.8828],[.8314,.8972]],[[.1629,.6154],[.167,.6088],[.1755,.5802],[.2104,.4484],[.2396,.3538],[.2414,.3385],[.2398,.3297],[.2293,.3055],[.2243,.2987],[.22,.3007],[.2086,.3199],[.194,.3495],[.1805,.3846],[.1729,.3907],[.1529,.3967],[.1322,.4154],[.1156,.444],[.1042,.4901],[.1019,.5165],[.1036,.5363],[.1071,.5538],[.1157,.578],[.1229,.5902],[.1371,.605],[.1557,.6157],[.1629,.6154]],[[.2823,.7077],[.2971,.7044],[.3143,.6947],[.3229,.6857],[.3311,.6615],[.3414,.6176],[.3486,.6003],[.3719,.5604],[.3757,.5486],[.376,.5165],[.36,.4462],[.36,.4066],[.3653,.378],[.3653,.3604],[.3629,.3552],[.3414,.3713],[.3243,.3788],[.3129,.3887],[.305,.4022],[.235,.6615],[.2346,.6769],[.2386,.6857],[.2643,.7048],[.2771,.7094],[.2823,.7077]],[[.6797,.7692],[.6908,.7451],[.7005,.6989],[.7578,.4769],[.7577,.4593],[.7452,.422],[.7409,.3934],[.7357,.3825],[.7292,.3868],[.7043,.451],[.6943,.4681],[.6786,.4794],[.6557,.4854],[.6486,.4906],[.6343,.5139],[.6305,.5319],[.63,.6044],[.6165,.6681],[.617,.6989],[.6257,.728],[.64,.7515],[.6571,.7657],[.67,.7711],[.6797,.7692]],[[.8387,.8352],[.8518,.8264],[.867,.8066],[.8833,.7582],[.8862,.7319],[.8835,.7011],[.8703,.6549],[.8699,.633],[.8753,.6044],[.876,.5538],[.8969,.4923],[.8977,.4703],[.8957,.4635],[.8929,.4638],[.8686,.4931],[.8571,.5027],[.84,.5102],[.8295,.5231],[.8013,.622],[.7615,.7758],[.7629,.7981],[.8014,.8357],[.8387,.8352]]]},"al-hala-1":{aspect:1.24074,rings:[[[.7971,.6987],[.77,.6988],[.7514,.6898],[.6957,.6892],[.6657,.6716],[.6514,.6665],[.6386,.666],[.6271,.6608],[.6143,.6513],[.6042,.6383],[.599,.6277],[.5937,.6082],[.5932,.5656],[.6016,.5372],[.6122,.516],[.6154,.5018],[.6008,.4238],[.6008,.3599],[.6037,.3387],[.6087,.3209],[.6242,.2766],[.63,.2673],[.6471,.2668],[.66,.275],[.6686,.2757],[.6886,.2668],[.71,.2663],[.7171,.2623],[.7343,.2616],[.7557,.253],[.7671,.2522],[.7871,.2415],[.7923,.2323],[.7985,.2039],[.8057,.1846],[.8299,.1489],[.8389,.1277],[.8471,.115],[.8557,.0916],[.8604,.0833],[.8643,.0809],[.8771,.0914],[.8849,.1064],[.8877,.1259],[.8811,.1525],[.881,.1649],[.9093,.2163],[.9226,.2801],[.9257,.3227],[.9323,.3528],[.9353,.3812],[.9324,.4078],[.9236,.4415],[.9279,.4805],[.9278,.5053],[.9251,.5319],[.9189,.555],[.9071,.5729],[.9042,.5833],[.9053,.6312],[.9023,.6454],[.8848,.6738],[.87,.6846],[.8271,.6851],[.7971,.6987]],[[.2443,.9172],[.2214,.9172],[.1886,.9036],[.17,.9037],[.1614,.9081],[.14,.9082],[.1271,.9023],[.1114,.883],[.1019,.8652],[.0983,.8387],[.1023,.8067],[.0986,.7952],[.089,.7855],[.0838,.7766],[.0788,.7606],[.0783,.7252],[.0759,.7074],[.0782,.6631],[.0689,.6312],[.0639,.5975],[.0662,.5727],[.0729,.5479],[.0787,.4752],[.0839,.4504],[.0896,.4344],[.115,.3901],[.1155,.3688],[.1109,.3457],[.114,.3245],[.1386,.2921],[.1457,.2857],[.15,.2869],[.1563,.2979],[.1843,.3683],[.2014,.3911],[.2133,.4131],[.2195,.4379],[.23,.4565],[.2457,.4659],[.26,.4668],[.2814,.4755],[.3143,.4759],[.3371,.4849],[.36,.4847],[.3829,.4718],[.3914,.472],[.3975,.4787],[.4086,.5114],[.4219,.5319],[.4302,.5674],[.4331,.5904],[.4329,.6152],[.4138,.7181],[.42,.7324],[.4386,.7583],[.4422,.7713],[.4429,.7966],[.435,.828],[.4175,.8599],[.4029,.8706],[.3943,.8713],[.3871,.8754],[.3657,.8808],[.3271,.9033],[.3171,.9037],[.3057,.9082],[.2962,.9078],[.2886,.9036],[.2743,.9038],[.2443,.9172]],[[.9081,.4078],[.9158,.4025],[.9167,.3936],[.9016,.3652],[.8843,.3422],[.8771,.3276],[.8741,.3156],[.8657,.3057],[.8457,.2976],[.8415,.305],[.8428,.328],[.8614,.3652],[.8643,.3903],[.87,.397],[.8786,.4011],[.89,.4031],[.8986,.4078],[.9081,.4078]],[[.6521,.4557],[.6614,.4481],[.6943,.4477],[.7014,.4424],[.7089,.4309],[.7271,.4137],[.7347,.4007],[.7365,.3954],[.7355,.383],[.7423,.3706],[.74,.3615],[.73,.3549],[.7186,.3552],[.7129,.359],[.7057,.3599],[.6857,.3773],[.6629,.3833],[.6486,.3952],[.6343,.4206],[.6331,.4362],[.6392,.4557],[.6521,.4557]],[[.7305,.5319],[.7429,.5252],[.7871,.4929],[.83,.4806],[.8359,.4734],[.8362,.4521],[.8314,.4476],[.8186,.4475],[.8,.4516],[.7857,.4579],[.7671,.4582],[.74,.4748],[.73,.4861],[.7234,.5053],[.7213,.5195],[.7223,.5248],[.7305,.5319]],[[.1061,.6259],[.1229,.6159],[.1386,.6111],[.1429,.6059],[.1471,.5785],[.1654,.5443],[.1645,.5177],[.16,.5116],[.1404,.5213],[.1343,.528],[.1265,.5479],[.1073,.5762],[.0906,.6064],[.0918,.6188],[.0986,.6256],[.1061,.6259]],[[.8268,.6436],[.8322,.6418],[.8367,.6365],[.8391,.6259],[.8451,.617],[.8468,.6099],[.8629,.5898],[.8661,.578],[.8668,.5727],[.8601,.5603],[.857,.539],[.8486,.5309],[.8357,.5326],[.8314,.5372],[.8243,.5567],[.82,.5851],[.8089,.5904],[.7976,.6046],[.7997,.6117],[.8002,.6365],[.8071,.643],[.8268,.6436]],[[.7101,.6454],[.7146,.6383],[.7118,.6259],[.6947,.6117],[.6882,.594],[.688,.5851],[.6814,.5758],[.6804,.5638],[.6753,.5567],[.6614,.5508],[.6371,.5597],[.6243,.5579],[.62,.5629],[.6203,.5691],[.6271,.578],[.6317,.5887],[.6338,.6135],[.6386,.6211],[.6529,.6223],[.6671,.6287],[.6857,.6304],[.7014,.6457],[.7101,.6454]],[[.3916,.6649],[.3932,.6596],[.3931,.6365],[.3901,.6223],[.37,.5937],[.3629,.5921],[.3543,.5963],[.34,.5971],[.3257,.6041],[.3177,.5993],[.3071,.5841],[.2986,.5786],[.2857,.5786],[.2793,.5851],[.2786,.6017],[.2813,.617],[.2843,.6231],[.3014,.6301],[.3257,.6473],[.3386,.6443],[.3486,.6567],[.36,.6574],[.3814,.6661],[.3916,.6649]],[[.2945,.7447],[.2979,.7358],[.2946,.7145],[.2898,.7039],[.2771,.6926],[.2486,.6768],[.2343,.6775],[.21,.6685],[.1914,.6661],[.1857,.668],[.1824,.672],[.1816,.6897],[.1871,.6978],[.2257,.7087],[.2529,.7236],[.28,.7421],[.2871,.7429],[.2914,.7462],[.2945,.7447]],[[.197,.8652],[.2086,.8627],[.2157,.8557],[.2167,.8493],[.2143,.8393],[.1954,.8156],[.1795,.7695],[.17,.7596],[.1586,.7565],[.1537,.7624],[.1501,.7819],[.1425,.7996],[.1529,.8191],[.1521,.8245],[.1543,.8285],[.1616,.8298],[.1686,.8435],[.1814,.8607],[.1886,.8656],[.197,.8652]],[[.329,.8599],[.3371,.8512],[.3514,.8419],[.3911,.8351],[.3946,.8298],[.394,.8191],[.3982,.805],[.4049,.7926],[.4041,.789],[.3978,.7819],[.3871,.779],[.38,.7716],[.3729,.768],[.3614,.7713],[.3571,.7766],[.3508,.7979],[.3407,.8191],[.3343,.8268],[.32,.8326],[.315,.8387],[.3136,.8528],[.32,.8583],[.329,.8599]]]},"al-hala-2":{aspect:1.25727,rings:[[[.2557,.6933],[.2414,.6931],[.23,.6864],[.1957,.6861],[.1886,.687],[.1786,.6934],[.16,.6938],[.1422,.684],[.1213,.6589],[.1163,.6409],[.1146,.5961],[.1102,.5871],[.1,.5745],[.0878,.5494],[.0829,.5117],[.082,.465],[.0665,.4111],[.0665,.3698],[.0704,.3465],[.0706,.2693],[.08,.2298],[.0931,.2065],[.0986,.1909],[.0988,.1724],[.0919,.1454],[.0921,.1293],[.1,.1063],[.1157,.0881],[.1257,.0875],[.1314,.0906],[.1498,.1311],[.1845,.1741],[.2003,.2047],[.2071,.2248],[.2171,.2412],[.2443,.2431],[.2543,.2475],[.2629,.2433],[.2857,.2429],[.3,.2505],[.34,.2506],[.3471,.2497],[.3543,.2438],[.37,.2395],[.3828,.246],[.3971,.2711],[.4042,.2783],[.4154,.2998],[.4198,.316],[.4248,.3465],[.4249,.3932],[.4214,.4129],[.4169,.465],[.4214,.4812],[.4329,.4956],[.4446,.5189],[.4454,.5673],[.4392,.5925],[.4286,.6125],[.4186,.6219],[.4043,.6247],[.3971,.6305],[.3857,.6325],[.37,.6408],[.3486,.6611],[.3371,.6641],[.3286,.6703],[.3014,.6713],[.2943,.6771],[.28,.6794],[.2743,.6845],[.2629,.6875],[.2557,.6933]],[[.7843,.9107],[.7657,.9115],[.7529,.9041],[.7243,.9036],[.7114,.8963],[.6843,.8952],[.6771,.8893],[.6657,.8862],[.6529,.874],[.6357,.8722],[.6271,.8658],[.6129,.8634],[.5991,.8474],[.5871,.8236],[.5858,.8043],[.5871,.7666],[.5957,.7421],[.6086,.7162],[.6104,.7056],[.6098,.6912],[.5984,.6302],[.5989,.5745],[.6034,.5494],[.6193,.5027],[.6305,.4776],[.7243,.4759],[.7357,.4692],[.7529,.4673],[.7614,.4613],[.7857,.4587],[.7944,.4434],[.8022,.4147],[.8265,.368],[.84,.3505],[.8671,.3003],[.8771,.2977],[.8847,.3052],[.8944,.3268],[.8945,.3447],[.8877,.3716],[.8883,.3806],[.9143,.432],[.9233,.4668],[.924,.4973],[.9274,.5135],[.9282,.544],[.932,.5655],[.9321,.5961],[.9314,.6106],[.924,.6499],[.923,.7361],[.9107,.7899],[.9,.8146],[.8986,.841],[.8943,.8602],[.8814,.8856],[.8686,.8958],[.8186,.8963],[.8086,.9031],[.7914,.9048],[.7843,.9107]],[[.1065,.4147],[.1229,.4041],[.1357,.3995],[.1404,.3932],[.1421,.3698],[.1559,.3465],[.1576,.3393],[.1549,.3124],[.15,.3062],[.1361,.3142],[.13,.3212],[.1244,.3411],[.1081,.3716],[.0948,.4022],[.0947,.4075],[.0986,.4127],[.1065,.4147]],[[.3338,.4345],[.3514,.4207],[.3657,.4187],[.3714,.4125],[.3703,.4004],[.3606,.386],[.3627,.3788],[.3614,.3753],[.3572,.3716],[.35,.3739],[.3386,.3682],[.3071,.3695],[.2957,.3628],[.2871,.3526],[.2814,.3556],[.2757,.3662],[.28,.4004],[.2886,.4096],[.2957,.4052],[.3114,.407],[.3214,.4147],[.3223,.4255],[.3286,.434],[.3314,.4362],[.3338,.4345]],[[.2891,.5117],[.2923,.5045],[.2843,.4836],[.2743,.4713],[.2514,.4587],[.2443,.4556],[.23,.4568],[.2186,.4525],[.2029,.4508],[.1929,.4533],[.1882,.4596],[.1886,.4674],[.1971,.4766],[.2143,.4771],[.2243,.4803],[.2471,.4962],[.2643,.4986],[.2829,.512],[.2891,.5117]],[[.3383,.6212],[.3471,.6073],[.3557,.6007],[.38,.5964],[.3914,.5913],[.3998,.5799],[.4014,.5601],[.4059,.5476],[.4043,.5441],[.4,.5398],[.3929,.5393],[.3757,.5322],[.37,.5336],[.365,.5404],[.362,.5566],[.3492,.5871],[.3357,.5984],[.3294,.6068],[.3281,.6122],[.3295,.6158],[.3343,.6216],[.3383,.6212]],[[.8847,.614],[.8898,.605],[.8686,.5716],[.8595,.553],[.8514,.5456],[.8479,.553],[.8602,.5763],[.8627,.5871],[.8632,.6032],[.8686,.6098],[.8847,.614]],[[.2057,.6409],[.2243,.6326],[.2284,.6248],[.2239,.6158],[.1999,.5871],[.1857,.5527],[.1814,.5483],[.1771,.5502],[.1714,.5483],[.1663,.5548],[.1605,.5835],[.1873,.6194],[.1965,.6355],[.2014,.6414],[.2057,.6409]],[[.6418,.6607],[.6529,.6502],[.6729,.6499],[.6786,.6472],[.6857,.6535],[.69,.6531],[.7,.6258],[.7143,.6227],[.7214,.625],[.7343,.618],[.7399,.6086],[.7374,.5709],[.7286,.5615],[.7171,.558],[.6886,.5823],[.67,.5883],[.6514,.5907],[.6455,.5978],[.6327,.6284],[.634,.6535],[.6394,.6607],[.6418,.6607]],[[.7279,.7325],[.7514,.7201],[.7586,.7134],[.7714,.7114],[.78,.7059],[.7886,.6962],[.8157,.6917],[.8286,.6786],[.8292,.6697],[.8243,.6638],[.8171,.662],[.8014,.6655],[.7957,.671],[.7871,.6683],[.7671,.6703],[.7486,.6765],[.7429,.6805],[.7257,.7023],[.7195,.7271],[.7243,.7333],[.7279,.7325]],[[.8187,.8546],[.8286,.8399],[.8361,.833],[.839,.8259],[.838,.8205],[.8408,.8151],[.85,.8054],[.8553,.8043],[.8602,.7971],[.8484,.7792],[.8431,.7576],[.8357,.748],[.83,.7503],[.8229,.7594],[.8146,.7953],[.8071,.8122],[.7954,.8259],[.7922,.8402],[.7929,.8444],[.7986,.8515],[.8187,.8546]],[[.6909,.8528],[.6986,.8436],[.7007,.8366],[.6767,.8115],[.6729,.8007],[.6668,.7935],[.6714,.7846],[.6691,.772],[.6653,.7666],[.6543,.7604],[.6371,.7676],[.6286,.768],[.6196,.7756],[.6183,.7792],[.6263,.7953],[.6279,.8169],[.6314,.8224],[.6729,.8341],[.6794,.8384],[.687,.851],[.6909,.8528]]]},"al-hala-3":{aspect:1.21717,rings:[[[.24,.6905],[.2314,.6896],[.2243,.6844],[.2111,.6835],[.2,.6774],[.18,.6775],[.1686,.6838],[.1471,.6838],[.1214,.6623],[.1065,.6348],[.1045,.5809],[.0875,.5548],[.0811,.5287],[.0799,.447],[.0701,.4157],[.0658,.3878],[.0663,.3722],[.0726,.3357],[.0731,.2974],[.0762,.2817],[.0771,.2604],[.0854,.2296],[.0986,.2054],[.1071,.1951],[.1119,.1791],[.1122,.167],[.1057,.1391],[.1062,.127],[.11,.1139],[.1214,.0982],[.1386,.0836],[.1471,.0854],[.1571,.1146],[.1747,.1461],[.2026,.1843],[.2187,.2313],[.2266,.24],[.2346,.247],[.2471,.249],[.2543,.2542],[.3029,.2551],[.3114,.2606],[.3286,.2617],[.34,.2679],[.3514,.2673],[.38,.249],[.3857,.2496],[.3933,.2574],[.4037,.2852],[.4186,.3086],[.4301,.3583],[.4307,.3861],[.4278,.4],[.4267,.4226],[.4171,.4713],[.4166,.4887],[.42,.5014],[.4371,.5212],[.4409,.5287],[.4418,.5739],[.4369,.5965],[.4229,.623],[.4186,.6293],[.407,.6365],[.3943,.6386],[.3871,.6438],[.3729,.6451],[.3671,.6498],[.3574,.6522],[.3343,.6697],[.3193,.6713],[.31,.6771],[.27,.6776],[.2614,.6832],[.25,.6847],[.24,.6905]],[[.1079,.4052],[.12,.3979],[.1357,.3932],[.1408,.3878],[.1443,.3658],[.1607,.3391],[.1626,.3322],[.1605,.3061],[.1569,.3009],[.1543,.3002],[.14,.3075],[.1349,.313],[.1277,.3322],[.0936,.3913],[.0937,.3965],[.0986,.4028],[.1079,.4052]],[[.79,.915],[.7614,.9148],[.7529,.9092],[.73,.9082],[.7186,.902],[.6843,.9013],[.6381,.8765],[.6214,.8743],[.61,.8673],[.5914,.8481],[.5801,.8191],[.5793,.7948],[.5911,.7461],[.6029,.7278],[.6046,.72],[.6041,.6957],[.5939,.6417],[.5943,.5835],[.5983,.5617],[.6097,.527],[.6228,.4957],[.6286,.4872],[.65,.486],[.6614,.4919],[.6671,.4923],[.6771,.4864],[.6929,.4851],[.6986,.48],[.7086,.4816],[.7357,.4774],[.7486,.4689],[.7529,.4604],[.7629,.466],[.7873,.4643],[.7914,.4574],[.8043,.415],[.8252,.3774],[.8314,.3712],[.8471,.344],[.8543,.3363],[.8629,.3148],[.8668,.3096],[.87,.3092],[.8859,.3252],[.8897,.3391],[.8902,.3565],[.8842,.3826],[.8843,.391],[.9101,.44],[.9185,.4696],[.9223,.4887],[.9269,.553],[.9333,.5983],[.9292,.633],[.923,.6591],[.9227,.727],[.9159,.7774],[.9152,.8017],[.9138,.807],[.9022,.8191],[.8923,.8678],[.8828,.8852],[.87,.9002],[.8157,.9021],[.79,.915]],[[.3356,.4435],[.3443,.4425],[.3557,.4328],[.3757,.4343],[.3799,.4296],[.3736,.4035],[.364,.3878],[.3657,.3846],[.3714,.3868],[.3743,.3836],[.3757,.3809],[.3733,.3757],[.3657,.3697],[.3543,.3748],[.3457,.3735],[.33,.3762],[.3214,.3744],[.3137,.3704],[.31,.3609],[.3014,.3529],[.2846,.36],[.2788,.367],[.2763,.3774],[.28,.4065],[.2871,.4139],[.3029,.4154],[.3171,.4212],[.3209,.4261],[.3221,.4348],[.3257,.4402],[.33,.4447],[.3356,.4435]],[[.2923,.5183],[.2962,.513],[.2978,.4922],[.291,.4783],[.2814,.4687],[.2529,.4543],[.2371,.4554],[.1971,.4477],[.1886,.4483],[.1843,.4539],[.1857,.4659],[.1929,.4734],[.21,.4755],[.2314,.4833],[.2657,.5021],[.2743,.5132],[.2923,.5183]],[[.1979,.6348],[.2185,.6278],[.2214,.6226],[.2187,.6122],[.1986,.5877],[.1843,.5474],[.1757,.5389],[.1629,.5369],[.1586,.5426],[.1573,.5548],[.1509,.5757],[.1576,.5843],[.1615,.5965],[.1771,.6148],[.186,.633],[.19,.6362],[.1979,.6348]],[[.3315,.6278],[.3392,.6139],[.3457,.6097],[.37,.6076],[.3771,.6014],[.3857,.6039],[.3914,.6019],[.3974,.593],[.3968,.5791],[.4036,.5583],[.403,.5548],[.3943,.5458],[.3757,.5382],[.3614,.5393],[.3582,.5443],[.3567,.56],[.3496,.5687],[.3387,.5965],[.3243,.6043],[.3198,.6104],[.3183,.6191],[.3196,.6226],[.3243,.6271],[.3315,.6278]],[[.8971,.6313],[.9002,.6243],[.8883,.6052],[.8825,.5913],[.8671,.5703],[.8598,.553],[.8557,.5487],[.8457,.5481],[.8425,.553],[.8448,.5635],[.8587,.5913],[.8614,.6149],[.8671,.6203],[.8971,.6313]],[[.6357,.6696],[.6471,.659],[.66,.6562],[.6743,.6638],[.6886,.6631],[.701,.64],[.7143,.6365],[.72,.6293],[.7243,.6305],[.73,.6278],[.734,.6226],[.7365,.6104],[.7357,.5814],[.7271,.572],[.72,.5687],[.71,.5686],[.6814,.5923],[.6757,.5901],[.6657,.5956],[.6543,.5961],[.6429,.6013],[.627,.6365],[.6286,.6609],[.6314,.6667],[.6357,.6696]],[[.7316,.7374],[.7857,.7042],[.8014,.7013],[.8071,.6965],[.8214,.6959],[.8271,.6887],[.8275,.6765],[.8214,.6704],[.8129,.6701],[.8014,.6764],[.7943,.6708],[.78,.6763],[.7543,.6779],[.7329,.6959],[.7206,.713],[.7168,.7339],[.7214,.7388],[.7316,.7374]],[[.8189,.8591],[.8428,.8261],[.8443,.8185],[.85,.8137],[.8578,.8017],[.8587,.7948],[.8562,.7896],[.8576,.7843],[.8546,.7739],[.8496,.7583],[.8429,.7508],[.8286,.7535],[.8238,.7583],[.8148,.7722],[.8131,.7896],[.804,.8157],[.7912,.8296],[.789,.8487],[.7917,.8539],[.7971,.8574],[.8189,.8591]],[[.6886,.8574],[.6958,.8504],[.6974,.84],[.6806,.8209],[.6677,.7896],[.6643,.7741],[.6614,.7705],[.65,.7652],[.6314,.7726],[.6186,.7745],[.6129,.7809],[.6128,.7843],[.6206,.7983],[.6231,.8087],[.6227,.8226],[.6271,.8291],[.6729,.8419],[.6886,.8574]]]},"al-mona-1":{aspect:1.47466,rings:[[[.78,.7139],[.7514,.7135],[.7301,.7053],[.6914,.6812],[.67,.6802],[.6557,.6756],[.6329,.6564],[.6139,.6316],[.6057,.6253],[.5943,.6207],[.5686,.6202],[.5614,.6151],[.56,.5326],[.5493,.4632],[.5491,.4274],[.5529,.4126],[.5633,.3979],[.5964,.3642],[.61,.3461],[.6233,.3158],[.6293,.2779],[.6293,.2421],[.6267,.2295],[.6268,.1853],[.6358,.1621],[.6443,.1514],[.6729,.136],[.73,.1233],[.7757,.0948],[.7929,.0942],[.8171,.1069],[.8457,.1371],[.8729,.1595],[.8844,.1747],[.8912,.1895],[.8949,.2021],[.8978,.2253],[.9012,.2737],[.9169,.3221],[.921,.3537],[.931,.3853],[.934,.4042],[.9341,.4295],[.9282,.4611],[.9155,.4842],[.9095,.5011],[.9093,.5137],[.912,.5284],[.9114,.5768],[.906,.5958],[.8936,.6253],[.8829,.6683],[.8686,.6796],[.8286,.6921],[.8129,.7021],[.78,.7139]],[[.7154,.6232],[.77,.5931],[.7843,.5929],[.8243,.6087],[.8329,.6058],[.8406,.5958],[.8483,.5705],[.8487,.5453],[.8475,.52],[.8385,.4632],[.8384,.4442],[.8579,.3832],[.864,.3432],[.8632,.3179],[.8419,.2463],[.8337,.2253],[.8229,.2116],[.8114,.2028],[.7829,.1889],[.7157,.1754],[.6957,.1829],[.6797,.2021],[.6742,.2463],[.6832,.2926],[.683,.3137],[.6792,.3305],[.6646,.3684],[.6618,.3832],[.6616,.4063],[.6593,.4189],[.64,.4549],[.6332,.4968],[.6209,.5242],[.619,.5347],[.6208,.5474],[.6271,.5628],[.6486,.5964],[.66,.6088],[.6714,.6175],[.6843,.6229],[.7154,.6232]],[[.3614,.9014],[.3543,.9015],[.3343,.8867],[.3229,.8821],[.2857,.8965],[.2671,.8966],[.2286,.8641],[.2186,.8598],[.1914,.8595],[.1757,.8555],[.1529,.8427],[.1414,.8345],[.122,.8084],[.1095,.7874],[.0984,.7621],[.0686,.725],[.0645,.7095],[.0721,.6695],[.0755,.6253],[.0785,.6126],[.0929,.5809],[.1044,.5642],[.113,.5453],[.1166,.5305],[.1202,.4926],[.1314,.4544],[.1457,.4306],[.1971,.3758],[.21,.3588],[.2271,.3247],[.2457,.2996],[.2686,.2853],[.2871,.281],[.31,.2806],[.32,.2772],[.3514,.2774],[.3629,.2825],[.3807,.2989],[.3996,.3389],[.4157,.3604],[.44,.3822],[.4687,.4211],[.4767,.4379],[.4764,.4653],[.47,.4821],[.4445,.5326],[.4336,.5621],[.4273,.5958],[.4274,.6126],[.4305,.6295],[.4543,.6867],[.4576,.7095],[.4543,.7337],[.4369,.7768],[.4181,.8063],[.4092,.8147],[.3924,.8379],[.3757,.8893],[.3686,.8988],[.3614,.9014]],[[.2821,.8105],[.3014,.8035],[.3214,.7899],[.3386,.7751],[.3462,.7621],[.3483,.7516],[.3487,.7095],[.3555,.6779],[.3537,.6274],[.3643,.5947],[.3697,.5874],[.3736,.5389],[.3717,.5284],[.3817,.5074],[.4079,.4695],[.4144,.4463],[.4143,.4358],[.41,.4209],[.3986,.4038],[.39,.3954],[.3243,.3556],[.2971,.3473],[.2871,.3477],[.26,.3638],[.2171,.4074],[.2057,.4239],[.1894,.4674],[.184,.4989],[.1836,.5242],[.1801,.5474],[.1761,.56],[.1392,.6253],[.1279,.6547],[.1242,.6737],[.1283,.6926],[.1386,.7058],[.1757,.7129],[.1829,.7189],[.2097,.7705],[.2271,.7916],[.2571,.8088],[.2821,.8105]]]},"al-safeya-1":{aspect:1.16805,rings:[[[.6957,.7151],[.6843,.7153],[.6743,.7094],[.6543,.6764],[.623,.6427],[.6184,.6344],[.6149,.6227],[.6151,.606],[.6186,.5951],[.6307,.5776],[.6362,.5659],[.6394,.5526],[.6301,.5292],[.61,.5008],[.6009,.4758],[.6068,.4508],[.6214,.4342],[.6572,.4157],[.6727,.4023],[.6727,.3973],[.6681,.3907],[.6626,.3756],[.6621,.3673],[.6657,.3548],[.6752,.3372],[.6764,.3205],[.6835,.3105],[.6833,.3055],[.6771,.3035],[.6386,.3121],[.6243,.3125],[.5986,.321],[.59,.3209],[.5829,.3172],[.5793,.3105],[.5761,.2938],[.5757,.2805],[.5649,.2104],[.5642,.187],[.5557,.1792],[.5443,.1818],[.52,.1814],[.5154,.177],[.515,.1703],[.52,.1645],[.5329,.1612],[.55,.1609],[.5579,.1569],[.5603,.1519],[.5597,.1336],[.5632,.1269],[.57,.1229],[.6929,.0954],[.7571,.0783],[.7729,.0751],[.7914,.0755],[.7976,.0835],[.8034,.1202],[.8094,.182],[.8145,.2104],[.8174,.2521],[.8136,.2604],[.8071,.2643],[.7171,.289],[.7122,.2922],[.7115,.2955],[.7153,.3072],[.7227,.3239],[.7235,.3422],[.7308,.3556],[.7339,.3689],[.7321,.3856],[.74,.3921],[.7829,.3925],[.7986,.3986],[.8107,.4073],[.8429,.4413],[.8695,.4558],[.8957,.4774],[.9034,.4908],[.9071,.5301],[.9129,.5426],[.9247,.5593],[.9281,.5693],[.934,.6093],[.934,.6227],[.9271,.6374],[.898,.6611],[.88,.683],[.8614,.697],[.8429,.7007],[.82,.695],[.7971,.6949],[.7586,.702],[.7243,.6979],[.7071,.705],[.6957,.7151]],[[.5974,.2471],[.5939,.207],[.5912,.1987],[.5946,.1853],[.5935,.1636],[.5957,.1583],[.6314,.1461],[.73,.1235],[.7814,.108],[.7878,.1102],[.7893,.1302],[.7971,.1355],[.7989,.1319],[.7938,.0868],[.79,.0852],[.5814,.1381],[.5791,.1419],[.5792,.1486],[.5901,.2404],[.5929,.2465],[.5974,.2471]],[[.6387,.2588],[.6871,.2415],[.7229,.2342],[.7278,.2304],[.7295,.222],[.7343,.2178],[.7471,.2196],[.7514,.2181],[.7536,.212],[.7535,.1853],[.751,.1753],[.7506,.1469],[.7459,.1369],[.7414,.1353],[.7271,.1404],[.7157,.1397],[.6257,.1617],[.6171,.1659],[.6142,.1753],[.6208,.187],[.6213,.2087],[.6256,.2154],[.6264,.2538],[.63,.258],[.6387,.2588]],[[.6163,.3038],[.8086,.2557],[.8123,.2487],[.8094,.222],[.8057,.22],[.8006,.2287],[.7988,.2371],[.7914,.2426],[.7643,.2494],[.7514,.2465],[.6314,.2773],[.6143,.285],[.6097,.2838],[.6056,.2738],[.5957,.2699],[.5943,.2742],[.6019,.2805],[.6039,.3005],[.6086,.3044],[.6163,.3038]],[[.2943,.9222],[.2871,.9229],[.2743,.9197],[.2286,.9027],[.1729,.9052],[.1629,.9001],[.1371,.8939],[.1143,.8931],[.1029,.8872],[.0968,.8815],[.0937,.8748],[.089,.8447],[.0654,.788],[.0649,.7613],[.0686,.752],[.0757,.7441],[.0971,.7299],[.1129,.7129],[.117,.7045],[.1174,.6694],[.1092,.6361],[.1094,.621],[.1133,.6093],[.1186,.6015],[.1257,.5959],[.1443,.5857],[.1686,.5795],[.1843,.5788],[.2071,.5706],[.2091,.5626],[.2065,.5509],[.2068,.5376],[.2224,.5092],[.2235,.4958],[.2283,.4808],[.2271,.4758],[.2214,.4725],[.1257,.4724],[.1205,.4708],[.115,.4641],[.112,.4541],[.112,.2788],[.1157,.2688],[.1229,.2624],[.15,.259],[.1686,.2619],[.2086,.259],[.3557,.259],[.3643,.2623],[.3699,.2705],[.3703,.3272],[.373,.3406],[.3731,.4457],[.3693,.4624],[.3629,.4688],[.3486,.4724],[.2657,.4727],[.2629,.4746],[.262,.4808],[.2652,.5058],[.2774,.5292],[.2811,.5442],[.2714,.578],[.2857,.5874],[.3114,.5952],[.3314,.6075],[.3545,.6611],[.3825,.6978],[.3943,.7195],[.3949,.7513],[.3844,.7846],[.3896,.8063],[.3896,.8297],[.3845,.8431],[.3807,.8681],[.3718,.8815],[.3471,.8912],[.3114,.9158],[.2943,.9222]],[[.3432,.3306],[.3519,.3239],[.3554,.3038],[.3553,.2855],[.3514,.2816],[.3429,.2822],[.3343,.2739],[.1457,.2759],[.1329,.2782],[.1295,.2838],[.129,.3155],[.1314,.3196],[.1336,.3172],[.1342,.3038],[.1371,.301],[.2471,.2926],[.3357,.2921],[.3375,.2972],[.3291,.3038],[.3307,.3139],[.3293,.3239],[.3357,.3293],[.3432,.3306]],[[.2891,.4174],[.3157,.4169],[.3214,.4152],[.3233,.4124],[.3236,.3272],[.32,.3172],[.3157,.3154],[.2457,.3137],[.1743,.3162],[.1657,.3223],[.1645,.409],[.1675,.4157],[.1843,.4178],[.2891,.4174]],[[.1991,.4541],[.2329,.451],[.2657,.4516],[.28,.4491],[.3043,.4516],[.34,.4503],[.3514,.4472],[.3533,.4391],[.3574,.4341],[.3543,.43],[.3357,.436],[.3243,.4353],[.3171,.4374],[.2571,.4336],[.1486,.4362],[.1386,.4342],[.1314,.4249],[.1279,.4274],[.1268,.4491],[.1314,.4548],[.1991,.4541]],[[.7827,.6644],[.807,.6511],[.8301,.6244],[.8486,.618],[.8714,.617],[.8786,.613],[.8807,.6093],[.8776,.5977],[.8636,.571],[.8405,.5476],[.8297,.5309],[.8254,.5075],[.8136,.4791],[.8057,.4707],[.7729,.4473],[.7529,.437],[.7343,.4372],[.6971,.4464],[.6714,.4556],[.6619,.4624],[.6566,.4708],[.6597,.4825],[.68,.5025],[.6893,.5192],[.6902,.5442],[.7007,.5743],[.701,.596],[.7036,.606],[.7038,.6344],[.7071,.643],[.7186,.6525],[.7471,.6646],[.7827,.6644]],[[.2334,.8681],[.2414,.8659],[.2614,.8523],[.2857,.841],[.32,.8489],[.3329,.8452],[.3362,.8414],[.3369,.8247],[.3335,.8063],[.3177,.7646],[.3177,.7346],[.323,.7112],[.3228,.7012],[.319,.6895],[.2939,.6477],[.2771,.6304],[.2671,.6269],[.25,.6265],[.2414,.6238],[.1843,.624],[.1743,.6276],[.1687,.6327],[.1622,.6477],[.1629,.6552],[.1754,.6795],[.1757,.6995],[.1652,.7329],[.1644,.7629],[.157,.7796],[.1558,.7997],[.1458,.8214],[.1456,.8314],[.1524,.8431],[.1618,.8531],[.1857,.8661],[.1971,.8697],[.2334,.8681]],[[.2051,.8948],[.22,.8924],[.2227,.8898],[.22,.8868],[.2,.8867],[.1829,.8836],[.1486,.8681],[.1314,.8643],[.1171,.8558],[.1086,.8556],[.105,.8598],[.1069,.8664],[.1143,.8722],[.1471,.8757],[.183,.8948],[.2051,.8948]]]},"al-sondos-1":{aspect:1.41944,rings:[[[.71,.6717],[.68,.6722],[.6386,.6537],[.6129,.6484],[.5957,.6357],[.5867,.6146],[.5854,.5842],[.5598,.5213],[.5535,.497],[.5497,.4726],[.5498,.4564],[.5562,.43],[.5796,.3813],[.5919,.3448],[.5924,.3083],[.5948,.2961],[.5924,.2819],[.5925,.2272],[.6019,.2008],[.6104,.1846],[.63,.1638],[.6829,.1323],[.7114,.1194],[.73,.1184],[.7457,.1047],[.7657,.0959],[.7829,.0916],[.7943,.092],[.8043,.0964],[.8148,.1055],[.8257,.1334],[.8457,.1493],[.8599,.1684],[.8692,.1927],[.8735,.2231],[.8797,.2475],[.8989,.2819],[.927,.3428],[.9333,.3671],[.9339,.3773],[.9336,.4037],[.9249,.4503],[.9339,.5051],[.9337,.5335],[.9281,.5659],[.9274,.5862],[.9205,.6045],[.9114,.6162],[.88,.6345],[.8443,.6598],[.8243,.6682],[.7914,.6687],[.7557,.6503],[.7457,.6492],[.74,.6504],[.7229,.6673],[.71,.6717]],[[.32,.9049],[.3071,.9053],[.2957,.8976],[.2886,.8875],[.28,.8863],[.2714,.8872],[.2429,.9014],[.2257,.906],[.2,.906],[.17,.8935],[.1386,.8714],[.1057,.8577],[.0957,.8497],[.087,.8337],[.0826,.8032],[.0709,.7586],[.0768,.6836],[.0731,.6633],[.065,.6369],[.0649,.5903],[.1246,.4462],[.1414,.3868],[.1509,.3692],[.1729,.3455],[.2029,.3281],[.2186,.3139],[.2371,.3018],[.2543,.2934],[.2757,.2937],[.3557,.3336],[.4075,.3651],[.4257,.3879],[.4364,.4199],[.4367,.4523],[.4248,.5193],[.4251,.5355],[.4314,.564],[.4501,.6045],[.4657,.6297],[.4702,.6511],[.4667,.6815],[.4605,.7059],[.4435,.7546],[.4372,.7789],[.4344,.8073],[.4363,.8215],[.4286,.8513],[.4229,.858],[.41,.8661],[.3743,.8796],[.3529,.8934],[.3343,.9014],[.32,.9049]]]}},dM=`
  uniform float uAspect;
  varying vec2 vUv; varying vec3 vN; varying vec3 vObjN; varying vec3 vPos;
  void main(){
    vUv = vec2(position.x + .5, position.y * uAspect + .5);
    vObjN = normal; vN = normalize(normalMatrix * normal); vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,pM=`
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
`;function mM(r){const t=160/Math.max(r.width,r.height),n=Math.max(1,Math.round(r.width*t)),i=Math.max(1,Math.round(r.height*t)),s=document.createElement("canvas");s.width=n,s.height=i;const a=s.getContext("2d");a.drawImage(r,0,0,n,i);const o=a.getImageData(0,0,n,i).data,l=new Int32Array(n*i).fill(-1),c=[];for(let f=0;f<n*i;f++){if(l[f]!==-1||o[f*4+3]<128)continue;const h=c.length,m=[f];let _=0,p=n,g=i,y=0,M=0,x=0;for(l[f]=h;m.length;){const E=m.pop(),b=E%n,v=E/n|0;_++,x+=b,p=Math.min(p,b),y=Math.max(y,b),g=Math.min(g,v),M=Math.max(M,v);for(const S of[E-1,E+1,E-n,E+n])S<0||S>=n*i||l[S]!==-1||o[S*4+3]<128||S===E-1&&b===0||S===E+1&&b===n-1||(l[S]=h,m.push(S))}c.push({n:_,x0:p/n,x1:(y+1)/n,y0:g/i,y1:(M+1)/i,cx:x/_/n})}const u=Math.max(...c.map(f=>f.n),1);return c.filter(f=>f.n>u*.18).sort((f,h)=>f.cx-h.cx).map(f=>{const h=f.y0+(f.y1-f.y0)*.2;let m=null;for(let _=h;_<f.y0+(f.y1-f.y0)*.45&&!m;_+=1/i){const p=Math.min(i-1,Math.round(_*i));let g=-1,y=1e9;for(let M=Math.round(f.x0*n);M<f.x1*n;M++){const x=p*n+M;if(o[x*4+3]<200)continue;const E=Math.abs(M/n-f.cx);E<y&&(y=E,g=M)}g>=0&&(m={x:g/n,y:p})}return{...f,px:m?m.x:f.cx,py:m?m.y/i:h,size:Math.max(f.x1-f.x0,(f.y1-f.y0)*.8)}})}function gM(r,e,t){const i=256/Math.max(r.width,r.height),s=Math.max(1,Math.round(r.width*i)),a=Math.max(1,Math.round(r.height*i)),o=document.createElement("canvas");o.width=s,o.height=a;const l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(r,0,0,s,a);const c=l.getImageData(0,0,s,a).data,u=new Float32Array(s*a),d=new Float32Array(s*a),f=new Int16Array(s*a).fill(-1),h=e.map(()=>({g:0,w:0}));for(let g=0;g<a;g++)for(let y=0;y<s;y++){const M=g*s+y;if(c[M*4+3]<128)continue;const x=c[M*4]/255,E=c[M*4+1]/255,b=c[M*4+2]/255,v=.299*x+.587*E+.114*b,S=x-b,C=Math.max(x,E,b)-Math.min(x,E,b);let A=-1;S>.12&&v>.32&&C<.55?A=1:S<.05&&v>.5&&C<.1&&(A=0);const N=e.findIndex(L=>y/s>=L.x0&&y/s<=L.x1&&g/a>=L.y0&&g/a<=L.y1);f[M]=N,!(A<0)&&(u[M]=A,d[M]=1,N>=0&&(h[N].g+=A,h[N].w+=1))}const m=(g,y)=>{const M=new Float32Array(g.length);for(let x=0;x<a;x++){let E=0;for(let b=-y;b<s;b++)b+y<s&&(E+=g[x*s+b+y]),b-y-1>=0&&(E-=g[x*s+b-y-1]),b>=0&&(M[x*s+b]=E)}for(let x=0;x<s;x++){let E=0;for(let b=-y;b<a;b++)b+y<a&&(E+=M[(b+y)*s+x]),b-y-1>=0&&(E-=M[(b-y-1)*s+x]),b>=0&&(g[b*s+x]=E)}};for(let g=0;g<3;g++)m(u,6),m(d,6);const _=l.createImageData(s,a);for(let g=0;g<s*a;g++){let y=d[g]>.001?u[g]/d[g]:.5;const M=f[g];if(M>=0&&h[M].w>20){const x=h[M].g/h[M].w;x>.62?y=1:x<.22&&(y=0)}y=Math.max(0,Math.min(1,(y-.5)*1.6+.5)),t.includes("silver")?t.includes("gold")||(y=0):y=1,_.data[g*4]=_.data[g*4+1]=_.data[g*4+2]=Math.round(y*255),_.data[g*4+3]=255}l.putImageData(_,0,0);const p=new hv(o);return p.colorSpace=nr,p}function _M(r,e){var o;const t=(((o=fM[r])==null?void 0:o.rings)||[]).map(l=>l.map(([c,u])=>new Te(c-.5,(.5-u)/e))),n=(l,c)=>{let u=!1;for(let d=0,f=c.length-1;d<c.length;f=d++){const h=c[d],m=c[f];h.y>l.y!=m.y>l.y&&l.x<(m.x-h.x)*(l.y-h.y)/(m.y-h.y)+h.x&&(u=!u)}return u},i=l=>Math.abs(ar.area(l)),s=t.map((l,c)=>{const u=t.map((d,f)=>f!==c&&i(d)>i(l)&&n(l[0],d)?f:-1).filter(d=>d>=0);return{r:l,depth:u.length,parent:u.sort((d,f)=>i(t[d])-i(t[f]))[0]}}),a=new Map;return s.forEach((l,c)=>{if(l.depth%2===0){const u=ar.isClockWise(l.r)?[...l.r].reverse():l.r;a.set(c,new bm(u))}}),s.forEach(l=>{if(l.depth%2===1&&a.has(l.parent)){const c=ar.isClockWise(l.r)?l.r:[...l.r].reverse();a.get(l.parent).holes.push(new gh(c))}}),[...a.values()]}async function vM(r,e,{metals:t=["silver","gold"],key:n,thick:i=.06,posts:s=!0}={}){const a=e.material.uniforms.uMap.value,o=a.image,l=o.width/o.height;a.generateMipmaps=!0,a.minFilter=sr,a.needsUpdate=!0;const c=mM(o),d=(c.length?c.reduce((b,v)=>b+v.size,0)/c.length:.5)*i,f=e.material.uniforms,h=gM(o,c,t),m=new Ba;r.scene.remove(e),m.add(e),e.position.z=d/2+d*.02,e.material.depthWrite=!0;const _=Math.min(d*.22,.0016),p=new df(_M(n,l),{depth:d-_*2,steps:1,curveSegments:1,bevelEnabled:!0,bevelThickness:_,bevelSize:_,bevelOffset:-_,bevelSegments:2});p.translate(0,0,-(d-_*2)/2),p.computeVertexNormals();const g=new Wi(p,new fr({vertexShader:dM,fragmentShader:pM,uniforms:{uMap:{value:a},uMetalMap:{value:h},uAspect:{value:l},uLight:f.uLight,uLightColor:f.uLightColor,uAmbient:f.uAmbient,uGloss:f.uGloss}}));m.add(g);const y=new Zv({color:12894651,specular:16777215,shininess:70}),M=s?c.map(b=>{const v=b.size*.011,S=b.size*.3,C=new Wi(new uf(v,v,S,14),y);return C.rotation.x=Math.PI/2,C.position.set(b.px-.5,(.5-b.py)/l,-d/2-S/2),m.add(C),C}):[],x=new ax(16777215,.55),E=new sx(16777215,1.6);return r.scene.add(m,x,E),{group:m,aspect:l,parts:c,place({x:b,y:v,w:S,rx:C=0,ry:A=0,light:N}){m.scale.set(S,S,S),e.scale.set(1,1/l,1),m.position.set(b-r.w/2,r.h/2-v,0),m.rotation.set(C,A,0),N&&E.position.set(N.x,N.y,1)},dispose(){r.scene.remove(m,x,E),p.dispose(),g.material.dispose(),M.forEach(b=>b.geometry.dispose()),y.dispose(),h.dispose()}}}const Xm="ds-bag-v1";let wi=xM();const bh=new Set;function xM(){try{return JSON.parse(localStorage.getItem(Xm))||[]}catch{return[]}}function iu(){localStorage.setItem(Xm,JSON.stringify(wi)),bh.forEach(r=>r(wi))}const ti={get items(){return wi.map(r=>({...r,piece:ai.find(e=>e.id===r.id)})).filter(r=>r.piece)},add(r){const e=wi.find(t=>t.id===r);e?e.qty++:wi.push({id:r,qty:1}),iu()},set(r,e){wi=e<=0?wi.filter(t=>t.id!==r):wi.map(t=>t.id===r?{...t,qty:e}:t),iu()},clear(){wi=[],iu()},count(){return wi.reduce((r,e)=>r+e.qty,0)},subtotal(){return this.items.reduce((r,e)=>r+e.piece.price*e.qty,0)},shipping(r){const e=ua.find(t=>t.id===r)||ua[0];return this.items.length?e.fee:0},on(r){return bh.add(r),()=>bh.delete(r)}};function yM(){const r=document.querySelector(".bag"),e=r.querySelector(".bag__items"),t=r.querySelector(".bag__foot"),n=()=>{r.classList.add("is-open"),r.setAttribute("aria-hidden","false")},i=()=>{r.classList.remove("is-open"),r.setAttribute("aria-hidden","true")};document.addEventListener("click",a=>{a.target.closest("[data-open-bag]")&&n(),a.target.closest("[data-close-bag]")&&i();const o=a.target.closest("[data-qty]");if(o){const[l,c]=o.dataset.qty.split(":"),u=wi.find(d=>d.id===l);u&&ti.set(l,u.qty+Number(c))}}),addEventListener("keydown",a=>a.key==="Escape"&&i()),addEventListener("hashchange",i);const s=()=>{document.querySelectorAll("[data-bag-count]").forEach(o=>o.textContent=ti.count()),document.querySelectorAll("[data-bag-count-pad]").forEach(o=>o.textContent=String(ti.count()));const a=ti.items;if(!a.length){e.innerHTML='<div class="bag__empty"><p class="ital" style="font-size:22px">Your tale has not begun yet.</p><p class="label" style="margin-top:12px">The bag is empty</p></div>',t.innerHTML='<a class="btn btn--block" href="#/collection" data-close-bag>Discover the collection</a>';return}e.innerHTML=a.map(({piece:o,qty:l})=>`
      <div class="bag__item">
        <img src="${o.media.pack[0].src}" alt="${o.name}" />
        <div><div class="display">${o.name}</div><div class="label" style="opacity:.6">${o.finish}</div>
          <div class="qty"><button data-qty="${o.id}:-1" aria-label="One less">−</button>${l}<button data-qty="${o.id}:1" aria-label="One more">+</button></div></div>
        <div>${Dn(o.price*l)}</div>
      </div>`).join(""),t.innerHTML=`
      <div class="row-sb"><span class="label">Subtotal</span><span>${Dn(ti.subtotal())}</span></div>
      <p class="note">Delivery anywhere in Egypt is included.</p>
      <a class="btn btn--solid btn--block" href="#/checkout" data-close-bag>Checkout</a>`};return ti.on(s),s(),{open:n,close:i}}const ru={gold:["14K gold plating","#d9b25e"],silver:["925 sterling silver","#c9c9c6"],enamel:["Black enamel","#1e1f22"],brown:["Earth enamel","#5a3424"],gems:["Gemstones","conic-gradient(#c0392b,#2e5fb8,#2f8f5b,#e0a43a,#c0392b)"]},SM={"al-amarna":.045,"al-hala":.055,"al-mona":.07,"al-elham":.06,"al-sondos":.085,"al-amina":.06,"al-amal":.07,"al-safeya":.055},qm={"al-amarna":["silver","gold","gems"],"al-hala":["enamel","gold","gems"],"al-mona":["gold"],"al-elham":["silver","gold","gems"],"al-sondos":["silver","gold"],"al-amina":["silver","gold","brown"],"al-amal":["silver","gold"],"al-safeya":["silver","gold","gems"]};function MM(r){const e=ai.findIndex(a=>a.id===r),t=ai[e];if(!t)return null;const n=ai[(e+1)%ai.length],i=qm[t.id]||[],s=[...t.media.pack.map(a=>({...a,kind:"pack"})),...t.media.worn.slice(0,3).map(a=>({...a,kind:"worn"}))];return`
  <section class="piece">
    <div class="piece__view" style="background:${bo.daylight.bg}">
      <div class="piece__shadow"></div>
      <canvas aria-label="${t.name}, drag to turn it in the light"></canvas>
      <div class="worn-layer"><img alt="${t.name} worn by the model" /></div>
      <span class="label vlabel">Light study</span>
      <div class="piece__lights" role="group" aria-label="Lighting">
        ${Object.entries(bo).map(([a,o],l)=>`<button class="chip${l?"":" is-on"}" data-light="${a}">${o.label}</button>`).join("")}
      </div>
      <span class="label vhint">${matchMedia("(pointer: coarse)").matches?"Tilt your phone or drag to turn it":"Drag to turn it, move to move the light"}</span>
      <div class="piece__dial" aria-live="polite"><button class="chip" data-turn>Turn</button><span class="label" data-angle>Front, 0°</span></div>
      <div class="piece__thumbs">
        ${s.map((a,o)=>`<button class="${o?"":"is-on"}" data-view="${o}" data-kind="${a.kind}" data-src="${a.src}" aria-label="${a.kind==="pack"?"Product view":"Worn view"}"><img src="${a.src}" alt="" /></button>`).join("")}
      </div>
    </div>
    <div class="piece__info">
      <div class="piece__title"><div><span class="label">Beings in Context</span><h1 class="display">${t.name}</h1></div>${Zh(t.id)}</div>
      <p class="piece__line">${t.line}</p>
      <div class="piece__price"><strong>${Dn(t.price)}</strong><span class="label">Pair of earrings</span></div>
      <button class="btn btn--solid btn--block" data-add="${t.id}">Add to bag</button>
      <ul class="piece__perks">
        <li>Complimentary delivery anywhere in Egypt</li>
        <li>Gift-wrapped in the signature box</li>
        <li>Returns within 14 days, <a href="#/returns">details</a></li>
      </ul>
      <a class="piece__advisor" href="#/contact?book=1">Book a private appointment or contact a client advisor</a>
      <p class="piece__story">${t.story}</p>
      <details class="acc" open><summary><span>Product details</span><i></i></summary><div class="acc__body"><dl class="specs">
        <dt>Material</dt><dd>925 sterling silver, finished with 14K gold plating${t.gems?", set with gemstones":""}</dd>
        <dt>Finish</dt><dd>${t.finish}</dd>
        <dt>Weight</dt><dd>${t.weight}</dd>
        <dt>Closure</dt><dd>Push-back post</dd>
        <dt>Made in</dt><dd>${Rr.city}, by hand</dd>
      </dl></div></details>
      <details class="acc"><summary><span>Delivery and returns</span><i></i></summary><div class="acc__body"><p>Included anywhere in Egypt: ${ua.map(a=>`${a.label.toLowerCase().replace(/^cairo/,"Cairo").replace("giza","Giza")} in ${a.eta}`).join(", ")}. Returns within 14 days of delivery, unworn and in the original packaging. <a href="#/delivery">Delivery</a>, <a href="#/returns">Returns</a></p></div></details>
      <details class="acc"><summary><span>Jewellery care</span><i></i></summary><div class="acc__body"><p>Put it on after perfume and creams, keep it dry, store it in its pouch and wipe it with a soft cloth. <a href="#/care">The full care guide</a></p></div></details>
      <div><span class="label">Colours and shades</span>
        <div class="tones">${i.map(a=>`<span class="tone" title="${ru[a][0]}" style="background:${ru[a][1]}"></span>`).join("")}</div>
        <p class="note" style="margin-top:8px">${i.map(a=>ru[a][0]).join(", ")}</p>
      </div>
      <div class="piece__home"><span class="label">Where it lives in the tale</span>
        ${sc(K_(t.id),{focus:t.id,open:!0})}
        <div class="themes">${t.themes.map(a=>`<span class="label">${Z_[a]}</span>`).join("")}</div>
        <a class="btn" href="#/map?focus=${t.id}">See it with the whole collection</a></div>
      <div><span class="label" style="display:block;margin-bottom:12px">Worn</span>
        <div class="worn-grid">${t.media.worn.map(a=>`<img src="${a.src}" alt="${t.name} worn" loading="lazy" />`).join("")}</div></div>
    </div>
  </section>
  <a class="next" href="#/piece/${n.id}"><span class="label">Next tale</span><span class="display">${n.name}</span></a>
  ${oc()}`}function bM(r,e){const t=ai.find(L=>L.id===e),n=r.querySelector(".piece__view"),i=n.querySelector("canvas"),s=n.querySelector(".worn-layer img"),a=[];if(a.push(ac(r.querySelector(".piece__home"),{tapToOpen:!1})),r.querySelector("[data-add]").addEventListener("click",L=>{ti.add(t.id);const k=L.currentTarget;k.textContent="Added, view bag",k.setAttribute("data-open-bag",""),setTimeout(()=>{k.textContent="Add to bag",k.removeAttribute("data-open-bag")},2600)}),!Wm())return i.replaceWith(Object.assign(document.createElement("img"),{src:t.media.pack[0].src,alt:t.name,style:"width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply"})),()=>a.forEach(L=>L());const o=n.querySelector(".piece__shadow"),l=new Vm(i);let c=null,u=null,d=0,f=0,h=0,m=!1,_=0,p=.4,g=.5,y=0,M=null;const x=n.querySelector("[data-angle]"),E=async(L,k)=>{u&&(u.dispose(),l.items=l.items.filter(U=>U!==c),u=null,c=null);const D=L.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/"),z=await l.add(D,{relief:2.4,metal:.9}),W=D.split("/").pop().replace(".webp","");u=await vM(l,z,{key:W,thick:SM[t.id]||.06,metals:(qm[t.id]||[]).filter(U=>U==="gold"||U==="silver")}),c=z,la.fromTo(c.material.uniforms.uOpacity,{value:0},{value:1,duration:.8}),k&&b(Math.PI*2,5.5,.6)},b=(L,k=1.6,D=0)=>{M==null||M.kill();const z={v:d};M=la.to(z,{v:d+L,duration:k,delay:D,ease:"power2.inOut",onUpdate:()=>{d=z.v,y=0},onComplete:()=>M=null})};E(t.media.pack[0].src,!0),n.querySelector("[data-turn]").addEventListener("click",()=>b(Math.PI/2*(Math.round(d/(Math.PI/2))%4===0?2:1)));let v=0,S=!1;a.push(li.on(L=>{S=!0,y=0,p=L.x*1.1,g=.35+L.y})),i.addEventListener("pointerdown",L=>{m=!0,M==null||M.kill(),M=null,_=L.clientX,i.setPointerCapture(L.pointerId)}),i.addEventListener("pointerup",()=>m=!1),i.addEventListener("pointercancel",()=>m=!1),i.addEventListener("pointermove",L=>{const k=i.getBoundingClientRect();p=(L.clientX-k.left)/k.width*2-1,g=-((L.clientY-k.top)/k.height*2-1),y=0,m&&(h=(L.clientX-_)*.008,_=L.clientX)}),n.querySelectorAll("[data-light]").forEach(L=>L.addEventListener("click",()=>{n.querySelectorAll("[data-light]").forEach(k=>k.classList.toggle("is-on",k===L)),l.setLight(L.dataset.light),n.style.transition="background .8s",n.style.background=bo[L.dataset.light].bg,n.style.color=["candle","evening"].includes(L.dataset.light)?"#f0eee9":""})),n.querySelectorAll("[data-view]").forEach(L=>L.addEventListener("click",()=>{n.querySelectorAll("[data-view]").forEach(k=>k.classList.toggle("is-on",k===L)),L.dataset.kind==="worn"?(s.src=L.dataset.src,n.classList.add("is-worn")):(n.classList.remove("is-worn"),E(L.dataset.src))}));const C=Math.PI*2;let A="";const N=performance.now();return l.start(L=>{if(!u)return;const k=(L-N)/1e3;if(y+=1/60,y>2.5&&!m&&!S&&(p=Math.sin(k*.6)*.9,g=.4+Math.cos(k*.45)*.4),v+=((S?li.state.x*1.15:0)-v)*.12,l.pointLight(p,g),!M&&(m||(h*=.95),d+=h,!m&&!S&&Math.abs(h)<.002&&y>4)){const Oe=Math.round(d/Math.PI)*Math.PI;d+=(Oe-d)*.03}f=S?-li.state.y*.25:g*.08;const D=d+v,z=l.w,W=l.h,U=u.aspect,j=Math.min(z*.62,W*.5*U);u.place({x:z/2,y:W*.47,w:j,ry:D,rx:f,light:{x:p,y:g}});const X=Math.abs(Math.cos(D));o.style.width=j*(.12+.78*X)+"px",o.style.top=W*.47+j/U*.5+"px",o.style.transform=`translate(calc(-50% + ${-p*18}px), -50%)`,l.setSheen(.5+Math.sin(D)*.9);const P=Math.round((D%C+C)%C*180/Math.PI/10)*10%360,Se=`${P<=40||P>=320?"Front":P>=140&&P<=220?"Back":"Side"}, ${P}°`;Se!==A&&(x.textContent=Se,A=Se)}),a.push(()=>l.destroy()),()=>a.forEach(L=>L())}const g0=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),EM=["Cairo","Giza","Alexandria","Qalyubia","Sharqia","Dakahlia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","Faiyum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh","North Sinai","South Sinai"],wM=[{id:"card",label:"Card",sub:"Visa, Mastercard, Meeza"},{id:"wallet",label:"Mobile wallet",sub:"Vodafone Cash, Orange, Etisalat, WE Pay, InstaPay"},{id:"installments",label:"Instalments",sub:"valU, Souhoola, bank instalments"},{id:"cod",label:"Cash on delivery",sub:"Cairo and Giza only"}];function TM(){return ti.items.length?`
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
        ${ua.map((r,e)=>`<label class="opt"><input type="radio" name="zone" value="${r.id}" ${e?"":"checked"}><div>${r.label}<small>${r.eta}</small></div><span>${r.fee?"+ "+Dn(r.fee):"Included"}</span></label>`).join("")}
        <div class="f2"><label class="field"><span>Governorate</span><select name="gov">${EM.map(r=>`<option>${r}</option>`).join("")}</select></label>
        <label class="field"><span>City / area</span><input name="city" autocomplete="address-level2" required></label></div>
        <label class="field"><span>Street, building, floor, apartment</span><input name="street" autocomplete="street-address" required></label>
        <label class="field" data-country hidden><span>Country</span><input name="country" autocomplete="country-name" value="Egypt"></label>
        <p class="note">Delivery anywhere in Egypt is included in every price. Each pair ships insured, in the Dina Sallam box and bag.</p>
      </fieldset>

      <fieldset><legend class="label">Payment</legend>
        ${wM.map((r,e)=>`<label class="opt" data-method="${r.id}"><input type="radio" name="method" value="${r.id}" ${e?"":"checked"}><div>${r.label}<small>${r.sub}</small></div><span></span></label>`).join("")}
        <p class="note">Payments are processed by Paymob, licensed by the Central Bank of Egypt. Card details are entered on Paymob's secure page and never reach this site.</p>
      </fieldset>

      <button class="btn btn--solid btn--block" type="submit" data-pay>Pay</button>
      <p class="note" data-msg></p>
    </form>
    <aside class="checkout__sum" data-sum></aside>
  </section>`:'<section class="done"><div><p class="display">Your bag is empty</p><a class="btn" style="margin-top:30px" href="#/collection">Discover the collection</a></div></section>'}function AM(r,e){const t=r.querySelector("form");if(!t)return()=>{};const n=r.querySelector("[data-sum]"),i=()=>Object.fromEntries(new FormData(t)),s=()=>0,a=()=>{const u=ti.subtotal(),d=ti.shipping(i().zone),f=s();return{s:u,sh:d,f,t:u+d+f}},o=()=>{const{s:u,sh:d,f,t:h}=a();n.innerHTML=`<span class="label">Summary</span>
      ${ti.items.map(({piece:p,qty:g})=>`<div class="sum__item"><img src="${p.media.pack[0].src}" alt=""><div><div class="display" style="font-size:26px">${p.name}</div><span class="label" style="opacity:.6">× ${g}</span></div><span>${Dn(p.price*g)}</span></div>`).join("")}
      <div class="row-sb"><span>Subtotal</span><span>${Dn(u)}</span></div>
      <div class="row-sb"><span>Delivery</span><span>${d?Dn(d):"Included"}</span></div>
      ${f?`<div class="row-sb"><span>Cash on delivery fee</span><span>${Dn(f)}</span></div>`:""}
      <div class="row-sb sum__total"><span>Total</span><strong>${Dn(h)}</strong></div>
      <p class="note">Prices include VAT and delivery within Egypt.</p>`,r.querySelector("[data-pay]").textContent=`Pay ${Dn(h)}`;const m=i().zone==="intl";r.querySelector("[data-country]").hidden=!m;const _=r.querySelector('[data-method="cod"]');_.style.display=i().zone==="cairo"?"":"none",i().zone!=="cairo"&&i().method==="cod"&&(t.querySelector('[value="card"]').checked=!0)};t.addEventListener("change",o),o();const l=r.querySelector("[data-applepay]");window.ApplePaySession&&ApplePaySession.canMakePayments&&ApplePaySession.canMakePayments()&&(l.hidden=!1,r.querySelector("[data-applepay-note]").hidden=!0),l.addEventListener("click",()=>c("apple_pay")),t.addEventListener("submit",u=>{u.preventDefault(),c(i().method)});async function c(u){const d=r.querySelector("[data-msg]"),f=i(),h=["first","last","email","phone","city","street"].filter(_=>!String(f[_]||"").trim());if(u!=="apple_pay"&&h.length){d.textContent="Please fill in your name, contact details and address.",t.querySelector(`[name="${h[0]}"]`).focus();return}const m={method:u,customer:{first:f.first,last:f.last,email:f.email,phone:f.phone},address:{zone:f.zone,gov:f.gov,city:f.city,street:f.street,country:f.country},items:ti.items.map(({piece:_,qty:p})=>({id:_.id,name:_.name,price:_.price,qty:p})),totals:a()};d.textContent="Opening secure payment…";try{const _=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)});if(!_.ok)throw new Error("no server");const{redirect:p}=await _.json();location.href=p}catch{sessionStorage.setItem("ds-last-order",JSON.stringify({...m,demo:!0,ref:"DS-"+Date.now().toString(36).toUpperCase()})),ti.clear(),e("#/thank-you")}}return()=>{}}function RM(){let r=null;try{r=JSON.parse(sessionStorage.getItem("ds-last-order"))}catch{}return`<section class="done"><div>
    <img src="/dina-sallam/brand/emblem-ink.png" alt="">
    <span class="label">${r?`Order ${g0(r.ref)}`:"Thank you"}</span>
    <h1 class="display" style="margin:14px 0 18px">Your tale<br/>begins</h1>
    <p class="ital" style="font-size:22px">${r?`Thank you, ${g0(r.customer.first||"friend")}.`:""} A confirmation is on its way.</p>
    ${r&&r.demo?'<p class="note" style="margin-top:18px">Preview mode: no payment was taken. With the Paymob keys in place this step charges the buyer.</p>':""}
    <a class="btn" style="margin-top:34px" href="#/">Back to the tales</a></div></section>`}const CM=wo.find(r=>r.id==="snake"),_0={x:.866,y:.958},PM=r=>r.media.pack[0].src.replace("/dina-sallam/media/pieces/","/dina-sallam/media/cut/");function LM(){return`<section class="tail">
    <div class="tail__head">
      <span class="label">Tale map</span>
      <h1 class="display caps">${Ei.name}</h1>
      <p class="lede">Eight pieces, one tale. Each opens onto its own.</p>
    </div>
    <div class="tail__snake">${sc(CM,{pieces:!1,cls:"logo--dark"})}</div>
    <svg class="tail__line" aria-hidden="true"><path class="tail__path"/></svg>
    ${ai.map((r,e)=>`
    <a class="tail__piece" href="#/piece/${r.id}" style="--i:${e}">
      <i class="tail__thread"></i>
      <img src="${PM(r)}" alt="" draggable="false" />
      <span class="display">${r.name}</span><span class="label">${Dn(r.price)}</span>
    </a>`).join("")}
  </section>`}function DM(r,e){const t=r.querySelector(".tail"),n=t.querySelector(".tail__snake .logo"),i=t.querySelector(".tail__line"),s=i.querySelector("path"),a=[...t.querySelectorAll(".tail__piece")],o=[ac(t,{tapToOpen:!1})];let l={x:0};function c(){const m=t.getBoundingClientRect(),_=innerWidth>860,p=n.getBoundingClientRect(),g=p.left-m.left+p.width*_0.x,y=p.top-m.top+p.height*_0.y,M=[],x=160;if(_){const b=m.width,v=b-60,S=m.height*.26;for(let C=0;C<=x;C++){const A=C/x,N=g+(v-g)*A,L=y+30*Math.sin(A*Math.PI)-(y-S)*A*.55+Math.sin(A*Math.PI*2.6+.3)*m.height*.1*A;M.push([N,L])}}else{const b=m.width,v=m.height,S=v-140;for(let C=0;C<=x;C++){const A=C/x,N=y+(S-y)*A,L=b/2+(g-b/2)*(1-A)**2+Math.sin(A*Math.PI*3.6)*b*.3*Math.min(1,A*4);M.push([L,N])}}i.setAttribute("viewBox",`0 0 ${m.width} ${m.height}`),i.setAttribute("width",m.width),i.setAttribute("height",m.height),s.setAttribute("d","M"+M.map(([b,v])=>`${b.toFixed(1)},${v.toFixed(1)}`).join(" L"));const E=s.getTotalLength();s.style.strokeDasharray=E,s.style.setProperty("--len",E),a.forEach((b,v)=>{const S=s.getPointAtLength(E*(.13+v*(.84/(a.length-1))*.98));b.style.left=S.x+"px",b.style.top=S.y+"px"})}const u=new ResizeObserver(()=>c());u.observe(t),o.push(()=>u.disconnect());const d=n.querySelector("img");d.complete||d.addEventListener("load",c,{once:!0}),c(),requestAnimationFrame(()=>t.classList.add("is-drawn"));const f=()=>a.forEach((m,_)=>m.style.setProperty("--sw",(l.x*(6+_%3*3)).toFixed(2)+"deg"));o.push(li.on(m=>{l={x:m.x,y:m.y},f()}));const h=m=>{li.state.live||(l={x:m.clientX/innerWidth*2-1,y:0},f())};if(addEventListener("pointermove",h,{passive:!0}),o.push(()=>removeEventListener("pointermove",h)),e){const m=a.find(_=>_.getAttribute("href")==="#/piece/"+e);m&&m.classList.add("is-focus")}return()=>o.forEach(m=>m())}const v0="December 2026",NM=[["contact","Contact us"],["faq","FAQ"],["delivery","Delivery"],["returns","Returns"],["care","Jewellery care"],["about","The House"],["terms","Terms of sale"],["privacy","Privacy and cookies"]],su=()=>{const r=['<a href="#/contact">the contact form</a>'];return r.length>1?r.slice(0,-1).join(", ")+" or "+r.at(-1):r[0]},In=(r,e,t=!1)=>`<details class="acc"${t?" open":""}><summary><span>${r}</span><i></i></summary><div class="acc__body">${e}</div></details>`;function Er(r,e,t,n){return`
  <section class="info">
    <aside class="info__nav"><span class="label">May we help you?</span>
      ${NM.map(([i,s])=>`<a href="#/${i}"${i===r?' class="is-on"':""}>${s}</a>`).join("")}
    </aside>
    <article class="info__body">
      <h1 class="display">${e}</h1>
      ${t?`<p class="info__intro ital">${t}</p>`:""}
      ${n}
    </article>
  </section>
  ${oc()}`}const gf={faq:()=>Er("faq","Frequently asked questions","If your question is not here, our client advisors are happy to help.",`
    <h2 class="label info__h">Orders and payment</h2>
    ${In("Which payment methods do you accept?","<p>Apple Pay, Visa, Mastercard and Meeza cards, mobile wallets and instalments through our payment partner Paymob. In Cairo and Giza you can also pay cash on delivery, at no extra cost.</p>",!0)}
    ${In("Are prices final?","<p>Yes. Prices are in Egyptian pounds and include VAT and delivery anywhere in Egypt.</p>")}
    ${In("Is my payment secure?","<p>Payments are processed by Paymob on their secure checkout. Your card details go directly to them and are never seen or stored by us.</p>")}
    <h2 class="label info__h">Delivery</h2>
    ${In("How long does delivery take?",`<p>${ua.map(r=>`${r.label}: ${r.eta}`).join(". ")}. Orders placed before 14:00 on a working day leave the studio the same day when the piece is in stock.</p>`)}
    ${In("Do you deliver outside Egypt?","<p>Not yet. For now we deliver anywhere in Egypt.</p>")}
    ${In("Will my order arrive gift-wrapped?","<p>Every piece arrives in our signature box and pouch. Tell us at checkout if it is a gift and we leave the price out of the parcel.</p>")}
    <h2 class="label info__h">Returns</h2>
    ${In("Can I return a piece?",'<p>Yes, within 14 days of delivery, unworn, in its original condition and packaging, with the protective backs in place. We arrange the pick-up inside Egypt. See <a href="#/returns">Returns</a>.</p>')}
    ${In("What if my piece arrives damaged or has a defect?","<p>Contact us within 30 days of delivery with a photo. We repair, replace or refund it, and collect it at no cost.</p>")}
    <h2 class="label info__h">The pieces</h2>
    ${In("What are the pieces made of?",`<p>${Rr.material} Each piece is cast and finished by hand in Cairo.</p>`)}
    ${In("Will two pieces look exactly the same?","<p>Not exactly. Every piece is finished by hand, so small differences in texture and plating are part of it. The Untold Tales celebrate the imperfections that add allure.</p>")}
    ${In("Are the earrings suitable for sensitive ears?","<p>The posts are 925 sterling silver. If you know you react to certain metals, contact us before ordering and we will tell you exactly what each piece contains.</p>")}
    ${In("Do the earrings come as a pair?","<p>Yes, every price is for the pair. If you lose one, contact us and we will try to make a single for you.</p>")}
    ${In("Will the gold plating last?",'<p>With care, for a long time. Plating wears slowly with friction, perfume and water. Follow our <a href="#/care">care guide</a>, and ask us about re-plating when it is time.</p>')}
    <h2 class="label info__h">Visiting us</h2>
    ${In("Can I see the pieces in person?",'<p>Yes. Book a private appointment in Cairo and we will prepare the collection for you. <a href="#/contact?book=1">Request an appointment</a>.</p>')}`),delivery:()=>Er("delivery","Delivery","Complimentary delivery anywhere in Egypt, with every piece gift-wrapped.",`
    <table class="info__table"><thead><tr><th>Destination</th><th>Time</th><th>Cost</th></tr></thead><tbody>
      ${ua.map(r=>`<tr><td>${r.label}</td><td>${r.eta}</td><td>${r.fee?Dn(r.fee):"Included"}</td></tr>`).join("")}
    </tbody></table>
    <h2 class="label info__h">When your order leaves</h2>
    <p>Orders placed before 14:00 on a working day (Sunday to Thursday) leave the studio the same day when the piece is in stock. You receive the tracking details by email and text message as soon as it ships.</p>
    <h2 class="label info__h">Cash on delivery</h2>
    <p>Available in Cairo and Giza, at no extra cost. Our courier accepts cash or card on the doorstep.</p>
    <h2 class="label info__h">Gifts</h2>
    <p>Every piece arrives in our signature box and pouch. If the order is a gift, say so at checkout: we leave the price out and add a handwritten card with your message.</p>`),returns:()=>Er("returns","Returns","Changed your mind? You have 14 days from delivery.",`
    <h2 class="label info__h">Returns within 14 days</h2>
    <p>You can return any piece within 14 days of receiving it, without giving a reason, as Egypt's Consumer Protection Law (No. 181 of 2018) provides. The piece must be unworn, in its original condition, with its protective backs, box, pouch and receipt or order number.</p>
    <p>For hygiene, we cannot accept earrings that have been worn, unless they are defective.</p>
    <h2 class="label info__h">How to return</h2>
    <ol class="info__steps">
      <li>Contact us through ${su()} with your order number and the piece you want to return.</li>
      <li>Inside Egypt, we arrange a courier to collect it from you at no cost.</li>
      <li>Once the piece arrives and we have checked it, we refund you within 7 working days.</li>
    </ol>
    <h2 class="label info__h">Refunds</h2>
    <p>We refund the full price to the original payment method. Orders paid in cash on delivery are refunded by bank transfer or mobile wallet, as you prefer. Your bank may take a few more days to show the refund.</p>
    <h2 class="label info__h">Exchanges</h2>
    <p>Prefer another piece? Tell us when you start the return and we send the new one as soon as the first is on its way back.</p>
    <h2 class="label info__h">Defective or damaged pieces</h2>
    <p>If a piece arrives damaged or develops a manufacturing defect, contact us within 30 days of delivery with a photo. We repair, replace or refund it, at no cost to you.</p>
`),privacy:()=>Er("privacy","Privacy and cookies",`How we look after your personal data. Last updated ${v0}.`,`
    <h2 class="label info__h">Who we are</h2>
    <p>This website is run by ${Zr.company}, ${Zr.address}, which is responsible for your personal data under Egypt's Personal Data Protection Law (No. 151 of 2020). You can reach us about privacy through ${su()}.</p>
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
    <p>You have the right to know what data we hold about you, to receive a copy, to have it corrected or deleted, to withdraw your consent, to object to its use, and to be told if it is ever exposed in a breach. Ask us through ${su()} and we will answer promptly and within the time the law sets.</p>
    <p>If you are not satisfied with our answer, you can complain to Egypt's Personal Data Protection Center.</p>
    <h2 class="label info__h">Security</h2>
    <p>The site is served over an encrypted connection, and access to order data is limited to the people who need it to serve you.</p>
    <h2 class="label info__h">Children</h2>
    <p>The site is not meant for anyone under 18, and we do not knowingly collect their data.</p>
    <h2 class="label info__h">Changes</h2>
    <p>If we change this notice, we update the date at the top. Significant changes are announced on the site.</p>`),terms:()=>Er("terms","Terms of sale",`The terms that apply when you buy from this site. Last updated ${v0}.`,`
    <h2 class="label info__h">The seller</h2>
    <p>Pieces on this site are sold by ${Zr.company}, ${Zr.address}.</p>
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
    <p>The designs, the drawings of the house, the Arabic wordmark, photographs and films on this site belong to ${Zr.company} and may not be copied or used without permission.</p>
    <h2 class="label info__h">Law</h2>
    <p>These terms are governed by the laws of the Arab Republic of Egypt.</p>`),care:()=>Er("care","Jewellery care","Small habits that keep silver bright and gold warm.",`
    <div class="care">
      ${[["Put them on last","Wear your pieces after perfume, creams and hairspray have settled, and take them off first."],["Keep them dry","Take them off before swimming, bathing, the gym or the hammam. Chlorine and salt water dull silver and wear plating."],["Store them apart","Keep each pair in its pouch, away from air and from other jewellery, so they do not scratch or tarnish."],["Clean gently","Wipe with a soft, dry cloth after wearing. No polishing cloths on gold-plated areas, and no ultrasonic cleaners on gemstones or enamel."],["Silver darkens, that is natural","Sterling silver tarnishes over time. A soft cloth brings it back; for deeper cleaning, bring it to us."],["Re-plating and repairs","When the gold softens with years of wear, contact us about re-plating and repairs in our Cairo studio."]].map(([r,e])=>`<div class="care__item"><h3 class="display">${r}</h3><p>${e}</p></div>`).join("")}
    </div>`),about:()=>`
  <section class="house">
    <div class="house__hero"><video src="/dina-sallam/media/video/reel1.mp4" muted playsinline loop autoplay></video></div>
    <div class="house__intro">
      <img src="/dina-sallam/brand/wordmark-ar.png" alt="دينا" />
      <h1 class="display caps">The House</h1>
      <p class="ital">${Rr.signoff}</p>
    </div>
    <div class="house__cols">
      ${Rr.concept.map(r=>`<p>${r}</p>`).join("")}
    </div>
    <div class="house__symbols">
      ${wo.map(r=>sc(r)).join("")}
    </div>
    <div class="house__made">
      <figure><img src="/dina-sallam/media/scenes/scene-13.webp" alt="The pieces hung along an old book" /></figure>
      <div><span class="label">Made in ${Rr.city}</span><h2 class="display">By hand, in Cairo</h2><p>${Rr.material} Each piece is cast and finished by hand, so no two are exactly alike.</p>
        <a class="btn" href="#/collection">Discover the collection</a></div>
    </div>
  </section>
  ${oc()}`,contact:r=>Er("contact","Contact us",`Our client advisors answer ${Zr.hours}.`,`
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
      <label class="check"><input type="checkbox" required name="consent" /><span>I agree that ${Zr.company} uses these details to answer my message, as described in the <a href="#/privacy">privacy notice</a>.</span></label>
      <button class="btn btn--solid" type="submit">Send</button>
      <p class="form__msg" aria-live="polite"></p>
    </form>`),wishlist:()=>{const r=vs.items;return Er("wishlist","Wishlist",r.length?"The pieces you saved, kept on this device.":"Tap the heart on any piece to save it here.",r.length?`
      <div class="wish__grid">${r.map(e=>`
        <a class="pc" href="#/piece/${e.id}"><div class="pc__img">${Zh(e.id)}<img class="pack" src="${e.media.pack[0].src}" alt="${e.name}" /></div>
          <div class="pc__meta"><span class="display">${e.name}</span><span class="label">${Dn(e.price)}</span></div></a>`).join("")}</div>`:'<a class="btn" href="#/collection">Discover the collection</a>')}},IM=Object.keys(gf),UM=(r,e)=>gf[r](e);function OM(r,e){const t=[],n=r.querySelector(".house__symbols");n&&t.push(ac(n)),e==="wishlist"&&t.push(vs.on(()=>{r.innerHTML=gf.wishlist()}));const i=r.querySelector("[data-contact]");if(i){const s=i.querySelector("[data-when]");i.topic.addEventListener("change",()=>{s.hidden=i.topic.value!=="Private appointment"}),i.addEventListener("submit",async a=>{a.preventDefault();const o=i.querySelector(".form__msg"),l=Object.fromEntries(new FormData(i));try{if(!(await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)})).ok)throw new Error;i.reset(),o.textContent="Thank you. A client advisor will answer you shortly."}catch{o.textContent="We could not send this right now. Please try again in a moment."}})}return()=>t.forEach(s=>s())}la.registerPlugin(nt);const x0=document.getElementById("app"),FM=matchMedia("(pointer: coarse)").matches;let as=null;!FM&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(as=new cg({lerp:.09,wheelMultiplier:.9}),as.on("scroll",nt.update),la.ticker.add(r=>as.raf(r*1e3)),la.ticker.lagSmoothing(0));yM();Q_();let _l=null;const BM=r=>{location.hash=r};function $m(r){const[e,t]=(location.hash.slice(1)||"/").split("?"),n=new URLSearchParams(t||"");_l&&(_l(),_l=null),nt.getAll().forEach(a=>a.kill()),document.body.classList.toggle("is-home",e==="/"||e==="/collection"||e==="/tales"),document.body.classList.toggle("is-dark",e==="/map"),document.querySelectorAll(".nav__links a").forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")==="#"+e));let i,s;if(e==="/"||e==="/collection"||e==="/tales")i=p0(),s=a=>m0(a);else if(e.startsWith("/piece/")){const a=e.split("/")[2];i=MM(a),s=o=>bM(o,a)}else if(e==="/checkout")i=TM(),s=a=>AM(a,BM);else if(e==="/thank-you")i=RM(),s=()=>()=>{};else if(IM.includes(e.slice(1))){const a=e.slice(1);i=UM(a,n),s=o=>OM(o,a)}else e==="/map"&&(i=LM(),s=a=>DM(a,n.get("focus")));i||(i=p0(),s=a=>m0(a)),x0.innerHTML=i,as?as.scrollTo(0,{immediate:!0}):scrollTo(0,0),_l=s(x0),requestAnimationFrame(()=>{nt.refresh();const a=e==="/collection"?"#collection":e==="/tales"?"#tales":null;if(a){const l=document.querySelector(a).getBoundingClientRect().top+scrollY;as?as.scrollTo(l,{immediate:!0}):scrollTo(0,l)}Ym()})}addEventListener("hashchange",()=>$m());$m();function Ym(){const r=document.querySelector(".nav"),e=document.querySelector(".h-hero"),t=document.body.classList.contains("is-home"),n=e?e.offsetTop+e.offsetHeight-80:0,i=!t||!e||scrollY>n-10;r.classList.toggle("is-solid",i),document.body.classList.toggle("past-hero",i)}addEventListener("scroll",Ym,{passive:!0});
