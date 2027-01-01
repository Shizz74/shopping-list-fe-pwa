import{$n as qp,$t as cD,A as Ho,Ar as zh,Bt as Yp,C as G,Cn as ih,Cr as xp,Gn as pD,Gt as _r,H as Lc,Ht as _D,I as J,K as Lp,Kt as _u,Lt as XF,M as ID,N as If,Nn as lw,Or as z,Ot as VD,P as Ir,Pt as Wi,Q as Mp,Rn as mu,Rt as YD,S as Fp,Un as nu,Vn as nh,Vt as Zp,Xn as qF,Xt as bD,Yn as q$1,_r as wD,a as A,b as Fa,bn as iD,bt as Sg,c as Bo,cn as fe,ct as Pp,d as CD,dn as fw,en as de,ft as Qt,g as D,gn as gr,in as e0,it as Oc,jn as kp,kn as kc,kt as Vp,l as Bp,ln as fg,mn as gh,mt as Rc,n as $h,nn as dw,nr as rh,or as sh,pt as RI,q as MD,qt as aD,r as $p,rr as ru,sn as ew,tr as rD,vn as hr,w as GF,wn as iw,y as FI,yr as wi,yt as Se,z as Jv,zn as mw,zt as YF}from"./chunk-CzPld8Yt.js";import{C as kp$1,d as Te}from"./chunk-bmXFU5EH.js";import"./chunk-BJImS9NK.js";import{a as p,n as U,o as F,r as g,s as T,t as D$1}from"./main-XR4SSK7Y.js";import{C as ut,E as wt,S as ra$1,T as ws,_ as mn,a as M,c as Yi,d as fe$1,g as me,h as ka$1,i as K,l as Z,o as Q,r as E,s as St,t as $,u as b,v as mt,w as ve,x as q$2,y as on}from"./chunk-BRSBGP_R.js";import{n as Z$1,t as K$1}from"./chunk-L5T9XnoD.js";import"./chunk-C17-wuwf.js";import{n as F$1,t as A$1}from"./chunk-DTTI5H2l.js";import"./chunk-BGzrg_Wq.js";import{a as st,i as pe,n as Ui,r as mt$1,t as Ct}from"./chunk-CSxXv9Lt.js";import{t as o}from"./chunk-DkaYfjk9.js";import{n as Oe,r as pe$1,t as Ne}from"./chunk-8lGUz2fy.js";var Kn={capture:!0};var Qn=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var Et=`mat-ripple-loader-uninitialized`;var Mt=`mat-ripple-loader-class-name`;var On=`mat-ripple-loader-centered`;var ft=`mat-ripple-loader-disabled`;var Rn=(()=>{class e{_document=D(Ho);_animationsDisabled=wt();_globalRippleOptions=D(Ct,{optional:!0});_platform=D(b);_ngZone=D(z);_injector=D(de);_eventCleanups;_hosts=new Map;constructor(){let t=D(gr).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Qn.map(n=>t.listen(this._document,n,this._onInteraction,Kn)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(Et,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(Mt))&&t.setAttribute(Mt,n.className||``),n.centered&&t.setAttribute(On,``),n.disabled&&t.setAttribute(ft,``)}setDisabled(t,n){let a=this._hosts.get(t);a?(a.target.rippleDisabled=n,!n&&!a.hasSetUpEvents&&(a.hasSetUpEvents=!0,a.renderer.setupTriggerEvents(t))):n?t.setAttribute(ft,``):t.removeAttribute(ft)}_onInteraction=t=>{let n=E(t);if(n instanceof HTMLElement){let a=n.closest(`[${Et}="${this._globalRippleOptions?.namespace??``}"]`);a&&this._createRipple(a)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(Mt)),t.append(n);let a=this._globalRippleOptions,o=this._animationsDisabled?0:a?.animation?.enterDuration??mt$1.enterDuration,i=this._animationsDisabled?0:a?.animation?.exitDuration??mt$1.exitDuration,m={rippleDisabled:this._animationsDisabled||a?.disabled||t.hasAttribute(ft),rippleConfig:{centered:t.hasAttribute(On),terminateOnPointerUp:a?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:i}}},h=new pe(m,this._ngZone,n,this._platform,this._injector),T=!m.rippleDisabled;T&&h.setupTriggerEvents(t),this._hosts.set(t,{target:m,renderer:h,hasSetUpEvents:T}),t.removeAttribute(Et)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||e)};static ɵprov=Qt({token:e,factory:e.ɵfac})}return e})();var Xn=new A(`MAT_BUTTON_CONFIG`);function Fn(e){return e==null?void 0:e0(e)}var Ln=(()=>{class e{_elementRef=D(Ir);_ngZone=D(z);_animationsDisabled=wt();_config=D(Xn,{optional:!0});_focusMonitor=D(mt);_cleanupClick;_renderer=D(Fa);_rippleLoader=D(Rn);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=GF(!1,{transform:XF});constructor(){D(Z).load(st);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||e)};static ɵdir=FI({type:e,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,a){n&2&&(kp(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a._getAriaDisabled())(`tabindex`,a._getTabIndex()),VD(a.color?`mat-`+a.color:``),Yp(`mat-mdc-button-progress-indicator-shown`,a.showProgress())(`mat-mdc-button-disabled`,a.disabled)(`mat-mdc-button-disabled-interactive`,a.disabledInteractive)(`mat-unthemed`,!a.color)(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,XF],disabled:[2,`disabled`,`disabled`,XF],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,XF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,XF],tabIndex:[2,`tabIndex`,`tabIndex`,Fn],_tabindex:[2,`tabindex`,`_tabindex`,Fn],showProgress:[1,`showProgress`]}})}return e})();var jn=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Vn=(()=>{class e extends Ln{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=na(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,a=this._appearance?jn.get(this._appearance):null,o=jn.get(t);a&&n.remove(...a),n.add(...o),this._appearance=t}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function a(o,i){o&1&&(Oc(0,`div`,2),bD(1,3),kc())}return RI({type:e,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Mp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(i,m){i&1&&(wD(t),Fp(0,`span`,0),bD(1),Oc(2,`span`,1),bD(3,1),kc(),bD(4,2),rD(5,a,2,0,`div`,2),Fp(6,`span`,3)(7,`span`,4)),i&2&&(Yp(`mdc-button__ripple`,!m._isFab)(`mdc-fab__ripple`,m._isFab),Jv(5),iD(m.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return e})();function na(e){return e.hasAttribute(`mat-raised-button`)?`elevated`:e.hasAttribute(`mat-stroked-button`)?`outlined`:e.hasAttribute(`mat-flat-button`)?`filled`:e.hasAttribute(`mat-button`)?`text`:null}var aa=Math.pow(2,31)-1;var tt=class{_overlayRef;instance;containerInstance;_afterDismissed=new J;_afterOpened=new J;_onAction=new J;_durationTimeoutId;_dismissedByAction=!1;constructor(r,t){this._overlayRef=t,this.containerInstance=r,r._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(r){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(r,aa))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Un=new A(`MatSnackBarData`);var H=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var ea=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=FI({type:e,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return e})();var oa=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=FI({type:e,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return e})();var ia=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=FI({type:e,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return e})();var ra=(()=>{class e{snackBarRef=D(tt);data=D(Un);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){function t(n,a){if(n&1){let o=pD();wi(0,`div`,1)(1,`button`,2),Bp(`click`,function(){nu(o);let m=ID();return ru(m.action())}),YD(2),Rc()()}if(n&2){let o=ID();Jv(2),Lc(` `,o.data.action,` `)}}return RI({type:e,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(a,o){a&1&&(wi(0,`div`,0),YD(1),Rc(),rD(2,t,3,1,`div`,1)),a&2&&(Jv(),Lc(` `,o.data.message,`
`),Jv(),iD(o.hasAction?2:-1))},dependencies:[Vn,ea,oa,ia],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return e})();var Bt=`_mat-snack-bar-enter`;var zt=`_mat-snack-bar-exit`;var sa=(()=>{class e extends q$2{_ngZone=D(z);_elementRef=D(Ir);_changeDetectorRef=D(YF);_platform=D(b);_animationsDisabled=wt();snackBarConfig=D(H);_document=D(Ho);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=D(de);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new J;_onExit=new J;_onEnter=new J;_animationState=`void`;_live;_label;_role;_liveElementId=D(M).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===zt?this._completeExit():t===Bt&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?If(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Bt)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Bt)},200)))}exit(){return this._destroyed?$h(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?If(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(zt)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(zt),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(i=>t.classList.add(i)):t.classList.add(n)),this._exposeToModals();let a=this._label.nativeElement,o=`mdc-snackbar__label`;a.classList.toggle(o,!a.querySelector(`.${o}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<n.length;a++){let o=n[a],i=o.getAttribute(`aria-owns`);this._trackedModals.add(o),i?i.indexOf(t)===-1&&o.setAttribute(`aria-owns`,i+` `+t):o.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let a=n.replace(this._liveElementId,``).trim();a.length>0?t.setAttribute(`aria-owns`,a):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),a=t.querySelector(`[aria-live]`);if(n&&a){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(o=document.activeElement),n.removeAttribute(`aria-hidden`),a.appendChild(n),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`label`];function n(a,o){}return RI({type:e,selectors:[[`mat-snack-bar-container`]],viewQuery:function(o,i){if(o&1&&qp(fe$1,7)(t,7),o&2){let m;CD(m=_D())&&(i._portalOutlet=m.first),CD(m=_D())&&(i._label=m.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(o,i){o&1&&Bp(`animationend`,function(h){return i.onAnimationEnd(h.animationName)})(`animationcancel`,function(h){return i.onAnimationEnd(h.animationName)}),o&2&&Yp(`mat-snack-bar-container-enter`,i._animationState===`visible`)(`mat-snack-bar-container-exit`,i._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!i._animationsDisabled)},features:[Mp],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(o,i){o&1&&(wi(0,`div`,1)(1,`div`,2,0)(3,`div`,3),xp(4,n,0,0,`ng-template`,4),Rc(),Pp(5,`div`),Rc()()),o&2&&(Jv(5),kp(`aria-live`,i._live)(`role`,i._role)(`id`,i._liveElementId))},dependencies:[fe$1],styles:[`@keyframes _mat-snack-bar-enter {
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
`],encapsulation:2,changeDetection:1})})()}return e})();var ma=new A(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new H});var $n=(()=>{class e{_live=D(on);_injector=D(de);_breakpointObserver=D(Yi);_parentSnackBar=D(e,{optional:!0,skipSelf:!0});_defaultConfig=D(ma);_animationsDisabled=wt();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=ra;snackBarContainerComponent=sa;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,a){let o=q$1(q$1({},this._defaultConfig),a);return o.data={message:t,action:n},o.announcementMessage===t&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let a=n&&n.viewContainerRef&&n.viewContainerRef.injector,o=de.create({parent:a||this._injector,providers:[{provide:H,useValue:n}]}),i=new K(this.snackBarContainerComponent,n.viewContainerRef,o),m=t.attach(i);return m.instance.snackBarConfig=n,m.instance}_attach(t,n){let a=q$1(q$1(q$1({},new H),this._defaultConfig),n),o=this._createOverlay(a),i=this._attachSnackBarContainer(o,a),m=new tt(i,o);if(t instanceof hr){let h=new $(t,null,{$implicit:a.data,snackBarRef:m});m.instance=i.attachTemplatePortal(h)}else{let h=this._createInjector(a,m),T=new K(t,void 0,h);m.instance=i.attachComponentPortal(T).instance}return this._breakpointObserver.observe(ws.HandsetPortrait).pipe(Sg(o.detachments())).subscribe(h=>{o.overlayElement.classList.toggle(this.handsetCssClass,h.matches)}),a.announcementMessage&&i._onAnnounce.subscribe(()=>{this._live.announce(a.announcementMessage,a.politeness)}),this._animateSnackBar(m,a),this._openedSnackBarRef=m,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new Q;n.direction=t.direction;let a=me(this._injector),o=t.direction===`rtl`,i=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!o||t.horizontalPosition===`end`&&o,m=!i&&t.horizontalPosition!==`center`;return i?a.left(`0`):m?a.right(`0`):a.centerHorizontally(),t.verticalPosition===`top`?a.top(`0`):a.bottom(`0`),n.positionStrategy=a,n.disableAnimations=this._animationsDisabled,ut(this._injector,n)}_createInjector(t,n){let a=t&&t.viewContainerRef&&t.viewContainerRef.injector;return de.create({parent:a||this._injector,providers:[{provide:tt,useValue:n},{provide:Un,useValue:t.data}]})}static ɵfac=function(n){return new(n||e)};static ɵprov=Qt({token:e,factory:e.ɵfac})}return e})();function ca(e,r){if(e&1&&(wi(0,`div`,2),YD(1),Rc()),e&2){let t=ID();Jv(),nh(t.error())}}var Zn=(()=>{class e{constructor(){this.productService=D(F),this.dialogRef=D(ve),this.initialValue=D(mn),this.saving=Bo(!1),this.error=Bo(``)}save(t){this.saving.set(!0),this.error.set(``),this.productService.saveProduct(t).subscribe({next:n=>this.dialogRef.close(n),error:n=>{this.saving.set(!1),this.error.set(n.error===`product_exist`?`Produkt z taką nazwą już istnieje`:`Nie udało się dodać produktu. Spróbuj ponownie.`)}})}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=RI({type:e,selectors:[[`app-product-dialog`]],decls:4,vars:4,consts:[[`modal`,``],[`heading`,`Nowy produkt`,3,`busy`],[`role`,`alert`,1,`alert`,`alert-danger`],[`submitLabel`,`Dodaj do listy`,`cancelLabel`,`Anuluj`,3,`submitted`,`cancelled`,`value`,`saving`]],template:function(n,a){if(n&1){let o=pD();wi(0,`app-modal`,1,0),rD(2,ca,2,1,`div`,2),wi(3,`app-product-form`,3),Bp(`submitted`,function(m){return a.save(m)})(`cancelled`,function(){nu(o);let m=MD(1);return ru(m.close())}),Rc()()}n&2&&(Lp(`busy`,a.saving()),Jv(2),iD(a.error()?2:-1),Jv(),Lp(`value`,a.initialValue)(`saving`,a.saving()))},dependencies:[ka$1,Ui],encapsulation:2})}}return e})();function da(e,r){e&1&&Fp(0,`span`,1)}function la(e,r){e&1&&Fp(0,`img`,2)}function ba(e,r){e&1&&(mu(),Oc(0,`svg`,3),Fp(1,`circle`,5)(2,`path`,6),kc())}function ua(e,r){e&1&&Fp(0,`span`,8)}function pa(e,r){if(e&1&&(Fp(0,`img`,7),rD(1,ua,1,0,`span`,8)),e&2){let t=ID();Jv(),iD(t.unsaved()?1:-1)}}var Hn=(()=>{class e{constructor(){this.status=GF.required(),this.unsaved=GF(!1),this.save=qF(),this.message=mw(()=>this.status()===`saved`?`Zapisano`:this.status()===`failed`?`Nie udało się zapisać`:``)}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=RI({type:e,selectors:[[`app-save-status`]],inputs:{status:[1,`status`],unsaved:[1,`unsaved`]},outputs:{save:`save`},decls:7,vars:3,consts:[[`type`,`button`,`aria-label`,`Zapisz`,3,`click`,`disabled`],[1,`spinner`],[`width`,`30px`,`src`,`assets/icons/checkmark-64-green.png`,`alt`,``],[`viewBox`,`0 0 30 30`,`aria-hidden`,`true`,1,`failed_icon`],[`role`,`status`,1,`message`],[`cx`,`15`,`cy`,`15`,`r`,`13`],[`d`,`M10 10l10 10M20 10l-10 10`],[`width`,`30px`,`src`,`assets/icons/save-48-green.png`,`alt`,``],[`title`,`Niezapisane zmiany`,1,`unsaved_dot`]],template:function(n,a){if(n&1&&(Oc(0,`button`,0),$p(`click`,function(){return a.save.emit()}),rD(1,da,1,0,`span`,1)(2,la,1,0,`img`,2)(3,ba,3,0,`svg`,3)(4,pa,2,1),kc(),Oc(5,`span`,4),YD(6),kc()),n&2){let o;Vp(`disabled`,a.status()===`saving`),Jv(),iD((o=a.status())===`saving`?1:o===`saved`?2:o===`failed`?3:4),Jv(5),nh(a.message())}},styles:[`button[_ngcontent-%COMP%]{position:relative;width:42px;height:37px}.spinner[_ngcontent-%COMP%]{display:inline-block;box-sizing:border-box;width:26px;height:26px;border:3px solid var(--%NS%accept-color);border-top-color:transparent;border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.failed_icon[_ngcontent-%COMP%]{width:30px;height:30px;fill:none;stroke:var(--%NS%decline-color);stroke-width:2;stroke-linecap:round}.unsaved_dot[_ngcontent-%COMP%]{position:absolute;top:0;right:0;width:10px;height:10px;border-radius:50%;background:var(--%NS%active-color)}.message[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@keyframes _ngcontent-%COMP%_spin{to{transform:rotate(360deg)}}`]})}}return e})();function qn(e,r){return!e.categoryId!=!r.categoryId?e.categoryId?-1:1:(e.categoryId?.name??``).localeCompare(r.categoryId?.name??``,`pl`)||e.name.localeCompare(r.name,`pl`)}function q(e,r){let t=new Map(e.map(a=>[a._id,a])),n=new Set(r.map(a=>a._id));return{upsert:r.filter(a=>{let o=t.get(a._id);return!o||o.amountToBuy!==a.amountToBuy||o.active!==a.active}),remove:e.filter(a=>!n.has(a._id)).map(a=>a._id)}}function Y(e,r){let t=new Set(r.remove),n=new Map(r.upsert.map(o=>[o._id,o])),a=new Set(e.map(o=>o._id));return[...e.filter(o=>!t.has(o._id)).map(o=>n.get(o._id)??o),...r.upsert.filter(o=>!a.has(o._id))]}function vt(e){return e.upsert.length>0||e.remove.length>0}var ht=3e3;var fa=2e3;var va=3e4;var ha=2e4;var Yn=[5e3,15e3,3e4,6e4];var Dt=(()=>{class e{constructor(){this.listsService=D(T),this.sync=D(U),this.outbox=D(kp$1),this.base=Bo([]),this.draft=Bo([]),this.products=this.draft.asReadonly(),this.loadState=Bo(`loading`),this.saveStatus=Bo(`idle`),this.hasUnsavedChanges=mw(()=>vt(q(this.base(),this.draft()))),this.listId=``,this.saving=!1,this.closed=!1,this.retries=0,this.storedDraft=null,Wi(window,`online`).pipe(St()).subscribe(()=>{this.loadState()===`failed`?this.load(this.listId):this.saveNow()}),Wi(document,`visibilitychange`).pipe(St()).subscribe(()=>{document.visibilityState===`hidden`?this.saveNow():this.refresh()}),fg(ha).pipe(St()).subscribe(()=>this.refresh()),_u(()=>{this.outbox.pendingIds(),gh(()=>{this.loadState()===`ready`&&this.hasUnsavedChanges()&&this.scheduleSave(ht)})}),D(Se).onDestroy(()=>{this.closed=!0,this.saveNow(),this.loadState()===`deleted`&&g(this.listId,null),this.saving||this.sync.listClosed(this,!1)})}load(t){this.listId=t,this.sync.listOpened(this,t);let n=this.listsService.storedList(t);if(n){this.show(n),this.refresh();return}this.loadState.set(`loading`),this.listsService.getSpecList(t).subscribe({next:a=>{if(!this.closed){if(!a)return this.onDeleted();this.listsService.storeList(t,a),this.show(a)}},error:()=>this.loadState.set(`failed`)})}show(t){let n=this.withAmount(t.products),a=D$1(p(t._id));this.base.set(n),this.draft.set(Y(n,a)),this.storeDraft(),this.loadState.set(`ready`);let o=this.listsService.currentSave(t._id);o?this.waitForSave(Y(n,o.changes),o.list):this.hasUnsavedChanges()&&this.scheduleSave(ht)}update(t){this.loadState()===`ready`&&(this.draft.update(t),this.storeDraft(),this.retries=0,this.scheduleSave(ht))}saveNow(){this.retries=0,this.save(),(!navigator.onLine||this.isNew())&&this.hasUnsavedChanges()&&this.showStatus(`failed`)}isNew(){return this.outbox.pendingIds().has(this.listId)}save(){if(clearTimeout(this.saveTimer),this.saving||!this.hasUnsavedChanges()||this.loadState()!==`ready`||!navigator.onLine||this.isNew())return;let t=this.outbox.withoutPending(q(this.base(),this.draft()));vt(t)&&this.waitForSave(Y(this.base(),t),this.listsService.patchProducts(this.listId,t))}waitForSave(t,n){this.saving=!0,this.showStatus(`saving`),n.pipe(zh(va)).subscribe({next:a=>{this.listsService.storeList(this.listId,a),this.onSaved(t,this.withAmount(a.products))},error:a=>this.onSaveFailed(a)})}onSaved(t,n){let a=q(t,this.draft());this.base.set(n),this.draft.set(Y(n,a)),this.storeDraft(),this.saving=!1,this.retries=0,this.showStatus(`saved`),this.closed?this.sync.listClosed(this,!1):this.hasUnsavedChanges()&&this.scheduleSave(ht)}onDeleted(){this.listsService.storeList(this.listId,null),this.loadState.set(`deleted`)}onSaveFailed(t){if(this.saving=!1,this.showStatus(`failed`),this.closed)return this.sync.listClosed(this,!0);if(t.error===`list_not_found`)return this.onDeleted();if(t.status===400)return;let n=Yn[Math.min(this.retries++,Yn.length-1)];this.scheduleSave(n)}scheduleSave(t){clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.save(),t)}showStatus(t){clearTimeout(this.statusTimer),this.saveStatus.set(t),(t===`saved`||t===`failed`)&&(this.statusTimer=setTimeout(()=>this.saveStatus.set(`idle`),fa))}refresh(){if(this.loadState()!==`ready`||this.saving||this.isNew()||document.visibilityState===`hidden`)return;let t=this.base();this.listsService.getSpecList(this.listId).subscribe({next:n=>{if(this.closed||this.saving||this.base()!==t)return;if(!n)return this.onDeleted();this.listsService.storeList(this.listId,n);let a=q(t,this.draft()),o=this.withAmount(n.products);this.base.set(o),this.draft.set(Y(o,a)),this.storeDraft()},error:()=>{}})}storeDraft(){if(this.closed&&p(this.listId)!==this.storedDraft)return;let t=q(this.base(),this.draft());this.storedDraft=vt(t)?JSON.stringify(t):null,g(this.listId,this.storedDraft)}withAmount(t){return t.filter(n=>n.amountToBuy>0)}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵprov=fe({token:e,factory:e.ɵfac})}}return e})();var ga=[`*`];function ya(e,r){e&1&&Fp(0,`img`,2)}var Wn=(()=>{class e{constructor(){this.product=GF.required(),this.showPlus=GF(!1),this.bought=GF(!1),this.nameClick=qF()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=RI({type:e,selectors:[[`app-product-row`]],hostAttrs:[1,`table_row`],hostVars:2,hostBindings:function(n,a){n&2&&Zp(`border-left`,`4px solid `+(a.product().categoryId?.color||`blue`))},inputs:{product:[1,`product`],showPlus:[1,`showPlus`],bought:[1,`bought`]},outputs:{nameClick:`nameClick`},ngContentSelectors:ga,decls:8,vars:10,consts:[[1,`table_column`,3,`click`],[1,`amount`],[`src`,`assets/icons/plus-64-white.png`,`alt`,``]],template:function(n,a){n&1&&(wD(),Oc(0,`div`,0),$p(`click`,function(){return a.nameClick.emit()}),Oc(1,`div`)(2,`span`,1),YD(3),lw(4,`unitShort`),kc(),YD(5),kc(),rD(6,ya,1,0,`img`,2),kc(),bD(7)),n&2&&(Yp(`name_column`,a.showPlus())(`bought`,a.bought()),Jv(3),rh(``,a.product().amountToBuy,``,dw(4,8,a.product().unit),`\xA0`),Jv(2),Lc(` `,a.product().name,` `),Jv(),iD(a.showPlus()?6:-1))},dependencies:[o],styles:[`.amount[_ngcontent-%COMP%]{font-size:12px;color:#a9a9a9}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}`]})}}return e})();var xa=(e,r)=>r.id;var At=(e,r)=>r._id;function _a(e,r){e&1&&Pp(0,`ngx-spinner`,1)}function Sa(e,r){e&1&&Pp(0,`img`,4)}function ka(e,r){e&1&&(wi(0,`span`),YD(1,`Wróć`),Rc())}function wa(e,r){e&1&&(wi(0,`div`,6)(1,`div`,8),YD(2,`Nie udało się pobrać listy`),Rc()())}function Na(e,r){e&1&&(wi(0,`div`,6)(1,`div`,8),YD(2,` Ta lista została usunięta. Zmiany nie będą już zapisywane. `),Rc()())}function Ca(e,r){if(e&1&&(wi(0,`div`,9)(1,`span`),YD(2),Rc(),wi(3,`div`,10),Pp(4,`div`,11),Rc()()),e&2){let t=r,n=ID(2);Jv(2),rh(`Kupione `,n.listOfProductsBought().length,`/`,t),Jv(2),Zp(`width`,100*n.listOfProductsBought().length/t,`%`)}}function Ea(e,r){if(e&1){let t=pD();wi(0,`app-product-row`,14),Bp(`nameClick`,function(){let a=nu(t).$implicit,o=ID(3);return ru(o.addToList(a))}),wi(1,`button`,15),Bp(`click`,function(){let a=nu(t).$implicit,o=ID(3);return ru(o.removeFromList(a))}),Pp(2,`img`,16),Rc(),wi(3,`button`,17),Bp(`click`,function(){let a=nu(t).$implicit,o=ID(3);return ru(o.alreadyBought(a))}),Pp(4,`img`,18),Rc()()}if(e&2){let t=r.$implicit;Lp(`product`,t)(`showPlus`,!0)}}function Ma(e,r){if(e&1&&(wi(0,`h2`,12),YD(1),Rc(),wi(2,`div`),aD(3,Ea,5,2,`app-product-row`,13,At),Rc()),e&2){let t=r.$implicit;Jv(),nh(t.name),Jv(2),cD(t.products)}}function Pa(e,r){if(e&1){let t=pD();wi(0,`app-product-row`,22)(1,`button`,23),Bp(`click`,function(){let a=nu(t).$implicit,o=ID(4);return ru(o.alreadyBought(a))}),Pp(2,`img`,24),Rc()()}if(e&2){let t=r.$implicit;Lp(`product`,t)(`bought`,!0)}}function Ba(e,r){if(e&1&&(wi(0,`div`),aD(1,Pa,3,2,`app-product-row`,22,At),Rc()),e&2){let t=ID(3);Jv(),cD(t.listOfProductsBought())}}function za(e,r){if(e&1){let t=pD();wi(0,`div`,19)(1,`button`,20),Bp(`click`,function(){nu(t);let a=ID(2);return ru(a.boughtOpen.set(!a.boughtOpen()))}),YD(2),Rc(),wi(3,`button`,21),Bp(`click`,function(){nu(t);let a=ID(2);return ru(a.clearBought())}),YD(4,` Wyczyść `),Rc()(),rD(5,Ba,3,0,`div`)}if(e&2){let t=ID(2);Jv(),kp(`aria-expanded`,t.boughtOpen()),Jv(),rh(` `,t.boughtOpen()?`▾`:`▸`,` Kupione (`,r,`) `),Jv(3),iD(t.boughtOpen()?5:-1)}}function Da(e,r){if(e&1&&(wi(0,`div`,6),rD(1,Ca,5,4,`div`,9),wi(2,`main`),aD(3,Ma,5,1,null,null,xa),rD(5,za,6,4),Rc()()),e&2){let t,n,a=ID();Jv(),iD((t=a.listOfProducts().length)?1:-1,t),Jv(2),cD(a.groupsToBuy()),Jv(2),iD((n=a.listOfProductsBought().length)?5:-1,n)}}function Aa(e,r){e&1&&YD(0),e&2&&Lc(` + Dodaj „`,r,`” jako nowy produkt `)}function Ta(e,r){e&1&&YD(0,` + Dodaj nowy produkt `)}function Ia(e,r){if(e&1){let t=pD();wi(0,`app-product-row`,28),Bp(`nameClick`,function(){let a=nu(t).$implicit,o=ID(2);return ru(o.addToList(a))}),wi(1,`button`,29),Bp(`click`,function(){let a=nu(t).$implicit,o=ID(2);return ru(o.removeFromList(a))}),Pp(2,`img`,16),Rc()()}if(e&2){let t=r.$implicit;Lp(`product`,t),Jv(),Lp(`disabled`,t.amountToBuy===0)}}function Oa(e,r){if(e&1){let t=pD();wi(0,`div`,6)(1,`div`,25)(2,`button`,26),Bp(`click`,function(){nu(t);let a=ID();return ru(a.openNewProduct())}),rD(3,Aa,1,1)(4,Ta,1,0),Rc()(),wi(5,`main`),aD(6,Ia,3,2,`app-product-row`,27,At),lw(8,`searchfilter`),Rc()()}if(e&2){let t,n=ID();Jv(3),iD((t=n.searchTerm().trim())?3:4,t),Jv(3),cD(fw(8,1,n.productsToDisplay(),n.searchTerm()))}}function Ra(e,r){e&1&&Pp(0,`app-load-error`,7),e&2&&Lp(`belowHeader`,!0)}var ko=(()=>{class e{constructor(t,n,a){this.productService=t,this.route=n,this.spinner=a,this.store=D(Dt),this.products=Bo(null),this.productsFailed=Bo(!1),this.listOfProducts=this.store.products,this.listOfProductsToBuy=mw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!0))),this.groupsToBuy=mw(()=>{let o=new Map;for(let i of this.listOfProductsToBuy()){let m=i.categoryId?._id??``,h=i.categoryId?.name??`Bez kategorii`,T=o.get(m)??{id:m,name:h,products:[]};T.products.push(i),o.set(m,T)}return[...o.values()]}),this.listOfProductsBought=mw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!1))),this.productsToDisplay=mw(()=>{let o=new Map(this.listOfProductsToBuy().map(i=>[i._id,i.amountToBuy]));return(this.products()??[]).map(i=>G(q$1({},i),{amountToBuy:o.get(i._id)??0}))}),this.boughtOpen=Bo(!1),this.searchTerm=Bo(``),this.dialog=D(ra$1),this.snackBar=D($n),this.addModalOpen=!1,D(Se).onDestroy(()=>this.snackBar.dismiss()),_u(()=>{this.store.loadState()===`loading`?this.spinner.show(`main`):this.spinner.hide(`main`)})}ngOnInit(){this.store.load(this.route.snapshot.paramMap.get(`id`)??``),this.getListOfProducts()}openProductsModalFn(){this.addModalOpen=!this.addModalOpen}getListOfProducts(){this.spinner.show(`add-spinner`),this.products()||this.productService.getAllProducts().subscribe({next:t=>{this.products.set(this.sortProducts(t)),this.spinner.hide(`add-spinner`)},error:()=>{this.productsFailed.set(!0),this.spinner.hide(`add-spinner`)}})}openNewProduct(){this.dialog.open(Zn,{data:{name:this.searchTerm().trim()},width:`400px`}).afterClosed().subscribe(t=>{t&&(this.products.update(n=>this.sortProducts([...n??[],t])),this.addToList(t),this.searchTerm.set(t.name))})}addToList(t){this.store.update(n=>{let a=n.find(o=>o._id===t._id);if(a){let o=a.active?a.amountToBuy:0;return n.map(i=>i._id===t._id?G(q$1({},i),{amountToBuy:o+t.amount,active:!0}):i)}return[...n,G(q$1({},t),{amountToBuy:t.amount,active:!0})]})}removeFromList(t){this.store.update(a=>{let o=a.find(m=>m._id===t._id);if(!o?.active)return a;let i=o.amountToBuy-t.amount;return i<=0?a.filter(m=>m._id!==t._id):a.map(m=>m._id===t._id?G(q$1({},m),{amountToBuy:i}):m)}),!this.listOfProducts().some(a=>a._id===t._id)&&!this.addModalOpen&&this.offerUndo(t,`usunięte`)}alreadyBought(t){this.store.update(n=>n.map(a=>a._id===t._id?G(q$1({},a),{active:!a.active}):a)),t.active&&this.offerUndo(t,`kupione`)}clearBought(){K$1(this.dialog,{heading:`Czyszczenie kupionych`,question:`Czy na pewno chcesz usunąć z listy kupione produkty?`,name:`Kupione (${this.listOfProductsBought().length})`,action:()=>(this.store.update(t=>t.filter(n=>n.active)),$h(!0))}).subscribe(()=>this.boughtOpen.set(!1))}offerUndo(t,n){this.snackBar.open(`${t.name} \u2013 ${n}`,`Cofnij`,{duration:5e3,panelClass:`undo_bar`}).onAction().subscribe(()=>this.store.update(a=>[...a.filter(o=>o._id!==t._id),t]))}sortProducts(t){return[...t].sort(qn)}static{this.ɵfac=function(n){return new(n||e)(_r(F),_r(Te),_r(pe$1))}}static{this.ɵcmp=RI({type:e,selectors:[[`app-edit-list`]],features:[iw([Dt])],decls:12,vars:10,consts:[[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`main`],[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`add-spinner`],[3,`searchTermChange`,`searchTerm`,`showSearch`],[1,`add_btn`,3,`click`],[`width`,`30px`,`src`,`assets/icons/plus-64-green.png`,`alt`,``],[3,`save`,`status`,`unsaved`],[1,`table_container`,`fixed_header`],[3,`belowHeader`],[1,`alert`,`alert-danger`],[1,`progress`],[1,`progress_track`],[1,`progress_bar`],[1,`category_name`],[3,`product`,`showPlus`],[3,`nameClick`,`product`,`showPlus`],[`type`,`button`,1,`table_column`,`remove_product`,3,`click`],[`src`,`assets/icons/minus-64-white.png`,`alt`,`Odejmij`],[`type`,`button`,1,`table_column`,`already_bought`,3,`click`],[`src`,`assets/icons/checkmark-64-white.png`,`alt`,`Kupione`],[1,`bought_header`],[`type`,`button`,1,`bought_toggle`,3,`click`],[`type`,`button`,1,`btn`,3,`click`],[3,`product`,`bought`],[`type`,`button`,1,`table_column`,`already_bought`,`bought`,3,`click`],[`src`,`assets/icons/minus-64-white.png`,`alt`,`Przywróć do kupienia`],[1,`new_product`],[`type`,`button`,1,`btn`,`btn--accept`,3,`click`],[3,`product`],[3,`nameClick`,`product`],[`type`,`button`,1,`table_column`,`remove_product`,3,`click`,`disabled`]],template:function(n,a){n&1&&(Pp(0,`ngx-spinner`,0),rD(1,_a,1,0,`ngx-spinner`,1),wi(2,`app-table-header`,2),sh(`searchTermChange`,function(i){return ew(a.searchTerm,i)||(a.searchTerm=i),i}),wi(3,`button`,3),Bp(`click`,function(){return a.openProductsModalFn()}),rD(4,Sa,1,0,`img`,4),rD(5,ka,2,0,`span`),Rc(),wi(6,`app-save-status`,5),Bp(`save`,function(){return a.store.saveNow()}),Rc()(),rD(7,wa,3,0,`div`,6)(8,Na,3,0,`div`,6),rD(9,Da,6,2,`div`,6),rD(10,Oa,9,4,`div`,6)(11,Ra,1,1,`app-load-error`,7)),n&2&&(Jv(),iD(a.addModalOpen?1:-1),Jv(),ih(`searchTerm`,a.searchTerm),Lp(`showSearch`,a.addModalOpen),Jv(2),iD(a.addModalOpen?-1:4),Jv(),iD(a.addModalOpen?5:-1),Jv(),Lp(`status`,a.store.saveStatus())(`unsaved`,a.store.hasUnsavedChanges()),Jv(),iD(a.store.loadState()===`failed`?7:a.store.loadState()===`deleted`?8:-1),Jv(2),iD(a.addModalOpen?-1:9),Jv(),iD(a.products()&&a.addModalOpen?10:a.productsFailed()&&a.addModalOpen?11:-1))},dependencies:[Oe,Ne,Wn,A$1,Hn,Z$1,F$1],styles:[`.category_name[_ngcontent-%COMP%]{margin:0;padding:15px 10px 5px;color:#a9a9a9;font-size:14px;text-align:start}.already_bought[_ngcontent-%COMP%]{background:none}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}.progress[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:5px 10px;font-size:14px;white-space:nowrap}.progress_track[_ngcontent-%COMP%]{flex:1;height:8px;overflow:hidden;border-radius:4px;background:var(--%NS%bg-color-lighter)}.progress_bar[_ngcontent-%COMP%]{height:100%;background:var(--%NS%accept-color);transition:width .3s}.bought_header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-top:25px;padding:5px 10px 5px 0;border-top:1px solid var(--%NS%fonts-color)}.bought_toggle[_ngcontent-%COMP%]{flex:1;padding:15px 10px;border:none;background:none;color:var(--%NS%fonts-color);font:inherit;text-align:start;cursor:pointer}.new_product[_ngcontent-%COMP%]{position:sticky;top:67px;z-index:2;padding-bottom:10px;background:var(--%NS%bg-color)}.new_product[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%}.table_column.remove_product[_ngcontent-%COMP%]{background-color:var(--%NS%decline-color);border-top:1px solid rgba(255,255,255,.1607843137)}.table_column.remove_product[_ngcontent-%COMP%]:disabled{background-color:transparent;cursor:default}.table_column.remove_product[_ngcontent-%COMP%]:disabled   img[_ngcontent-%COMP%]{opacity:.25}`]})}}return e})();export{ko as EditListComponent};