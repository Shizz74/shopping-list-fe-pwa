import{$n as qp,$t as cD,Bt as Yp,C as G,E as HE,Ft as Wp,Gn as pD,H as Lc,Ht as _D,In as mh,K as Lp,Kt as _u,Lt as XF,M as ID,N as If,O as He,On as kI,Or as z,P as Ir,Rt as YD,Un as nu,Vn as nh,Xn as qF,Xt as bD,Yn as q,_r as wD,a as A,b as Fa,bn as iD,c as Bo,ct as Pp,d as CD,en as de,ft as Qt,g as D,gt as Rl,hn as go,in as e0,jn as kp,l as Bp,mn as gh,mt as Rc,pt as RI,q as MD,qt as aD,rr as ru,sr as sw,t as $E,tr as rD,w as GF,wn as iw,y as FI,yr as wi,z as Jv,zt as YF}from"./chunk-CzPld8Yt.js";import{t as F}from"./chunk-BJImS9NK.js";import{E as wt$1,S as ra,a as M,b as pt$1,f as ft$1,h as ka,l as Z,m as hi,n as Bn,p as he,r as E,s as St$1,u as b,v as mt$1,w as ve}from"./chunk-BRSBGP_R.js";import{_ as wn,c as On,d as Tn,f as Xt,g as qe,h as ft$2,i as Jt,l as Rn,m as ce,n as Fn,o as Mn,p as at,r as H,t as En}from"./chunk-C17-wuwf.js";import{n as R,t as O}from"./chunk-BGzrg_Wq.js";var le=(()=>{class i{_listeners=[];notify(e,t){for(let r of this._listeners)r(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(t){return new(t||i)};static ɵprov=Qt({token:i,factory:i.ɵfac})}return i})();var ct=(()=>{class i{labelPosition=`after`;static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){return RI({type:i,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(r,o){r&2&&Yp(`mdc-form-field--align-end`,o.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,o){r&1&&(wD(),bD(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return i})();var st=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=RI({type:i,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(t,r){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return i})();var h=(function(i){return i[i.FADING_IN=0]=`FADING_IN`,i[i.VISIBLE=1]=`VISIBLE`,i[i.FADING_OUT=2]=`FADING_OUT`,i[i.HIDDEN=3]=`HIDDEN`,i})(h||{});var me=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=h.HIDDEN;constructor(a,e,t,r=!1){this._renderer=a,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}};var lt=hi({passive:!0,capture:!0});var ue=class{_events=new Map;addHandler(a,e,t,r){let o=this._events.get(e);if(o){let s=o.get(t);s?s.add(r):o.set(t,new Set([r]))}else this._events.set(e,new Map([[t,new Set([r])]])),a.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,lt)})}removeHandler(a,e,t){let r=this._events.get(a);if(!r)return;let o=r.get(e);o&&(o.delete(t),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(a),document.removeEventListener(a,this._delegateEventHandler,lt)))}_delegateEventHandler=a=>{let e=E(a);e&&this._events.get(a.type)?.forEach((t,r)=>{(r===e||r.contains(e))&&t.forEach(o=>o.handleEvent(a))})}};var mt={enterDuration:225,exitDuration:150};var kt=800;var ut=hi({passive:!0,capture:!0});var pt=[`mousedown`,`touchstart`];var bt=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var St=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=RI({type:i,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(t,r){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return i})();var pe=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new ue;constructor(a,e,t,r,o){this._target=a,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=he(t)),o&&o.get(Z).load(St)}fadeInRipple(a,e,t={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=q(q({},mt),t.animation);t.centered&&(a=r.left+r.width/2,e=r.top+r.height/2);let s=t.radius||It(a,e,r),n=a-r.left,y=e-r.top,C=o.enterDuration,p=document.createElement(`div`);p.classList.add(`mat-ripple-element`),p.style.left=`${n-s}px`,p.style.top=`${y-s}px`,p.style.height=`${s*2}px`,p.style.width=`${s*2}px`,t.color!=null&&(p.style.backgroundColor=t.color),p.style.transitionDuration=`${C}ms`,this._containerElement.appendChild(p);let _e=window.getComputedStyle(p),yt=_e.transitionProperty,he=_e.transitionDuration,J=yt===`none`||he===`0s`||he===`0s, 0s`||r.width===0&&r.height===0,k=new me(this,p,t,J);p.style.transform=`scale3d(1, 1, 1)`,k.state=h.FADING_IN,t.persistent||(this._mostRecentTransientRipple=k);let w=null;return!J&&(C||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let fe=()=>{w&&(w.fallbackTimer=null),clearTimeout(ge),this._finishRippleTransition(k)},K=()=>this._destroyRipple(k),ge=setTimeout(K,C+100);p.addEventListener(`transitionend`,fe),p.addEventListener(`transitioncancel`,K),w={onTransitionEnd:fe,onTransitionCancel:K,fallbackTimer:ge}}),this._activeRipples.set(k,w),(J||!C)&&this._finishRippleTransition(k),k}fadeOutRipple(a){if(a.state===h.FADING_OUT||a.state===h.HIDDEN)return;let e=a.element,t=q(q({},mt),a.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity=`0`,a.state=h.FADING_OUT,(a._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(a)}fadeOutAll(){this._getActiveRipples().forEach(a=>a.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(a=>{a.config.persistent||a.fadeOut()})}setupTriggerEvents(a){let e=he(a);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,pt.forEach(t=>{i._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(a){a.type===`mousedown`?this._onMousedown(a):a.type===`touchstart`?this._onTouchStart(a):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{bt.forEach(e=>{this._triggerElement.addEventListener(e,this,ut)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(a){a.state===h.FADING_IN?this._startFadeOutTransition(a):a.state===h.FADING_OUT&&this._destroyRipple(a)}_startFadeOutTransition(a){let e=a===this._mostRecentTransientRipple,{persistent:t}=a.config;a.state=h.VISIBLE,!t&&(!e||!this._isPointerDown)&&a.fadeOut()}_destroyRipple(a){let e=this._activeRipples.get(a)??null;this._activeRipples.delete(a),this._activeRipples.size||(this._containerRect=null),a===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),a.state=h.HIDDEN,e!==null&&(a.element.removeEventListener(`transitionend`,e.onTransitionEnd),a.element.removeEventListener(`transitioncancel`,e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),a.element.remove()}_onMousedown(a){let e=pt$1(a),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+kt;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(a.clientX,a.clientY,this._target.rippleConfig))}_onTouchStart(a){if(!this._target.rippleDisabled&&!ft$1(a)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=a.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(a=>{let e=a.state===h.VISIBLE||a.config.terminateOnPointerUp&&a.state===h.FADING_IN;!a.config.persistent&&e&&a.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let a=this._triggerElement;a&&(pt.forEach(e=>i._eventManager.removeHandler(e,a,this)),this._pointerUpEventsRegistered&&(bt.forEach(e=>a.removeEventListener(e,this,ut)),this._pointerUpEventsRegistered=!1))}};function It(i,a,e){let t=Math.max(Math.abs(i-e.left),Math.abs(i-e.right)),r=Math.max(Math.abs(a-e.top),Math.abs(a-e.bottom));return Math.sqrt(t*t+r*r)}var Ct=new A(`mat-ripple-global-options`);var _t=(()=>{class i{_elementRef=D(Ir);_animationsDisabled=wt$1();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=D(z),t=D(b),r=D(Ct,{optional:!0}),o=D(de);this._globalOptions=r||{},this._rippleRenderer=new pe(this,e,this._elementRef,t,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:q(q(q({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,r){return typeof e==`number`?this._rippleRenderer.fadeInRipple(e,t,q(q({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,q(q({},this.rippleConfig),e))}static ɵfac=function(t){return new(t||i)};static ɵdir=FI({type:i,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(t,r){t&2&&Yp(`mat-ripple-unbounded`,r.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return i})();var ht=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=kI({type:i});static ɵinj=Rl({imports:[Bn]})}return i})();var W=class{source;value;constructor(a,e){this.source=a,this.value=e}};var Rt={provide:H,useExisting:go(()=>be),multi:!0};var ft=new A(`MatRadioGroup`);var Dt=new A(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var be=(()=>{class i{_changeDetector=D(YF);_value=null;_name=D(M).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new He;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new W(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||i)};static ɵdir=FI({type:i,selectors:[[`mat-radio-group`]],contentQueries:function(t,r,o){if(t&1&&Wp(o,X,5),t&2){let s;CD(s=_D())&&(r._radios=s)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,XF],required:[2,`required`,`required`,XF],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,XF]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[iw([Rt,{provide:ft,useExisting:i}])]})}return i})();var X=(()=>{class i{_elementRef=D(Ir);_changeDetector=D(YF);_focusMonitor=D(mt$1);_radioDispatcher=D(le);_defaultOptions=D(Dt,{optional:!0});_ngZone=D(z);_renderer=D(Fa);_uniqueId=D(M).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new He;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=wt$1();_injector=D(de);constructor(){D(Z).load(st);let e=D(ft,{optional:!0}),t=D(new mh(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=e0(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new W(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let r=this._inputElement?.nativeElement;r&&(r.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,If(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===r&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===r&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return RI({type:i,selectors:[[`mat-radio-button`]],viewQuery:function(s,n){if(s&1&&qp(e,5)(t,7,Ir),s&2){let y;CD(y=_D())&&(n._inputElement=y.first),CD(y=_D())&&(n._rippleTrigger=y.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(s,n){s&1&&Bp(`focus`,function(){return n._inputElement.nativeElement.focus()}),s&2&&(kp(`id`,n.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),Yp(`mat-primary`,n.color===`primary`)(`mat-accent`,n.color===`accent`)(`mat-warn`,n.color===`warn`)(`mat-mdc-radio-checked`,n.checked)(`mat-mdc-radio-disabled`,n.disabled)(`mat-mdc-radio-disabled-interactive`,n.disabledInteractive)(`_mat-animation-noopable`,n._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,XF],tabIndex:[2,`tabIndex`,`tabIndex`,o=>o==null?0:e0(o)],checked:[2,`checked`,`checked`,XF],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,XF],required:[2,`required`,`required`,XF],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,XF]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(s,n){s&1&&(wD(),wi(0,`label`,2,0)(2,`span`,3),Pp(3,`span`,4),wi(4,`input`,5,1),Bp(`change`,function(C){return n._onInputInteraction(C)}),Rc(),wi(6,`span`,6),Pp(7,`span`,7)(8,`span`,8),Rc(),wi(9,`span`,9),Pp(10,`span`,10),Rc()(),wi(11,`span`,11),bD(12),Rc()()),s&2&&(Lp(`labelPosition`,n.labelPosition)(`for`,n.inputId),Jv(2),Yp(`mdc-radio--disabled`,n.disabled),Jv(2),Lp(`id`,n.inputId)(`checked`,n.checked)(`disabled`,n.disabled&&!n.disabledInteractive)(`required`,n.required),kp(`name`,n.name)(`value`,n.value)(`aria-label`,n.ariaLabel)(`aria-labelledby`,n.ariaLabelledby)(`aria-describedby`,n.ariaDescribedby)(`aria-disabled`,n.disabled&&n.disabledInteractive?`true`:null),Jv(5),Lp(`matRippleTrigger`,n._rippleTrigger.nativeElement)(`matRippleDisabled`,n._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[_t,ct],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return i})();var gt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=kI({type:i});static ɵinj=Rl({imports:[ht,X,Bn]})}return i})();function Nt(i,a){if(i&1&&(wi(0,`div`,2),YD(1),Rc()),i&2){let e=ID();Jv(),nh(e.error())}}var vt=(()=>{class i{constructor(){this.categoryService=D(F),this.dialogRef=D(ve),this.saving=Bo(!1),this.error=Bo(``)}save(e){this.saving.set(!0),this.error.set(``),this.categoryService.saveCategory(e).subscribe({next:t=>this.dialogRef.close(t),error:t=>{this.saving.set(!1),this.error.set(R(t))}})}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=RI({type:i,selectors:[[`app-category-dialog`]],decls:4,vars:3,consts:[[`modal`,``],[`heading`,`Nowa kategoria`,3,`busy`],[`role`,`alert`,1,`alert`,`alert-danger`],[`submitLabel`,`Dodaj`,`cancelLabel`,`Anuluj`,3,`submitted`,`cancelled`,`saving`]],template:function(t,r){if(t&1){let o=pD();wi(0,`app-modal`,1,0),rD(2,Nt,2,1,`div`,2),wi(3,`app-category-form`,3),Bp(`submitted`,function(n){return r.save(n)})(`cancelled`,function(){nu(o);let n=MD(1);return ru(n.close())}),Rc()()}t&2&&(Lp(`busy`,r.saving()),Jv(2),iD(r.error()?2:-1),Jv(),Lp(`saving`,r.saving()))},dependencies:[ka,O],encapsulation:2})}}return i})();var xt=()=>[];var Mt=(i,a)=>a._id;function wt(i,a){if(i&1&&(wi(0,`option`,7),YD(1),Rc()),i&2){let e=a.$implicit;Lp(`value`,e._id),Jv(),nh(e.name)}}var Ui=(()=>{class i{constructor(){this.value=GF(),this.submitLabel=GF(`Zapisz`),this.cancelLabel=GF(`Wróć bez zapisywania`),this.saving=GF(!1),this.submitted=qF(),this.cancelled=qF(),this.dialog=D(ra),this.categoryService=D(F),this.categories=Bo(this.categoryService.storedCategories()),this.categoriesCurrent=!1,this.form=D(Rn).group({name:[``,[ce.required,ce.pattern(/\S/)]],categoryId:[``,ce.required],unit:[`sztuk`,ce.required]}),this.categoryService.fetchCategories().pipe(St$1()).subscribe({next:e=>{this.categories.set(e),this.categoriesCurrent=!0,this.dropDeletedCategory()},error:()=>{}}),_u(()=>{let{name:e,categoryId:t,unit:r}=this.value()??{};this.form.reset({name:e??``,categoryId:t??``,unit:r??`sztuk`}),gh(()=>this.dropDeletedCategory())})}dropDeletedCategory(){if(!this.categoriesCurrent)return;let e=this.categories(),{categoryId:t}=this.form.controls;e&&!e.some(({_id:r})=>r===t.value)&&t.setValue(``)}submit(){if(this.form.invalid||this.saving())return;let e=this.form.getRawValue();this.submitted.emit(G(q({},e),{name:e.name.trim()}))}openNewCategory(){this.dialog.open(vt,{width:`400px`}).afterClosed().subscribe(e=>{e&&(this.categories.update(t=>[...t??[],e]),this.form.controls.categoryId.setValue(e._id))})}reset(){this.form.reset()}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=RI({type:i,selectors:[[`app-product-form`]],inputs:{value:[1,`value`],submitLabel:[1,`submitLabel`],cancelLabel:[1,`cancelLabel`],saving:[1,`saving`]},outputs:{submitted:`submitted`,cancelled:`cancelled`},decls:28,vars:5,consts:[[3,`ngSubmit`,`formGroup`],[1,`form-group`],[`for`,`product-name`],[`type`,`text`,`id`,`product-name`,`placeholder`,`Wpisz nazwę`,`formControlName`,`name`,`cdkFocusInitial`,``,`required`,``],[`for`,`product-category`],[`id`,`product-category`,`formControlName`,`categoryId`,`required`,``],[`value`,``,`disabled`,``],[3,`value`],[`type`,`button`,1,`btn`,`new_category`,3,`click`],[`aria-label`,`Jednostka`,`formControlName`,`unit`],[`value`,`sztuk`],[`value`,`gram`],[`value`,`kilogramów`],[1,`button-section`],[`type`,`button`,1,`btn`,`btn--decline`,3,`click`],[`type`,`submit`,1,`btn`,`btn--accept`,3,`disabled`]],template:function(t,r){t&1&&(wi(0,`form`,0),Bp(`ngSubmit`,function(){return r.submit()}),wi(1,`div`,1)(2,`label`,2),YD(3,`Nazwa`),Rc(),wi(4,`input`,3),HE(),Rc()(),wi(5,`div`,1)(6,`label`,4),YD(7,`Kategoria`),Rc(),wi(8,`select`,5),HE(),wi(9,`option`,6),YD(10,`Wybierz kategorię`),Rc(),aD(11,wt,2,2,`option`,7,Mt),Rc(),wi(13,`button`,8),Bp(`click`,function(){return r.openNewCategory()}),YD(14,` + Nowa kategoria `),Rc()(),wi(15,`div`,1)(16,`mat-radio-group`,9),HE(),wi(17,`mat-radio-button`,10),YD(18,`szt`),Rc(),wi(19,`mat-radio-button`,11),YD(20,`g`),Rc(),wi(21,`mat-radio-button`,12),YD(22,`kg`),Rc()()(),wi(23,`div`,13)(24,`button`,14),Bp(`click`,function(){return r.cancelled.emit()}),YD(25),Rc(),wi(26,`button`,15),YD(27),Rc()()()),t&2&&(Lp(`formGroup`,r.form),Jv(4),$E(),Jv(4),$E(),Jv(3),cD(r.categories()??sw(4,xt)),Jv(5),$E(),Jv(9),Lc(` `,r.cancelLabel(),` `),Jv(),Lp(`disabled`,r.form.invalid||r.saving()),Jv(),Lc(` `,r.submitLabel(),` `))},dependencies:[Tn,Fn,On,wn,qe,ft$2,Mn,En,at,Xt,Jt,gt,be,X],styles:[`.new_category[_ngcontent-%COMP%]{margin-top:10px}`]})}}return i})();export{st as a,pe as i,Ui as n,mt as r,Ct as t};