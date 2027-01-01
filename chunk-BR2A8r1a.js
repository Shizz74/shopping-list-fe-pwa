import{$ as Lp,$n as ru,Bn as ou,Cn as jp,Dr as yr,Et as Sp,Fn as mw,Ht as Yp,K as J,Kn as qh,Kt as _D,L as Gp,Ln as n0,M as Fp,Mr as zF,N as G,Nn as mr,Or as yu,Pn as mu,Qn as rh,Rn as oh,Rt as XD,Sn as ja,Vt as Yh,Wn as q$1,Wt as Zt,X as LI,Y as Kp,Z as Lc,a as AD,ar as t0,b as D,c as Ap,d as Bo,en as ah,er as rw,et as MD,ft as Pc,gn as gg,gt as QF,hn as fe$1,hr as vh,ht as Pp,i as A,in as cD,jn as mD,jr as z,kr as yw,ln as dD,n as $o,nn as bi,nt as Mr,or as tE,ot as Nu,p as CD,pr as uw,pt as Pi,q as JF,qn as qi,r as $p,rr as sh,st as Oc,t as $D,tn as bD,tr as sD,un as de,ur as uD,vn as hw,w as Dw,wn as kc,x as Df,xr as xe$1,xt as SD,yr as wr,yt as Rg,z as HI}from"./chunk-CzGxGLIk.js";import{C as kp,d as Te$1}from"./chunk-DVsP4j7Q.js";import"./chunk-BPGVXfHr.js";import{_ as T,a as Ge$1,c as Ve$1,d as D$1,f as U,g as F,h as p,i as Fe$1,n as De$1,o as Me$1,p as g,r as Ee$1,s as Te$2,u as we$1}from"./main-OBOQ3R2S.js";import{C as rn,E as ve$1,S as q$2,_ as ht,a as J$1,b as me$1,c as Os,d as Xi,f as _n,h as gt,i as Ea,l as Q,m as fe$2,n as Ct,o as K,p as b,r as E,s as M,t as $$1,v as kt,y as la}from"./chunk-Cqh2ClBT.js";import"./chunk-DoGQKlcU.js";import"./chunk-B5w-GhUJ.js";import"./chunk-BevAaZM7.js";import{t as f}from"./chunk-CoaqBmV7.js";import{n as Oe$1,r as pe$1,t as Ne$1}from"./chunk-BT_RtlZ8.js";import{t as B}from"./chunk-BM-jOwCD.js";import{t as o}from"./chunk-XOxRrlLj.js";import{a as tt,i as pt,n as Si,r as le,t as Ke$1}from"./chunk-CGIloQql.js";import{n as F$1,t as A$1}from"./chunk-DBhP56Rl.js";var se={capture:!0};var me=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var At=`mat-ripple-loader-uninitialized`;var Dt=`mat-ripple-loader-class-name`;var Zn=`mat-ripple-loader-centered`;var yt=`mat-ripple-loader-disabled`;var $n=(()=>{class a{_document=D(Bo);_animationsDisabled=Ct();_globalRippleOptions=D(pt,{optional:!0});_platform=D(b);_ngZone=D(z);_injector=D(de);_eventCleanups;_hosts=new Map;constructor(){let t=D(yr).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>me.map(n=>t.listen(this._document,n,this._onInteraction,se)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(At,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(Dt))&&t.setAttribute(Dt,n.className||``),n.centered&&t.setAttribute(Zn,``),n.disabled&&t.setAttribute(yt,``)}setDisabled(t,n){let e=this._hosts.get(t);e?(e.target.rippleDisabled=n,!n&&!e.hasSetUpEvents&&(e.hasSetUpEvents=!0,e.renderer.setupTriggerEvents(t))):n?t.setAttribute(yt,``):t.removeAttribute(yt)}_onInteraction=t=>{let n=E(t);if(n instanceof HTMLElement){let e=n.closest(`[${At}="${this._globalRippleOptions?.namespace??``}"]`);e&&this._createRipple(e)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(Dt)),t.append(n);let e=this._globalRippleOptions,o=this._animationsDisabled?0:e?.animation?.enterDuration??tt.enterDuration,i=this._animationsDisabled?0:e?.animation?.exitDuration??tt.exitDuration,m={rippleDisabled:this._animationsDisabled||e?.disabled||t.hasAttribute(yt),rippleConfig:{centered:t.hasAttribute(Zn),terminateOnPointerUp:e?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:i}}},k=new le(m,this._ngZone,n,this._platform,this._injector),D=!m.rippleDisabled;D&&k.setupTriggerEvents(t),this._hosts.set(t,{target:m,renderer:k,hasSetUpEvents:D}),t.removeAttribute(At)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||a)};static ɵprov=Zt({token:a,factory:a.ɵfac})}return a})();var ce=new A(`MAT_BUTTON_CONFIG`);function qn(a){return a==null?void 0:n0(a)}var Wn=(()=>{class a{_elementRef=D(wr);_ngZone=D(z);_animationsDisabled=Ct();_config=D(ce,{optional:!0});_focusMonitor=D(gt);_cleanupClick;_renderer=D(ja);_rippleLoader=D($n);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=QF(!1,{transform:t0});constructor(){D(K).load(Ke$1);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||a)};static ɵdir=HI({type:a,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,e){n&2&&(Lp(`disabled`,e._getDisabledAttribute())(`aria-disabled`,e._getAriaDisabled())(`tabindex`,e._getTabIndex()),$D(e.color?`mat-`+e.color:``),Kp(`mat-mdc-button-progress-indicator-shown`,e.showProgress())(`mat-mdc-button-disabled`,e.disabled)(`mat-mdc-button-disabled-interactive`,e.disabledInteractive)(`mat-unthemed`,!e.color)(`_mat-animation-noopable`,e._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,t0],disabled:[2,`disabled`,`disabled`,t0],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,t0],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,t0],tabIndex:[2,`tabIndex`,`tabIndex`,qn],_tabindex:[2,`tabindex`,`_tabindex`,qn],showProgress:[1,`showProgress`]}})}return a})();var Yn=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Kn=(()=>{class a extends Wn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=be(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,e=this._appearance?Yn.get(this._appearance):null,o=Yn.get(t);e&&n.remove(...e),n.add(...o),this._appearance=t}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let t=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``],[``,8,`material-symbols-outlined`,3,`iconPositionEnd`,``],[``,8,`material-symbols-rounded`,3,`iconPositionEnd`,``],[``,8,`material-symbols-sharp`,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``],[``,`iconPositionEnd`,``,8,`material-symbols-outlined`],[``,`iconPositionEnd`,``,8,`material-symbols-rounded`],[``,`iconPositionEnd`,``,8,`material-symbols-sharp`]],[[``,`progressIndicator`,``]]],n=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]`,`[progressIndicator]`];function e(o,i){o&1&&(kc(0,`div`,2),_D(1,3),Lc())}return LI({type:a,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[Sp],ngContentSelectors:n,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(i,m){i&1&&(CD(t),jp(0,`span`,0),_D(1),kc(2,`span`,1),_D(3,1),Lc(),_D(4,2),sD(5,e,2,0,`div`,2),jp(6,`span`,3)(7,`span`,4)),i&2&&(Kp(`mdc-button__ripple`,!m._isFab)(`mdc-fab__ripple`,m._isFab),tE(5),cD(m.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})})()}return a})();function be(a){return a.hasAttribute(`mat-raised-button`)?`elevated`:a.hasAttribute(`mat-stroked-button`)?`outlined`:a.hasAttribute(`mat-flat-button`)?`filled`:a.hasAttribute(`mat-button`)?`text`:null}var ue=Math.pow(2,31)-1;var nt=class{_overlayRef;instance;containerInstance;_afterDismissed=new J;_afterOpened=new J;_onAction=new J;_durationTimeoutId;_dismissedByAction=!1;constructor(r,t){this._overlayRef=t,this.containerInstance=r,r._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(r){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(r,ue))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var Qn=new A(`MatSnackBarData`);var $=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var pe=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=HI({type:a,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return a})();var fe=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=HI({type:a,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return a})();var ve=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵdir=HI({type:a,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return a})();var he=(()=>{class a{snackBarRef=D(nt);data=D(Qn);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){function t(n,e){if(n&1){let o=mD();bi(0,`div`,1)(1,`button`,2),$p(`click`,function(){ru(o);let m=bD();return ou(m.action())}),XD(2),Oc()()}if(n&2){let o=bD();tE(2),Pc(` `,o.data.action,` `)}}return LI({type:a,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(e,o){e&1&&(bi(0,`div`,0),XD(1),Oc(),sD(2,t,3,1,`div`,1)),e&2&&(tE(),Pc(` `,o.data.message,`
`),tE(),cD(o.hasAction?2:-1))},dependencies:[Kn,pe,fe,ve],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return a})();var It=`_mat-snack-bar-enter`;var Ot=`_mat-snack-bar-exit`;var ge=(()=>{class a extends Q{_ngZone=D(z);_elementRef=D(wr);_changeDetectorRef=D(JF);_platform=D(b);_animationsDisabled=Ct();snackBarConfig=D($);_document=D(Bo);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=D(de);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new J;_onExit=new J;_onEnter=new J;_animationState=`void`;_live;_label;_role;_liveElementId=D(M).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===Ot?this._completeExit():t===It&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Df(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(It)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(It)},200)))}exit(){return this._destroyed?qh(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Df(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Ot)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Ot),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(i=>t.classList.add(i)):t.classList.add(n)),this._exposeToModals();let e=this._label.nativeElement,o=`mdc-snackbar__label`;e.classList.toggle(o,!e.querySelector(`.${o}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let e=0;e<n.length;e++){let o=n[e],i=o.getAttribute(`aria-owns`);this._trackedModals.add(o),i?i.indexOf(t)===-1&&o.setAttribute(`aria-owns`,i+` `+t):o.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let e=n.replace(this._liveElementId,``).trim();e.length>0?t.setAttribute(`aria-owns`,e):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),e=t.querySelector(`[aria-live]`);if(n&&e){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(o=document.activeElement),n.removeAttribute(`aria-hidden`),e.appendChild(n),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let t=[`label`];function n(e,o){}return LI({type:a,selectors:[[`mat-snack-bar-container`]],viewQuery:function(o,i){if(o&1&&Gp(fe$2,7)(t,7),o&2){let m;MD(m=SD())&&(i._portalOutlet=m.first),MD(m=SD())&&(i._label=m.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(o,i){o&1&&$p(`animationend`,function(k){return i.onAnimationEnd(k.animationName)})(`animationcancel`,function(k){return i.onAnimationEnd(k.animationName)}),o&2&&Kp(`mat-snack-bar-container-enter`,i._animationState===`visible`)(`mat-snack-bar-container-exit`,i._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!i._animationsDisabled)},features:[Sp],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(o,i){o&1&&(bi(0,`div`,1)(1,`div`,2,0)(3,`div`,3),Ap(4,n,0,0,`ng-template`,4),Oc(),Fp(5,`div`),Oc()()),o&2&&(tE(5),Lp(`aria-live`,i._live)(`role`,i._role)(`id`,i._liveElementId))},dependencies:[fe$2],styles:[`@keyframes _mat-snack-bar-enter {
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
`],encapsulation:2,changeDetection:1})})()}return a})();var ye=new A(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new $});var Xn=(()=>{class a{_live=D(rn);_injector=D(de);_breakpointObserver=D(Xi);_parentSnackBar=D(a,{optional:!0,skipSelf:!0});_defaultConfig=D(ye);_animationsDisabled=Ct();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=he;snackBarContainerComponent=ge;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,e){let o=q$1(q$1({},this._defaultConfig),e);return o.data={message:t,action:n},o.announcementMessage===t&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let e=n&&n.viewContainerRef&&n.viewContainerRef.injector,o=de.create({parent:e||this._injector,providers:[{provide:$,useValue:n}]}),i=new $$1(this.snackBarContainerComponent,n.viewContainerRef,o),m=t.attach(i);return m.instance.snackBarConfig=n,m.instance}_attach(t,n){let e=q$1(q$1(q$1({},new $),this._defaultConfig),n),o=this._createOverlay(e),i=this._attachSnackBarContainer(o,e),m=new nt(i,o);if(t instanceof mr){let k=new q$2(t,null,{$implicit:e.data,snackBarRef:m});m.instance=i.attachTemplatePortal(k)}else{let k=this._createInjector(e,m),D=new $$1(t,void 0,k);m.instance=i.attachComponentPortal(D).instance}return this._breakpointObserver.observe(Os.HandsetPortrait).pipe(Rg(o.detachments())).subscribe(k=>{o.overlayElement.classList.toggle(this.handsetCssClass,k.matches)}),e.announcementMessage&&i._onAnnounce.subscribe(()=>{this._live.announce(e.announcementMessage,e.politeness)}),this._animateSnackBar(m,e),this._openedSnackBarRef=m,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new J$1;n.direction=t.direction;let e=me$1(this._injector),o=t.direction===`rtl`,i=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!o||t.horizontalPosition===`end`&&o,m=!i&&t.horizontalPosition!==`center`;return i?e.left(`0`):m?e.right(`0`):e.centerHorizontally(),t.verticalPosition===`top`?e.top(`0`):e.bottom(`0`),n.positionStrategy=e,n.disableAnimations=this._animationsDisabled,ht(this._injector,n)}_createInjector(t,n){let e=t&&t.viewContainerRef&&t.viewContainerRef.injector;return de.create({parent:e||this._injector,providers:[{provide:nt,useValue:n},{provide:Qn,useValue:t.data}]})}static ɵfac=function(n){return new(n||a)};static ɵprov=Zt({token:a,factory:a.ɵfac})}return a})();function xe(a,r){if(a&1&&(bi(0,`div`,2),XD(1),Oc()),a&2){let t=bD();tE(),rh(t.error())}}var Jn=(()=>{class a{constructor(){this.productService=D(F),this.dialogRef=D(ve$1),this.initialValue=D(_n),this.saving=$o(!1),this.error=$o(``)}save(t){this.saving.set(!0),this.error.set(``),this.productService.saveProduct(t).subscribe({next:n=>this.dialogRef.close(n),error:n=>{this.saving.set(!1),this.error.set(n.error===`product_exist`?`Produkt z taką nazwą już istnieje`:`Nie udało się dodać produktu. Spróbuj ponownie.`)}})}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=LI({type:a,selectors:[[`app-product-dialog`]],decls:4,vars:4,consts:[[`modal`,``],[`heading`,`Nowy produkt`,3,`busy`],[`role`,`alert`,1,`alert`,`alert-danger`],[`submitLabel`,`Dodaj do listy`,`cancelLabel`,`Anuluj`,3,`submitted`,`cancelled`,`value`,`saving`]],template:function(n,e){if(n&1){let o=mD();bi(0,`app-modal`,1,0),sD(2,xe,2,1,`div`,2),bi(3,`app-product-form`,3),$p(`submitted`,function(m){return e.save(m)})(`cancelled`,function(){ru(o);let m=AD(1);return ou(m.close())}),Oc()()}n&2&&(Pp(`busy`,e.saving()),tE(2),cD(e.error()?2:-1),tE(),Pp(`value`,e.initialValue)(`saving`,e.saving()))},dependencies:[Ea,Si],encapsulation:2})}}return a})();function _e(a,r){a&1&&Fp(0,`span`,1)}function Se(a,r){a&1&&(mu(),Fp(0,`svg`,2))}function ke(a,r){a&1&&(mu(),Fp(0,`svg`,3))}function we(a,r){a&1&&(mu(),Fp(0,`svg`,5))}function Ne(a,r){a&1&&(mu(),Fp(0,`svg`,6))}function Ce(a,r){if(a&1&&sD(0,we,1,0,`svg`,5)(1,Ne,1,0,`svg`,6),a&2){let t=bD();cD(t.unsaved()?0:1)}}var te=(()=>{class a{constructor(){this.status=QF.required(),this.unsaved=QF(!1),this.save=zF(),this.message=Dw(()=>this.status()===`saved`?`Zapisano`:this.status()===`failed`?`Nie udało się zapisać`:``)}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=LI({type:a,selectors:[[`app-save-status`]],inputs:{status:[1,`status`],unsaved:[1,`unsaved`]},outputs:{save:`save`},decls:7,vars:3,consts:[[`type`,`button`,`aria-label`,`Zapisz`,3,`click`,`disabled`],[1,`spinner`],[`lucideSaveCheck`,``,`size`,`30`],[`lucideSaveOff`,``,`size`,`30`,1,`failed_icon`],[`role`,`status`,1,`message`],[`lucideSavePlus`,``,`size`,`30`],[`lucideSave`,``,`size`,`30`]],template:function(n,e){if(n&1&&(bi(0,`button`,0),$p(`click`,function(){return e.save.emit()}),sD(1,_e,1,0,`span`,1)(2,Se,1,0,`svg`,2)(3,ke,1,0,`svg`,3)(4,Ce,2,1),Oc(),bi(5,`span`,4),XD(6),Oc()),n&2){let o;Pp(`disabled`,e.status()===`saving`),tE(),cD((o=e.status())===`saving`?1:o===`saved`?2:o===`failed`?3:4),tE(5),rh(e.message())}},dependencies:[we$1,Ve$1,Me$1,Ge$1],styles:[`button[_ngcontent-%COMP%]{position:relative;width:42px;height:37px;color:var(--%NS%accept-color)}.spinner[_ngcontent-%COMP%]{display:inline-block;box-sizing:border-box;width:26px;height:26px;border:3px solid var(--%NS%accept-color);border-top-color:transparent;border-radius:50%;animation:_ngcontent-%COMP%_spin .8s linear infinite}.failed_icon[_ngcontent-%COMP%]{color:var(--%NS%decline-color)}.message[_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}@keyframes _ngcontent-%COMP%_spin{to{transform:rotate(360deg)}}`]})}}return a})();function ne(a,r){return!a.categoryId!=!r.categoryId?a.categoryId?-1:1:(a.categoryId?.name??``).localeCompare(r.categoryId?.name??``,`pl`)||a.name.localeCompare(r.name,`pl`)}function q(a,r){let t=new Map(a.map(e=>[e._id,e])),n=new Set(r.map(e=>e._id));return{upsert:r.filter(e=>{let o=t.get(e._id);return!o||o.amountToBuy!==e.amountToBuy||o.active!==e.active}),remove:a.filter(e=>!n.has(e._id)).map(e=>e._id)}}function W(a,r){let t=new Set(r.remove),n=new Map(r.upsert.map(o=>[o._id,o])),e=new Set(a.map(o=>o._id));return[...a.filter(o=>!t.has(o._id)).map(o=>n.get(o._id)??o),...r.upsert.filter(o=>!e.has(o._id))]}function xt(a){return a.upsert.length>0||a.remove.length>0}var _t=3e3;var Ee=2e3;var Me=3e4;var Pe=2e4;var ee=[5e3,15e3,3e4,6e4];var Rt=(()=>{class a{constructor(){this.listsService=D(T),this.sync=D(U),this.outbox=D(kp),this.base=$o([]),this.draft=$o([]),this.products=this.draft.asReadonly(),this.loadState=$o(`loading`),this.saveStatus=$o(`idle`),this.hasUnsavedChanges=Dw(()=>xt(q(this.base(),this.draft()))),this.listId=``,this.saving=!1,this.closed=!1,this.retries=0,this.storedDraft=null,qi(window,`online`).pipe(kt()).subscribe(()=>{this.loadState()===`failed`?this.load(this.listId):this.saveNow()}),qi(document,`visibilitychange`).pipe(kt()).subscribe(()=>{document.visibilityState===`hidden`?this.saveNow():this.refresh()}),gg(Pe).pipe(kt()).subscribe(()=>this.refresh()),Nu(()=>{this.outbox.pendingIds(),vh(()=>{this.loadState()===`ready`&&this.hasUnsavedChanges()&&this.scheduleSave(_t)})}),D(xe$1).onDestroy(()=>{this.closed=!0,this.saveNow(),this.loadState()===`deleted`&&g(this.listId,null),this.saving||this.sync.listClosed(this,!1)})}load(t){this.listId=t,this.sync.listOpened(this,t);let n=this.listsService.storedList(t);if(n){this.show(n),this.refresh();return}this.loadState.set(`loading`),this.listsService.getSpecList(t).subscribe({next:e=>{if(!this.closed){if(!e)return this.onDeleted();this.listsService.storeList(t,e),this.show(e)}},error:()=>this.loadState.set(`failed`)})}show(t){let n=this.withAmount(t.products),e=D$1(p(t._id));this.base.set(n),this.draft.set(W(n,e)),this.storeDraft(),this.loadState.set(`ready`);let o=this.listsService.currentSave(t._id);o?this.waitForSave(W(n,o.changes),o.list):this.hasUnsavedChanges()&&this.scheduleSave(_t)}update(t){this.loadState()===`ready`&&(this.draft.update(t),this.storeDraft(),this.retries=0,this.scheduleSave(_t))}saveNow(){this.retries=0,this.save(),(!navigator.onLine||this.isNew())&&this.hasUnsavedChanges()&&this.showStatus(`failed`)}isNew(){return this.outbox.pendingIds().has(this.listId)}save(){if(clearTimeout(this.saveTimer),this.saving||!this.hasUnsavedChanges()||this.loadState()!==`ready`||!navigator.onLine||this.isNew())return;let t=this.outbox.withoutPending(q(this.base(),this.draft()));xt(t)&&this.waitForSave(W(this.base(),t),this.listsService.patchProducts(this.listId,t))}waitForSave(t,n){this.saving=!0,this.showStatus(`saving`),n.pipe(Yh(Me)).subscribe({next:e=>{this.listsService.storeList(this.listId,e),this.onSaved(t,this.withAmount(e.products))},error:e=>this.onSaveFailed(e)})}onSaved(t,n){let e=q(t,this.draft());this.base.set(n),this.draft.set(W(n,e)),this.storeDraft(),this.saving=!1,this.retries=0,this.showStatus(`saved`),this.closed?this.sync.listClosed(this,!1):this.hasUnsavedChanges()&&this.scheduleSave(_t)}onDeleted(){this.listsService.storeList(this.listId,null),this.loadState.set(`deleted`)}onSaveFailed(t){if(this.saving=!1,this.showStatus(`failed`),this.closed)return this.sync.listClosed(this,!0);if(t.error===`list_not_found`)return this.onDeleted();if(t.status===400)return;let n=ee[Math.min(this.retries++,ee.length-1)];this.scheduleSave(n)}scheduleSave(t){clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.save(),t)}showStatus(t){clearTimeout(this.statusTimer),this.saveStatus.set(t),(t===`saved`||t===`failed`)&&(this.statusTimer=setTimeout(()=>this.saveStatus.set(`idle`),Ee))}refresh(){if(this.loadState()!==`ready`||this.saving||this.isNew()||document.visibilityState===`hidden`)return;let t=this.base();this.listsService.getSpecList(this.listId).subscribe({next:n=>{if(this.closed||this.saving||this.base()!==t)return;if(!n)return this.onDeleted();this.listsService.storeList(this.listId,n);let e=q(t,this.draft()),o=this.withAmount(n.products);this.base.set(o),this.draft.set(W(o,e)),this.storeDraft()},error:()=>{}})}storeDraft(){if(this.closed&&p(this.listId)!==this.storedDraft)return;let t=q(this.base(),this.draft());this.storedDraft=xt(t)?JSON.stringify(t):null,g(this.listId,this.storedDraft)}withAmount(t){return t.filter(n=>n.amountToBuy>0)}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵprov=fe$1({token:a,factory:a.ɵfac})}}return a})();var Be=[`*`];function Te(a,r){a&1&&(mu(),Fp(0,`svg`,2))}var ae=(()=>{class a{constructor(){this.product=QF.required(),this.showPlus=QF(!1),this.bought=QF(!1),this.nameClick=zF()}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=LI({type:a,selectors:[[`app-product-row`]],hostAttrs:[1,`table_row`],hostVars:2,hostBindings:function(n,e){n&2&&Yp(`border-left`,`4px solid `+(e.product().categoryId?.color||`blue`))},inputs:{product:[1,`product`],showPlus:[1,`showPlus`],bought:[1,`bought`]},outputs:{nameClick:`nameClick`},ngContentSelectors:Be,decls:8,vars:10,consts:[[1,`table_column`,3,`click`],[1,`amount`],[`lucideCirclePlus`,``,`size`,`30`]],template:function(n,e){n&1&&(CD(),bi(0,`div`,0),$p(`click`,function(){return e.nameClick.emit()}),bi(1,`div`)(2,`span`,1),XD(3),hw(4,`unitShort`),Oc(),XD(5),Oc(),sD(6,Te,1,0,`svg`,2),Oc(),_D(7)),n&2&&(Kp(`name_column`,e.showPlus())(`bought`,e.bought()),tE(3),oh(``,e.product().amountToBuy,``,mw(4,8,e.product().unit),`\xA0`),tE(2),Pc(` `,e.product().name,` `),tE(),cD(e.showPlus()?6:-1))},dependencies:[Ee$1,o],styles:[`.amount[_ngcontent-%COMP%]{font-size:12px;color:#a9a9a9}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}`]})}}return a})();function oe(a){let{x:r,y:t,z:n}=a??{};if(r==null||t==null||n==null)return!1;let e=Math.hypot(r,t,n);return e?Math.abs(r)/e>.7||t/e<-.4||n/e<-.4:!1}var St=class{constructor(){this.wanted=!1,this.requesting=!1,this.lock=null}keepOn(){return Pi(this,null,function*(){if(this.wanted=!0,!(this.requesting||this.lock&&!this.lock.released)&&`wakeLock`in navigator){this.requesting=!0;try{this.lock=yield navigator.wakeLock.request(`screen`),this.wanted||this.allowSleep()}catch(r){}finally{this.requesting=!1}}})}allowSleep(){this.wanted=!1,this.lock?.release().catch(()=>{}),this.lock=null}};var Ae=15e3;var De=3e5;var ze=1e3;var Ie=400;var Oe=50;var ie=(()=>{class a{constructor(){this.enabled=QF(!0),this.dialog=D(la),this.screen=new St,this.dimmed=$o(!1),this.putAsideSince=null,this.dimmedByPosition=!0;let t=D(wr).nativeElement;Nu(()=>t.togglePopover(this.dimmed()));let n=new AbortController,e={signal:n.signal,capture:!0,passive:!0};D(z).runOutsideAngular(()=>{for(let o of[`pointerdown`,`scroll`,`input`])document.addEventListener(o,()=>this.onActivity(),e);document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&this.undim()},e),window.addEventListener(`devicemotion`,o=>this.onMotion(o),e),this.onActivity()}),D(xe$1).onDestroy(()=>{n.abort(),clearTimeout(this.dimTimer),clearTimeout(this.sleepTimer),this.screen.allowSleep()})}dim(){!this.enabled()||this.dialog.openDialogs.length||(clearTimeout(this.dimTimer),this.lastTap=void 0,this.dimmed.set(!0))}undim(){this.dimmed.set(!1),this.onActivity()}onTap(t){let n=this.lastTap;if(this.lastTap=t,!n||t.timeStamp-n.timeStamp>Ie)return;Math.hypot(t.x-n.x,t.y-n.y)<=Oe&&this.undim()}onActivity(){this.dimmed()||(this.screen.keepOn(),clearTimeout(this.dimTimer),this.dimTimer=setTimeout(()=>this.dim(),Ae),clearTimeout(this.sleepTimer),this.sleepTimer=setTimeout(()=>this.screen.allowSleep(),De))}onMotion({accelerationIncludingGravity:t,timeStamp:n}){if(!oe(t)){this.putAsideSince=null,this.dimmedByPosition=!1;return}this.putAsideSince??=n,!this.dimmedByPosition&&(n-this.putAsideSince<ze||(this.dimmedByPosition=!0,this.dim()))}static{this.ɵfac=function(n){return new(n||a)}}static{this.ɵcmp=LI({type:a,selectors:[[`app-screen-guard`]],hostAttrs:[`popover`,`manual`],hostBindings:function(n,e){n&1&&$p(`click`,function(i){return e.onTap(i)})},inputs:{enabled:[1,`enabled`]},decls:3,vars:0,consts:[[1,`hint`],[`lucideLock`,``,`size`,`30`]],template:function(n,e){n&1&&(bi(0,`div`,0),mu(),Fp(1,`svg`,1),XD(2,` Stuknij dwa razy, aby odblokowa\u0107
`),Oc())},dependencies:[De$1],styles:[`[_nghost-%COMP%]{box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0 0 70px;border:none;background:#00000080;-webkit-backdrop-filter:grayscale(1);backdrop-filter:grayscale(1);color:var(--%NS%fonts-color);touch-action:none;-webkit-user-select:none;user-select:none}[_nghost-%COMP%]:popover-open{display:flex;align-items:end;justify-content:center}.hint[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:10px 20px;border-radius:25px;background:#000}`]})}}return a})();var Re=(a,r)=>r.id;var Lt=(a,r)=>r._id;function Le(a,r){a&1&&Fp(0,`ngx-spinner`,2)}function Fe(a,r){if(a&1){let t=mD();bi(0,`button`,11),$p(`click`,function(){ru(t),bD();let e=AD(9);return ou(e.dim())}),mu(),Fp(1,`svg`,12),Oc()}}function je(a,r){a&1&&(mu(),Fp(0,`svg`,6))}function Ve(a,r){a&1&&(bi(0,`span`),XD(1,`Wróć`),Oc())}function Ue(a,r){a&1&&(bi(0,`div`,9)(1,`div`,13),XD(2,`Nie udało się pobrać listy`),Oc()())}function Ge(a,r){a&1&&(bi(0,`div`,9)(1,`div`,13),XD(2,` Ta lista została usunięta. Zmiany nie będą już zapisywane. `),Oc()())}function He(a,r){if(a&1&&(bi(0,`div`,14)(1,`span`),XD(2),Oc(),bi(3,`div`,15),Fp(4,`div`,16),Oc()()),a&2){let t=r,n=bD(2);tE(2),oh(`Kupione `,n.listOfProductsBought().length,`/`,t),tE(2),Yp(`width`,100*n.listOfProductsBought().length/t,`%`)}}function Ze(a,r){if(a&1){let t=mD();bi(0,`app-product-row`,19),$p(`nameClick`,function(){let e=ru(t).$implicit,o=bD(3);return ou(o.addToList(e))}),bi(1,`button`,20),$p(`click`,function(){let e=ru(t).$implicit,o=bD(3);return ou(o.removeFromList(e))}),mu(),Fp(2,`svg`,21),Oc(),yu(),bi(3,`button`,22),$p(`click`,function(){let e=ru(t).$implicit,o=bD(3);return ou(o.alreadyBought(e))}),mu(),Fp(4,`svg`,23),Oc()()}if(a&2){let t=r.$implicit;Pp(`product`,t)(`showPlus`,!0)}}function $e(a,r){if(a&1&&(bi(0,`h2`,17),XD(1),Oc(),bi(2,`div`),uD(3,Ze,5,2,`app-product-row`,18,Lt),Oc()),a&2){let t=r.$implicit;tE(),rh(t.name),tE(2),dD(t.products)}}function qe(a,r){if(a&1){let t=mD();bi(0,`app-product-row`,27)(1,`button`,28),$p(`click`,function(){let e=ru(t).$implicit,o=bD(4);return ou(o.alreadyBought(e))}),mu(),Fp(2,`svg`,21),Oc()()}if(a&2){let t=r.$implicit;Pp(`product`,t)(`bought`,!0)}}function We(a,r){if(a&1&&(bi(0,`div`),uD(1,qe,3,2,`app-product-row`,27,Lt),Oc()),a&2){let t=bD(3);tE(),dD(t.listOfProductsBought())}}function Ye(a,r){if(a&1){let t=mD();bi(0,`div`,24)(1,`button`,25),$p(`click`,function(){ru(t);let e=bD(2);return ou(e.boughtOpen.set(!e.boughtOpen()))}),XD(2),Oc(),bi(3,`button`,26),$p(`click`,function(){ru(t);let e=bD(2);return ou(e.clearBought())}),XD(4,` Wyczyść `),Oc()(),sD(5,We,3,0,`div`)}if(a&2){let t=bD(2);tE(),Lp(`aria-expanded`,t.boughtOpen()),tE(),oh(` `,t.boughtOpen()?`▾`:`▸`,` Kupione (`,r,`) `),tE(3),cD(t.boughtOpen()?5:-1)}}function Ke(a,r){if(a&1&&(bi(0,`div`,9),sD(1,He,5,4,`div`,14),bi(2,`main`),uD(3,$e,5,1,null,null,Re),sD(5,Ye,6,4),Oc()()),a&2){let t,n,e=bD();tE(),cD((t=e.listOfProducts().length)?1:-1,t),tE(2),dD(e.groupsToBuy()),tE(2),cD((n=e.listOfProductsBought().length)?5:-1,n)}}function Qe(a,r){a&1&&XD(0),a&2&&Pc(` + Dodaj „`,r,`” jako nowy produkt `)}function Xe(a,r){a&1&&XD(0,` + Dodaj nowy produkt `)}function Je(a,r){if(a&1){let t=mD();bi(0,`app-product-row`,32),$p(`nameClick`,function(){let e=ru(t).$implicit,o=bD(2);return ou(o.addToList(e))}),bi(1,`button`,33),$p(`click`,function(){let e=ru(t).$implicit,o=bD(2);return ou(o.removeFromList(e))}),mu(),Fp(2,`svg`,21),Oc()()}if(a&2){let t=r.$implicit;Pp(`product`,t),tE(),Pp(`disabled`,t.amountToBuy===0)}}function ta(a,r){if(a&1){let t=mD();bi(0,`div`,9)(1,`div`,29)(2,`button`,30),$p(`click`,function(){ru(t);let e=bD();return ou(e.openNewProduct())}),sD(3,Qe,1,1)(4,Xe,1,0),Oc()(),bi(5,`main`),uD(6,Je,3,2,`app-product-row`,31,Lt),hw(8,`searchfilter`),Oc()()}if(a&2){let t,n=bD();tE(3),cD((t=n.searchTerm().trim())?3:4,t),tE(3),dD(yw(8,1,n.productsToDisplay(),n.searchTerm()))}}function na(a,r){a&1&&Fp(0,`app-load-error`,10),a&2&&Pp(`belowHeader`,!0)}var ei=(()=>{class a{constructor(t,n,e){this.productService=t,this.route=n,this.spinner=e,this.store=D(Rt),this.products=$o(null),this.productsFailed=$o(!1),this.listOfProducts=this.store.products,this.listOfProductsToBuy=Dw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!0))),this.groupsToBuy=Dw(()=>{let o=new Map;for(let i of this.listOfProductsToBuy()){let m=i.categoryId?._id??``,k=i.categoryId?.name??`Bez kategorii`,D=o.get(m)??{id:m,name:k,products:[]};D.products.push(i),o.set(m,D)}return[...o.values()]}),this.listOfProductsBought=Dw(()=>this.sortProducts(this.listOfProducts().filter(o=>o.active===!1))),this.productsToDisplay=Dw(()=>{let o=new Map(this.listOfProductsToBuy().map(i=>[i._id,i.amountToBuy]));return(this.products()??[]).map(i=>G(q$1({},i),{amountToBuy:o.get(i._id)??0}))}),this.boughtOpen=$o(!1),this.searchTerm=$o(``),this.dialog=D(la),this.snackBar=D(Xn),this.addModalOpen=!1,D(xe$1).onDestroy(()=>this.snackBar.dismiss()),Nu(()=>{this.store.loadState()===`loading`?this.spinner.show(`main`):this.spinner.hide(`main`)})}ngOnInit(){this.store.load(this.route.snapshot.paramMap.get(`id`)??``),this.getListOfProducts()}openProductsModalFn(){this.addModalOpen=!this.addModalOpen}getListOfProducts(){this.spinner.show(`add-spinner`),this.products()||this.productService.getAllProducts().subscribe({next:t=>{this.products.set(this.sortProducts(t)),this.spinner.hide(`add-spinner`)},error:()=>{this.productsFailed.set(!0),this.spinner.hide(`add-spinner`)}})}openNewProduct(){this.dialog.open(Jn,{data:{name:this.searchTerm().trim()},width:`400px`}).afterClosed().subscribe(t=>{t&&(this.products.update(n=>this.sortProducts([...n??[],t])),this.addToList(t),this.searchTerm.set(t.name))})}addToList(t){this.store.update(n=>{let e=n.find(o=>o._id===t._id);if(e){let o=e.active?e.amountToBuy:0;return n.map(i=>i._id===t._id?G(q$1({},i),{amountToBuy:o+t.amount,active:!0}):i)}return[...n,G(q$1({},t),{amountToBuy:t.amount,active:!0})]})}removeFromList(t){this.store.update(e=>{let o=e.find(m=>m._id===t._id);if(!o?.active)return e;let i=o.amountToBuy-t.amount;return i<=0?e.filter(m=>m._id!==t._id):e.map(m=>m._id===t._id?G(q$1({},m),{amountToBuy:i}):m)}),!this.listOfProducts().some(e=>e._id===t._id)&&!this.addModalOpen&&this.offerUndo(t,`usunięte`)}alreadyBought(t){this.store.update(n=>n.map(e=>e._id===t._id?G(q$1({},e),{active:!e.active}):e)),t.active&&this.offerUndo(t,`kupione`)}clearBought(){B(this.dialog,{heading:`Czyszczenie kupionych`,question:`Czy na pewno chcesz usunąć z listy kupione produkty?`,name:`Kupione (${this.listOfProductsBought().length})`,action:()=>(this.store.update(t=>t.filter(n=>n.active)),qh(!0))}).subscribe(()=>this.boughtOpen.set(!1))}offerUndo(t,n){this.snackBar.open(`${t.name} \u2013 ${n}`,`Cofnij`,{duration:5e3,panelClass:`undo_bar`}).onAction().subscribe(()=>this.store.update(e=>[...e.filter(o=>o._id!==t._id),t]))}sortProducts(t){return[...t].sort(ne)}static{this.ɵfac=function(n){return new(n||a)(Mr(F),Mr(Te$1),Mr(pe$1))}}static{this.ɵcmp=LI({type:a,selectors:[[`app-edit-list`]],features:[uw([Rt])],decls:15,vars:12,consts:[[`guard`,``],[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`main`],[`type`,`ball-grid-pulse`,`size`,`medium`,`name`,`add-spinner`],[3,`searchTermChange`,`searchTerm`,`showSearch`],[`type`,`button`,`aria-label`,`Zablokuj dotyk`],[1,`add_btn`,3,`click`],[`lucideCirclePlus`,``,`size`,`30`,1,`add_icon`],[3,`save`,`status`,`unsaved`],[3,`enabled`],[1,`table_container`,`fixed_header`],[3,`belowHeader`],[`type`,`button`,`aria-label`,`Zablokuj dotyk`,3,`click`],[`lucideLock`,``,`size`,`30`],[1,`alert`,`alert-danger`],[1,`progress`],[1,`progress_track`],[1,`progress_bar`],[1,`category_name`],[3,`product`,`showPlus`],[3,`nameClick`,`product`,`showPlus`],[`type`,`button`,`aria-label`,`Odejmij`,1,`table_column`,`remove_product`,3,`click`],[`lucideCircleMinus`,``,`size`,`30`],[`type`,`button`,`aria-label`,`Kupione`,1,`table_column`,`already_bought`,3,`click`],[`lucideCircleCheck`,``,`size`,`30`],[1,`bought_header`],[`type`,`button`,1,`bought_toggle`,3,`click`],[`type`,`button`,1,`btn`,3,`click`],[3,`product`,`bought`],[`type`,`button`,`aria-label`,`Przywróć do kupienia`,1,`table_column`,`already_bought`,`bought`,3,`click`],[1,`new_product`],[`type`,`button`,1,`btn`,`btn--accept`,3,`click`],[3,`product`],[3,`nameClick`,`product`],[`type`,`button`,`aria-label`,`Odejmij`,1,`table_column`,`remove_product`,3,`click`,`disabled`]],template:function(n,e){if(n&1){let o=mD();Fp(0,`ngx-spinner`,1),sD(1,Le,1,0,`ngx-spinner`,2),bi(2,`app-table-header`,3),ah(`searchTermChange`,function(m){return ru(o),rw(e.searchTerm,m)||(e.searchTerm=m),ou(m)}),sD(3,Fe,2,0,`button`,4),bi(4,`button`,5),$p(`click`,function(){return e.openProductsModalFn()}),sD(5,je,1,0,`svg`,6),sD(6,Ve,2,0,`span`),Oc(),bi(7,`app-save-status`,7),$p(`save`,function(){return e.store.saveNow()}),Oc()(),Fp(8,`app-screen-guard`,8,0),sD(10,Ue,3,0,`div`,9)(11,Ge,3,0,`div`,9),sD(12,Ke,6,2,`div`,9),sD(13,ta,9,4,`div`,9)(14,na,1,1,`app-load-error`,10)}n&2&&(tE(),cD(e.addModalOpen?1:-1),tE(),sh(`searchTerm`,e.searchTerm),Pp(`showSearch`,e.addModalOpen),tE(),cD(e.addModalOpen?-1:3),tE(2),cD(e.addModalOpen?-1:5),tE(),cD(e.addModalOpen?6:-1),tE(),Pp(`status`,e.store.saveStatus())(`unsaved`,e.store.hasUnsavedChanges()),tE(),Pp(`enabled`,!e.addModalOpen),tE(2),cD(e.store.loadState()===`failed`?10:e.store.loadState()===`deleted`?11:-1),tE(2),cD(e.addModalOpen?-1:12),tE(),cD(e.products()&&e.addModalOpen?13:e.productsFailed()&&e.addModalOpen?14:-1))},dependencies:[Oe$1,Ne$1,ae,A$1,te,f,Te$2,Fe$1,Ee$1,De$1,ie,F$1],styles:[`.category_name[_ngcontent-%COMP%]{margin:0;padding:15px 10px 5px;color:#a9a9a9;font-size:14px;text-align:start}.add_icon[_ngcontent-%COMP%]{color:var(--%NS%accept-color)}.already_bought[_ngcontent-%COMP%]{background:none;color:var(--%NS%fonts-color)}.bought[_ngcontent-%COMP%]{background:#000;color:#fff}.progress[_ngcontent-%COMP%], .new_product[_ngcontent-%COMP%]{position:sticky;top:67px;z-index:2;background:var(--%NS%bg-color)}.progress[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:5px 10px;font-size:14px;white-space:nowrap}.progress_track[_ngcontent-%COMP%]{flex:1;height:8px;overflow:hidden;border-radius:4px;background:var(--%NS%bg-color-lighter)}.progress_bar[_ngcontent-%COMP%]{height:100%;background:var(--%NS%accept-color);transition:width .3s}.bought_header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-top:25px;padding:5px 10px 5px 0;border-top:1px solid var(--%NS%fonts-color)}.bought_toggle[_ngcontent-%COMP%]{flex:1;padding:15px 10px;border:none;background:none;color:var(--%NS%fonts-color);font:inherit;text-align:start;cursor:pointer}.new_product[_ngcontent-%COMP%]{padding-bottom:10px}.new_product[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%}.table_column.remove_product[_ngcontent-%COMP%]{background-color:var(--%NS%decline-color);color:var(--%NS%fonts-color);border-top:1px solid rgba(255,255,255,.1607843137)}.table_column.remove_product[_ngcontent-%COMP%]:disabled{background-color:transparent;cursor:default}.table_column.remove_product[_ngcontent-%COMP%]:disabled   svg[_ngcontent-%COMP%]{opacity:.25}`]})}}return a})();export{ei as EditListComponent};