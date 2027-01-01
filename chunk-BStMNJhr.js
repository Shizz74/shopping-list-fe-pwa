import{$t as mD,A as Gt,At as bu,B as MF,D as ED,Dt as aD,E as Di,Et as _p,F as ID,G as Mp,H as Me,I as IF,It as eu,Jt as iw,L as KI,M as Hh,N as Ho,Nn as zp,O as Fp,Ot as bg,P as Hp,Pt as eh,Q as Op,Qt as lg,Rt as fe,S as D,Sn as wD,St as XI,Tt as _I,Ut as hD,Vt as fr,X as Oc,Xt as kc,Y as OD,Zt as kp,_t as WD,an as pr,at as Rc,bn as vr,cn as re,ct as SF,dn as sw,en as nD,fn as tD,ft as Up,g as Ac,h as AI,hn as tu,ht as Vp,it as RI,j as Gv,jn as z,jt as de,k as G,kn as yD,kt as br,ln as rh,mn as th,mt as Vo,nn as oh,nt as QD,on as q$1,ot as Rp,qt as hu,rt as Qp,st as S,t as Ae,tt as Pa$1,un as rw,v as CF,vn as uw,vt as Wh,w as DF,xt as XD,yn as vf,yt as Wi,z as Lp}from"./main-TMUJYREA.js";import{t as c}from"./chunk-BbrX6f5N.js";import"./chunk-2adc1cbq.js";import{t as a}from"./chunk-2amX5goS.js";import{C as ut$1,E as wt,S as ra$1,T as ws,_ as mn,a as M,c as Yi,d as fe$1,g as me,h as ka$1,i as K,l as Z,o as Q,r as E,s as St$1,t as $,u as b,v as mt,w as ve,x as q$2,y as on}from"./chunk-Bbrdt_DH.js";import{t as B}from"./chunk-Doc7Luzi.js";import"./chunk-B9Ly1VgT.js";import"./chunk-CFGTRFgZ.js";import{n as L,t as I}from"./chunk-DAyw1AYX.js";import{a as st,i as pe,n as Ui,r as mt$1,t as Ct$1}from"./chunk-3cgNIXff.js";import{n as Oe,r as pe$1,t as Ne}from"./chunk-DXKnT2xx.js";var Wn={capture:!0};var Gn=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var St=`mat-ripple-loader-uninitialized`;var kt=`mat-ripple-loader-class-name`;var zn=`mat-ripple-loader-centered`;var ut=`mat-ripple-loader-disabled`;var An=(()=>{class e{_document=D(Vo);_animationsDisabled=wt();_globalRippleOptions=D(Ct$1,{optional:!0});_platform=D(b);_ngZone=D(z);_injector=D(de);_eventCleanups;_hosts=new Map;constructor(){let t=D(pr).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Gn.map(n=>t.listen(this._document,n,this._onInteraction,Wn)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(St,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(kt))&&t.setAttribute(kt,n.className||``),n.centered&&t.setAttribute(zn,``),n.disabled&&t.setAttribute(ut,``)}setDisabled(t,n){let a=this._hosts.get(t);a?(a.target.rippleDisabled=n,!n&&!a.hasSetUpEvents&&(a.hasSetUpEvents=!0,a.renderer.setupTriggerEvents(t))):n?t.setAttribute(ut,``):t.removeAttribute(ut)}_onInteraction=t=>{let n=E(t);if(n instanceof HTMLElement){let a=n.closest(`[${St}="${this._globalRippleOptions?.namespace??``}"]`);a&&this._createRipple(a)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(kt)),t.append(n);let a=this._globalRippleOptions,o=this._animationsDisabled?0:a?.animation?.enterDuration??mt$1.enterDuration,i=this._animationsDisabled?0:a?.animation?.exitDuration??mt$1.exitDuration,s={rippleDisabled:this._animationsDisabled||a?.disabled||t.hasAttribute(ut),rippleConfig:{centered:t.hasAttribute(zn),terminateOnPointerUp:a?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:i}}},h=new pe(s,this._ngZone,n,this._platform,this._injector),T=!s.rippleDisabled;T&&h.setupTriggerEvents(t),this._hosts.set(t,{target:s,renderer:h,hasSetUpEvents:T}),t.removeAttribute(St)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||e)};static ɵprov=Gt({token:e,factory:e.ɵfac})}return e})();var Kn=new S(`MAT_BUTTON_CONFIG`);function Dn(e){return e==null?void 0:SF(e)}var Tn=(()=>{class e{_elementRef=D(vr);_ngZone=D(z);_animationsDisabled=wt();_config=D(Kn,{optional:!0});_focusMonitor=D(mt);_cleanupClick;_renderer=D(Pa$1);_rippleLoader=D(An);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=DF(!1,{transform:MF});constructor(){D(Z).load(st);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||e)};static ɵdir=AI({type:e,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,a){n&2&&(Rp(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a._getAriaDisabled())(`tabindex`,a._getTabIndex()),OD(a.color?`mat-`+a.color:``),Qp(`mat-mdc-button-progress-indicator-shown`,a.showProgress())(`mat-mdc-button-disabled`,a.disabled)(`mat-mdc-button-disabled-interactive`,a.disabledInteractive)(`mat-unthemed`,!a.color)(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,MF],disabled:[2,`disabled`,`disabled`,MF],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,MF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,MF],tabIndex:[2,`tabIndex`,`tabIndex`,Dn],_tabindex:[2,`tabindex`,`_tabindex`,Dn],showProgress:[1,`showProgress`]}})}return e})();var In=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var On=(()=>{class e extends Tn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=Jn(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,a=this._appearance?In.get(this._appearance):null,o=In.get(t);a&&n.remove(...a),n.add(...o),this._appearance=t}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function a(o,i){o&1&&(Rc(0,`div`,2),yD(1,3),Oc())}return _I({type:e,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[_p],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(i,s){i&1&&(mD(t),Lp(0,`span`,0),yD(1),Rc(2,`span`,1),yD(3,1),Oc(),yD(4,2),KI(5,a,2,0,`div`,2),Lp(6,`span`,3)(7,`span`,4)),i&2&&(Qp(`mdc-button__ripple`,!s._isFab)(`mdc-fab__ripple`,s._isFab),Gv(5),XI(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return e})();function Jn(e){return e.hasAttribute(`mat-raised-button`)?`elevated`:e.hasAttribute(`mat-stroked-button`)?`outlined`:e.hasAttribute(`mat-flat-button`)?`filled`:e.hasAttribute(`mat-button`)?`text`:null}var ta=Math.pow(2,31)-1;var J=class{_overlayRef;instance;containerInstance;_afterDismissed=new re;_afterOpened=new re;_onAction=new re;_durationTimeoutId;_dismissedByAction=!1;constructor(r,t){this._overlayRef=t,this.containerInstance=r,r._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(r){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(r,ta))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Rn=new S(`MatSnackBarData`);var q=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var na=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=AI({type:e,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return e})();var aa=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=AI({type:e,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return e})();var ea=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵdir=AI({type:e,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return e})();var oa=(()=>{class e{snackBarRef=D(J);data=D(Rn);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){function t(n,a){if(n&1){let o=aD();Di(0,`div`,1)(1,`button`,2),Vp(`click`,function(){eu(o);let s=hD();return tu(s.action())}),WD(2),Ac()()}if(n&2){let o=hD();Gv(2),kc(` `,o.data.action,` `)}}return _I({type:e,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(a,o){a&1&&(Di(0,`div`,0),WD(1),Ac(),KI(2,t,3,1,`div`,1)),a&2&&(Gv(),kc(` `,o.data.message,`
`),Gv(),XI(o.hasAction?2:-1))},dependencies:[On,na,aa,ea],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return e})();var Nt=`_mat-snack-bar-enter`;var Ct=`_mat-snack-bar-exit`;var ia=(()=>{class e extends q$2{_ngZone=D(z);_elementRef=D(vr);_changeDetectorRef=D(CF);_platform=D(b);_animationsDisabled=wt();snackBarConfig=D(q);_document=D(Vo);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=D(de);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new re;_onExit=new re;_onEnter=new re;_animationState=`void`;_live;_label;_role;_liveElementId=D(M).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===Ct?this._completeExit():t===Nt&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?vf(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Nt)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Nt)},200)))}exit(){return this._destroyed?Hh(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?vf(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Ct)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Ct),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(i=>t.classList.add(i)):t.classList.add(n)),this._exposeToModals();let a=this._label.nativeElement,o=`mdc-snackbar__label`;a.classList.toggle(o,!a.querySelector(`.${o}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let a=0;a<n.length;a++){let o=n[a],i=o.getAttribute(`aria-owns`);this._trackedModals.add(o),i?i.indexOf(t)===-1&&o.setAttribute(`aria-owns`,i+` `+t):o.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let a=n.replace(this._liveElementId,``).trim();a.length>0?t.setAttribute(`aria-owns`,a):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),a=t.querySelector(`[aria-live]`);if(n&&a){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(o=document.activeElement),n.removeAttribute(`aria-hidden`),a.appendChild(n),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||e)};static ɵcmp=(function(){let t=[`label`];function n(a,o){}return _I({type:e,selectors:[[`mat-snack-bar-container`]],viewQuery:function(o,i){if(o&1&&Up(fe$1,7)(t,7),o&2){let s;ED(s=ID())&&(i._portalOutlet=s.first),ED(s=ID())&&(i._label=s.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(o,i){o&1&&Vp(`animationend`,function(h){return i.onAnimationEnd(h.animationName)})(`animationcancel`,function(h){return i.onAnimationEnd(h.animationName)}),o&2&&Qp(`mat-snack-bar-container-enter`,i._animationState===`visible`)(`mat-snack-bar-container-exit`,i._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!i._animationsDisabled)},features:[_p],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(o,i){o&1&&(Di(0,`div`,1)(1,`div`,2,0)(3,`div`,3),Mp(4,n,0,0,`ng-template`,4),Ac(),kp(5,`div`),Ac()()),o&2&&(Gv(5),Rp(`aria-live`,i._live)(`role`,i._role)(`id`,i._liveElementId))},dependencies:[fe$1],styles:[`@keyframes _mat-snack-bar-enter {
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
`],encapsulation:2,changeDetection:1})})()}return e})();var ra=new S(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new q});var Fn=(()=>{class e{_live=D(on);_injector=D(de);_breakpointObserver=D(Yi);_parentSnackBar=D(e,{optional:!0,skipSelf:!0});_defaultConfig=D(ra);_animationsDisabled=wt();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=oa;snackBarContainerComponent=ia;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,a){let o=q$1(q$1({},this._defaultConfig),a);return o.data={message:t,action:n},o.announcementMessage===t&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let a=n&&n.viewContainerRef&&n.viewContainerRef.injector,o=de.create({parent:a||this._injector,providers:[{provide:q,useValue:n}]}),i=new K(this.snackBarContainerComponent,n.viewContainerRef,o),s=t.attach(i);return s.instance.snackBarConfig=n,s.instance}_attach(t,n){let a=q$1(q$1(q$1({},new q),this._defaultConfig),n),o=this._createOverlay(a),i=this._attachSnackBarContainer(o,a),s=new J(i,o);if(t instanceof fr){let h=new $(t,null,{$implicit:a.data,snackBarRef:s});s.instance=i.attachTemplatePortal(h)}else{let h=this._createInjector(a,s),T=new K(t,void 0,h);s.instance=i.attachComponentPortal(T).instance}return this._breakpointObserver.observe(ws.HandsetPortrait).pipe(bg(o.detachments())).subscribe(h=>{o.overlayElement.classList.toggle(this.handsetCssClass,h.matches)}),a.announcementMessage&&i._onAnnounce.subscribe(()=>{this._live.announce(a.announcementMessage,a.politeness)}),this._animateSnackBar(s,a),this._openedSnackBarRef=s,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new Q;n.direction=t.direction;let a=me(this._injector),o=t.direction===`rtl`,i=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!o||t.horizontalPosition===`end`&&o,s=!i&&t.horizontalPosition!==`center`;return i?a.left(`0`):s?a.right(`0`):a.centerHorizontally(),t.verticalPosition===`top`?a.top(`0`):a.bottom(`0`),n.positionStrategy=a,n.disableAnimations=this._animationsDisabled,ut$1(this._injector,n)}_createInjector(t,n){let a=t&&t.viewContainerRef&&t.viewContainerRef.injector;return de.create({parent:a||this._injector,providers:[{provide:J,useValue:n},{provide:Rn,useValue:t.data}]})}static ɵfac=function(n){return new(n||e)};static ɵprov=Gt({token:e,factory:e.ɵfac})}return e})();function sa(e,r){if(e&1&&(Di(0,`div`,2),WD(1),Ac()),e&2){let t=hD();Gv(),eh(t.error())}}var Ln=(()=>{class e{constructor(){this.productService=D(a),this.dialogRef=D(ve),this.initialValue=D(mn),this.saving=Ho(!1),this.error=Ho(``)}save(t){this.saving.set(!0),this.error.set(``),this.productService.saveProduct(t).subscribe({next:n=>this.dialogRef.close(n),error:n=>{this.saving.set(!1),this.error.set(n.error===`product_exist`?`Produkt z taką nazwą już istnieje`:`Nie udało się dodać produktu. Spróbuj ponownie.`)}})}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=_I({type:e,selectors:[[`app-product-dialog`]],decls:4,vars:4,consts:[[`modal`,``],[`heading`,`Nowy produkt`,3,`busy`],[`role`,`alert`,1,`alert`,`alert-danger`],[`submitLabel`,`Dodaj do listy`,`cancelLabel`,`Anuluj`,3,`submitted`,`cancelled`,`value`,`saving`]],template:function(n,a){if(n&1){let o=aD();Di(0,`app-modal`,1,0),KI(2,sa,2,1,`div`,2),Di(3,`app-product-form`,3),Vp(`submitted`,function(s){return a.save(s)})(`cancelled`,function(){eu(o);let s=wD(1);return tu(s.close())}),Ac()()}n&2&&(Op(`busy`,a.saving()),Gv(2),XI(a.error()?2:-1),Gv(),Op(`value`,a.initialValue)(`saving`,a.saving()))},dependencies:[ka$1,Ui],encapsulation:2})}}return e})();function ma(e,r){e&1&&Lp(0,`span`,1)}function ca(e,r){e&1&&Lp(0,`img`,2)}function da(e,r){e&1&&(hu(),Rc(0,`svg`,3),Lp(1,`circle`,5)(2,`path`,6),Oc())}function la(e,r){e&1&&Lp(0,`span`,8)}function ba(e,r){if(e&1&&(Lp(0,`img`,7),KI(1,la,1,0,`span`,8)),e&2){let t=hD();Gv(),XI(t.unsaved()?1:-1)}}var jn=(()=>{class e{constructor(){this.status=DF.required(),this.unsaved=DF(!1),this.save=IF(),this.message=uw(()=>this.status()===`saved`?`Zapisano`:this.status()===`failed`?`Nie udało się zapisać`:``)}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=_I({type:e,selectors:[[`app-save-status`]],inputs:{status:[1,`status`],unsaved:[1,`unsaved`]},outputs:{save:`save`},decls:7,vars:3,consts:[[`type`,`button`,`aria-label`,`Zapisz`,3,`click`,`disabled`],[1,`spinner`],[`width`,`30px`,`src`,`assets/icons/checkmark-64-green.png`,`alt`,``],[`viewBox`,`0 0 30 30`,`aria-hidden`,`true`,1,`failed_icon`],[`role`,`status`,1,`message`],[`cx`,`15`,`cy`,`15`,`r`,`13`],[`d`,`M10 10l10 10M20 10l-10 10`],[`width`,`30px`,`src`,`assets/icons/save-48-green.png`,`alt`,``],[`title`,`Niezapisane zmiany`,1,`unsaved_dot`]],template:function(n,a){if(n&1&&(Rc(0,`button`,0),Hp(`click`,function(){return a.save.emit()}),KI(1,ma,1,0,`span`,1)(2,ca,1,0,`img`,2)(3,da,3,0,`svg`,3)(4,ba,2,1),Oc(),Rc(5,`span`,4),WD(6),Oc()),n&2){let o;Fp(`disabled`,a.status()===`saving`),Gv(),XI((o=a.status())===`saving`?1:o===`saved`?2:o===`failed`?3:4),Gv(5),eh(a.message())}},styles:[`button[_ngcontent-%COMP%]{position:relative;width:42px;height:37px}.spinner[_ngcontent-%COMP%]{display:inline-block;box-sizing:border-box;width:26px;height:26px;border:3px solid var(--%NS%accept-color);border-top-color:transparent;border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.failed_icon[_ngcontent-%COMP%]{width:30px;height:30px;fill:none;stroke:var(--%NS%decline-color);stroke-width:2;stroke-linecap:round}.unsaved_dot[_ngcontent-%COMP%]{position:absolute;top:0;right:0;width:10px;height:10px;border-radius:50%;background:var(--%NS%active-color)}.message[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@keyframes _ngcontent-%COMP%_spin{to{transform:rotate(360deg)}}`]})}}return e})();function Vn(e,r){return!e.categoryId!=!r.categoryId?e.categoryId?-1:1:(e.categoryId?.name??``).localeCompare(r.categoryId?.name??``,`pl`)||e.name.localeCompare(r.name,`pl`)}function H(e,r){let t=new Map(e.map(a=>[a._id,a])),n=new Set(r.map(a=>a._id));return{upsert:r.filter(a=>{let o=t.get(a._id);return!o||o.amountToBuy!==a.amountToBuy||o.active!==a.active}),remove:e.filter(a=>!n.has(a._id)).map(a=>a._id)}}function pt(e,r){let t=new Set(r.remove),n=new Map(r.upsert.map(o=>[o._id,o])),a=new Set(e.map(o=>o._id));return[...e.filter(o=>!t.has(o._id)).map(o=>n.get(o._id)??o),...r.upsert.filter(o=>!a.has(o._id))]}function Et(e){return e.upsert.length>0||e.remove.length>0}var Mt=e=>`list-draft-${e}`;function Pt(e){try{return localStorage.getItem(Mt(e))}catch(r){return null}}function Un(e,r){try{r===null?localStorage.removeItem(Mt(e)):localStorage.setItem(Mt(e),r)}catch(t){}}function $n(e){try{let r=JSON.parse(e??``);if(Array.isArray(r.upsert)&&Array.isArray(r.remove))return r}catch(r){}return{upsert:[],remove:[]}}var Bt=3e3;var ua=2e3;var pa=3e4;var fa=2e4;var Zn=[5e3,15e3,3e4];var zt=(()=>{class e{constructor(){this.listsService=D(c),this.base=Ho([]),this.draft=Ho([]),this.products=this.draft.asReadonly(),this.loadState=Ho(`loading`),this.saveStatus=Ho(`idle`),this.hasUnsavedChanges=uw(()=>Et(H(this.base(),this.draft()))),this.listId=``,this.saving=!1,this.closed=!1,this.retries=0,this.storedDraft=null,Wi(window,`online`).pipe(St$1()).subscribe(()=>this.saveNow()),Wi(document,`visibilitychange`).pipe(St$1()).subscribe(()=>{document.visibilityState===`hidden`?this.saveNow():this.refresh()}),lg(fa).pipe(St$1()).subscribe(()=>this.refresh()),D(Me).onDestroy(()=>{this.closed=!0,this.saveNow()})}load(t){this.listId=t,this.loadState.set(`loading`),this.listsService.getSpecList(t).subscribe({next:n=>{if(this.closed)return;if(!n)return this.loadState.set(`failed`);let a=this.withAmount(n.products),o=$n(Pt(t));this.base.set(a),this.draft.set(pt(a,o)),this.storeDraft(),this.loadState.set(`ready`),this.hasUnsavedChanges()&&this.scheduleSave(Bt)},error:()=>this.loadState.set(`failed`)})}update(t){this.loadState()===`ready`&&(this.draft.update(t),this.storeDraft(),this.retries=0,this.scheduleSave(Bt))}saveNow(){this.retries=0,this.save()}save(){if(clearTimeout(this.saveTimer),this.saving||!this.hasUnsavedChanges())return;let t=this.draft();this.saving=!0,this.showStatus(`saving`),this.listsService.patchProducts(this.listId,H(this.base(),t)).pipe(Wh(pa)).subscribe({next:n=>this.onSaved(t,this.withAmount(n.products)),error:n=>this.onSaveFailed(n)})}onSaved(t,n){let a=H(t,this.draft());this.base.set(n),this.draft.set(pt(n,a)),this.storeDraft(),this.saving=!1,this.retries=0,this.showStatus(`saved`),this.hasUnsavedChanges()&&this.scheduleSave(this.closed?0:Bt)}onSaveFailed(t){this.saving=!1,this.showStatus(`failed`);let n=t.status??0;!(n>=400&&n<500)&&this.retries<Zn.length&&this.scheduleSave(Zn[this.retries++])}scheduleSave(t){clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.save(),t)}showStatus(t){clearTimeout(this.statusTimer),this.saveStatus.set(t),(t===`saved`||t===`failed`)&&(this.statusTimer=setTimeout(()=>this.saveStatus.set(`idle`),ua))}refresh(){if(this.loadState()!==`ready`||this.saving||document.visibilityState===`hidden`)return;let t=this.base();this.listsService.getSpecList(this.listId).subscribe({next:n=>{if(!n||this.saving||this.base()!==t)return;let a=H(t,this.draft()),o=this.withAmount(n.products);this.base.set(o),this.draft.set(pt(o,a)),this.storeDraft()},error:()=>{}})}storeDraft(){if(this.closed&&Pt(this.listId)!==this.storedDraft)return;let t=H(this.base(),this.draft());this.storedDraft=Et(t)?JSON.stringify(t):null,Un(this.listId,this.storedDraft)}withAmount(t){return t.filter(n=>n.amountToBuy>0)}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵprov=fe({token:e,factory:e.ɵfac})}}return e})();var qn=(()=>{class e{constructor(){this.unitMap={sztuk:`szt`,gram:`g`,kilogramów:`kg`}}transform(t){if(!t)return``;let n=t.toLowerCase().trim();return this.unitMap[n]||t}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵpipe=RI({name:`unitShort`,type:e,pure:!0})}}return e})();var va=[`*`];function ha(e,r){e&1&&Lp(0,`img`,2)}var Hn=(()=>{class e{constructor(){this.product=DF.required(),this.showPlus=DF(!1),this.bought=DF(!1),this.nameClick=IF()}static{this.ɵfac=function(n){return new(n||e)}}static{this.ɵcmp=_I({type:e,selectors:[[`app-product-row`]],hostAttrs:[1,`table_row`],hostVars:2,hostBindings:function(n,a){n&2&&zp(`border-left`,`4px solid `+(a.product().categoryId?.color||`blue`))},inputs:{product:[1,`product`],showPlus:[1,`showPlus`],bought:[1,`bought`]},outputs:{nameClick:`nameClick`},ngContentSelectors:va,decls:8,vars:10,consts:[[1,`table_column`,3,`click`],[1,`amount`],[`src`,`assets/icons/plus-64-white.png`,`alt`,``]],template:function(n,a){n&1&&(mD(),Rc(0,`div`,0),Hp(`click`,function(){return a.nameClick.emit()}),Rc(1,`div`)(2,`span`,1),WD(3),rw(4,`unitShort`),Oc(),WD(5),Oc(),KI(6,ha,1,0,`img`,2),Oc(),yD(7)),n&2&&(Qp(`name_column`,a.showPlus())(`bought`,a.bought()),Gv(3),th(``,a.product().amountToBuy,``,iw(4,8,a.product().unit),`\xA0`),Gv(2),kc(` `,a.product().name,` `),Gv(),XI(a.showPlus()?6:-1))},dependencies:[qn],styles:[`.amount[_ngcontent-%COMP%]{font-size:12px;color:#a9a9a9}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}`]})}}return e})();var ga=(e,r)=>r.id;var At=(e,r)=>r._id;function ya(e,r){e&1&&kp(0,`ngx-spinner`,1)}function xa(e,r){e&1&&kp(0,`img`,4)}function _a(e,r){e&1&&(Di(0,`span`),WD(1,`Wróć`),Ac())}function Sa(e,r){e&1&&(Di(0,`div`,6)(1,`div`,7),WD(2,`Nie udało się pobrać listy`),Ac()())}function ka(e,r){if(e&1&&(Di(0,`div`,8)(1,`span`),WD(2),Ac(),Di(3,`div`,9),kp(4,`div`,10),Ac()()),e&2){let t=r,n=hD(2);Gv(2),th(`Kupione `,n.listOfProductsBought().length,`/`,t),Gv(2),zp(`width`,100*n.listOfProductsBought().length/t,`%`)}}function wa(e,r){if(e&1){let t=aD();Di(0,`app-product-row`,13),Vp(`nameClick`,function(){let a=eu(t).$implicit,o=hD(3);return tu(o.addToList(a))}),Di(1,`button`,14),Vp(`click`,function(){let a=eu(t).$implicit,o=hD(3);return tu(o.removeFromList(a))}),kp(2,`img`,15),Ac(),Di(3,`button`,16),Vp(`click`,function(){let a=eu(t).$implicit,o=hD(3);return tu(o.alreadyBought(a))}),kp(4,`img`,17),Ac()()}if(e&2){let t=r.$implicit;Op(`product`,t)(`showPlus`,!0)}}function Na(e,r){if(e&1&&(Di(0,`h2`,11),WD(1),Ac(),Di(2,`div`),tD(3,wa,5,2,`app-product-row`,12,At),Ac()),e&2){let t=r.$implicit;Gv(),eh(t.name),Gv(2),nD(t.products)}}function Ca(e,r){if(e&1){let t=aD();Di(0,`app-product-row`,21)(1,`button`,22),Vp(`click`,function(){let a=eu(t).$implicit,o=hD(4);return tu(o.alreadyBought(a))}),kp(2,`img`,23),Ac()()}if(e&2){let t=r.$implicit;Op(`product`,t)(`bought`,!0)}}function Ea(e,r){if(e&1&&(Di(0,`div`),tD(1,Ca,3,2,`app-product-row`,21,At),Ac()),e&2){let t=hD(3);Gv(),nD(t.listOfProductsBought())}}function Ma(e,r){if(e&1){let t=aD();Di(0,`div`,18)(1,`button`,19),Vp(`click`,function(){eu(t);let a=hD(2);return tu(a.boughtOpen.set(!a.boughtOpen()))}),WD(2),Ac(),Di(3,`button`,20),Vp(`click`,function(){eu(t);let a=hD(2);return tu(a.clearBought())}),WD(4,` Wyczyść `),Ac()(),KI(5,Ea,3,0,`div`)}if(e&2){let t=hD(2);Gv(),Rp(`aria-expanded`,t.boughtOpen()),Gv(),th(` `,t.boughtOpen()?`▾`:`▸`,` Kupione (`,r,`) `),Gv(3),XI(t.boughtOpen()?5:-1)}}function Pa(e,r){if(e&1&&(Di(0,`div`,6),KI(1,ka,5,4,`div`,8),Di(2,`main`),tD(3,Na,5,1,null,null,ga),KI(5,Ma,6,4),Ac()()),e&2){let t,n,a=hD();Gv(),XI((t=a.listOfProducts().length)?1:-1,t),Gv(2),nD(a.groupsToBuy()),Gv(2),XI((n=a.listOfProductsBought().length)?5:-1,n)}}function Ba(e,r){e&1&&WD(0),e&2&&kc(` + Dodaj „`,r,`” jako nowy produkt `)}function za(e,r){e&1&&WD(0,` + Dodaj nowy produkt `)}function Aa(e,r){if(e&1){let t=aD();Di(0,`app-product-row`,27),Vp(`nameClick`,function(){let a=eu(t).$implicit,o=hD(2);return tu(o.addToList(a))}),Di(1,`button`,28),Vp(`click`,function(){let a=eu(t).$implicit,o=hD(2);return tu(o.removeFromList(a))}),kp(2,`img`,15),Ac()()}if(e&2){let t=r.$implicit;Op(`product`,t),Gv(),Op(`disabled`,t.amountToBuy===0)}}function Da(e,r){if(e&1){let t=aD();Di(0,`div`,6)(1,`div`,24)(2,`button`,25),Vp(`click`,function(){eu(t);let a=hD();return tu(a.openNewProduct())}),KI(3,Ba,1,1)(4,za,1,0),Ac()(),Di(5,`main`),tD(6,Aa,3,2,`app-product-row`,26,At),rw(8,`searchfilter`),Ac()()}if(e&2){let t,n=hD();Gv(3),XI((t=n.searchTerm().trim())?3:4,t),Gv(3),nD(sw(8,1,n.productsToDisplay(),n.searchTerm()))}}var go=(()=>{class e{constructor(t,n,a){this.productService=t,this.route=n,this.spinner=a,this.store=D(zt),this.products=Ho(null),this.listOfProducts=this.store.products,this.listOfProductsToBuy=uw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!0))),this.groupsToBuy=uw(()=>{let o=new Map;for(let i of this.listOfProductsToBuy()){let s=i.categoryId?._id??``,h=i.categoryId?.name??`Bez kategorii`,T=o.get(s)??{id:s,name:h,products:[]};T.products.push(i),o.set(s,T)}return[...o.values()]}),this.listOfProductsBought=uw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!1))),this.productsToDisplay=uw(()=>{let o=new Map(this.listOfProductsToBuy().map(i=>[i._id,i.amountToBuy]));return(this.products()??[]).map(i=>G(q$1({},i),{amountToBuy:o.get(i._id)??0}))}),this.boughtOpen=Ho(!1),this.searchTerm=Ho(``),this.dialog=D(ra$1),this.snackBar=D(Fn),this.addModalOpen=!1,D(Me).onDestroy(()=>this.snackBar.dismiss()),bu(()=>{this.store.loadState()===`loading`?this.spinner.show(`main`):this.spinner.hide(`main`)})}ngOnInit(){this.store.load(this.route.snapshot.paramMap.get(`id`)??``),this.getListOfProducts()}openProductsModalFn(){this.addModalOpen=!this.addModalOpen}getListOfProducts(){this.spinner.show(`add-spinner`),this.products()||this.productService.getAllProducts().subscribe(t=>{this.products.set(this.sortProducts(t)),this.spinner.hide(`add-spinner`)})}openNewProduct(){this.dialog.open(Ln,{data:{name:this.searchTerm().trim()},width:`400px`}).afterClosed().subscribe(t=>{t&&(this.products.update(n=>this.sortProducts([...n??[],t])),this.addToList(t),this.searchTerm.set(t.name))})}addToList(t){this.store.update(n=>{let a=n.find(o=>o._id===t._id);if(a){let o=a.active?a.amountToBuy:0;return n.map(i=>i._id===t._id?G(q$1({},i),{amountToBuy:o+t.amount,active:!0}):i)}return[...n,G(q$1({},t),{amountToBuy:t.amount,active:!0})]})}removeFromList(t){this.store.update(a=>{let o=a.find(s=>s._id===t._id);if(!o?.active)return a;let i=o.amountToBuy-t.amount;return i<=0?a.filter(s=>s._id!==t._id):a.map(s=>s._id===t._id?G(q$1({},s),{amountToBuy:i}):s)}),!this.listOfProducts().some(a=>a._id===t._id)&&!this.addModalOpen&&this.offerUndo(t,`usunięte`)}alreadyBought(t){this.store.update(n=>n.map(a=>a._id===t._id?G(q$1({},a),{active:!a.active}):a)),t.active&&this.offerUndo(t,`kupione`)}clearBought(){B(this.dialog,{heading:`Czyszczenie kupionych`,question:`Czy na pewno chcesz usunąć z listy kupione produkty?`,name:`Kupione (${this.listOfProductsBought().length})`,action:()=>(this.store.update(t=>t.filter(n=>n.active)),Hh(!0))}).subscribe(()=>this.boughtOpen.set(!1))}offerUndo(t,n){this.snackBar.open(`${t.name} \u2013 ${n}`,`Cofnij`,{duration:5e3,panelClass:`undo_bar`}).onAction().subscribe(()=>this.store.update(a=>[...a.filter(o=>o._id!==t._id),t]))}sortProducts(t){return[...t].sort(Vn)}static{this.ɵfac=function(n){return new(n||e)(br(a),br(Ae),br(pe$1))}}static{this.ɵcmp=_I({type:e,selectors:[[`app-edit-list`]],features:[XD([zt])],decls:10,vars:10,consts:[[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`main`],[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`add-spinner`],[3,`searchTermChange`,`searchTerm`,`showSearch`],[1,`add_btn`,3,`click`],[`width`,`30px`,`src`,`assets/icons/plus-64-green.png`,`alt`,``],[3,`save`,`status`,`unsaved`],[1,`table_container`,`fixed_header`],[1,`alert`,`alert-danger`],[1,`progress`],[1,`progress_track`],[1,`progress_bar`],[1,`category_name`],[3,`product`,`showPlus`],[3,`nameClick`,`product`,`showPlus`],[`type`,`button`,1,`table_column`,`remove_product`,3,`click`],[`src`,`assets/icons/minus-64-white.png`,`alt`,`Odejmij`],[`type`,`button`,1,`table_column`,`already_bought`,3,`click`],[`src`,`assets/icons/checkmark-64-white.png`,`alt`,`Kupione`],[1,`bought_header`],[`type`,`button`,1,`bought_toggle`,3,`click`],[`type`,`button`,1,`btn`,3,`click`],[3,`product`,`bought`],[`type`,`button`,1,`table_column`,`already_bought`,`bought`,3,`click`],[`src`,`assets/icons/minus-64-white.png`,`alt`,`Przywróć do kupienia`],[1,`new_product`],[`type`,`button`,1,`btn`,`btn--accept`,3,`click`],[3,`product`],[3,`nameClick`,`product`],[`type`,`button`,1,`table_column`,`remove_product`,3,`click`,`disabled`]],template:function(n,a){n&1&&(kp(0,`ngx-spinner`,0),KI(1,ya,1,0,`ngx-spinner`,1),Di(2,`app-table-header`,2),oh(`searchTermChange`,function(i){return QD(a.searchTerm,i)||(a.searchTerm=i),i}),Di(3,`button`,3),Vp(`click`,function(){return a.openProductsModalFn()}),KI(4,xa,1,0,`img`,4),KI(5,_a,2,0,`span`),Ac(),Di(6,`app-save-status`,5),Vp(`save`,function(){return a.store.saveNow()}),Ac()(),KI(7,Sa,3,0,`div`,6),KI(8,Pa,6,2,`div`,6),KI(9,Da,9,4,`div`,6)),n&2&&(Gv(),XI(a.addModalOpen?1:-1),Gv(),rh(`searchTerm`,a.searchTerm),Op(`showSearch`,a.addModalOpen),Gv(2),XI(a.addModalOpen?-1:4),Gv(),XI(a.addModalOpen?5:-1),Gv(),Op(`status`,a.store.saveStatus())(`unsaved`,a.store.hasUnsavedChanges()),Gv(),XI(a.store.loadState()===`failed`?7:-1),Gv(),XI(a.addModalOpen?-1:8),Gv(),XI(a.products()&&a.addModalOpen?9:-1))},dependencies:[Oe,Ne,Hn,I,jn,L],styles:[`.category_name[_ngcontent-%COMP%]{margin:0;padding:15px 10px 5px;color:#a9a9a9;font-size:14px;text-align:start}.already_bought[_ngcontent-%COMP%]{background:none}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}.progress[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:5px 10px;font-size:14px;white-space:nowrap}.progress_track[_ngcontent-%COMP%]{flex:1;height:8px;overflow:hidden;border-radius:4px;background:var(--%NS%bg-color-lighter)}.progress_bar[_ngcontent-%COMP%]{height:100%;background:var(--%NS%accept-color);transition:width .3s}.bought_header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-top:25px;padding:5px 10px 5px 0;border-top:1px solid var(--%NS%fonts-color)}.bought_toggle[_ngcontent-%COMP%]{flex:1;padding:15px 10px;border:none;background:none;color:var(--%NS%fonts-color);font:inherit;text-align:start;cursor:pointer}.new_product[_ngcontent-%COMP%]{position:sticky;top:67px;z-index:2;padding-bottom:10px;background:var(--%NS%bg-color)}.new_product[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%}.table_column.remove_product[_ngcontent-%COMP%]{background-color:var(--%NS%decline-color);border-top:1px solid rgba(255,255,255,.1607843137)}.table_column.remove_product[_ngcontent-%COMP%]:disabled{background-color:transparent;cursor:default}.table_column.remove_product[_ngcontent-%COMP%]:disabled   img[_ngcontent-%COMP%]{opacity:.25}`]})}}return e})();export{go as EditListComponent};