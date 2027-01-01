import{$n as qD,$t as _p,A as Fp,An as ju,At as To$1,Bt as Wc,Cr as xr,Dr as zF,Dt as SD,Et as Rg,Fn as lg,Ft as VF,Gn as oh,Ht as Wp,Jt as Z,K as Jp,Ln as mI,Lt as Vp,Mr as zp,Mt as Tw,N as G,Nt as Uc,Or as zc,Pn as kr,Q as MD,Qn as q,R as HF,Rt as W,S as Dt$1,Sn as hu,St as Qo$1,T as EI,Tt as RD,Un as nw,Ut as X,Wn as ny,X as Kp,Yn as pe$1,Z as M,Zt as _D,bn as hI,cn as cD,d as BF,dt as Pc,en as _r,et as Mu,fn as dD,gn as fw,ht as Pr,it as Ni,jn as kD,jr as zo$1,jt as Tp,k as Fm,kn as jp,m as CE,mn as fD,mt as Pp,n as $a,nr as ql,nt as Ne,o as AD,on as bE,or as uD,ot as Nu,pr as w,q as Jt,qn as pD,r as $c,sn as bI,tr as qh,ur as vh,v as Cr,vn as gu,vt as Pv,w as ED,wt as R,yr as xe$1,yt as QF,z as He$1,zn as mv,zt as WF}from"./chunk-wnq_pLkD.js";import{G as or,H as n1,W as o1,X as t1,d as K1,et as zu,g as T1,l as Je,s as Hu}from"./chunk-kWHqnmg7.js";import{C as ut,S as tn,_ as me$1,a as Hi,b as sa$1,c as Ss,f as ga$1,g as ht,h as hi,i as G$1,l as X$1,m as he$1,n as Ct,o as K,p as gt,r as E,s as R$1,t as $,u as Z$1,v as pe$2,w as v,x as se$1,y as pt}from"./chunk-Dg1SKDVg.js";import{n as T}from"./chunk-BjGCwS14.js";var z=(function(a){return a[a.FADING_IN=0]=`FADING_IN`,a[a.VISIBLE=1]=`VISIBLE`,a[a.FADING_OUT=2]=`FADING_OUT`,a[a.HIDDEN=3]=`HIDDEN`,a})(z||{});var Fe=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=z.HIDDEN;constructor(e,t,n,o=!1){this._renderer=e,this.element=t,this.config=n,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}};var jn=hi({passive:!0,capture:!0});var Oe=class{_events=new Map;addHandler(e,t,n,o){let i=this._events.get(t);if(i){let r=i.get(n);r?r.add(o):i.set(n,new Set([o]))}else this._events.set(t,new Map([[n,new Set([o])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,jn)})}removeHandler(e,t,n){let o=this._events.get(e);if(!o)return;let i=o.get(t);i&&(i.delete(n),i.size===0&&o.delete(t),o.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,jn)))}_delegateEventHandler=e=>{let t=E(e);t&&this._events.get(e.type)?.forEach((n,o)=>{(o===t||o.contains(t))&&n.forEach(i=>i.handleEvent(e))})}};var Ot={enterDuration:225,exitDuration:150};var qa=800;var Ln=hi({passive:!0,capture:!0});var Gn=[`mousedown`,`touchstart`];var Un=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var Wa=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵcmp=hI({type:a,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return a})();var ne=class a{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Oe;constructor(e,t,n,o,i){this._target=e,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=se$1(n)),i&&i.get(X$1).load(Wa)}fadeInRipple(e,t,n={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),i=q(q({},Ot),n.animation);n.centered&&(e=o.left+o.width/2,t=o.top+o.height/2);let r=n.radius||Za(e,t,o),l=e-o.left,v=t-o.top,N=i.enterDuration,w=document.createElement(`div`);w.classList.add(`mat-ripple-element`),w.style.left=`${l-r}px`,w.style.top=`${v-r}px`,w.style.height=`${r*2}px`,w.style.width=`${r*2}px`,n.color!=null&&(w.style.backgroundColor=n.color),w.style.transitionDuration=`${N}ms`,this._containerElement.appendChild(w);let Qe=window.getComputedStyle(w),$a=Qe.transitionProperty,Je=Qe.transitionDuration,Ce=$a===`none`||Je===`0s`||Je===`0s, 0s`||o.width===0&&o.height===0,et=new Fe(this,w,n,Ce);w.style.transform=`scale3d(1, 1, 1)`,et.state=z.FADING_IN,n.persistent||(this._mostRecentTransientRipple=et);let Wt=null;return!Ce&&(N||i.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let tn=()=>{Wt&&(Wt.fallbackTimer=null),clearTimeout(en),this._finishRippleTransition(et)},Se=()=>this._destroyRipple(et),en=setTimeout(Se,N+100);w.addEventListener(`transitionend`,tn),w.addEventListener(`transitioncancel`,Se),Wt={onTransitionEnd:tn,onTransitionCancel:Se,fallbackTimer:en}}),this._activeRipples.set(et,Wt),(Ce||!N)&&this._finishRippleTransition(et),et}fadeOutRipple(e){if(e.state===z.FADING_OUT||e.state===z.HIDDEN)return;let t=e.element,n=q(q({},Ot),e.config.animation);t.style.transitionDuration=`${n.exitDuration}ms`,t.style.opacity=`0`,e.state=z.FADING_OUT,(e._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=se$1(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Gn.forEach(n=>{a._eventManager.addHandler(this._ngZone,n,t,this)}))}handleEvent(e){e.type===`mousedown`?this._onMousedown(e):e.type===`touchstart`?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Un.forEach(t=>{this._triggerElement.addEventListener(t,this,Ln)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===z.FADING_IN?this._startFadeOutTransition(e):e.state===z.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:n}=e.config;e.state=z.VISIBLE,!n&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=z.HIDDEN,t!==null&&(e.element.removeEventListener(`transitionend`,t.onTransitionEnd),e.element.removeEventListener(`transitioncancel`,t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=ut(e),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+qa;!this._target.rippleDisabled&&!t&&!n&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!pt(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let n=0;n<t.length;n++)this.fadeInRipple(t[n].clientX,t[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===z.VISIBLE||e.config.terminateOnPointerUp&&e.state===z.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&(Gn.forEach(t=>a._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(Un.forEach(t=>e.removeEventListener(t,this,Ln)),this._pointerUpEventsRegistered=!1))}};function Za(a,e,t){let n=Math.max(Math.abs(a-t.left),Math.abs(a-t.right)),o=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(n*n+o*o)}var Hn=new R(`mat-ripple-global-options`);var Ya={capture:!0};var Xa=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var Re=`mat-ripple-loader-uninitialized`;var Pe=`mat-ripple-loader-class-name`;var $n=`mat-ripple-loader-centered`;var ae=`mat-ripple-loader-disabled`;var qn=(()=>{class a{_document=w(zo$1);_animationsDisabled=Ct();_globalRippleOptions=w(Hn,{optional:!0});_platform=w(v);_ngZone=w(Z);_injector=w(pe$1);_eventCleanups;_hosts=new Map;constructor(){let t=w(_r).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Xa.map(n=>t.listen(this._document,n,this._onInteraction,Ya)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(Re,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(Pe))&&t.setAttribute(Pe,n.className||``),n.centered&&t.setAttribute($n,``),n.disabled&&t.setAttribute(ae,``)}setDisabled(t,n){let o=this._hosts.get(t);o?(o.target.rippleDisabled=n,!n&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))):n?t.setAttribute(ae,``):t.removeAttribute(ae)}_onInteraction=t=>{let n=E(t);if(n instanceof HTMLElement){let o=n.closest(`[${Re}="${this._globalRippleOptions?.namespace??``}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(Pe)),t.append(n);let o=this._globalRippleOptions,i=this._animationsDisabled?0:o?.animation?.enterDuration??Ot.enterDuration,r=this._animationsDisabled?0:o?.animation?.exitDuration??Ot.exitDuration,l={rippleDisabled:this._animationsDisabled||o?.disabled||t.hasAttribute(ae),rippleConfig:{centered:t.hasAttribute($n),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:i,exitDuration:r}}},v=new ne(l,this._ngZone,n,this._platform,this._injector),N=!l.rippleDisabled;N&&v.setupTriggerEvents(t),this._hosts.set(t,{target:l,renderer:v,hasSetUpEvents:N}),t.removeAttribute(Re)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||a)};static ɵprov=Jt({token:a,factory:a.ɵfac})}return a})();var Wn=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵcmp=hI({type:a,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(n,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return a})();var Ka=new R(`MAT_BUTTON_CONFIG`);function Zn(a){return a==null?void 0:QF(a)}var Yn=(()=>{class a{_elementRef=w(xr);_ngZone=w(Z);_animationsDisabled=Ct();_config=w(Ka,{optional:!0});_focusMonitor=w(gt);_cleanupClick;_renderer=w($a);_rippleLoader=w(qn);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=HF(!1,{transform:zF});constructor(){w(X$1).load(Wn);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,o){n&2&&(Pp(`disabled`,o._getDisabledAttribute())(`aria-disabled`,o._getAriaDisabled())(`tabindex`,o._getTabIndex()),qD(o.color?`mat-`+o.color:``),Jp(`mat-mdc-button-progress-indicator-shown`,o.showProgress())(`mat-mdc-button-disabled`,o.disabled)(`mat-mdc-button-disabled-interactive`,o.disabledInteractive)(`mat-unthemed`,!o.color)(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,zF],disabled:[2,`disabled`,`disabled`,zF],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,zF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,zF],tabIndex:[2,`tabIndex`,`tabIndex`,Zn],_tabindex:[2,`tabindex`,`_tabindex`,Zn],showProgress:[1,`showProgress`]}})}return a})();var Xn=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Kn=(()=>{class a extends Yn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=Qa(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,o=this._appearance?Xn.get(this._appearance):null,i=Xn.get(t);o&&n.remove(...o),n.add(...i),this._appearance=t}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function o(i,r){i&1&&(Uc(0,`div`,2),SD(1,3),Wc())}return hI({type:a,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Tp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(r,l){r&1&&(MD(t),Vp(0,`span`,0),SD(1),Uc(2,`span`,1),SD(3,1),Wc(),SD(4,2),cD(5,o,2,0,`div`,2),Vp(6,`span`,3)(7,`span`,4)),r&2&&(Jp(`mdc-button__ripple`,!l._isFab)(`mdc-fab__ripple`,l._isFab),Pv(5),uD(l.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return a})();function Qa(a){return a.hasAttribute(`mat-raised-button`)?`elevated`:a.hasAttribute(`mat-stroked-button`)?`outlined`:a.hasAttribute(`mat-flat-button`)?`filled`:a.hasAttribute(`mat-button`)?`text`:null}var Ja=Math.pow(2,31)-1;var Rt=class{_overlayRef;instance;containerInstance;_afterDismissed=new X;_afterOpened=new X;_onAction=new X;_durationTimeoutId;_dismissedByAction=!1;constructor(e,t){this._overlayRef=t,this.containerInstance=e,e._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(e){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(e,Ja))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Qn=new R(`MatSnackBarData`);var St=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var to=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return a})();var eo=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return a})();var no=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return a})();var ao=(()=>{class a{snackBarRef=w(Rt);data=w(Qn);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){function t(n,o){if(n&1){let i=ED();Ni(0,`div`,1)(1,`button`,2),Wp(`click`,function(){hu(i);let l=_D();return gu(l.action())}),nw(2),$c()()}if(n&2){let i=_D();Pv(2),zc(` `,i.data.action,` `)}}return hI({type:a,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(o,i){o&1&&(Ni(0,`div`,0),nw(1),$c(),cD(2,t,3,1,`div`,1)),o&2&&(Pv(),zc(` `,i.data.message,`
`),Pv(),uD(i.hasAction?2:-1))},dependencies:[Kn,to,eo,no],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return a})();var Te=`_mat-snack-bar-enter`;var Be=`_mat-snack-bar-exit`;var oo=(()=>{class a extends K{_ngZone=w(Z);_elementRef=w(xr);_changeDetectorRef=w(WF);_platform=w(v);_animationsDisabled=Ct();snackBarConfig=w(St);_document=w(zo$1);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=w(pe$1);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new X;_onExit=new X;_onEnter=new X;_animationState=`void`;_live;_label;_role;_liveElementId=w(R$1).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===Be?this._completeExit():t===Te&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?mv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Te)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Te)},200)))}exit(){return this._destroyed?qh(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?mv(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Be)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Be),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(r=>t.classList.add(r)):t.classList.add(n)),this._exposeToModals();let o=this._label.nativeElement,i=`mdc-snackbar__label`;o.classList.toggle(i,!o.querySelector(`.${i}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<n.length;o++){let i=n[o],r=i.getAttribute(`aria-owns`);this._trackedModals.add(i),r?r.indexOf(t)===-1&&i.setAttribute(`aria-owns`,r+` `+t):i.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let o=n.replace(this._liveElementId,``).trim();o.length>0?t.setAttribute(`aria-owns`,o):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),o=t.querySelector(`[aria-live]`);if(n&&o){let i=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(i=document.activeElement),n.removeAttribute(`aria-hidden`),o.appendChild(n),i?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let t=[`label`];function n(o,i){}return hI({type:a,selectors:[[`mat-snack-bar-container`]],viewQuery:function(i,r){if(i&1&&zp(he$1,7)(t,7),i&2){let l;AD(l=RD())&&(r._portalOutlet=l.first),AD(l=RD())&&(r._label=l.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(i,r){i&1&&Wp(`animationend`,function(v){return r.onAnimationEnd(v.animationName)})(`animationcancel`,function(v){return r.onAnimationEnd(v.animationName)}),i&2&&Jp(`mat-snack-bar-container-enter`,r._animationState===`visible`)(`mat-snack-bar-container-exit`,r._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!r._animationsDisabled)},features:[Tp],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(i,r){i&1&&(Ni(0,`div`,1)(1,`div`,2,0)(3,`div`,3),_p(4,n,0,0,`ng-template`,4),$c(),jp(5,`div`),$c()()),i&2&&(Pv(5),Pp(`aria-live`,r._live)(`role`,r._role)(`id`,r._liveElementId))},dependencies:[he$1],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})})()}return a})();var io=new R(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new St});var Jn=(()=>{class a{_live=w(tn);_injector=w(pe$1);_breakpointObserver=w(Hi);_parentSnackBar=w(a,{optional:!0,skipSelf:!0});_defaultConfig=w(io);_animationsDisabled=Ct();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=ao;snackBarContainerComponent=oo;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,o){let i=q(q({},this._defaultConfig),o);return i.data={message:t,action:n},i.announcementMessage===t&&(i.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,i)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let o=n&&n.viewContainerRef&&n.viewContainerRef.injector,i=pe$1.create({parent:o||this._injector,providers:[{provide:St,useValue:n}]}),r=new G$1(this.snackBarContainerComponent,n.viewContainerRef,i),l=t.attach(r);return l.instance.snackBarConfig=n,l.instance}_attach(t,n){let o=q(q(q({},new St),this._defaultConfig),n),i=this._createOverlay(o),r=this._attachSnackBarContainer(i,o),l=new Rt(r,i);if(t instanceof Cr){let v=new Z$1(t,null,{$implicit:o.data,snackBarRef:l});l.instance=r.attachTemplatePortal(v)}else{let v=this._createInjector(o,l),N=new G$1(t,void 0,v);l.instance=r.attachComponentPortal(N).instance}return this._breakpointObserver.observe(Ss.HandsetPortrait).pipe(Rg(i.detachments())).subscribe(v=>{i.overlayElement.classList.toggle(this.handsetCssClass,v.matches)}),o.announcementMessage&&r._onAnnounce.subscribe(()=>{this._live.announce(o.announcementMessage,o.politeness)}),this._animateSnackBar(l,o),this._openedSnackBarRef=l,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new $;n.direction=t.direction;let o=pe$2(this._injector),i=t.direction===`rtl`,r=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!i||t.horizontalPosition===`end`&&i,l=!r&&t.horizontalPosition!==`center`;return r?o.left(`0`):l?o.right(`0`):o.centerHorizontally(),t.verticalPosition===`top`?o.top(`0`):o.bottom(`0`),n.positionStrategy=o,n.disableAnimations=this._animationsDisabled,ht(this._injector,n)}_createInjector(t,n){let o=t&&t.viewContainerRef&&t.viewContainerRef.injector;return pe$1.create({parent:o||this._injector,providers:[{provide:Rt,useValue:n},{provide:Qn,useValue:t.data}]})}static ɵfac=function(n){return new(n||a)};static ɵprov=Jt({token:a,factory:a.ɵfac})}return a})();function ta(a,e){return!a.categoryId!=!e.categoryId?a.categoryId?-1:1:(a.categoryId?.name??``).localeCompare(e.categoryId?.name??``,`pl`)||a.name.localeCompare(e.name,`pl`)}function ro(a){let e=new Map;for(let t of[...a].sort(ta)){let{_id:n=``,name:o=`Bez kategorii`,color:i=null}=t.categoryId??{},r=e.get(n)??{id:n,name:o,color:i,products:[]};r.products.push(t),e.set(n,r)}return[...e.values()]}function gr(a){let e=a.filter(({favourite:n})=>n).sort((n,o)=>n.name.localeCompare(o.name,`pl`)),t=ro(a.filter(({favourite:n})=>!n));return e.length?[{id:`favourites`,name:`Ulubione`,color:null,products:e},...t]:t}var ea=(()=>{class a{constructor(){this.color=HF.required()}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-strip`]],hostAttrs:[`aria-hidden`,`true`,1,`strip`],hostVars:4,hostBindings:function(n,o){n&2&&(Kp(`background`,o.color()||`#6b667a`),Jp(`black`,o.color()===`#000000`))},inputs:{color:[1,`color`]},decls:0,vars:0,template:function(n,o){},encapsulation:2})}}return a})();function Nr(a){return a.error===`product_exist`?`Produkt z taką nazwą już istnieje`:T(a,`Ups, coś poszło nie tak. Spróbuj ponownie później.`)}var so={category_exist:`Kategoria z taką nazwą już istnieje`,color_exist:`Kategoria z takim kolorem już istnieje`};function na(a){return so[String(a.error)]??T(a,`Ups, coś poszło nie tak. Spróbuj ponownie później.`)}var ua=(()=>{class a{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,n){this._renderer=t,this._elementRef=n}setProperty(t,n){this._renderer.setProperty(this._elementRef.nativeElement,t,n)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty(`disabled`,t)}static ɵfac=function(n){return new(n||a)(kr($a),kr(xr))};static ɵdir=EI({type:a})}return a})();var pe=(()=>{class a extends ua{static ɵfac=(()=>{let t;return function(o){return(t||(t=ny(a)))(o||a)}})();static ɵdir=EI({type:a,features:[Tp]})}return a})();var kt=new R(``);var lo={provide:kt,useExisting:To$1(()=>Mt),multi:!0};function co(){let a=Je()?Je().getUserAgent():``;return/android (\d+)/.test(a.toLowerCase())}var mo=new R(``);var Mt=(()=>{class a extends ua{_compositionMode;_composing=!1;constructor(t,n,o){super(t,n),this._compositionMode=o,this._compositionMode??=!co()}writeValue(t){let n=t??``;this.setProperty(`value`,n)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static ɵfac=function(n){return new(n||a)(kr($a),kr(xr),kr(mo,8))};static ɵdir=EI({type:a,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(n,o){n&1&&Wp(`input`,function(r){return o._handleInput(r.target.value)})(`blur`,function(){return o.onTouched()})(`compositionstart`,function(){return o._compositionStart()})(`compositionend`,function(r){return o._compositionEnd(r.target.value)})},standalone:!1,features:[fw([lo]),Tp]})}return a})();function $e(a){return a==null||qe(a)===0}function qe(a){return a==null?null:Array.isArray(a)||typeof a==`string`?a.length:a instanceof Set?a.size:null}var be=new R(``);var We=new R(``);var uo=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var L=class{static min(e){return po(e)}static max(e){return bo(e)}static required(e){return pa(e)}static requiredTrue(e){return fo(e)}static email(e){return ho(e)}static minLength(e){return go(e)}static maxLength(e){return vo(e)}static pattern(e){return yo(e)}static nullValidator(e){return ie()}static compose(e){return ya(e)}static composeAsync(e){return xa(e)}};function po(a){return e=>{if(e.value==null||a==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<a?{min:{min:a,actual:e.value}}:null}}function bo(a){return e=>{if(e.value==null||a==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>a?{max:{max:a,actual:e.value}}:null}}function pa(a){return $e(a.value)?{required:!0}:null}function fo(a){return a.value===!0?null:{required:!0}}function ho(a){return $e(a.value)||uo.test(a.value)?null:{email:!0}}function go(a){return e=>{let t=e.value?.length??qe(e.value);return t===null||t===0?null:t<a?{minlength:{requiredLength:a,actualLength:t}}:null}}function vo(a){return e=>{let t=e.value?.length??qe(e.value);return t!==null&&t>a?{maxlength:{requiredLength:a,actualLength:t}}:null}}function yo(a){if(!a)return ie;let e,t;return typeof a==`string`?(t=``,a.charAt(0)!==`^`&&(t+=`^`),t+=a,a.charAt(a.length-1)!==`$`&&(t+=`$`),e=new RegExp(t)):(t=a.toString(),e=a),n=>{if($e(n.value))return null;let o=n.value;return e.test(o)?null:{pattern:{requiredPattern:t,actualValue:o}}}}function ie(a){return null}function ba(a){return a!=null}function fa(a){return Pc(a)?Ne(a):a}function ha(a){let e={};return a.forEach(t=>{e=t!=null?q(q({},e),t):e}),Object.keys(e).length===0?null:e}function ga(a,e){return e.map(t=>t(a))}function _o(a){return!a.validate}function va(a){return a.map(e=>_o(e)?e:t=>e.validate(t))}function ya(a){if(!a)return null;let e=a.filter(ba);return e.length==0?null:function(t){return ha(ga(t,e))}}function _a(a){return a!=null?ya(va(a)):null}function xa(a){if(!a)return null;let e=a.filter(ba);return e.length==0?null:function(t){let n=ga(t,e).map(fa);return lg(n).pipe(Dt$1(ha))}}function Ca(a){return a!=null?xa(va(a)):null}function aa(a,e){return a===null?[e]:Array.isArray(a)?[...a,e]:[a,e]}function Sa(a){return a._rawValidators}function Na(a){return a._rawAsyncValidators}function ze(a){return a?Array.isArray(a)?a:[a]:[]}function re(a,e){return Array.isArray(a)?a.includes(e):a===e}function oa(a,e){let t=ze(e);return ze(a).forEach(o=>{re(t,o)||t.push(o)}),t}function ia(a,e){return ze(e).filter(t=>!re(a,t))}var se=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=_a(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=Ca(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}};var rt=class extends se{name;get formDirective(){return null}get path(){return null}};var Pt=`VALID`;var oe=`INVALID`;var Nt=`PENDING`;var Tt=`DISABLED`;var tt=class{};var le=class extends tt{value;source;constructor(e,t){super(),this.value=e,this.source=t}};var Bt=class extends tt{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}};var zt=class extends tt{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}};var wt=class extends tt{status;source;constructor(e,t){super(),this.status=e,this.source=t}};var je=class extends tt{source;constructor(e){super(),this.source=e}};var st=class extends tt{source;constructor(e){super(),this.source=e}};function Ze(a){return(fe(a)?a.validators:a)||null}function xo(a){return Array.isArray(a)?_a(a):a||null}function Ye(a,e){return(fe(e)?e.asyncValidators:a)||null}function Co(a){return Array.isArray(a)?Ca(a):a||null}function fe(a){return a!=null&&!Array.isArray(a)&&typeof a==`object`}function wa(a,e,t){let n=a.controls;if(!(e?Object.keys(n):n).length)throw new M(1e3,``);if(!ka(n,t))throw new M(1001,``)}function Da(a,e,t){a._forEachChild((n,o)=>{if(t[o]===void 0)throw new M(-1002,``)})}var Dt=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=Qo$1(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return vh(this.statusReactive)}set status(e){vh(()=>this.statusReactive.set(e))}_status=Tw(()=>this.statusReactive());statusReactive=Qo$1(void 0);get valid(){return this.status===Pt}get invalid(){return this.status===oe}get pending(){return this.status===Nt}get disabled(){return this.status===Tt}get enabled(){return this.status!==Tt}errors;get pristine(){return vh(this.pristineReactive)}set pristine(e){vh(()=>this.pristineReactive.set(e))}_pristine=Tw(()=>this.pristineReactive());pristineReactive=Qo$1(!0);get dirty(){return!this.pristine}get touched(){return vh(this.touchedReactive)}set touched(e){vh(()=>this.touchedReactive.set(e))}_touched=Tw(()=>this.touchedReactive());touchedReactive=Qo$1(!1);get untouched(){return!this.touched}_events=new X;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(oa(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(oa(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(ia(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(ia(e,this._rawAsyncValidators))}hasValidator(e){return re(this._rawValidators,e)}hasAsyncValidator(e){return re(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let n=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(G(q({},e),{sourceControl:n})),t&&e.emitEvent!==!1&&this._events.next(new zt(!0,n))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=e.sourceControl??this;this._forEachChild(o=>{o.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:n})}),e.onlySelf||this._parent?._updateTouched(e,n),t&&e.emitEvent!==!1&&this._events.next(new zt(!1,n))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let n=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(G(q({},e),{sourceControl:n})),t&&e.emitEvent!==!1&&this._events.next(new Bt(!1,n))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=e.sourceControl??this;this._forEachChild(o=>{o.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,n),t&&e.emitEvent!==!1&&this._events.next(new Bt(!0,n))}markAsPending(e={}){this.status=Nt;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new wt(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(G(q({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=Tt,this.errors=null,this._forEachChild(o=>{o.disable(G(q({},e),{onlySelf:!0}))}),this._updateValue();let n=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new le(this.value,n)),this._events.next(new wt(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(G(q({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(o=>o(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=Pt,this._forEachChild(n=>{n.enable(G(q({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(G(q({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Pt||this.status===Nt)&&this._runAsyncValidator(n,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new le(this.value,t)),this._events.next(new wt(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(G(q({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Tt:Pt}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=Nt,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let n=fa(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(o=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(o,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(`.`)),t.length===0)?null:t.reduce((n,o)=>n&&n._find(o),this)}getError(e,t){let n=t?this.get(t):this;return n?.errors?n.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,n){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||n)&&this._events.next(new wt(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,n)}_initObservables(){this.valueChanges=new He$1,this.statusChanges=new He$1}_calculateStatus(){return this._allControlsDisabled()?Tt:this.errors?oe:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Nt)?Nt:this._anyControlsHaveStatus(oe)?oe:Pt}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let n=!this._anyControlsDirty(),o=this.pristine!==n;this.pristine=n,e.onlySelf||this._parent?._updatePristine(e,t),o&&this._events.next(new Bt(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new zt(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){fe(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=xo(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=Co(this._rawAsyncValidators)}_updateHasRequiredValidator(){vh(()=>this._hasRequired.set(this.hasValidator(L.required)))}};function ka(a,e){return Object.hasOwn(a,e)}function So(a){return a.tagName===`INPUT`||a.tagName===`SELECT`||a.tagName===`TEXTAREA`}function No(a,e,t,n){switch(t){case`name`:a.setAttribute(e,t,n);break;case`disabled`:case`readonly`:case`required`:n?a.setAttribute(e,t,``):a.removeAttribute(e,t);break;case`max`:case`min`:case`minLength`:case`maxLength`:n!==void 0?a.setAttribute(e,t,n.toString()):a.removeAttribute(e,t)}}var Le=class{kind;context;control;message;constructor({kind:e,context:t,control:n}){this.kind=e,this.context=t,this.control=n}};var wo=(()=>{class a{_validator=ie;_onChange;_enabled;ngOnChanges(t){if(this.inputName in t){let n=this.normalizeInput(t[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):ie,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,features:[Fm]})}return a})();var Do={provide:be,useExisting:To$1(()=>Et),multi:!0};var Et=(()=>{class a extends wo{required;inputName=`required`;normalizeInput=zF;createValidator=t=>pa;enabled(t){return t}static ɵfac=(()=>{let t;return function(o){return(t||(t=ny(a)))(o||a)}})();static ɵdir=EI({type:a,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(n,o){n&2&&Pp(`required`,o._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[fw([Do]),Tp]})}return a})();var ko=new R(``);var Lt=new R(``,{factory:()=>Gt});var Gt=`always`;function Ma(a,e){return[...e.path,a]}function Ge(a,e,t=Gt){Xe(a,e),e.valueAccessor.writeValue(a.value),(a.disabled||t===`always`)&&e.valueAccessor.setDisabledState?.(a.disabled),Eo(a,e),Vo(a,e),Ao(a,e),Mo(a,e)}function ra(a,e,t=!0){let n=()=>{};e?.valueAccessor?.registerOnChange(n),e?.valueAccessor?.registerOnTouched(n),de(a,e),a&&(e._invokeOnDestroyCallbacks(),a._registerOnCollectionChange(()=>{}))}function ce(a,e){a.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function Mo(a,e){if(e.valueAccessor.setDisabledState){let t=n=>{e.valueAccessor.setDisabledState(n)};a.registerOnDisabledChange(t),e._registerOnDestroy(()=>{a._unregisterOnDisabledChange(t)})}}function Xe(a,e){let t=Sa(a);e.validator!==null?a.setValidators(aa(t,e.validator)):typeof t==`function`&&a.setValidators([t]);let n=Na(a);e.asyncValidator!==null?a.setAsyncValidators(aa(n,e.asyncValidator)):typeof n==`function`&&a.setAsyncValidators([n]);let o=()=>a.updateValueAndValidity();ce(e._rawValidators,o),ce(e._rawAsyncValidators,o)}function de(a,e){let t=!1;if(a!==null){if(e.validator!==null){let o=Sa(a);if(Array.isArray(o)&&o.length>0){let i=o.filter(r=>r!==e.validator);i.length!==o.length&&(t=!0,a.setValidators(i))}}if(e.asyncValidator!==null){let o=Na(a);if(Array.isArray(o)&&o.length>0){let i=o.filter(r=>r!==e.asyncValidator);i.length!==o.length&&(t=!0,a.setAsyncValidators(i))}}}let n=()=>{};return ce(e._rawValidators,n),ce(e._rawAsyncValidators,n),t}function Eo(a,e){e.valueAccessor.registerOnChange(t=>{a._pendingValue=t,a._pendingChange=!0,a._pendingDirty=!0,a.updateOn===`change`&&Ea(a,e)})}function Ao(a,e){e.valueAccessor.registerOnTouched(()=>{a._pendingTouched=!0,a.updateOn===`blur`&&a._pendingChange&&Ea(a,e),a.updateOn!==`submit`&&a.markAsTouched()})}function Ea(a,e){a._pendingDirty&&a.markAsDirty(),a.setValue(a._pendingValue,{emitModelToViewChange:!1}),e.viewToModelUpdate(a._pendingValue),a._pendingChange=!1}function Vo(a,e){let t=(n,o)=>{e.valueAccessor.writeValue(n),o&&e.viewToModelUpdate(n)};a.registerOnChange(t),e._registerOnDestroy(()=>{a._unregisterOnChange(t)})}function Io(a,e){Xe(a,e)}function Fo(a,e){return de(a,e)}function Aa(a,e){if(!Object.hasOwn(a,`model`))return!1;let t=a.model;return t.isFirstChange()?!0:!Object.is(e,t.currentValue)}function Oo(a){return Object.getPrototypeOf(a.constructor)===pe}function Ro(a,e){a._syncPendingControls(),e.forEach(t=>{let n=t.control;n.updateOn===`submit`&&n._pendingChange&&(t.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function Po(a,e){if(!e)return null;let t,n,o;return e.forEach(i=>{i.constructor===Mt?t=i:Oo(i)?n=i:o=i}),o||n||t||null}function To(a,e){let t=a.indexOf(e);t>-1&&a.splice(t,1)}var Va={provide:ko,useFactory:()=>{let a=w(Y,{self:!0});return{setParseErrors:e=>{a.setParseErrorSource(e)},set onReset(e){a.onReset=e}}}};var Y=class extends se{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(t=>{t instanceof st&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=Po(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(e,t,n){super(),this.injector=e,this.renderer=t,this.rawValueAccessors=n,this.injector?.get(xe$1)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.injector?.get(WF);if(!this.control||!e)return;let t=e.markForCheck.bind(e);this.subscription=new W,this.subscription.add(this.control.valueChanges.subscribe(t)),this.subscription.add(this.control.statusChanges.subscribe(t)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(n=>{n instanceof st&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,e.listenToCustomControlModel(o=>{this.control?.markAsDirty(),this.control?.setValue(o,{emitModelToViewChange:!1}),this.viewToModelUpdate(o)}),e.listenToCustomControlOutput(`touch`,()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=So(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(o=>o instanceof Et))}ngControlUpdate(e,t){if(!this.isCustomControlBased)return;let n=this.control,o=this.customControlBindings;Object.is(o.value,n.value)||(o.value=n.value,e.setCustomControlModelInput(n.value)),this.bindControlProperty(e,o,`touched`,n.touched),this.bindControlProperty(e,o,`dirty`,n.dirty),this.bindControlProperty(e,o,`valid`,n.valid),this.bindControlProperty(e,o,`invalid`,n.invalid),this.bindControlProperty(e,o,`pending`,n.pending),this.bindControlProperty(e,o,`disabled`,n.disabled),this.shouldBindRequired&&this.bindControlProperty(e,o,`required`,this.isRequired);let i=n.errors;if(o.errors!==i){o.errors=i;let r=this._convertErrors(i);e.setInputOnDirectives(`errors`,r)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(e,t,n,o){if(t[n]===o)return;t[n]=o;let i=e.setInputOnDirectives(n,o);this.isNativeFormElement&&!i&&(n===`disabled`||n===`required`)&&this.renderer&&No(this.renderer,e.nativeElement,n,o)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([n,o])=>new Le({context:o,kind:n,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,n=Tw(()=>{let o=e();return o.length===0?null:o.reduce((i,r)=>(i[r.kind]=r,i),{})});this.parseErrorsValidator=(()=>t).bind(this),ju(()=>{t=n(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var me=class{_cd;constructor(e){this._cd=e}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var he=(()=>{class a extends me{constructor(t){super(t)}static ɵfac=function(n){return new(n||a)(kr(Y,2))};static ɵdir=EI({type:a,selectors:[[``,`formControlName`,``],[``,`ngModel`,``],[``,`formControl`,``]],hostVars:14,hostBindings:function(n,o){n&2&&Jp(`ng-untouched`,o.isUntouched)(`ng-touched`,o.isTouched)(`ng-pristine`,o.isPristine)(`ng-dirty`,o.isDirty)(`ng-valid`,o.isValid)(`ng-invalid`,o.isInvalid)(`ng-pending`,o.isPending)},standalone:!1,features:[Tp]})}return a})();var ge=(()=>{class a extends me{constructor(t){super(t)}static ɵfac=function(n){return new(n||a)(kr(rt,10))};static ɵdir=EI({type:a,selectors:[[``,`formGroupName`,``],[``,`formArrayName`,``],[``,`ngModelGroup`,``],[``,`formGroup`,``],[``,`formArray`,``],[`form`,3,`ngNoForm`,``],[``,`ngForm`,``]],hostVars:16,hostBindings:function(n,o){n&2&&Jp(`ng-untouched`,o.isUntouched)(`ng-touched`,o.isTouched)(`ng-pristine`,o.isPristine)(`ng-dirty`,o.isDirty)(`ng-valid`,o.isValid)(`ng-invalid`,o.isInvalid)(`ng-pending`,o.isPending)(`ng-submitted`,o.isSubmitted)},standalone:!1,features:[Tp]})}return a})();var ue=class extends Dt{constructor(e,t,n){super(Ze(t),Ye(n,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){return this._find(e)||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,n={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let n=this._find(e);n&&n._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,n={}){let o=this._find(e);o&&o._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){vh(()=>{Da(this,!0,e),Object.keys(e).forEach(n=>{wa(this,!0,n),this.controls[n].setValue(e[n],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(n=>{let o=this._find(n);o&&o.patchValue(e[n],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((n,o)=>{n.reset(e?e[o]:null,G(q({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new st(this))}getRawValue(){return this._reduceChildren({},(e,t,n)=>(e[n]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,n)=>n._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let n=this.controls[t];n&&e(n,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,n]of Object.entries(this.controls))if(this.contains(t)&&e(n))return!0;return!1}_reduceValue(){return this._reduceChildren({},(t,n,o)=>((n.enabled||this.disabled)&&(t[o]=n.value),t))}_reduceChildren(e,t){let n=e;return this._forEachChild((o,i)=>{n=t(n,o,i)}),n}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return ka(this.controls,e)?this.controls[e]:null}};var Ue=class extends ue{};function sa(a,e){let t=a.indexOf(e);t>-1&&a.splice(t,1)}function la(a){return typeof a==`object`&&a!==null&&Object.keys(a).length===2&&`value`in a&&`disabled`in a}var jt=class extends Dt{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,n){super(Ze(t),Ye(n,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),fe(t)&&(t.nonNullable||t.initialValueIsDefault)&&(la(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){vh(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new st(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){sa(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){sa(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){la(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var Bo=a=>a instanceof jt;var zo=(()=>{class a extends rt{callSetDisabledState;get submitted(){return vh(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=Tw(()=>this._submittedReactive());_submittedReactive=Qo$1(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,n,o){super(),this.callSetDisabledState=o,this._setValidators(t),this._setAsyncValidators(n)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new M(1052,!1);Object.hasOwn(t,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(de(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let n=this.form.get(t.path);return t._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),n}getControl(t){return this.form.get(t.path)}removeControl(t){ra(t.control||null,t,!1),To(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,n){this.form.get(t.path).setValue(n)}onReset(){this.resetForm()}resetForm(t=void 0,n={}){this.form.reset(t,n),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,Ro(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new je(this.control)),t?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(t=>{let n=t.control,o=this.form.get(t.path);n!==o&&(ra(n||null,t),Bo(o)&&t._setupWithForm(o,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let n=this.form.get(t.path);Io(n,t),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let n=this.form?.get(t.path);n&&Fo(n,t)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){Xe(this.form,this),this._oldForm&&de(this._oldForm,this)}static ɵfac=function(n){return new(n||a)(kr(be,10),kr(We,10),kr(Lt,8))};static ɵdir=EI({type:a,features:[Tp,Fm]})}return a})();var jo={provide:rt,useExisting:To$1(()=>Ut)};var Ut=(()=>{class a extends zo{form=null;ngSubmit=new He$1;get control(){return this.form}static ɵfac=(()=>{let t;return function(o){return(t||(t=ny(a)))(o||a)}})();static ɵdir=EI({type:a,selectors:[[``,`formGroup`,``]],hostBindings:function(n,o){n&1&&Wp(`submit`,function(r){return o.onSubmit(r)})(`reset`,function(){return o.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[fw([jo]),Tp]})}return a})();var Lo={provide:Y,useExisting:To$1(()=>Go)};var ca=Promise.resolve();var Go=(()=>{class a extends Y{_changeDetectorRef;callSetDisabledState;control=new jt;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name=``;isDisabled;model;options;update=new He$1;constructor(t,n,o,i,r,l,v,N){super(v,N,i),this._changeDetectorRef=r,this.callSetDisabledState=l,this._parent=t,this._setValidators(n),this._setAsyncValidators(o)}ngOnChanges(t){if(this._registered,this._checkForErrors(),!this._registered||`name`in t){if(this._registered&&(this._checkName(),this.formDirective)){let n=t.name.previousValue;this.formDirective.removeControl({name:n,path:this._getPath(n)})}this._setUpControl()}`isDisabled`in t&&this._updateDisabled(t),Aa(t,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}ɵngControlCreate(t){super.ngControlCreate(t)}ɵngControlUpdate(t){super.ngControlUpdate(t,!1)}get shouldBindRequired(){return!1}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Ge(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(t){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Ge(this.control,this,t))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(t){ca.then(()=>{this.control.setValue(t,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(t){let n=t.isDisabled.currentValue,o=n!==0&&zF(n);ca.then(()=>{o&&!this.control.disabled?this.control.disable():!o&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(t){return this._parent?Ma(t,this._parent):[t]}static ɵfac=function(n){return new(n||a)(kr(rt,9),kr(be,10),kr(We,10),kr(kt,10),kr(WF,8),kr(Lt,8),kr(pe$1,8),kr($a,8))};static ɵdir=EI({type:a,selectors:[[``,`ngModel`,``,3,`formControlName`,``,3,`formControl`,``]],inputs:{name:`name`,isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`],options:[0,`ngModelOptions`,`options`]},outputs:{update:`ngModelChange`},exportAs:[`ngModel`],standalone:!1,features:[fw([Lo,Va]),Tp,Fm,bI(null)]})}return a})();var ve=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=EI({type:a,selectors:[[`form`,3,`ngNoForm`,``,3,`ngNativeValidate`,``]],hostAttrs:[`novalidate`,``],standalone:!1})}return a})();var Uo={provide:kt,useExisting:To$1(()=>Ke),multi:!0};var Ho=(()=>{class a{_accessors=[];add(t,n){this._accessors.push([t,n])}remove(t){for(let n=this._accessors.length-1;n>=0;--n)if(this._accessors[n][1]===t){this._accessors.splice(n,1);return}}select(t){this._accessors.forEach(n=>{this._isSameGroup(n,t)&&n[1]!==t&&n[1].fireUncheck(t.value)})}_isSameGroup(t,n){return t[0].control?t[0]._parent===n._control._parent&&t[1].name===n.name:!1}static ɵfac=function(n){return new(n||a)};static ɵprov=Jt({token:a,factory:a.ɵfac})}return a})();var Ke=(()=>{class a extends pe{_registry;_injector;_state;_control;_fn;setDisabledStateFired=!1;onChange=()=>{};name;formControlName;value;callSetDisabledState=w(Lt,{optional:!0})??Gt;constructor(t,n,o,i){super(t,n),this._registry=o,this._injector=i}ngOnChanges(t){let n=this._control?.control;t.value&&n&&this.writeValue(n.value)}ngOnInit(){this._control=this._injector.get(Y),this._checkName(),this._registry.add(this._control,this)}ngOnDestroy(){this._registry.remove(this)}writeValue(t){this._state=t===this.value,this.setProperty(`checked`,this._state)}registerOnChange(t){this._fn=t,this.onChange=()=>{t(this.value),this._registry.select(this)}}setDisabledState(t){(this.setDisabledStateFired||t||this.callSetDisabledState===`whenDisabledForLegacyCode`)&&this.setProperty(`disabled`,t),this.setDisabledStateFired=!0}fireUncheck(t){this.writeValue(t)}_checkName(){this.name&&this.formControlName&&(this.name,this.formControlName),!this.name&&this.formControlName&&(this.name=this.formControlName)}static ɵfac=function(n){return new(n||a)(kr($a),kr(xr),kr(Ho),kr(pe$1))};static ɵdir=EI({type:a,selectors:[[`input`,`type`,`radio`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`type`,`radio`,`formControl`,``,3,`ngNoCva`,``],[`input`,`type`,`radio`,`ngModel`,``,3,`ngNoCva`,``]],hostBindings:function(n,o){n&1&&Wp(`change`,function(){return o.onChange()})(`blur`,function(){return o.onTouched()})},inputs:{name:`name`,formControlName:`formControlName`,value:`value`},standalone:!1,features:[fw([Uo]),Tp,Fm]})}return a})();var He=class extends Dt{constructor(e,t,n){super(Ze(t),Ye(n,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(e){return this.controls[this._adjustIndex(e)]}push(e,t={}){Array.isArray(e)?e.forEach(n=>{this.controls.push(n),this._registerControl(n)}):(this.controls.push(e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}insert(e,t,n={}){this.controls.splice(e,0,t),this._registerControl(t),this.updateValueAndValidity({emitEvent:n.emitEvent})}removeAt(e,t={}){let n=this._adjustIndex(e);n<0&&(n=0),this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),this.controls.splice(n,1),this.updateValueAndValidity({emitEvent:t.emitEvent})}setControl(e,t,n={}){let o=this._adjustIndex(e);o<0&&(o=0),this.controls[o]&&this.controls[o]._registerOnCollectionChange(()=>{}),this.controls.splice(o,1),t&&(this.controls.splice(o,0,t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(e,t={}){vh(()=>{Da(this,!1,e),e.forEach((n,o)=>{wa(this,!1,o),this.at(o).setValue(n,{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(e.forEach((n,o)=>{this.at(o)&&this.at(o).patchValue(n,{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e=[],t={}){this._forEachChild((n,o)=>{n.reset(e[o],G(q({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new st(this))}getRawValue(){return this.controls.map(e=>e.getRawValue())}clear(e={}){this.controls.length<1||(this._forEachChild(t=>t._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:e.emitEvent}))}_adjustIndex(e){return e<0?e+this.length:e}_syncPendingControls(){let e=this.controls.reduce((t,n)=>n._syncPendingControls()?!0:t,!1);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){this.controls.forEach((t,n)=>{e(t,n)})}_updateValue(){this.value=this.controls.filter(e=>e.enabled||this.disabled).map(e=>e.value)}_anyControls(e){return this.controls.some(t=>t.enabled&&e(t))}_setUpControls(){this._forEachChild(e=>this._registerControl(e))}_allControlsDisabled(){for(let e of this.controls)if(e.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(e){e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)}_find(e){return this.at(e)??null}};var Ia=new R(``);var $o={provide:Y,useExisting:To$1(()=>Ht)};var Ht=(()=>{class a extends Y{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(t){}model;update=new He$1;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(t,n,o,i,r,l,v){super(v,l,i),this._ngModelWarningConfig=r,this._parent=t,this._setValidators(n),this._setAsyncValidators(o)}_setupWithForm(t,n){this.control=t,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,Ge(t,this,n))}ngOnChanges(t){this._added||this._setUpControl(),Aa(t,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(t){this.viewModel=t,this.update.emit(t)}get path(){return Ma(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}ɵngControlCreate(t){super.ngControlCreate(t)}ɵngControlUpdate(t){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(t,!0))}static ɵfac=function(n){return new(n||a)(kr(rt,13),kr(be,10),kr(We,10),kr(kt,10),kr(Ia,8),kr($a,8),kr(pe$1,8))};static ɵdir=EI({type:a,selectors:[[``,`formControlName`,``]],inputs:{name:[0,`formControlName`,`name`],isDisabled:[0,`disabled`,`isDisabled`],model:[0,`ngModel`,`model`]},outputs:{update:`ngModelChange`},standalone:!1,features:[fw([$o,Va]),Tp,Fm,bI(null)]})}return a})();var qo={provide:kt,useExisting:To$1(()=>ye),multi:!0};function Fa(a,e){return a==null?`${e}`:(e&&typeof e==`object`&&(e=`Object`),`${a}: ${e}`.slice(0,50))}function Wo(a){return a.split(`:`)[0]}var ye=(()=>{class a extends pe{value;_optionMap=new Map;_idCounter=0;set compareWith(t){this._compareWith=t}_compareWith=Object.is;appRefInjector=w(Pr).injector;destroyRef=w(xe$1);cdr=w(WF);_queuedWrite=!1;_writeValueAfterRender(){this._queuedWrite||this.appRefInjector.destroyed||(this._queuedWrite=!0,mv({write:()=>{this.destroyRef.destroyed||(this._queuedWrite=!1,this.writeValue(this.value))}},{injector:this.appRefInjector}))}writeValue(t){this.cdr.markForCheck(),this.value=t;let o=Fa(this._getOptionId(t),t);this.setProperty(`value`,o)}registerOnChange(t){this.onChange=n=>{this.value=this._getOptionValue(n),t(this.value)}}_registerOption(){return(this._idCounter++).toString()}_getOptionId(t){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n),t))return n;return null}_getOptionValue(t){let n=Wo(t);return this._optionMap.has(n)?this._optionMap.get(n):t}static ɵfac=(()=>{let t;return function(o){return(t||(t=ny(a)))(o||a)}})();static ɵdir=EI({type:a,selectors:[[`select`,`formControlName`,``,3,`multiple`,``,3,`ngNoCva`,``],[`select`,`formControl`,``,3,`multiple`,``,3,`ngNoCva`,``],[`select`,`ngModel`,``,3,`multiple`,``,3,`ngNoCva`,``]],hostBindings:function(n,o){n&1&&Wp(`change`,function(r){return o.onChange(r.target.value)})(`blur`,function(){return o.onTouched()})},inputs:{compareWith:`compareWith`},standalone:!1,features:[fw([qo]),Tp]})}return a})();var Oa=(()=>{class a{_element;_renderer;_select;id;constructor(t,n,o){this._element=t,this._renderer=n,this._select=o,this._select&&(this.id=this._select._registerOption())}set ngValue(t){this._select!=null&&(this._select._optionMap.set(this.id,t),this._setElementValue(Fa(this.id,t)),this._select._writeValueAfterRender())}set value(t){this._setElementValue(t),this._select?._writeValueAfterRender()}_setElementValue(t){this._renderer.setProperty(this._element.nativeElement,`value`,t)}ngOnDestroy(){this._select?._optionMap.delete(this.id),this._select?._writeValueAfterRender()}static ɵfac=function(n){return new(n||a)(kr(xr),kr($a),kr(ye,9))};static ɵdir=EI({type:a,selectors:[[`option`]],inputs:{ngValue:`ngValue`,value:`value`},standalone:!1})}return a})();var Zo={provide:kt,useExisting:To$1(()=>Ra),multi:!0};function da(a,e){return a==null?`${e}`:(typeof e==`string`&&(e=`'${e}'`),e&&typeof e==`object`&&(e=`Object`),`${a}: ${e}`.slice(0,50))}function Yo(a){return a.split(`:`)[0]}var Ra=(()=>{class a extends pe{value;_optionMap=new Map;_idCounter=0;set compareWith(t){this._compareWith=t}_compareWith=Object.is;writeValue(t){this.value=t;let n;if(Array.isArray(t)){let o=t.map(i=>this._getOptionId(i));n=(i,r)=>{i._setSelected(o.indexOf(r)>-1)}}else n=o=>{o._setSelected(!1)};this._optionMap.forEach(n)}registerOnChange(t){this.onChange=n=>{let o=[],i=n.selectedOptions;if(i!==void 0){let r=i;for(let l=0;l<r.length;l++){let v=r[l],N=this._getOptionValue(v.value);o.push(N)}}else{let r=n.options;for(let l=0;l<r.length;l++){let v=r[l];if(v.selected){let N=this._getOptionValue(v.value);o.push(N)}}}this.value=o,t(o)}}_registerOption(t){let n=(this._idCounter++).toString();return this._optionMap.set(n,t),n}_getOptionId(t){for(let n of this._optionMap.keys())if(this._compareWith(this._optionMap.get(n)._value,t))return n;return null}_getOptionValue(t){let n=Yo(t);return this._optionMap.has(n)?this._optionMap.get(n)._value:t}static ɵfac=(()=>{let t;return function(o){return(t||(t=ny(a)))(o||a)}})();static ɵdir=EI({type:a,selectors:[[`select`,`multiple`,``,`formControlName`,``,3,`ngNoCva`,``],[`select`,`multiple`,``,`formControl`,``,3,`ngNoCva`,``],[`select`,`multiple`,``,`ngModel`,``,3,`ngNoCva`,``]],hostBindings:function(n,o){n&1&&Wp(`change`,function(r){return o.onChange(r.target)})(`blur`,function(){return o.onTouched()})},inputs:{compareWith:`compareWith`},standalone:!1,features:[fw([Zo]),Tp]})}return a})();var Pa=(()=>{class a{_element;_renderer;_select;id;_value;constructor(t,n,o){this._element=t,this._renderer=n,this._select=o,this._select&&(this.id=this._select._registerOption(this))}set ngValue(t){this._select!=null&&(this._value=t,this._setElementValue(da(this.id,t)),this._select.writeValue(this._select.value))}set value(t){this._select?(this._value=t,this._setElementValue(da(this.id,t)),this._select.writeValue(this._select.value)):this._setElementValue(t)}_setElementValue(t){this._renderer.setProperty(this._element.nativeElement,`value`,t)}_setSelected(t){this._renderer.setProperty(this._element.nativeElement,`selected`,t)}ngOnDestroy(){this._select&&(this._select._optionMap.delete(this.id),this._select.writeValue(this._select.value))}static ɵfac=function(n){return new(n||a)(kr(xr),kr($a),kr(Ra,9))};static ɵdir=EI({type:a,selectors:[[`option`]],inputs:{ngValue:`ngValue`,value:`value`},standalone:!1})}return a})();var Ta=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵmod=mI({type:a});static ɵinj=ql({})}return a})();function ma(a){return!!a&&(a.asyncValidators!==void 0||a.validators!==void 0||a.updateOn!==void 0)}var Xo=(()=>{class a{useNonNullable=!1;get nonNullable(){let t=new a;return t.useNonNullable=!0,t}group(t,n=null){let o=this._reduceControls(t),i={};return ma(n)?i=n:n!==null&&(i.validators=n.validator,i.asyncValidators=n.asyncValidator),new ue(o,i)}record(t,n=null){return new Ue(this._reduceControls(t),n)}control(t,n,o){let i={};return this.useNonNullable?(ma(n)?i=n:(i.validators=n,i.asyncValidators=o),new jt(t,G(q({},i),{nonNullable:!0}))):new jt(t,n,o)}array(t,n,o){return new He(t.map(r=>this._createControl(r)),n,o)}_reduceControls(t){let n={};return Object.keys(t).forEach(o=>{n[o]=this._createControl(t[o])}),n}_createControl(t){if(t instanceof jt)return t;if(t instanceof Dt)return t;if(Array.isArray(t)){let n=t[0],o=t.length>1?t[1]:null,i=t.length>2?t[2]:null;return this.control(n,o,i)}else return this.control(t)}static ɵfac=function(n){return new(n||a)};static ɵprov=Jt({token:a,factory:a.ɵfac})}return a})();var _e=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵprov=Jt({token:a,factory:()=>w(Xo).nonNullable})}return a})();var qr=(()=>{class a{static withConfig(t){return{ngModule:a,providers:[{provide:Lt,useValue:t.callSetDisabledState??Gt}]}}static ɵfac=function(n){return new(n||a)};static ɵmod=mI({type:a});static ɵinj=ql({imports:[Ta]})}return a})();var xe=(()=>{class a{static withConfig(t){return{ngModule:a,providers:[{provide:Ia,useValue:t.warnOnNgModelWithFormControl??`always`},{provide:Lt,useValue:t.callSetDisabledState??Gt}]}}static ɵfac=function(n){return new(n||a)};static ɵmod=mI({type:a});static ɵinj=ql({imports:[Ta]})}return a})();var qt=[`#ff0000`,`#ff6b6b`,`#c8692b`,`#ff9100`,`#c9a227`,`#ffff00`,`#c6f04a`,`#00ff00`,`#2fa35a`,`#1fc7a5`,`#a1ffff`,`#00c8ff`,`#4d91ff`,`#3b5bff`,`#b39dff`,`#8900ba`,`#ffa3fa`,`#f75590`,`#a3826d`,`#ffe4a6`,`#ffffff`,`#a1a1a1`,`#6f8fa8`,`#000000`];function $t(a,e){let t=e/100,n=.85*Math.min(t,1-t),o=i=>{let r=(i+a/30)%12,l=t-n*Math.max(-1,Math.min(r-3,9-r,1));return Math.round(255*l).toString(16).padStart(2,`0`)};return`#`+o(0)+o(8)+o(4)}function za(a){let e=qt.find(n=>!a.includes(n));if(e)return e;let t=0;for(;a.includes($t(t,65));)t+=7;return $t(t,65)}function ja(a){let[e,t,n]=[1,3,5].map(o=>parseInt(a.slice(o,o+2),16));return .3*e+.59*t+.11*n<110}var Ko=(a,e)=>e.color;function Qo(a,e){a&1&&(Nu(),jp(0,`svg`,10))}function Jo(a,e){if(a&1){let t=ED();Ni(0,`button`,9),Wp(`click`,function(){let o=hu(t).$implicit,i=_D();return gu(i.color.set(o.color))}),cD(1,Qo,1,0,`svg`,10),$c()}if(a&2){let t=e.$implicit,n=_D();Kp(`background`,t.color)(`color`,n.isDark(t.color)?`white`:`black`),Jp(`black`,t.color===`#000000`),Fp(`disabled`,t.taken),Pp(`aria-label`,`Kolor `+t.color)(`aria-pressed`,t.color===n.color()),Pv(),uD(t.color===n.color()?1:-1)}}function ti(a,e){if(a&1){let t=ED();Ni(0,`div`,8)(1,`label`),nw(2,` Barwa `),Ni(3,`input`,11,0),Wp(`input`,function(){hu(t);let o=kD(4),i=_D();return i.hue.set(+o.value),gu(i.useCustom())}),$c()(),Ni(5,`label`),nw(6,` Jasność `),Ni(7,`input`,12,1),Wp(`input`,function(){hu(t);let o=kD(8),i=_D();return i.lightness.set(+o.value),gu(i.useCustom())}),$c()()()}if(a&2){let t=_D();Pv(3),Fp(`value`,t.hue()),Pv(4),Kp(`background`,t.lightnessTrack()),Fp(`value`,t.lightness())}}var La=(()=>{class a{constructor(){this.color=BF.required(),this.takenColors=HF([]),this.customOpen=Qo$1(!1),this.hue=Qo$1(210),this.lightness=Qo$1(60),this.lightnessTrack=Tw(()=>`linear-gradient(to right, ${[25,58,92].map(n=>$t(this.hue(),n)).join(`, `)})`),this.isDark=ja,this.options=Tw(()=>{let t=new Set(this.takenColors());return(qt.includes(this.color())?qt:[this.color(),...qt]).filter(Boolean).map(o=>({color:o,taken:t.has(o)&&o!==this.color()})).sort((o,i)=>Number(o.taken)-Number(i.taken))})}useCustom(){this.color.set($t(this.hue(),this.lightness()))}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-color-picker`]],inputs:{color:[1,`color`],takenColors:[1,`takenColors`]},outputs:{color:`colorChange`},decls:12,vars:4,consts:[[`hueInput`,``],[`lightInput`,``],[1,`field`],[1,`label`],[1,`palette`],[`type`,`button`,1,`swatch`,3,`black`,`disabled`,`background`,`color`],[`type`,`button`,1,`toggle`,3,`click`],[`lucideChevronDown`,``,`size`,`20`],[1,`custom`],[`type`,`button`,1,`swatch`,3,`click`,`disabled`],[`lucideCheck`,``,`size`,`22`],[`type`,`range`,`min`,`0`,`max`,`359`,1,`hue`,3,`input`,`value`],[`type`,`range`,`min`,`25`,`max`,`92`,3,`input`,`value`]],template:function(n,o){n&1&&(Ni(0,`div`,2)(1,`span`,3),nw(2,`Kolor`),$c(),Ni(3,`div`,4),fD(4,Jo,2,10,`button`,5,Ko),$c(),Ni(6,`p`),nw(7,`Przygaszone kolory mają już inne kategorie.`),$c(),Ni(8,`button`,6),Wp(`click`,function(){return o.customOpen.set(!o.customOpen())}),Nu(),jp(9,`svg`,7),nw(10,` Inny kolor `),$c(),cD(11,ti,9,4,`div`,8),$c()),n&2&&(Pv(4),pD(o.options()),Pv(4),Pp(`aria-expanded`,o.customOpen()),Pv(),Jp(`closed`,!o.customOpen()),Pv(2),uD(o.customOpen()?11:-1))},dependencies:[zu,Hu],styles:[`.palette[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:14px;border-radius:18px;background:var(--%NS%panel)}.swatch[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;aspect-ratio:1;border-radius:50%}.swatch.black[_ngcontent-%COMP%]{box-shadow:0 0 0 1px #8d879f}.swatch[_ngcontent-%COMP%]:disabled{opacity:.2}.swatch[aria-pressed=true][_ngcontent-%COMP%]{box-shadow:0 0 0 3px var(--%NS%panel),0 0 0 6px var(--%NS%text)}p[_ngcontent-%COMP%]{font-size:14px;color:var(--%NS%muted)}.toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;min-height:44px;font-size:16px;font-weight:600;color:var(--%NS%accent-text)}.closed[_ngcontent-%COMP%]{transform:rotate(-90deg)}.custom[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:20px;padding:16px 16px 22px;border-radius:18px;background:var(--%NS%panel)}label[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px;font-size:15px;font-weight:600;color:var(--%NS%muted)}input[_ngcontent-%COMP%]{appearance:none;width:100%;height:26px;margin:0;border-radius:13px}input[_ngcontent-%COMP%]::-webkit-slider-thumb{appearance:none;width:38px;height:38px;border:4px solid var(--%NS%bg);border-radius:50%;background:#fff;box-shadow:0 0 0 2px #fff}.hue[_ngcontent-%COMP%]{background:linear-gradient(to right,#f04242,#f0c442 12.5%,#f0e542,#dbf042 18.75%,#9af042,#59f042 31.25%,#42f04c,#42f06c 37.5%,#42f0ee,#426ff0 62.5%,#424ff0,#5642f0 68.75%,#9742f0,#d842f0 81.25%,#f042e8,#f042c7 87.5%,#f04245)}`]})}}return a})();function ei(a,e){if(a&1&&(Ni(0,`div`,7),jp(1,`app-strip`,11),Ni(2,`span`,12),nw(3),$c()()),a&2){let t=e.$implicit,n=_D();Pv(),Fp(`color`,n.color()),Pv(2),oh(t)}}var Ga=(()=>{class a{constructor(){this.categoryService=w(or),this.categories=this.categoryService.categories,this.products=w(K1).products,this.value=HF(),this.submitLabel=HF(`Zapisz`),this.saving=HF(!1),this.submitted=VF(),this.cancelled=VF(),this.form=w(_e).group({name:[``,[L.required,L.pattern(/\S/)]]}),this.pickedColor=Qo$1(``),this.takenColors=Tw(()=>(this.categories()??[]).filter(({_id:t})=>t!==this.value()?._id).map(({color:t})=>t)),this.color=Tw(()=>this.pickedColor()||this.value()?.color||za(this.takenColors())),this.examples=Tw(()=>{let t=(this.products()??[]).filter(({categoryId:n})=>n?._id===this.value()?._id).map(({name:n})=>n);return t.length&&this.value()?t.slice(0,2):[`Przykładowy produkt`]}),this.categoryService.fetchCategories().subscribe({error:()=>{}}),ju(()=>{this.form.reset({name:this.value()?.name??``}),this.pickedColor.set(``)})}pickColor(t){this.pickedColor.set(t)}submit(){if(this.form.invalid||this.saving())return;let t=this.form.getRawValue().name.trim();this.submitted.emit({name:t,color:this.color()})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-category-form`]],inputs:{value:[1,`value`],submitLabel:[1,`submitLabel`],saving:[1,`saving`]},outputs:{submitted:`submitted`,cancelled:`cancelled`},decls:17,vars:5,consts:[[3,`ngSubmit`,`formGroup`],[1,`field`],[`for`,`category-name`],[`type`,`text`,`id`,`category-name`,`placeholder`,`Wpisz nazwę`,`autocomplete`,`off`,`formControlName`,`name`,`cdkFocusInitial`,``,`required`,``,1,`input`],[3,`colorChange`,`color`,`takenColors`],[1,`label`],[1,`card`],[1,`row`],[1,`buttons`],[`type`,`button`,1,`btn`,`only_wide`,3,`click`],[`type`,`submit`,1,`btn`,`main`,3,`disabled`],[3,`color`],[1,`row_name`,`example`]],template:function(n,o){n&1&&(Ni(0,`form`,0),Wp(`ngSubmit`,function(){return o.submit()}),Ni(1,`div`,1)(2,`label`,2),nw(3,`Nazwa`),$c(),Ni(4,`input`,3),bE(),$c()(),Ni(5,`app-color-picker`,4),Wp(`colorChange`,function(r){return o.pickColor(r)}),$c(),Ni(6,`div`,1)(7,`span`,5),nw(8,`Tak będzie na liście`),$c(),Ni(9,`div`,6),fD(10,ei,4,2,`div`,7,dD),$c()(),Ni(12,`div`,8)(13,`button`,9),Wp(`click`,function(){return o.cancelled.emit()}),nw(14,` Anuluj `),$c(),Ni(15,`button`,10),nw(16),$c()()()),n&2&&(Fp(`formGroup`,o.form),Pv(4),CE(),Pv(),Fp(`color`,o.color())(`takenColors`,o.takenColors()),Pv(5),pD(o.examples()),Pv(5),Fp(`disabled`,o.form.invalid||o.saving()),Pv(),zc(` `,o.submitLabel(),` `))},dependencies:[xe,ve,Mt,he,ge,Et,Ut,Ht,La,ea],styles:[`[_nghost-%COMP%]{display:block;flex:1}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:20px;min-height:100%}.buttons[_ngcontent-%COMP%]{position:sticky;bottom:0;z-index:1;margin-top:auto;padding:8px 0 12px;background:var(--%NS%form-background, var(--%NS%bg))}`,`.example[_ngcontent-%COMP%]{display:flex;align-items:center;min-height:52px}`]})}}return a})();function ni(a,e){if(a&1&&(Ni(0,`p`,2),nw(1),$c()),a&2){let t=_D();Pv(),oh(t.error())}}var Ua=(()=>{class a{constructor(){this.categoryService=w(or),this.dialogRef=w(me$1),this.saving=Qo$1(!1),this.error=Qo$1(``)}save(t){this.saving.set(!0),this.error.set(``),this.categoryService.saveCategory(t).subscribe({next:n=>this.dialogRef.close(n),error:n=>{this.saving.set(!1),this.error.set(na(n))}})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-category-dialog`]],decls:4,vars:3,consts:[[`modal`,``],[`heading`,`Nowa kategoria`,3,`busy`],[`role`,`alert`,1,`alert`],[`submitLabel`,`Dodaj`,3,`submitted`,`cancelled`,`saving`]],template:function(n,o){if(n&1){let i=ED();Ni(0,`app-modal`,1,0),cD(2,ni,2,1,`p`,2),Ni(3,`app-category-form`,3),Wp(`submitted`,function(l){return o.save(l)})(`cancelled`,function(){hu(i);let l=kD(1);return gu(l.close())}),$c()()}n&2&&(Fp(`busy`,o.saving()),Pv(2),uD(o.error()?2:-1),Pv(),Fp(`saving`,o.saving()))},dependencies:[ga$1,Ga],encapsulation:2})}}return a})();var ai=(a,e)=>e._id;function oi(a,e){if(a&1&&(Ni(0,`option`,7),nw(1),$c()),a&2){let t=e.$implicit;Fp(`value`,t._id),Pv(),oh(t.name)}}var Ms=(()=>{class a{constructor(){this.value=HF(),this.submitLabel=HF(`Zapisz`),this.saving=HF(!1),this.submitted=VF(),this.cancelled=VF(),this.dialog=w(sa$1),this.categoryService=w(or),this.categories=Qo$1(this.categoryService.categories()),this.sortedCategories=Tw(()=>[...this.categories()??[]].sort((t,n)=>t.name.localeCompare(n.name,`pl`))),this.categoriesCurrent=!1,this.form=w(_e).group({name:[``,[L.required,L.pattern(/\S/)]],categoryId:[``,L.required],unit:[`sztuk`,L.required]}),this.categoryService.fetchCategories().pipe(T1()).subscribe({next:t=>{this.categories.set(t),this.categoriesCurrent=!0,this.dropDeletedCategory()},error:()=>{}}),ju(()=>{let{name:t,categoryId:n,unit:o}=this.value()??{};this.form.reset({name:t??``,categoryId:n??``,unit:o??`sztuk`}),vh(()=>this.dropDeletedCategory())})}dropDeletedCategory(){if(!this.categoriesCurrent)return;let t=this.categories(),{categoryId:n}=this.form.controls;t&&!t.some(({_id:o})=>o===n.value)&&n.setValue(``)}submit(){if(this.form.invalid||this.saving())return;let t=this.form.getRawValue();this.submitted.emit(G(q({},t),{name:t.name.trim()}))}openNewCategory(){this.dialog.open(Ua,{width:`400px`,panelClass:`form_dialog`}).afterClosed().subscribe(t=>{t&&(this.categories.update(n=>[...n??[],t]),this.form.controls.categoryId.setValue(t._id))})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-product-form`]],inputs:{value:[1,`value`],submitLabel:[1,`submitLabel`],saving:[1,`saving`]},outputs:{submitted:`submitted`,cancelled:`cancelled`},decls:33,vars:3,consts:[[3,`ngSubmit`,`formGroup`],[1,`field`],[`for`,`product-name`],[`type`,`text`,`id`,`product-name`,`placeholder`,`Wpisz nazwę`,`autocomplete`,`off`,`formControlName`,`name`,`cdkFocusInitial`,``,`required`,``,1,`input`],[`for`,`product-category`],[`id`,`product-category`,`formControlName`,`categoryId`,`required`,``,1,`input`],[`value`,``,`disabled`,``],[3,`value`],[`type`,`button`,1,`btn`,`plain`,3,`click`],[`id`,`product-unit`,1,`label`],[`role`,`radiogroup`,`aria-labelledby`,`product-unit`,1,`segments`],[`type`,`radio`,`formControlName`,`unit`,`value`,`sztuk`],[`type`,`radio`,`formControlName`,`unit`,`value`,`gram`],[`type`,`radio`,`formControlName`,`unit`,`value`,`kilogramów`],[1,`buttons`],[`type`,`button`,1,`btn`,`only_wide`,3,`click`],[`type`,`submit`,1,`btn`,`main`,3,`disabled`]],template:function(n,o){n&1&&(Ni(0,`form`,0),Wp(`ngSubmit`,function(){return o.submit()}),Ni(1,`div`,1)(2,`label`,2),nw(3,`Nazwa`),$c(),Ni(4,`input`,3),bE(),$c()(),Ni(5,`div`,1)(6,`label`,4),nw(7,`Kategoria`),$c(),Ni(8,`select`,5),bE(),Ni(9,`option`,6),nw(10,`Wybierz kategorię`),$c(),fD(11,oi,2,2,`option`,7,ai),$c(),Ni(13,`button`,8),Wp(`click`,function(){return o.openNewCategory()}),nw(14,` + Nowa kategoria `),$c()(),Ni(15,`div`,1)(16,`span`,9),nw(17,`Jednostka`),$c(),Ni(18,`div`,10)(19,`label`)(20,`input`,11),bE(),$c(),nw(21,`szt`),$c(),Ni(22,`label`)(23,`input`,12),bE(),$c(),nw(24,`g`),$c(),Ni(25,`label`)(26,`input`,13),bE(),$c(),nw(27,`kg `),$c()()(),Ni(28,`div`,14)(29,`button`,15),Wp(`click`,function(){return o.cancelled.emit()}),nw(30,` Anuluj `),$c(),Ni(31,`button`,16),nw(32),$c()()()),n&2&&(Fp(`formGroup`,o.form),Pv(4),CE(),Pv(4),CE(),Pv(3),pD(o.sortedCategories()),Pv(9),CE(),Pv(3),CE(),Pv(3),CE(),Pv(5),Fp(`disabled`,o.form.invalid||o.saving()),Pv(),zc(` `,o.submitLabel(),` `))},dependencies:[xe,ve,Oa,Pa,Mt,ye,Ke,he,ge,Et,Ut,Ht],styles:[`[_nghost-%COMP%]{display:block;flex:1}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:20px;min-height:100%}.buttons[_ngcontent-%COMP%]{position:sticky;bottom:0;z-index:1;margin-top:auto;padding:8px 0 12px;background:var(--%NS%form-background, var(--%NS%bg))}`]})}}return a})();function ii(a,e){if(a&1){let t=ED();Ni(0,`button`,4),Wp(`click`,function(){hu(t);let o=_D(),i=kD(2);return o.term.set(``),gu(i.focus())}),Nu(),jp(1,`svg`,5),$c()}}var Rs=(()=>{class a{constructor(){this.term=BF(``),this.placeholder=HF.required()}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-search-field`]],inputs:{term:[1,`term`],placeholder:[1,`placeholder`]},outputs:{term:`termChange`},decls:4,vars:4,consts:[[`field`,``],[`lucideSearch`,``,`size`,`22`],[`type`,`text`,`enterkeyhint`,`search`,`autocomplete`,`off`,3,`input`,`click`,`placeholder`,`value`],[`type`,`button`,`aria-label`,`Wyczyść`,1,`icon_btn`],[`type`,`button`,`aria-label`,`Wyczyść`,1,`icon_btn`,3,`click`],[`lucideX`,``,`size`,`22`]],template:function(n,o){if(n&1){let i=ED();Nu(),jp(0,`svg`,1),Mu(),Ni(1,`input`,2,0),Wp(`input`,function(){hu(i);let l=kD(2);return gu(o.term.set(l.value))})(`click`,function(){hu(i);let l=kD(2);return gu(l.select())}),$c(),cD(3,ii,2,0,`button`,3)}n&2&&(Pv(),Fp(`placeholder`,o.placeholder())(`value`,o.term()),Pp(`aria-label`,o.placeholder()),Pv(2),uD(o.term()?3:-1))},dependencies:[t1,n1],styles:[`[_nghost-%COMP%]{display:flex;align-items:center;gap:10px;height:52px;padding-left:14px;border-radius:16px;background:var(--%NS%field);color:var(--%NS%muted)}[_nghost-%COMP%]:focus-within{outline:2px solid var(--%NS%accent-text)}input[_ngcontent-%COMP%]{flex:1;min-width:0;height:100%;padding:0 14px 0 0;border:none;outline:none;background:none;color:var(--%NS%text)}input[_ngcontent-%COMP%]::placeholder{color:var(--%NS%muted);opacity:1}`]})}}return a})();function Ts(a){return a.toLocaleLowerCase(`pl`).normalize(`NFD`).replace(new RegExp(`\\p{M}`,`gu`),``).replace(/ł/g,`l`)}function Ha(a,e){a.open(e,void 0,{duration:3e3,panelClass:`message_bar`})}var Zs=(()=>{class a{constructor(){this.productService=w(K1),this.snackBar=w(Jn),this.product=HF.required(),this.disabled=HF(!1)}toggle(){let{_id:t,favourite:n}=this.product();this.productService.setFavourite(t,!n).subscribe({error:o=>Ha(this.snackBar,T(o,`Nie udało się zapisać ulubionego.`))})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=hI({type:a,selectors:[[`app-star`]],inputs:{product:[1,`product`],disabled:[1,`disabled`]},decls:2,vars:4,consts:[[`type`,`button`,`aria-label`,`Ulubiony`,1,`icon_btn`,3,`click`,`disabled`],[`lucideStar`,``,`size`,`22`]],template:function(n,o){n&1&&(Ni(0,`button`,0),Wp(`click`,function(){return o.toggle()}),Nu(),jp(1,`svg`,1),$c()),n&2&&(Fp(`disabled`,o.disabled()),Pp(`aria-pressed`,!!o.product().favourite),Pv(),Jp(`on`,o.product().favourite))},dependencies:[o1],styles:[`svg[_ngcontent-%COMP%]{color:#a8a2b6}.on[_ngcontent-%COMP%]{color:#ffd60a;fill:#ffd60a}`]})}}return a})();export{qr as _,Ms as a,ye as b,Pa as c,Ua as d,Zs as f,na as g,he as h,Jn as i,Rs as l,gr as m,Go as n,Nr as o,ea as p,Ha as r,Oa as s,Ga as t,Ts as u,ro as v,ta as y};