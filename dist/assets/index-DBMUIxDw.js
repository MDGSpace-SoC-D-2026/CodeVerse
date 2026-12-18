(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function i0(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var cd={exports:{}},la={},ud={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function Dv(){if(Am)return vt;Am=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.iterator;function x(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,M={};function y(z,ie,Oe){this.props=z,this.context=ie,this.refs=M,this.updater=Oe||S}y.prototype.isReactComponent={},y.prototype.setState=function(z,ie){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ie,"setState")},y.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function m(){}m.prototype=y.prototype;function D(z,ie,Oe){this.props=z,this.context=ie,this.refs=M,this.updater=Oe||S}var L=D.prototype=new m;L.constructor=D,w(L,y.prototype),L.isPureReactComponent=!0;var A=Array.isArray,N=Object.prototype.hasOwnProperty,k={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function H(z,ie,Oe){var te,me={},Ce=null,we=null;if(ie!=null)for(te in ie.ref!==void 0&&(we=ie.ref),ie.key!==void 0&&(Ce=""+ie.key),ie)N.call(ie,te)&&!U.hasOwnProperty(te)&&(me[te]=ie[te]);var Re=arguments.length-2;if(Re===1)me.children=Oe;else if(1<Re){for(var Pe=Array(Re),Qe=0;Qe<Re;Qe++)Pe[Qe]=arguments[Qe+2];me.children=Pe}if(z&&z.defaultProps)for(te in Re=z.defaultProps,Re)me[te]===void 0&&(me[te]=Re[te]);return{$$typeof:s,type:z,key:Ce,ref:we,props:me,_owner:k.current}}function P(z,ie){return{$$typeof:s,type:z.type,key:ie,ref:z.ref,props:z.props,_owner:z._owner}}function C(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function O(z){var ie={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Oe){return ie[Oe]})}var Z=/\/+/g;function $(z,ie){return typeof z=="object"&&z!==null&&z.key!=null?O(""+z.key):ie.toString(36)}function ae(z,ie,Oe,te,me){var Ce=typeof z;(Ce==="undefined"||Ce==="boolean")&&(z=null);var we=!1;if(z===null)we=!0;else switch(Ce){case"string":case"number":we=!0;break;case"object":switch(z.$$typeof){case s:case e:we=!0}}if(we)return we=z,me=me(we),z=te===""?"."+$(we,0):te,A(me)?(Oe="",z!=null&&(Oe=z.replace(Z,"$&/")+"/"),ae(me,ie,Oe,"",function(Qe){return Qe})):me!=null&&(C(me)&&(me=P(me,Oe+(!me.key||we&&we.key===me.key?"":(""+me.key).replace(Z,"$&/")+"/")+z)),ie.push(me)),1;if(we=0,te=te===""?".":te+":",A(z))for(var Re=0;Re<z.length;Re++){Ce=z[Re];var Pe=te+$(Ce,Re);we+=ae(Ce,ie,Oe,Pe,me)}else if(Pe=x(z),typeof Pe=="function")for(z=Pe.call(z),Re=0;!(Ce=z.next()).done;)Ce=Ce.value,Pe=te+$(Ce,Re++),we+=ae(Ce,ie,Oe,Pe,me);else if(Ce==="object")throw ie=String(z),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return we}function de(z,ie,Oe){if(z==null)return z;var te=[],me=0;return ae(z,te,"","",function(Ce){return ie.call(Oe,Ce,me++)}),te}function oe(z){if(z._status===-1){var ie=z._result;ie=ie(),ie.then(function(Oe){(z._status===0||z._status===-1)&&(z._status=1,z._result=Oe)},function(Oe){(z._status===0||z._status===-1)&&(z._status=2,z._result=Oe)}),z._status===-1&&(z._status=0,z._result=ie)}if(z._status===1)return z._result.default;throw z._result}var le={current:null},V={transition:null},he={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:V,ReactCurrentOwner:k};function ce(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:de,forEach:function(z,ie,Oe){de(z,function(){ie.apply(this,arguments)},Oe)},count:function(z){var ie=0;return de(z,function(){ie++}),ie},toArray:function(z){return de(z,function(ie){return ie})||[]},only:function(z){if(!C(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},vt.Component=y,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=D,vt.StrictMode=r,vt.Suspense=f,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,vt.act=ce,vt.cloneElement=function(z,ie,Oe){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var te=w({},z.props),me=z.key,Ce=z.ref,we=z._owner;if(ie!=null){if(ie.ref!==void 0&&(Ce=ie.ref,we=k.current),ie.key!==void 0&&(me=""+ie.key),z.type&&z.type.defaultProps)var Re=z.type.defaultProps;for(Pe in ie)N.call(ie,Pe)&&!U.hasOwnProperty(Pe)&&(te[Pe]=ie[Pe]===void 0&&Re!==void 0?Re[Pe]:ie[Pe])}var Pe=arguments.length-2;if(Pe===1)te.children=Oe;else if(1<Pe){Re=Array(Pe);for(var Qe=0;Qe<Pe;Qe++)Re[Qe]=arguments[Qe+2];te.children=Re}return{$$typeof:s,type:z.type,key:me,ref:Ce,props:te,_owner:we}},vt.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},vt.createElement=H,vt.createFactory=function(z){var ie=H.bind(null,z);return ie.type=z,ie},vt.createRef=function(){return{current:null}},vt.forwardRef=function(z){return{$$typeof:d,render:z}},vt.isValidElement=C,vt.lazy=function(z){return{$$typeof:_,_payload:{_status:-1,_result:z},_init:oe}},vt.memo=function(z,ie){return{$$typeof:p,type:z,compare:ie===void 0?null:ie}},vt.startTransition=function(z){var ie=V.transition;V.transition={};try{z()}finally{V.transition=ie}},vt.unstable_act=ce,vt.useCallback=function(z,ie){return le.current.useCallback(z,ie)},vt.useContext=function(z){return le.current.useContext(z)},vt.useDebugValue=function(){},vt.useDeferredValue=function(z){return le.current.useDeferredValue(z)},vt.useEffect=function(z,ie){return le.current.useEffect(z,ie)},vt.useId=function(){return le.current.useId()},vt.useImperativeHandle=function(z,ie,Oe){return le.current.useImperativeHandle(z,ie,Oe)},vt.useInsertionEffect=function(z,ie){return le.current.useInsertionEffect(z,ie)},vt.useLayoutEffect=function(z,ie){return le.current.useLayoutEffect(z,ie)},vt.useMemo=function(z,ie){return le.current.useMemo(z,ie)},vt.useReducer=function(z,ie,Oe){return le.current.useReducer(z,ie,Oe)},vt.useRef=function(z){return le.current.useRef(z)},vt.useState=function(z){return le.current.useState(z)},vt.useSyncExternalStore=function(z,ie,Oe){return le.current.useSyncExternalStore(z,ie,Oe)},vt.useTransition=function(){return le.current.useTransition()},vt.version="18.3.1",vt}var Rm;function Hh(){return Rm||(Rm=1,ud.exports=Dv()),ud.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function Iv(){if(Pm)return la;Pm=1;var s=Hh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var _,v={},x=null,S=null;p!==void 0&&(x=""+p),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(S=f.ref);for(_ in f)r.call(f,_)&&!l.hasOwnProperty(_)&&(v[_]=f[_]);if(d&&d.defaultProps)for(_ in f=d.defaultProps,f)v[_]===void 0&&(v[_]=f[_]);return{$$typeof:e,type:d,key:x,ref:S,props:v,_owner:o.current}}return la.Fragment=t,la.jsx=u,la.jsxs=u,la}var Lm;function Nv(){return Lm||(Lm=1,cd.exports=Iv()),cd.exports}var E=Nv(),it=Hh();const Uv=i0(it);var Il={},dd={exports:{}},qn={},hd={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function kv(){return Dm||(Dm=1,(function(s){function e(V,he){var ce=V.length;V.push(he);e:for(;0<ce;){var z=ce-1>>>1,ie=V[z];if(0<o(ie,he))V[z]=he,V[ce]=ie,ce=z;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var he=V[0],ce=V.pop();if(ce!==he){V[0]=ce;e:for(var z=0,ie=V.length,Oe=ie>>>1;z<Oe;){var te=2*(z+1)-1,me=V[te],Ce=te+1,we=V[Ce];if(0>o(me,ce))Ce<ie&&0>o(we,me)?(V[z]=we,V[Ce]=ce,z=Ce):(V[z]=me,V[te]=ce,z=te);else if(Ce<ie&&0>o(we,ce))V[z]=we,V[Ce]=ce,z=Ce;else break e}}return he}function o(V,he){var ce=V.sortIndex-he.sortIndex;return ce!==0?ce:V.id-he.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],_=1,v=null,x=3,S=!1,w=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(V){for(var he=t(p);he!==null;){if(he.callback===null)r(p);else if(he.startTime<=V)r(p),he.sortIndex=he.expirationTime,e(f,he);else break;he=t(p)}}function A(V){if(M=!1,L(V),!w)if(t(f)!==null)w=!0,oe(N);else{var he=t(p);he!==null&&le(A,he.startTime-V)}}function N(V,he){w=!1,M&&(M=!1,m(H),H=-1),S=!0;var ce=x;try{for(L(he),v=t(f);v!==null&&(!(v.expirationTime>he)||V&&!O());){var z=v.callback;if(typeof z=="function"){v.callback=null,x=v.priorityLevel;var ie=z(v.expirationTime<=he);he=s.unstable_now(),typeof ie=="function"?v.callback=ie:v===t(f)&&r(f),L(he)}else r(f);v=t(f)}if(v!==null)var Oe=!0;else{var te=t(p);te!==null&&le(A,te.startTime-he),Oe=!1}return Oe}finally{v=null,x=ce,S=!1}}var k=!1,U=null,H=-1,P=5,C=-1;function O(){return!(s.unstable_now()-C<P)}function Z(){if(U!==null){var V=s.unstable_now();C=V;var he=!0;try{he=U(!0,V)}finally{he?$():(k=!1,U=null)}}else k=!1}var $;if(typeof D=="function")$=function(){D(Z)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,de=ae.port2;ae.port1.onmessage=Z,$=function(){de.postMessage(null)}}else $=function(){y(Z,0)};function oe(V){U=V,k||(k=!0,$())}function le(V,he){H=y(function(){V(s.unstable_now())},he)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){w||S||(w=!0,oe(N))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(V){switch(x){case 1:case 2:case 3:var he=3;break;default:he=x}var ce=x;x=he;try{return V()}finally{x=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,he){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var ce=x;x=V;try{return he()}finally{x=ce}},s.unstable_scheduleCallback=function(V,he,ce){var z=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?z+ce:z):ce=z,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=ce+ie,V={id:_++,callback:he,priorityLevel:V,startTime:ce,expirationTime:ie,sortIndex:-1},ce>z?(V.sortIndex=ce,e(p,V),t(f)===null&&V===t(p)&&(M?(m(H),H=-1):M=!0,le(A,ce-z))):(V.sortIndex=ie,e(f,V),w||S||(w=!0,oe(N))),V},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(V){var he=x;return function(){var ce=x;x=he;try{return V.apply(this,arguments)}finally{x=ce}}}})(fd)),fd}var Im;function Fv(){return Im||(Im=1,hd.exports=kv()),hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function Ov(){if(Nm)return qn;Nm=1;var s=Hh(),e=Fv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},v={};function x(n){return f.call(v,n)?!0:f.call(_,n)?!1:p.test(n)?v[n]=!0:(_[n]=!0,!1)}function S(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||S(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(n,i,a,c,h,g,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=g,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new M(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,D);y[i]=new M(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,D);y[i]=new M(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,D);y[i]=new M(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,a,c){var h=y.hasOwnProperty(i)?y[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,h,c)&&(a=null),c||h===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,c=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),k=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),O=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),V=Symbol.iterator;function he(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,z;function ie(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Oe=!1;function te(n,i){if(!n||Oe)return"";Oe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(n,[],i)}else{try{i.call()}catch(se){c=se}n.call(i.prototype)}else{try{throw Error()}catch(se){c=se}n()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var h=se.stack.split(`
`),g=c.stack.split(`
`),T=h.length-1,F=g.length-1;1<=T&&0<=F&&h[T]!==g[F];)F--;for(;1<=T&&0<=F;T--,F--)if(h[T]!==g[F]){if(T!==1||F!==1)do if(T--,F--,0>F||h[T]!==g[F]){var G=`
`+h[T].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=T&&0<=F);break}}}finally{Oe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function me(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=te(n.type,!1),n;case 11:return n=te(n.type.render,!1),n;case 1:return n=te(n.type,!0),n;default:return""}}function Ce(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case k:return"Portal";case P:return"Profiler";case H:return"StrictMode";case $:return"Suspense";case ae:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case O:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:Ce(n.type)||"Memo";case oe:i=n._payload,n=n._init;try{return Ce(n(i))}catch{}}return null}function we(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ce(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Pe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(n){var i=Pe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,g.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=Qe(n))}function ht(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Pe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ut(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function W(n,i){var a=i.checked;return ce({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Bt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Re(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ft(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function gt(n,i){ft(n,i);var a=Re(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Lt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Lt(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ze(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Lt(n,i,a){(i!=="number"||Ut(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ye=Array.isArray;function I(n,i,a,c){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Re(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function b(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ye(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Re(a)}}function ve(n,i){var a=Re(i.value),c=Re(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ye(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function He(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var B,fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(B=B||document.createElement("div"),B.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=B.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function De(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var _e={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xe=["Webkit","ms","Moz","O"];Object.keys(_e).forEach(function(n){xe.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),_e[i]=_e[n]})});function Ve(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||_e.hasOwnProperty(n)&&_e[n]?(""+i).trim():i+"px"}function et(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,h=Ve(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,h):n[a]=h}}var Ue=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ct(n,i){if(i){if(Ue[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function rt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,ue=null,ge=null;function Fe(n){if(n=$o(n)){if(typeof Le!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ya(i),Le(n.stateNode,n.type,i))}}function ke(n){ue?ge?ge.push(n):ge=[n]:ue=n}function dt(){if(ue){var n=ue,i=ge;if(ge=ue=null,Fe(n),i)for(n=0;n<i.length;n++)Fe(i[n])}}function Vt(n,i){return n(i)}function rn(){}var Tt=!1;function Gn(n,i,a){if(Tt)return n(i,a);Tt=!0;try{return Vt(n,i,a)}finally{Tt=!1,(ue!==null||ge!==null)&&(rn(),dt())}}function kn(n,i){var a=n.stateNode;if(a===null)return null;var c=Ya(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ms=!1;if(d)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{Ms=!1}function Bi(n,i,a,c,h,g,T,F,G){var se=Array.prototype.slice.call(arguments,3);try{i.apply(a,se)}catch(Me){this.onError(Me)}}var Hi=!1,Wr=null,jr=!1,dr=null,Ca={onError:function(n){Hi=!0,Wr=n}};function ws(n,i,a,c,h,g,T,F,G){Hi=!1,Wr=null,Bi.apply(Ca,arguments)}function ba(n,i,a,c,h,g,T,F,G){if(ws.apply(this,arguments),Hi){if(Hi){var se=Wr;Hi=!1,Wr=null}else throw Error(t(198));jr||(jr=!0,dr=se)}}function Ri(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Aa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ra(n){if(Ri(n)!==n)throw Error(t(188))}function Dc(n){var i=n.alternate;if(!i){if(i=Ri(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(c=h.return,c!==null){a=c;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Ra(h),n;if(g===c)return Ra(h),i;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=h,c=g;else{for(var T=!1,F=h.child;F;){if(F===a){T=!0,a=h,c=g;break}if(F===c){T=!0,c=h,a=g;break}F=F.sibling}if(!T){for(F=g.child;F;){if(F===a){T=!0,a=g,c=h;break}if(F===c){T=!0,c=g,a=h;break}F=F.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Pa(n){return n=Dc(n),n!==null?La(n):null}function La(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=La(n);if(i!==null)return i;n=n.sibling}return null}var Da=e.unstable_scheduleCallback,R=e.unstable_cancelCallback,q=e.unstable_shouldYield,re=e.unstable_requestPaint,J=e.unstable_now,K=e.unstable_getCurrentPriorityLevel,be=e.unstable_ImmediatePriority,Ie=e.unstable_UserBlockingPriority,ze=e.unstable_NormalPriority,We=e.unstable_LowPriority,lt=e.unstable_IdlePriority,at=null,Xe=null;function wt(n){if(Xe&&typeof Xe.onCommitFiberRoot=="function")try{Xe.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Et,Kt=Math.log,Xt=Math.LN2;function Et(n){return n>>>=0,n===0?32:31-(Kt(n)/Xt|0)|0}var tt=64,Zt=4194304;function Mt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Cn(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,h=n.suspendedLanes,g=n.pingedLanes,T=a&268435455;if(T!==0){var F=T&~h;F!==0?c=Mt(F):(g&=T,g!==0&&(c=Mt(g)))}else T=a&~h,T!==0?c=Mt(T):g!==0&&(c=Mt(g));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,g=i&-i,h>=g||h===16&&(g&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-pt(i),h=1<<a,c|=n[a],i&=~h;return c}function hr(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Fn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,g=n.pendingLanes;0<g;){var T=31-pt(g),F=1<<T,G=h[T];G===-1?((F&a)===0||(F&c)!==0)&&(h[T]=hr(F,i)):G<=i&&(n.expiredLanes|=F),g&=~F}}function Vi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function zt(){var n=tt;return tt<<=1,(tt&4194240)===0&&(tt=64),n}function bn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function fn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-pt(i),n[i]=a}function yn(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-pt(a),g=1<<h;i[h]=0,c[h]=-1,n[h]=-1,a&=~g}}function pn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-pt(a),h=1<<c;h&i|n[c]&i&&(n[c]|=i),a&=~h}}var Ct=0;function Pi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var af,Ic,lf,cf,uf,Nc=!1,Ia=[],fr=null,pr=null,mr=null,Lo=new Map,Do=new Map,gr=[],e_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function df(n,i){switch(n){case"focusin":case"focusout":fr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":Lo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Do.delete(i.pointerId)}}function Io(n,i,a,c,h,g){return n===null||n.nativeEvent!==g?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[h]},i!==null&&(i=$o(i),i!==null&&Ic(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function t_(n,i,a,c,h){switch(i){case"focusin":return fr=Io(fr,n,i,a,c,h),!0;case"dragenter":return pr=Io(pr,n,i,a,c,h),!0;case"mouseover":return mr=Io(mr,n,i,a,c,h),!0;case"pointerover":var g=h.pointerId;return Lo.set(g,Io(Lo.get(g)||null,n,i,a,c,h)),!0;case"gotpointercapture":return g=h.pointerId,Do.set(g,Io(Do.get(g)||null,n,i,a,c,h)),!0}return!1}function hf(n){var i=Xr(n.target);if(i!==null){var a=Ri(i);if(a!==null){if(i=a.tag,i===13){if(i=Aa(a),i!==null){n.blockedOn=i,uf(n.priority,function(){lf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Na(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=kc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Dt=c,a.target.dispatchEvent(c),Dt=null}else return i=$o(a),i!==null&&Ic(i),n.blockedOn=a,!1;i.shift()}return!0}function ff(n,i,a){Na(n)&&a.delete(i)}function n_(){Nc=!1,fr!==null&&Na(fr)&&(fr=null),pr!==null&&Na(pr)&&(pr=null),mr!==null&&Na(mr)&&(mr=null),Lo.forEach(ff),Do.forEach(ff)}function No(n,i){n.blockedOn===i&&(n.blockedOn=null,Nc||(Nc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,n_)))}function Uo(n){function i(h){return No(h,n)}if(0<Ia.length){No(Ia[0],n);for(var a=1;a<Ia.length;a++){var c=Ia[a];c.blockedOn===n&&(c.blockedOn=null)}}for(fr!==null&&No(fr,n),pr!==null&&No(pr,n),mr!==null&&No(mr,n),Lo.forEach(i),Do.forEach(i),a=0;a<gr.length;a++)c=gr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<gr.length&&(a=gr[0],a.blockedOn===null);)hf(a),a.blockedOn===null&&gr.shift()}var Es=A.ReactCurrentBatchConfig,Ua=!0;function i_(n,i,a,c){var h=Ct,g=Es.transition;Es.transition=null;try{Ct=1,Uc(n,i,a,c)}finally{Ct=h,Es.transition=g}}function r_(n,i,a,c){var h=Ct,g=Es.transition;Es.transition=null;try{Ct=4,Uc(n,i,a,c)}finally{Ct=h,Es.transition=g}}function Uc(n,i,a,c){if(Ua){var h=kc(n,i,a,c);if(h===null)Jc(n,i,c,ka,a),df(n,c);else if(t_(h,n,i,a,c))c.stopPropagation();else if(df(n,c),i&4&&-1<e_.indexOf(n)){for(;h!==null;){var g=$o(h);if(g!==null&&af(g),g=kc(n,i,a,c),g===null&&Jc(n,i,c,ka,a),g===h)break;h=g}h!==null&&c.stopPropagation()}else Jc(n,i,c,null,a)}}var ka=null;function kc(n,i,a,c){if(ka=null,n=Y(c),n=Xr(n),n!==null)if(i=Ri(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Aa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return ka=n,null}function pf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(K()){case be:return 1;case Ie:return 4;case ze:case We:return 16;case lt:return 536870912;default:return 16}default:return 16}}var _r=null,Fc=null,Fa=null;function mf(){if(Fa)return Fa;var n,i=Fc,a=i.length,c,h="value"in _r?_r.value:_r.textContent,g=h.length;for(n=0;n<a&&i[n]===h[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===h[g-c];c++);return Fa=h.slice(n,1<c?1-c:void 0)}function Oa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function za(){return!0}function gf(){return!1}function Zn(n){function i(a,c,h,g,T){this._reactName=a,this._targetInst=h,this.type=c,this.nativeEvent=g,this.target=T,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(g):g[F]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?za:gf,this.isPropagationStopped=gf,this}return ce(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=za)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=za)},persist:function(){},isPersistent:za}),i}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oc=Zn(Ts),ko=ce({},Ts,{view:0,detail:0}),s_=Zn(ko),zc,Bc,Fo,Ba=ce({},ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Fo&&(Fo&&n.type==="mousemove"?(zc=n.screenX-Fo.screenX,Bc=n.screenY-Fo.screenY):Bc=zc=0,Fo=n),zc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),_f=Zn(Ba),o_=ce({},Ba,{dataTransfer:0}),a_=Zn(o_),l_=ce({},ko,{relatedTarget:0}),Hc=Zn(l_),c_=ce({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),u_=Zn(c_),d_=ce({},Ts,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),h_=Zn(d_),f_=ce({},Ts,{data:0}),vf=Zn(f_),p_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},m_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},g_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function __(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=g_[n])?!!i[n]:!1}function Vc(){return __}var v_=ce({},ko,{key:function(n){if(n.key){var i=p_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Oa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?m_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vc,charCode:function(n){return n.type==="keypress"?Oa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),x_=Zn(v_),y_=ce({},Ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xf=Zn(y_),S_=ce({},ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vc}),M_=Zn(S_),w_=ce({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),E_=Zn(w_),T_=ce({},Ba,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),C_=Zn(T_),b_=[9,13,27,32],Gc=d&&"CompositionEvent"in window,Oo=null;d&&"documentMode"in document&&(Oo=document.documentMode);var A_=d&&"TextEvent"in window&&!Oo,yf=d&&(!Gc||Oo&&8<Oo&&11>=Oo),Sf=" ",Mf=!1;function wf(n,i){switch(n){case"keyup":return b_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ef(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Cs=!1;function R_(n,i){switch(n){case"compositionend":return Ef(i);case"keypress":return i.which!==32?null:(Mf=!0,Sf);case"textInput":return n=i.data,n===Sf&&Mf?null:n;default:return null}}function P_(n,i){if(Cs)return n==="compositionend"||!Gc&&wf(n,i)?(n=mf(),Fa=Fc=_r=null,Cs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return yf&&i.locale!=="ko"?null:i.data;default:return null}}var L_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!L_[n.type]:i==="textarea"}function Cf(n,i,a,c){ke(c),i=ja(i,"onChange"),0<i.length&&(a=new Oc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var zo=null,Bo=null;function D_(n){Wf(n,0)}function Ha(n){var i=Ls(n);if(ht(i))return n}function I_(n,i){if(n==="change")return i}var bf=!1;if(d){var Wc;if(d){var jc="oninput"in document;if(!jc){var Af=document.createElement("div");Af.setAttribute("oninput","return;"),jc=typeof Af.oninput=="function"}Wc=jc}else Wc=!1;bf=Wc&&(!document.documentMode||9<document.documentMode)}function Rf(){zo&&(zo.detachEvent("onpropertychange",Pf),Bo=zo=null)}function Pf(n){if(n.propertyName==="value"&&Ha(Bo)){var i=[];Cf(i,Bo,n,Y(n)),Gn(D_,i)}}function N_(n,i,a){n==="focusin"?(Rf(),zo=i,Bo=a,zo.attachEvent("onpropertychange",Pf)):n==="focusout"&&Rf()}function U_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ha(Bo)}function k_(n,i){if(n==="click")return Ha(i)}function F_(n,i){if(n==="input"||n==="change")return Ha(i)}function O_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var vi=typeof Object.is=="function"?Object.is:O_;function Ho(n,i){if(vi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var h=a[c];if(!f.call(i,h)||!vi(n[h],i[h]))return!1}return!0}function Lf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Df(n,i){var a=Lf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Lf(a)}}function If(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?If(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Nf(){for(var n=window,i=Ut();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ut(n.document)}return i}function Xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function z_(n){var i=Nf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&If(a.ownerDocument.documentElement,a)){if(c!==null&&Xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,g=Math.min(c.start,h);c=c.end===void 0?g:Math.min(c.end,h),!n.extend&&g>c&&(h=c,c=g,g=h),h=Df(a,g);var T=Df(a,c);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),g>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var B_=d&&"documentMode"in document&&11>=document.documentMode,bs=null,$c=null,Vo=null,Yc=!1;function Uf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yc||bs==null||bs!==Ut(c)||(c=bs,"selectionStart"in c&&Xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Vo&&Ho(Vo,c)||(Vo=c,c=ja($c,"onSelect"),0<c.length&&(i=new Oc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=bs)))}function Va(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var As={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionend:Va("Transition","TransitionEnd")},qc={},kf={};d&&(kf=document.createElement("div").style,"AnimationEvent"in window||(delete As.animationend.animation,delete As.animationiteration.animation,delete As.animationstart.animation),"TransitionEvent"in window||delete As.transitionend.transition);function Ga(n){if(qc[n])return qc[n];if(!As[n])return n;var i=As[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in kf)return qc[n]=i[a];return n}var Ff=Ga("animationend"),Of=Ga("animationiteration"),zf=Ga("animationstart"),Bf=Ga("transitionend"),Hf=new Map,Vf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(n,i){Hf.set(n,i),l(i,[n])}for(var Kc=0;Kc<Vf.length;Kc++){var Zc=Vf[Kc],H_=Zc.toLowerCase(),V_=Zc[0].toUpperCase()+Zc.slice(1);vr(H_,"on"+V_)}vr(Ff,"onAnimationEnd"),vr(Of,"onAnimationIteration"),vr(zf,"onAnimationStart"),vr("dblclick","onDoubleClick"),vr("focusin","onFocus"),vr("focusout","onBlur"),vr(Bf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function Gf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,ba(c,i,void 0,n),n.currentTarget=null}function Wf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],h=c.event;c=c.listeners;e:{var g=void 0;if(i)for(var T=c.length-1;0<=T;T--){var F=c[T],G=F.instance,se=F.currentTarget;if(F=F.listener,G!==g&&h.isPropagationStopped())break e;Gf(h,F,se),g=G}else for(T=0;T<c.length;T++){if(F=c[T],G=F.instance,se=F.currentTarget,F=F.listener,G!==g&&h.isPropagationStopped())break e;Gf(h,F,se),g=G}}}if(jr)throw n=dr,jr=!1,dr=null,n}function Gt(n,i){var a=i[su];a===void 0&&(a=i[su]=new Set);var c=n+"__bubble";a.has(c)||(jf(i,n,2,!1),a.add(c))}function Qc(n,i,a){var c=0;i&&(c|=4),jf(a,n,c,i)}var Wa="_reactListening"+Math.random().toString(36).slice(2);function Wo(n){if(!n[Wa]){n[Wa]=!0,r.forEach(function(a){a!=="selectionchange"&&(G_.has(a)||Qc(a,!1,n),Qc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Wa]||(i[Wa]=!0,Qc("selectionchange",!1,i))}}function jf(n,i,a,c){switch(pf(i)){case 1:var h=i_;break;case 4:h=r_;break;default:h=Uc}a=h.bind(null,i,a,n),h=void 0,!Ms||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function Jc(n,i,a,c,h){var g=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var F=c.stateNode.containerInfo;if(F===h||F.nodeType===8&&F.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var G=T.tag;if((G===3||G===4)&&(G=T.stateNode.containerInfo,G===h||G.nodeType===8&&G.parentNode===h))return;T=T.return}for(;F!==null;){if(T=Xr(F),T===null)return;if(G=T.tag,G===5||G===6){c=g=T;continue e}F=F.parentNode}}c=c.return}Gn(function(){var se=g,Me=Y(a),Te=[];e:{var Se=Hf.get(n);if(Se!==void 0){var Be=Oc,je=n;switch(n){case"keypress":if(Oa(a)===0)break e;case"keydown":case"keyup":Be=x_;break;case"focusin":je="focus",Be=Hc;break;case"focusout":je="blur",Be=Hc;break;case"beforeblur":case"afterblur":Be=Hc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=_f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=a_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=M_;break;case Ff:case Of:case zf:Be=u_;break;case Bf:Be=E_;break;case"scroll":Be=s_;break;case"wheel":Be=C_;break;case"copy":case"cut":case"paste":Be=h_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=xf}var qe=(i&4)!==0,Jt=!qe&&n==="scroll",Q=qe?Se!==null?Se+"Capture":null:Se;qe=[];for(var X=se,ee;X!==null;){ee=X;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,Q!==null&&(Ae=kn(X,Q),Ae!=null&&qe.push(jo(X,Ae,ee)))),Jt)break;X=X.return}0<qe.length&&(Se=new Be(Se,je,null,a,Me),Te.push({event:Se,listeners:qe}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",Se&&a!==Dt&&(je=a.relatedTarget||a.fromElement)&&(Xr(je)||je[Gi]))break e;if((Be||Se)&&(Se=Me.window===Me?Me:(Se=Me.ownerDocument)?Se.defaultView||Se.parentWindow:window,Be?(je=a.relatedTarget||a.toElement,Be=se,je=je?Xr(je):null,je!==null&&(Jt=Ri(je),je!==Jt||je.tag!==5&&je.tag!==6)&&(je=null)):(Be=null,je=se),Be!==je)){if(qe=_f,Ae="onMouseLeave",Q="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&(qe=xf,Ae="onPointerLeave",Q="onPointerEnter",X="pointer"),Jt=Be==null?Se:Ls(Be),ee=je==null?Se:Ls(je),Se=new qe(Ae,X+"leave",Be,a,Me),Se.target=Jt,Se.relatedTarget=ee,Ae=null,Xr(Me)===se&&(qe=new qe(Q,X+"enter",je,a,Me),qe.target=ee,qe.relatedTarget=Jt,Ae=qe),Jt=Ae,Be&&je)t:{for(qe=Be,Q=je,X=0,ee=qe;ee;ee=Rs(ee))X++;for(ee=0,Ae=Q;Ae;Ae=Rs(Ae))ee++;for(;0<X-ee;)qe=Rs(qe),X--;for(;0<ee-X;)Q=Rs(Q),ee--;for(;X--;){if(qe===Q||Q!==null&&qe===Q.alternate)break t;qe=Rs(qe),Q=Rs(Q)}qe=null}else qe=null;Be!==null&&Xf(Te,Se,Be,qe,!1),je!==null&&Jt!==null&&Xf(Te,Jt,je,qe,!0)}}e:{if(Se=se?Ls(se):window,Be=Se.nodeName&&Se.nodeName.toLowerCase(),Be==="select"||Be==="input"&&Se.type==="file")var Ke=I_;else if(Tf(Se))if(bf)Ke=F_;else{Ke=U_;var st=N_}else(Be=Se.nodeName)&&Be.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&(Ke=k_);if(Ke&&(Ke=Ke(n,se))){Cf(Te,Ke,a,Me);break e}st&&st(n,Se,se),n==="focusout"&&(st=Se._wrapperState)&&st.controlled&&Se.type==="number"&&Lt(Se,"number",Se.value)}switch(st=se?Ls(se):window,n){case"focusin":(Tf(st)||st.contentEditable==="true")&&(bs=st,$c=se,Vo=null);break;case"focusout":Vo=$c=bs=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,Uf(Te,a,Me);break;case"selectionchange":if(B_)break;case"keydown":case"keyup":Uf(Te,a,Me)}var ot;if(Gc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else Cs?wf(n,a)&&(ut="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(yf&&a.locale!=="ko"&&(Cs||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&Cs&&(ot=mf()):(_r=Me,Fc="value"in _r?_r.value:_r.textContent,Cs=!0)),st=ja(se,ut),0<st.length&&(ut=new vf(ut,n,null,a,Me),Te.push({event:ut,listeners:st}),ot?ut.data=ot:(ot=Ef(a),ot!==null&&(ut.data=ot)))),(ot=A_?R_(n,a):P_(n,a))&&(se=ja(se,"onBeforeInput"),0<se.length&&(Me=new vf("onBeforeInput","beforeinput",null,a,Me),Te.push({event:Me,listeners:se}),Me.data=ot))}Wf(Te,i)})}function jo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function ja(n,i){for(var a=i+"Capture",c=[];n!==null;){var h=n,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=kn(n,a),g!=null&&c.unshift(jo(n,g,h)),g=kn(n,i),g!=null&&c.push(jo(n,g,h))),n=n.return}return c}function Rs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Xf(n,i,a,c,h){for(var g=i._reactName,T=[];a!==null&&a!==c;){var F=a,G=F.alternate,se=F.stateNode;if(G!==null&&G===c)break;F.tag===5&&se!==null&&(F=se,h?(G=kn(a,g),G!=null&&T.unshift(jo(a,G,F))):h||(G=kn(a,g),G!=null&&T.push(jo(a,G,F)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var W_=/\r\n?/g,j_=/\u0000|\uFFFD/g;function $f(n){return(typeof n=="string"?n:""+n).replace(W_,`
`).replace(j_,"")}function Xa(n,i,a){if(i=$f(i),$f(n)!==i&&a)throw Error(t(425))}function $a(){}var eu=null,tu=null;function nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,X_=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,$_=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(n){return Yf.resolve(null).then(n).catch(Y_)}:iu;function Y_(n){setTimeout(function(){throw n})}function ru(n,i){var a=i,c=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(c===0){n.removeChild(h),Uo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=h}while(a);Uo(i)}function xr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function qf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ps=Math.random().toString(36).slice(2),Li="__reactFiber$"+Ps,Xo="__reactProps$"+Ps,Gi="__reactContainer$"+Ps,su="__reactEvents$"+Ps,q_="__reactListeners$"+Ps,K_="__reactHandles$"+Ps;function Xr(n){var i=n[Li];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Gi]||a[Li]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=qf(n);n!==null;){if(a=n[Li])return a;n=qf(n)}return i}n=a,a=n.parentNode}return null}function $o(n){return n=n[Li]||n[Gi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ls(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ya(n){return n[Xo]||null}var ou=[],Ds=-1;function yr(n){return{current:n}}function Wt(n){0>Ds||(n.current=ou[Ds],ou[Ds]=null,Ds--)}function Ht(n,i){Ds++,ou[Ds]=n.current,n.current=i}var Sr={},An=yr(Sr),Wn=yr(!1),$r=Sr;function Is(n,i){var a=n.type.contextTypes;if(!a)return Sr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=i[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function jn(n){return n=n.childContextTypes,n!=null}function qa(){Wt(Wn),Wt(An)}function Kf(n,i,a){if(An.current!==Sr)throw Error(t(168));Ht(An,i),Ht(Wn,a)}function Zf(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,we(n)||"Unknown",h));return ce({},a,c)}function Ka(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,$r=An.current,Ht(An,n),Ht(Wn,Wn.current),!0}function Qf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Zf(n,i,$r),c.__reactInternalMemoizedMergedChildContext=n,Wt(Wn),Wt(An),Ht(An,n)):Wt(Wn),Ht(Wn,a)}var Wi=null,Za=!1,au=!1;function Jf(n){Wi===null?Wi=[n]:Wi.push(n)}function Z_(n){Za=!0,Jf(n)}function Mr(){if(!au&&Wi!==null){au=!0;var n=0,i=Ct;try{var a=Wi;for(Ct=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Wi=null,Za=!1}catch(h){throw Wi!==null&&(Wi=Wi.slice(n+1)),Da(be,Mr),h}finally{Ct=i,au=!1}}return null}var Ns=[],Us=0,Qa=null,Ja=0,li=[],ci=0,Yr=null,ji=1,Xi="";function qr(n,i){Ns[Us++]=Ja,Ns[Us++]=Qa,Qa=n,Ja=i}function ep(n,i,a){li[ci++]=ji,li[ci++]=Xi,li[ci++]=Yr,Yr=n;var c=ji;n=Xi;var h=32-pt(c)-1;c&=~(1<<h),a+=1;var g=32-pt(i)+h;if(30<g){var T=h-h%5;g=(c&(1<<T)-1).toString(32),c>>=T,h-=T,ji=1<<32-pt(i)+h|a<<h|c,Xi=g+n}else ji=1<<g|a<<h|c,Xi=n}function lu(n){n.return!==null&&(qr(n,1),ep(n,1,0))}function cu(n){for(;n===Qa;)Qa=Ns[--Us],Ns[Us]=null,Ja=Ns[--Us],Ns[Us]=null;for(;n===Yr;)Yr=li[--ci],li[ci]=null,Xi=li[--ci],li[ci]=null,ji=li[--ci],li[ci]=null}var Qn=null,Jn=null,$t=!1,xi=null;function tp(n,i){var a=fi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function np(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=xr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,Jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Yr!==null?{id:ji,overflow:Xi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=fi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Qn=n,Jn=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function du(n){if($t){var i=Jn;if(i){var a=i;if(!np(n,i)){if(uu(n))throw Error(t(418));i=xr(a.nextSibling);var c=Qn;i&&np(n,i)?tp(c,a):(n.flags=n.flags&-4097|2,$t=!1,Qn=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,$t=!1,Qn=n}}}function ip(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function el(n){if(n!==Qn)return!1;if(!$t)return ip(n),$t=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!nu(n.type,n.memoizedProps)),i&&(i=Jn)){if(uu(n))throw rp(),Error(t(418));for(;i;)tp(n,i),i=xr(i.nextSibling)}if(ip(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Jn=xr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Jn=null}}else Jn=Qn?xr(n.stateNode.nextSibling):null;return!0}function rp(){for(var n=Jn;n;)n=xr(n.nextSibling)}function ks(){Jn=Qn=null,$t=!1}function hu(n){xi===null?xi=[n]:xi.push(n)}var Q_=A.ReactCurrentBatchConfig;function Yo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var h=c,g=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===g?i.ref:(i=function(T){var F=h.refs;T===null?delete F[g]:F[g]=T},i._stringRef=g,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function tl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function sp(n){var i=n._init;return i(n._payload)}function op(n){function i(Q,X){if(n){var ee=Q.deletions;ee===null?(Q.deletions=[X],Q.flags|=16):ee.push(X)}}function a(Q,X){if(!n)return null;for(;X!==null;)i(Q,X),X=X.sibling;return null}function c(Q,X){for(Q=new Map;X!==null;)X.key!==null?Q.set(X.key,X):Q.set(X.index,X),X=X.sibling;return Q}function h(Q,X){return Q=Pr(Q,X),Q.index=0,Q.sibling=null,Q}function g(Q,X,ee){return Q.index=ee,n?(ee=Q.alternate,ee!==null?(ee=ee.index,ee<X?(Q.flags|=2,X):ee):(Q.flags|=2,X)):(Q.flags|=1048576,X)}function T(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function F(Q,X,ee,Ae){return X===null||X.tag!==6?(X=id(ee,Q.mode,Ae),X.return=Q,X):(X=h(X,ee),X.return=Q,X)}function G(Q,X,ee,Ae){var Ke=ee.type;return Ke===U?Me(Q,X,ee.props.children,Ae,ee.key):X!==null&&(X.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&sp(Ke)===X.type)?(Ae=h(X,ee.props),Ae.ref=Yo(Q,X,ee),Ae.return=Q,Ae):(Ae=Tl(ee.type,ee.key,ee.props,null,Q.mode,Ae),Ae.ref=Yo(Q,X,ee),Ae.return=Q,Ae)}function se(Q,X,ee,Ae){return X===null||X.tag!==4||X.stateNode.containerInfo!==ee.containerInfo||X.stateNode.implementation!==ee.implementation?(X=rd(ee,Q.mode,Ae),X.return=Q,X):(X=h(X,ee.children||[]),X.return=Q,X)}function Me(Q,X,ee,Ae,Ke){return X===null||X.tag!==7?(X=is(ee,Q.mode,Ae,Ke),X.return=Q,X):(X=h(X,ee),X.return=Q,X)}function Te(Q,X,ee){if(typeof X=="string"&&X!==""||typeof X=="number")return X=id(""+X,Q.mode,ee),X.return=Q,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return ee=Tl(X.type,X.key,X.props,null,Q.mode,ee),ee.ref=Yo(Q,null,X),ee.return=Q,ee;case k:return X=rd(X,Q.mode,ee),X.return=Q,X;case oe:var Ae=X._init;return Te(Q,Ae(X._payload),ee)}if(Ye(X)||he(X))return X=is(X,Q.mode,ee,null),X.return=Q,X;tl(Q,X)}return null}function Se(Q,X,ee,Ae){var Ke=X!==null?X.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Ke!==null?null:F(Q,X,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:return ee.key===Ke?G(Q,X,ee,Ae):null;case k:return ee.key===Ke?se(Q,X,ee,Ae):null;case oe:return Ke=ee._init,Se(Q,X,Ke(ee._payload),Ae)}if(Ye(ee)||he(ee))return Ke!==null?null:Me(Q,X,ee,Ae,null);tl(Q,ee)}return null}function Be(Q,X,ee,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Q=Q.get(ee)||null,F(X,Q,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case N:return Q=Q.get(Ae.key===null?ee:Ae.key)||null,G(X,Q,Ae,Ke);case k:return Q=Q.get(Ae.key===null?ee:Ae.key)||null,se(X,Q,Ae,Ke);case oe:var st=Ae._init;return Be(Q,X,ee,st(Ae._payload),Ke)}if(Ye(Ae)||he(Ae))return Q=Q.get(ee)||null,Me(X,Q,Ae,Ke,null);tl(X,Ae)}return null}function je(Q,X,ee,Ae){for(var Ke=null,st=null,ot=X,ut=X=0,_n=null;ot!==null&&ut<ee.length;ut++){ot.index>ut?(_n=ot,ot=null):_n=ot.sibling;var Pt=Se(Q,ot,ee[ut],Ae);if(Pt===null){ot===null&&(ot=_n);break}n&&ot&&Pt.alternate===null&&i(Q,ot),X=g(Pt,X,ut),st===null?Ke=Pt:st.sibling=Pt,st=Pt,ot=_n}if(ut===ee.length)return a(Q,ot),$t&&qr(Q,ut),Ke;if(ot===null){for(;ut<ee.length;ut++)ot=Te(Q,ee[ut],Ae),ot!==null&&(X=g(ot,X,ut),st===null?Ke=ot:st.sibling=ot,st=ot);return $t&&qr(Q,ut),Ke}for(ot=c(Q,ot);ut<ee.length;ut++)_n=Be(ot,Q,ut,ee[ut],Ae),_n!==null&&(n&&_n.alternate!==null&&ot.delete(_n.key===null?ut:_n.key),X=g(_n,X,ut),st===null?Ke=_n:st.sibling=_n,st=_n);return n&&ot.forEach(function(Lr){return i(Q,Lr)}),$t&&qr(Q,ut),Ke}function qe(Q,X,ee,Ae){var Ke=he(ee);if(typeof Ke!="function")throw Error(t(150));if(ee=Ke.call(ee),ee==null)throw Error(t(151));for(var st=Ke=null,ot=X,ut=X=0,_n=null,Pt=ee.next();ot!==null&&!Pt.done;ut++,Pt=ee.next()){ot.index>ut?(_n=ot,ot=null):_n=ot.sibling;var Lr=Se(Q,ot,Pt.value,Ae);if(Lr===null){ot===null&&(ot=_n);break}n&&ot&&Lr.alternate===null&&i(Q,ot),X=g(Lr,X,ut),st===null?Ke=Lr:st.sibling=Lr,st=Lr,ot=_n}if(Pt.done)return a(Q,ot),$t&&qr(Q,ut),Ke;if(ot===null){for(;!Pt.done;ut++,Pt=ee.next())Pt=Te(Q,Pt.value,Ae),Pt!==null&&(X=g(Pt,X,ut),st===null?Ke=Pt:st.sibling=Pt,st=Pt);return $t&&qr(Q,ut),Ke}for(ot=c(Q,ot);!Pt.done;ut++,Pt=ee.next())Pt=Be(ot,Q,ut,Pt.value,Ae),Pt!==null&&(n&&Pt.alternate!==null&&ot.delete(Pt.key===null?ut:Pt.key),X=g(Pt,X,ut),st===null?Ke=Pt:st.sibling=Pt,st=Pt);return n&&ot.forEach(function(Lv){return i(Q,Lv)}),$t&&qr(Q,ut),Ke}function Jt(Q,X,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===U&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:e:{for(var Ke=ee.key,st=X;st!==null;){if(st.key===Ke){if(Ke=ee.type,Ke===U){if(st.tag===7){a(Q,st.sibling),X=h(st,ee.props.children),X.return=Q,Q=X;break e}}else if(st.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&sp(Ke)===st.type){a(Q,st.sibling),X=h(st,ee.props),X.ref=Yo(Q,st,ee),X.return=Q,Q=X;break e}a(Q,st);break}else i(Q,st);st=st.sibling}ee.type===U?(X=is(ee.props.children,Q.mode,Ae,ee.key),X.return=Q,Q=X):(Ae=Tl(ee.type,ee.key,ee.props,null,Q.mode,Ae),Ae.ref=Yo(Q,X,ee),Ae.return=Q,Q=Ae)}return T(Q);case k:e:{for(st=ee.key;X!==null;){if(X.key===st)if(X.tag===4&&X.stateNode.containerInfo===ee.containerInfo&&X.stateNode.implementation===ee.implementation){a(Q,X.sibling),X=h(X,ee.children||[]),X.return=Q,Q=X;break e}else{a(Q,X);break}else i(Q,X);X=X.sibling}X=rd(ee,Q.mode,Ae),X.return=Q,Q=X}return T(Q);case oe:return st=ee._init,Jt(Q,X,st(ee._payload),Ae)}if(Ye(ee))return je(Q,X,ee,Ae);if(he(ee))return qe(Q,X,ee,Ae);tl(Q,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,X!==null&&X.tag===6?(a(Q,X.sibling),X=h(X,ee),X.return=Q,Q=X):(a(Q,X),X=id(ee,Q.mode,Ae),X.return=Q,Q=X),T(Q)):a(Q,X)}return Jt}var Fs=op(!0),ap=op(!1),nl=yr(null),il=null,Os=null,fu=null;function pu(){fu=Os=il=null}function mu(n){var i=nl.current;Wt(nl),n._currentValue=i}function gu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function zs(n,i){il=n,fu=Os=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Xn=!0),n.firstContext=null)}function ui(n){var i=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:i,next:null},Os===null){if(il===null)throw Error(t(308));Os=n,il.dependencies={lanes:0,firstContext:n}}else Os=Os.next=n;return i}var Kr=null;function _u(n){Kr===null?Kr=[n]:Kr.push(n)}function lp(n,i,a,c){var h=i.interleaved;return h===null?(a.next=a,_u(i)):(a.next=h.next,h.next=a),i.interleaved=a,$i(n,c)}function $i(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var wr=!1;function vu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Yi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Er(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,$i(n,a)}return h=c.interleaved,h===null?(i.next=i,_u(c)):(i.next=h.next,h.next=i),c.interleaved=i,$i(n,a)}function rl(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,pn(n,a)}}function up(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=T:g=g.next=T,a=a.next}while(a!==null);g===null?h=g=i:g=g.next=i}else h=g=i;a={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function sl(n,i,a,c){var h=n.updateQueue;wr=!1;var g=h.firstBaseUpdate,T=h.lastBaseUpdate,F=h.shared.pending;if(F!==null){h.shared.pending=null;var G=F,se=G.next;G.next=null,T===null?g=se:T.next=se,T=G;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,F=Me.lastBaseUpdate,F!==T&&(F===null?Me.firstBaseUpdate=se:F.next=se,Me.lastBaseUpdate=G))}if(g!==null){var Te=h.baseState;T=0,Me=se=G=null,F=g;do{var Se=F.lane,Be=F.eventTime;if((c&Se)===Se){Me!==null&&(Me=Me.next={eventTime:Be,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var je=n,qe=F;switch(Se=i,Be=a,qe.tag){case 1:if(je=qe.payload,typeof je=="function"){Te=je.call(Be,Te,Se);break e}Te=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=qe.payload,Se=typeof je=="function"?je.call(Be,Te,Se):je,Se==null)break e;Te=ce({},Te,Se);break e;case 2:wr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Se=h.effects,Se===null?h.effects=[F]:Se.push(F))}else Be={eventTime:Be,lane:Se,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Me===null?(se=Me=Be,G=Te):Me=Me.next=Be,T|=Se;if(F=F.next,F===null){if(F=h.shared.pending,F===null)break;Se=F,F=Se.next,Se.next=null,h.lastBaseUpdate=Se,h.shared.pending=null}}while(!0);if(Me===null&&(G=Te),h.baseState=G,h.firstBaseUpdate=se,h.lastBaseUpdate=Me,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else g===null&&(h.shared.lanes=0);Jr|=T,n.lanes=T,n.memoizedState=Te}}function dp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=a,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var qo={},Di=yr(qo),Ko=yr(qo),Zo=yr(qo);function Zr(n){if(n===qo)throw Error(t(174));return n}function xu(n,i){switch(Ht(Zo,i),Ht(Ko,n),Ht(Di,qo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:He(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=He(i,n)}Wt(Di),Ht(Di,i)}function Bs(){Wt(Di),Wt(Ko),Wt(Zo)}function hp(n){Zr(Zo.current);var i=Zr(Di.current),a=He(i,n.type);i!==a&&(Ht(Ko,n),Ht(Di,a))}function yu(n){Ko.current===n&&(Wt(Di),Wt(Ko))}var Yt=yr(0);function ol(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var al=A.ReactCurrentDispatcher,wu=A.ReactCurrentBatchConfig,Qr=0,qt=null,sn=null,mn=null,ll=!1,Qo=!1,Jo=0,J_=0;function Rn(){throw Error(t(321))}function Eu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!vi(n[a],i[a]))return!1;return!0}function Tu(n,i,a,c,h,g){if(Qr=g,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,al.current=n===null||n.memoizedState===null?iv:rv,n=a(c,h),Qo){g=0;do{if(Qo=!1,Jo=0,25<=g)throw Error(t(301));g+=1,mn=sn=null,i.updateQueue=null,al.current=sv,n=a(c,h)}while(Qo)}if(al.current=dl,i=sn!==null&&sn.next!==null,Qr=0,mn=sn=qt=null,ll=!1,i)throw Error(t(300));return n}function Cu(){var n=Jo!==0;return Jo=0,n}function Ii(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?qt.memoizedState=mn=n:mn=mn.next=n,mn}function di(){if(sn===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var i=mn===null?qt.memoizedState:mn.next;if(i!==null)mn=i,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},mn===null?qt.memoizedState=mn=n:mn=mn.next=n}return mn}function ea(n,i){return typeof i=="function"?i(n):i}function bu(n){var i=di(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=sn,h=c.baseQueue,g=a.pending;if(g!==null){if(h!==null){var T=h.next;h.next=g.next,g.next=T}c.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,c=c.baseState;var F=T=null,G=null,se=g;do{var Me=se.lane;if((Qr&Me)===Me)G!==null&&(G=G.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:n(c,se.action);else{var Te={lane:Me,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};G===null?(F=G=Te,T=c):G=G.next=Te,qt.lanes|=Me,Jr|=Me}se=se.next}while(se!==null&&se!==g);G===null?T=c:G.next=F,vi(c,i.memoizedState)||(Xn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){h=n;do g=h.lane,qt.lanes|=g,Jr|=g,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Au(n){var i=di(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,h=a.pending,g=i.memoizedState;if(h!==null){a.pending=null;var T=h=h.next;do g=n(g,T.action),T=T.next;while(T!==h);vi(g,i.memoizedState)||(Xn=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),a.lastRenderedState=g}return[g,c]}function fp(){}function pp(n,i){var a=qt,c=di(),h=i(),g=!vi(c.memoizedState,h);if(g&&(c.memoizedState=h,Xn=!0),c=c.queue,Ru(_p.bind(null,a,c,n),[n]),c.getSnapshot!==i||g||mn!==null&&mn.memoizedState.tag&1){if(a.flags|=2048,ta(9,gp.bind(null,a,c,h,i),void 0,null),gn===null)throw Error(t(349));(Qr&30)!==0||mp(a,i,h)}return h}function mp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function gp(n,i,a,c){i.value=a,i.getSnapshot=c,vp(i)&&xp(n)}function _p(n,i,a){return a(function(){vp(i)&&xp(n)})}function vp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!vi(n,a)}catch{return!0}}function xp(n){var i=$i(n,1);i!==null&&wi(i,n,1,-1)}function yp(n){var i=Ii();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:n},i.queue=n,n=n.dispatch=nv.bind(null,qt,n),[i.memoizedState,n]}function ta(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Sp(){return di().memoizedState}function cl(n,i,a,c){var h=Ii();qt.flags|=n,h.memoizedState=ta(1|i,a,void 0,c===void 0?null:c)}function ul(n,i,a,c){var h=di();c=c===void 0?null:c;var g=void 0;if(sn!==null){var T=sn.memoizedState;if(g=T.destroy,c!==null&&Eu(c,T.deps)){h.memoizedState=ta(i,a,g,c);return}}qt.flags|=n,h.memoizedState=ta(1|i,a,g,c)}function Mp(n,i){return cl(8390656,8,n,i)}function Ru(n,i){return ul(2048,8,n,i)}function wp(n,i){return ul(4,2,n,i)}function Ep(n,i){return ul(4,4,n,i)}function Tp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Cp(n,i,a){return a=a!=null?a.concat([n]):null,ul(4,4,Tp.bind(null,i,n),a)}function Pu(){}function bp(n,i){var a=di();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Eu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Ap(n,i){var a=di();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Eu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Rp(n,i,a){return(Qr&21)===0?(n.baseState&&(n.baseState=!1,Xn=!0),n.memoizedState=a):(vi(a,i)||(a=zt(),qt.lanes|=a,Jr|=a,n.baseState=!0),i)}function ev(n,i){var a=Ct;Ct=a!==0&&4>a?a:4,n(!0);var c=wu.transition;wu.transition={};try{n(!1),i()}finally{Ct=a,wu.transition=c}}function Pp(){return di().memoizedState}function tv(n,i,a){var c=Ar(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Lp(n))Dp(i,a);else if(a=lp(n,i,a,c),a!==null){var h=zn();wi(a,n,c,h),Ip(a,i,c)}}function nv(n,i,a){var c=Ar(n),h={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Lp(n))Dp(i,h);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var T=i.lastRenderedState,F=g(T,a);if(h.hasEagerState=!0,h.eagerState=F,vi(F,T)){var G=i.interleaved;G===null?(h.next=h,_u(i)):(h.next=G.next,G.next=h),i.interleaved=h;return}}catch{}finally{}a=lp(n,i,h,c),a!==null&&(h=zn(),wi(a,n,c,h),Ip(a,i,c))}}function Lp(n){var i=n.alternate;return n===qt||i!==null&&i===qt}function Dp(n,i){Qo=ll=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Ip(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,pn(n,a)}}var dl={readContext:ui,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},iv={readContext:ui,useCallback:function(n,i){return Ii().memoizedState=[n,i===void 0?null:i],n},useContext:ui,useEffect:Mp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,cl(4194308,4,Tp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return cl(4194308,4,n,i)},useInsertionEffect:function(n,i){return cl(4,2,n,i)},useMemo:function(n,i){var a=Ii();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ii();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=tv.bind(null,qt,n),[c.memoizedState,n]},useRef:function(n){var i=Ii();return n={current:n},i.memoizedState=n},useState:yp,useDebugValue:Pu,useDeferredValue:function(n){return Ii().memoizedState=n},useTransition:function(){var n=yp(!1),i=n[0];return n=ev.bind(null,n[1]),Ii().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=qt,h=Ii();if($t){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),gn===null)throw Error(t(349));(Qr&30)!==0||mp(c,i,a)}h.memoizedState=a;var g={value:a,getSnapshot:i};return h.queue=g,Mp(_p.bind(null,c,g,n),[n]),c.flags|=2048,ta(9,gp.bind(null,c,g,a,i),void 0,null),a},useId:function(){var n=Ii(),i=gn.identifierPrefix;if($t){var a=Xi,c=ji;a=(c&~(1<<32-pt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Jo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=J_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},rv={readContext:ui,useCallback:bp,useContext:ui,useEffect:Ru,useImperativeHandle:Cp,useInsertionEffect:wp,useLayoutEffect:Ep,useMemo:Ap,useReducer:bu,useRef:Sp,useState:function(){return bu(ea)},useDebugValue:Pu,useDeferredValue:function(n){var i=di();return Rp(i,sn.memoizedState,n)},useTransition:function(){var n=bu(ea)[0],i=di().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:pp,useId:Pp,unstable_isNewReconciler:!1},sv={readContext:ui,useCallback:bp,useContext:ui,useEffect:Ru,useImperativeHandle:Cp,useInsertionEffect:wp,useLayoutEffect:Ep,useMemo:Ap,useReducer:Au,useRef:Sp,useState:function(){return Au(ea)},useDebugValue:Pu,useDeferredValue:function(n){var i=di();return sn===null?i.memoizedState=n:Rp(i,sn.memoizedState,n)},useTransition:function(){var n=Au(ea)[0],i=di().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:pp,useId:Pp,unstable_isNewReconciler:!1};function yi(n,i){if(n&&n.defaultProps){i=ce({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Lu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ce({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var hl={isMounted:function(n){return(n=n._reactInternals)?Ri(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=zn(),h=Ar(n),g=Yi(c,h);g.payload=i,a!=null&&(g.callback=a),i=Er(n,g,h),i!==null&&(wi(i,n,h,c),rl(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=zn(),h=Ar(n),g=Yi(c,h);g.tag=1,g.payload=i,a!=null&&(g.callback=a),i=Er(n,g,h),i!==null&&(wi(i,n,h,c),rl(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=zn(),c=Ar(n),h=Yi(a,c);h.tag=2,i!=null&&(h.callback=i),i=Er(n,h,c),i!==null&&(wi(i,n,c,a),rl(i,n,c))}};function Np(n,i,a,c,h,g,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,T):i.prototype&&i.prototype.isPureReactComponent?!Ho(a,c)||!Ho(h,g):!0}function Up(n,i,a){var c=!1,h=Sr,g=i.contextType;return typeof g=="object"&&g!==null?g=ui(g):(h=jn(i)?$r:An.current,c=i.contextTypes,g=(c=c!=null)?Is(n,h):Sr),i=new i(a,g),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=hl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=g),i}function kp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&hl.enqueueReplaceState(i,i.state,null)}function Du(n,i,a,c){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},vu(n);var g=i.contextType;typeof g=="object"&&g!==null?h.context=ui(g):(g=jn(i)?$r:An.current,h.context=Is(n,g)),h.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Lu(n,i,g,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&hl.enqueueReplaceState(h,h.state,null),sl(n,a,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Hs(n,i){try{var a="",c=i;do a+=me(c),c=c.return;while(c);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:i,stack:h,digest:null}}function Iu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Nu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var ov=typeof WeakMap=="function"?WeakMap:Map;function Fp(n,i,a){a=Yi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){xl||(xl=!0,qu=c),Nu(n,i)},a}function Op(n,i,a){a=Yi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;a.payload=function(){return c(h)},a.callback=function(){Nu(n,i)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){Nu(n,i),typeof c!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function zp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new ov;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(a)||(h.add(a),n=yv.bind(null,n,i,a),i.then(n,n))}function Bp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Hp(n,i,a,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Yi(-1,1),i.tag=2,Er(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var av=A.ReactCurrentOwner,Xn=!1;function On(n,i,a,c){i.child=n===null?ap(i,null,a,c):Fs(i,n.child,a,c)}function Vp(n,i,a,c,h){a=a.render;var g=i.ref;return zs(i,h),c=Tu(n,i,a,c,g,h),a=Cu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,qi(n,i,h)):($t&&a&&lu(i),i.flags|=1,On(n,i,c,h),i.child)}function Gp(n,i,a,c,h){if(n===null){var g=a.type;return typeof g=="function"&&!nd(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=g,Wp(n,i,g,c,h)):(n=Tl(a.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(g=n.child,(n.lanes&h)===0){var T=g.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(T,c)&&n.ref===i.ref)return qi(n,i,h)}return i.flags|=1,n=Pr(g,c),n.ref=i.ref,n.return=i,i.child=n}function Wp(n,i,a,c,h){if(n!==null){var g=n.memoizedProps;if(Ho(g,c)&&n.ref===i.ref)if(Xn=!1,i.pendingProps=c=g,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Xn=!0);else return i.lanes=n.lanes,qi(n,i,h)}return Uu(n,i,a,c,h)}function jp(n,i,a){var c=i.pendingProps,h=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Gs,ei),ei|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ht(Gs,ei),ei|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,Ht(Gs,ei),ei|=c}else g!==null?(c=g.baseLanes|a,i.memoizedState=null):c=a,Ht(Gs,ei),ei|=c;return On(n,i,h,a),i.child}function Xp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Uu(n,i,a,c,h){var g=jn(a)?$r:An.current;return g=Is(i,g),zs(i,h),a=Tu(n,i,a,c,g,h),c=Cu(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,qi(n,i,h)):($t&&c&&lu(i),i.flags|=1,On(n,i,a,h),i.child)}function $p(n,i,a,c,h){if(jn(a)){var g=!0;Ka(i)}else g=!1;if(zs(i,h),i.stateNode===null)pl(n,i),Up(i,a,c),Du(i,a,c,h),c=!0;else if(n===null){var T=i.stateNode,F=i.memoizedProps;T.props=F;var G=T.context,se=a.contextType;typeof se=="object"&&se!==null?se=ui(se):(se=jn(a)?$r:An.current,se=Is(i,se));var Me=a.getDerivedStateFromProps,Te=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";Te||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==c||G!==se)&&kp(i,T,c,se),wr=!1;var Se=i.memoizedState;T.state=Se,sl(i,c,T,h),G=i.memoizedState,F!==c||Se!==G||Wn.current||wr?(typeof Me=="function"&&(Lu(i,a,Me,c),G=i.memoizedState),(F=wr||Np(i,a,F,c,Se,G,se))?(Te||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),T.props=c,T.state=G,T.context=se,c=F):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,cp(n,i),F=i.memoizedProps,se=i.type===i.elementType?F:yi(i.type,F),T.props=se,Te=i.pendingProps,Se=T.context,G=a.contextType,typeof G=="object"&&G!==null?G=ui(G):(G=jn(a)?$r:An.current,G=Is(i,G));var Be=a.getDerivedStateFromProps;(Me=typeof Be=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(F!==Te||Se!==G)&&kp(i,T,c,G),wr=!1,Se=i.memoizedState,T.state=Se,sl(i,c,T,h);var je=i.memoizedState;F!==Te||Se!==je||Wn.current||wr?(typeof Be=="function"&&(Lu(i,a,Be,c),je=i.memoizedState),(se=wr||Np(i,a,se,c,Se,je,G)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,je,G),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,je,G)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),T.props=c,T.state=je,T.context=G,c=se):(typeof T.componentDidUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return ku(n,i,a,c,g,h)}function ku(n,i,a,c,h,g){Xp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&Qf(i,a,!1),qi(n,i,g);c=i.stateNode,av.current=i;var F=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Fs(i,n.child,null,g),i.child=Fs(i,null,F,g)):On(n,i,F,g),i.memoizedState=c.state,h&&Qf(i,a,!0),i.child}function Yp(n){var i=n.stateNode;i.pendingContext?Kf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Kf(n,i.context,!1),xu(n,i.containerInfo)}function qp(n,i,a,c,h){return ks(),hu(h),i.flags|=256,On(n,i,a,c),i.child}var Fu={dehydrated:null,treeContext:null,retryLane:0};function Ou(n){return{baseLanes:n,cachePool:null,transitions:null}}function Kp(n,i,a){var c=i.pendingProps,h=Yt.current,g=!1,T=(i.flags&128)!==0,F;if((F=T)||(F=n!==null&&n.memoizedState===null?!1:(h&2)!==0),F?(g=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ht(Yt,h&1),n===null)return du(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,g?(c=i.mode,g=i.child,T={mode:"hidden",children:T},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=T):g=Cl(T,c,0,null),n=is(n,c,a,null),g.return=i,n.return=i,g.sibling=n,i.child=g,i.child.memoizedState=Ou(a),i.memoizedState=Fu,n):zu(i,T));if(h=n.memoizedState,h!==null&&(F=h.dehydrated,F!==null))return lv(n,i,T,c,F,h,a);if(g){g=c.fallback,T=i.mode,h=n.child,F=h.sibling;var G={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Pr(h,G),c.subtreeFlags=h.subtreeFlags&14680064),F!==null?g=Pr(F,g):(g=is(g,T,a,null),g.flags|=2),g.return=i,c.return=i,c.sibling=g,i.child=c,c=g,g=i.child,T=n.child.memoizedState,T=T===null?Ou(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},g.memoizedState=T,g.childLanes=n.childLanes&~a,i.memoizedState=Fu,c}return g=n.child,n=g.sibling,c=Pr(g,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function zu(n,i){return i=Cl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function fl(n,i,a,c){return c!==null&&hu(c),Fs(i,n.child,null,a),n=zu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function lv(n,i,a,c,h,g,T){if(a)return i.flags&256?(i.flags&=-257,c=Iu(Error(t(422))),fl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(g=c.fallback,h=i.mode,c=Cl({mode:"visible",children:c.children},h,0,null),g=is(g,h,T,null),g.flags|=2,c.return=i,g.return=i,c.sibling=g,i.child=c,(i.mode&1)!==0&&Fs(i,n.child,null,T),i.child.memoizedState=Ou(T),i.memoizedState=Fu,g);if((i.mode&1)===0)return fl(n,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var F=c.dgst;return c=F,g=Error(t(419)),c=Iu(g,c,void 0),fl(n,i,T,c)}if(F=(T&n.childLanes)!==0,Xn||F){if(c=gn,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,$i(n,h),wi(c,n,h,-1))}return td(),c=Iu(Error(t(421))),fl(n,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=Sv.bind(null,n),h._reactRetry=i,null):(n=g.treeContext,Jn=xr(h.nextSibling),Qn=i,$t=!0,xi=null,n!==null&&(li[ci++]=ji,li[ci++]=Xi,li[ci++]=Yr,ji=n.id,Xi=n.overflow,Yr=i),i=zu(i,c.children),i.flags|=4096,i)}function Zp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),gu(n.return,i,a)}function Bu(n,i,a,c,h){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:h}:(g.isBackwards=i,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=h)}function Qp(n,i,a){var c=i.pendingProps,h=c.revealOrder,g=c.tail;if(On(n,i,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Zp(n,a,i);else if(n.tag===19)Zp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ht(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&ol(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),Bu(i,!1,h,a,g);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&ol(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}Bu(i,!0,a,null,g);break;case"together":Bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function pl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function qi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Jr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Pr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Pr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function cv(n,i,a){switch(i.tag){case 3:Yp(i),ks();break;case 5:hp(i);break;case 1:jn(i.type)&&Ka(i);break;case 4:xu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Ht(nl,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ht(Yt,Yt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Kp(n,i,a):(Ht(Yt,Yt.current&1),n=qi(n,i,a),n!==null?n.sibling:null);Ht(Yt,Yt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Qp(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ht(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,jp(n,i,a)}return qi(n,i,a)}var Jp,Hu,em,tm;Jp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Hu=function(){},em=function(n,i,a,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,Zr(Di.current);var g=null;switch(a){case"input":h=W(n,h),c=W(n,c),g=[];break;case"select":h=ce({},h,{value:void 0}),c=ce({},c,{value:void 0}),g=[];break;case"textarea":h=b(n,h),c=b(n,c),g=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=$a)}ct(a,c);var T;a=null;for(se in h)if(!c.hasOwnProperty(se)&&h.hasOwnProperty(se)&&h[se]!=null)if(se==="style"){var F=h[se];for(T in F)F.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(o.hasOwnProperty(se)?g||(g=[]):(g=g||[]).push(se,null));for(se in c){var G=c[se];if(F=h!=null?h[se]:void 0,c.hasOwnProperty(se)&&G!==F&&(G!=null||F!=null))if(se==="style")if(F){for(T in F)!F.hasOwnProperty(T)||G&&G.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in G)G.hasOwnProperty(T)&&F[T]!==G[T]&&(a||(a={}),a[T]=G[T])}else a||(g||(g=[]),g.push(se,a)),a=G;else se==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(g=g||[]).push(se,G)):se==="children"?typeof G!="string"&&typeof G!="number"||(g=g||[]).push(se,""+G):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(o.hasOwnProperty(se)?(G!=null&&se==="onScroll"&&Gt("scroll",n),g||F===G||(g=[])):(g=g||[]).push(se,G))}a&&(g=g||[]).push("style",a);var se=g;(i.updateQueue=se)&&(i.flags|=4)}},tm=function(n,i,a,c){a!==c&&(i.flags|=4)};function na(n,i){if(!$t)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Pn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function uv(n,i,a){var c=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(i),null;case 1:return jn(i.type)&&qa(),Pn(i),null;case 3:return c=i.stateNode,Bs(),Wt(Wn),Wt(An),Mu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(el(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,xi!==null&&(Qu(xi),xi=null))),Hu(n,i),Pn(i),null;case 5:yu(i);var h=Zr(Zo.current);if(a=i.type,n!==null&&i.stateNode!=null)em(n,i,a,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Pn(i),null}if(n=Zr(Di.current),el(i)){c=i.stateNode,a=i.type;var g=i.memoizedProps;switch(c[Li]=i,c[Xo]=g,n=(i.mode&1)!==0,a){case"dialog":Gt("cancel",c),Gt("close",c);break;case"iframe":case"object":case"embed":Gt("load",c);break;case"video":case"audio":for(h=0;h<Go.length;h++)Gt(Go[h],c);break;case"source":Gt("error",c);break;case"img":case"image":case"link":Gt("error",c),Gt("load",c);break;case"details":Gt("toggle",c);break;case"input":Bt(c,g),Gt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Gt("invalid",c);break;case"textarea":ne(c,g),Gt("invalid",c)}ct(a,g),h=null;for(var T in g)if(g.hasOwnProperty(T)){var F=g[T];T==="children"?typeof F=="string"?c.textContent!==F&&(g.suppressHydrationWarning!==!0&&Xa(c.textContent,F,n),h=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(g.suppressHydrationWarning!==!0&&Xa(c.textContent,F,n),h=["children",""+F]):o.hasOwnProperty(T)&&F!=null&&T==="onScroll"&&Gt("scroll",c)}switch(a){case"input":Rt(c),Ze(c,g,!0);break;case"textarea":Rt(c),ye(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=$a)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Li]=i,n[Xo]=c,Jp(n,i,!1,!1),i.stateNode=n;e:{switch(T=rt(a,c),a){case"dialog":Gt("cancel",n),Gt("close",n),h=c;break;case"iframe":case"object":case"embed":Gt("load",n),h=c;break;case"video":case"audio":for(h=0;h<Go.length;h++)Gt(Go[h],n);h=c;break;case"source":Gt("error",n),h=c;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),h=c;break;case"details":Gt("toggle",n),h=c;break;case"input":Bt(n,c),h=W(n,c),Gt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=ce({},c,{value:void 0}),Gt("invalid",n);break;case"textarea":ne(n,c),h=b(n,c),Gt("invalid",n);break;default:h=c}ct(a,h),F=h;for(g in F)if(F.hasOwnProperty(g)){var G=F[g];g==="style"?et(n,G):g==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&fe(n,G)):g==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&De(n,G):typeof G=="number"&&De(n,""+G):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?G!=null&&g==="onScroll"&&Gt("scroll",n):G!=null&&L(n,g,G,T))}switch(a){case"input":Rt(n),Ze(n,c,!1);break;case"textarea":Rt(n),ye(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Re(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?I(n,!!c.multiple,g,!1):c.defaultValue!=null&&I(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=$a)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Pn(i),null;case 6:if(n&&i.stateNode!=null)tm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Zr(Zo.current),Zr(Di.current),el(i)){if(c=i.stateNode,a=i.memoizedProps,c[Li]=i,(g=c.nodeValue!==a)&&(n=Qn,n!==null))switch(n.tag){case 3:Xa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Xa(c.nodeValue,a,(n.mode&1)!==0)}g&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Li]=i,i.stateNode=c}return Pn(i),null;case 13:if(Wt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if($t&&Jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)rp(),ks(),i.flags|=98560,g=!1;else if(g=el(i),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Li]=i}else ks(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Pn(i),g=!1}else xi!==null&&(Qu(xi),xi=null),g=!0;if(!g)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?on===0&&(on=3):td())),i.updateQueue!==null&&(i.flags|=4),Pn(i),null);case 4:return Bs(),Hu(n,i),n===null&&Wo(i.stateNode.containerInfo),Pn(i),null;case 10:return mu(i.type._context),Pn(i),null;case 17:return jn(i.type)&&qa(),Pn(i),null;case 19:if(Wt(Yt),g=i.memoizedState,g===null)return Pn(i),null;if(c=(i.flags&128)!==0,T=g.rendering,T===null)if(c)na(g,!1);else{if(on!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=ol(n),T!==null){for(i.flags|=128,na(g,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)g=a,n=c,g.flags&=14680066,T=g.alternate,T===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=T.childLanes,g.lanes=T.lanes,g.child=T.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=T.memoizedProps,g.memoizedState=T.memoizedState,g.updateQueue=T.updateQueue,g.type=T.type,n=T.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ht(Yt,Yt.current&1|2),i.child}n=n.sibling}g.tail!==null&&J()>Ws&&(i.flags|=128,c=!0,na(g,!1),i.lanes=4194304)}else{if(!c)if(n=ol(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),na(g,!0),g.tail===null&&g.tailMode==="hidden"&&!T.alternate&&!$t)return Pn(i),null}else 2*J()-g.renderingStartTime>Ws&&a!==1073741824&&(i.flags|=128,c=!0,na(g,!1),i.lanes=4194304);g.isBackwards?(T.sibling=i.child,i.child=T):(a=g.last,a!==null?a.sibling=T:i.child=T,g.last=T)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=J(),i.sibling=null,a=Yt.current,Ht(Yt,c?a&1|2:a&1),i):(Pn(i),null);case 22:case 23:return ed(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ei&1073741824)!==0&&(Pn(i),i.subtreeFlags&6&&(i.flags|=8192)):Pn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function dv(n,i){switch(cu(i),i.tag){case 1:return jn(i.type)&&qa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Bs(),Wt(Wn),Wt(An),Mu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Wt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ks()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Wt(Yt),null;case 4:return Bs(),null;case 10:return mu(i.type._context),null;case 22:case 23:return ed(),null;case 24:return null;default:return null}}var ml=!1,Ln=!1,hv=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Vs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Qt(n,i,c)}else a.current=null}function Vu(n,i,a){try{a()}catch(c){Qt(n,i,c)}}var nm=!1;function fv(n,i){if(eu=Ua,n=Nf(),Xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var h=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var T=0,F=-1,G=-1,se=0,Me=0,Te=n,Se=null;t:for(;;){for(var Be;Te!==a||h!==0&&Te.nodeType!==3||(F=T+h),Te!==g||c!==0&&Te.nodeType!==3||(G=T+c),Te.nodeType===3&&(T+=Te.nodeValue.length),(Be=Te.firstChild)!==null;)Se=Te,Te=Be;for(;;){if(Te===n)break t;if(Se===a&&++se===h&&(F=T),Se===g&&++Me===c&&(G=T),(Be=Te.nextSibling)!==null)break;Te=Se,Se=Te.parentNode}Te=Be}a=F===-1||G===-1?null:{start:F,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(tu={focusedElem:n,selectionRange:a},Ua=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var qe=je.memoizedProps,Jt=je.memoizedState,Q=i.stateNode,X=Q.getSnapshotBeforeUpdate(i.elementType===i.type?qe:yi(i.type,qe),Jt);Q.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Qt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return je=nm,nm=!1,je}function ia(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var g=h.destroy;h.destroy=void 0,g!==void 0&&Vu(i,a,g)}h=h.next}while(h!==c)}}function gl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Gu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function im(n){var i=n.alternate;i!==null&&(n.alternate=null,im(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Li],delete i[Xo],delete i[su],delete i[q_],delete i[K_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rm(n){return n.tag===5||n.tag===3||n.tag===4}function sm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=$a));else if(c!==4&&(n=n.child,n!==null))for(Wu(n,i,a),n=n.sibling;n!==null;)Wu(n,i,a),n=n.sibling}function ju(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(ju(n,i,a),n=n.sibling;n!==null;)ju(n,i,a),n=n.sibling}var Sn=null,Si=!1;function Tr(n,i,a){for(a=a.child;a!==null;)om(n,i,a),a=a.sibling}function om(n,i,a){if(Xe&&typeof Xe.onCommitFiberUnmount=="function")try{Xe.onCommitFiberUnmount(at,a)}catch{}switch(a.tag){case 5:Ln||Vs(a,i);case 6:var c=Sn,h=Si;Sn=null,Tr(n,i,a),Sn=c,Si=h,Sn!==null&&(Si?(n=Sn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Sn.removeChild(a.stateNode));break;case 18:Sn!==null&&(Si?(n=Sn,a=a.stateNode,n.nodeType===8?ru(n.parentNode,a):n.nodeType===1&&ru(n,a),Uo(n)):ru(Sn,a.stateNode));break;case 4:c=Sn,h=Si,Sn=a.stateNode.containerInfo,Si=!0,Tr(n,i,a),Sn=c,Si=h;break;case 0:case 11:case 14:case 15:if(!Ln&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var g=h,T=g.destroy;g=g.tag,T!==void 0&&((g&2)!==0||(g&4)!==0)&&Vu(a,i,T),h=h.next}while(h!==c)}Tr(n,i,a);break;case 1:if(!Ln&&(Vs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){Qt(a,i,F)}Tr(n,i,a);break;case 21:Tr(n,i,a);break;case 22:a.mode&1?(Ln=(c=Ln)||a.memoizedState!==null,Tr(n,i,a),Ln=c):Tr(n,i,a);break;default:Tr(n,i,a)}}function am(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new hv),i.forEach(function(c){var h=Mv.bind(null,n,c);a.has(c)||(a.add(c),c.then(h,h))})}}function Mi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var h=a[c];try{var g=n,T=i,F=T;e:for(;F!==null;){switch(F.tag){case 5:Sn=F.stateNode,Si=!1;break e;case 3:Sn=F.stateNode.containerInfo,Si=!0;break e;case 4:Sn=F.stateNode.containerInfo,Si=!0;break e}F=F.return}if(Sn===null)throw Error(t(160));om(g,T,h),Sn=null,Si=!1;var G=h.alternate;G!==null&&(G.return=null),h.return=null}catch(se){Qt(h,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)lm(i,n),i=i.sibling}function lm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Mi(i,n),Ni(n),c&4){try{ia(3,n,n.return),gl(3,n)}catch(qe){Qt(n,n.return,qe)}try{ia(5,n,n.return)}catch(qe){Qt(n,n.return,qe)}}break;case 1:Mi(i,n),Ni(n),c&512&&a!==null&&Vs(a,a.return);break;case 5:if(Mi(i,n),Ni(n),c&512&&a!==null&&Vs(a,a.return),n.flags&32){var h=n.stateNode;try{De(h,"")}catch(qe){Qt(n,n.return,qe)}}if(c&4&&(h=n.stateNode,h!=null)){var g=n.memoizedProps,T=a!==null?a.memoizedProps:g,F=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{F==="input"&&g.type==="radio"&&g.name!=null&&ft(h,g),rt(F,T);var se=rt(F,g);for(T=0;T<G.length;T+=2){var Me=G[T],Te=G[T+1];Me==="style"?et(h,Te):Me==="dangerouslySetInnerHTML"?fe(h,Te):Me==="children"?De(h,Te):L(h,Me,Te,se)}switch(F){case"input":gt(h,g);break;case"textarea":ve(h,g);break;case"select":var Se=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var Be=g.value;Be!=null?I(h,!!g.multiple,Be,!1):Se!==!!g.multiple&&(g.defaultValue!=null?I(h,!!g.multiple,g.defaultValue,!0):I(h,!!g.multiple,g.multiple?[]:"",!1))}h[Xo]=g}catch(qe){Qt(n,n.return,qe)}}break;case 6:if(Mi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,g=n.memoizedProps;try{h.nodeValue=g}catch(qe){Qt(n,n.return,qe)}}break;case 3:if(Mi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Uo(i.containerInfo)}catch(qe){Qt(n,n.return,qe)}break;case 4:Mi(i,n),Ni(n);break;case 13:Mi(i,n),Ni(n),h=n.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Yu=J())),c&4&&am(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(Ln=(se=Ln)||Me,Mi(i,n),Ln=se):Mi(i,n),Ni(n),c&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!Me&&(n.mode&1)!==0)for(Ge=n,Me=n.child;Me!==null;){for(Te=Ge=Me;Ge!==null;){switch(Se=Ge,Be=Se.child,Se.tag){case 0:case 11:case 14:case 15:ia(4,Se,Se.return);break;case 1:Vs(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){c=Se,a=Se.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(qe){Qt(c,a,qe)}}break;case 5:Vs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){dm(Te);continue}}Be!==null?(Be.return=Se,Ge=Be):dm(Te)}Me=Me.sibling}e:for(Me=null,Te=n;;){if(Te.tag===5){if(Me===null){Me=Te;try{h=Te.stateNode,se?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(F=Te.stateNode,G=Te.memoizedProps.style,T=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=Ve("display",T))}catch(qe){Qt(n,n.return,qe)}}}else if(Te.tag===6){if(Me===null)try{Te.stateNode.nodeValue=se?"":Te.memoizedProps}catch(qe){Qt(n,n.return,qe)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;Me===Te&&(Me=null),Te=Te.return}Me===Te&&(Me=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:Mi(i,n),Ni(n),c&4&&am(n);break;case 21:break;default:Mi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(rm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(De(h,""),c.flags&=-33);var g=sm(n);ju(n,g,h);break;case 3:case 4:var T=c.stateNode.containerInfo,F=sm(n);Wu(n,F,T);break;default:throw Error(t(161))}}catch(G){Qt(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function pv(n,i,a){Ge=n,cm(n)}function cm(n,i,a){for(var c=(n.mode&1)!==0;Ge!==null;){var h=Ge,g=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||ml;if(!T){var F=h.alternate,G=F!==null&&F.memoizedState!==null||Ln;F=ml;var se=Ln;if(ml=T,(Ln=G)&&!se)for(Ge=h;Ge!==null;)T=Ge,G=T.child,T.tag===22&&T.memoizedState!==null?hm(h):G!==null?(G.return=T,Ge=G):hm(h);for(;g!==null;)Ge=g,cm(g),g=g.sibling;Ge=h,ml=F,Ln=se}um(n)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,Ge=g):um(n)}}function um(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Ln||gl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Ln)if(a===null)c.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:yi(i.type,a.memoizedProps);c.componentDidUpdate(h,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=i.updateQueue;g!==null&&dp(i,g,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}dp(i,T,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var Me=se.memoizedState;if(Me!==null){var Te=Me.dehydrated;Te!==null&&Uo(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ln||i.flags&512&&Gu(i)}catch(Se){Qt(i,i.return,Se)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function dm(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function hm(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{gl(4,i)}catch(G){Qt(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(G){Qt(i,h,G)}}var g=i.return;try{Gu(i)}catch(G){Qt(i,g,G)}break;case 5:var T=i.return;try{Gu(i)}catch(G){Qt(i,T,G)}}}catch(G){Qt(i,i.return,G)}if(i===n){Ge=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Ge=F;break}Ge=i.return}}var mv=Math.ceil,_l=A.ReactCurrentDispatcher,Xu=A.ReactCurrentOwner,hi=A.ReactCurrentBatchConfig,bt=0,gn=null,tn=null,Mn=0,ei=0,Gs=yr(0),on=0,ra=null,Jr=0,vl=0,$u=0,sa=null,$n=null,Yu=0,Ws=1/0,Ki=null,xl=!1,qu=null,Cr=null,yl=!1,br=null,Sl=0,oa=0,Ku=null,Ml=-1,wl=0;function zn(){return(bt&6)!==0?J():Ml!==-1?Ml:Ml=J()}function Ar(n){return(n.mode&1)===0?1:(bt&2)!==0&&Mn!==0?Mn&-Mn:Q_.transition!==null?(wl===0&&(wl=zt()),wl):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:pf(n.type)),n)}function wi(n,i,a,c){if(50<oa)throw oa=0,Ku=null,Error(t(185));fn(n,a,c),((bt&2)===0||n!==gn)&&(n===gn&&((bt&2)===0&&(vl|=a),on===4&&Rr(n,Mn)),Yn(n,c),a===1&&bt===0&&(i.mode&1)===0&&(Ws=J()+500,Za&&Mr()))}function Yn(n,i){var a=n.callbackNode;Fn(n,i);var c=Cn(n,n===gn?Mn:0);if(c===0)a!==null&&R(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&R(a),i===1)n.tag===0?Z_(pm.bind(null,n)):Jf(pm.bind(null,n)),$_(function(){(bt&6)===0&&Mr()}),a=null;else{switch(Pi(c)){case 1:a=be;break;case 4:a=Ie;break;case 16:a=ze;break;case 536870912:a=lt;break;default:a=ze}a=Mm(a,fm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function fm(n,i){if(Ml=-1,wl=0,(bt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Cn(n,n===gn?Mn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=El(n,c);else{i=c;var h=bt;bt|=2;var g=gm();(gn!==n||Mn!==i)&&(Ki=null,Ws=J()+500,ts(n,i));do try{vv();break}catch(F){mm(n,F)}while(!0);pu(),_l.current=g,bt=h,tn!==null?i=0:(gn=null,Mn=0,i=on)}if(i!==0){if(i===2&&(h=Vi(n),h!==0&&(c=h,i=Zu(n,h))),i===1)throw a=ra,ts(n,0),Rr(n,c),Yn(n,J()),a;if(i===6)Rr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!gv(h)&&(i=El(n,c),i===2&&(g=Vi(n),g!==0&&(c=g,i=Zu(n,g))),i===1))throw a=ra,ts(n,0),Rr(n,c),Yn(n,J()),a;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ns(n,$n,Ki);break;case 3:if(Rr(n,c),(c&130023424)===c&&(i=Yu+500-J(),10<i)){if(Cn(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){zn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=iu(ns.bind(null,n,$n,Ki),i);break}ns(n,$n,Ki);break;case 4:if(Rr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var T=31-pt(c);g=1<<T,T=i[T],T>h&&(h=T),c&=~g}if(c=h,c=J()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*mv(c/1960))-c,10<c){n.timeoutHandle=iu(ns.bind(null,n,$n,Ki),c);break}ns(n,$n,Ki);break;case 5:ns(n,$n,Ki);break;default:throw Error(t(329))}}}return Yn(n,J()),n.callbackNode===a?fm.bind(null,n):null}function Zu(n,i){var a=sa;return n.current.memoizedState.isDehydrated&&(ts(n,i).flags|=256),n=El(n,i),n!==2&&(i=$n,$n=a,i!==null&&Qu(i)),n}function Qu(n){$n===null?$n=n:$n.push.apply($n,n)}function gv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var h=a[c],g=h.getSnapshot;h=h.value;try{if(!vi(g(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Rr(n,i){for(i&=~$u,i&=~vl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-pt(i),c=1<<a;n[a]=-1,i&=~c}}function pm(n){if((bt&6)!==0)throw Error(t(327));js();var i=Cn(n,0);if((i&1)===0)return Yn(n,J()),null;var a=El(n,i);if(n.tag!==0&&a===2){var c=Vi(n);c!==0&&(i=c,a=Zu(n,c))}if(a===1)throw a=ra,ts(n,0),Rr(n,i),Yn(n,J()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ns(n,$n,Ki),Yn(n,J()),null}function Ju(n,i){var a=bt;bt|=1;try{return n(i)}finally{bt=a,bt===0&&(Ws=J()+500,Za&&Mr())}}function es(n){br!==null&&br.tag===0&&(bt&6)===0&&js();var i=bt;bt|=1;var a=hi.transition,c=Ct;try{if(hi.transition=null,Ct=1,n)return n()}finally{Ct=c,hi.transition=a,bt=i,(bt&6)===0&&Mr()}}function ed(){ei=Gs.current,Wt(Gs)}function ts(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,X_(a)),tn!==null)for(a=tn.return;a!==null;){var c=a;switch(cu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&qa();break;case 3:Bs(),Wt(Wn),Wt(An),Mu();break;case 5:yu(c);break;case 4:Bs();break;case 13:Wt(Yt);break;case 19:Wt(Yt);break;case 10:mu(c.type._context);break;case 22:case 23:ed()}a=a.return}if(gn=n,tn=n=Pr(n.current,null),Mn=ei=i,on=0,ra=null,$u=vl=Jr=0,$n=sa=null,Kr!==null){for(i=0;i<Kr.length;i++)if(a=Kr[i],c=a.interleaved,c!==null){a.interleaved=null;var h=c.next,g=a.pending;if(g!==null){var T=g.next;g.next=h,c.next=T}a.pending=c}Kr=null}return n}function mm(n,i){do{var a=tn;try{if(pu(),al.current=dl,ll){for(var c=qt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}ll=!1}if(Qr=0,mn=sn=qt=null,Qo=!1,Jo=0,Xu.current=null,a===null||a.return===null){on=1,ra=i,tn=null;break}e:{var g=n,T=a.return,F=a,G=i;if(i=Mn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var se=G,Me=F,Te=Me.tag;if((Me.mode&1)===0&&(Te===0||Te===11||Te===15)){var Se=Me.alternate;Se?(Me.updateQueue=Se.updateQueue,Me.memoizedState=Se.memoizedState,Me.lanes=Se.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var Be=Bp(T);if(Be!==null){Be.flags&=-257,Hp(Be,T,F,g,i),Be.mode&1&&zp(g,se,i),i=Be,G=se;var je=i.updateQueue;if(je===null){var qe=new Set;qe.add(G),i.updateQueue=qe}else je.add(G);break e}else{if((i&1)===0){zp(g,se,i),td();break e}G=Error(t(426))}}else if($t&&F.mode&1){var Jt=Bp(T);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),Hp(Jt,T,F,g,i),hu(Hs(G,F));break e}}g=G=Hs(G,F),on!==4&&(on=2),sa===null?sa=[g]:sa.push(g),g=T;do{switch(g.tag){case 3:g.flags|=65536,i&=-i,g.lanes|=i;var Q=Fp(g,G,i);up(g,Q);break e;case 1:F=G;var X=g.type,ee=g.stateNode;if((g.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Cr===null||!Cr.has(ee)))){g.flags|=65536,i&=-i,g.lanes|=i;var Ae=Op(g,F,i);up(g,Ae);break e}}g=g.return}while(g!==null)}vm(a)}catch(Ke){i=Ke,tn===a&&a!==null&&(tn=a=a.return);continue}break}while(!0)}function gm(){var n=_l.current;return _l.current=dl,n===null?dl:n}function td(){(on===0||on===3||on===2)&&(on=4),gn===null||(Jr&268435455)===0&&(vl&268435455)===0||Rr(gn,Mn)}function El(n,i){var a=bt;bt|=2;var c=gm();(gn!==n||Mn!==i)&&(Ki=null,ts(n,i));do try{_v();break}catch(h){mm(n,h)}while(!0);if(pu(),bt=a,_l.current=c,tn!==null)throw Error(t(261));return gn=null,Mn=0,on}function _v(){for(;tn!==null;)_m(tn)}function vv(){for(;tn!==null&&!q();)_m(tn)}function _m(n){var i=Sm(n.alternate,n,ei);n.memoizedProps=n.pendingProps,i===null?vm(n):tn=i,Xu.current=null}function vm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=uv(a,i,ei),a!==null){tn=a;return}}else{if(a=dv(a,i),a!==null){a.flags&=32767,tn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,tn=null;return}}if(i=i.sibling,i!==null){tn=i;return}tn=i=n}while(i!==null);on===0&&(on=5)}function ns(n,i,a){var c=Ct,h=hi.transition;try{hi.transition=null,Ct=1,xv(n,i,a,c)}finally{hi.transition=h,Ct=c}return null}function xv(n,i,a,c){do js();while(br!==null);if((bt&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if(yn(n,g),n===gn&&(tn=gn=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||yl||(yl=!0,Mm(ze,function(){return js(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=hi.transition,hi.transition=null;var T=Ct;Ct=1;var F=bt;bt|=4,Xu.current=null,fv(n,a),lm(a,n),z_(tu),Ua=!!eu,tu=eu=null,n.current=a,pv(a),re(),bt=F,Ct=T,hi.transition=g}else n.current=a;if(yl&&(yl=!1,br=n,Sl=h),g=n.pendingLanes,g===0&&(Cr=null),wt(a.stateNode),Yn(n,J()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],c(h.value,{componentStack:h.stack,digest:h.digest});if(xl)throw xl=!1,n=qu,qu=null,n;return(Sl&1)!==0&&n.tag!==0&&js(),g=n.pendingLanes,(g&1)!==0?n===Ku?oa++:(oa=0,Ku=n):oa=0,Mr(),null}function js(){if(br!==null){var n=Pi(Sl),i=hi.transition,a=Ct;try{if(hi.transition=null,Ct=16>n?16:n,br===null)var c=!1;else{if(n=br,br=null,Sl=0,(bt&6)!==0)throw Error(t(331));var h=bt;for(bt|=4,Ge=n.current;Ge!==null;){var g=Ge,T=g.child;if((Ge.flags&16)!==0){var F=g.deletions;if(F!==null){for(var G=0;G<F.length;G++){var se=F[G];for(Ge=se;Ge!==null;){var Me=Ge;switch(Me.tag){case 0:case 11:case 15:ia(8,Me,g)}var Te=Me.child;if(Te!==null)Te.return=Me,Ge=Te;else for(;Ge!==null;){Me=Ge;var Se=Me.sibling,Be=Me.return;if(im(Me),Me===se){Ge=null;break}if(Se!==null){Se.return=Be,Ge=Se;break}Ge=Be}}}var je=g.alternate;if(je!==null){var qe=je.child;if(qe!==null){je.child=null;do{var Jt=qe.sibling;qe.sibling=null,qe=Jt}while(qe!==null)}}Ge=g}}if((g.subtreeFlags&2064)!==0&&T!==null)T.return=g,Ge=T;else e:for(;Ge!==null;){if(g=Ge,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:ia(9,g,g.return)}var Q=g.sibling;if(Q!==null){Q.return=g.return,Ge=Q;break e}Ge=g.return}}var X=n.current;for(Ge=X;Ge!==null;){T=Ge;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,Ge=ee;else e:for(T=X;Ge!==null;){if(F=Ge,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:gl(9,F)}}catch(Ke){Qt(F,F.return,Ke)}if(F===T){Ge=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Ge=Ae;break e}Ge=F.return}}if(bt=h,Mr(),Xe&&typeof Xe.onPostCommitFiberRoot=="function")try{Xe.onPostCommitFiberRoot(at,n)}catch{}c=!0}return c}finally{Ct=a,hi.transition=i}}return!1}function xm(n,i,a){i=Hs(a,i),i=Fp(n,i,1),n=Er(n,i,1),i=zn(),n!==null&&(fn(n,1,i),Yn(n,i))}function Qt(n,i,a){if(n.tag===3)xm(n,n,a);else for(;i!==null;){if(i.tag===3){xm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Cr===null||!Cr.has(c))){n=Hs(a,n),n=Op(i,n,1),i=Er(i,n,1),n=zn(),i!==null&&(fn(i,1,n),Yn(i,n));break}}i=i.return}}function yv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=zn(),n.pingedLanes|=n.suspendedLanes&a,gn===n&&(Mn&a)===a&&(on===4||on===3&&(Mn&130023424)===Mn&&500>J()-Yu?ts(n,0):$u|=a),Yn(n,i)}function ym(n,i){i===0&&((n.mode&1)===0?i=1:(i=Zt,Zt<<=1,(Zt&130023424)===0&&(Zt=4194304)));var a=zn();n=$i(n,i),n!==null&&(fn(n,i,a),Yn(n,a))}function Sv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),ym(n,a)}function Mv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),ym(n,a)}var Sm;Sm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Wn.current)Xn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Xn=!1,cv(n,i,a);Xn=(n.flags&131072)!==0}else Xn=!1,$t&&(i.flags&1048576)!==0&&ep(i,Ja,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;pl(n,i),n=i.pendingProps;var h=Is(i,An.current);zs(i,a),h=Tu(null,i,c,n,h,a);var g=Cu();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,jn(c)?(g=!0,Ka(i)):g=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,vu(i),h.updater=hl,i.stateNode=h,h._reactInternals=i,Du(i,c,n,a),i=ku(null,i,c,!0,g,a)):(i.tag=0,$t&&g&&lu(i),On(null,i,h,a),i=i.child),i;case 16:c=i.elementType;e:{switch(pl(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=Ev(c),n=yi(c,n),h){case 0:i=Uu(null,i,c,n,a);break e;case 1:i=$p(null,i,c,n,a);break e;case 11:i=Vp(null,i,c,n,a);break e;case 14:i=Gp(null,i,c,yi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:yi(c,h),Uu(n,i,c,h,a);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:yi(c,h),$p(n,i,c,h,a);case 3:e:{if(Yp(i),n===null)throw Error(t(387));c=i.pendingProps,g=i.memoizedState,h=g.element,cp(n,i),sl(i,c,null,a);var T=i.memoizedState;if(c=T.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){h=Hs(Error(t(423)),i),i=qp(n,i,c,a,h);break e}else if(c!==h){h=Hs(Error(t(424)),i),i=qp(n,i,c,a,h);break e}else for(Jn=xr(i.stateNode.containerInfo.firstChild),Qn=i,$t=!0,xi=null,a=ap(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ks(),c===h){i=qi(n,i,a);break e}On(n,i,c,a)}i=i.child}return i;case 5:return hp(i),n===null&&du(i),c=i.type,h=i.pendingProps,g=n!==null?n.memoizedProps:null,T=h.children,nu(c,h)?T=null:g!==null&&nu(c,g)&&(i.flags|=32),Xp(n,i),On(n,i,T,a),i.child;case 6:return n===null&&du(i),null;case 13:return Kp(n,i,a);case 4:return xu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Fs(i,null,c,a):On(n,i,c,a),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:yi(c,h),Vp(n,i,c,h,a);case 7:return On(n,i,i.pendingProps,a),i.child;case 8:return On(n,i,i.pendingProps.children,a),i.child;case 12:return On(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,g=i.memoizedProps,T=h.value,Ht(nl,c._currentValue),c._currentValue=T,g!==null)if(vi(g.value,T)){if(g.children===h.children&&!Wn.current){i=qi(n,i,a);break e}}else for(g=i.child,g!==null&&(g.return=i);g!==null;){var F=g.dependencies;if(F!==null){T=g.child;for(var G=F.firstContext;G!==null;){if(G.context===c){if(g.tag===1){G=Yi(-1,a&-a),G.tag=2;var se=g.updateQueue;if(se!==null){se=se.shared;var Me=se.pending;Me===null?G.next=G:(G.next=Me.next,Me.next=G),se.pending=G}}g.lanes|=a,G=g.alternate,G!==null&&(G.lanes|=a),gu(g.return,a,i),F.lanes|=a;break}G=G.next}}else if(g.tag===10)T=g.type===i.type?null:g.child;else if(g.tag===18){if(T=g.return,T===null)throw Error(t(341));T.lanes|=a,F=T.alternate,F!==null&&(F.lanes|=a),gu(T,a,i),T=g.sibling}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===i){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}On(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,zs(i,a),h=ui(h),c=c(h),i.flags|=1,On(n,i,c,a),i.child;case 14:return c=i.type,h=yi(c,i.pendingProps),h=yi(c.type,h),Gp(n,i,c,h,a);case 15:return Wp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:yi(c,h),pl(n,i),i.tag=1,jn(c)?(n=!0,Ka(i)):n=!1,zs(i,a),Up(i,c,h),Du(i,c,h,a),ku(null,i,c,!0,n,a);case 19:return Qp(n,i,a);case 22:return jp(n,i,a)}throw Error(t(156,i.tag))};function Mm(n,i){return Da(n,i)}function wv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(n,i,a,c){return new wv(n,i,a,c)}function nd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Ev(n){if(typeof n=="function")return nd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===de)return 14}return 2}function Pr(n,i){var a=n.alternate;return a===null?(a=fi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Tl(n,i,a,c,h,g){var T=2;if(c=n,typeof n=="function")nd(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case U:return is(a.children,h,g,i);case H:T=8,h|=8;break;case P:return n=fi(12,a,i,h|2),n.elementType=P,n.lanes=g,n;case $:return n=fi(13,a,i,h),n.elementType=$,n.lanes=g,n;case ae:return n=fi(19,a,i,h),n.elementType=ae,n.lanes=g,n;case le:return Cl(a,h,g,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case O:T=9;break e;case Z:T=11;break e;case de:T=14;break e;case oe:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=fi(T,a,i,h),i.elementType=n,i.type=c,i.lanes=g,i}function is(n,i,a,c){return n=fi(7,n,c,i),n.lanes=a,n}function Cl(n,i,a,c){return n=fi(22,n,c,i),n.elementType=le,n.lanes=a,n.stateNode={isHidden:!1},n}function id(n,i,a){return n=fi(6,n,null,i),n.lanes=a,n}function rd(n,i,a){return i=fi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Tv(n,i,a,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bn(0),this.expirationTimes=bn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function sd(n,i,a,c,h,g,T,F,G){return n=new Tv(n,i,a,F,G),i===1?(i=1,g===!0&&(i|=8)):i=0,g=fi(3,null,null,i),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},vu(g),n}function Cv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:k,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function wm(n){if(!n)return Sr;n=n._reactInternals;e:{if(Ri(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(jn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(jn(a))return Zf(n,a,i)}return i}function Em(n,i,a,c,h,g,T,F,G){return n=sd(a,c,!0,n,h,g,T,F,G),n.context=wm(null),a=n.current,c=zn(),h=Ar(a),g=Yi(c,h),g.callback=i??null,Er(a,g,h),n.current.lanes=h,fn(n,h,c),Yn(n,c),n}function bl(n,i,a,c){var h=i.current,g=zn(),T=Ar(h);return a=wm(a),i.context===null?i.context=a:i.pendingContext=a,i=Yi(g,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Er(h,i,T),n!==null&&(wi(n,h,T,g),rl(n,h,T)),T}function Al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Tm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function od(n,i){Tm(n,i),(n=n.alternate)&&Tm(n,i)}function bv(){return null}var Cm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ad(n){this._internalRoot=n}Rl.prototype.render=ad.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));bl(n,i,null,null)},Rl.prototype.unmount=ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;es(function(){bl(null,n,null,null)}),i[Gi]=null}};function Rl(n){this._internalRoot=n}Rl.prototype.unstable_scheduleHydration=function(n){if(n){var i=cf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<gr.length&&i!==0&&i<gr[a].priority;a++);gr.splice(a,0,n),a===0&&hf(n)}};function ld(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Pl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function bm(){}function Av(n,i,a,c,h){if(h){if(typeof c=="function"){var g=c;c=function(){var se=Al(T);g.call(se)}}var T=Em(i,c,n,0,null,!1,!1,"",bm);return n._reactRootContainer=T,n[Gi]=T.current,Wo(n.nodeType===8?n.parentNode:n),es(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var F=c;c=function(){var se=Al(G);F.call(se)}}var G=sd(n,0,!1,null,null,!1,!1,"",bm);return n._reactRootContainer=G,n[Gi]=G.current,Wo(n.nodeType===8?n.parentNode:n),es(function(){bl(i,G,a,c)}),G}function Ll(n,i,a,c,h){var g=a._reactRootContainer;if(g){var T=g;if(typeof h=="function"){var F=h;h=function(){var G=Al(T);F.call(G)}}bl(i,T,n,h)}else T=Av(a,i,n,h,c);return Al(T)}af=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=Mt(i.pendingLanes);a!==0&&(pn(i,a|1),Yn(i,J()),(bt&6)===0&&(Ws=J()+500,Mr()))}break;case 13:es(function(){var c=$i(n,1);if(c!==null){var h=zn();wi(c,n,1,h)}}),od(n,1)}},Ic=function(n){if(n.tag===13){var i=$i(n,134217728);if(i!==null){var a=zn();wi(i,n,134217728,a)}od(n,134217728)}},lf=function(n){if(n.tag===13){var i=Ar(n),a=$i(n,i);if(a!==null){var c=zn();wi(a,n,i,c)}od(n,i)}},cf=function(){return Ct},uf=function(n,i){var a=Ct;try{return Ct=n,i()}finally{Ct=a}},Le=function(n,i,a){switch(i){case"input":if(gt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var h=Ya(c);if(!h)throw Error(t(90));ht(c),gt(c,h)}}}break;case"textarea":ve(n,a);break;case"select":i=a.value,i!=null&&I(n,!!a.multiple,i,!1)}},Vt=Ju,rn=es;var Rv={usingClientEntryPoint:!1,Events:[$o,Ls,Ya,ke,dt,Ju]},aa={findFiberByHostInstance:Xr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pv={bundleType:aa.bundleType,version:aa.version,rendererPackageName:aa.rendererPackageName,rendererConfig:aa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Pa(n),n===null?null:n.stateNode},findFiberByHostInstance:aa.findFiberByHostInstance||bv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Dl.isDisabled&&Dl.supportsFiber)try{at=Dl.inject(Pv),Xe=Dl}catch{}}return qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rv,qn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ld(i))throw Error(t(200));return Cv(n,i,null,a)},qn.createRoot=function(n,i){if(!ld(n))throw Error(t(299));var a=!1,c="",h=Cm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=sd(n,1,!1,null,null,a,!1,c,h),n[Gi]=i.current,Wo(n.nodeType===8?n.parentNode:n),new ad(i)},qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Pa(i),n=n===null?null:n.stateNode,n},qn.flushSync=function(n){return es(n)},qn.hydrate=function(n,i,a){if(!Pl(i))throw Error(t(200));return Ll(null,n,i,!0,a)},qn.hydrateRoot=function(n,i,a){if(!ld(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,h=!1,g="",T=Cm;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Em(i,null,n,1,a??null,h,!1,g,T),n[Gi]=i.current,Wo(n),c)for(n=0;n<c.length;n++)a=c[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new Rl(i)},qn.render=function(n,i,a){if(!Pl(i))throw Error(t(200));return Ll(null,n,i,!1,a)},qn.unmountComponentAtNode=function(n){if(!Pl(n))throw Error(t(40));return n._reactRootContainer?(es(function(){Ll(null,null,n,!1,function(){n._reactRootContainer=null,n[Gi]=null})}),!0):!1},qn.unstable_batchedUpdates=Ju,qn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Pl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ll(n,i,a,!1,c)},qn.version="18.3.1-next-f1338f8080-20240426",qn}var Um;function zv(){if(Um)return dd.exports;Um=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),dd.exports=Ov(),dd.exports}var km;function Bv(){if(km)return Il;km=1;var s=zv();return Il.createRoot=s.createRoot,Il.hydrateRoot=s.hydrateRoot,Il}var Hv=Bv();const Vv=i0(Hv),_i=[{id:"dp",name:"Dynamic Programming",shortName:"DP Citadel",gridX:-1,gridZ:-1,color:"#06b6d4",glowColor:"#22d3ee",tags:["dp","bitmasks","probabilities"],description:"Memoization towers, state-transition skybridges & optimal substructure spires."},{id:"graphs",name:"Graphs & Trees",shortName:"Graph Nexus",gridX:0,gridZ:-1,color:"#10b981",glowColor:"#34d399",tags:["graphs","trees","dfs and similar","shortest paths","dsu","flows","graph matchings"],description:"Connected hubs, BFS boulevards & spanning-tree monoliths."},{id:"greedy",name:"Greedy & Constructive",shortName:"Greedy Spire",gridX:1,gridZ:-1,color:"#f59e0b",glowColor:"#fbbf24",tags:["greedy","sortings","constructive algorithms","two pointers"],description:"High-efficiency intervals, optimal-choice towers & rapid-rise blocks."},{id:"math",name:"Math & Number Theory",shortName:"Math Observatory",gridX:-1,gridZ:0,color:"#a855f7",glowColor:"#c084fc",tags:["math","number theory","combinatorics","geometry","matrices","fft","chinese remainder theorem"],description:"Prime observatories, modular domes & geometric skyscrapers."},{id:"binary_search",name:"Binary Search & D&C",shortName:"Binary Gate",gridX:1,gridZ:0,color:"#f43f5e",glowColor:"#fb7185",tags:["binary search","ternary search","divide and conquer","meet-in-the-middle"],description:"Logarithmic twin towers, search-space arches & precision spires."},{id:"strings",name:"Strings & Hashing",shortName:"String Plaza",gridX:-1,gridZ:1,color:"#fb923c",glowColor:"#fdba74",tags:["strings","hashing","string suffix structures","expression parsing"],description:"Prefix-function arcades, trie towers & rolling-hash monoliths."},{id:"data_structures",name:"Data Structures",shortName:"Segment Core",gridX:0,gridZ:1,color:"#3b82f6",glowColor:"#60a5fa",tags:["data structures","hashing","schedules"],description:"Segment-tree tiers, Fenwick pillars & persistent memory vaults."},{id:"implementation",name:"Core Foundations",shortName:"Logic Quarter",gridX:1,gridZ:1,color:"#14b8a6",glowColor:"#2dd4bf",tags:["implementation","brute force","games","interactive","2-sat","*special"],description:"Simulation blocks, constructive plazas & foundational code houses."}],cn=124,ln=50,si=[{min:0,max:1199,rankTitle:"Newbie",rankColor:"#94a3b8",cityLevel:"Village",vehicleId:"walk",vehicleName:"On Foot (Runner)",speed:14},{min:1200,max:1399,rankTitle:"Pupil",rankColor:"#22c55e",cityLevel:"Small Town",vehicleId:"bicycle",vehicleName:"Neon Cycle",speed:22},{min:1400,max:1599,rankTitle:"Specialist",rankColor:"#06b6d4",cityLevel:"Town",vehicleId:"auto",vehicleName:"Cyber Auto / Scooter",speed:30},{min:1600,max:1899,rankTitle:"Expert",rankColor:"#3b82f6",cityLevel:"City",vehicleId:"car",vehicleName:"Street Sedan",speed:40},{min:1900,max:2099,rankTitle:"Candidate Master",rankColor:"#a855f7",cityLevel:"Large City",vehicleId:"sportscar",vehicleName:"Apex Supercar",speed:54},{min:2100,max:2399,rankTitle:"Master / IM",rankColor:"#f59e0b",cityLevel:"Metropolis",vehicleId:"helicopter",vehicleName:"Skyline Rotor",speed:60,canFly:!0},{min:2400,max:9999,rankTitle:"Grandmaster",rankColor:"#ef4444",cityLevel:"Megacity",vehicleId:"jet",vehicleName:"Apex Supersonic Jet",speed:78,canFly:!0}];function Gv(s=800){const e=Number(s)||0;return si.find(t=>e>=t.min&&e<=t.max)||si[0]}function Wv(s){const e=s||1e3;return e<1200?1:e<1800?2:3}function jv(s){return s<5?{stage:1,name:"Foundation",subtitle:"Basic foundation, construction barriers & small structure",badgeColor:"#f59e0b"}:s<15?{stage:2,name:"Development",subtitle:"Multi-floor structures, illuminated windows & modern trim",badgeColor:"#38bdf8"}:s<60?{stage:3,name:"Expansion",subtitle:"Sleek glass towers, circuit facades & skyline lighting",badgeColor:"#a855f7"}:{stage:4,name:"Landmark",subtitle:"Iconic megastructure, rooftop spires, rings & skyline beacons",badgeColor:"#10b981"}}function Xv(s){return Math.min(6+3.7*Math.sqrt(Math.max(0,s)),80)}function $v(s){return .28+.58*((Math.max(800,Math.min(3200,s||1e3))-800)/2400)}function Yv(s,e){return Math.max(2.6,s*$v(e))}function Fm(s=[]){for(const e of s){const t=e.toLowerCase();for(const r of _i)if(r.tags.includes(t))return r.id}return"implementation"}const qv={technicalaa115:{rating:1285,maxRating:1340,rank:"pupil",solvedCounts:{dp:12,graphs:9,greedy:22,math:16,binary_search:7,strings:5,data_structures:10,implementation:28}},tourist:{rating:3742,maxRating:3979,rank:"legendary grandmaster",solvedCounts:{dp:115,graphs:98,greedy:130,math:125,binary_search:64,strings:52,data_structures:105,implementation:140}},jiangly:{rating:3820,maxRating:4039,rank:"legendary grandmaster",solvedCounts:{dp:108,graphs:92,greedy:120,math:118,binary_search:58,strings:48,data_structures:110,implementation:122}},newbie_dev:{rating:950,maxRating:1020,rank:"newbie",solvedCounts:{dp:1,graphs:0,greedy:5,math:3,binary_search:1,strings:2,data_structures:1,implementation:10}}};function xc(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Om(s){const e=s.toLowerCase(),t=qv[e]||{rating:1480,maxRating:1550,rank:"specialist",solvedCounts:{dp:18,graphs:14,greedy:26,math:20,binary_search:11,strings:8,data_structures:15,implementation:30}},r=Math.floor(Date.now()/1e3),o=[];let l=1e5;for(const u of _i){const d=t.solvedCounts[u.id]??10;for(let f=0;f<d;f++){const p=xc(`${s}-${u.id}-${f}`),_=1500+p%500,v=["A","B","C","D","E","F"][Math.min(5,Math.floor(f/Math.max(1,d)*5))],x=800+Math.floor(f/Math.max(1,d)*Math.min(1800,t.rating-400)),S=Math.round(x/100)*100,w=(d-f)*3+p%5;o.push({id:l++,creationTimeSeconds:r-w*86400,verdict:"OK",programmingLanguage:"GNU C++20",problem:{contestId:_,index:v,name:`${u.shortName.split(" ")[0]} Challenge #${f+1}`,rating:Math.max(800,S),tags:[u.tags[0]]}})}d>0&&o.push({id:l++,creationTimeSeconds:r-2*86400,verdict:"WRONG_ANSWER",programmingLanguage:"GNU C++20",problem:{contestId:1980+xc(u.id)%50,index:"D",name:`Unsolved ${u.shortName} Frontier`,rating:Math.min(2600,t.rating+300),tags:[u.tags[0]]}})}return{source:"demo",fetchedAt:Date.now(),user:{handle:s,rating:t.rating,maxRating:t.maxRating,rank:t.rank,maxRank:t.rank,avatar:"",contribution:12,friendOfCount:24},submissions:o,contests:Array.from({length:Math.max(3,Math.floor(t.rating/220))},(u,d)=>({contestId:1800+d*7,contestName:`Codeforces Round #${900+d}`,rank:1200-d*40,oldRating:Math.max(800,t.rating-120+d*15),newRating:Math.max(800,t.rating-100+d*20),ratingUpdateTimeSeconds:r-(30-d)*86400*7}))}}async function Kv(s,{forceDemo:e=!1}={}){var r;const t=s.trim();if(!t)throw new Error("Please enter a Codeforces handle.");if(e)return Nl(Om(t));try{const o=await fetch(`/api/cf/${encodeURIComponent(t)}`);if(o.ok){const l=await o.json();return Nl(l)}if(o.status===404){const l=await o.json().catch(()=>({}));throw new Error(l.error||`Handle "${t}" was not found on Codeforces.`)}}catch(o){if(o.message&&o.message.includes("not found"))throw o}try{const[o,l,u]=await Promise.all([fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(t)}`).then(d=>d.json()),fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(t)}&from=1&count=2000`).then(d=>d.json()),fetch(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(t)}`).then(d=>d.json())]);if(o.status==="OK"&&((r=o.result)!=null&&r.length)){const d=o.result[0];return Nl({source:"live-direct",fetchedAt:Date.now(),user:{handle:d.handle,rating:d.rating??800,maxRating:d.maxRating??d.rating??800,rank:d.rank??"unrated",maxRank:d.maxRank??d.rank??"unrated",avatar:d.titlePhoto||d.avatar||"",contribution:d.contribution??0,friendOfCount:d.friendOfCount??0},submissions:l.status==="OK"?l.result:[],contests:u.status==="OK"?u.result:[]})}if(o.status==="FAILED")throw new Error(o.comment||`Handle "${t}" not found on Codeforces.`)}catch(o){if(o.message&&o.message.toLowerCase().includes("not found"))throw o}return Nl(Om(t))}function Nl(s){const e=s.user,t=Gv(e.rating),r=new Map,o=new Map,l=[...s.submissions||[]].sort((w,M)=>(w.creationTimeSeconds||0)-(M.creationTimeSeconds||0));for(const w of l){const M=w.problem;if(!M||!M.name)continue;const y=M.contestId?`${M.contestId}-${M.index}`:M.name;w.verdict==="OK"?(r.has(y)||r.set(y,{key:y,contestId:M.contestId,index:M.index||"",name:M.name,rating:M.rating||1e3,tags:M.tags||[],solvedAt:w.creationTimeSeconds||0,language:w.programmingLanguage||"C++",districtId:Fm(M.tags||[]),weight:Wv(M.rating),status:"solved",url:M.contestId?`https://codeforces.com/problemset/problem/${M.contestId}/${M.index}`:"https://codeforces.com/problemset"}),o.delete(y)):!r.has(y)&&!o.has(y)&&o.set(y,{key:y,contestId:M.contestId,index:M.index||"",name:M.name,rating:M.rating||1100,tags:M.tags||[],solvedAt:w.creationTimeSeconds||0,language:w.programmingLanguage||"C++",districtId:Fm(M.tags||[]),weight:0,status:"attempted",url:M.contestId?`https://codeforces.com/problemset/problem/${M.contestId}/${M.index}`:"https://codeforces.com/problemset"})}const u=Array.from(r.values()),d=Array.from(o.values()),f=new Set(u.map(w=>Math.floor(w.solvedAt/86400))),p=Math.floor(Date.now()/1e3),_=p-30*86400,v={},x=[];for(const w of _i){const M=w.gridX*cn,y=w.gridZ*cn,m=u.filter(C=>C.districtId===w.id),D=d.filter(C=>C.districtId===w.id).slice(0,10),L=m.reduce((C,O)=>C+O.weight,0),A=jv(L),N=Xv(L),k={id:`landmark-${w.id}`,isLandmark:!0,districtId:w.id,districtName:w.name,shortName:w.shortName,x:M,z:y,width:11,depth:11,height:N,stage:A.stage,stageName:A.name,points:L,solvedCount:m.length,color:w.color,glowColor:w.glowColor,name:`${w.shortName} Monument`,rating:Math.round(m.length?m.reduce((C,O)=>C+O.rating,0)/m.length:800),tags:w.tags.slice(0,3),status:L>0?"landmark":"empty"};x.push(k);const U=[];for(let C=-40;C<=40;C+=10)for(let O=-40;O<=40;O+=10){if(Math.abs(C)<9||Math.abs(O)<9)continue;const Z=Math.hypot(C,O);U.push({gx:C,gz:O,distFromCenter:Z})}U.sort((C,O)=>C.distFromCenter-O.distFromCenter);let H=m;if(m.length>U.length){const C=[...m],O=C.length/U.length;H=[];for(let Z=0;Z<U.length;Z++)H.push(C[Math.floor(Z*O)])}H.forEach((C,O)=>{const Z=U[O];if(!Z)return;const $=xc(C.key),ae=Yv(N,C.rating),de=5.4+$%3*.9,oe=5.4+($>>3)%3*.9;let le=1;C.rating>=2200?le=4:C.rating>=1800?le=3:C.rating>=1200?le=2:le=Math.min(2,A.stage),x.push({id:`prob-${C.key}`,isLandmark:!1,districtId:w.id,districtName:w.name,x:M+Z.gx,z:y+Z.gz,width:de,depth:oe,height:ae,archTier:le,districtStage:A.stage,isRecent:C.solvedAt>=_,seed:$,color:w.color,glowColor:w.glowColor,...C})});const P=H.length;D.forEach((C,O)=>{const Z=U[P+O];if(!Z)return;const $=xc(C.key);x.push({id:`att-${C.key}`,isLandmark:!1,isConstruction:!0,districtId:w.id,districtName:w.name,x:M+Z.gx,z:y+Z.gz,width:6.4,depth:6.4,height:3.4,archTier:1,districtStage:1,isRecent:!1,seed:$,color:"#f59e0b",glowColor:"#fbbf24",...C})}),v[w.id]={...w,centerX:M,centerZ:y,halfSize:ln,solvedCount:m.length,attemptedCount:D.length,points:L,stage:A.stage,stageName:A.name,stageSubtitle:A.subtitle,stageBadgeColor:A.badgeColor,landmarkHeight:N,fogged:m.length===0}}const S=Object.values(v).reduce((w,M)=>w+M.points,0);return{source:s.source||"live",cached:!!s.cached,user:e,tier:t,totalSolved:u.length,totalAttempted:d.length,totalPoints:S,activeDays:f.size,contests:s.contests||[],districtStats:v,buildings:x,minSolvedAt:u.length?u[0].solvedAt:p-86400*30,maxSolvedAt:u.length?u[u.length-1].solvedAt:p}}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),r0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=it.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},f)=>it.createElement("svg",{ref:f,...Qv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:r0("lucide",o),...d},[...u.map(([p,_])=>it.createElement(p,_)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const St=(s,e)=>{const t=it.forwardRef(({className:r,...o},l)=>it.createElement(Jv,{ref:l,iconNode:e,className:r0(`lucide-${Zv(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],s0=St("ArrowLeft",ex);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],nx=St("Calendar",tx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],rx=St("Camera",ix);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],ox=St("Car",sx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],lx=St("Check",ax);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ux=St("ChevronDown",cx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],hx=St("ChevronUp",dx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],px=St("CircleCheck",fx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],gx=St("CircleX",mx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],vx=St("Clock",_x);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Vh=St("Compass",xx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yx=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Sx=St("Copy",yx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],wx=St("ExternalLink",Mx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Tx=St("Eye",Ex);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z",key:"i9b6wo"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15",key:"1cm3nv"}]],bx=St("Flag",Cx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Rx=St("KeyRound",Ax);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Lx=St("LoaderCircle",Px);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dx=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],o0=St("LockOpen",Dx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],a0=St("Lock",Ix);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nx=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],l0=St("MapPin",Nx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],kx=St("Map",Ux);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],Ox=St("MessageSquare",Fx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],Bx=St("Moon",zx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Vx=St("Play",Hx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],Wx=St("Send",Gx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Xx=St("Shield",jx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Yx=St("Sparkles",$x);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Kx=St("Square",qx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Qx=St("Sun",Zx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=[["path",{d:"M12 2v8",key:"1q4o3n"}],["path",{d:"m4.93 10.93 1.41 1.41",key:"2a7f42"}],["path",{d:"M2 18h2",key:"j10viu"}],["path",{d:"M20 18h2",key:"wocana"}],["path",{d:"m19.07 10.93-1.41 1.41",key:"15zs5n"}],["path",{d:"M22 22H2",key:"19qnx5"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}],["path",{d:"M16 18a4 4 0 0 0-8 0",key:"1lzouq"}]],ey=St("Sunrise",Jx);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]],ny=St("Terminal",ty);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],ry=St("Trophy",iy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],c0=St("Users",sy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],ay=St("WifiOff",oy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],cy=St("Wifi",ly);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],bc=St("X",uy);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],hy=St("Zap",dy),fy=["technicalaa115","tourist","jiangly","newbie_dev"];function py({onLoginSuccess:s}){const[e,t]=it.useState("technicalaa115"),[r,o]=it.useState(!1),[l,u]=it.useState("");async function d(f,p=null){f&&f.preventDefault();const _=(p??e).trim();if(!_){u("Enter your Codeforces handle to enter the city.");return}u(""),o(!0);try{await s(_)}catch(v){u(v.message||"Could not load Codeforces profile.")}finally{o(!1)}}return E.jsxs("div",{className:"screen-backdrop",style:{justifyContent:"center"},children:[E.jsx("div",{className:"grid-overlay"}),E.jsx("div",{className:"scanlines"}),E.jsxs("svg",{viewBox:"0 0 1440 320",preserveAspectRatio:"none",style:{position:"fixed",bottom:0,left:0,width:"100%",height:"38vh",pointerEvents:"none",opacity:.38,zIndex:0},children:[E.jsx("defs",{children:E.jsxs("linearGradient",{id:"skylineGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[E.jsx("stop",{offset:"0%",stopColor:"#38bdf8",stopOpacity:"0.45"}),E.jsx("stop",{offset:"100%",stopColor:"#060913",stopOpacity:"0.95"})]})}),E.jsx("path",{fill:"url(#skylineGrad)",d:"M0,320 L0,230 L48,230 L48,170 L96,170 L96,245 L140,245 L140,120 L195,120 L195,210 L240,210 L240,95 L290,75 L340,95 L340,220 L395,220 L395,155 L460,155 L460,240 L515,240 L515,60 L565,30 L615,60 L615,205 L675,205 L675,135 L730,135 L730,225 L790,225 L790,85 L845,85 L845,190 L910,190 L910,45 L965,45 L965,215 L1035,215 L1035,140 L1100,140 L1100,230 L1160,230 L1160,105 L1220,105 L1220,195 L1285,195 L1285,150 L1350,150 L1350,240 L1440,240 L1440,320 Z"})]}),E.jsxs("div",{className:"hero-login-wrap",children:[E.jsxs("div",{className:"brand-pill",style:{borderColor:"rgba(168,85,247,0.45)",color:"#d8b4fe"},children:[E.jsx(Yx,{size:14}),"Codeforces 3D Universe"]}),E.jsx("h1",{className:"glitch-title","data-text":"CODEVERSE",style:{fontSize:"clamp(3rem, 7.5vw, 5.4rem)",lineHeight:1},children:"CODEVERSE"}),E.jsx("p",{style:{color:"#cbd5e1",fontSize:"1.05rem",lineHeight:1.55,maxWidth:520},children:"Your competitive programming journey rebuilt as a living 3D cyber-city. Explore your districts, unlock faster rides, and race friends through code checkpoints."}),E.jsx("div",{className:"glass-panel hero-terminal-card",children:E.jsxs("form",{onSubmit:f=>d(f),style:{display:"flex",flexDirection:"column",gap:14,textAlign:"left"},children:[E.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[E.jsx("label",{htmlFor:"cf-handle-input",className:"font-cyber",style:{fontSize:"0.76rem",fontWeight:700,color:"#7dd3fc",letterSpacing:"0.1em"},children:"CODEFORCES HANDLE"}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.72rem",color:"#64748b"},children:"NO PASSWORD NEEDED"})]}),E.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[E.jsx("input",{id:"cf-handle-input",type:"text",className:"input-box font-mono",placeholder:"Enter handle (e.g. tourist)",value:e,onChange:f=>t(f.target.value),disabled:r,style:{flex:1,minWidth:220}}),E.jsx("button",{type:"submit",className:"btn btn-primary font-cyber",style:{minWidth:168,letterSpacing:"0.06em",fontSize:"0.86rem"},disabled:r,children:r?E.jsxs(E.Fragment,{children:[E.jsx(Lx,{size:17,className:"spin"}),"SYNCING..."]}):E.jsxs(E.Fragment,{children:[E.jsx(ny,{size:17}),"ENTER CITY"]})})]}),l&&E.jsx("div",{style:{padding:"10px 14px",borderRadius:10,background:"rgba(244, 63, 94, 0.14)",border:"1px solid rgba(244, 63, 94, 0.45)",color:"#fda4af",fontSize:"0.84rem"},children:l}),E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,paddingTop:4},children:[E.jsx("span",{style:{fontSize:"0.74rem",color:"#64748b"},children:"Try a handle right away:"}),E.jsx("div",{className:"preset-row",children:fy.map(f=>E.jsxs("button",{type:"button",className:"preset-chip",onClick:()=>{t(f),d(null,f)},disabled:r,children:["@",f]},f))})]})]})}),E.jsxs("div",{className:"font-mono",style:{display:"flex",gap:20,flexWrap:"wrap",justifyContent:"center",fontSize:"0.76rem",color:"#64748b"},children:[E.jsx("span",{children:"[ 01 ] CITY ROAM"}),E.jsx("span",{children:"[ 02 ] FOCUSED DISTRICT LOCK"}),E.jsx("span",{children:"[ 03 ] MULTIPLAYER RACE"})]})]})]})}function my({userHandle:s,onClose:e,onEnterRoom:t}){const[r,o]=it.useState(""),[l,u]=it.useState(!1),[d,f]=it.useState("");async function p(){f(""),u(!0);try{const v=await fetch("/api/rooms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({handle:s})});if(v.ok){const{code:S}=await v.json();t(S);return}const x=Math.random().toString(36).substring(2,8).toUpperCase();t(x)}catch{const v=Math.random().toString(36).substring(2,8).toUpperCase();t(v)}finally{u(!1)}}function _(v){v.preventDefault();const x=r.toUpperCase().replace(/[^A-Z0-9]/g,"").trim();if(x.length<4||x.length>8){f("Enter a valid 4–8 character invite code (e.g. A1B2C3).");return}f(""),t(x)}return E.jsx("div",{className:"modal-overlay",children:E.jsxs("div",{className:"mp-window",children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,paddingBottom:16,borderBottom:"1px solid rgba(148,163,184,0.18)"},children:[E.jsx("div",{style:{display:"flex",alignItems:"center",gap:14},children:E.jsx("h2",{className:"glitch-title","data-text":"MULTIPLAYER",style:{fontSize:"1.8rem",color:"#7dd3fc"},children:"MULTIPLAYER"})}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[E.jsxs("div",{className:"font-cyber",style:{display:"inline-flex",borderRadius:8,overflow:"hidden",border:"1px solid rgba(56,189,248,0.35)",fontSize:"0.72rem",fontWeight:700},children:[E.jsx("span",{style:{padding:"7px 14px",background:"#7dd3fc",color:"#040711"},children:"PRIVATE ROOMS"}),E.jsx("span",{style:{padding:"7px 14px",background:"rgba(15,23,42,0.9)",color:"#94a3b8"},children:"CODE RACE"})]}),E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:7},onClick:e,title:"Close",children:E.jsx(bc,{size:18})})]})]}),E.jsxs("div",{className:"mp-split",children:[E.jsxs("div",{className:"mp-panel",children:[E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[E.jsxs("div",{className:"font-cyber",style:{display:"flex",alignItems:"center",gap:9,fontSize:"0.96rem",fontWeight:700,letterSpacing:"0.06em"},children:[E.jsx(Xx,{size:17,color:"#7dd3fc"}),"CREATE PRIVATE ROOM"]}),E.jsx("p",{style:{color:"#94a3b8",fontSize:"0.86rem",lineHeight:1.55},children:"Generate a private Room Code to roam the 3D city with friends or launch a live 5-checkpoint Code Race."})]}),E.jsx("button",{type:"button",className:"mp-btn-cyan",onClick:p,disabled:l,children:l?"INITIALIZING...":"INITIALIZE ROOM"})]}),E.jsxs("form",{className:"mp-panel",onSubmit:_,children:[E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[E.jsxs("div",{className:"font-cyber",style:{display:"flex",alignItems:"center",gap:9,fontSize:"0.96rem",fontWeight:700,letterSpacing:"0.06em"},children:[E.jsx(Rx,{size:17,color:"#c084fc"}),"JOIN VIA INVITE CODE"]}),E.jsx("p",{style:{color:"#94a3b8",fontSize:"0.86rem",lineHeight:1.55},children:"Enter a 6-character room code shared by your friend to connect instantly."}),E.jsx("input",{type:"text",className:"mp-code-input",placeholder:"A1B2C3",value:r,onChange:v=>o(v.target.value.toUpperCase()),maxLength:8,autoFocus:!0}),d&&E.jsx("span",{style:{color:"#fda4af",fontSize:"0.78rem"},children:d})]}),E.jsx("button",{type:"submit",className:"mp-btn-outline",children:"AUTHENTICATE & JOIN"})]})]})]})})}function gy({cityData:s,onSelectMode:e,onChangeHandle:t}){const[r,o]=it.useState(!1),{user:l,tier:u,totalSolved:d,activeDays:f,source:p}=s,_=si.findIndex(S=>S.vehicleId===u.vehicleId),v=_>=0&&_<si.length-1?si[_+1]:null,x=v?Math.max(5,Math.min(100,Math.round((l.rating-u.min)/Math.max(1,v.min-u.min)*100))):100;return E.jsxs("div",{className:"screen-backdrop",style:{justifyContent:"flex-start",paddingTop:28},children:[E.jsx("div",{className:"grid-overlay"}),E.jsx("div",{className:"scanlines"}),E.jsxs("div",{className:"mode-shell",style:{maxWidth:1120},children:[E.jsxs("div",{className:"glass-panel profile-banner",style:{padding:"16px 22px"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[E.jsx("div",{className:"font-cyber",style:{width:48,height:48,borderRadius:14,background:`${u.rankColor}22`,border:`2px solid ${u.rankColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:"1.1rem",color:u.rankColor},children:l.handle.slice(0,2).toUpperCase()}),E.jsxs("div",{children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[E.jsxs("span",{className:"font-cyber",style:{fontSize:"1.18rem",fontWeight:700},children:["@",l.handle]}),E.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",fontWeight:700,padding:"2px 8px",borderRadius:999,background:`${u.rankColor}22`,color:u.rankColor,border:`1px solid ${u.rankColor}55`,textTransform:"uppercase"},children:[u.rankTitle," • ",l.rating]}),E.jsx("span",{style:{fontSize:"0.68rem",padding:"2px 7px",borderRadius:999,background:p==="demo"?"rgba(245,158,11,0.16)":"rgba(16,185,129,0.16)",color:p==="demo"?"#fbbf24":"#34d399"},children:p==="demo"?"Snapshot":"Live CF"})]}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:6,flexWrap:"wrap"},children:[E.jsxs("span",{style:{fontSize:"0.8rem",color:"#94a3b8"},children:[E.jsx("strong",{style:{color:"#e2e8f0"},children:u.cityLevel})," · ",d," Solved ·"," ",f," Active Days · Ride:"," ",E.jsx("strong",{style:{color:"#38bdf8"},children:u.vehicleName})]}),v&&E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[E.jsx("div",{style:{width:86,height:6,borderRadius:999,background:"rgba(148,163,184,0.2)",overflow:"hidden"},children:E.jsx("div",{style:{width:`${x}%`,height:"100%",background:`linear-gradient(90deg, ${u.rankColor}, #38bdf8)`}})}),E.jsxs("span",{className:"font-mono",style:{fontSize:"0.7rem",color:"#7dd3fc"},children:[v.min-l.rating," rating to ",v.vehicleName]})]})]})]})]}),E.jsxs("button",{type:"button",className:"btn btn-ghost",onClick:t,children:[E.jsx(s0,{size:16}),"Change Handle"]})]}),E.jsx("div",{style:{textAlign:"center",marginTop:4},children:E.jsx("h1",{className:"glitch-title","data-text":"SELECT A GAME MODE",style:{fontSize:"clamp(1.7rem, 3.2vw, 2.4rem)"},children:"SELECT A GAME MODE"})}),E.jsxs("div",{className:"poster-grid",children:[E.jsxs("div",{className:"poster-card city",onClick:()=>e("city"),role:"button",tabIndex:0,onKeyDown:S=>S.key==="Enter"&&e("city"),children:[E.jsxs("svg",{className:"poster-art",viewBox:"0 0 400 500",preserveAspectRatio:"xMidYMid slice",children:[E.jsx("defs",{children:E.jsxs("radialGradient",{id:"cGlow",cx:"50%",cy:"35%",r:"60%",children:[E.jsx("stop",{offset:"0%",stopColor:"#0284c7",stopOpacity:"0.65"}),E.jsx("stop",{offset:"100%",stopColor:"#060913",stopOpacity:"1"})]})}),E.jsx("rect",{width:"400",height:"500",fill:"url(#cGlow)"}),E.jsxs("g",{fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"1.5",opacity:"0.9",children:[E.jsx("rect",{x:"35",y:"190",width:"55",height:"240",rx:"3"}),E.jsx("rect",{x:"105",y:"130",width:"68",height:"300",rx:"3"}),E.jsx("polygon",{points:"175,430 190,65 225,65 245,430",fill:"#111c36"}),E.jsx("rect",{x:"255",y:"155",width:"60",height:"275",rx:"3"}),E.jsx("rect",{x:"325",y:"210",width:"48",height:"220",rx:"3"})]}),E.jsx("ellipse",{cx:"207",cy:"120",rx:"58",ry:"14",fill:"none",stroke:"#22d3ee",strokeWidth:"3"}),E.jsx("circle",{cx:"207",cy:"52",r:"6",fill:"#7dd3fc"})]}),E.jsx("div",{className:"poster-scrim"}),E.jsxs("div",{className:"poster-content",children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsx(Vh,{size:18,color:"#38bdf8"}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.74rem",color:"#7dd3fc"},children:"FREE EXPLORATION"})]}),E.jsx("h2",{className:"glitch-title","data-text":"CITY MODE",style:{fontSize:"2.1rem"},children:"CITY MODE"}),E.jsx("p",{style:{color:"#cbd5e1",fontSize:"0.85rem",lineHeight:1.45},children:"Roam your entire 3D Codeforces skyline, inspect solved problems, open the City Map, and replay growth over time."}),E.jsx("button",{type:"button",className:"poster-play-btn",style:{background:"#38bdf8",color:"#040711"},children:"PLAY"})]})]}),E.jsxs("div",{className:"poster-card focused",onClick:()=>e("focused"),role:"button",tabIndex:0,onKeyDown:S=>S.key==="Enter"&&e("focused"),children:[E.jsxs("svg",{className:"poster-art",viewBox:"0 0 400 500",preserveAspectRatio:"xMidYMid slice",children:[E.jsx("defs",{children:E.jsxs("radialGradient",{id:"fGlow",cx:"50%",cy:"35%",r:"60%",children:[E.jsx("stop",{offset:"0%",stopColor:"#d97706",stopOpacity:"0.62"}),E.jsx("stop",{offset:"100%",stopColor:"#09070d",stopOpacity:"1"})]})}),E.jsx("rect",{width:"400",height:"500",fill:"url(#fGlow)"}),E.jsxs("g",{stroke:"#fbbf24",strokeWidth:"2.5",fill:"none",opacity:"0.88",children:[E.jsx("rect",{x:"65",y:"135",width:"270",height:"210",rx:"12",strokeDasharray:"10 8"}),E.jsx("line",{x1:"65",y1:"190",x2:"335",y2:"190",strokeOpacity:"0.45"}),E.jsx("line",{x1:"65",y1:"245",x2:"335",y2:"245",strokeOpacity:"0.45"}),E.jsx("line",{x1:"65",y1:"300",x2:"335",y2:"300",strokeOpacity:"0.45"})]}),E.jsx("rect",{x:"155",y:"170",width:"90",height:"78",rx:"12",fill:"#1e1b18",stroke:"#fbbf24",strokeWidth:"3.5"}),E.jsx("path",{d:"M172 170 V142 A28 28 0 0 1 228 142 V170",fill:"none",stroke:"#fbbf24",strokeWidth:"5"}),E.jsx("circle",{cx:"200",cy:"208",r:"10",fill:"#fbbf24"})]}),E.jsx("div",{className:"poster-scrim"}),E.jsxs("div",{className:"poster-content",children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsx(a0,{size:18,color:"#fbbf24"}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.74rem",color:"#fde68a"},children:"2/2 TOLL CHALLENGE"})]}),E.jsx("h2",{className:"glitch-title","data-text":"FOCUSED MODE",style:{fontSize:"2.1rem"},children:"FOCUSED MODE"}),E.jsxs("p",{style:{color:"#cbd5e1",fontSize:"0.85rem",lineHeight:1.45},children:["District exit roads lock behind energy gates. Solve at least"," ",E.jsx("strong",{children:"2 problems"})," of that district’s topic before you can leave!"]}),E.jsx("button",{type:"button",className:"poster-play-btn",style:{background:"#fbbf24",color:"#09070d"},children:"PLAY"})]})]}),E.jsxs("div",{className:"poster-card multiplayer",onClick:()=>o(!0),role:"button",tabIndex:0,onKeyDown:S=>S.key==="Enter"&&o(!0),children:[E.jsxs("svg",{className:"poster-art",viewBox:"0 0 400 500",preserveAspectRatio:"xMidYMid slice",children:[E.jsx("defs",{children:E.jsxs("radialGradient",{id:"mGlow",cx:"50%",cy:"35%",r:"60%",children:[E.jsx("stop",{offset:"0%",stopColor:"#9333ea",stopOpacity:"0.68"}),E.jsx("stop",{offset:"100%",stopColor:"#070511",stopOpacity:"1"})]})}),E.jsx("rect",{width:"400",height:"500",fill:"url(#mGlow)"}),E.jsx("polygon",{points:"110,450 175,110 225,110 290,450",fill:"#130f26",stroke:"#c084fc",strokeWidth:"2"}),E.jsx("line",{x1:"200",y1:"120",x2:"200",y2:"450",stroke:"#e879f9",strokeWidth:"3",strokeDasharray:"14 12"}),E.jsx("rect",{x:"192",y:"40",width:"16",height:"170",fill:"#fbbf24",opacity:"0.55"}),E.jsx("ellipse",{cx:"200",cy:"190",rx:"52",ry:"14",fill:"none",stroke:"#fbbf24",strokeWidth:"3.5"}),E.jsx("rect",{x:"135",y:"295",width:"46",height:"72",rx:"8",fill:"#0f172a",stroke:"#38bdf8",strokeWidth:"2.5"}),E.jsx("rect",{x:"219",y:"255",width:"46",height:"72",rx:"8",fill:"#0f172a",stroke:"#f43f5e",strokeWidth:"2.5"})]}),E.jsx("div",{className:"poster-scrim"}),E.jsxs("div",{className:"poster-content",children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsx(c0,{size:18,color:"#c084fc"}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.74rem",color:"#e9d5ff"},children:"ROOM CODE • CODE RACE"})]}),E.jsx("h2",{className:"glitch-title","data-text":"MULTIPLAYER",style:{fontSize:"2.1rem"},children:"MULTIPLAYER"}),E.jsx("p",{style:{color:"#cbd5e1",fontSize:"0.85rem",lineHeight:1.45},children:"Connect via Room Code, roam the city together, and race across coding-problem checkpoints!"}),E.jsx("button",{type:"button",className:"poster-play-btn",style:{background:"#c084fc",color:"#070511"},children:"OPEN ROOM CODE"})]})]})]})]}),r&&E.jsx(my,{userHandle:l.handle,onClose:()=>o(!1),onEnterRoom:S=>{o(!1),e("multiplayer",{roomCode:S})}})]})}const zm={dp:[{id:"dp-1",format:"Fill the Blank",difficulty:"Tier A",title:"0/1 Knapsack Transition",prompt:"Complete the missing 1D knapsack transition (iterating capacity backwards) to maximize value:",code:`for (int i = 0; i < n; i++) {
  for (int w = W; w >= wt[i]; w--) {
    dp[w] = max(dp[w], _________);
  }
}`,options:["dp[w - wt[i]] + val[i]","dp[w + wt[i]] + val[i]","dp[w - 1] + val[i]","dp[i - 1] + wt[i]"],answerIndex:0,explanation:"Taking item i uses wt[i] capacity and adds val[i] to the best value achievable with remaining capacity w - wt[i]."},{id:"dp-2",format:"Predict the Output",difficulty:"Tier A",title:"Climbing Stairs Ways",prompt:"With steps of size 1 or 2, what value does dp[5] hold when dp[0]=1, dp[1]=1, and dp[i]=dp[i-1]+dp[i-2]?",code:`dp[0] = 1; dp[1] = 1;
for (int i = 2; i <= 5; i++)
  dp[i] = dp[i-1] + dp[i-2];
cout << dp[5];`,options:["5","8","13","10"],answerIndex:1,explanation:"dp = [1, 1, 2, 3, 5, 8], so dp[5] = 8."},{id:"dp-3",format:"Spot the Bug",difficulty:"Tier B",title:"Coin Change Unbounded Loop",prompt:"We want the number of combinations (order does NOT matter) to make sum S. Which line causes permutations to be double-counted?",code:`1: dp[0] = 1;
2: for (int s = 1; s <= S; s++)
3:   for (int c : coins)
4:     if (s >= c) dp[s] += dp[s - c];`,options:["Line 2 & 3 loop order: coins must be outer loop","Line 1 should be dp[0] = 0","Line 4 should be dp[s] = max(dp[s], dp[s-c])","Line 4 condition should be s > c"],answerIndex:0,explanation:"Putting sum on the outer loop counts ordered permutations (1+2 and 2+1 separately). Coins on the outer loop counts combinations."},{id:"dp-4",format:"Pick the Right Idea",difficulty:"Tier B",title:"Longest Increasing Subsequence",prompt:"What is the optimal time complexity to compute the length of the Longest Increasing Subsequence (LIS) of an array of length N?",code:`// Given array A of size N <= 2e5
// Find length of strictly increasing subsequence`,options:["O(N log N) using patience sorting + lower_bound","O(N^2) only, binary search cannot help","O(N) using a single greedy pointer","O(2^N) bitmask DP"],answerIndex:0,explanation:"Maintaining smallest tail elements for each length and binary searching with lower_bound achieves O(N log N)."}],graphs:[{id:"gr-1",format:"Spot the Bug",difficulty:"Tier A",title:"BFS Infinite Loop",prompt:"This BFS on an undirected graph loops forever or revisits nodes. What is missing?",code:`queue<int> q;
q.push(src); vis[src] = true;
while (!q.empty()) {
  int u = q.front(); q.pop();
  for (int v : adj[u]) {
    if (!vis[v]) q.push(v);
  }
}`,options:["Mark vis[v] = true before pushing v to queue","Use a stack instead of a queue","Do not mark vis[src] = true initially","Pop after the for-loop instead of before"],answerIndex:0,explanation:"Without setting vis[v] = true when pushing, multiple neighbors push the same node v repeatedly."},{id:"gr-2",format:"Pick the Right Idea",difficulty:"Tier A",title:"Shortest Path in Unweighted Graph",prompt:"Which algorithm finds shortest paths from source S to all vertices in an unweighted graph in O(V + E)?",code:"// V <= 1e5, E <= 2e5, all edge weights = 1",options:["Breadth-First Search (BFS)","Floyd-Warshall","Bellman-Ford","Kruskal MST"],answerIndex:0,explanation:"BFS explores vertices in non-decreasing order of distance in O(V + E)."},{id:"gr-3",format:"Fill the Blank",difficulty:"Tier B",title:"Dijkstra Priority Queue Relaxation",prompt:"Fill in the edge relaxation condition for Dijkstra’s algorithm:",code:`if (d > dist[u]) continue;
for (auto [v, w] : adj[u]) {
  if (_________) {
    dist[v] = dist[u] + w;
    pq.push({dist[v], v});
  }
}`,options:["dist[u] + w < dist[v]","dist[u] + w > dist[v]","dist[v] + w < dist[u]","w < dist[v]"],answerIndex:0,explanation:"We only update dist[v] when the path via u offers a strictly smaller total distance."},{id:"gr-4",format:"Predict the Output",difficulty:"Tier A",title:"Tree Edges Count",prompt:"A connected forest has 3 separate trees with 4, 5, and 6 vertices respectively. How many edges are in the forest total?",code:`// 3 connected components, acyclic
// |V1|=4, |V2|=5, |V3|=6`,options:["12","15","14","11"],answerIndex:0,explanation:"Each tree on k vertices has k-1 edges: (4-1) + (5-1) + (6-1) = 3 + 4 + 5 = 12."}],greedy:[{id:"gd-1",format:"Pick the Right Idea",difficulty:"Tier A",title:"Interval Scheduling Maximization",prompt:"To pick the maximum number of non-overlapping intervals [L, R], how should you sort them?",code:`vector<pair<int,int>> segs;
// Pick max non-overlapping segments`,options:["Sort by ascending end time R","Sort by ascending start time L","Sort by shortest duration (R - L)","Sort by descending end time R"],answerIndex:0,explanation:"Sorting by earliest finish time R leaves maximum room for subsequent intervals."},{id:"gd-2",format:"Predict the Output",difficulty:"Tier A",title:"Maximum Subarray (Kadane)",prompt:"What does Kadane’s algorithm return for A = [-2, 5, -1, 4, -6, 2]?",code:`int best = A[0], cur = 0;
for (int x : A) {
  cur = max(x, cur + x);
  best = max(best, cur);
}`,options:["8","9","7","10"],answerIndex:0,explanation:"Subarray [5, -1, 4] sums to 8, which is the maximum."},{id:"gd-3",format:"Fill the Blank",difficulty:"Tier B",title:"Two Pointers Pair Sum",prompt:"On a sorted array A, complete the two-pointer step when A[l] + A[r] > target:",code:`while (l < r) {
  int s = A[l] + A[r];
  if (s == target) return true;
  if (s < target) l++;
  else _________;
}`,options:["r--","l++","r++","l--"],answerIndex:0,explanation:"Since the array is sorted, decreasing r reduces the sum."},{id:"gd-4",format:"Spot the Bug",difficulty:"Tier B",title:"Fractional Knapsack Sort",prompt:"To maximize value in Fractional Knapsack, what sorting comparator is wrong here?",code:`sort(items.begin(), items.end(), [](auto a, auto b){
  return a.val > b.val;
});`,options:["Should sort by value/weight ratio (a.val * b.wt > b.val * a.wt)","Should sort by ascending weight only","Should sort by descending weight","Should use < instead of >"],answerIndex:0,explanation:"Fractional knapsack greedily takes items with the highest value per unit weight."}],math:[{id:"mt-1",format:"Fill the Blank",difficulty:"Tier A",title:"Modular Exponentiation",prompt:"Complete the binary exponentiation loop for (a^b) % mod:",code:`long long res = 1;
while (b > 0) {
  if (b & 1) res = (res * a) % mod;
  a = _________; 
  b >>= 1;
}`,options:["(a * a) % mod","(a * res) % mod","(a + a) % mod","(a * 2) % mod"],answerIndex:0,explanation:"Each step squares the base modulo mod while halving exponent b."},{id:"mt-2",format:"Predict the Output",difficulty:"Tier A",title:"Modular Arithmetic Subtraction",prompt:"In C++, what is (-3 % 5 + 5) % 5?",code:"cout << ((-3 % 5) + 5) % 5;",options:["2","3","-3","0"],answerIndex:0,explanation:"Adding mod before taking % mod again normalizes negative remainders into [0, mod-1]: -3 + 5 = 2."},{id:"mt-3",format:"Pick the Right Idea",difficulty:"Tier B",title:"Fermat’s Little Theorem Inverse",prompt:"For prime P = 10^9 + 7 and a not divisible by P, what is the modular inverse of a mod P?",code:"// Find x such that (a * x) % P == 1",options:["a^(P - 2) mod P","a^(P - 1) mod P","a^(P + 1) mod P","(P - a) mod P"],answerIndex:0,explanation:"By Fermat’s Little Theorem, a^(P-1) ≡ 1 (mod P), so a^(P-2) is the inverse."},{id:"mt-4",format:"Spot the Bug",difficulty:"Tier A",title:"Integer Overflow in LCM",prompt:"Why can lcm(a, b) overflow 64-bit integers unnecessarily in this snippet?",code:`long long lcm(long long a, long long b) {
  return (a * b) / std::gcd(a, b);
}`,options:["Multiply happens before divide; write (a / gcd(a, b)) * b","std::gcd only works on 32-bit ints","LCM is (a + b) / gcd(a, b)","Division rounds up in C++"],answerIndex:0,explanation:"Dividing first by gcd(a, b) avoids intermediate overflow when a * b > 9e18."}],binary_search:[{id:"bs-1",format:"Spot the Bug",difficulty:"Tier A",title:"Midpoint Overflow & Infinite Loop",prompt:"With lo = 0, hi = 1 and predicate ok(mid) true for 0, false for 1, why does this loop hang?",code:`while (lo < hi) {
  int mid = (lo + hi) / 2;
  if (ok(mid)) lo = mid;
  else hi = mid - 1;
}`,options:["mid rounds down to lo (=0); use mid = (lo + hi + 1) / 2 when doing lo = mid","else branch should be hi = mid","while condition should be lo <= hi","mid should be (lo - hi) / 2"],answerIndex:0,explanation:"When hi = lo + 1 and lo = mid, (lo+hi)/2 equals lo, causing an infinite loop unless you round up."},{id:"bs-2",format:"Fill the Blank",difficulty:"Tier A",title:"Lower Bound Search",prompt:"Find the first index where A[idx] >= x (or N if none):",code:`int lo = 0, hi = n;
while (lo < hi) {
  int mid = lo + (hi - lo) / 2;
  if (A[mid] >= x) _________;
  else lo = mid + 1;
}`,options:["hi = mid","hi = mid - 1","lo = mid","return mid"],answerIndex:0,explanation:"Since A[mid] >= x could be the first valid index, keep mid in the search range via hi = mid."},{id:"bs-3",format:"Predict the Output",difficulty:"Tier A",title:"Max Search Steps",prompt:"At most how many iterations does binary search take on a sorted array of N = 1,000,000 elements?",code:"// log2(1,000,000) ≈ 19.93",options:["~20 iterations","~100 iterations","~1000 iterations","~500,000 iterations"],answerIndex:0,explanation:"2^20 = 1,048,576 > 1,000,000, so binary search finishes in at most 20 comparisons."},{id:"bs-4",format:"Pick the Right Idea",difficulty:"Tier B",title:"Binary Search on Answer",prompt:'When can you apply "Binary Search on the Answer" to minimize X?',code:"// Predicate check(X): can we achieve cost <= X?",options:["Whenever check(X) is monotonic (false...false, true...true)","Only when the input array is already sorted","Only for floating point numbers","Whenever N is a power of 2"],answerIndex:0,explanation:"Monotonicity of the feasibility predicate is the exact requirement for binary searching the answer."}],strings:[{id:"st-1",format:"Fill the Blank",difficulty:"Tier B",title:"KMP Prefix Function",prompt:"Complete the fallback step inside the KMP prefix function pi[i]:",code:`for (int i = 1; i < n; i++) {
  int j = pi[i - 1];
  while (j > 0 && s[i] != s[j])
    j = _________;
  if (s[i] == s[j]) j++;
  pi[i] = j;
}`,options:["pi[j - 1]","pi[j]","j - 1","0"],answerIndex:0,explanation:"Jumping to pi[j - 1] tries the next longest proper border that is also a suffix."},{id:"st-2",format:"Predict the Output",difficulty:"Tier A",title:"Prefix Function Values",prompt:'What is the KMP prefix function array pi for s = "ababab"?',code:"// pi[i] = length of longest proper prefix == suffix of s[0..i]",options:["[0, 0, 1, 2, 3, 4]","[0, 1, 2, 3, 4, 5]","[0, 0, 1, 2, 1, 2]","[1, 1, 2, 2, 3, 3]"],answerIndex:0,explanation:'For "ababab", prefixes matching suffixes grow: "", "", "a", "ab", "aba", "abab" -> [0,0,1,2,3,4].'},{id:"st-3",format:"Pick the Right Idea",difficulty:"Tier B",title:"Anti-Hack Polynomial Hashing",prompt:"In Codeforces contests, why should you avoid using a single fixed base=31, mod=1e9+7 for string hashing?",code:"// Single deterministic hash can face birthday/Thue-Morse collision tests",options:["Use double hashing (two moduli/bases) or randomized base","Use ASCII sum instead of polynomial rolling hash","Strings shorter than 10^5 never collide","Always use mod = 100003"],answerIndex:0,explanation:"Double hashing or a time-seeded random base prevents deterministic anti-hash hacks."},{id:"st-4",format:"Spot the Bug",difficulty:"Tier A",title:"O(N^2) String Concatenation",prompt:"Why does building a 2e5-char string like this in Java/Python/C++ sometimes TLE or degrade?",code:`string res = "";
for (int i = 0; i < n; i++) res = res + ch[i];`,options:["res = res + ch[i] copies the whole string each iteration -> O(N^2); use += or push_back","push_back is slower than +","Strings cannot exceed 1000 characters","Loops must decrement instead of increment"],answerIndex:0,explanation:"Appending with + creates a brand new string copy every step; += mutates in amortized O(1)."}],data_structures:[{id:"ds-1",format:"Pick the Right Idea",difficulty:"Tier A",title:"Static Range Sum Queries",prompt:"With Q = 2e5 range sum queries [L, R] and NO updates, what is the simplest O(N + Q) structure?",code:"// Static array, no point/range updates",options:["Prefix Sum Array: pref[R+1] - pref[L]","Segment Tree with Lazy Propagation","Binary Search Tree","Adjacency Matrix"],answerIndex:0,explanation:"Prefix sums answer static range sum queries in O(1) time per query after O(N) preprocessing."},{id:"ds-2",format:"Fill the Blank",difficulty:"Tier B",title:"Fenwick Tree (BIT) Step",prompt:"Complete the index update step in a 1-indexed Fenwick Tree (Binary Indexed Tree):",code:`void add(int idx, int delta) {
  for (; idx <= n; idx += _________)
    bit[idx] += delta;
}`,options:["idx & -idx","idx & (idx - 1)","idx * 2","idx + 1"],answerIndex:0,explanation:"idx & -idx isolates the lowest set bit, advancing up the Fenwick tree in O(log N)."},{id:"ds-3",format:"Predict the Output",difficulty:"Tier A",title:"Monotonic Stack Next Greater",prompt:"Using a decreasing monotonic stack from right to left on [4, 2, 5, 1], what is the Next Greater Element for 2?",code:"// Array = [4, 2, 5, 1]",options:["5","4","1","-1"],answerIndex:0,explanation:"The first element to the right of 2 that is strictly greater than 2 is 5."},{id:"ds-4",format:"Spot the Bug",difficulty:"Tier B",title:"Segment Tree Array Size",prompt:"Why does a recursive 1-indexed segment tree array of size 2 * N sometimes crash with out-of-bounds?",code:"int tree[2 * N]; // N = 100005, not a power of 2",options:["Recursive segment tree needs 4 * N space when N is not a power of 2","Segment tree only needs N space","Indices start at -1","Tree nodes must be float"],answerIndex:0,explanation:"Rounding N up to the next power of two and doubling requires up to 4 * N nodes."}],implementation:[{id:"im-1",format:"Predict the Output",difficulty:"Tier A",title:"Bitwise Parity Check",prompt:"What does this expression print for x = 42?",code:`int x = 42;
cout << ((x & 1) ? "ODD" : "EVEN");`,options:["EVEN","ODD","42","1"],answerIndex:0,explanation:"42 in binary ends in 0, so (42 & 1) == 0 -> EVEN."},{id:"im-2",format:"Spot the Bug",difficulty:"Tier A",title:"32-bit Integer Overflow",prompt:"Given N = 10^5, why does N * (N + 1) / 2 print a wrong/negative number here?",code:`int n = 100000;
long long ans = n * (n + 1) / 2;`,options:["n * (n + 1) is evaluated in 32-bit int before assigning to long long; use 1LL * n","Division happens before multiplication","long long cannot hold 5e9","n + 1 overflows first"],answerIndex:0,explanation:"100000 * 100001 ≈ 1e10 exceeds 32-bit signed int max (~2.14e9), overflowing before widening."},{id:"im-3",format:"Fill the Blank",difficulty:"Tier A",title:"Fast C++ I/O",prompt:"Fill in the standard Codeforces fast I/O line to untie cin from cout:",code:`ios::sync_with_stdio(false);
_________;`,options:["cin.tie(nullptr)","cout.flush()","cin.sync()","endl.tie(false)"],answerIndex:0,explanation:"cin.tie(nullptr) avoids flushing cout before every cin read, dramatically speeding up I/O."},{id:"im-4",format:"Pick the Right Idea",difficulty:"Tier A",title:"Time Limit Budget",prompt:"With a 1-second time limit on Codeforces and N = 2 * 10^5, which complexity will comfortably pass (AC)?",code:"// ~10^8 simple operations per second rule of thumb",options:["O(N log N)","O(N^2)","O(N^3)","O(2^N)"],answerIndex:0,explanation:"2e5 * log2(2e5) ≈ 3.6e6 operations, well within 1 second. N^2 = 4e10 will TLE."}]};function Bm(s,e=new Set){const t=zm[s]||zm.implementation,r=t.filter(l=>!e.has(l.id)),o=r.length>0?r:t;return o[Math.floor(Math.random()*o.length)]}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="172",go={ROTATE:0,DOLLY:1,PAN:2},fo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_y=0,Hm=1,vy=2,u0=1,d0=2,nr=3,Vr=0,Vn=1,ir=2,sr=0,_o=1,Kd=2,Vm=3,Gm=4,xy=5,ds=100,yy=101,Sy=102,My=103,wy=104,Ey=200,Ty=201,Cy=202,by=203,Zd=204,Qd=205,Ay=206,Ry=207,Py=208,Ly=209,Dy=210,Iy=211,Ny=212,Uy=213,ky=214,Jd=0,eh=1,th=2,So=3,nh=4,ih=5,rh=6,sh=7,h0=0,Fy=1,Oy=2,Br=0,f0=1,p0=2,m0=3,Wh=4,zy=5,g0=6,_0=7,v0=300,Mo=301,wo=302,oh=303,ah=304,Ac=306,lr=1e3,fs=1001,lh=1002,oi=1003,By=1004,Ul=1005,Fi=1006,pd=1007,ps=1008,cr=1009,x0=1010,y0=1011,Sa=1012,jh=1013,gs=1014,Oi=1015,or=1016,Xh=1017,$h=1018,Eo=1020,S0=35902,M0=1021,w0=1022,bi=1023,E0=1024,T0=1025,vo=1026,To=1027,Yh=1028,qh=1029,C0=1030,Kh=1031,Zh=1033,hc=33776,fc=33777,pc=33778,mc=33779,ch=35840,uh=35841,dh=35842,hh=35843,fh=36196,ph=37492,mh=37496,gh=37808,_h=37809,vh=37810,xh=37811,yh=37812,Sh=37813,Mh=37814,wh=37815,Eh=37816,Th=37817,Ch=37818,bh=37819,Ah=37820,Rh=37821,gc=36492,Ph=36494,Lh=36495,b0=36283,Dh=36284,Ih=36285,Nh=36286,Hy=3200,Vy=3201,A0=0,Gy=1,zr="",un="srgb",Co="srgb-linear",yc="linear",Nt="srgb",Xs=7680,Wm=519,Wy=512,jy=513,Xy=514,R0=515,$y=516,Yy=517,qy=518,Ky=519,Uh=35044,jm="300 es",rr=2e3,Sc=2001;class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=Math.PI/180,kh=180/Math.PI;function Hr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Dn[s&255]+Dn[s>>8&255]+Dn[s>>16&255]+Dn[s>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[r&255]+Dn[r>>8&255]+Dn[r>>16&255]+Dn[r>>24&255]).toLowerCase()}function yt(s,e,t){return Math.max(e,Math.min(t,s))}function Zy(s,e){return(s%e+e)%e}function md(s,e,t){return(1-t)*s+t*e}function ki(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Qy={DEG2RAD:_c};class $e{constructor(e=0,t=0){$e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,t,r,o,l,u,d,f,p){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,p)}set(e,t,r,o,l,u,d,f,p){const _=this.elements;return _[0]=e,_[1]=o,_[2]=d,_[3]=t,_[4]=l,_[5]=f,_[6]=r,_[7]=u,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],_=r[4],v=r[7],x=r[2],S=r[5],w=r[8],M=o[0],y=o[3],m=o[6],D=o[1],L=o[4],A=o[7],N=o[2],k=o[5],U=o[8];return l[0]=u*M+d*D+f*N,l[3]=u*y+d*L+f*k,l[6]=u*m+d*A+f*U,l[1]=p*M+_*D+v*N,l[4]=p*y+_*L+v*k,l[7]=p*m+_*A+v*U,l[2]=x*M+S*D+w*N,l[5]=x*y+S*L+w*k,l[8]=x*m+S*A+w*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],_=e[8];return t*u*_-t*d*p-r*l*_+r*d*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],_=e[8],v=_*u-d*p,x=d*f-_*l,S=p*l-u*f,w=t*v+r*x+o*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=v*M,e[1]=(o*p-_*r)*M,e[2]=(d*r-o*u)*M,e[3]=x*M,e[4]=(_*t-o*f)*M,e[5]=(o*l-d*t)*M,e[6]=S*M,e[7]=(r*f-p*t)*M,e[8]=(u*t-r*l)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-o*p,o*f,-o*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(gd.makeScale(e,t)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new mt;function P0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Mc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jy(){const s=Mc("canvas");return s.style.display="block",s}const Xm={};function ho(s){s in Xm||(Xm[s]=!0,console.warn(s))}function e1(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function t1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function n1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $m=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ym=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){const s={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Nt&&(o.r=ar(o.r),o.g=ar(o.g),o.b=ar(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Nt&&(o.r=xo(o.r),o.g=xo(o.g),o.b=xo(o.b))),o},fromWorkingColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},toWorkingColorSpace:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===zr?yc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Co]:{primaries:e,whitePoint:r,transfer:yc,toXYZ:$m,fromXYZ:Ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:r,transfer:Nt,toXYZ:$m,fromXYZ:Ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}const At=i1();function ar(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $s;class r1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$s===void 0&&($s=Mc("canvas")),$s.width=e.width,$s.height=e.height;const r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=$s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ar(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ar(t[r]/255)*255):t[r]=ar(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s1=0;class L0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(_d(o[u].image)):l.push(_d(o[u]))}else l=_d(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function _d(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?r1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o1=0;class Un extends vs{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,r=fs,o=fs,l=Fi,u=ps,d=bi,f=cr,p=Un.DEFAULT_ANISOTROPY,_=zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Hr(),this.name="",this.source=new L0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=v0;Un.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,r=0,o=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],_=f[4],v=f[8],x=f[1],S=f[5],w=f[9],M=f[2],y=f[6],m=f[10];if(Math.abs(_-x)<.01&&Math.abs(v-M)<.01&&Math.abs(w-y)<.01){if(Math.abs(_+x)<.1&&Math.abs(v+M)<.1&&Math.abs(w+y)<.1&&Math.abs(p+S+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(p+1)/2,A=(S+1)/2,N=(m+1)/2,k=(_+x)/4,U=(v+M)/4,H=(w+y)/4;return L>A&&L>N?L<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(L),o=k/r,l=U/r):A>N?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=k/o,l=H/o):N<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(N),r=U/l,o=H/l),this.set(r,o,l,t),this}let D=Math.sqrt((y-w)*(y-w)+(v-M)*(v-M)+(x-_)*(x-_));return Math.abs(D)<.001&&(D=1),this.x=(y-w)/D,this.y=(v-M)/D,this.z=(x-_)/D,this.w=Math.acos((p+S+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a1 extends vs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Un(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new L0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends a1{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class D0 extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=oi,this.minFilter=oi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let f=r[o+0],p=r[o+1],_=r[o+2],v=r[o+3];const x=l[u+0],S=l[u+1],w=l[u+2],M=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(d===1){e[t+0]=x,e[t+1]=S,e[t+2]=w,e[t+3]=M;return}if(v!==M||f!==x||p!==S||_!==w){let y=1-d;const m=f*x+p*S+_*w+v*M,D=m>=0?1:-1,L=1-m*m;if(L>Number.EPSILON){const N=Math.sqrt(L),k=Math.atan2(N,m*D);y=Math.sin(y*k)/N,d=Math.sin(d*k)/N}const A=d*D;if(f=f*y+x*A,p=p*y+S*A,_=_*y+w*A,v=v*y+M*A,y===1-d){const N=1/Math.sqrt(f*f+p*p+_*_+v*v);f*=N,p*=N,_*=N,v*=N}}e[t]=f,e[t+1]=p,e[t+2]=_,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],f=r[o+1],p=r[o+2],_=r[o+3],v=l[u],x=l[u+1],S=l[u+2],w=l[u+3];return e[t]=d*w+_*v+f*S-p*x,e[t+1]=f*w+_*x+p*v-d*S,e[t+2]=p*w+_*S+d*x-f*v,e[t+3]=_*w-d*v-f*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),_=d(o/2),v=d(l/2),x=f(r/2),S=f(o/2),w=f(l/2);switch(u){case"XYZ":this._x=x*_*v+p*S*w,this._y=p*S*v-x*_*w,this._z=p*_*w+x*S*v,this._w=p*_*v-x*S*w;break;case"YXZ":this._x=x*_*v+p*S*w,this._y=p*S*v-x*_*w,this._z=p*_*w-x*S*v,this._w=p*_*v+x*S*w;break;case"ZXY":this._x=x*_*v-p*S*w,this._y=p*S*v+x*_*w,this._z=p*_*w+x*S*v,this._w=p*_*v-x*S*w;break;case"ZYX":this._x=x*_*v-p*S*w,this._y=p*S*v+x*_*w,this._z=p*_*w-x*S*v,this._w=p*_*v+x*S*w;break;case"YZX":this._x=x*_*v+p*S*w,this._y=p*S*v+x*_*w,this._z=p*_*w-x*S*v,this._w=p*_*v-x*S*w;break;case"XZY":this._x=x*_*v-p*S*w,this._y=p*S*v-x*_*w,this._z=p*_*w+x*S*v,this._w=p*_*v+x*S*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],_=t[6],v=t[10],x=r+d+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(_-f)*S,this._y=(l-p)*S,this._z=(u-o)*S}else if(r>d&&r>v){const S=2*Math.sqrt(1+r-d-v);this._w=(_-f)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+p)/S}else if(d>v){const S=2*Math.sqrt(1+d-r-v);this._w=(l-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(f+_)/S}else{const S=2*Math.sqrt(1+v-r-d);this._w=(u-o)/S,this._x=(l+p)/S,this._y=(f+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,_=t._w;return this._x=r*_+u*d+o*p-l*f,this._y=o*_+u*f+l*d-r*p,this._z=l*_+u*p+r*f-o*d,this._w=u*_-r*d-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),_=Math.atan2(p,d),v=Math.sin((1-t)*_)/p,x=Math.sin(t*_)/p;return this._w=u*v+this._w*x,this._x=r*v+this._x*x,this._y=o*v+this._y*x,this._z=l*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,r=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*o-d*r),_=2*(d*t-l*o),v=2*(l*r-u*t);return this.x=t+f*p+u*v-d*_,this.y=r+f*_+d*p-l*v,this.z=o+f*v+l*_-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(yt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=o*f-l*d,this.y=l*u-r*f,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(yt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new j,qm=new _s;class xs{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Ei):Ei.fromBufferAttribute(l,u),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),kl.copy(r.boundingBox)),kl.applyMatrix4(e.matrixWorld),this.union(kl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Fl.subVectors(this.max,ca),Ys.subVectors(e.a,ca),qs.subVectors(e.b,ca),Ks.subVectors(e.c,ca),Dr.subVectors(qs,Ys),Ir.subVectors(Ks,qs),rs.subVectors(Ys,Ks);let t=[0,-Dr.z,Dr.y,0,-Ir.z,Ir.y,0,-rs.z,rs.y,Dr.z,0,-Dr.x,Ir.z,0,-Ir.x,rs.z,0,-rs.x,-Dr.y,Dr.x,0,-Ir.y,Ir.x,0,-rs.y,rs.x,0];return!xd(t,Ys,qs,Ks,Fl)||(t=[1,0,0,0,1,0,0,0,1],!xd(t,Ys,qs,Ks,Fl))?!1:(Ol.crossVectors(Dr,Ir),t=[Ol.x,Ol.y,Ol.z],xd(t,Ys,qs,Ks,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zi=[new j,new j,new j,new j,new j,new j,new j,new j],Ei=new j,kl=new xs,Ys=new j,qs=new j,Ks=new j,Dr=new j,Ir=new j,rs=new j,ca=new j,Fl=new j,Ol=new j,ss=new j;function xd(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ss.fromArray(s,l);const d=o.x*Math.abs(ss.x)+o.y*Math.abs(ss.y)+o.z*Math.abs(ss.z),f=e.dot(ss),p=t.dot(ss),_=r.dot(ss);if(Math.max(-Math.max(f,p,_),Math.min(f,p,_))>d)return!1}return!0}const c1=new xs,ua=new j,yd=new j;class ys{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):c1.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);const t=ua.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ua,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(yd)),this.expandByPoint(ua.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Qi=new j,Sd=new j,zl=new j,Nr=new j,Md=new j,Bl=new j,wd=new j;class wa{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Sd.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(zl),d=Nr.dot(this.direction),f=-Nr.dot(zl),p=Nr.lengthSq(),_=Math.abs(1-u*u);let v,x,S,w;if(_>0)if(v=u*f-d,x=u*d-f,w=l*_,v>=0)if(x>=-w)if(x<=w){const M=1/_;v*=M,x*=M,S=v*(v+u*x+2*d)+x*(u*v+x+2*f)+p}else x=l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*f)+p;else x=-l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*f)+p;else x<=-w?(v=Math.max(0,-(-u*l+d)),x=v>0?-l:Math.min(Math.max(-l,-f),l),S=-v*v+x*(x+2*f)+p):x<=w?(v=0,x=Math.min(Math.max(-l,-f),l),S=x*(x+2*f)+p):(v=Math.max(0,-(u*l+d)),x=v>0?l:Math.min(Math.max(-l,-f),l),S=-v*v+x*(x+2*f)+p);else x=u>0?-l:l,v=Math.max(0,-(u*x+d)),S=-v*v+x*(x+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Sd).addScaledVector(zl,x),S}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);const r=Qi.dot(this.direction),o=Qi.dot(Qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,f;const p=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),_>=0?(l=(e.min.y-x.y)*_,u=(e.max.y-x.y)*_):(l=(e.max.y-x.y)*_,u=(e.min.y-x.y)*_),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(d=(e.min.z-x.z)*v,f=(e.max.z-x.z)*v):(d=(e.max.z-x.z)*v,f=(e.min.z-x.z)*v),r>f||d>o)||((d>r||r!==r)&&(r=d),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,r,o,l){Md.subVectors(t,e),Bl.subVectors(r,e),wd.crossVectors(Md,Bl);let u=this.direction.dot(wd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Nr.subVectors(this.origin,e);const f=d*this.direction.dot(Bl.crossVectors(Nr,Bl));if(f<0)return null;const p=d*this.direction.dot(Md.cross(Nr));if(p<0||f+p>u)return null;const _=-d*Nr.dot(wd);return _<0?null:this.at(_/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,r,o,l,u,d,f,p,_,v,x,S,w,M,y){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,f,p,_,v,x,S,w,M,y)}set(e,t,r,o,l,u,d,f,p,_,v,x,S,w,M,y){const m=this.elements;return m[0]=e,m[4]=t,m[8]=r,m[12]=o,m[1]=l,m[5]=u,m[9]=d,m[13]=f,m[2]=p,m[6]=_,m[10]=v,m[14]=x,m[3]=S,m[7]=w,m[11]=M,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Zs.setFromMatrixColumn(e,0).length(),l=1/Zs.setFromMatrixColumn(e,1).length(),u=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),p=Math.sin(o),_=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const x=u*_,S=u*v,w=d*_,M=d*v;t[0]=f*_,t[4]=-f*v,t[8]=p,t[1]=S+w*p,t[5]=x-M*p,t[9]=-d*f,t[2]=M-x*p,t[6]=w+S*p,t[10]=u*f}else if(e.order==="YXZ"){const x=f*_,S=f*v,w=p*_,M=p*v;t[0]=x+M*d,t[4]=w*d-S,t[8]=u*p,t[1]=u*v,t[5]=u*_,t[9]=-d,t[2]=S*d-w,t[6]=M+x*d,t[10]=u*f}else if(e.order==="ZXY"){const x=f*_,S=f*v,w=p*_,M=p*v;t[0]=x-M*d,t[4]=-u*v,t[8]=w+S*d,t[1]=S+w*d,t[5]=u*_,t[9]=M-x*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const x=u*_,S=u*v,w=d*_,M=d*v;t[0]=f*_,t[4]=w*p-S,t[8]=x*p+M,t[1]=f*v,t[5]=M*p+x,t[9]=S*p-w,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,S=u*p,w=d*f,M=d*p;t[0]=f*_,t[4]=M-x*v,t[8]=w*v+S,t[1]=v,t[5]=u*_,t[9]=-d*_,t[2]=-p*_,t[6]=S*v+w,t[10]=x-M*v}else if(e.order==="XZY"){const x=u*f,S=u*p,w=d*f,M=d*p;t[0]=f*_,t[4]=-v,t[8]=p*_,t[1]=x*v+M,t[5]=u*_,t[9]=S*v-w,t[2]=w*v-S,t[6]=d*_,t[10]=M*v+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u1,e,d1)}lookAt(e,t,r){const o=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Ur.crossVectors(r,ti),Ur.lengthSq()===0&&(Math.abs(r.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Ur.crossVectors(r,ti)),Ur.normalize(),Hl.crossVectors(ti,Ur),o[0]=Ur.x,o[4]=Hl.x,o[8]=ti.x,o[1]=Ur.y,o[5]=Hl.y,o[9]=ti.y,o[2]=Ur.z,o[6]=Hl.z,o[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],_=r[1],v=r[5],x=r[9],S=r[13],w=r[2],M=r[6],y=r[10],m=r[14],D=r[3],L=r[7],A=r[11],N=r[15],k=o[0],U=o[4],H=o[8],P=o[12],C=o[1],O=o[5],Z=o[9],$=o[13],ae=o[2],de=o[6],oe=o[10],le=o[14],V=o[3],he=o[7],ce=o[11],z=o[15];return l[0]=u*k+d*C+f*ae+p*V,l[4]=u*U+d*O+f*de+p*he,l[8]=u*H+d*Z+f*oe+p*ce,l[12]=u*P+d*$+f*le+p*z,l[1]=_*k+v*C+x*ae+S*V,l[5]=_*U+v*O+x*de+S*he,l[9]=_*H+v*Z+x*oe+S*ce,l[13]=_*P+v*$+x*le+S*z,l[2]=w*k+M*C+y*ae+m*V,l[6]=w*U+M*O+y*de+m*he,l[10]=w*H+M*Z+y*oe+m*ce,l[14]=w*P+M*$+y*le+m*z,l[3]=D*k+L*C+A*ae+N*V,l[7]=D*U+L*O+A*de+N*he,l[11]=D*H+L*Z+A*oe+N*ce,l[15]=D*P+L*$+A*le+N*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],_=e[2],v=e[6],x=e[10],S=e[14],w=e[3],M=e[7],y=e[11],m=e[15];return w*(+l*f*v-o*p*v-l*d*x+r*p*x+o*d*S-r*f*S)+M*(+t*f*S-t*p*x+l*u*x-o*u*S+o*p*_-l*f*_)+y*(+t*p*v-t*d*S-l*u*v+r*u*S+l*d*_-r*p*_)+m*(-o*d*_-t*f*v+t*d*x+o*u*v-r*u*x+r*f*_)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],_=e[8],v=e[9],x=e[10],S=e[11],w=e[12],M=e[13],y=e[14],m=e[15],D=v*y*p-M*x*p+M*f*S-d*y*S-v*f*m+d*x*m,L=w*x*p-_*y*p-w*f*S+u*y*S+_*f*m-u*x*m,A=_*M*p-w*v*p+w*d*S-u*M*S-_*d*m+u*v*m,N=w*v*f-_*M*f-w*d*x+u*M*x+_*d*y-u*v*y,k=t*D+r*L+o*A+l*N;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/k;return e[0]=D*U,e[1]=(M*x*l-v*y*l-M*o*S+r*y*S+v*o*m-r*x*m)*U,e[2]=(d*y*l-M*f*l+M*o*p-r*y*p-d*o*m+r*f*m)*U,e[3]=(v*f*l-d*x*l-v*o*p+r*x*p+d*o*S-r*f*S)*U,e[4]=L*U,e[5]=(_*y*l-w*x*l+w*o*S-t*y*S-_*o*m+t*x*m)*U,e[6]=(w*f*l-u*y*l-w*o*p+t*y*p+u*o*m-t*f*m)*U,e[7]=(u*x*l-_*f*l+_*o*p-t*x*p-u*o*S+t*f*S)*U,e[8]=A*U,e[9]=(w*v*l-_*M*l-w*r*S+t*M*S+_*r*m-t*v*m)*U,e[10]=(u*M*l-w*d*l+w*r*p-t*M*p-u*r*m+t*d*m)*U,e[11]=(_*d*l-u*v*l-_*r*p+t*v*p+u*r*S-t*d*S)*U,e[12]=N*U,e[13]=(_*M*o-w*v*o+w*r*x-t*M*x-_*r*y+t*v*y)*U,e[14]=(w*d*o-u*M*o-w*r*f+t*M*f+u*r*y-t*d*y)*U,e[15]=(u*v*o-_*d*o+_*r*f-t*v*f-u*r*x+t*d*x)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,_=l*d;return this.set(p*u+r,p*d-o*f,p*f+o*d,0,p*d+o*f,_*d+r,_*f-o*u,0,p*f-o*d,_*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,_=u+u,v=d+d,x=l*p,S=l*_,w=l*v,M=u*_,y=u*v,m=d*v,D=f*p,L=f*_,A=f*v,N=r.x,k=r.y,U=r.z;return o[0]=(1-(M+m))*N,o[1]=(S+A)*N,o[2]=(w-L)*N,o[3]=0,o[4]=(S-A)*k,o[5]=(1-(x+m))*k,o[6]=(y+D)*k,o[7]=0,o[8]=(w+L)*U,o[9]=(y-D)*U,o[10]=(1-(x+M))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Zs.set(o[0],o[1],o[2]).length();const u=Zs.set(o[4],o[5],o[6]).length(),d=Zs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ti.copy(this);const p=1/l,_=1/u,v=1/d;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=_,Ti.elements[5]*=_,Ti.elements[6]*=_,Ti.elements[8]*=v,Ti.elements[9]*=v,Ti.elements[10]*=v,t.setFromRotationMatrix(Ti),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=rr){const f=this.elements,p=2*l/(t-e),_=2*l/(r-o),v=(t+e)/(t-e),x=(r+o)/(r-o);let S,w;if(d===rr)S=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===Sc)S=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=_,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=w,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=rr){const f=this.elements,p=1/(t-e),_=1/(r-o),v=1/(u-l),x=(t+e)*p,S=(r+o)*_;let w,M;if(d===rr)w=(u+l)*v,M=-2*v;else if(d===Sc)w=l*v,M=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*_,f[9]=0,f[13]=-S,f[2]=0,f[6]=0,f[10]=M,f[14]=-w,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Zs=new j,Ti=new It,u1=new j(0,0,0),d1=new j(1,1,1),Ur=new j,Hl=new j,ti=new j,Km=new It,Zm=new _s;class zi{constructor(e=0,t=0,r=0,o=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],f=o[1],p=o[5],_=o[9],v=o[2],x=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-yt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let h1=0;const Qm=new j,Qs=new _s,Ji=new It,Vl=new j,da=new j,f1=new j,p1=new _s,Jm=new j(1,0,0),eg=new j(0,1,0),tg=new j(0,0,1),ng={type:"added"},m1={type:"removed"},Js={type:"childadded",child:null},Ed={type:"childremoved",child:null};class en extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new j,t=new zi,r=new _s,o=new j(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new It},normalMatrix:{value:new mt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,t){return Qm.copy(e).applyQuaternion(this.quaternion),this.position.add(Qm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Vl.copy(e):Vl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(da,Vl,this.up):Ji.lookAt(Vl,da,this.up),this.quaternion.setFromRotationMatrix(Ji),o&&(Ji.extractRotation(o.matrixWorld),Qs.setFromRotationMatrix(Ji),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m1),Ed.child=e,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,p1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,_=f.length;p<_;p++){const v=f[p];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];o.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),_=u(e.images),v=u(e.shapes),x=u(e.skeletons),S=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),v.length>0&&(r.shapes=v),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(d){const f=[];for(const p in d){const _=d[p];delete _.metadata,f.push(_)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}en.DEFAULT_UP=new j(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new j,er=new j,Td=new j,tr=new j,eo=new j,to=new j,ig=new j,Cd=new j,bd=new j,Ad=new j,Rd=new Ot,Pd=new Ot,Ld=new Ot;class mi{constructor(e=new j,t=new j,r=new j){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ci.subVectors(e,t),o.cross(Ci);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ci.subVectors(o,t),er.subVectors(r,t),Td.subVectors(e,t);const u=Ci.dot(Ci),d=Ci.dot(er),f=Ci.dot(Td),p=er.dot(er),_=er.dot(Td),v=u*p-d*d;if(v===0)return l.set(0,0,0),null;const x=1/v,S=(p*f-d*_)*x,w=(u*_-d*f)*x;return l.set(1-S-w,w,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,r,o,l,u,d,f){return this.getBarycoord(e,t,r,o,tr)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,tr.x),f.addScaledVector(u,tr.y),f.addScaledVector(d,tr.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return Rd.setScalar(0),Pd.setScalar(0),Ld.setScalar(0),Rd.fromBufferAttribute(e,t),Pd.fromBufferAttribute(e,r),Ld.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Rd,l.x),u.addScaledVector(Pd,l.y),u.addScaledVector(Ld,l.z),u}static isFrontFacing(e,t,r,o){return Ci.subVectors(r,t),er.subVectors(e,t),Ci.cross(er).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Ci.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return mi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;eo.subVectors(o,r),to.subVectors(l,r),Cd.subVectors(e,r);const f=eo.dot(Cd),p=to.dot(Cd);if(f<=0&&p<=0)return t.copy(r);bd.subVectors(e,o);const _=eo.dot(bd),v=to.dot(bd);if(_>=0&&v<=_)return t.copy(o);const x=f*v-_*p;if(x<=0&&f>=0&&_<=0)return u=f/(f-_),t.copy(r).addScaledVector(eo,u);Ad.subVectors(e,l);const S=eo.dot(Ad),w=to.dot(Ad);if(w>=0&&S<=w)return t.copy(l);const M=S*p-f*w;if(M<=0&&p>=0&&w<=0)return d=p/(p-w),t.copy(r).addScaledVector(to,d);const y=_*w-S*v;if(y<=0&&v-_>=0&&S-w>=0)return ig.subVectors(l,o),d=(v-_)/(v-_+(S-w)),t.copy(o).addScaledVector(ig,d);const m=1/(y+M+x);return u=M*m,d=x*m,t.copy(r).addScaledVector(eo,u).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Gl={h:0,s:0,l:0};function Dd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class nt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=Zy(e,1),t=yt(t,0,1),r=yt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Dd(u,l,e+1/3),this.g=Dd(u,l,e),this.b=Dd(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=un){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const r=I0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return At.fromWorkingColorSpace(In.copy(this),e),Math.round(yt(In.r*255,0,255))*65536+Math.round(yt(In.g*255,0,255))*256+Math.round(yt(In.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(In.copy(this),t);const r=In.r,o=In.g,l=In.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let f,p;const _=(d+u)/2;if(d===u)f=0,p=0;else{const v=u-d;switch(p=_<=.5?v/(u+d):v/(2-u-d),u){case r:f=(o-l)/v+(o<l?6:0);break;case o:f=(l-r)/v+2;break;case l:f=(r-o)/v+4;break}f/=6}return e.h=f,e.s=p,e.l=_,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=un){At.fromWorkingColorSpace(In.copy(this),e);const t=In.r,r=In.g,o=In.b;return e!==un?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Gl);const r=md(kr.h,Gl.h,t),o=md(kr.s,Gl.s,t),l=md(kr.l,Gl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new nt;nt.NAMES=I0;let g1=0;class Gr extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=_o,this.side=Vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Qd,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(r.blending=this.blending),this.side!==Vr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zd&&(r.blendSrc=this.blendSrc),this.blendDst!==Qd&&(r.blendDst=this.blendDst),this.blendEquation!==ds&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yo extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=h0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new j,Wl=new $e;class ai{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Uh,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ki(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=kt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uh&&(e.usage=this.usage),e}}class N0 extends ai{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class U0 extends ai{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class jt extends ai{constructor(e,t,r){super(new Float32Array(e),t,r)}}let _1=0;const pi=new It,Id=new en,no=new j,ni=new xs,ha=new xs,vn=new j;class Tn extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?U0:N0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new mt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,r){return pi.makeTranslation(e,t,r),this.applyMatrix4(pi),this}scale(e,t,r){return pi.makeScale(e,t,r),this.applyMatrix4(pi),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new jt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ni.setFromBufferAttribute(l),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ha.setFromBufferAttribute(d),this.morphTargetsRelative?(vn.addVectors(ni.min,ha.min),ni.expandByPoint(vn),vn.addVectors(ni.max,ha.max),ni.expandByPoint(vn)):(ni.expandByPoint(ha.min),ni.expandByPoint(ha.max))}ni.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)vn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(vn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)vn.fromBufferAttribute(d,p),f&&(no.fromBufferAttribute(e,p),vn.add(no)),o=Math.max(o,r.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ai(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let H=0;H<r.count;H++)d[H]=new j,f[H]=new j;const p=new j,_=new j,v=new j,x=new $e,S=new $e,w=new $e,M=new j,y=new j;function m(H,P,C){p.fromBufferAttribute(r,H),_.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),x.fromBufferAttribute(l,H),S.fromBufferAttribute(l,P),w.fromBufferAttribute(l,C),_.sub(p),v.sub(p),S.sub(x),w.sub(x);const O=1/(S.x*w.y-w.x*S.y);isFinite(O)&&(M.copy(_).multiplyScalar(w.y).addScaledVector(v,-S.y).multiplyScalar(O),y.copy(v).multiplyScalar(S.x).addScaledVector(_,-w.x).multiplyScalar(O),d[H].add(M),d[P].add(M),d[C].add(M),f[H].add(y),f[P].add(y),f[C].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let H=0,P=D.length;H<P;++H){const C=D[H],O=C.start,Z=C.count;for(let $=O,ae=O+Z;$<ae;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const L=new j,A=new j,N=new j,k=new j;function U(H){N.fromBufferAttribute(o,H),k.copy(N);const P=d[H];L.copy(P),L.sub(N.multiplyScalar(N.dot(P))).normalize(),A.crossVectors(k,P);const O=A.dot(f[H])<0?-1:1;u.setXYZW(H,L.x,L.y,L.z,O)}for(let H=0,P=D.length;H<P;++H){const C=D[H],O=C.start,Z=C.count;for(let $=O,ae=O+Z;$<ae;$+=3)U(e.getX($+0)),U(e.getX($+1)),U(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const o=new j,l=new j,u=new j,d=new j,f=new j,p=new j,_=new j,v=new j;if(e)for(let x=0,S=e.count;x<S;x+=3){const w=e.getX(x+0),M=e.getX(x+1),y=e.getX(x+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,M),u.fromBufferAttribute(t,y),_.subVectors(u,l),v.subVectors(o,l),_.cross(v),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),d.add(_),f.add(_),p.add(_),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,S=t.count;x<S;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),_.subVectors(u,l),v.subVectors(o,l),_.cross(v),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(d,f){const p=d.array,_=d.itemSize,v=d.normalized,x=new p.constructor(f.length*_);let S=0,w=0;for(let M=0,y=f.length;M<y;M++){d.isInterleavedBufferAttribute?S=f[M]*d.data.stride+d.offset:S=f[M]*_;for(let m=0;m<_;m++)x[w++]=p[S++]}return new ai(x,_,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tn,r=this.index.array,o=this.attributes;for(const d in o){const f=o[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let _=0,v=p.length;_<v;_++){const x=p[_],S=e(x,r);f.push(S)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],_=[];for(let v=0,x=p.length;v<x;v++){const S=p[v];_.push(S.toJSON(e.data))}_.length>0&&(o[f]=_,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(t))}const l=e.morphAttributes;for(const p in l){const _=[],v=l[p];for(let x=0,S=v.length;x<S;x++)_.push(v[x].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,_=u.length;p<_;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rg=new It,os=new wa,jl=new ys,sg=new j,Xl=new j,$l=new j,Yl=new j,Nd=new j,ql=new j,og=new j,Kl=new j;class Ee extends en{constructor(e=new Tn,t=new yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){ql.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const _=d[f],v=l[f];_!==0&&(Nd.fromBufferAttribute(v,e),u?ql.addScaledVector(Nd,_):ql.addScaledVector(Nd.sub(t),_))}t.add(ql)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),jl.copy(r.boundingSphere),jl.applyMatrix4(l),os.copy(e.ray).recast(e.near),!(jl.containsPoint(os.origin)===!1&&(os.intersectSphere(jl,sg)===null||os.origin.distanceToSquared(sg)>(e.far-e.near)**2))&&(rg.copy(l).invert(),os.copy(e.ray).applyMatrix4(rg),!(r.boundingBox!==null&&os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,_=l.attributes.uv1,v=l.attributes.normal,x=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,M=x.length;w<M;w++){const y=x[w],m=u[y.materialIndex],D=Math.max(y.start,S.start),L=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let A=D,N=L;A<N;A+=3){const k=d.getX(A),U=d.getX(A+1),H=d.getX(A+2);o=Zl(this,m,e,r,p,_,v,k,U,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),M=Math.min(d.count,S.start+S.count);for(let y=w,m=M;y<m;y+=3){const D=d.getX(y),L=d.getX(y+1),A=d.getX(y+2);o=Zl(this,u,e,r,p,_,v,D,L,A),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let w=0,M=x.length;w<M;w++){const y=x[w],m=u[y.materialIndex],D=Math.max(y.start,S.start),L=Math.min(f.count,Math.min(y.start+y.count,S.start+S.count));for(let A=D,N=L;A<N;A+=3){const k=A,U=A+1,H=A+2;o=Zl(this,m,e,r,p,_,v,k,U,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const w=Math.max(0,S.start),M=Math.min(f.count,S.start+S.count);for(let y=w,m=M;y<m;y+=3){const D=y,L=y+1,A=y+2;o=Zl(this,u,e,r,p,_,v,D,L,A),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function v1(s,e,t,r,o,l,u,d){let f;if(e.side===Vn?f=r.intersectTriangle(u,l,o,!0,d):f=r.intersectTriangle(o,l,u,e.side===Vr,d),f===null)return null;Kl.copy(d),Kl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Kl);return p<t.near||p>t.far?null:{distance:p,point:Kl.clone(),object:s}}function Zl(s,e,t,r,o,l,u,d,f,p){s.getVertexPosition(d,Xl),s.getVertexPosition(f,$l),s.getVertexPosition(p,Yl);const _=v1(s,e,t,r,Xl,$l,Yl,og);if(_){const v=new j;mi.getBarycoord(og,Xl,$l,Yl,v),o&&(_.uv=mi.getInterpolatedAttribute(o,d,f,p,v,new $e)),l&&(_.uv1=mi.getInterpolatedAttribute(l,d,f,p,v,new $e)),u&&(_.normal=mi.getInterpolatedAttribute(u,d,f,p,v,new j),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:f,c:p,normal:new j,materialIndex:0};mi.getNormal(Xl,$l,Yl,x.normal),_.face=x,_.barycoord=v}return _}class Je extends Tn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],_=[],v=[];let x=0,S=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(v,2));function w(M,y,m,D,L,A,N,k,U,H,P){const C=A/U,O=N/H,Z=A/2,$=N/2,ae=k/2,de=U+1,oe=H+1;let le=0,V=0;const he=new j;for(let ce=0;ce<oe;ce++){const z=ce*O-$;for(let ie=0;ie<de;ie++){const Oe=ie*C-Z;he[M]=Oe*D,he[y]=z*L,he[m]=ae,p.push(he.x,he.y,he.z),he[M]=0,he[y]=0,he[m]=k>0?1:-1,_.push(he.x,he.y,he.z),v.push(ie/U),v.push(1-ce/H),le+=1}}for(let ce=0;ce<H;ce++)for(let z=0;z<U;z++){const ie=x+z+de*ce,Oe=x+z+de*(ce+1),te=x+(z+1)+de*(ce+1),me=x+(z+1)+de*ce;f.push(ie,Oe,me),f.push(Oe,te,me),V+=6}d.addGroup(S,V,P),S+=V,x+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Hn(s){const e={};for(let t=0;t<s.length;t++){const r=bo(s[t]);for(const o in r)e[o]=r[o]}return e}function x1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function k0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Ma={clone:bo,merge:Hn};var y1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nn extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=x1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class F0 extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new j,ag=new $e,lg=new $e;class ii extends F0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kh*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,ag,lg),t.subVectors(lg,ag)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_c*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const io=-90,ro=1;class M1 extends en{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ii(io,ro,e,t);o.layers=this.layers,this.add(o);const l=new ii(io,ro,e,t);l.layers=this.layers,this.add(l);const u=new ii(io,ro,e,t);u.layers=this.layers,this.add(u);const d=new ii(io,ro,e,t);d.layers=this.layers,this.add(d);const f=new ii(io,ro,e,t);f.layers=this.layers,this.add(f);const p=new ii(io,ro,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===rr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Sc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,_]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,p),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,o),e.render(t,_),e.setRenderTarget(v,x,S),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class O0 extends Un{constructor(e,t,r,o,l,u,d,f,p,_){e=e!==void 0?e:[],t=t!==void 0?t:Mo,super(e,t,r,o,l,u,d,f,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class w1 extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new O0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Je(5,5,5),l=new Nn({name:"CubemapFromEquirect",uniforms:bo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Vn,blending:sr});l.uniforms.tEquirect.value=t;const u=new Ee(o,l),d=t.minFilter;return t.minFilter===ps&&(t.minFilter=Fi),new M1(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}class po{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new po(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class E1 extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class T1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new j;class wc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=ki(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=kt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new ai(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ec extends Gr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let so;const fa=new j,oo=new j,ao=new j,lo=new $e,pa=new $e,z0=new It,Ql=new j,ma=new j,Jl=new j,cg=new $e,Ud=new $e,ug=new $e;class Fh extends en{constructor(e=new Ec){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new Tn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new T1(t,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new wc(r,3,0,!1)),so.setAttribute("uv",new wc(r,2,3,!1))}this.geometry=so,this.material=e,this.center=new $e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ao.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;ec(Ql.set(-.5,-.5,0),ao,u,oo,o,l),ec(ma.set(.5,-.5,0),ao,u,oo,o,l),ec(Jl.set(.5,.5,0),ao,u,oo,o,l),cg.set(0,0),Ud.set(1,0),ug.set(1,1);let d=e.ray.intersectTriangle(Ql,ma,Jl,!1,fa);if(d===null&&(ec(ma.set(-.5,.5,0),ao,u,oo,o,l),Ud.set(0,1),d=e.ray.intersectTriangle(Ql,Jl,ma,!1,fa),d===null))return;const f=e.ray.origin.distanceTo(fa);f<e.near||f>e.far||t.push({distance:f,point:fa.clone(),uv:mi.getInterpolation(fa,Ql,ma,Jl,cg,Ud,ug,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ec(s,e,t,r,o,l){lo.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(pa.x=l*lo.x-o*lo.y,pa.y=o*lo.x+l*lo.y):pa.copy(lo),s.copy(e),s.x+=pa.x,s.y+=pa.y,s.applyMatrix4(z0)}class C1 extends Un{constructor(e=null,t=1,r=1,o,l,u,d,f,p=oi,_=oi,v,x){super(null,u,d,f,p,_,o,l,v,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dg extends ai{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const co=new It,hg=new It,tc=[],fg=new xs,b1=new It,ga=new Ee,_a=new ys;class nc extends Ee{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,b1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,co),fg.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(fg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,co),_a.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let d=0;d<r.length;d++)r[d]=o[u+d]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(r),e.ray.intersectsSphere(_a)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,co),hg.multiplyMatrices(r,co),ga.matrixWorld=hg,ga.raycast(e,tc);for(let u=0,d=tc.length;u<d;u++){const f=tc[u];f.instanceId=l,f.object=this,t.push(f)}tc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new C1(new Float32Array(o*this.count),o,this.count,Yh,Oi));const l=this.morphTexture.source.data.data;let u=0;for(let p=0;p<r.length;p++)u+=r[p];const d=this.geometry.morphTargetsRelative?1:1-u,f=o*e;l[f]=d,l.set(r,f+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const kd=new j,A1=new j,R1=new mt;class Or{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=kd.subVectors(r,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(kd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||R1.getNormalMatrix(e),o=this.coplanarPoint(kd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new ys,ic=new j;class Jh{constructor(e=new Or,t=new Or,r=new Or,o=new Or,l=new Or,u=new Or){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=rr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],f=o[3],p=o[4],_=o[5],v=o[6],x=o[7],S=o[8],w=o[9],M=o[10],y=o[11],m=o[12],D=o[13],L=o[14],A=o[15];if(r[0].setComponents(f-l,x-p,y-S,A-m).normalize(),r[1].setComponents(f+l,x+p,y+S,A+m).normalize(),r[2].setComponents(f+u,x+_,y+w,A+D).normalize(),r[3].setComponents(f-u,x-_,y-w,A-D).normalize(),r[4].setComponents(f-d,x-v,y-M,A-L).normalize(),t===rr)r[5].setComponents(f+d,x+v,y+M,A+L).normalize();else if(t===Sc)r[5].setComponents(d,v,M,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ic.x=o.normal.x>0?e.max.x:e.min.x,ic.y=o.normal.y>0?e.max.y:e.min.y,ic.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class B0 extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tc=new j,Cc=new j,pg=new It,va=new wa,rc=new ys,Fd=new j,mg=new j;class P1 extends en{constructor(e=new Tn,t=new B0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Tc.fromBufferAttribute(t,o-1),Cc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Tc.distanceTo(Cc);e.setAttribute("lineDistance",new jt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),rc.copy(r.boundingSphere),rc.applyMatrix4(o),rc.radius+=l,e.ray.intersectsSphere(rc)===!1)return;pg.copy(o).invert(),va.copy(e.ray).applyMatrix4(pg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=this.isLineSegments?2:1,_=r.index,x=r.attributes.position;if(_!==null){const S=Math.max(0,u.start),w=Math.min(_.count,u.start+u.count);for(let M=S,y=w-1;M<y;M+=p){const m=_.getX(M),D=_.getX(M+1),L=sc(this,e,va,f,m,D);L&&t.push(L)}if(this.isLineLoop){const M=_.getX(w-1),y=_.getX(S),m=sc(this,e,va,f,M,y);m&&t.push(m)}}else{const S=Math.max(0,u.start),w=Math.min(x.count,u.start+u.count);for(let M=S,y=w-1;M<y;M+=p){const m=sc(this,e,va,f,M,M+1);m&&t.push(m)}if(this.isLineLoop){const M=sc(this,e,va,f,w-1,S);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function sc(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(Tc.fromBufferAttribute(u,o),Cc.fromBufferAttribute(u,l),t.distanceSqToSegment(Tc,Cc,Fd,mg)>r)return;Fd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Fd);if(!(f<e.near||f>e.far))return{distance:f,point:mg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const gg=new j,_g=new j;class L1 extends P1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)gg.fromBufferAttribute(t,o),_g.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+gg.distanceTo(_g);e.setAttribute("lineDistance",new jt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H0 extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vg=new It,Oh=new wa,oc=new ys,ac=new j;class D1 extends en{constructor(e=new Tn,t=new H0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),oc.copy(r.boundingSphere),oc.applyMatrix4(o),oc.radius+=l,e.ray.intersectsSphere(oc)===!1)return;vg.copy(o).invert(),Oh.copy(e.ray).applyMatrix4(vg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=r.index,v=r.attributes.position;if(p!==null){const x=Math.max(0,u.start),S=Math.min(p.count,u.start+u.count);for(let w=x,M=S;w<M;w++){const y=p.getX(w);ac.fromBufferAttribute(v,y),xg(ac,y,f,o,e,t,this)}}else{const x=Math.max(0,u.start),S=Math.min(v.count,u.start+u.count);for(let w=x,M=S;w<M;w++)ac.fromBufferAttribute(v,w),xg(ac,w,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function xg(s,e,t,r,o,l,u){const d=Oh.distanceSqToPoint(s);if(d<t){const f=new j;Oh.closestPointToPoint(s,f),f.applyMatrix4(r);const p=o.ray.origin.distanceTo(f);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class gi extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ss extends Un{constructor(e,t,r,o,l,u,d,f,p){super(e,t,r,o,l,u,d,f,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class V0 extends Un{constructor(e,t,r,o,l,u,d,f,p,_=vo){if(_!==vo&&_!==To)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===vo&&(r=gs),r===void 0&&_===To&&(r=Eo),super(null,o,l,u,d,f,_,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:oi,this.minFilter=f!==void 0?f:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ef extends Tn{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],d=[],f=[],p=new j,_=new $e;u.push(0,0,0),d.push(0,0,1),f.push(.5,.5);for(let v=0,x=3;v<=t;v++,x+=3){const S=r+v/t*o;p.x=e*Math.cos(S),p.y=e*Math.sin(S),u.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(u[x]/e+1)/2,_.y=(u[x+1]/e+1)/2,f.push(_.x,_.y)}for(let v=1;v<=t;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wn extends Tn{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const p=this;o=Math.floor(o),l=Math.floor(l);const _=[],v=[],x=[],S=[];let w=0;const M=[],y=r/2;let m=0;D(),u===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new jt(v,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(S,2));function D(){const A=new j,N=new j;let k=0;const U=(t-e)/r;for(let H=0;H<=l;H++){const P=[],C=H/l,O=C*(t-e)+e;for(let Z=0;Z<=o;Z++){const $=Z/o,ae=$*f+d,de=Math.sin(ae),oe=Math.cos(ae);N.x=O*de,N.y=-C*r+y,N.z=O*oe,v.push(N.x,N.y,N.z),A.set(de,U,oe).normalize(),x.push(A.x,A.y,A.z),S.push($,1-C),P.push(w++)}M.push(P)}for(let H=0;H<o;H++)for(let P=0;P<l;P++){const C=M[P][H],O=M[P+1][H],Z=M[P+1][H+1],$=M[P][H+1];(e>0||P!==0)&&(_.push(C,O,$),k+=3),(t>0||P!==l-1)&&(_.push(O,Z,$),k+=3)}p.addGroup(m,k,0),m+=k}function L(A){const N=w,k=new $e,U=new j;let H=0;const P=A===!0?e:t,C=A===!0?1:-1;for(let Z=1;Z<=o;Z++)v.push(0,y*C,0),x.push(0,C,0),S.push(.5,.5),w++;const O=w;for(let Z=0;Z<=o;Z++){const ae=Z/o*f+d,de=Math.cos(ae),oe=Math.sin(ae);U.x=P*oe,U.y=y*C,U.z=P*de,v.push(U.x,U.y,U.z),x.push(0,C,0),k.x=de*.5+.5,k.y=oe*.5*C+.5,S.push(k.x,k.y),w++}for(let Z=0;Z<o;Z++){const $=N+Z,ae=O+Z;A===!0?_.push(ae,ae+1,$):_.push(ae+1,ae,$),H+=3}p.addGroup(m,H,A===!0?1:2),m+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ea extends wn{constructor(e=1,t=1,r=32,o=1,l=!1,u=0,d=Math.PI*2){super(0,e,t,r,o,l,u,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:d}}static fromJSON(e){return new Ea(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends Tn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(o),p=d+1,_=f+1,v=e/d,x=t/f,S=[],w=[],M=[],y=[];for(let m=0;m<_;m++){const D=m*x-u;for(let L=0;L<p;L++){const A=L*v-l;w.push(A,-D,0),M.push(0,0,1),y.push(L/d),y.push(1-m/f)}}for(let m=0;m<f;m++)for(let D=0;D<d;D++){const L=D+p*m,A=D+p*(m+1),N=D+1+p*(m+1),k=D+1+p*m;S.push(L,A,k),S.push(A,N,k)}this.setIndex(S),this.setAttribute("position",new jt(w,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rc extends Tn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let p=0;const _=[],v=new j,x=new j,S=[],w=[],M=[],y=[];for(let m=0;m<=r;m++){const D=[],L=m/r;let A=0;m===0&&u===0?A=.5/t:m===r&&f===Math.PI&&(A=-.5/t);for(let N=0;N<=t;N++){const k=N/t;v.x=-e*Math.cos(o+k*l)*Math.sin(u+L*d),v.y=e*Math.cos(u+L*d),v.z=e*Math.sin(o+k*l)*Math.sin(u+L*d),w.push(v.x,v.y,v.z),x.copy(v).normalize(),M.push(x.x,x.y,x.z),y.push(k+A,1-L),D.push(p++)}_.push(D)}for(let m=0;m<r;m++)for(let D=0;D<t;D++){const L=_[m][D+1],A=_[m][D],N=_[m+1][D],k=_[m+1][D+1];(m!==0||u>0)&&S.push(L,A,k),(m!==r-1||f<Math.PI)&&S.push(A,N,k)}this.setIndex(S),this.setAttribute("position",new jt(w,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ri extends Tn{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],d=[],f=[],p=[],_=new j,v=new j,x=new j;for(let S=0;S<=r;S++)for(let w=0;w<=o;w++){const M=w/o*l,y=S/r*Math.PI*2;v.x=(e+t*Math.cos(y))*Math.cos(M),v.y=(e+t*Math.cos(y))*Math.sin(M),v.z=t*Math.sin(y),d.push(v.x,v.y,v.z),_.x=e*Math.cos(M),_.y=e*Math.sin(M),x.subVectors(v,_).normalize(),f.push(x.x,x.y,x.z),p.push(w/o),p.push(S/r)}for(let S=1;S<=r;S++)for(let w=1;w<=o;w++){const M=(o+1)*S+w-1,y=(o+1)*(S-1)+w-1,m=(o+1)*(S-1)+w,D=(o+1)*S+w;u.push(M,y,D),u.push(y,m,D)}this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class I1 extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xt extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=A0,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class N1 extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class U1 extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class tf extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class k1 extends tf{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Od=new It,yg=new j,Sg=new j;class G0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jh,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),Sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sg),t.updateMatrixWorld(),Od.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Mg=new It,xa=new j,zd=new j;class F1 extends G0{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),xa.setFromMatrixPosition(e.matrixWorld),r.position.copy(xa),zd.copy(r.position),zd.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(zd),r.updateMatrixWorld(),o.makeTranslation(-xa.x,-xa.y,-xa.z),Mg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mg)}}class O1 extends tf{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new F1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nf extends F0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=_*this.view.offsetY,f=d-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class z1 extends G0{constructor(){super(new nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wg extends tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new z1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class B1 extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class W0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Eg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Eg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Eg(){return performance.now()}const Tg=new It;class H1{constructor(e,t,r=0,o=1/0){this.ray=new wa(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Qh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tg),this}intersectObject(e,t=!0,r=[]){return zh(e,this,r,t),r.sort(Cg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)zh(e[o],this,r,t);return r.sort(Cg),r}}function Cg(s,e){return s.distance-e.distance}function zh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)zh(l[u],e,t,!0)}}class bg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class V1 extends L1{constructor(e=10,t=10,r=4473924,o=8947848){r=new nt(r),o=new nt(o);const l=t/2,u=e/t,d=e/2,f=[],p=[];for(let x=0,S=0,w=-d;x<=t;x++,w+=u){f.push(-d,0,w,d,0,w),f.push(w,0,-d,w,0,d);const M=x===l?r:o;M.toArray(p,S),S+=3,M.toArray(p,S),S+=3,M.toArray(p,S),S+=3,M.toArray(p,S),S+=3}const _=new Tn;_.setAttribute("position",new jt(f,3)),_.setAttribute("color",new jt(p,3));const v=new B0({vertexColors:!0,toneMapped:!1});super(_,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class G1 extends vs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Ag(s,e,t,r){const o=W1(r);switch(t){case M0:return s*e;case E0:return s*e;case T0:return s*e*2;case Yh:return s*e/o.components*o.byteLength;case qh:return s*e/o.components*o.byteLength;case C0:return s*e*2/o.components*o.byteLength;case Kh:return s*e*2/o.components*o.byteLength;case w0:return s*e*3/o.components*o.byteLength;case bi:return s*e*4/o.components*o.byteLength;case Zh:return s*e*4/o.components*o.byteLength;case hc:case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pc:case mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uh:case hh:return Math.max(s,16)*Math.max(e,8)/4;case ch:case dh:return Math.max(s,8)*Math.max(e,8)/2;case fh:case ph:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case gc:case Ph:case Lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case b0:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Nh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W1(s){switch(s){case cr:case x0:return{byteLength:1,components:1};case Sa:case y0:case or:return{byteLength:2,components:1};case Xh:case $h:return{byteLength:2,components:4};case gs:case jh:case Oi:return{byteLength:4,components:1};case S0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j0(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function j1(s){const e=new WeakMap;function t(d,f){const p=d.array,_=d.usage,v=p.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,p,_),d.onUploadCallback();let S;if(p instanceof Float32Array)S=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=s.SHORT;else if(p instanceof Uint32Array)S=s.UNSIGNED_INT;else if(p instanceof Int32Array)S=s.INT;else if(p instanceof Int8Array)S=s.BYTE;else if(p instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,p){const _=f.array,v=f.updateRanges;if(s.bindBuffer(p,d),v.length===0)s.bufferSubData(p,0,_);else{v.sort((S,w)=>S.start-w.start);let x=0;for(let S=1;S<v.length;S++){const w=v[x],M=v[S];M.start<=w.start+w.count+1?w.count=Math.max(w.count,M.start+M.count-w.start):(++x,v[x]=M)}v.length=x+1;for(let S=0,w=v.length;S<w;S++){const M=v[S];s.bufferSubData(p,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:o,remove:l,update:u}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eS=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sS=`#ifdef USE_IRIDESCENCE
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
#endif`,oS=`#ifdef USE_BUMPMAP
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
#endif`,aS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mS=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_S=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MS="gl_FragColor = linearToOutputTexel( gl_FragColor );",wS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ES=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,TS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,CS=`#ifdef USE_ENVMAP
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
#endif`,bS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,RS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IS=`#ifdef USE_GRADIENTMAP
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
}`,NS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,US=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FS=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,OS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,WS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,XS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$S=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pM=`#ifdef USE_NORMALMAP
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
#endif`,mM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,SM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,PM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,LM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DM=`#ifdef USE_SKINNING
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
#endif`,IM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NM=`#ifdef USE_SKINNING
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
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zM=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`#include <common>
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
}`,QM=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JM=`#define DISTANCE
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
}`,ew=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iw=`uniform float scale;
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
}`,rw=`uniform vec3 diffuse;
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
}`,sw=`#include <common>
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
}`,ow=`uniform vec3 diffuse;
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
}`,aw=`#define LAMBERT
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
}`,lw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cw=`#define MATCAP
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
}`,uw=`#define MATCAP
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
}`,dw=`#define NORMAL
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
}`,hw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fw=`#define PHONG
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
}`,pw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mw=`#define STANDARD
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
}`,gw=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,_w=`#define TOON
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
}`,vw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xw=`uniform float size;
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
}`,yw=`uniform vec3 diffuse;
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
}`,Sw=`#include <common>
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
}`,Mw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ww=`uniform float rotation;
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
}`,Ew=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:X1,alphahash_pars_fragment:$1,alphamap_fragment:Y1,alphamap_pars_fragment:q1,alphatest_fragment:K1,alphatest_pars_fragment:Z1,aomap_fragment:Q1,aomap_pars_fragment:J1,batching_pars_vertex:eS,batching_vertex:tS,begin_vertex:nS,beginnormal_vertex:iS,bsdfs:rS,iridescence_fragment:sS,bumpmap_pars_fragment:oS,clipping_planes_fragment:aS,clipping_planes_pars_fragment:lS,clipping_planes_pars_vertex:cS,clipping_planes_vertex:uS,color_fragment:dS,color_pars_fragment:hS,color_pars_vertex:fS,color_vertex:pS,common:mS,cube_uv_reflection_fragment:gS,defaultnormal_vertex:_S,displacementmap_pars_vertex:vS,displacementmap_vertex:xS,emissivemap_fragment:yS,emissivemap_pars_fragment:SS,colorspace_fragment:MS,colorspace_pars_fragment:wS,envmap_fragment:ES,envmap_common_pars_fragment:TS,envmap_pars_fragment:CS,envmap_pars_vertex:bS,envmap_physical_pars_fragment:OS,envmap_vertex:AS,fog_vertex:RS,fog_pars_vertex:PS,fog_fragment:LS,fog_pars_fragment:DS,gradientmap_pars_fragment:IS,lightmap_pars_fragment:NS,lights_lambert_fragment:US,lights_lambert_pars_fragment:kS,lights_pars_begin:FS,lights_toon_fragment:zS,lights_toon_pars_fragment:BS,lights_phong_fragment:HS,lights_phong_pars_fragment:VS,lights_physical_fragment:GS,lights_physical_pars_fragment:WS,lights_fragment_begin:jS,lights_fragment_maps:XS,lights_fragment_end:$S,logdepthbuf_fragment:YS,logdepthbuf_pars_fragment:qS,logdepthbuf_pars_vertex:KS,logdepthbuf_vertex:ZS,map_fragment:QS,map_pars_fragment:JS,map_particle_fragment:eM,map_particle_pars_fragment:tM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphinstance_vertex:rM,morphcolor_vertex:sM,morphnormal_vertex:oM,morphtarget_pars_vertex:aM,morphtarget_vertex:lM,normal_fragment_begin:cM,normal_fragment_maps:uM,normal_pars_fragment:dM,normal_pars_vertex:hM,normal_vertex:fM,normalmap_pars_fragment:pM,clearcoat_normal_fragment_begin:mM,clearcoat_normal_fragment_maps:gM,clearcoat_pars_fragment:_M,iridescence_pars_fragment:vM,opaque_fragment:xM,packing:yM,premultiplied_alpha_fragment:SM,project_vertex:MM,dithering_fragment:wM,dithering_pars_fragment:EM,roughnessmap_fragment:TM,roughnessmap_pars_fragment:CM,shadowmap_pars_fragment:bM,shadowmap_pars_vertex:AM,shadowmap_vertex:RM,shadowmask_pars_fragment:PM,skinbase_vertex:LM,skinning_pars_vertex:DM,skinning_vertex:IM,skinnormal_vertex:NM,specularmap_fragment:UM,specularmap_pars_fragment:kM,tonemapping_fragment:FM,tonemapping_pars_fragment:OM,transmission_fragment:zM,transmission_pars_fragment:BM,uv_pars_fragment:HM,uv_pars_vertex:VM,uv_vertex:GM,worldpos_vertex:WM,background_vert:jM,background_frag:XM,backgroundCube_vert:$M,backgroundCube_frag:YM,cube_vert:qM,cube_frag:KM,depth_vert:ZM,depth_frag:QM,distanceRGBA_vert:JM,distanceRGBA_frag:ew,equirect_vert:tw,equirect_frag:nw,linedashed_vert:iw,linedashed_frag:rw,meshbasic_vert:sw,meshbasic_frag:ow,meshlambert_vert:aw,meshlambert_frag:lw,meshmatcap_vert:cw,meshmatcap_frag:uw,meshnormal_vert:dw,meshnormal_frag:hw,meshphong_vert:fw,meshphong_frag:pw,meshphysical_vert:mw,meshphysical_frag:gw,meshtoon_vert:_w,meshtoon_frag:vw,points_vert:xw,points_frag:yw,shadow_vert:Sw,shadow_frag:Mw,sprite_vert:ww,sprite_frag:Ew},Ne={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ui={basic:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Hn([Ne.points,Ne.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Hn([Ne.common,Ne.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Hn([Ne.sprite,Ne.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Hn([Ne.lights,Ne.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ui.physical={uniforms:Hn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const lc={r:0,b:0,g:0},ls=new zi,Tw=new It;function Cw(s,e,t,r,o,l,u){const d=new nt(0);let f=l===!0?0:1,p,_,v=null,x=0,S=null;function w(L){let A=L.isScene===!0?L.background:null;return A&&A.isTexture&&(A=(L.backgroundBlurriness>0?t:e).get(A)),A}function M(L){let A=!1;const N=w(L);N===null?m(d,f):N&&N.isColor&&(m(N,1),A=!0);const k=s.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,u):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(L,A){const N=w(A);N&&(N.isCubeTexture||N.mapping===Ac)?(_===void 0&&(_=new Ee(new Je(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:bo(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(k,U,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),ls.copy(A.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),_.material.uniforms.envMap.value=N,_.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(ls)),_.material.toneMapped=At.getTransfer(N.colorSpace)!==Nt,(v!==N||x!==N.version||S!==s.toneMapping)&&(_.material.needsUpdate=!0,v=N,x=N.version,S=s.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Ee(new ms(2,2),new Nn({name:"BackgroundMaterial",uniforms:bo(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Vr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,p.material.toneMapped=At.getTransfer(N.colorSpace)!==Nt,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(v!==N||x!==N.version||S!==s.toneMapping)&&(p.material.needsUpdate=!0,v=N,x=N.version,S=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function m(L,A){L.getRGB(lc,k0(s)),r.buffers.color.setClear(lc.r,lc.g,lc.b,A,u)}function D(){_!==void 0&&(_.geometry.dispose(),_.material.dispose()),p!==void 0&&(p.geometry.dispose(),p.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,A=1){d.set(L),f=A,m(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,m(d,f)},render:M,addToRenderList:y,dispose:D}}function bw(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,u=!1;function d(C,O,Z,$,ae){let de=!1;const oe=v($,Z,O);l!==oe&&(l=oe,p(l.object)),de=S(C,$,Z,ae),de&&w(C,$,Z,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,A(C,O,Z,$),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function f(){return s.createVertexArray()}function p(C){return s.bindVertexArray(C)}function _(C){return s.deleteVertexArray(C)}function v(C,O,Z){const $=Z.wireframe===!0;let ae=r[C.id];ae===void 0&&(ae={},r[C.id]=ae);let de=ae[O.id];de===void 0&&(de={},ae[O.id]=de);let oe=de[$];return oe===void 0&&(oe=x(f()),de[$]=oe),oe}function x(C){const O=[],Z=[],$=[];for(let ae=0;ae<t;ae++)O[ae]=0,Z[ae]=0,$[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:$,object:C,attributes:{},index:null}}function S(C,O,Z,$){const ae=l.attributes,de=O.attributes;let oe=0;const le=Z.getAttributes();for(const V in le)if(le[V].location>=0){const ce=ae[V];let z=de[V];if(z===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),ce===void 0||ce.attribute!==z||z&&ce.data!==z.data)return!0;oe++}return l.attributesNum!==oe||l.index!==$}function w(C,O,Z,$){const ae={},de=O.attributes;let oe=0;const le=Z.getAttributes();for(const V in le)if(le[V].location>=0){let ce=de[V];ce===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor));const z={};z.attribute=ce,ce&&ce.data&&(z.data=ce.data),ae[V]=z,oe++}l.attributes=ae,l.attributesNum=oe,l.index=$}function M(){const C=l.newAttributes;for(let O=0,Z=C.length;O<Z;O++)C[O]=0}function y(C){m(C,0)}function m(C,O){const Z=l.newAttributes,$=l.enabledAttributes,ae=l.attributeDivisors;Z[C]=1,$[C]===0&&(s.enableVertexAttribArray(C),$[C]=1),ae[C]!==O&&(s.vertexAttribDivisor(C,O),ae[C]=O)}function D(){const C=l.newAttributes,O=l.enabledAttributes;for(let Z=0,$=O.length;Z<$;Z++)O[Z]!==C[Z]&&(s.disableVertexAttribArray(Z),O[Z]=0)}function L(C,O,Z,$,ae,de,oe){oe===!0?s.vertexAttribIPointer(C,O,Z,ae,de):s.vertexAttribPointer(C,O,Z,$,ae,de)}function A(C,O,Z,$){M();const ae=$.attributes,de=Z.getAttributes(),oe=O.defaultAttributeValues;for(const le in de){const V=de[le];if(V.location>=0){let he=ae[le];if(he===void 0&&(le==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),le==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),he!==void 0){const ce=he.normalized,z=he.itemSize,ie=e.get(he);if(ie===void 0)continue;const Oe=ie.buffer,te=ie.type,me=ie.bytesPerElement,Ce=te===s.INT||te===s.UNSIGNED_INT||he.gpuType===jh;if(he.isInterleavedBufferAttribute){const we=he.data,Re=we.stride,Pe=he.offset;if(we.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)m(V.location+Qe,we.meshPerAttribute);C.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)y(V.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let Qe=0;Qe<V.locationSize;Qe++)L(V.location+Qe,z/V.locationSize,te,ce,Re*me,(Pe+z/V.locationSize*Qe)*me,Ce)}else{if(he.isInstancedBufferAttribute){for(let we=0;we<V.locationSize;we++)m(V.location+we,he.meshPerAttribute);C.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let we=0;we<V.locationSize;we++)y(V.location+we);s.bindBuffer(s.ARRAY_BUFFER,Oe);for(let we=0;we<V.locationSize;we++)L(V.location+we,z/V.locationSize,te,ce,z*me,z/V.locationSize*we*me,Ce)}}else if(oe!==void 0){const ce=oe[le];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(V.location,ce);break;case 3:s.vertexAttrib3fv(V.location,ce);break;case 4:s.vertexAttrib4fv(V.location,ce);break;default:s.vertexAttrib1fv(V.location,ce)}}}}D()}function N(){H();for(const C in r){const O=r[C];for(const Z in O){const $=O[Z];for(const ae in $)_($[ae].object),delete $[ae];delete O[Z]}delete r[C]}}function k(C){if(r[C.id]===void 0)return;const O=r[C.id];for(const Z in O){const $=O[Z];for(const ae in $)_($[ae].object),delete $[ae];delete O[Z]}delete r[C.id]}function U(C){for(const O in r){const Z=r[O];if(Z[C.id]===void 0)continue;const $=Z[C.id];for(const ae in $)_($[ae].object),delete $[ae];delete Z[C.id]}}function H(){P(),u=!0,l!==o&&(l=o,p(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:P,dispose:N,releaseStatesOfGeometry:k,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:y,disableUnusedAttributes:D}}function Aw(s,e,t){let r;function o(p){r=p}function l(p,_){s.drawArrays(r,p,_),t.update(_,r,1)}function u(p,_,v){v!==0&&(s.drawArraysInstanced(r,p,_,v),t.update(_,r,v))}function d(p,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,v);let S=0;for(let w=0;w<v;w++)S+=_[w];t.update(S,r,1)}function f(p,_,v,x){if(v===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let w=0;w<p.length;w++)u(p[w],_[w],x[w]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,_,0,x,0,v);let w=0;for(let M=0;M<v;M++)w+=_[M]*x[M];t.update(w,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function Rw(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==bi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const H=U===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==cr&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Oi&&!H)}function f(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=f(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const v=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=w>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:w,maxTextureSize:M,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:D,maxVaryings:L,maxFragmentUniforms:A,vertexTextures:N,maxSamples:k}}function Pw(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Or,d=new mt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||r!==0||o;return o=x,r=v.length,S},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,x){t=_(v,x,0)},this.setState=function(v,x,S){const w=v.clippingPlanes,M=v.clipIntersection,y=v.clipShadows,m=s.get(v);if(!o||w===null||w.length===0||l&&!y)l?_(null):p();else{const D=l?0:r,L=D*4;let A=m.clippingState||null;f.value=A,A=_(w,x,L,S);for(let N=0;N!==L;++N)A[N]=t[N];m.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=D}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(v,x,S,w){const M=v!==null?v.length:0;let y=null;if(M!==0){if(y=f.value,w!==!0||y===null){const m=S+M*4,D=x.matrixWorldInverse;d.getNormalMatrix(D),(y===null||y.length<m)&&(y=new Float32Array(m));for(let L=0,A=S;L!==M;++L,A+=4)u.copy(v[L]).applyMatrix4(D,d),u.normal.toArray(y,A),y[A+3]=u.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,y}}function Lw(s){let e=new WeakMap;function t(u,d){return d===oh?u.mapping=Mo:d===ah&&(u.mapping=wo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===oh||d===ah)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new w1(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",o),t(p.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const mo=4,Rg=[.125,.215,.35,.446,.526,.582],hs=20,Bd=new nf,Pg=new nt;let Hd=null,Vd=0,Gd=0,Wd=!1;const us=(1+Math.sqrt(5))/2,uo=1/us,Lg=[new j(-us,uo,0),new j(us,uo,0),new j(-uo,0,us),new j(uo,0,us),new j(0,us,-uo),new j(0,us,uo),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class Dg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Hd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hd,Vd,Gd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:or,format:bi,colorSpace:Co,depthBuffer:!1},o=Ig(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ig(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dw(l)),this._blurMaterial=Iw(l,e,t)}return o}_compileMaterial(e){const t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,Bd)}_sceneToCubeUV(e,t,r,o){const d=new ii(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,v=_.autoClear,x=_.toneMapping;_.getClearColor(Pg),_.toneMapping=Br,_.autoClear=!1;const S=new yo({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),w=new Ee(new Je,S);let M=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,M=!0):(S.color.copy(Pg),M=!0);for(let m=0;m<6;m++){const D=m%3;D===0?(d.up.set(0,f[m],0),d.lookAt(p[m],0,0)):D===1?(d.up.set(0,0,f[m]),d.lookAt(0,p[m],0)):(d.up.set(0,f[m],0),d.lookAt(0,0,p[m]));const L=this._cubeSize;cc(o,D*L,m>2?L:0,L,L),_.setRenderTarget(o),M&&_.render(w,d),_.render(e,d)}w.geometry.dispose(),w.material.dispose(),_.toneMapping=x,_.autoClear=v,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Mo||e.mapping===wo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ug()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ng());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Ee(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;cc(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,Bd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Lg[(o-l-1)%Lg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,v=new Ee(this._lodPlanes[o],p),x=p.uniforms,S=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*hs-1),M=l/w,y=isFinite(l)?1+Math.floor(_*M):hs;y>hs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${hs}`);const m=[];let D=0;for(let U=0;U<hs;++U){const H=U/M,P=Math.exp(-H*H/2);m.push(P),U===0?D+=P:U<y&&(D+=2*P)}for(let U=0;U<m.length;U++)m[U]=m[U]/D;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=m,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=w,x.mipInt.value=L-r;const A=this._sizeLods[o],N=3*A*(o>L-mo?o-L+mo:0),k=4*(this._cubeSize-A);cc(t,N,k,3*A,2*A),f.setRenderTarget(t),f.render(v,Bd)}}function Dw(s){const e=[],t=[],r=[];let o=s;const l=s-mo+1+Rg.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let f=1/d;u>s-mo?f=Rg[u-s+mo-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),_=-p,v=1+p,x=[_,_,v,_,v,v,_,_,v,v,_,v],S=6,w=6,M=3,y=2,m=1,D=new Float32Array(M*w*S),L=new Float32Array(y*w*S),A=new Float32Array(m*w*S);for(let k=0;k<S;k++){const U=k%3*2/3-1,H=k>2?0:-1,P=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];D.set(P,M*w*k),L.set(x,y*w*k);const C=[k,k,k,k,k,k];A.set(C,m*w*k)}const N=new Tn;N.setAttribute("position",new ai(D,M)),N.setAttribute("uv",new ai(L,y)),N.setAttribute("faceIndex",new ai(A,m)),e.push(N),o>mo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Ig(s,e,t){const r=new Ai(s,e,t);return r.texture.mapping=Ac,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function cc(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function Iw(s,e,t){const r=new Float32Array(hs),o=new j(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Ng(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Ug(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function rf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nw(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===oh||f===ah,_=f===Mo||f===wo;if(p||_){let v=e.get(d);const x=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Dg(s)),v=p?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return p&&S&&S.height>0||_&&S&&o(S)?(t===null&&(t=new Dg(s)),v=p?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function o(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function Uw(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ho("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function kw(s,e,t,r){const o={},l=new WeakMap;function u(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const w in x.attributes)e.remove(x.attributes[w]);x.removeEventListener("dispose",u),delete o[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(v,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,t.memory.geometries++),x}function f(v){const x=v.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function p(v){const x=[],S=v.index,w=v.attributes.position;let M=0;if(S!==null){const D=S.array;M=S.version;for(let L=0,A=D.length;L<A;L+=3){const N=D[L+0],k=D[L+1],U=D[L+2];x.push(N,k,k,U,U,N)}}else if(w!==void 0){const D=w.array;M=w.version;for(let L=0,A=D.length/3-1;L<A;L+=3){const N=L+0,k=L+1,U=L+2;x.push(N,k,k,U,U,N)}}else return;const y=new(P0(x)?U0:N0)(x,1);y.version=M;const m=l.get(v);m&&e.remove(m),l.set(v,y)}function _(v){const x=l.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&p(v)}else p(v);return l.get(v)}return{get:d,update:f,getWireframeAttribute:_}}function Fw(s,e,t){let r;function o(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function f(x,S){s.drawElements(r,S,l,x*u),t.update(S,r,1)}function p(x,S,w){w!==0&&(s.drawElementsInstanced(r,S,l,x*u,w),t.update(S,r,w))}function _(x,S,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,w);let y=0;for(let m=0;m<w;m++)y+=S[m];t.update(y,r,1)}function v(x,S,w,M){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<x.length;m++)p(x[m]/u,S[m],M[m]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,M,0,w);let m=0;for(let D=0;D<w;D++)m+=S[D]*M[D];t.update(m,r,1)}}this.setMode=o,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=v}function Ow(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function zw(s,e,t){const r=new WeakMap,o=new Ot;function l(u,d,f){const p=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==v){let C=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var S=C;x!==void 0&&x.texture.dispose();const w=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,m=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let A=0;w===!0&&(A=1),M===!0&&(A=2),y===!0&&(A=3);let N=d.attributes.position.count*A,k=1;N>e.maxTextureSize&&(k=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const U=new Float32Array(N*k*4*v),H=new D0(U,N,k,v);H.type=Oi,H.needsUpdate=!0;const P=A*4;for(let O=0;O<v;O++){const Z=m[O],$=D[O],ae=L[O],de=N*k*4*O;for(let oe=0;oe<Z.count;oe++){const le=oe*P;w===!0&&(o.fromBufferAttribute(Z,oe),U[de+le+0]=o.x,U[de+le+1]=o.y,U[de+le+2]=o.z,U[de+le+3]=0),M===!0&&(o.fromBufferAttribute($,oe),U[de+le+4]=o.x,U[de+le+5]=o.y,U[de+le+6]=o.z,U[de+le+7]=0),y===!0&&(o.fromBufferAttribute(ae,oe),U[de+le+8]=o.x,U[de+le+9]=o.y,U[de+le+10]=o.z,U[de+le+11]=ae.itemSize===4?o.w:1)}}x={count:v,texture:H,size:new $e(N,k)},r.set(d,x),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let y=0;y<p.length;y++)w+=p[y];const M=d.morphTargetsRelative?1:1-w;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function Bw(s,e,t,r){let o=new WeakMap;function l(f){const p=r.render.frame,_=f.geometry,v=e.get(f,_);if(o.get(v)!==p&&(e.update(v),o.set(v,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){const x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return v}function u(){o=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}const X0=new Un,kg=new V0(1,1),$0=new D0,Y0=new l1,q0=new O0,Fg=[],Og=[],zg=new Float32Array(16),Bg=new Float32Array(9),Hg=new Float32Array(4);function Ro(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Fg[o];if(l===void 0&&(l=new Float32Array(o),Fg[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function dn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Pc(s,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function Hw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function Gw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function Ww(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function jw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Hg.set(r),s.uniformMatrix2fv(this.addr,!1,Hg),hn(t,r)}}function Xw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;Bg.set(r),s.uniformMatrix3fv(this.addr,!1,Bg),hn(t,r)}}function $w(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,r))return;zg.set(r),s.uniformMatrix4fv(this.addr,!1,zg),hn(t,r)}}function Yw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function qw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function Kw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function Zw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function Qw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function nE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(kg.compareFunction=R0,l=kg):l=X0,t.setTexture2D(e||l,o)}function iE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Y0,o)}function rE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||q0,o)}function sE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||$0,o)}function oE(s){switch(s){case 5126:return Hw;case 35664:return Vw;case 35665:return Gw;case 35666:return Ww;case 35674:return jw;case 35675:return Xw;case 35676:return $w;case 5124:case 35670:return Yw;case 35667:case 35671:return qw;case 35668:case 35672:return Kw;case 35669:case 35673:return Zw;case 5125:return Qw;case 36294:return Jw;case 36295:return eE;case 36296:return tE;case 35678:case 36198:case 36298:case 36306:case 35682:return nE;case 35679:case 36299:case 36307:return iE;case 35680:case 36300:case 36308:case 36293:return rE;case 36289:case 36303:case 36311:case 36292:return sE}}function aE(s,e){s.uniform1fv(this.addr,e)}function lE(s,e){const t=Ro(e,this.size,2);s.uniform2fv(this.addr,t)}function cE(s,e){const t=Ro(e,this.size,3);s.uniform3fv(this.addr,t)}function uE(s,e){const t=Ro(e,this.size,4);s.uniform4fv(this.addr,t)}function dE(s,e){const t=Ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hE(s,e){const t=Ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fE(s,e){const t=Ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pE(s,e){s.uniform1iv(this.addr,e)}function mE(s,e){s.uniform2iv(this.addr,e)}function gE(s,e){s.uniform3iv(this.addr,e)}function _E(s,e){s.uniform4iv(this.addr,e)}function vE(s,e){s.uniform1uiv(this.addr,e)}function xE(s,e){s.uniform2uiv(this.addr,e)}function yE(s,e){s.uniform3uiv(this.addr,e)}function SE(s,e){s.uniform4uiv(this.addr,e)}function ME(s,e,t){const r=this.cache,o=e.length,l=Pc(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||X0,l[u])}function wE(s,e,t){const r=this.cache,o=e.length,l=Pc(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Y0,l[u])}function EE(s,e,t){const r=this.cache,o=e.length,l=Pc(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||q0,l[u])}function TE(s,e,t){const r=this.cache,o=e.length,l=Pc(t,o);dn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||$0,l[u])}function CE(s){switch(s){case 5126:return aE;case 35664:return lE;case 35665:return cE;case 35666:return uE;case 35674:return dE;case 35675:return hE;case 35676:return fE;case 5124:case 35670:return pE;case 35667:case 35671:return mE;case 35668:case 35672:return gE;case 35669:case 35673:return _E;case 5125:return vE;case 36294:return xE;case 36295:return yE;case 36296:return SE;case 35678:case 36198:case 36298:case 36306:case 35682:return ME;case 35679:case 36299:case 36307:return wE;case 35680:case 36300:case 36308:case 36293:return EE;case 36289:case 36303:case 36311:case 36292:return TE}}class bE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=oE(t.type)}}class AE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CE(t.type)}}class RE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function Vg(s,e){s.seq.push(e),s.map[e.id]=e}function PE(s,e,t){const r=s.name,o=r.length;for(jd.lastIndex=0;;){const l=jd.exec(r),u=jd.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===o){Vg(t,p===void 0?new bE(d,s,e):new AE(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new RE(d),Vg(t,v)),t=v}}}class vc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);PE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Gg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const LE=37297;let DE=0;function IE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Wg=new mt;function NE(s){At._getMatrix(Wg,At.workingColorSpace,s);const e=`mat3( ${Wg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case yc:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+IE(s.getShaderSource(e),u)}else return o}function UE(s,e){const t=NE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kE(s,e){let t;switch(e){case f0:t="Linear";break;case p0:t="Reinhard";break;case m0:t="Cineon";break;case Wh:t="ACESFilmic";break;case g0:t="AgX";break;case _0:t="Neutral";break;case zy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const uc=new j;function FE(){At.getLuminanceCoefficients(uc);const s=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function zE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function BE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function ya(s){return s!==""}function Xg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $g(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const HE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(HE,GE)}const VE=new Map;function GE(s,e){let t=_t[e];if(t===void 0){const r=VE.get(e);if(r!==void 0)t=_t[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}const WE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yg(s){return s.replace(WE,jE)}function jE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function qg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function XE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===u0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===d0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function $E(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Mo:case wo:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case wo:e="ENVMAP_MODE_REFRACTION";break}return e}function qE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case h0:e="ENVMAP_BLENDING_MULTIPLY";break;case Fy:e="ENVMAP_BLENDING_MIX";break;case Oy:e="ENVMAP_BLENDING_ADD";break}return e}function KE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function ZE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=XE(t),p=$E(t),_=YE(t),v=qE(t),x=KE(t),S=OE(t),w=zE(l),M=o.createProgram();let y,m,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ya).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(y=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Br?"#define TONE_MAPPING":"",t.toneMapping!==Br?_t.tonemapping_pars_fragment:"",t.toneMapping!==Br?kE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,UE("linearToOutputTexel",t.outputColorSpace),FE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),u=Bh(u),u=Xg(u,t),u=$g(u,t),d=Bh(d),d=Xg(d,t),d=$g(d,t),u=Yg(u),d=Yg(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const L=D+y+u,A=D+m+d,N=Gg(o,o.VERTEX_SHADER,L),k=Gg(o,o.FRAGMENT_SHADER,A);o.attachShader(M,N),o.attachShader(M,k),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function U(O){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(M).trim(),$=o.getShaderInfoLog(N).trim(),ae=o.getShaderInfoLog(k).trim();let de=!0,oe=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,M,N,k);else{const le=jg(o,N,"vertex"),V=jg(o,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+le+`
`+V)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):($===""||ae==="")&&(oe=!1);oe&&(O.diagnostics={runnable:de,programLog:Z,vertexShader:{log:$,prefix:y},fragmentShader:{log:ae,prefix:m}})}o.deleteShader(N),o.deleteShader(k),H=new vc(o,M),P=BE(o,M)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(M,LE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DE++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=k,this}let QE=0;class JE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new eT(e),t.set(e,r)),r}}class eT{constructor(e){this.id=QE++,this.code=e,this.usedTimes=0}}function tT(s,e,t,r,o,l,u){const d=new Qh,f=new JE,p=new Set,_=[],v=o.logarithmicDepthBuffer,x=o.vertexTextures;let S=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(P){return p.add(P),P===0?"uv":`uv${P}`}function y(P,C,O,Z,$){const ae=Z.fog,de=$.geometry,oe=P.isMeshStandardMaterial?Z.environment:null,le=(P.isMeshStandardMaterial?t:e).get(P.envMap||oe),V=le&&le.mapping===Ac?le.image.height:null,he=w[P.type];P.precision!==null&&(S=o.getMaxPrecision(P.precision),S!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",S,"instead."));const ce=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,z=ce!==void 0?ce.length:0;let ie=0;de.morphAttributes.position!==void 0&&(ie=1),de.morphAttributes.normal!==void 0&&(ie=2),de.morphAttributes.color!==void 0&&(ie=3);let Oe,te,me,Ce;if(he){const Tt=Ui[he];Oe=Tt.vertexShader,te=Tt.fragmentShader}else Oe=P.vertexShader,te=P.fragmentShader,f.update(P),me=f.getVertexShaderID(P),Ce=f.getFragmentShaderID(P);const we=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Pe=$.isInstancedMesh===!0,Qe=$.isBatchedMesh===!0,Rt=!!P.map,ht=!!P.matcap,Ut=!!le,W=!!P.aoMap,Bt=!!P.lightMap,ft=!!P.bumpMap,gt=!!P.normalMap,Ze=!!P.displacementMap,Lt=!!P.emissiveMap,Ye=!!P.metalnessMap,I=!!P.roughnessMap,b=P.anisotropy>0,ne=P.clearcoat>0,ve=P.dispersion>0,ye=P.iridescence>0,pe=P.sheen>0,He=P.transmission>0,B=b&&!!P.anisotropyMap,fe=ne&&!!P.clearcoatMap,De=ne&&!!P.clearcoatNormalMap,_e=ne&&!!P.clearcoatRoughnessMap,xe=ye&&!!P.iridescenceMap,Ve=ye&&!!P.iridescenceThicknessMap,et=pe&&!!P.sheenColorMap,Ue=pe&&!!P.sheenRoughnessMap,ct=!!P.specularMap,rt=!!P.specularColorMap,Dt=!!P.specularIntensityMap,Y=He&&!!P.transmissionMap,Le=He&&!!P.thicknessMap,ue=!!P.gradientMap,ge=!!P.alphaMap,Fe=P.alphaTest>0,ke=!!P.alphaHash,dt=!!P.extensions;let Vt=Br;P.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Vt=s.toneMapping);const rn={shaderID:he,shaderType:P.type,shaderName:P.name,vertexShader:Oe,fragmentShader:te,defines:P.defines,customVertexShaderID:me,customFragmentShaderID:Ce,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&$._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&$.instanceColor!==null,instancingMorph:Pe&&$.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:we===null?s.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Co,alphaToCoverage:!!P.alphaToCoverage,map:Rt,matcap:ht,envMap:Ut,envMapMode:Ut&&le.mapping,envMapCubeUVHeight:V,aoMap:W,lightMap:Bt,bumpMap:ft,normalMap:gt,displacementMap:x&&Ze,emissiveMap:Lt,normalMapObjectSpace:gt&&P.normalMapType===Gy,normalMapTangentSpace:gt&&P.normalMapType===A0,metalnessMap:Ye,roughnessMap:I,anisotropy:b,anisotropyMap:B,clearcoat:ne,clearcoatMap:fe,clearcoatNormalMap:De,clearcoatRoughnessMap:_e,dispersion:ve,iridescence:ye,iridescenceMap:xe,iridescenceThicknessMap:Ve,sheen:pe,sheenColorMap:et,sheenRoughnessMap:Ue,specularMap:ct,specularColorMap:rt,specularIntensityMap:Dt,transmission:He,transmissionMap:Y,thicknessMap:Le,gradientMap:ue,opaque:P.transparent===!1&&P.blending===_o&&P.alphaToCoverage===!1,alphaMap:ge,alphaTest:Fe,alphaHash:ke,combine:P.combine,mapUv:Rt&&M(P.map.channel),aoMapUv:W&&M(P.aoMap.channel),lightMapUv:Bt&&M(P.lightMap.channel),bumpMapUv:ft&&M(P.bumpMap.channel),normalMapUv:gt&&M(P.normalMap.channel),displacementMapUv:Ze&&M(P.displacementMap.channel),emissiveMapUv:Lt&&M(P.emissiveMap.channel),metalnessMapUv:Ye&&M(P.metalnessMap.channel),roughnessMapUv:I&&M(P.roughnessMap.channel),anisotropyMapUv:B&&M(P.anisotropyMap.channel),clearcoatMapUv:fe&&M(P.clearcoatMap.channel),clearcoatNormalMapUv:De&&M(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&M(P.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&M(P.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&M(P.iridescenceThicknessMap.channel),sheenColorMapUv:et&&M(P.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&M(P.sheenRoughnessMap.channel),specularMapUv:ct&&M(P.specularMap.channel),specularColorMapUv:rt&&M(P.specularColorMap.channel),specularIntensityMapUv:Dt&&M(P.specularIntensityMap.channel),transmissionMapUv:Y&&M(P.transmissionMap.channel),thicknessMapUv:Le&&M(P.thicknessMap.channel),alphaMapUv:ge&&M(P.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(gt||b),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!de.attributes.uv&&(Rt||ge),fog:!!ae,useFog:P.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Re,skinning:$.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Rt&&P.map.isVideoTexture===!0&&At.getTransfer(P.map.colorSpace)===Nt,decodeVideoTextureEmissive:Lt&&P.emissiveMap.isVideoTexture===!0&&At.getTransfer(P.emissiveMap.colorSpace)===Nt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===ir,flipSided:P.side===Vn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:dt&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&P.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return rn.vertexUv1s=p.has(1),rn.vertexUv2s=p.has(2),rn.vertexUv3s=p.has(3),p.clear(),rn}function m(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const O in P.defines)C.push(O),C.push(P.defines[O]);return P.isRawShaderMaterial===!1&&(D(C,P),L(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function D(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function L(P,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),P.push(d.mask)}function A(P){const C=w[P.type];let O;if(C){const Z=Ui[C];O=Ma.clone(Z.uniforms)}else O=P.uniforms;return O}function N(P,C){let O;for(let Z=0,$=_.length;Z<$;Z++){const ae=_[Z];if(ae.cacheKey===C){O=ae,++O.usedTimes;break}}return O===void 0&&(O=new ZE(s,C,P,l),_.push(O)),O}function k(P){if(--P.usedTimes===0){const C=_.indexOf(P);_[C]=_[_.length-1],_.pop(),P.destroy()}}function U(P){f.remove(P)}function H(){f.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:A,acquireProgram:N,releaseProgram:k,releaseShaderCache:U,programs:_,dispose:H}}function nT(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function iT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Kg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v,x,S,w,M,y){let m=s[e];return m===void 0?(m={id:v.id,object:v,geometry:x,material:S,groupOrder:w,renderOrder:v.renderOrder,z:M,group:y},s[e]=m):(m.id=v.id,m.object=v,m.geometry=x,m.material=S,m.groupOrder=w,m.renderOrder=v.renderOrder,m.z=M,m.group=y),e++,m}function d(v,x,S,w,M,y){const m=u(v,x,S,w,M,y);S.transmission>0?r.push(m):S.transparent===!0?o.push(m):t.push(m)}function f(v,x,S,w,M,y){const m=u(v,x,S,w,M,y);S.transmission>0?r.unshift(m):S.transparent===!0?o.unshift(m):t.unshift(m)}function p(v,x){t.length>1&&t.sort(v||iT),r.length>1&&r.sort(x||Kg),o.length>1&&o.sort(x||Kg)}function _(){for(let v=e,x=s.length;v<x;v++){const S=s[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:f,finish:_,sort:p}}function rT(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Zg,s.set(r,[u])):o>=l.length?(u=new Zg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function sT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new nt};break;case"SpotLight":t={position:new j,direction:new j,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function oT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let aT=0;function lT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function cT(s){const e=new sT,t=oT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new j);const o=new j,l=new It,u=new It;function d(p){let _=0,v=0,x=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let S=0,w=0,M=0,y=0,m=0,D=0,L=0,A=0,N=0,k=0,U=0;p.sort(lT);for(let P=0,C=p.length;P<C;P++){const O=p[P],Z=O.color,$=O.intensity,ae=O.distance,de=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)_+=Z.r*$,v+=Z.g*$,x+=Z.b*$;else if(O.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(O.sh.coefficients[oe],$);U++}else if(O.isDirectionalLight){const oe=e.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const le=O.shadow,V=t.get(O);V.shadowIntensity=le.intensity,V.shadowBias=le.bias,V.shadowNormalBias=le.normalBias,V.shadowRadius=le.radius,V.shadowMapSize=le.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=de,r.directionalShadowMatrix[S]=O.shadow.matrix,D++}r.directional[S]=oe,S++}else if(O.isSpotLight){const oe=e.get(O);oe.position.setFromMatrixPosition(O.matrixWorld),oe.color.copy(Z).multiplyScalar($),oe.distance=ae,oe.coneCos=Math.cos(O.angle),oe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),oe.decay=O.decay,r.spot[M]=oe;const le=O.shadow;if(O.map&&(r.spotLightMap[N]=O.map,N++,le.updateMatrices(O),O.castShadow&&k++),r.spotLightMatrix[M]=le.matrix,O.castShadow){const V=t.get(O);V.shadowIntensity=le.intensity,V.shadowBias=le.bias,V.shadowNormalBias=le.normalBias,V.shadowRadius=le.radius,V.shadowMapSize=le.mapSize,r.spotShadow[M]=V,r.spotShadowMap[M]=de,A++}M++}else if(O.isRectAreaLight){const oe=e.get(O);oe.color.copy(Z).multiplyScalar($),oe.halfWidth.set(O.width*.5,0,0),oe.halfHeight.set(0,O.height*.5,0),r.rectArea[y]=oe,y++}else if(O.isPointLight){const oe=e.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),oe.distance=O.distance,oe.decay=O.decay,O.castShadow){const le=O.shadow,V=t.get(O);V.shadowIntensity=le.intensity,V.shadowBias=le.bias,V.shadowNormalBias=le.normalBias,V.shadowRadius=le.radius,V.shadowMapSize=le.mapSize,V.shadowCameraNear=le.camera.near,V.shadowCameraFar=le.camera.far,r.pointShadow[w]=V,r.pointShadowMap[w]=de,r.pointShadowMatrix[w]=O.shadow.matrix,L++}r.point[w]=oe,w++}else if(O.isHemisphereLight){const oe=e.get(O);oe.skyColor.copy(O.color).multiplyScalar($),oe.groundColor.copy(O.groundColor).multiplyScalar($),r.hemi[m]=oe,m++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ne.LTC_FLOAT_1,r.rectAreaLTC2=Ne.LTC_FLOAT_2):(r.rectAreaLTC1=Ne.LTC_HALF_1,r.rectAreaLTC2=Ne.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=v,r.ambient[2]=x;const H=r.hash;(H.directionalLength!==S||H.pointLength!==w||H.spotLength!==M||H.rectAreaLength!==y||H.hemiLength!==m||H.numDirectionalShadows!==D||H.numPointShadows!==L||H.numSpotShadows!==A||H.numSpotMaps!==N||H.numLightProbes!==U)&&(r.directional.length=S,r.spot.length=M,r.rectArea.length=y,r.point.length=w,r.hemi.length=m,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=A+N-k,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=U,H.directionalLength=S,H.pointLength=w,H.spotLength=M,H.rectAreaLength=y,H.hemiLength=m,H.numDirectionalShadows=D,H.numPointShadows=L,H.numSpotShadows=A,H.numSpotMaps=N,H.numLightProbes=U,r.version=aT++)}function f(p,_){let v=0,x=0,S=0,w=0,M=0;const y=_.matrixWorldInverse;for(let m=0,D=p.length;m<D;m++){const L=p[m];if(L.isDirectionalLight){const A=r.directional[v];A.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),v++}else if(L.isSpotLight){const A=r.spot[S];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),A.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(y),S++}else if(L.isRectAreaLight){const A=r.rectArea[w];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),u.identity(),l.copy(L.matrixWorld),l.premultiply(y),u.extractRotation(l),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),w++}else if(L.isPointLight){const A=r.point[x];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const A=r.hemi[M];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(y),M++}}}return{setup:d,setupView:f,state:r}}function Qg(s){const e=new cT(s),t=[],r=[];function o(_){p.camera=_,t.length=0,r.length=0}function l(_){t.push(_)}function u(_){r.push(_)}function d(){e.setup(t)}function f(_){e.setupView(t,_)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function uT(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new Qg(s),e.set(o,[d])):l>=u.length?(d=new Qg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const dT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function fT(s,e,t){let r=new Jh;const o=new $e,l=new $e,u=new Ot,d=new N1({depthPacking:Vy}),f=new U1,p={},_=t.maxTextureSize,v={[Vr]:Vn,[Vn]:Vr,[ir]:ir},x=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:dT,fragmentShader:hT}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const w=new Tn;w.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ee(w,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=u0;let m=this.type;this.render=function(k,U,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||k.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(sr),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const $=m!==nr&&this.type===nr,ae=m===nr&&this.type!==nr;for(let de=0,oe=k.length;de<oe;de++){const le=k[de],V=le.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const he=V.getFrameExtents();if(o.multiply(he),l.copy(V.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/he.x),o.x=l.x*he.x,V.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/he.y),o.y=l.y*he.y,V.mapSize.y=l.y)),V.map===null||$===!0||ae===!0){const z=this.type!==nr?{minFilter:oi,magFilter:oi}:{};V.map!==null&&V.map.dispose(),V.map=new Ai(o.x,o.y,z),V.map.texture.name=le.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ce=V.getViewportCount();for(let z=0;z<ce;z++){const ie=V.getViewport(z);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),Z.viewport(u),V.updateMatrices(le,z),r=V.getFrustum(),A(U,H,V.camera,le,this.type)}V.isPointLightShadow!==!0&&this.type===nr&&D(V,H),V.needsUpdate=!1}m=this.type,y.needsUpdate=!1,s.setRenderTarget(P,C,O)};function D(k,U){const H=e.update(M);x.defines.VSM_SAMPLES!==k.blurSamples&&(x.defines.VSM_SAMPLES=k.blurSamples,S.defines.VSM_SAMPLES=k.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Ai(o.x,o.y)),x.uniforms.shadow_pass.value=k.map.texture,x.uniforms.resolution.value=k.mapSize,x.uniforms.radius.value=k.radius,s.setRenderTarget(k.mapPass),s.clear(),s.renderBufferDirect(U,null,H,x,M,null),S.uniforms.shadow_pass.value=k.mapPass.texture,S.uniforms.resolution.value=k.mapSize,S.uniforms.radius.value=k.radius,s.setRenderTarget(k.map),s.clear(),s.renderBufferDirect(U,null,H,S,M,null)}function L(k,U,H,P){let C=null;const O=H.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(O!==void 0)C=O;else if(C=H.isPointLight===!0?f:d,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const Z=C.uuid,$=U.uuid;let ae=p[Z];ae===void 0&&(ae={},p[Z]=ae);let de=ae[$];de===void 0&&(de=C.clone(),ae[$]=de,U.addEventListener("dispose",N)),C=de}if(C.visible=U.visible,C.wireframe=U.wireframe,P===nr?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:v[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Z=s.properties.get(C);Z.light=H}return C}function A(k,U,H,P,C){if(k.visible===!1)return;if(k.layers.test(U.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&C===nr)&&(!k.frustumCulled||r.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,k.matrixWorld);const $=e.update(k),ae=k.material;if(Array.isArray(ae)){const de=$.groups;for(let oe=0,le=de.length;oe<le;oe++){const V=de[oe],he=ae[V.materialIndex];if(he&&he.visible){const ce=L(k,he,P,C);k.onBeforeShadow(s,k,U,H,$,ce,V),s.renderBufferDirect(H,null,$,ce,k,V),k.onAfterShadow(s,k,U,H,$,ce,V)}}}else if(ae.visible){const de=L(k,ae,P,C);k.onBeforeShadow(s,k,U,H,$,de,null),s.renderBufferDirect(H,null,$,de,k,null),k.onAfterShadow(s,k,U,H,$,de,null)}}const Z=k.children;for(let $=0,ae=Z.length;$<ae;$++)A(Z[$],U,H,P,C)}function N(k){k.target.removeEventListener("dispose",N);for(const H in p){const P=p[H],C=k.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const pT={[Jd]:eh,[th]:rh,[nh]:sh,[So]:ih,[eh]:Jd,[rh]:th,[sh]:nh,[ih]:So};function mT(s,e){function t(){let Y=!1;const Le=new Ot;let ue=null;const ge=new Ot(0,0,0,0);return{setMask:function(Fe){ue!==Fe&&!Y&&(s.colorMask(Fe,Fe,Fe,Fe),ue=Fe)},setLocked:function(Fe){Y=Fe},setClear:function(Fe,ke,dt,Vt,rn){rn===!0&&(Fe*=Vt,ke*=Vt,dt*=Vt),Le.set(Fe,ke,dt,Vt),ge.equals(Le)===!1&&(s.clearColor(Fe,ke,dt,Vt),ge.copy(Le))},reset:function(){Y=!1,ue=null,ge.set(-1,0,0,0)}}}function r(){let Y=!1,Le=!1,ue=null,ge=null,Fe=null;return{setReversed:function(ke){if(Le!==ke){const dt=e.get("EXT_clip_control");Le?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Fe;Fe=null,this.setClear(Vt)}Le=ke},getReversed:function(){return Le},setTest:function(ke){ke?we(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ke){ue!==ke&&!Y&&(s.depthMask(ke),ue=ke)},setFunc:function(ke){if(Le&&(ke=pT[ke]),ge!==ke){switch(ke){case Jd:s.depthFunc(s.NEVER);break;case eh:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case So:s.depthFunc(s.LEQUAL);break;case nh:s.depthFunc(s.EQUAL);break;case ih:s.depthFunc(s.GEQUAL);break;case rh:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=ke}},setLocked:function(ke){Y=ke},setClear:function(ke){Fe!==ke&&(Le&&(ke=1-ke),s.clearDepth(ke),Fe=ke)},reset:function(){Y=!1,ue=null,ge=null,Fe=null,Le=!1}}}function o(){let Y=!1,Le=null,ue=null,ge=null,Fe=null,ke=null,dt=null,Vt=null,rn=null;return{setTest:function(Tt){Y||(Tt?we(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Tt){Le!==Tt&&!Y&&(s.stencilMask(Tt),Le=Tt)},setFunc:function(Tt,Gn,kn){(ue!==Tt||ge!==Gn||Fe!==kn)&&(s.stencilFunc(Tt,Gn,kn),ue=Tt,ge=Gn,Fe=kn)},setOp:function(Tt,Gn,kn){(ke!==Tt||dt!==Gn||Vt!==kn)&&(s.stencilOp(Tt,Gn,kn),ke=Tt,dt=Gn,Vt=kn)},setLocked:function(Tt){Y=Tt},setClear:function(Tt){rn!==Tt&&(s.clearStencil(Tt),rn=Tt)},reset:function(){Y=!1,Le=null,ue=null,ge=null,Fe=null,ke=null,dt=null,Vt=null,rn=null}}}const l=new t,u=new r,d=new o,f=new WeakMap,p=new WeakMap;let _={},v={},x=new WeakMap,S=[],w=null,M=!1,y=null,m=null,D=null,L=null,A=null,N=null,k=null,U=new nt(0,0,0),H=0,P=!1,C=null,O=null,Z=null,$=null,ae=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,le=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(V)[1]),oe=le>=1):V.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),oe=le>=2);let he=null,ce={};const z=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Oe=new Ot().fromArray(z),te=new Ot().fromArray(ie);function me(Y,Le,ue,ge){const Fe=new Uint8Array(4),ke=s.createTexture();s.bindTexture(Y,ke),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let dt=0;dt<ue;dt++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Le+dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return ke}const Ce={};Ce[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),we(s.DEPTH_TEST),u.setFunc(So),ft(!1),gt(Hm),we(s.CULL_FACE),W(sr);function we(Y){_[Y]!==!0&&(s.enable(Y),_[Y]=!0)}function Re(Y){_[Y]!==!1&&(s.disable(Y),_[Y]=!1)}function Pe(Y,Le){return v[Y]!==Le?(s.bindFramebuffer(Y,Le),v[Y]=Le,Y===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Le),Y===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function Qe(Y,Le){let ue=S,ge=!1;if(Y){ue=x.get(Le),ue===void 0&&(ue=[],x.set(Le,ue));const Fe=Y.textures;if(ue.length!==Fe.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,dt=Fe.length;ke<dt;ke++)ue[ke]=s.COLOR_ATTACHMENT0+ke;ue.length=Fe.length,ge=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ue)}function Rt(Y){return w!==Y?(s.useProgram(Y),w=Y,!0):!1}const ht={[ds]:s.FUNC_ADD,[yy]:s.FUNC_SUBTRACT,[Sy]:s.FUNC_REVERSE_SUBTRACT};ht[My]=s.MIN,ht[wy]=s.MAX;const Ut={[Ey]:s.ZERO,[Ty]:s.ONE,[Cy]:s.SRC_COLOR,[Zd]:s.SRC_ALPHA,[Dy]:s.SRC_ALPHA_SATURATE,[Py]:s.DST_COLOR,[Ay]:s.DST_ALPHA,[by]:s.ONE_MINUS_SRC_COLOR,[Qd]:s.ONE_MINUS_SRC_ALPHA,[Ly]:s.ONE_MINUS_DST_COLOR,[Ry]:s.ONE_MINUS_DST_ALPHA,[Iy]:s.CONSTANT_COLOR,[Ny]:s.ONE_MINUS_CONSTANT_COLOR,[Uy]:s.CONSTANT_ALPHA,[ky]:s.ONE_MINUS_CONSTANT_ALPHA};function W(Y,Le,ue,ge,Fe,ke,dt,Vt,rn,Tt){if(Y===sr){M===!0&&(Re(s.BLEND),M=!1);return}if(M===!1&&(we(s.BLEND),M=!0),Y!==xy){if(Y!==y||Tt!==P){if((m!==ds||A!==ds)&&(s.blendEquation(s.FUNC_ADD),m=ds,A=ds),Tt)switch(Y){case _o:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kd:s.blendFunc(s.ONE,s.ONE);break;case Vm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case _o:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kd:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Vm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}D=null,L=null,N=null,k=null,U.set(0,0,0),H=0,y=Y,P=Tt}return}Fe=Fe||Le,ke=ke||ue,dt=dt||ge,(Le!==m||Fe!==A)&&(s.blendEquationSeparate(ht[Le],ht[Fe]),m=Le,A=Fe),(ue!==D||ge!==L||ke!==N||dt!==k)&&(s.blendFuncSeparate(Ut[ue],Ut[ge],Ut[ke],Ut[dt]),D=ue,L=ge,N=ke,k=dt),(Vt.equals(U)===!1||rn!==H)&&(s.blendColor(Vt.r,Vt.g,Vt.b,rn),U.copy(Vt),H=rn),y=Y,P=!1}function Bt(Y,Le){Y.side===ir?Re(s.CULL_FACE):we(s.CULL_FACE);let ue=Y.side===Vn;Le&&(ue=!ue),ft(ue),Y.blending===_o&&Y.transparent===!1?W(sr):W(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const ge=Y.stencilWrite;d.setTest(ge),ge&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Lt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?we(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(Y){C!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),C=Y)}function gt(Y){Y!==_y?(we(s.CULL_FACE),Y!==O&&(Y===Hm?s.cullFace(s.BACK):Y===vy?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),O=Y}function Ze(Y){Y!==Z&&(oe&&s.lineWidth(Y),Z=Y)}function Lt(Y,Le,ue){Y?(we(s.POLYGON_OFFSET_FILL),($!==Le||ae!==ue)&&(s.polygonOffset(Le,ue),$=Le,ae=ue)):Re(s.POLYGON_OFFSET_FILL)}function Ye(Y){Y?we(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=s.TEXTURE0+de-1),he!==Y&&(s.activeTexture(Y),he=Y)}function b(Y,Le,ue){ue===void 0&&(he===null?ue=s.TEXTURE0+de-1:ue=he);let ge=ce[ue];ge===void 0&&(ge={type:void 0,texture:void 0},ce[ue]=ge),(ge.type!==Y||ge.texture!==Le)&&(he!==ue&&(s.activeTexture(ue),he=ue),s.bindTexture(Y,Le||Ce[Y]),ge.type=Y,ge.texture=Le)}function ne(){const Y=ce[he];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function B(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(Y){Oe.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Oe.copy(Y))}function Ue(Y){te.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function ct(Y,Le){let ue=p.get(Le);ue===void 0&&(ue=new WeakMap,p.set(Le,ue));let ge=ue.get(Y);ge===void 0&&(ge=s.getUniformBlockIndex(Le,Y.name),ue.set(Y,ge))}function rt(Y,Le){const ge=p.get(Le).get(Y);f.get(Le)!==ge&&(s.uniformBlockBinding(Le,ge,Y.__bindingPointIndex),f.set(Le,ge))}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},he=null,ce={},v={},x=new WeakMap,S=[],w=null,M=!1,y=null,m=null,D=null,L=null,A=null,N=null,k=null,U=new nt(0,0,0),H=0,P=!1,C=null,O=null,Z=null,$=null,ae=null,Oe.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:we,disable:Re,bindFramebuffer:Pe,drawBuffers:Qe,useProgram:Rt,setBlending:W,setMaterial:Bt,setFlipSided:ft,setCullFace:gt,setLineWidth:Ze,setPolygonOffset:Lt,setScissorTest:Ye,activeTexture:I,bindTexture:b,unbindTexture:ne,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:xe,texImage3D:Ve,updateUBOMapping:ct,uniformBlockBinding:rt,texStorage2D:De,texStorage3D:_e,texSubImage2D:pe,texSubImage3D:He,compressedTexSubImage2D:B,compressedTexSubImage3D:fe,scissor:et,viewport:Ue,reset:Dt}}function gT(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new $e,_=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,b){return S?new OffscreenCanvas(I,b):Mc("canvas")}function M(I,b,ne){let ve=1;const ye=Ye(I);if((ye.width>ne||ye.height>ne)&&(ve=ne/Math.max(ye.width,ye.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(ve*ye.width),He=Math.floor(ve*ye.height);v===void 0&&(v=w(pe,He));const B=b?w(pe,He):v;return B.width=pe,B.height=He,B.getContext("2d").drawImage(I,0,0,pe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+pe+"x"+He+")."),B}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),I;return I}function y(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(I,b,ne,ve,ye=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=b;if(b===s.RED&&(ne===s.FLOAT&&(pe=s.R32F),ne===s.HALF_FLOAT&&(pe=s.R16F),ne===s.UNSIGNED_BYTE&&(pe=s.R8)),b===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.R8UI),ne===s.UNSIGNED_SHORT&&(pe=s.R16UI),ne===s.UNSIGNED_INT&&(pe=s.R32UI),ne===s.BYTE&&(pe=s.R8I),ne===s.SHORT&&(pe=s.R16I),ne===s.INT&&(pe=s.R32I)),b===s.RG&&(ne===s.FLOAT&&(pe=s.RG32F),ne===s.HALF_FLOAT&&(pe=s.RG16F),ne===s.UNSIGNED_BYTE&&(pe=s.RG8)),b===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ne===s.UNSIGNED_INT&&(pe=s.RG32UI),ne===s.BYTE&&(pe=s.RG8I),ne===s.SHORT&&(pe=s.RG16I),ne===s.INT&&(pe=s.RG32I)),b===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ne===s.UNSIGNED_INT&&(pe=s.RGB32UI),ne===s.BYTE&&(pe=s.RGB8I),ne===s.SHORT&&(pe=s.RGB16I),ne===s.INT&&(pe=s.RGB32I)),b===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ne===s.BYTE&&(pe=s.RGBA8I),ne===s.SHORT&&(pe=s.RGBA16I),ne===s.INT&&(pe=s.RGBA32I)),b===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),b===s.RGBA){const He=ye?yc:At.getTransfer(ve);ne===s.FLOAT&&(pe=s.RGBA32F),ne===s.HALF_FLOAT&&(pe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(pe=He===Nt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(I,b){let ne;return I?b===null||b===gs||b===Eo?ne=s.DEPTH24_STENCIL8:b===Oi?ne=s.DEPTH32F_STENCIL8:b===Sa&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gs||b===Eo?ne=s.DEPTH_COMPONENT24:b===Oi?ne=s.DEPTH_COMPONENT32F:b===Sa&&(ne=s.DEPTH_COMPONENT16),ne}function N(I,b){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==oi&&I.minFilter!==Fi?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function k(I){const b=I.target;b.removeEventListener("dispose",k),H(b),b.isVideoTexture&&_.delete(b)}function U(I){const b=I.target;b.removeEventListener("dispose",U),C(b)}function H(I){const b=r.get(I);if(b.__webglInit===void 0)return;const ne=I.source,ve=x.get(ne);if(ve){const ye=ve[b.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&P(I),Object.keys(ve).length===0&&x.delete(ne)}r.remove(I)}function P(I){const b=r.get(I);s.deleteTexture(b.__webglTexture);const ne=I.source,ve=x.get(ne);delete ve[b.__cacheKey],u.memory.textures--}function C(I){const b=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(b.__webglFramebuffer[ve]))for(let ye=0;ye<b.__webglFramebuffer[ve].length;ye++)s.deleteFramebuffer(b.__webglFramebuffer[ve][ye]);else s.deleteFramebuffer(b.__webglFramebuffer[ve]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ve])}else{if(Array.isArray(b.__webglFramebuffer))for(let ve=0;ve<b.__webglFramebuffer.length;ve++)s.deleteFramebuffer(b.__webglFramebuffer[ve]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ve=0;ve<b.__webglColorRenderbuffer.length;ve++)b.__webglColorRenderbuffer[ve]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ve]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ne=I.textures;for(let ve=0,ye=ne.length;ve<ye;ve++){const pe=r.get(ne[ve]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(ne[ve])}r.remove(I)}let O=0;function Z(){O=0}function $(){const I=O;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),O+=1,I}function ae(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function de(I,b){const ne=r.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.version>0&&ne.__version!==I.version){const ve=I.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(ne,I,b);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+b)}function oe(I,b){const ne=r.get(I);if(I.version>0&&ne.__version!==I.version){te(ne,I,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+b)}function le(I,b){const ne=r.get(I);if(I.version>0&&ne.__version!==I.version){te(ne,I,b);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+b)}function V(I,b){const ne=r.get(I);if(I.version>0&&ne.__version!==I.version){me(ne,I,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+b)}const he={[lr]:s.REPEAT,[fs]:s.CLAMP_TO_EDGE,[lh]:s.MIRRORED_REPEAT},ce={[oi]:s.NEAREST,[By]:s.NEAREST_MIPMAP_NEAREST,[Ul]:s.NEAREST_MIPMAP_LINEAR,[Fi]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[ps]:s.LINEAR_MIPMAP_LINEAR},z={[Wy]:s.NEVER,[Ky]:s.ALWAYS,[jy]:s.LESS,[R0]:s.LEQUAL,[Xy]:s.EQUAL,[qy]:s.GEQUAL,[$y]:s.GREATER,[Yy]:s.NOTEQUAL};function ie(I,b){if(b.type===Oi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Fi||b.magFilter===pd||b.magFilter===Ul||b.magFilter===ps||b.minFilter===Fi||b.minFilter===pd||b.minFilter===Ul||b.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,he[b.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,he[b.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,he[b.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[b.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===oi||b.minFilter!==Ul&&b.minFilter!==ps||b.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(I,b){let ne=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",k));const ve=b.source;let ye=x.get(ve);ye===void 0&&(ye={},x.set(ve,ye));const pe=ae(b);if(pe!==I.__cacheKey){ye[pe]===void 0&&(ye[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),ye[pe].usedTimes++;const He=ye[I.__cacheKey];He!==void 0&&(ye[I.__cacheKey].usedTimes--,He.usedTimes===0&&P(b)),I.__cacheKey=pe,I.__webglTexture=ye[pe].texture}return ne}function te(I,b,ne){let ve=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=s.TEXTURE_3D);const ye=Oe(I,b),pe=b.source;t.bindTexture(ve,I.__webglTexture,s.TEXTURE0+ne);const He=r.get(pe);if(pe.version!==He.__version||ye===!0){t.activeTexture(s.TEXTURE0+ne);const B=At.getPrimaries(At.workingColorSpace),fe=b.colorSpace===zr?null:At.getPrimaries(b.colorSpace),De=b.colorSpace===zr||B===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let _e=M(b.image,!1,o.maxTextureSize);_e=Lt(b,_e);const xe=l.convert(b.format,b.colorSpace),Ve=l.convert(b.type);let et=L(b.internalFormat,xe,Ve,b.colorSpace,b.isVideoTexture);ie(ve,b);let Ue;const ct=b.mipmaps,rt=b.isVideoTexture!==!0,Dt=He.__version===void 0||ye===!0,Y=pe.dataReady,Le=N(b,_e);if(b.isDepthTexture)et=A(b.format===To,b.type),Dt&&(rt?t.texStorage2D(s.TEXTURE_2D,1,et,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,et,_e.width,_e.height,0,xe,Ve,null));else if(b.isDataTexture)if(ct.length>0){rt&&Dt&&t.texStorage2D(s.TEXTURE_2D,Le,et,ct[0].width,ct[0].height);for(let ue=0,ge=ct.length;ue<ge;ue++)Ue=ct[ue],rt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ue.width,Ue.height,xe,Ve,Ue.data):t.texImage2D(s.TEXTURE_2D,ue,et,Ue.width,Ue.height,0,xe,Ve,Ue.data);b.generateMipmaps=!1}else rt?(Dt&&t.texStorage2D(s.TEXTURE_2D,Le,et,_e.width,_e.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e.width,_e.height,xe,Ve,_e.data)):t.texImage2D(s.TEXTURE_2D,0,et,_e.width,_e.height,0,xe,Ve,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,et,ct[0].width,ct[0].height,_e.depth);for(let ue=0,ge=ct.length;ue<ge;ue++)if(Ue=ct[ue],b.format!==bi)if(xe!==null)if(rt){if(Y)if(b.layerUpdates.size>0){const Fe=Ag(Ue.width,Ue.height,b.format,b.type);for(const ke of b.layerUpdates){const dt=Ue.data.subarray(ke*Fe/Ue.data.BYTES_PER_ELEMENT,(ke+1)*Fe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,ke,Ue.width,Ue.height,1,xe,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Ue.width,Ue.height,_e.depth,xe,Ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,et,Ue.width,Ue.height,_e.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Ue.width,Ue.height,_e.depth,xe,Ve,Ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,et,Ue.width,Ue.height,_e.depth,0,xe,Ve,Ue.data)}else{rt&&Dt&&t.texStorage2D(s.TEXTURE_2D,Le,et,ct[0].width,ct[0].height);for(let ue=0,ge=ct.length;ue<ge;ue++)Ue=ct[ue],b.format!==bi?xe!==null?rt?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Ue.width,Ue.height,xe,Ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,et,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ue.width,Ue.height,xe,Ve,Ue.data):t.texImage2D(s.TEXTURE_2D,ue,et,Ue.width,Ue.height,0,xe,Ve,Ue.data)}else if(b.isDataArrayTexture)if(rt){if(Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,et,_e.width,_e.height,_e.depth),Y)if(b.layerUpdates.size>0){const ue=Ag(_e.width,_e.height,b.format,b.type);for(const ge of b.layerUpdates){const Fe=_e.data.subarray(ge*ue/_e.data.BYTES_PER_ELEMENT,(ge+1)*ue/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,_e.width,_e.height,1,xe,Ve,Fe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,xe,Ve,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,et,_e.width,_e.height,_e.depth,0,xe,Ve,_e.data);else if(b.isData3DTexture)rt?(Dt&&t.texStorage3D(s.TEXTURE_3D,Le,et,_e.width,_e.height,_e.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,xe,Ve,_e.data)):t.texImage3D(s.TEXTURE_3D,0,et,_e.width,_e.height,_e.depth,0,xe,Ve,_e.data);else if(b.isFramebufferTexture){if(Dt)if(rt)t.texStorage2D(s.TEXTURE_2D,Le,et,_e.width,_e.height);else{let ue=_e.width,ge=_e.height;for(let Fe=0;Fe<Le;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,et,ue,ge,0,xe,Ve,null),ue>>=1,ge>>=1}}else if(ct.length>0){if(rt&&Dt){const ue=Ye(ct[0]);t.texStorage2D(s.TEXTURE_2D,Le,et,ue.width,ue.height)}for(let ue=0,ge=ct.length;ue<ge;ue++)Ue=ct[ue],rt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,xe,Ve,Ue):t.texImage2D(s.TEXTURE_2D,ue,et,xe,Ve,Ue);b.generateMipmaps=!1}else if(rt){if(Dt){const ue=Ye(_e);t.texStorage2D(s.TEXTURE_2D,Le,et,ue.width,ue.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ve,_e)}else t.texImage2D(s.TEXTURE_2D,0,et,xe,Ve,_e);y(b)&&m(ve),He.__version=pe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function me(I,b,ne){if(b.image.length!==6)return;const ve=Oe(I,b),ye=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ne);const pe=r.get(ye);if(ye.version!==pe.__version||ve===!0){t.activeTexture(s.TEXTURE0+ne);const He=At.getPrimaries(At.workingColorSpace),B=b.colorSpace===zr?null:At.getPrimaries(b.colorSpace),fe=b.colorSpace===zr||He===B?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const De=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,xe=[];for(let ge=0;ge<6;ge++)!De&&!_e?xe[ge]=M(b.image[ge],!0,o.maxCubemapSize):xe[ge]=_e?b.image[ge].image:b.image[ge],xe[ge]=Lt(b,xe[ge]);const Ve=xe[0],et=l.convert(b.format,b.colorSpace),Ue=l.convert(b.type),ct=L(b.internalFormat,et,Ue,b.colorSpace),rt=b.isVideoTexture!==!0,Dt=pe.__version===void 0||ve===!0,Y=ye.dataReady;let Le=N(b,Ve);ie(s.TEXTURE_CUBE_MAP,b);let ue;if(De){rt&&Dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,ct,Ve.width,Ve.height);for(let ge=0;ge<6;ge++){ue=xe[ge].mipmaps;for(let Fe=0;Fe<ue.length;Fe++){const ke=ue[Fe];b.format!==bi?et!==null?rt?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,ke.width,ke.height,et,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,ct,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,ke.width,ke.height,et,Ue,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,ct,ke.width,ke.height,0,et,Ue,ke.data)}}}else{if(ue=b.mipmaps,rt&&Dt){ue.length>0&&Le++;const ge=Ye(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,ct,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(_e){rt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,xe[ge].width,xe[ge].height,et,Ue,xe[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ct,xe[ge].width,xe[ge].height,0,et,Ue,xe[ge].data);for(let Fe=0;Fe<ue.length;Fe++){const dt=ue[Fe].image[ge].image;rt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,dt.width,dt.height,et,Ue,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,ct,dt.width,dt.height,0,et,Ue,dt.data)}}else{rt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,et,Ue,xe[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ct,et,Ue,xe[ge]);for(let Fe=0;Fe<ue.length;Fe++){const ke=ue[Fe];rt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,et,Ue,ke.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,ct,et,Ue,ke.image[ge])}}}y(b)&&m(s.TEXTURE_CUBE_MAP),pe.__version=ye.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ce(I,b,ne,ve,ye,pe){const He=l.convert(ne.format,ne.colorSpace),B=l.convert(ne.type),fe=L(ne.internalFormat,He,B,ne.colorSpace),De=r.get(b),_e=r.get(ne);if(_e.__renderTarget=b,!De.__hasExternalTextures){const xe=Math.max(1,b.width>>pe),Ve=Math.max(1,b.height>>pe);ye===s.TEXTURE_3D||ye===s.TEXTURE_2D_ARRAY?t.texImage3D(ye,pe,fe,xe,Ve,b.depth,0,He,B,null):t.texImage2D(ye,pe,fe,xe,Ve,0,He,B,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),gt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ye,_e.__webglTexture,0,ft(b)):(ye===s.TEXTURE_2D||ye>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,ye,_e.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(I,b,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,I),b.depthBuffer){const ve=b.depthTexture,ye=ve&&ve.isDepthTexture?ve.type:null,pe=A(b.stencilBuffer,ye),He=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=ft(b);gt(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B,pe,b.width,b.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,B,pe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,pe,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,I)}else{const ve=b.textures;for(let ye=0;ye<ve.length;ye++){const pe=ve[ye],He=l.convert(pe.format,pe.colorSpace),B=l.convert(pe.type),fe=L(pe.internalFormat,He,B,pe.colorSpace),De=ft(b);ne&&gt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,fe,b.width,b.height):gt(b)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,fe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,fe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=r.get(b.depthTexture);ve.__renderTarget=b,(!ve.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),de(b.depthTexture,0);const ye=ve.__webglTexture,pe=ft(b);if(b.depthTexture.format===vo)gt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(b.depthTexture.format===To)gt(b)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Pe(I){const b=r.get(I),ne=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const ve=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){const ye=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",ye)};ve.addEventListener("dispose",ye),b.__depthDisposeCallback=ye}b.__boundDepthTexture=ve}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,I)}else if(ne){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=s.createRenderbuffer(),we(b.__webglDepthbuffer[ve],I,!1);else{const ye=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),we(b.__webglDepthbuffer,I,!1);else{const ve=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ye),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,ye)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(I,b,ne){const ve=r.get(I);b!==void 0&&Ce(ve.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Pe(I)}function Rt(I){const b=I.texture,ne=r.get(I),ve=r.get(b);I.addEventListener("dispose",U);const ye=I.textures,pe=I.isWebGLCubeRenderTarget===!0,He=ye.length>1;if(He||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=b.version,u.memory.textures++),pe){ne.__webglFramebuffer=[];for(let B=0;B<6;B++)if(b.mipmaps&&b.mipmaps.length>0){ne.__webglFramebuffer[B]=[];for(let fe=0;fe<b.mipmaps.length;fe++)ne.__webglFramebuffer[B][fe]=s.createFramebuffer()}else ne.__webglFramebuffer[B]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ne.__webglFramebuffer=[];for(let B=0;B<b.mipmaps.length;B++)ne.__webglFramebuffer[B]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(He)for(let B=0,fe=ye.length;B<fe;B++){const De=r.get(ye[B]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&gt(I)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let B=0;B<ye.length;B++){const fe=ye[B];ne.__webglColorRenderbuffer[B]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[B]);const De=l.convert(fe.format,fe.colorSpace),_e=l.convert(fe.type),xe=L(fe.internalFormat,De,_e,fe.colorSpace,I.isXRRenderTarget===!0),Ve=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,xe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+B,s.RENDERBUFFER,ne.__webglColorRenderbuffer[B])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),we(ne.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),ie(s.TEXTURE_CUBE_MAP,b);for(let B=0;B<6;B++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Ce(ne.__webglFramebuffer[B][fe],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe);else Ce(ne.__webglFramebuffer[B],I,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);y(b)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let B=0,fe=ye.length;B<fe;B++){const De=ye[B],_e=r.get(De);t.bindTexture(s.TEXTURE_2D,_e.__webglTexture),ie(s.TEXTURE_2D,De),Ce(ne.__webglFramebuffer,I,De,s.COLOR_ATTACHMENT0+B,s.TEXTURE_2D,0),y(De)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let B=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,ve.__webglTexture),ie(B,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Ce(ne.__webglFramebuffer[fe],I,b,s.COLOR_ATTACHMENT0,B,fe);else Ce(ne.__webglFramebuffer,I,b,s.COLOR_ATTACHMENT0,B,0);y(b)&&m(B),t.unbindTexture()}I.depthBuffer&&Pe(I)}function ht(I){const b=I.textures;for(let ne=0,ve=b.length;ne<ve;ne++){const ye=b[ne];if(y(ye)){const pe=D(I),He=r.get(ye).__webglTexture;t.bindTexture(pe,He),m(pe),t.unbindTexture()}}}const Ut=[],W=[];function Bt(I){if(I.samples>0){if(gt(I)===!1){const b=I.textures,ne=I.width,ve=I.height;let ye=s.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(I),B=b.length>1;if(B)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ye|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ye|=s.STENCIL_BUFFER_BIT)),B){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[fe]);const De=r.get(b[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,De,0)}s.blitFramebuffer(0,0,ne,ve,0,0,ne,ve,ye,s.NEAREST),f===!0&&(Ut.length=0,W.length=0,Ut.push(s.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ut.push(pe),W.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),B)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,He.__webglColorRenderbuffer[fe]);const De=r.get(b[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,De,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&f){const b=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ft(I){return Math.min(o.maxSamples,I.samples)}function gt(I){const b=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(I){const b=u.render.frame;_.get(I)!==b&&(_.set(I,b),I.update())}function Lt(I,b){const ne=I.colorSpace,ve=I.format,ye=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ne!==Co&&ne!==zr&&(At.getTransfer(ne)===Nt?(ve!==bi||ye!==cr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),b}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=$,this.resetTextureUnits=Z,this.setTexture2D=de,this.setTexture2DArray=oe,this.setTexture3D=le,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=gt}function _T(s,e){function t(r,o=zr){let l;const u=At.getTransfer(o);if(r===cr)return s.UNSIGNED_BYTE;if(r===Xh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===$h)return s.UNSIGNED_SHORT_5_5_5_1;if(r===S0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===x0)return s.BYTE;if(r===y0)return s.SHORT;if(r===Sa)return s.UNSIGNED_SHORT;if(r===jh)return s.INT;if(r===gs)return s.UNSIGNED_INT;if(r===Oi)return s.FLOAT;if(r===or)return s.HALF_FLOAT;if(r===M0)return s.ALPHA;if(r===w0)return s.RGB;if(r===bi)return s.RGBA;if(r===E0)return s.LUMINANCE;if(r===T0)return s.LUMINANCE_ALPHA;if(r===vo)return s.DEPTH_COMPONENT;if(r===To)return s.DEPTH_STENCIL;if(r===Yh)return s.RED;if(r===qh)return s.RED_INTEGER;if(r===C0)return s.RG;if(r===Kh)return s.RG_INTEGER;if(r===Zh)return s.RGBA_INTEGER;if(r===hc||r===fc||r===pc||r===mc)if(u===Nt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===hc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===hc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ch||r===uh||r===dh||r===hh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===ch)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===uh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fh||r===ph||r===mh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===fh||r===ph)return u===Nt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===mh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gh||r===_h||r===vh||r===xh||r===yh||r===Sh||r===Mh||r===wh||r===Eh||r===Th||r===Ch||r===bh||r===Ah||r===Rh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===gh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_h)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Eh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Th)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ch)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===bh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ah)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rh)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gc||r===Ph||r===Lh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===gc)return u===Nt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ph)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===b0||r===Dh||r===Ih||r===Nh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===gc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Dh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Eo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const vT={type:"move"};class Xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const M of e.hand.values()){const y=t.getJointPose(M,r),m=this._getHandJoint(p,M);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}const _=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],x=_.position.distanceTo(v.position),S=.02,w=.005;p.inputState.pinching&&x>S+w?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-w&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(vT)))}return d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new gi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const xT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yT=`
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

}`;class ST{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Un,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!==r.depthNear||t.depthFar!==r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Nn({vertexShader:xT,fragmentShader:yT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new ms(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MT extends vs{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",f=1,p=null,_=null,v=null,x=null,S=null,w=null;const M=new ST,y=t.getContextAttributes();let m=null,D=null;const L=[],A=[],N=new $e;let k=null;const U=new ii;U.viewport=new Ot;const H=new ii;H.viewport=new Ot;const P=[U,H],C=new B1;let O=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let me=L[te];return me===void 0&&(me=new Xd,L[te]=me),me.getTargetRaySpace()},this.getControllerGrip=function(te){let me=L[te];return me===void 0&&(me=new Xd,L[te]=me),me.getGripSpace()},this.getHand=function(te){let me=L[te];return me===void 0&&(me=new Xd,L[te]=me),me.getHandSpace()};function $(te){const me=A.indexOf(te.inputSource);if(me===-1)return;const Ce=L[me];Ce!==void 0&&(Ce.update(te.inputSource,te.frame,p||u),Ce.dispatchEvent({type:te.type,data:te.inputSource}))}function ae(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",de);for(let te=0;te<L.length;te++){const me=A[te];me!==null&&(A[te]=null,L[te].disconnect(me))}O=null,Z=null,M.reset(),e.setRenderTarget(m),S=null,x=null,v=null,o=null,D=null,Oe.stop(),r.isPresenting=!1,e.setPixelRatio(k),e.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){l=te,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){d=te,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(te){p=te},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(te){if(o=te,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",de),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(N),o.enabledFeatures!==void 0&&o.enabledFeatures.includes("layers")){let Ce=null,we=null,Re=null;y.depth&&(Re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?To:vo,we=y.stencil?Eo:gs);const Pe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:l};v=new XRWebGLBinding(o,t),x=v.createProjectionLayer(Pe),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Ai(x.textureWidth,x.textureHeight,{format:bi,type:cr,depthTexture:new V0(x.textureWidth,x.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,Ce),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),D=new Ai(S.framebufferWidth,S.framebufferHeight,{format:bi,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(d),Oe.setContext(o),Oe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function de(te){for(let me=0;me<te.removed.length;me++){const Ce=te.removed[me],we=A.indexOf(Ce);we>=0&&(A[we]=null,L[we].disconnect(Ce))}for(let me=0;me<te.added.length;me++){const Ce=te.added[me];let we=A.indexOf(Ce);if(we===-1){for(let Pe=0;Pe<L.length;Pe++)if(Pe>=A.length){A.push(Ce),we=Pe;break}else if(A[Pe]===null){A[Pe]=Ce,we=Pe;break}if(we===-1)break}const Re=L[we];Re&&Re.connect(Ce)}}const oe=new j,le=new j;function V(te,me,Ce){oe.setFromMatrixPosition(me.matrixWorld),le.setFromMatrixPosition(Ce.matrixWorld);const we=oe.distanceTo(le),Re=me.projectionMatrix.elements,Pe=Ce.projectionMatrix.elements,Qe=Re[14]/(Re[10]-1),Rt=Re[14]/(Re[10]+1),ht=(Re[9]+1)/Re[5],Ut=(Re[9]-1)/Re[5],W=(Re[8]-1)/Re[0],Bt=(Pe[8]+1)/Pe[0],ft=Qe*W,gt=Qe*Bt,Ze=we/(-W+Bt),Lt=Ze*-W;if(me.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Lt),te.translateZ(Ze),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Ye=Qe+Ze,I=Rt+Ze,b=ft-Lt,ne=gt+(we-Lt),ve=ht*Rt/I*Ye,ye=Ut*Rt/I*Ye;te.projectionMatrix.makePerspective(b,ne,ve,ye,Ye,I),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function he(te,me){me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(o===null)return;let me=te.near,Ce=te.far;M.texture!==null&&(M.depthNear>0&&(me=M.depthNear),M.depthFar>0&&(Ce=M.depthFar)),C.near=H.near=U.near=me,C.far=H.far=U.far=Ce,(O!==C.near||Z!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,Z=C.far),U.layers.mask=te.layers.mask|2,H.layers.mask=te.layers.mask|4,C.layers.mask=U.layers.mask|H.layers.mask;const we=te.parent,Re=C.cameras;he(C,we);for(let Pe=0;Pe<Re.length;Pe++)he(Re[Pe],we);Re.length===2?V(C,U,H):C.projectionMatrix.copy(U.projectionMatrix),ce(te,C,we)};function ce(te,me,Ce){Ce===null?te.matrix.copy(me.matrixWorld):(te.matrix.copy(Ce.matrixWorld),te.matrix.invert(),te.matrix.multiply(me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=kh*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&S===null))return f},this.setFoveation=function(te){f=te,x!==null&&(x.fixedFoveation=te),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=te)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(C)};let z=null;function ie(te,me){if(_=me.getViewerPose(p||u),w=me,_!==null){const Ce=_.views;S!==null&&(e.setRenderTargetFramebuffer(D,S.framebuffer),e.setRenderTarget(D));let we=!1;Ce.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let Pe=0;Pe<Ce.length;Pe++){const Qe=Ce[Pe];let Rt=null;if(S!==null)Rt=S.getViewport(Qe);else{const Ut=v.getViewSubImage(x,Qe);Rt=Ut.viewport,Pe===0&&(e.setRenderTargetTextures(D,Ut.colorTexture,x.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(D))}let ht=P[Pe];ht===void 0&&(ht=new ii,ht.layers.enable(Pe),ht.viewport=new Ot,P[Pe]=ht),ht.matrix.fromArray(Qe.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Qe.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Pe===0&&(C.matrix.copy(ht.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(ht)}const Re=o.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Pe=v.getDepthInformation(Ce[0]);Pe&&Pe.isValid&&Pe.texture&&M.init(e,Pe,o.renderState)}}for(let Ce=0;Ce<L.length;Ce++){const we=A[Ce],Re=L[Ce];we!==null&&Re!==void 0&&Re.update(we,me,p||u)}z&&z(te,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),w=null}const Oe=new j0;Oe.setAnimationLoop(ie),this.setAnimationLoop=function(te){z=te},this.dispose=function(){}}}const cs=new zi,wT=new It;function ET(s,e){function t(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function r(y,m){m.color.getRGB(y.fogColor.value,k0(s)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function o(y,m,D,L,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(y,m):m.isMeshToonMaterial?(l(y,m),v(y,m)):m.isMeshPhongMaterial?(l(y,m),_(y,m)):m.isMeshStandardMaterial?(l(y,m),x(y,m),m.isMeshPhysicalMaterial&&S(y,m,A)):m.isMeshMatcapMaterial?(l(y,m),w(y,m)):m.isMeshDepthMaterial?l(y,m):m.isMeshDistanceMaterial?(l(y,m),M(y,m)):m.isMeshNormalMaterial?l(y,m):m.isLineBasicMaterial?(u(y,m),m.isLineDashedMaterial&&d(y,m)):m.isPointsMaterial?f(y,m,D,L):m.isSpriteMaterial?p(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,t(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===Vn&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,t(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===Vn&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,t(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,t(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);const D=e.get(m),L=D.envMap,A=D.envMapRotation;L&&(y.envMap.value=L,cs.copy(A),cs.x*=-1,cs.y*=-1,cs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),y.envMapRotation.value.setFromMatrix4(wT.makeRotationFromEuler(cs)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,y.aoMapTransform))}function u(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform))}function d(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function f(y,m,D,L){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*D,y.scale.value=L*.5,m.map&&(y.map.value=m.map,t(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function p(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,t(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,t(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function _(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function v(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function x(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function S(y,m,D){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vn&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,m){m.matcap&&(y.matcap.value=m.matcap)}function M(y,m){const D=e.get(m).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function TT(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(D,L){const A=L.program;r.uniformBlockBinding(D,A)}function p(D,L){let A=o[D.id];A===void 0&&(w(D),A=_(D),o[D.id]=A,D.addEventListener("dispose",y));const N=L.program;r.updateUBOMapping(D,N);const k=e.render.frame;l[D.id]!==k&&(x(D),l[D.id]=k)}function _(D){const L=v();D.__bindingPointIndex=L;const A=s.createBuffer(),N=D.__size,k=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,N,k),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,A),A}function v(){for(let D=0;D<d;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(D){const L=o[D.id],A=D.uniforms,N=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let k=0,U=A.length;k<U;k++){const H=Array.isArray(A[k])?A[k]:[A[k]];for(let P=0,C=H.length;P<C;P++){const O=H[P];if(S(O,k,P,N)===!0){const Z=O.__offset,$=Array.isArray(O.value)?O.value:[O.value];let ae=0;for(let de=0;de<$.length;de++){const oe=$[de],le=M(oe);typeof oe=="number"||typeof oe=="boolean"?(O.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,Z+ae,O.__data)):oe.isMatrix3?(O.__data[0]=oe.elements[0],O.__data[1]=oe.elements[1],O.__data[2]=oe.elements[2],O.__data[3]=0,O.__data[4]=oe.elements[3],O.__data[5]=oe.elements[4],O.__data[6]=oe.elements[5],O.__data[7]=0,O.__data[8]=oe.elements[6],O.__data[9]=oe.elements[7],O.__data[10]=oe.elements[8],O.__data[11]=0):(oe.toArray(O.__data,ae),ae+=le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(D,L,A,N){const k=D.value,U=L+"_"+A;if(N[U]===void 0)return typeof k=="number"||typeof k=="boolean"?N[U]=k:N[U]=k.clone(),!0;{const H=N[U];if(typeof k=="number"||typeof k=="boolean"){if(H!==k)return N[U]=k,!0}else if(H.equals(k)===!1)return H.copy(k),!0}return!1}function w(D){const L=D.uniforms;let A=0;const N=16;for(let U=0,H=L.length;U<H;U++){const P=Array.isArray(L[U])?L[U]:[L[U]];for(let C=0,O=P.length;C<O;C++){const Z=P[C],$=Array.isArray(Z.value)?Z.value:[Z.value];for(let ae=0,de=$.length;ae<de;ae++){const oe=$[ae],le=M(oe),V=A%N,he=V%le.boundary,ce=V+he;A+=he,ce!==0&&N-ce<le.storage&&(A+=N-ce),Z.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=A,A+=le.storage}}}const k=A%N;return k>0&&(A+=N-k),D.__size=A,D.__cache={},this}function M(D){const L={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(L.boundary=4,L.storage=4):D.isVector2?(L.boundary=8,L.storage=8):D.isVector3||D.isColor?(L.boundary=16,L.storage=12):D.isVector4?(L.boundary=16,L.storage=16):D.isMatrix3?(L.boundary=48,L.storage=48):D.isMatrix4?(L.boundary=64,L.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),L}function y(D){const L=D.target;L.removeEventListener("dispose",y);const A=u.indexOf(L.__bindingPointIndex);u.splice(A,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function m(){for(const D in o)s.deleteBuffer(o[D]);u=[],o={},l={}}return{bind:f,update:p,dispose:m}}class CT{constructor(e={}){const{canvas:t=Jy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const w=new Uint32Array(4),M=new Int32Array(4);let y=null,m=null;const D=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Br,this.toneMappingExposure=1;const A=this;let N=!1,k=0,U=0,H=null,P=-1,C=null;const O=new Ot,Z=new Ot;let $=null;const ae=new nt(0);let de=0,oe=t.width,le=t.height,V=1,he=null,ce=null;const z=new Ot(0,0,oe,le),ie=new Ot(0,0,oe,le);let Oe=!1;const te=new Jh;let me=!1,Ce=!1;this.transmissionResolutionScale=1;const we=new It,Re=new It,Pe=new j,Qe=new Ot,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Ut(){return H===null?V:1}let W=r;function Bt(R,q){return t.getContext(R,q)}try{const R={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gh}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),W===null){const q="webgl2";if(W=Bt(q,R),W===null)throw Bt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ft,gt,Ze,Lt,Ye,I,b,ne,ve,ye,pe,He,B,fe,De,_e,xe,Ve,et,Ue,ct,rt,Dt,Y;function Le(){ft=new Uw(W),ft.init(),rt=new _T(W,ft),gt=new Rw(W,ft,e,rt),Ze=new mT(W,ft),gt.reverseDepthBuffer&&x&&Ze.buffers.depth.setReversed(!0),Lt=new Ow(W),Ye=new nT,I=new gT(W,ft,Ze,Ye,gt,rt,Lt),b=new Lw(A),ne=new Nw(A),ve=new j1(W),Dt=new bw(W,ve),ye=new kw(W,ve,Lt,Dt),pe=new Bw(W,ye,ve,Lt),et=new zw(W,gt,I),_e=new Pw(Ye),He=new tT(A,b,ne,ft,gt,Dt,_e),B=new ET(A,Ye),fe=new rT,De=new uT(ft),Ve=new Cw(A,b,ne,Ze,pe,S,f),xe=new fT(A,pe,gt),Y=new TT(W,Lt,gt,Ze),Ue=new Aw(W,ft,Lt),ct=new Fw(W,ft,Lt),Lt.programs=He.programs,A.capabilities=gt,A.extensions=ft,A.properties=Ye,A.renderLists=fe,A.shadowMap=xe,A.state=Ze,A.info=Lt}Le();const ue=new MT(A,W);this.xr=ue,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(oe,le,!1))},this.getSize=function(R){return R.set(oe,le)},this.setSize=function(R,q,re=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=R,le=q,t.width=Math.floor(R*V),t.height=Math.floor(q*V),re===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(oe*V,le*V).floor()},this.setDrawingBufferSize=function(R,q,re){oe=R,le=q,V=re,t.width=Math.floor(R*re),t.height=Math.floor(q*re),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,q,re,J){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,q,re,J),Ze.viewport(O.copy(z).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,q,re,J){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,q,re,J),Ze.scissor(Z.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(R){Ze.setScissorTest(Oe=R)},this.setOpaqueSort=function(R){he=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(R=!0,q=!0,re=!0){let J=0;if(R){let K=!1;if(H!==null){const be=H.texture.format;K=be===Zh||be===Kh||be===qh}if(K){const be=H.texture.type,Ie=be===cr||be===gs||be===Sa||be===Eo||be===Xh||be===$h,ze=Ve.getClearColor(),We=Ve.getClearAlpha(),lt=ze.r,at=ze.g,Xe=ze.b;Ie?(w[0]=lt,w[1]=at,w[2]=Xe,w[3]=We,W.clearBufferuiv(W.COLOR,0,w)):(M[0]=lt,M[1]=at,M[2]=Xe,M[3]=We,W.clearBufferiv(W.COLOR,0,M))}else J|=W.COLOR_BUFFER_BIT}q&&(J|=W.DEPTH_BUFFER_BIT),re&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Ve.dispose(),fe.dispose(),De.dispose(),Ye.dispose(),b.dispose(),ne.dispose(),pe.dispose(),Dt.dispose(),Y.dispose(),He.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ms),ue.removeEventListener("sessionend",ur),Bi.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const R=Lt.autoReset,q=xe.enabled,re=xe.autoUpdate,J=xe.needsUpdate,K=xe.type;Le(),Lt.autoReset=R,xe.enabled=q,xe.autoUpdate=re,xe.needsUpdate=J,xe.type=K}function ke(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){const q=R.target;q.removeEventListener("dispose",dt),Vt(q)}function Vt(R){rn(R),Ye.remove(R)}function rn(R){const q=Ye.get(R).programs;q!==void 0&&(q.forEach(function(re){He.releaseProgram(re)}),R.isShaderMaterial&&He.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,re,J,K,be){q===null&&(q=Rt);const Ie=K.isMesh&&K.matrixWorld.determinant()<0,ze=Aa(R,q,re,J,K);Ze.setMaterial(J,Ie);let We=re.index,lt=1;if(J.wireframe===!0){if(We=ye.getWireframeAttribute(re),We===void 0)return;lt=2}const at=re.drawRange,Xe=re.attributes.position;let wt=at.start*lt,pt=(at.start+at.count)*lt;be!==null&&(wt=Math.max(wt,be.start*lt),pt=Math.min(pt,(be.start+be.count)*lt)),We!==null?(wt=Math.max(wt,0),pt=Math.min(pt,We.count)):Xe!=null&&(wt=Math.max(wt,0),pt=Math.min(pt,Xe.count));const Kt=pt-wt;if(Kt<0||Kt===1/0)return;Dt.setup(K,J,ze,re,We);let Xt,Et=Ue;if(We!==null&&(Xt=ve.get(We),Et=ct,Et.setIndex(Xt)),K.isMesh)J.wireframe===!0?(Ze.setLineWidth(J.wireframeLinewidth*Ut()),Et.setMode(W.LINES)):Et.setMode(W.TRIANGLES);else if(K.isLine){let tt=J.linewidth;tt===void 0&&(tt=1),Ze.setLineWidth(tt*Ut()),K.isLineSegments?Et.setMode(W.LINES):K.isLineLoop?Et.setMode(W.LINE_LOOP):Et.setMode(W.LINE_STRIP)}else K.isPoints?Et.setMode(W.POINTS):K.isSprite&&Et.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Et.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Et.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const tt=K._multiDrawStarts,Zt=K._multiDrawCounts,Mt=K._multiDrawCount,Cn=We?ve.get(We).bytesPerElement:1,hr=Ye.get(J).currentProgram.getUniforms();for(let Fn=0;Fn<Mt;Fn++)hr.setValue(W,"_gl_DrawID",Fn),Et.render(tt[Fn]/Cn,Zt[Fn])}else if(K.isInstancedMesh)Et.renderInstances(wt,Kt,K.count);else if(re.isInstancedBufferGeometry){const tt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Zt=Math.min(re.instanceCount,tt);Et.renderInstances(wt,Kt,Zt)}else Et.render(wt,Kt)};function Tt(R,q,re){R.transparent===!0&&R.side===ir&&R.forceSinglePass===!1?(R.side=Vn,R.needsUpdate=!0,ws(R,q,re),R.side=Vr,R.needsUpdate=!0,ws(R,q,re),R.side=ir):ws(R,q,re)}this.compile=function(R,q,re=null){re===null&&(re=R),m=De.get(re),m.init(q),L.push(m),re.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),R!==re&&R.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const J=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const be=K.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){const ze=be[Ie];Tt(ze,re,K),J.add(ze)}else Tt(be,re,K),J.add(be)}),L.pop(),m=null,J},this.compileAsync=function(R,q,re=null){const J=this.compile(R,q,re);return new Promise(K=>{function be(){if(J.forEach(function(Ie){Ye.get(Ie).currentProgram.isReady()&&J.delete(Ie)}),J.size===0){K(R);return}setTimeout(be,10)}ft.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Gn=null;function kn(R){Gn&&Gn(R)}function Ms(){Bi.stop()}function ur(){Bi.start()}const Bi=new j0;Bi.setAnimationLoop(kn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(R){Gn=R,ue.setAnimationLoop(R),R===null?Bi.stop():Bi.start()},ue.addEventListener("sessionstart",Ms),ue.addEventListener("sessionend",ur),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(q),q=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,q,H),m=De.get(R,L.length),m.init(q),L.push(m),Re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),te.setFromProjectionMatrix(Re),Ce=this.localClippingEnabled,me=_e.init(this.clippingPlanes,Ce),y=fe.get(R,D.length),y.init(),D.push(y),ue.enabled===!0&&ue.isPresenting===!0){const be=A.xr.getDepthSensingMesh();be!==null&&Hi(be,q,-1/0,A.sortObjects)}Hi(R,q,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(he,ce),ht=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ht&&Ve.addToRenderList(y,R),this.info.render.frame++,me===!0&&_e.beginShadows();const re=m.state.shadowsArray;xe.render(re,R,q),me===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=y.opaque,K=y.transmissive;if(m.setupLights(),q.isArrayCamera){const be=q.cameras;if(K.length>0)for(let Ie=0,ze=be.length;Ie<ze;Ie++){const We=be[Ie];jr(J,K,R,We)}ht&&Ve.render(R);for(let Ie=0,ze=be.length;Ie<ze;Ie++){const We=be[Ie];Wr(y,R,We,We.viewport)}}else K.length>0&&jr(J,K,R,q),ht&&Ve.render(R),Wr(y,R,q);H!==null&&U===0&&(I.updateMultisampleRenderTarget(H),I.updateRenderTargetMipmap(H)),R.isScene===!0&&R.onAfterRender(A,R,q),Dt.resetDefaultState(),P=-1,C=null,L.pop(),L.length>0?(m=L[L.length-1],me===!0&&_e.setGlobalState(A.clippingPlanes,m.state.camera)):m=null,D.pop(),D.length>0?y=D[D.length-1]:y=null};function Hi(R,q,re,J){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){J&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);const Ie=pe.update(R),ze=R.material;ze.visible&&y.push(R,Ie,ze,re,Qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){const Ie=pe.update(R),ze=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Qe.copy(Ie.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(ze)){const We=Ie.groups;for(let lt=0,at=We.length;lt<at;lt++){const Xe=We[lt],wt=ze[Xe.materialIndex];wt&&wt.visible&&y.push(R,Ie,wt,re,Qe.z,Xe)}}else ze.visible&&y.push(R,Ie,ze,re,Qe.z,null)}}const be=R.children;for(let Ie=0,ze=be.length;Ie<ze;Ie++)Hi(be[Ie],q,re,J)}function Wr(R,q,re,J){const K=R.opaque,be=R.transmissive,Ie=R.transparent;m.setupLightsView(re),me===!0&&_e.setGlobalState(A.clippingPlanes,re),J&&Ze.viewport(O.copy(J)),K.length>0&&dr(K,q,re),be.length>0&&dr(be,q,re),Ie.length>0&&dr(Ie,q,re),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function jr(R,q,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ai(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?or:cr,minFilter:ps,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const be=m.state.transmissionRenderTarget[J.id],Ie=J.viewport||O;be.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);const ze=A.getRenderTarget();A.setRenderTarget(be),A.getClearColor(ae),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),ht&&Ve.render(re);const We=A.toneMapping;A.toneMapping=Br;const lt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),me===!0&&_e.setGlobalState(A.clippingPlanes,J),dr(R,re,J),I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be),ft.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Xe=0,wt=q.length;Xe<wt;Xe++){const pt=q[Xe],Kt=pt.object,Xt=pt.geometry,Et=pt.material,tt=pt.group;if(Et.side===ir&&Kt.layers.test(J.layers)){const Zt=Et.side;Et.side=Vn,Et.needsUpdate=!0,Ca(Kt,re,J,Xt,Et,tt),Et.side=Zt,Et.needsUpdate=!0,at=!0}}at===!0&&(I.updateMultisampleRenderTarget(be),I.updateRenderTargetMipmap(be))}A.setRenderTarget(ze),A.setClearColor(ae,de),lt!==void 0&&(J.viewport=lt),A.toneMapping=We}function dr(R,q,re){const J=q.isScene===!0?q.overrideMaterial:null;for(let K=0,be=R.length;K<be;K++){const Ie=R[K],ze=Ie.object,We=Ie.geometry,lt=J===null?Ie.material:J,at=Ie.group;ze.layers.test(re.layers)&&Ca(ze,q,re,We,lt,at)}}function Ca(R,q,re,J,K,be){R.onBeforeRender(A,q,re,J,K,be),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(A,q,re,J,R,be),K.transparent===!0&&K.side===ir&&K.forceSinglePass===!1?(K.side=Vn,K.needsUpdate=!0,A.renderBufferDirect(re,q,J,K,R,be),K.side=Vr,K.needsUpdate=!0,A.renderBufferDirect(re,q,J,K,R,be),K.side=ir):A.renderBufferDirect(re,q,J,K,R,be),R.onAfterRender(A,q,re,J,K,be)}function ws(R,q,re){q.isScene!==!0&&(q=Rt);const J=Ye.get(R),K=m.state.lights,be=m.state.shadowsArray,Ie=K.state.version,ze=He.getParameters(R,K.state,be,q,re),We=He.getProgramCacheKey(ze);let lt=J.programs;J.environment=R.isMeshStandardMaterial?q.environment:null,J.fog=q.fog,J.envMap=(R.isMeshStandardMaterial?ne:b).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,lt===void 0&&(R.addEventListener("dispose",dt),lt=new Map,J.programs=lt);let at=lt.get(We);if(at!==void 0){if(J.currentProgram===at&&J.lightsStateVersion===Ie)return Ri(R,ze),at}else ze.uniforms=He.getUniforms(R),R.onBeforeCompile(ze,A),at=He.acquireProgram(ze,We),lt.set(We,at),J.uniforms=ze.uniforms;const Xe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=_e.uniform),Ri(R,ze),J.needsLights=Dc(R),J.lightsStateVersion=Ie,J.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.directionalShadowMap.value=K.state.directionalShadowMap,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotShadowMap.value=K.state.spotShadowMap,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMap.value=K.state.pointShadowMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),J.currentProgram=at,J.uniformsList=null,at}function ba(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=vc.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Ri(R,q){const re=Ye.get(R);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Aa(R,q,re,J,K){q.isScene!==!0&&(q=Rt),I.resetTextureUnits();const be=q.fog,Ie=J.isMeshStandardMaterial?q.environment:null,ze=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Co,We=(J.isMeshStandardMaterial?ne:b).get(J.envMap||Ie),lt=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,at=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Xe=!!re.morphAttributes.position,wt=!!re.morphAttributes.normal,pt=!!re.morphAttributes.color;let Kt=Br;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Kt=A.toneMapping);const Xt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Et=Xt!==void 0?Xt.length:0,tt=Ye.get(J),Zt=m.state.lights;if(me===!0&&(Ce===!0||R!==C)){const yn=R===C&&J.id===P;_e.setState(J,R,yn)}let Mt=!1;J.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Zt.state.version||tt.outputColorSpace!==ze||K.isBatchedMesh&&tt.batching===!1||!K.isBatchedMesh&&tt.batching===!0||K.isBatchedMesh&&tt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&tt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&tt.instancing===!1||!K.isInstancedMesh&&tt.instancing===!0||K.isSkinnedMesh&&tt.skinning===!1||!K.isSkinnedMesh&&tt.skinning===!0||K.isInstancedMesh&&tt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&tt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&tt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&tt.instancingMorph===!1&&K.morphTexture!==null||tt.envMap!==We||J.fog===!0&&tt.fog!==be||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==_e.numPlanes||tt.numIntersection!==_e.numIntersection)||tt.vertexAlphas!==lt||tt.vertexTangents!==at||tt.morphTargets!==Xe||tt.morphNormals!==wt||tt.morphColors!==pt||tt.toneMapping!==Kt||tt.morphTargetsCount!==Et)&&(Mt=!0):(Mt=!0,tt.__version=J.version);let Cn=tt.currentProgram;Mt===!0&&(Cn=ws(J,q,K));let hr=!1,Fn=!1,Vi=!1;const zt=Cn.getUniforms(),bn=tt.uniforms;if(Ze.useProgram(Cn.program)&&(hr=!0,Fn=!0,Vi=!0),J.id!==P&&(P=J.id,Fn=!0),hr||C!==R){Ze.buffers.depth.getReversed()?(we.copy(R.projectionMatrix),t1(we),n1(we),zt.setValue(W,"projectionMatrix",we)):zt.setValue(W,"projectionMatrix",R.projectionMatrix),zt.setValue(W,"viewMatrix",R.matrixWorldInverse);const pn=zt.map.cameraPosition;pn!==void 0&&pn.setValue(W,Pe.setFromMatrixPosition(R.matrixWorld)),gt.logarithmicDepthBuffer&&zt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&zt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,Fn=!0,Vi=!0)}if(K.isSkinnedMesh){zt.setOptional(W,K,"bindMatrix"),zt.setOptional(W,K,"bindMatrixInverse");const yn=K.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),zt.setValue(W,"boneTexture",yn.boneTexture,I))}K.isBatchedMesh&&(zt.setOptional(W,K,"batchingTexture"),zt.setValue(W,"batchingTexture",K._matricesTexture,I),zt.setOptional(W,K,"batchingIdTexture"),zt.setValue(W,"batchingIdTexture",K._indirectTexture,I),zt.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(W,"batchingColorTexture",K._colorsTexture,I));const fn=re.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&et.update(K,re,Cn),(Fn||tt.receiveShadow!==K.receiveShadow)&&(tt.receiveShadow=K.receiveShadow,zt.setValue(W,"receiveShadow",K.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bn.envMap.value=We,bn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&q.environment!==null&&(bn.envMapIntensity.value=q.environmentIntensity),Fn&&(zt.setValue(W,"toneMappingExposure",A.toneMappingExposure),tt.needsLights&&Ra(bn,Vi),be&&J.fog===!0&&B.refreshFogUniforms(bn,be),B.refreshMaterialUniforms(bn,J,V,le,m.state.transmissionRenderTarget[R.id]),vc.upload(W,ba(tt),bn,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vc.upload(W,ba(tt),bn,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&zt.setValue(W,"center",K.center),zt.setValue(W,"modelViewMatrix",K.modelViewMatrix),zt.setValue(W,"normalMatrix",K.normalMatrix),zt.setValue(W,"modelMatrix",K.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const yn=J.uniformsGroups;for(let pn=0,Ct=yn.length;pn<Ct;pn++){const Pi=yn[pn];Y.update(Pi,Cn),Y.bind(Pi,Cn)}}return Cn}function Ra(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Dc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,q,re){Ye.get(R.texture).__webglTexture=q,Ye.get(R.depthTexture).__webglTexture=re;const J=Ye.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=re===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const re=Ye.get(R);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0};const Pa=W.createFramebuffer();this.setRenderTarget=function(R,q=0,re=0){H=R,k=q,U=re;let J=!0,K=null,be=!1,Ie=!1;if(R){const We=Ye.get(R);if(We.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(W.FRAMEBUFFER,null),J=!1;else if(We.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(We.__hasExternalTextures)I.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xe=R.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&Ye.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const lt=R.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ie=!0);const at=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(at[q])?K=at[q][re]:K=at[q],be=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?K=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[re]:K=at,O.copy(R.viewport),Z.copy(R.scissor),$=R.scissorTest}else O.copy(z).multiplyScalar(V).floor(),Z.copy(ie).multiplyScalar(V).floor(),$=Oe;if(re!==0&&(K=Pa),Ze.bindFramebuffer(W.FRAMEBUFFER,K)&&J&&Ze.drawBuffers(R,K),Ze.viewport(O),Ze.scissor(Z),Ze.setScissorTest($),be){const We=Ye.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,We.__webglTexture,re)}else if(Ie){const We=Ye.get(R.texture),lt=q;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.__webglTexture,re,lt)}else if(R!==null&&re!==0){const We=Ye.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,We.__webglTexture,re)}P=-1},this.readRenderTargetPixels=function(R,q,re,J,K,be,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(ze=ze[Ie]),ze){Ze.bindFramebuffer(W.FRAMEBUFFER,ze);try{const We=R.texture,lt=We.format,at=We.type;if(!gt.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-J&&re>=0&&re<=R.height-K&&W.readPixels(q,re,J,K,rt.convert(lt),rt.convert(at),be)}finally{const We=H!==null?Ye.get(H).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,q,re,J,K,be,Ie){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(ze=ze[Ie]),ze){const We=R.texture,lt=We.format,at=We.type;if(!gt.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-J&&re>=0&&re<=R.height-K){Ze.bindFramebuffer(W.FRAMEBUFFER,ze);const Xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.bufferData(W.PIXEL_PACK_BUFFER,be.byteLength,W.STREAM_READ),W.readPixels(q,re,J,K,rt.convert(lt),rt.convert(at),0);const wt=H!==null?Ye.get(H).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,wt);const pt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await e1(W,pt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,be),W.deleteBuffer(Xe),W.deleteSync(pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,re=0){R.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-re),K=Math.floor(R.image.width*J),be=Math.floor(R.image.height*J),Ie=q!==null?q.x:0,ze=q!==null?q.y:0;I.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,Ie,ze,K,be),Ze.unbindTexture()};const La=W.createFramebuffer(),Da=W.createFramebuffer();this.copyTextureToTexture=function(R,q,re=null,J=null,K=0,be=null){R.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],q=arguments[2],be=arguments[3]||0,re=null),be===null&&(K!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=K,K=0):be=0);let Ie,ze,We,lt,at,Xe,wt,pt,Kt;const Xt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(re!==null)Ie=re.max.x-re.min.x,ze=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,lt=re.min.x,at=re.min.y,Xe=re.isBox3?re.min.z:0;else{const fn=Math.pow(2,-K);Ie=Math.floor(Xt.width*fn),ze=Math.floor(Xt.height*fn),R.isDataArrayTexture?We=Xt.depth:R.isData3DTexture?We=Math.floor(Xt.depth*fn):We=1,lt=0,at=0,Xe=0}J!==null?(wt=J.x,pt=J.y,Kt=J.z):(wt=0,pt=0,Kt=0);const Et=rt.convert(q.format),tt=rt.convert(q.type);let Zt;q.isData3DTexture?(I.setTexture3D(q,0),Zt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Zt=W.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Zt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const Mt=W.getParameter(W.UNPACK_ROW_LENGTH),Cn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),hr=W.getParameter(W.UNPACK_SKIP_PIXELS),Fn=W.getParameter(W.UNPACK_SKIP_ROWS),Vi=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Xt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,lt),W.pixelStorei(W.UNPACK_SKIP_ROWS,at),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Xe);const zt=R.isDataArrayTexture||R.isData3DTexture,bn=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const fn=Ye.get(R),yn=Ye.get(q),pn=Ye.get(fn.__renderTarget),Ct=Ye.get(yn.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pi=0;Pi<We;Pi++)zt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,K,Xe+Pi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(q).__webglTexture,be,Kt+Pi)),W.blitFramebuffer(lt,at,Ie,ze,wt,pt,Ie,ze,W.DEPTH_BUFFER_BIT,W.NEAREST);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Ye.has(R)){const fn=Ye.get(R),yn=Ye.get(q);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,La),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,Da);for(let pn=0;pn<We;pn++)zt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fn.__webglTexture,K,Xe+pn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fn.__webglTexture,K),bn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yn.__webglTexture,be,Kt+pn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yn.__webglTexture,be),K!==0?W.blitFramebuffer(lt,at,Ie,ze,wt,pt,Ie,ze,W.COLOR_BUFFER_BIT,W.NEAREST):bn?W.copyTexSubImage3D(Zt,be,wt,pt,Kt+pn,lt,at,Ie,ze):W.copyTexSubImage2D(Zt,be,wt,pt,lt,at,Ie,ze);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else bn?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Zt,be,wt,pt,Kt,Ie,ze,We,Et,tt,Xt.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Zt,be,wt,pt,Kt,Ie,ze,We,Et,Xt.data):W.texSubImage3D(Zt,be,wt,pt,Kt,Ie,ze,We,Et,tt,Xt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,be,wt,pt,Ie,ze,Et,tt,Xt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,be,wt,pt,Xt.width,Xt.height,Et,Xt.data):W.texSubImage2D(W.TEXTURE_2D,be,wt,pt,Ie,ze,Et,tt,Xt);W.pixelStorei(W.UNPACK_ROW_LENGTH,Mt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Cn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,hr),W.pixelStorei(W.UNPACK_SKIP_ROWS,Fn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Vi),be===0&&q.generateMipmaps&&W.generateMipmap(Zt),Ze.unbindTexture()},this.copyTextureToTexture3D=function(R,q,re=null,J=null,K=0){return R.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,J=arguments[1]||null,R=arguments[2],q=arguments[3],K=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,re,J,K)},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ze.unbindTexture()},this.resetState=function(){k=0,U=0,H=null,Ze.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const Jg={type:"change"},sf={type:"start"},K0={type:"end"},dc=new wa,e0=new Or,bT=Math.cos(70*Qy.DEG2RAD),an=new j,Kn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$d=1e-6;class AT extends G1{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:fo.ROTATE,TWO:fo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new _s,this._lastTargetPosition=new j,this._quat=new _s().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bg,this._sphericalDelta=new bg,this._scale=1,this._panOffset=new j,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new j,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=PT.bind(this),this._onPointerDown=RT.bind(this),this._onPointerUp=LT.bind(this),this._onContextMenu=OT.bind(this),this._onMouseWheel=NT.bind(this),this._onKeyDown=UT.bind(this),this._onTouchStart=kT.bind(this),this._onTouchMove=FT.bind(this),this._onMouseDown=DT.bind(this),this._onMouseMove=IT.bind(this),this._interceptControlDown=zT.bind(this),this._interceptControlUp=BT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jg),this.update(),this.state=Ft.NONE}update(e=null){const t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Kn:r>Math.PI&&(r-=Kn),o<-Math.PI?o+=Kn:o>Math.PI&&(o-=Kn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=an.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new j(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new j(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(dc.origin.copy(this.object.position),dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dc.direction))<bT?this.object.lookAt(this.target):(e0.setFromNormalAndCoplanarPoint(this.object.up,this.target),dc.intersectPlane(e0,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>$d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$d||this._lastTargetPosition.distanceToSquared(this.target)>$d?(this.dispatchEvent(Jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kn/60*this.autoRotateSpeed*e:Kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;an.copy(o).sub(this.target);let l=an.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new $e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function RT(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function PT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function LT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(K0),this.state=Ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function DT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case go.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case go.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(sf)}function IT(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function NT(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(sf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(K0))}function UT(s){this.enabled!==!1&&this._handleKeyDown(s)}function kT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case fo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case fo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case fo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case fo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(sf)}function FT(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function OT(s){this.enabled!==!1&&s.preventDefault()}function zT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Z0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Po{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const HT=new nf(-1,1,1,-1,0,1);class VT extends Tn{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const GT=new VT;class of{constructor(e){this._mesh=new Ee(GT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,HT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class WT extends Po{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ma.clone(e.uniforms),this.material=new Nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new of(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class t0 extends Po{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const o=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let u,d;this.inverse?(u=0,d=1):(u=1,d=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),l.buffers.stencil.setFunc(o.ALWAYS,u,4294967295),l.buffers.stencil.setClear(d),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(o.EQUAL,1,4294967295),l.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),l.buffers.stencil.setLocked(!0)}}class jT extends Po{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class XT{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new $e);this._width=r.width,this._height=r.height,t=new Ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:or}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new WT(Z0),this.copyPass.material.blending=sr,this.clock=new W0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let o=0,l=this.passes.length;o<l;o++){const u=this.passes[o];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),u.needsSwap){if(r){const d=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}t0!==void 0&&(u instanceof t0?r=!0:u instanceof jT&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new $e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(r,o),this.renderTarget2.setSize(r,o);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $T extends Po{constructor(e,t,r=null,o=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=o,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(e,t,r){const o=e.autoClear;e.autoClear=!1;let l,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=o}}const YT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ao extends Po{constructor(e,t,r,o){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=o,this.resolution=e!==void 0?new $e(e.x,e.y):new $e(256,256),this.clearColor=new nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new Ai(l,u,{type:or}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const x=new Ai(l,u,{type:or});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const S=new Ai(l,u,{type:or});S.texture.name="UnrealBloomPass.v"+v,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),l=Math.round(l/2),u=Math.round(u/2)}const d=YT;this.highPassUniforms=Ma.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nn({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(f[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new $e(1/l,1/u),l=Math.round(l/2),u=Math.round(u/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const _=Z0;this.copyUniforms=Ma.clone(_.uniforms),this.blendMaterial=new Nn({uniforms:this.copyUniforms,vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,blending:Kd,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nt,this.oldClearAlpha=1,this.basic=new yo,this.fsQuad=new of(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(r,o);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,o),this.renderTargetsVertical[l].setSize(r,o),this.separableBlurMaterials[l].uniforms.invSize.value=new $e(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2)}render(e,t,r,o,l){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this.fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[f].uniforms.direction.value=Ao.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=Ao.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[f];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=u}getSeparableBlurMaterial(e){const t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new Nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new $e(.5,.5)},direction:{value:new $e(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ao.BlurDirectionX=new $e(1,0);Ao.BlurDirectionY=new $e(0,1);const qT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class KT extends Po{constructor(){super();const e=qT;this.uniforms=Ma.clone(e.uniforms),this.material=new I1({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new of(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===f0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===g0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xn=new Map;function Ta({accentColor:s="#38bdf8",baseColor:e="#0f172a",litRatio:t=.65,rows:r=16,cols:o=8,circuitStyle:l=!1,key:u="default"}={}){const d=`win:${u}:${s}:${e}:${t}:${r}:${o}:${l}`;if(xn.has(d))return xn.get(d);const f=document.createElement("canvas");f.width=256,f.height=512;const p=f.getContext("2d");p.fillStyle=e,p.fillRect(0,0,256,512),p.fillStyle="rgba(255,255,255,0.04)";for(let M=0;M<=o;M++)p.fillRect(M*256/o-1,0,2,512);p.fillStyle="rgba(0,0,0,0.35)";for(let M=0;M<=r;M++)p.fillRect(0,M*512/r-2,256,4);let _=1337;for(let M=0;M<d.length;M++)_=_*31+d.charCodeAt(M)>>>0;const v=()=>(_=_*1664525+1013904223>>>0,_/4294967296),x=256/o,S=512/r;for(let M=0;M<r;M++){const y=v()<t+.15;for(let m=0;m<o;m++){const D=y&&v()<t,L=m*x+4,A=M*S+5,N=x-8,k=S-10;if(D){const U=v()<.25;p.fillStyle=U?"#fde68a":s,p.globalAlpha=.65+v()*.35,p.fillRect(L,A,N,k),p.globalAlpha=1}else p.fillStyle="#1e293b",p.fillRect(L,A,N,k)}}if(l){p.strokeStyle=s,p.lineWidth=3,p.globalAlpha=.8;for(let M=0;M<6;M++){const y=Math.floor(v()*o)*x+x/2,m=Math.floor(v()*r)*S;p.beginPath(),p.moveTo(y,m),p.lineTo(y,m+64),p.lineTo(y+(v()>.5?32:-32),m+96),p.lineTo(y+(v()>.5?32:-32),m+180),p.stroke()}p.globalAlpha=1}const w=new Ss(f);return w.wrapS=lr,w.wrapT=lr,w.colorSpace=un,xn.set(d,w),w}function Lc({accentColor:s="#38bdf8",litRatio:e=.65,rows:t=16,cols:r=8,circuitStyle:o=!1,key:l="default"}={}){return Ta({accentColor:s,baseColor:"#000000",litRatio:e,rows:t,cols:r,circuitStyle:o,key:`emissive:${l}`})}function ZT(){if(xn.has("road"))return xn.get("road");const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#131926",e.fillRect(0,0,256,256);for(let r=0;r<1200;r++)e.fillStyle=r%2===0?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.06)",e.fillRect(r*73%256,r*137%256,2,2);e.fillStyle="#334155",e.fillRect(0,0,14,256),e.fillRect(242,0,14,256),e.fillStyle="#38bdf8",e.globalAlpha=.35,e.fillRect(18,0,3,256),e.fillRect(235,0,3,256),e.globalAlpha=1,e.fillStyle="#e2e8f0";for(let r=10;r<256;r+=44)e.fillRect(125,r,6,24);const t=new Ss(s);return t.wrapS=lr,t.wrapT=lr,t.repeat.set(1,24),t.colorSpace=un,xn.set("road",t),t}function Q0(){if(xn.has("hazard"))return xn.get("hazard");const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d");e.fillStyle="#f59e0b",e.fillRect(0,0,128,128),e.fillStyle="#111827";for(let r=-128;r<256;r+=32)e.beginPath(),e.moveTo(r,0),e.lineTo(r+16,0),e.lineTo(r-112,128),e.lineTo(r-128,128),e.closePath(),e.fill();const t=new Ss(s);return t.wrapS=lr,t.wrapT=lr,t.colorSpace=un,xn.set("hazard",t),t}function QT(s="#38bdf8"){const e=`helipad:${s}`;if(xn.has(e))return xn.get(e);const t=document.createElement("canvas");t.width=256,t.height=256;const r=t.getContext("2d");r.fillStyle="#1e293b",r.fillRect(0,0,256,256),r.strokeStyle=s,r.lineWidth=10,r.beginPath(),r.arc(128,128,92,0,Math.PI*2),r.stroke(),r.fillStyle="#f8fafc",r.fillRect(78,72,22,112),r.fillRect(156,72,22,112),r.fillRect(78,117,100,22);const o=new Ss(t);return o.colorSpace=un,xn.set(e,o),o}function JT(s,e,t){const r=`sign:${s}:${e}:${t}`;if(xn.has(r))return xn.get(r);const o=document.createElement("canvas");o.width=512,o.height=160;const l=o.getContext("2d");l.fillStyle="#090d1a",l.fillRect(0,0,512,160),l.strokeStyle=t,l.lineWidth=6,l.strokeRect(6,6,500,148),l.fillStyle=t,l.fillRect(6,6,14,148),l.fillStyle="#f8fafc",l.font="bold 34px Space Grotesk, Inter, sans-serif",l.textAlign="center",l.fillText(s.toUpperCase(),262,68),l.fillStyle="#cbd5e1",l.font="600 22px JetBrains Mono, monospace",l.fillText(e,262,116);const u=new Ss(o);return u.colorSpace=un,xn.set(r,u),u}function n0(s,e,t,r="#38bdf8",o=null){const l=`skybanner:${s}:${e}:${t}:${r}:${o}`;if(xn.has(l))return xn.get(l);const u=document.createElement("canvas");u.width=1024,u.height=256;const d=u.getContext("2d");if(d.fillStyle="rgba(6, 10, 24, 0.88)",d.beginPath(),d.roundRect(14,18,996,220,28),d.fill(),d.strokeStyle=r,d.lineWidth=7,d.beginPath(),d.roundRect(14,18,996,220,28),d.stroke(),d.fillStyle=r,d.fillRect(46,18,932,10),d.fillStyle=r,d.beginPath(),d.roundRect(332,38,360,36,18),d.fill(),d.fillStyle="#040711",d.font="800 21px JetBrains Mono, monospace",d.textAlign="center",d.fillText(t.toUpperCase(),512,63),d.fillStyle="#ffffff",d.font="800 58px Orbitron, Space Grotesk, sans-serif",d.fillText(s.toUpperCase(),512,134),d.fillStyle="#cbd5e1",d.font="600 24px JetBrains Mono, monospace",d.fillText(e,512,178),typeof o=="number"){d.fillStyle="rgba(148, 163, 184, 0.22)",d.beginPath(),d.roundRect(152,198,720,14,7),d.fill();const S=Math.max(24,Math.min(720,720*o));d.fillStyle=r,d.beginPath(),d.roundRect(152,198,S,14,7),d.fill()}const f=new Ss(u);return f.colorSpace=un,xn.set(l,f),f}function e2(s,e,t="#38bdf8"){const r=document.createElement("canvas");r.width=360,r.height=96;const o=r.getContext("2d");o.fillStyle="rgba(9, 13, 26, 0.86)",o.beginPath(),o.roundRect(8,10,344,76,18),o.fill(),o.strokeStyle=t,o.lineWidth=4,o.beginPath(),o.roundRect(8,10,344,76,18),o.stroke(),o.fillStyle="#f8fafc",o.font="bold 28px Inter, sans-serif",o.textAlign="center",o.fillText(`${s} • ${e}`,180,58);const l=new Ss(r);l.colorSpace=un;const u=new Ec({map:l,transparent:!0,depthTest:!1}),d=new Fh(u);return d.scale.set(8.5,2.3,1),d}const Yd=new Map;function En(s,e){return Yd.has(s)||Yd.set(s,e()),Yd.get(s)}function t2(s,e){const t=new gi;t.position.set(s.x,0,s.z),t.userData.building=s;const r=s.glowColor||s.color||"#38bdf8",o=!!s.isConstruction;return o||!s.isLandmark&&s.archTier===1?J0(t,s,r,o):s.isLandmark?s2(t,s,r):s.archTier===2?n2(t,s,r):s.archTier===3?i2(t,s,r):r2(t,s,r),t.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0,l.userData.building=s,e.push(l))}),t}function J0(s,e,t,r){const o=e.width||6,l=e.depth||6,u=En("stage1-pad",()=>new xt({color:"#473626",roughness:.95,metalness:.05})),d=new Ee(new Je(o+1.2,.28,l+1.2),u);d.position.y=.14,s.add(d);const f=En("concrete",()=>new xt({color:"#64748b",roughness:.85,metalness:.1})),p=new Ee(new Je(o*.88,.45,l*.88),f);p.position.y=.35,s.add(p);const _=En(r?"timber":"steel",()=>new xt({color:r?"#b45309":"#475569",roughness:.7})),v=Math.max(2.2,Math.min(4.2,e.height)),x=[[-o*.3,-l*.3],[o*.3,-l*.3],[-o*.3,l*.3],[o*.3,l*.3]];for(const[M,y]of x){const m=new Ee(new Je(.45,v,.45),_);m.position.set(M,v/2+.25,y),s.add(m)}const S=En("hazard-mat",()=>new xt({map:Q0(),roughness:.6})),w=new Ee(new Je(o*.95,.42,.26),S);if(w.position.set(0,.45,l*.48),s.add(w),!r){const M=En(`hut:${t}`,()=>new xt({color:"#1e293b",roughness:.5,metalness:.3})),y=new Ee(new Je(o*.55,v*.72,l*.55),M);y.position.y=v*.72/2+.45,s.add(y);const m=En(`glow:${t}`,()=>new xt({color:t,emissive:t,emissiveIntensity:1.4})),D=new Ee(new Je(o*.58,.16,l*.58),m);D.position.y=v*.72+.52,s.add(D)}}function n2(s,e,t){const r=e.width,o=e.depth,l=Math.max(5.5,e.height),u=e.isRecent?.75:.38,d=Ta({accentColor:t,baseColor:"#111827",litRatio:u,rows:Math.max(6,Math.round(l/1.4)),cols:6,key:`s2:${e.districtId}:${e.isRecent}`}),f=Lc({accentColor:t,litRatio:u,rows:Math.max(6,Math.round(l/1.4)),cols:6,key:`s2:${e.districtId}:${e.isRecent}`}),p=En(`s2-body:${e.districtId}:${e.isRecent}`,()=>new xt({map:d,emissiveMap:f,emissive:new nt("#ffffff"),emissiveIntensity:e.isRecent?.95:.45,metalness:.55,roughness:.35})),_=En("podium-dark",()=>new xt({color:"#0f172a",metalness:.6,roughness:.4})),v=new Ee(new Je(r+.7,1.4,o+.7),_);v.position.y=.7,s.add(v);const x=new Ee(new Je(r,l-1.2,o),p);x.position.y=(l-1.2)/2+1.4,s.add(x);const S=En(`glow:${t}`,()=>new xt({color:t,emissive:t,emissiveIntensity:1.5})),w=new Ee(new Je(r+.25,.28,o+.25),S);if(w.position.y=l+.22,s.add(w),e.seed%3===0){const M=En(`heli:${t}`,()=>new xt({map:QT(t),roughness:.5})),y=new Ee(new Je(r*.75,.12,o*.75),M);y.position.y=l+.42,s.add(y)}else{const M=new Ee(new Je(r*.42,.85,o*.42),_);M.position.y=l+.65,s.add(M)}}function i2(s,e,t){const r=e.width,o=e.depth,l=Math.max(12,e.height),u=e.isRecent?.82:.48,d=e.seed%2===0,f=Ta({accentColor:t,baseColor:"#090f1d",litRatio:u,rows:Math.max(12,Math.round(l/1.5)),cols:8,circuitStyle:d,key:`s3:${e.districtId}:${e.isRecent}:${d}`}),p=Lc({accentColor:t,litRatio:u,rows:Math.max(12,Math.round(l/1.5)),cols:8,circuitStyle:d,key:`s3:${e.districtId}:${e.isRecent}:${d}`}),_=En(`s3-glass:${e.districtId}:${e.isRecent}:${d}`,()=>new xt({map:f,emissiveMap:p,emissive:new nt("#ffffff"),emissiveIntensity:e.isRecent?1.15:.6,metalness:.78,roughness:.22})),v=En(`glow:${t}`,()=>new xt({color:t,emissive:t,emissiveIntensity:1.8})),x=l*.7,S=new Ee(new Je(r,x,o),_);S.position.y=x/2,s.add(S);const w=l*.3,M=new Ee(new Je(r*.76,w,o*.76),_);M.position.y=x+w/2,s.add(M);const y=new Ee(new Je(r+.3,.35,o+.3),v);y.position.y=x,s.add(y);const m=new Ee(new Je(.22,l,.22),v);m.position.set(r/2+.05,l/2,o/2+.05),s.add(m);const D=new Ee(new wn(.08,.14,3.8,8),v);D.position.y=l+1.9,s.add(D)}function r2(s,e,t){const r=e.width;e.depth;const o=Math.max(18,e.height),l=Ta({accentColor:t,baseColor:"#050814",litRatio:.88,rows:22,cols:10,circuitStyle:!0,key:`s4:${e.districtId}`}),u=Lc({accentColor:t,litRatio:.88,rows:22,cols:10,circuitStyle:!0,key:`s4:${e.districtId}`}),d=En(`s4-body:${e.districtId}`,()=>new xt({map:l,emissiveMap:u,emissive:new nt("#ffffff"),emissiveIntensity:1.25,metalness:.85,roughness:.18})),f=En(`glow:${t}`,()=>new xt({color:t,emissive:t,emissiveIntensity:2.1})),p=new Ee(new wn(r*.42,r*.62,o,8),d);p.position.y=o/2,s.add(p),[o*.42,o*.74,o*.96].forEach((x,S)=>{const w=r*(.64-S*.08),M=new Ee(new ri(w,.18,8,24),f);M.rotation.x=Math.PI/2,M.position.y=x,s.add(M)});const v=new Ee(new Ea(.45,7.5,8),f);v.position.y=o+3.75,s.add(v)}function s2(s,e,t){const r=Math.max(6,e.height),o=e.stage||1,l=En("landmark-plinth",()=>new xt({color:"#0f172a",metalness:.7,roughness:.3})),u=new Ee(new wn(7.2,8.2,1.4,8),l);u.position.y=.7,s.add(u);const d=En(`glow-strong:${t}`,()=>new xt({color:t,emissive:t,emissiveIntensity:2.2})),f=new Ee(new ri(7.4,.2,8,32),d);if(f.rotation.x=Math.PI/2,f.position.y=1.45,s.add(f),o===1){J0(s,{...e,width:8,depth:8},t,e.points===0);return}const p=Ta({accentColor:t,baseColor:"#050816",litRatio:.9,rows:24,cols:10,circuitStyle:!0,key:`lm:${e.districtId}`}),_=Lc({accentColor:t,litRatio:.9,rows:24,cols:10,circuitStyle:!0,key:`lm:${e.districtId}`}),v=En(`lm-mat:${e.districtId}`,()=>new xt({map:p,emissiveMap:_,emissive:new nt("#ffffff"),emissiveIntensity:1.25,metalness:.85,roughness:.18})),x=o>=4?5:3,S=(r-1.4)/x;for(let y=0;y<x;y++){const m=y/x,D=4.8*(1-m*.45),L=4.8*(1-(m+1/x)*.45),A=new Ee(new wn(L,D,S,8),v);A.position.y=1.4+y*S+S/2,A.rotation.y=y*.28,s.add(A);const N=new Ee(new ri(D+.35,.16,8,24),d);N.rotation.x=Math.PI/2,N.position.y=1.4+y*S,s.add(N)}const w=new Ee(new ri(4.4,.22,10,32),d);w.position.y=r+1.5,w.rotation.x=Math.PI/2.6,s.userData.floatingHalo=w,s.add(w);const M=new Ee(new Ea(.55,9,8),d);M.position.y=r+4.5,s.add(M)}function qd(s="car",e="#38bdf8"){const t=new gi,r=new nt(e),o=new xt({color:"#1e293b",metalness:.72,roughness:.28}),l=new xt({color:r,emissive:r,emissiveIntensity:1.5,metalness:.5,roughness:.2}),u=new xt({color:"#0f172a",metalness:.9,roughness:.1,emissive:"#0ea5e9",emissiveIntensity:.25}),d=new xt({color:"#090d16",roughness:.8}),f=new xt({color:"#ffffff",emissive:"#fef08a",emissiveIntensity:2.2}),p=new xt({color:"#ef4444",emissive:"#ef4444",emissiveIntensity:2});if(s==="walk"){const A=new Ee(new Je(.7,1,.5),o);A.position.y=.5;const N=new Ee(new Je(.95,1.1,.6),o);N.position.y=1.55;const k=new Ee(new Je(.55,.25,.64),l);k.position.y=1.65;const U=new Ee(new Je(.65,.65,.65),o);U.position.y=2.45;const H=new Ee(new Je(.56,.22,.14),l);return H.position.set(0,2.48,-.32),t.add(A,N,k,U,H),t.userData.animType="walk",t}if(s==="bicycle"){const A=new ri(.55,.1,10,24),N=new Ee(A,d);N.rotation.y=Math.PI/2,N.position.set(0,.58,-1);const k=N.clone();k.position.set(0,.58,1);const U=new ri(.38,.04,8,20),H=new Ee(U,l);H.rotation.y=Math.PI/2,H.position.copy(N.position);const P=H.clone();P.position.copy(k.position);const C=new Ee(new Je(.22,.22,2),l);C.position.set(0,.95,0);const O=new Ee(new Je(.65,1.15,.55),o);O.position.set(0,1.7,.15);const Z=new Ee(new Rc(.34,12,12),l);return Z.position.set(0,2.48,.05),t.add(N,k,H,P,C,O,Z),t}if(s==="auto"){const A=new Ee(new Je(1.75,.7,3),o);A.position.y=.65;const N=new Ee(new Je(1.65,1.15,2),l);N.position.set(0,1.55,.35);const k=new Ee(new Je(1.78,.18,2.55),o);k.position.set(0,2.2,.15);const U=new Ee(new Je(1.5,.85,.12),u);U.position.set(0,1.5,-.82);const H=new wn(.38,.38,.26,16);H.rotateZ(Math.PI/2);const P=new Ee(H,d);P.position.set(0,.38,-1.15);const C=new Ee(H,d);C.position.set(-.9,.38,.95);const O=new Ee(H,d);O.position.set(.9,.38,.95);const Z=new Ee(new Je(.42,.22,.1),f);return Z.position.set(0,.72,-1.52),t.add(A,N,k,U,P,C,O,Z),t}if(s==="helicopter"){const A=new Ee(new Je(1.8,1.4,4.2),o);A.position.y=1.3;const N=new Ee(new Je(1.55,.95,1.5),u);N.position.set(0,1.45,-1.9);const k=new Ee(new Je(.4,.45,3.2),o);k.position.set(0,1.55,3.2);const U=new Ee(new Je(1.88,.22,3.9),l);U.position.y=1.25;const H=new Je(.14,.14,3.8),P=new Ee(H,l);P.position.set(-1,.25,-.1);const C=new Ee(H,l);C.position.set(1,.25,-.1);const O=new gi;O.position.set(0,2.25,0);const Z=new Ee(new Je(6.8,.06,.28),l),$=new Ee(new Je(.28,.06,6.8),l);return O.add(Z,$),t.add(A,N,k,U,P,C,O),t.userData.rotor=O,t.userData.canFly=!0,t}if(s==="jet"){const A=new Ee(new Ea(.95,5.8,6),o);A.rotation.x=-Math.PI/2,A.position.y=1.2;const N=new Ee(new Je(6.2,.12,2.1),o);N.position.set(0,1.15,.7);const k=new Ee(new Je(6.4,.18,.45),l);k.position.set(0,1.18,1.4);const U=new Ee(new Je(.85,.55,1.9),u);U.position.set(0,1.65,-.8);const H=new Ee(new Je(.14,1.2,1.2),l);H.position.set(0,1.9,2.2);const P=new Ee(new wn(.45,.25,.7,12),f);return P.rotation.x=Math.PI/2,P.position.set(0,1.2,3),t.add(A,N,k,U,H,P),t.userData.canFly=!0,t}const _=s==="sportscar",v=new Ee(new Je(_?2.2:2,_?.62:.78,_?4.6:4.2),o);v.position.y=.62;const x=new Ee(new Je(_?1.75:1.7,_?.56:.72,_?2.1:2.2),u);x.position.set(0,_?1.14:1.32,.2);const S=new Ee(new Je(_?2.26:2.06,.14,_?4.66:4.24),l);if(S.position.y=.38,_){const A=new Ee(new Je(2.15,.12,.48),l);A.position.set(0,1.25,2.05),t.add(A)}const w=new wn(.4,.4,.3,16);w.rotateZ(Math.PI/2);const M=[[-1.05,.4,-1.35],[1.05,.4,-1.35],[-1.05,.4,1.35],[1.05,.4,1.35]];for(const[A,N,k]of M){const U=new Ee(w,d);U.position.set(A,N,k),t.add(U)}const y=new Ee(new Je(.48,.18,.1),f);y.position.set(-.65,.68,_?-2.32:-2.12);const m=y.clone();m.position.x=.65;const D=new Ee(new Je(.56,.18,.1),p);D.position.set(-.65,.72,_?2.32:2.12);const L=D.clone();return L.position.x=.65,t.add(v,x,S,y,m,D,L),t}class o2{constructor(e,t={}){this.container=e,this.callbacks=t,this.scene=new E1,this.scene.background=new nt("#070b18"),this.scene.fog=new po("#070b18",.0022);const r=e.clientWidth||window.innerWidth,o=e.clientHeight||window.innerHeight;this.camera=new ii(58,r/o,.4,950),this.camera.position.set(0,34,62),this.renderer=new CT({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(r,o),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=d0,this.renderer.toneMapping=Wh,this.renderer.toneMappingExposure=1.15,e.appendChild(this.renderer.domElement),this.composer=new XT(this.renderer),this.composer.addPass(new $T(this.scene,this.camera)),this.bloomPass=new Ao(new $e(r,o),.42,.55,.72),this.composer.addPass(this.bloomPass),this.composer.addPass(new KT),this.orbit=new AT(this.camera,this.renderer.domElement),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.07,this.orbit.maxPolarAngle=Math.PI/2-.04,this.orbit.minDistance=12,this.orbit.maxDistance=420,this.orbit.enabled=!1,this.cameraMode="follow",this.cityGroup=new gi,this.scene.add(this.cityGroup),this.clickableTargets=[],this.buildingMeshes=[],this.animatedHalos=[],this.floatingBanners=[],this.colliders=[],this.districtGateMeshes=new Map,this.remotePlayers=new Map,this.checkpointGroup=new gi,this.scene.add(this.checkpointGroup),this.playerGroup=new gi,this.scene.add(this.playerGroup),this.playerPos=new j(0,0,26),this.playerYaw=0,this.playerSpeed=0,this.currentVehicleId="car",this.currentRankColor="#38bdf8",this.cameraYawOffset=0,this.cameraPitch=.36,this.cameraDist=18,this.keys=new Set,this.isDragging=!1,this.dragMoved=!1,this.lastMouse={x:0,y:0},this.raycaster=new H1,this.pointerNDC=new $e,this.gameMode="city",this.focusedCleared={},this.currentDistrictId=null,this.lockedDistrictId=null,this.raceCheckpoints=[],this.activeCheckpointIdx=0,this.lastTollPopupAt=0,this.lastCheckpointPopupAt=0,this._setupLighting(),this._setupSkyDome(),this._setupGroundAndRoads(),this._setupStreetLights(),this._setupStarfield(),this._bindEvents(),this.clock=new W0,this._raf=null,this._animate()}_setupLighting(){this.ambientLight=new k1("#7dd3fc","#0f172a",.85),this.scene.add(this.ambientLight),this.dirLight=new wg("#e0f2fe",1.75),this.dirLight.position.set(140,210,120),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(2048,2048),this.dirLight.shadow.camera.near=20,this.dirLight.shadow.camera.far=620;const e=240;this.dirLight.shadow.camera.left=-e,this.dirLight.shadow.camera.right=e,this.dirLight.shadow.camera.top=e,this.dirLight.shadow.camera.bottom=-e,this.dirLight.shadow.bias=-5e-4,this.scene.add(this.dirLight);const t=new wg("#a855f7",.55);t.position.set(-140,90,-140),this.scene.add(t)}_setupSkyDome(){this.skyUniforms={uTopColor:{value:new nt("#040818")},uMidColor:{value:new nt("#0d1b3e")},uHorizonColor:{value:new nt("#1a2a52")},uSunDir:{value:new j(.45,.32,-.82).normalize()},uSunColor:{value:new nt("#bae6fd")},uCloudTint:{value:new nt("#38bdf8")},uCloudStrength:{value:.22},uTime:{value:0}};const e=new Nn({uniforms:this.skyUniforms,side:Vn,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uCloudTint;
        uniform float uCloudStrength;
        uniform float uTime;
        varying vec3 vWorldPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, 0.0, 1.0);

          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

          // Sun / Moon disc and atmospheric halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 16.0) * 0.42;
          col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 1.4;

          // Procedural drifting clouds above horizon
          if (dir.y > 0.03) {
            vec2 uv = dir.xz / (dir.y + 0.18) * 1.35 + vec2(uTime * 0.012, uTime * 0.005);
            float c = fbm(uv);
            float cloudMask = smoothstep(0.48, 0.78, c) * smoothstep(0.03, 0.22, dir.y);
            col = mix(col, uCloudTint, cloudMask * uCloudStrength);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new Ee(new Rc(720,32,24),e),this.scene.add(this.skyDome)}_setupStarfield(){const t=new Float32Array(3300);for(let o=0;o<1100;o++){const l=420+Math.random()*200,u=Math.random()*Math.PI*2,d=.08+Math.random()*Math.PI*.4;t[o*3]=l*Math.cos(u)*Math.cos(d),t[o*3+1]=35+l*Math.sin(d),t[o*3+2]=l*Math.sin(u)*Math.cos(d)}const r=new Tn;r.setAttribute("position",new ai(t,3)),this.starMat=new H0({color:"#e0f2fe",size:1.6,transparent:!0,opacity:.78,fog:!1}),this.starfield=new D1(r,this.starMat),this.scene.add(this.starfield)}_setupStreetLights(){const e=[],t=[-cn/2,cn/2,-cn,0,cn],r=[-cn/2,cn/2],o=new Set(t);for(const m of r)for(let L=-182;L<=182;L+=26){let A=!1;for(const N of o)Math.abs(L-N)<13&&(A=!0);A||(e.push({x:m-8.4,z:L,armDirX:1,armDirZ:0}),e.push({x:m+8.4,z:L,armDirX:-1,armDirZ:0}),e.push({x:L,z:m-8.4,armDirX:0,armDirZ:1}),e.push({x:L,z:m+8.4,armDirX:0,armDirZ:-1}))}for(let m=0;m<8;m++){const D=m/8*Math.PI*2+Math.PI/8,L=32;e.push({x:Math.cos(D)*L,z:Math.sin(D)*L,armDirX:-Math.cos(D),armDirZ:-Math.sin(D)})}const l=e.length,u=new wn(.14,.2,6.2,8),d=new xt({color:"#1e293b",metalness:.78,roughness:.3}),f=new Je(1.8,.14,.14),p=new Je(.85,.16,.42);this.streetLampMat=new xt({color:"#fef08a",emissive:"#7dd3fc",emissiveIntensity:2.3});const _=new ef(5.2,16);_.rotateX(-Math.PI/2),this.streetPoolMat=new yo({color:"#38bdf8",transparent:!0,opacity:.16,depthWrite:!1});const v=new nc(u,d,l),x=new nc(f,d,l),S=new nc(p,this.streetLampMat,l),w=new nc(_,this.streetPoolMat,l),M=new en;this.staticPoleColliders=[],e.forEach((m,D)=>{const L=Math.atan2(-m.armDirZ,m.armDirX);M.position.set(m.x,3.1,m.z),M.rotation.set(0,0,0),M.updateMatrix(),v.setMatrixAt(D,M.matrix),M.position.set(m.x+m.armDirX*.85,6.1,m.z+m.armDirZ*.85),M.rotation.set(0,L,0),M.updateMatrix(),x.setMatrixAt(D,M.matrix),M.position.set(m.x+m.armDirX*1.65,5.98,m.z+m.armDirZ*1.65),M.rotation.set(0,L,0),M.updateMatrix(),S.setMatrixAt(D,M.matrix),M.position.set(m.x+m.armDirX*1.65,.08,m.z+m.armDirZ*1.65),M.rotation.set(0,0,0),M.updateMatrix(),w.setMatrixAt(D,M.matrix),this.staticPoleColliders.push({minX:m.x-.35,maxX:m.x+.35,minZ:m.z-.35,maxZ:m.z+.35,height:6.4})}),this.scene.add(v,x,S,w),this.avenueLights=[];const y=[[0,12,0],[-62,10,-62],[62,10,-62],[-62,10,62],[62,10,62]];for(const[m,D,L]of y){const A=new O1("#38bdf8",45,78,1.6);A.position.set(m,D,L),this.scene.add(A),this.avenueLights.push(A)}}_setupGroundAndRoads(){const e=new ms(1100,1100),t=new xt({color:"#090e1c",roughness:.92,metalness:.1}),r=new Ee(e,t);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.scene.add(r);const o=new V1(520,52,"#1e293b","#111827");o.position.y=.02,this.scene.add(o);const l=ZT(),u=new xt({map:l,roughness:.78,metalness:.12}),d=[-cn,0,cn],f=420,p=[-cn/2,cn/2,...d];for(const _ of p){const x=Math.abs(Math.abs(_)-cn/2)<1?15:10,S=new Ee(new ms(x,f),u);S.rotation.x=-Math.PI/2,S.position.set(_,.05,0),S.receiveShadow=!0,this.scene.add(S);const w=new Ee(new ms(f,x),u);w.rotation.x=-Math.PI/2,w.rotation.z=Math.PI/2,w.position.set(0,.06,_),w.receiveShadow=!0,this.scene.add(w)}}loadCity(e){for(this.cityData=e;this.cityGroup.children.length>0;)this.cityGroup.remove(this.cityGroup.children[0]);this.clickableTargets=[],this.buildingMeshes=[],this.animatedHalos=[],this.floatingBanners=[],this.colliders=[...this.staticPoleColliders||[]],this.districtGateMeshes.clear();for(const t of _i){const r=e.districtStats[t.id],o=r.centerX,l=r.centerZ,u=ln*2,d=new xt({color:r.fogged?"#0b101d":"#10182b",roughness:.85,metalness:.15}),f=new Ee(new Je(u,.16,u),d);f.position.set(o,.03,l),f.receiveShadow=!0,this.cityGroup.add(f);const p=new xt({color:t.color,emissive:t.color,emissiveIntensity:r.fogged?.25:1.15}),_=.45,v=new Ee(new Je(u,.22,_),p);v.position.set(o,.16,l-ln);const x=v.clone();x.position.z=l+ln;const S=new Ee(new Je(_,.22,u),p);S.position.set(o-ln,.16,l);const w=S.clone();w.position.x=o+ln,this.cityGroup.add(v,x,S,w);const M=JT(t.shortName,`STAGE ${r.stage} • ${r.points} PTS • ${r.solvedCount} SOLVED`,t.color),y=new yo({map:M}),m=new Ee(new Je(16,4.8,.4),y);m.position.set(o,11.5,l+ln-2);const D=new Ee(new wn(.25,.25,11.5,8),p);D.position.set(o-7,5.75,l+ln-2);const L=D.clone();L.position.x=o+7,this.cityGroup.add(m,D,L),this.colliders.push({minX:o-7-.5,maxX:o-7+.5,minZ:l+ln-2-.5,maxZ:l+ln-2+.5,height:11.5},{minX:o+7-.5,maxX:o+7+.5,minZ:l+ln-2-.5,maxZ:l+ln-2+.5,height:11.5});let A=1,N="MAX STAGE 4";r.points<5?(A=r.points/5,N=`${r.points}/5 PTS TO STAGE 2`):r.points<15?(A=(r.points-5)/10,N=`${r.points}/15 PTS TO STAGE 3`):r.points<60&&(A=(r.points-15)/45,N=`${r.points}/60 PTS TO STAGE 4`);const k=Math.max(.18,A*Math.PI*2),U=new Ee(new ri(9.6,.28,8,40,k),new xt({color:t.glowColor,emissive:t.glowColor,emissiveIntensity:2}));U.rotation.x=Math.PI/2,U.position.set(o,.3,l),this.cityGroup.add(U);const H=n0(t.name,`${r.solvedCount} SOLVED • ${N}`,`STAGE ${r.stage} • ${r.stageName}`,t.glowColor,A),P=new Fh(new Ec({map:H,transparent:!0,depthWrite:!1})),C=Math.max(30,r.landmarkHeight+17);P.position.set(o,C,l),P.scale.set(36,9,1),P.userData.baseY=C,P.userData.phase=t.gridX*1.3+t.gridZ*2.1,this.floatingBanners.push(P),this.cityGroup.add(P);const O=Math.max(4,C-r.landmarkHeight-4.5),Z=new Ee(new wn(.16,.16,O,8),new yo({color:t.glowColor,transparent:!0,opacity:.28}));Z.position.set(o,r.landmarkHeight+O/2+1,l),this.cityGroup.add(Z);const $=[],ae=[{x:o,z:l-ln,rotY:0},{x:o,z:l+ln,rotY:0},{x:o-ln,z:l,rotY:Math.PI/2},{x:o+ln,z:l,rotY:Math.PI/2}],de=new xt({color:"#f43f5e",emissive:"#f43f5e",emissiveIntensity:1.6,transparent:!0,opacity:.42}),oe=new xt({map:Q0(),roughness:.5});for(const le of ae){const V=new gi;V.position.set(le.x,0,le.z),V.rotation.y=le.rotY;const he=new Ee(new Je(13,6.5,.5),de);he.position.y=3.25;const ce=new Ee(new Je(13.4,.65,.8),oe);ce.position.y=6.7,V.add(he,ce),V.visible=!1,this.cityGroup.add(V),$.push(V)}this.districtGateMeshes.set(t.id,$)}this._buildCentralPlaza(e);for(const t of e.buildings){const r=t2(t,this.clickableTargets);r.userData.floatingHalo&&this.animatedHalos.push(r.userData.floatingHalo),this.buildingMeshes.push({data:t,mesh:r}),this.cityGroup.add(r);const o=t.isLandmark?t.stage===1?4.6:7.4:(t.width||6)/2+.35,l=t.isLandmark?o:(t.depth||6)/2+.35;this.colliders.push({minX:t.x-o,maxX:t.x+o,minZ:t.z-l,maxZ:t.z+l,height:t.height+1.5,mesh:r})}this.setVehicle(e.tier.vehicleId,e.tier.rankColor),this._syncGateVisibility()}_buildCentralPlaza(e){var M;const t=new xt({color:"#11192e",roughness:.7,metalness:.25}),r=new Ee(new wn(32,34,.35,32),t);r.position.set(0,.17,0),r.receiveShadow=!0,this.cityGroup.add(r);const o=e.tier.rankColor||"#38bdf8",l=new xt({color:o,emissive:o,emissiveIntensity:1.9}),u=new Ee(new ri(28,.3,8,48),l);u.rotation.x=Math.PI/2,u.position.y=.45,this.cityGroup.add(u);const d=Math.min(58,12+(e.user.rating||800)/70),f=new xt({color:"#0f172a",metalness:.88,roughness:.16}),p=new Ee(new wn(2.6,5.2,d,6),f);p.position.y=d/2+.35,p.castShadow=!0,this.cityGroup.add(p),this.colliders.push({minX:-5.4,maxX:5.4,minZ:-5.4,maxZ:5.4,height:d+1});const _=n0(`@${e.user.handle}'s ${e.tier.cityLevel}`,`CF ${e.user.rating} • ${e.totalSolved} SOLVED • ${e.totalPoints} PTS`,`${e.tier.rankTitle} • CODEVERSE`,o),v=new Fh(new Ec({map:_,transparent:!0,depthWrite:!1})),x=d+14;v.position.set(0,x,0),v.scale.set(34,8.5,1),v.userData.baseY=x,v.userData.phase=0,this.floatingBanners.push(v),this.cityGroup.add(v);const S=new Ee(new ri(6.2,.28,12,36),l);S.position.y=d*.72,S.rotation.x=Math.PI/3,this.animatedHalos.push(S),this.cityGroup.add(S);const w=Math.min(8,Math.max(1,Math.ceil((((M=e.contests)==null?void 0:M.length)||1)/4)));for(let y=0;y<w;y++){const m=y/8*Math.PI*2+Math.PI/8,D=Math.cos(m)*21,L=Math.sin(m)*21,A=new Ee(new wn(3.2,3.8,2.4,16),f);A.position.set(D,1.2,L);const N=new Ee(new ri(3.2,.14,8,24),l);N.rotation.x=Math.PI/2,N.position.set(D,2.45,L),this.cityGroup.add(A,N),this.colliders.push({minX:D-3.8,maxX:D+3.8,minZ:L-3.8,maxZ:L+3.8,height:3})}}setVehicle(e,t=this.currentRankColor){for(this.currentVehicleId=e,this.currentRankColor=t;this.playerGroup.children.length>0;)this.playerGroup.remove(this.playerGroup.children[0]);this.playerMesh=qd(e,t),this.playerGroup.add(this.playerMesh),this.playerMesh.userData.canFly||(this.playerPos.y=0)}setLightingPreset(e){var t,r,o;e==="day"?(this.scene.background=new nt("#7dd3fc"),this.scene.fog=new po("#bae6fd",.0012),this.ambientLight.intensity=1.45,this.dirLight.intensity=2.15,this.bloomPass.strength=.16,this.skyUniforms&&(this.skyUniforms.uTopColor.value.set("#0284c7"),this.skyUniforms.uMidColor.value.set("#38bdf8"),this.skyUniforms.uHorizonColor.value.set("#e0f2fe"),this.skyUniforms.uSunDir.value.set(.42,.52,-.74).normalize(),this.skyUniforms.uSunColor.value.set("#fef9c3"),this.skyUniforms.uCloudTint.value.set("#ffffff"),this.skyUniforms.uCloudStrength.value=.55),this.starMat&&(this.starMat.opacity=0),this.streetLampMat&&(this.streetLampMat.emissiveIntensity=.3),this.streetPoolMat&&(this.streetPoolMat.opacity=0),(t=this.avenueLights)==null||t.forEach(l=>l.intensity=6)):e==="sunset"?(this.scene.background=new nt("#1e1433"),this.scene.fog=new po("#3b1654",.0018),this.ambientLight.intensity=.95,this.dirLight.intensity=1.6,this.bloomPass.strength=.36,this.skyUniforms&&(this.skyUniforms.uTopColor.value.set("#0f0a2a"),this.skyUniforms.uMidColor.value.set("#4c1d95"),this.skyUniforms.uHorizonColor.value.set("#f97316"),this.skyUniforms.uSunDir.value.set(-.6,.14,-.78).normalize(),this.skyUniforms.uSunColor.value.set("#fdba74"),this.skyUniforms.uCloudTint.value.set("#fb7185"),this.skyUniforms.uCloudStrength.value=.38),this.starMat&&(this.starMat.opacity=.35),this.streetLampMat&&(this.streetLampMat.emissiveIntensity=1.8),this.streetPoolMat&&(this.streetPoolMat.opacity=.12),(r=this.avenueLights)==null||r.forEach(l=>l.intensity=32)):(this.scene.background=new nt("#070b18"),this.scene.fog=new po("#0c142c",.0019),this.ambientLight.intensity=.85,this.dirLight.intensity=1.75,this.bloomPass.strength=.42,this.skyUniforms&&(this.skyUniforms.uTopColor.value.set("#040818"),this.skyUniforms.uMidColor.value.set("#0d1b3e"),this.skyUniforms.uHorizonColor.value.set("#1a2a52"),this.skyUniforms.uSunDir.value.set(.45,.32,-.82).normalize(),this.skyUniforms.uSunColor.value.set("#bae6fd"),this.skyUniforms.uCloudTint.value.set("#38bdf8"),this.skyUniforms.uCloudStrength.value=.22),this.starMat&&(this.starMat.opacity=.78),this.streetLampMat&&(this.streetLampMat.emissiveIntensity=2.3),this.streetPoolMat&&(this.streetPoolMat.opacity=.16),(o=this.avenueLights)==null||o.forEach(l=>l.intensity=45))}setCameraMode(e){this.cameraMode=e,this.orbit.enabled=e==="overview",e==="overview"&&(this.orbit.target.set(this.playerPos.x,4,this.playerPos.z),this.camera.position.set(this.playerPos.x+80,95,this.playerPos.z+110),this.orbit.update())}teleportToDistrict(e){var l,u;const t=_i.find(d=>d.id===e);if(!t)return;const r=t.gridX*cn,o=t.gridZ*cn;this.playerPos.set(r,(u=(l=this.playerMesh)==null?void 0:l.userData)!=null&&u.canFly?6:0,o+28),this.playerYaw=0,this.playerSpeed=0,this.cameraMode==="overview"&&this.orbit.target.set(r,6,o)}teleportToCenter(){this.playerPos.set(0,0,26),this.playerYaw=0,this.playerSpeed=0}updateTimeline(e){for(const t of this.buildingMeshes){const r=t.data;r.isLandmark||r.solvedAt&&(t.mesh.visible=r.solvedAt<=e)}}setGameMode(e,t={}){this.gameMode=e,this.focusedCleared=t,this._syncGateVisibility()}updateFocusedCleared(e){this.focusedCleared=e,this._syncGateVisibility()}_syncGateVisibility(){for(const[e,t]of this.districtGateMeshes.entries()){const r=this.focusedCleared[e]||0,o=this.gameMode==="focused"&&r<2&&this.lockedDistrictId===e;for(const l of t)l.visible=o}}setRaceCheckpoints(e=[],t=0){for(this.raceCheckpoints=e,this.activeCheckpointIdx=t;this.checkpointGroup.children.length>0;)this.checkpointGroup.remove(this.checkpointGroup.children[0]);e.forEach((r,o)=>{const l=o===t,u=o<t,d=u?"#10b981":l?"#f59e0b":"#475569",f=new xt({color:d,emissive:d,emissiveIntensity:l?2.4:.9,transparent:!0,opacity:u?.22:l?.72:.25}),p=new Ee(new wn(5.5,5.5,l?90:35,24,1,!0),f);if(p.position.set(r.x,l?45:17.5,r.z),this.checkpointGroup.add(p),l){const _=new Ee(new ri(6.5,.35,10,32),new xt({color:"#fbbf24",emissive:"#fbbf24",emissiveIntensity:2.5}));_.rotation.x=Math.PI/2,_.position.set(r.x,3.2,r.z),this.checkpointGroup.add(_)}})}syncRemotePlayers(e=[],t=null){const r=new Set;for(const o of e){if(o.id===t)continue;r.add(o.id);let l=this.remotePlayers.get(o.id);if(l)o.vehicle&&o.vehicle!==l.vehicle&&(l.group.remove(l.mesh),l.mesh=qd(o.vehicle,o.color||"#38bdf8"),l.group.add(l.mesh),l.vehicle=o.vehicle),l.targetPos.set(o.x||0,o.y||0,o.z||0),l.targetYaw=o.yaw||0;else{const u=new gi,d=qd(o.vehicle||"car",o.color||"#38bdf8"),f=e2(o.handle,o.rating,o.color||"#38bdf8");f.position.set(0,4.6,0),u.add(d,f),u.position.set(o.x||0,o.y||0,o.z||0),this.scene.add(u),l={group:u,mesh:d,vehicle:o.vehicle,targetPos:new j(o.x||0,o.y||0,o.z||0),targetYaw:o.yaw||0},this.remotePlayers.set(o.id,l)}}for(const[o,l]of this.remotePlayers.entries())r.has(o)||(this.scene.remove(l.group),this.remotePlayers.delete(o))}setVirtualKey(e,t){t?this.keys.add(e):this.keys.delete(e)}_bindEvents(){this._onKeyDown=t=>{var r,o,l;if(!["INPUT","TEXTAREA"].includes((r=document.activeElement)==null?void 0:r.tagName)&&(this.keys.add(t.code),t.code==="KeyC")){const u=this.cameraMode==="follow"?"overview":"follow";this.setCameraMode(u),(l=(o=this.callbacks).onCameraModeChange)==null||l.call(o,u)}},this._onKeyUp=t=>{this.keys.delete(t.code)};const e=this.renderer.domElement;this._onPointerDown=t=>{this.isDragging=!0,this.dragMoved=!1,this.lastMouse={x:t.clientX,y:t.clientY}},this._onPointerMove=t=>{if(!this.isDragging)return;const r=t.clientX-this.lastMouse.x,o=t.clientY-this.lastMouse.y;Math.hypot(r,o)>4&&(this.dragMoved=!0),this.lastMouse={x:t.clientX,y:t.clientY},this.cameraMode==="follow"&&(this.cameraYawOffset-=r*.0055,this.cameraPitch=Math.max(.12,Math.min(1.15,this.cameraPitch+o*.0045)))},this._onPointerUp=t=>{this.dragMoved||this._handlePick(t),this.isDragging=!1},this._onWheel=t=>{this.cameraMode==="follow"&&(this.cameraDist=Math.max(8,Math.min(55,this.cameraDist+t.deltaY*.02)))},this._onResize=()=>{if(!this.container)return;const t=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/r,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,r),this.composer.setSize(t,r)},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),e.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._onPointerUp),e.addEventListener("wheel",this._onWheel,{passive:!0}),window.addEventListener("resize",this._onResize)}_handlePick(e){var o,l,u;const t=this.renderer.domElement.getBoundingClientRect();this.pointerNDC.x=(e.clientX-t.left)/t.width*2-1,this.pointerNDC.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointerNDC,this.camera);const r=this.raycaster.intersectObjects(this.clickableTargets,!1);if(r.length>0){const d=(o=r[0].object.userData)==null?void 0:o.building;d&&((u=(l=this.callbacks).onSelectBuilding)==null||u.call(l,d))}}_detectDistrict(e,t){for(const r of _i){const o=r.gridX*cn,l=r.gridZ*cn;if(Math.abs(e-o)<=ln-1&&Math.abs(t-l)<=ln-1)return r.id}return null}_resolveCollisions(e,t,r,o=1.35){let l=e,u=r,d=!1;for(let f=0;f<2;f++)for(const p of this.colliders){if(p.mesh&&!p.mesh.visible||t>=p.height)continue;const _=Math.max(p.minX,Math.min(l,p.maxX)),v=Math.max(p.minZ,Math.min(u,p.maxZ)),x=l-_,S=u-v,w=x*x+S*S;if(w<o*o)if(d=!0,w>1e-4){const M=Math.sqrt(w),y=o-M;l+=x/M*y,u+=S/M*y}else{const M=Math.abs(l-p.minX),y=Math.abs(p.maxX-l),m=Math.abs(u-p.minZ),D=Math.abs(p.maxZ-u),L=Math.min(M,y,m,D);L===M?l=p.minX-o:L===y?l=p.maxX+o:L===m?u=p.minZ-o:u=p.maxZ+o}}return{x:l,z:u,collided:d}}_updatePlayer(e){var M,y,m,D,L,A,N,k,U,H,P,C,O,Z;const t=si.find($=>$.vehicleId===this.currentVehicleId)||si[0],r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?1.45:1,o=t.speed*r,l=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),u=(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0)-(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0);u!==0&&(this.playerYaw+=u*2.25*e);const d=l*o;this.playerSpeed+=(d-this.playerSpeed)*Math.min(1,e*6.5);const f=-Math.sin(this.playerYaw)*this.playerSpeed,p=-Math.cos(this.playerYaw)*this.playerSpeed;let _=Math.max(-210,Math.min(210,this.playerPos.x+f*e)),v=Math.max(-210,Math.min(210,this.playerPos.z+p*e));const x=this.currentVehicleId==="walk"?.85:1.45,S=this._resolveCollisions(_,this.playerPos.y,v,x);if(_=S.x,v=S.z,S.collided&&(this.playerSpeed*=.65),this.gameMode==="focused"&&this.lockedDistrictId&&(this.focusedCleared[this.lockedDistrictId]||0)<2){const ae=_i.find(de=>de.id===this.lockedDistrictId);if(ae){const de=ae.gridX*cn,oe=ae.gridZ*cn,le=ln-2.2;let V=!1;_>de+le?(_=de+le,V=!0):_<de-le&&(_=de-le,V=!0),v>oe+le?(v=oe+le,V=!0):v<oe-le&&(v=oe-le,V=!0),V&&Date.now()-this.lastTollPopupAt>1800&&(this.lastTollPopupAt=Date.now(),(y=(M=this.callbacks).onFocusedBarrierHit)==null||y.call(M,this.lockedDistrictId))}}if(this.playerPos.x=_,this.playerPos.z=v,(D=(m=this.playerMesh)==null?void 0:m.userData)!=null&&D.canFly){const $=this.keys.has("Space")||this.keys.has("KeyE")?1:0,ae=this.keys.has("KeyQ")||this.keys.has("ControlLeft")?1:0,de=($-ae)*26*e;this.playerPos.y=Math.max(.5,Math.min(72,this.playerPos.y+de))}else this.playerPos.y=0;((A=(L=this.playerMesh)==null?void 0:L.userData)==null?void 0:A.animType)==="walk"&&Math.abs(this.playerSpeed)>.5?this.playerMesh.position.y=Math.abs(Math.sin(performance.now()*.014))*.25:this.playerMesh&&(this.playerMesh.position.y=0),(k=(N=this.playerMesh)==null?void 0:N.userData)!=null&&k.rotor&&(this.playerMesh.userData.rotor.rotation.y+=e*22),this.playerGroup.position.copy(this.playerPos),this.playerGroup.rotation.y=this.playerYaw;const w=this._detectDistrict(this.playerPos.x,this.playerPos.z);if(w!==this.currentDistrictId&&(this.currentDistrictId=w,this.gameMode==="focused"&&w&&(this.focusedCleared[w]||0)<2?(this.lockedDistrictId=w,this._syncGateVisibility()):w||(this.lockedDistrictId=null,this._syncGateVisibility()),(H=(U=this.callbacks).onDistrictChange)==null||H.call(U,w)),this.gameMode==="multiplayer"&&this.raceCheckpoints.length>0&&this.activeCheckpointIdx<this.raceCheckpoints.length){const $=this.raceCheckpoints[this.activeCheckpointIdx];Math.hypot(this.playerPos.x-$.x,this.playerPos.z-$.z)<8.5&&Date.now()-this.lastCheckpointPopupAt>2e3&&(this.lastCheckpointPopupAt=Date.now(),(C=(P=this.callbacks).onReachCheckpoint)==null||C.call(P,$))}(Z=(O=this.callbacks).onPlayerMove)==null||Z.call(O,{x:this.playerPos.x,y:this.playerPos.y,z:this.playerPos.z,yaw:this.playerYaw,speed:Math.abs(this.playerSpeed),vehicle:this.currentVehicleId})}_updateCamera(){if(this.cameraMode==="overview"){this.orbit.update();return}const e=this.playerYaw+this.cameraYawOffset,t=Math.cos(this.cameraPitch)*this.cameraDist,r=Math.sin(this.cameraPitch)*this.cameraDist+2.5,o=new j(this.playerPos.x+Math.sin(e)*t,this.playerPos.y+r,this.playerPos.z+Math.cos(e)*t);this.camera.position.lerp(o,.14),this.camera.lookAt(this.playerPos.x,this.playerPos.y+2.2,this.playerPos.z)}_animate(){var r,o;this._raf=requestAnimationFrame(()=>this._animate());const e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.skyUniforms&&(this.skyUniforms.uTime.value=t),this._updatePlayer(e),this._updateCamera();for(const l of this.animatedHalos)l.rotation.z+=e*.55;for(const l of this.floatingBanners)l.position.y=l.userData.baseY+Math.sin(t*1.4+l.userData.phase)*.85;for(const[,l]of this.remotePlayers)l.group.position.lerp(l.targetPos,.22),l.group.rotation.y=l.targetYaw,(o=(r=l.mesh)==null?void 0:r.userData)!=null&&o.rotor&&(l.mesh.userData.rotor.rotation.y+=e*20);this.composer.render()}dispose(){cancelAnimationFrame(this._raf);const e=this.renderer.domElement;window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),e.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),e.removeEventListener("pointerup",this._onPointerUp),e.removeEventListener("wheel",this._onWheel),window.removeEventListener("resize",this._onResize),this.renderer.dispose(),e.parentNode===this.container&&this.container.removeChild(e)}}function a2({building:s,districtStats:e,onClose:t}){var l;if(!s)return null;const r=e==null?void 0:e[s.districtId],o=s.solvedAt?new Date(s.solvedAt*1e3).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"}):null;return E.jsxs("div",{className:"glass-panel hud-interactive",style:{position:"absolute",top:78,right:14,width:320,borderRadius:18,padding:18,display:"flex",flexDirection:"column",gap:12,borderColor:`${s.color||"#38bdf8"}66`},children:[E.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:10},children:[E.jsxs("div",{children:[E.jsx("span",{className:"font-mono",style:{fontSize:"0.7rem",fontWeight:700,color:s.glowColor||s.color,textTransform:"uppercase"},children:s.isLandmark?`District Monument • Stage ${s.stage}`:s.isConstruction?"Construction Site (Attempted)":`${s.districtName} • Tier ${s.archTier}`}),E.jsxs("h3",{className:"font-display",style:{fontSize:"1.1rem",fontWeight:700,marginTop:3},children:[s.contestId?`${s.contestId}${s.index}: `:"",s.name]})]}),E.jsx("button",{className:"btn btn-ghost",style:{padding:6},onClick:t,children:E.jsx(bc,{size:16})})]}),E.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8},children:[E.jsxs("div",{className:"stat-pill",style:{padding:"7px 10px"},children:[E.jsx("span",{className:"label",children:"Height"}),E.jsxs("span",{className:"val font-mono",style:{fontSize:"0.88rem",color:"#38bdf8"},children:[s.height.toFixed(1),"m"]})]}),E.jsxs("div",{className:"stat-pill",style:{padding:"7px 10px"},children:[E.jsx("span",{className:"label",children:"CF Rating"}),E.jsx("span",{className:"val font-mono",style:{fontSize:"0.88rem",color:"#fbbf24"},children:s.rating||"—"})]}),E.jsxs("div",{className:"stat-pill",style:{padding:"7px 10px"},children:[E.jsx("span",{className:"label",children:"District P_j"}),E.jsx("span",{className:"val font-mono",style:{fontSize:"0.88rem",color:"#34d399"},children:(r==null?void 0:r.points)??0})]})]}),s.isLandmark&&r&&E.jsxs("div",{style:{padding:"10px 12px",borderRadius:11,background:"rgba(6, 10, 22, 0.7)",border:"1px solid rgba(148,163,184,0.16)",fontSize:"0.79rem",color:"#cbd5e1",lineHeight:1.5},children:[E.jsxs("div",{className:"font-mono",style:{color:"#7dd3fc"},children:["H_j = min(6 + 3.7√",r.points,", 80) = ",r.landmarkHeight.toFixed(1),"m"]}),E.jsxs("div",{style:{marginTop:4,color:"#94a3b8"},children:["Stage ",r.stage," (",r.stageName,") · ",r.solvedCount," solved problems"]})]}),o&&E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,fontSize:"0.82rem",color:"#94a3b8"},children:[E.jsx(nx,{size:14}),E.jsxs("span",{children:[s.isConstruction?"Last attempted":"Solved",": ",o]})]}),((l=s.tags)==null?void 0:l.length)>0&&E.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:s.tags.map(u=>E.jsxs("span",{className:"font-mono",style:{fontSize:"0.7rem",padding:"3px 8px",borderRadius:999,background:"rgba(30, 41, 59, 0.8)",border:"1px solid rgba(148,163,184,0.2)",color:"#cbd5e1"},children:["#",u]},u))}),s.url&&E.jsxs("a",{href:s.url,target:"_blank",rel:"noreferrer",className:"btn btn-primary",style:{textDecoration:"none",fontSize:"0.84rem",padding:"9px 14px"},children:[E.jsx(wx,{size:15}),"Open on Codeforces"]})]})}function l2(s){return s<5?{nextStage:2,nextName:"Development",target:5,pct:Math.round(s/5*100)}:s<15?{nextStage:3,nextName:"Expansion",target:15,pct:Math.round((s-5)/10*100)}:s<60?{nextStage:4,nextName:"Landmark",target:60,pct:Math.round((s-15)/45*100)}:{nextStage:null,nextName:"Maxed",target:60,pct:100}}function c2({cityData:s,currentDistrictId:e,mode:t,focusedCleared:r,onSelectDistrict:o,onSelectCenter:l,onClose:u}){const{user:d,tier:f,totalSolved:p,totalPoints:_}=s,v=si.findIndex(w=>w.vehicleId===f.vehicleId),x=v>=0&&v<si.length-1?si[v+1]:null,S=[];for(let w=-1;w<=1;w++)for(let M=-1;M<=1;M++)if(M===0&&w===0)S.push({type:"center"});else{const y=_i.find(m=>m.gridX===M&&m.gridZ===w);S.push({type:"district",dist:y})}return E.jsx("div",{className:"modal-overlay",onClick:u,children:E.jsxs("div",{className:"city-map-modal",onClick:w=>w.stopPropagation(),children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[E.jsx("div",{style:{width:42,height:42,borderRadius:12,background:"rgba(56,189,248,0.16)",border:"1px solid rgba(56,189,248,0.4)",display:"flex",alignItems:"center",justifyContent:"center"},children:E.jsx(Vh,{size:22,color:"#38bdf8"})}),E.jsxs("div",{children:[E.jsx("h2",{className:"glitch-title","data-text":"CITY MAP",style:{fontSize:"1.55rem",color:"#f8fafc"},children:"CITY MAP"}),E.jsx("p",{style:{fontSize:"0.8rem",color:"#94a3b8"},children:"Click any district node to fast-travel · Progress updates from your Codeforces solves"})]})]}),E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:8},onClick:u,children:E.jsx(bc,{size:18})})]}),E.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:10},children:[E.jsxs("div",{className:"stat-pill",children:[E.jsx("span",{className:"label",children:"City Level"}),E.jsxs("span",{className:"val",style:{color:f.rankColor},children:[f.cityLevel," (",f.rankTitle,")"]})]}),E.jsxs("div",{className:"stat-pill",children:[E.jsx("span",{className:"label",children:"Total Solved / Points"}),E.jsxs("span",{className:"val font-mono",style:{color:"#38bdf8"},children:[p," problems · ",_," pts"]})]}),E.jsxs("div",{className:"stat-pill",children:[E.jsx("span",{className:"label",children:"Current Ride"}),E.jsx("span",{className:"val",style:{color:"#34d399"},children:f.vehicleName})]}),E.jsxs("div",{className:"stat-pill",children:[E.jsx("span",{className:"label",children:"Next Upgrade"}),E.jsx("span",{className:"val",style:{fontSize:"0.86rem",color:"#fbbf24"},children:x?`${Math.max(1,x.min-d.rating)} CF pts → ${x.vehicleName}`:"Max Grandmaster Tier"})]})]}),E.jsx("div",{className:"map-board",children:E.jsx("div",{className:"map-grid-3x3",children:S.map((w,M)=>{var k;if(w.type==="center"){const U=e===null;return E.jsxs("div",{className:"map-node",style:{borderColor:U?"#38bdf8":"rgba(56,189,248,0.4)",background:"radial-gradient(circle at center, rgba(14,165,233,0.18), rgba(11,17,34,0.92))",boxShadow:U?"0 0 24px rgba(56,189,248,0.3)":void 0,justifyContent:"center",alignItems:"center",textAlign:"center"},onClick:()=>{l(),u()},children:[E.jsx(l0,{size:22,color:"#38bdf8"}),E.jsx("div",{className:"font-cyber",style:{fontSize:"0.92rem",fontWeight:700},children:"CENTRAL PLAZA"}),E.jsxs("span",{style:{fontSize:"0.74rem",color:"#94a3b8"},children:["@",d.handle," • ",((k=s.contests)==null?void 0:k.length)||0," Contests"]}),U&&E.jsx("span",{className:"font-mono",style:{fontSize:"0.68rem",padding:"2px 8px",borderRadius:999,background:"#38bdf8",color:"#040711",fontWeight:700},children:"YOU ARE HERE"})]},"center")}const y=w.dist,m=s.districtStats[y.id],D=l2(m.points),L=e===y.id,A=r[y.id]||0,N=t==="focused"&&L&&A<2;return E.jsxs("div",{className:"map-node",style:{borderColor:L?"#ffffff":`${y.color}66`,boxShadow:L?`0 0 24px ${y.color}55`:void 0},onClick:()=>{o(y.id),u()},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[E.jsx("span",{className:"font-cyber",style:{fontSize:"0.84rem",fontWeight:700,color:y.glowColor},children:y.shortName}),E.jsxs("span",{className:"font-mono",style:{fontSize:"0.66rem",fontWeight:700,padding:"2px 7px",borderRadius:999,background:`${m.stageBadgeColor}24`,color:m.stageBadgeColor},children:["STAGE ",m.stage," • ",m.stageName]})]}),E.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.75rem",color:"#cbd5e1"},children:[E.jsxs("span",{children:[E.jsx("strong",{children:m.solvedCount})," solved"]}),E.jsxs("span",{className:"font-mono",style:{color:"#94a3b8"},children:[m.points," pts · ",m.landmarkHeight.toFixed(0),"m"]})]}),E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[E.jsx("div",{style:{width:"100%",height:7,borderRadius:999,background:"rgba(148,163,184,0.18)",overflow:"hidden"},children:E.jsx("div",{style:{width:`${Math.max(4,D.pct)}%`,height:"100%",background:`linear-gradient(90deg, ${y.color}, ${y.glowColor})`}})}),E.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.68rem",color:"#94a3b8"},children:[E.jsx("span",{children:D.nextStage?`${Math.max(0,D.target-m.points)} pts to Stage ${D.nextStage} (${D.nextName})`:"Max Landmark Stage Reached!"}),L&&E.jsx("span",{style:{color:"#38bdf8",fontWeight:700},children:N?`LOCKED ${A}/2`:"HERE"}),!L&&t==="focused"&&E.jsx("span",{style:{color:A>=2?"#34d399":"#fbbf24"},children:A>=2?"Unlocked":`${A}/2`})]})]})]},y.id)})})})]})})}function u2({roomCode:s,connected:e,players:t,myClientId:r,raceState:o,checkpoints:l,activeCheckpointIdx:u,raceElapsedMs:d,chatMessages:f,onStartRace:p,onStopRace:_,onSendChat:v,onTeleportToCheckpoint:x}){const[S,w]=it.useState(!1),[M,y]=it.useState("");function m(){var N;(N=navigator.clipboard)==null||N.writeText(s),w(!0),setTimeout(()=>w(!1),1600)}function D(N){N.preventDefault(),M.trim()&&(v(M.trim()),y(""))}const L=l==null?void 0:l[u],A=[...t].sort((N,k)=>N.finishedAt&&k.finishedAt?N.finishedAt-k.finishedAt:N.finishedAt?-1:k.finishedAt?1:(k.checkpointIndex||0)-(N.checkpointIndex||0));return E.jsxs("div",{className:"glass-panel hud-interactive",style:{position:"absolute",top:78,right:14,width:315,maxHeight:"calc(100vh - 170px)",overflowY:"auto",borderRadius:16,padding:15,display:"flex",flexDirection:"column",gap:12,borderColor:"rgba(168, 85, 247, 0.45)"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsx(c0,{size:17,color:"#c084fc"}),E.jsxs("span",{className:"font-display",style:{fontWeight:700,fontSize:"0.98rem"},children:["Room ",E.jsx("span",{className:"font-mono",style:{color:"#e9d5ff"},children:s})]})]}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[E.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,fontSize:"0.7rem",padding:"2px 7px",borderRadius:999,background:e?"rgba(16,185,129,0.16)":"rgba(245,158,11,0.16)",color:e?"#34d399":"#fbbf24"},children:[e?E.jsx(cy,{size:11}):E.jsx(ay,{size:11}),e?"Live":"Local"]}),E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:"4px 8px",fontSize:"0.72rem"},onClick:m,children:S?E.jsx(lx,{size:13,color:"#34d399"}):E.jsx(Sx,{size:13})})]})]}),E.jsxs("div",{style:{padding:12,borderRadius:12,background:"rgba(6, 10, 22, 0.72)",border:"1px solid rgba(168,85,247,0.28)",display:"flex",flexDirection:"column",gap:9},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsxs("span",{style:{fontSize:"0.8rem",fontWeight:700,color:"#e9d5ff",display:"flex",alignItems:"center",gap:6},children:[E.jsx(bx,{size:14,color:"#fbbf24"}),"Checkpoint Code Race"]}),o==="active"&&E.jsxs("span",{className:"font-mono",style:{fontSize:"0.78rem",color:"#fbbf24"},children:[(d/1e3).toFixed(1),"s"]})]}),o!=="active"?E.jsxs("button",{type:"button",className:"btn btn-emerald",style:{padding:"8px 12px",fontSize:"0.82rem"},onClick:p,children:[E.jsx(Vx,{size:14}),"Start 5-Checkpoint Code Race"]}):E.jsx(E.Fragment,{children:L?E.jsxs("div",{style:{fontSize:"0.78rem",color:"#cbd5e1",lineHeight:1.45},children:["Next CP (",u+1,"/",l.length,"):"," ",E.jsx("strong",{style:{color:"#fbbf24"},children:L.label}),E.jsxs("div",{style:{marginTop:6,display:"flex",gap:6},children:[E.jsx("button",{type:"button",className:"btn btn-amber",style:{padding:"6px 10px",fontSize:"0.74rem",flex:1},onClick:()=>x(L),children:"Fly / Warp Near CP"}),E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:"6px 10px",fontSize:"0.74rem"},onClick:_,title:"End Race",children:E.jsx(Kx,{size:12})})]})]}):E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",color:"#34d399",fontSize:"0.82rem",fontWeight:700},children:[E.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[E.jsx(ry,{size:15})," Race Completed!"]}),E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:"5px 9px",fontSize:"0.74rem"},onClick:_,children:"Reset"})]})})]}),E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[E.jsxs("span",{style:{fontSize:"0.72rem",textTransform:"uppercase",color:"#94a3b8",letterSpacing:"0.05em"},children:["Players in City (",t.length,")"]}),A.map(N=>E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 10px",borderRadius:10,background:N.id===r?"rgba(56,189,248,0.14)":"rgba(6,10,22,0.55)",border:"1px solid rgba(148,163,184,0.14)",fontSize:"0.8rem"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsx("span",{style:{width:9,height:9,borderRadius:"50%",background:N.color||"#38bdf8"}}),E.jsxs("span",{style:{fontWeight:600},children:[N.handle," ",N.id===r?"(You)":""]})]}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.74rem",color:N.finishedAt?"#34d399":"#94a3b8"},children:o==="active"?N.finishedAt?`${(N.finishedAt/1e3).toFixed(1)}s`:`CP ${N.checkpointIndex||0}/${l.length}`:`${N.rating}`})]},N.id))]}),E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[E.jsxs("span",{style:{fontSize:"0.72rem",textTransform:"uppercase",color:"#94a3b8",letterSpacing:"0.05em",display:"flex",alignItems:"center",gap:5},children:[E.jsx(Ox,{size:12})," Room Chat"]}),E.jsx("div",{style:{maxHeight:96,overflowY:"auto",display:"flex",flexDirection:"column",gap:4,padding:8,borderRadius:10,background:"rgba(4,7,17,0.65)",fontSize:"0.76rem"},children:f.length===0?E.jsxs("span",{style:{color:"#64748b"},children:['Share Room Code "',s,'" in another tab or with friends!']}):f.map((N,k)=>E.jsxs("div",{children:[E.jsxs("strong",{style:{color:N.color||"#38bdf8"},children:[N.handle,":"]})," ",E.jsx("span",{style:{color:"#e2e8f0"},children:N.text})]},k))}),E.jsxs("form",{onSubmit:D,style:{display:"flex",gap:6},children:[E.jsx("input",{type:"text",className:"input-box",placeholder:"Say hi...",value:M,onChange:N=>y(N.target.value),style:{padding:"7px 10px",fontSize:"0.78rem"}}),E.jsx("button",{type:"submit",className:"btn btn-primary",style:{padding:"7px 10px"},children:E.jsx(Wx,{size:13})})]})]})]})}function d2({task:s,districtName:e,districtColor:t="#38bdf8",contextTitle:r,progressLabel:o,onSolved:l,onClose:u}){const[d,f]=it.useState(null),[p,_]=it.useState("idle");if(!s)return null;function v(x){p!=="correct"&&(f(x),x===s.answerIndex?_("correct"):_("wrong"))}return E.jsx("div",{className:"modal-overlay",children:E.jsxs("div",{className:"glass-panel modal-card",style:{borderColor:`${t}66`,boxShadow:"0 24px 60px rgba(0,0,0,0.7)"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12},children:[E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[E.jsx("span",{className:"font-mono",style:{fontSize:"0.72rem",fontWeight:700,padding:"3px 9px",borderRadius:999,background:`${t}22`,color:t,border:`1px solid ${t}55`},children:e}),E.jsxs("span",{className:"font-mono",style:{fontSize:"0.72rem",padding:"3px 9px",borderRadius:999,background:"rgba(148,163,184,0.14)",color:"#cbd5e1"},children:[s.format," • ",s.difficulty]}),o&&E.jsx("span",{className:"font-mono",style:{fontSize:"0.72rem",padding:"3px 9px",borderRadius:999,background:"rgba(245,158,11,0.18)",color:"#fcd34d"},children:o})]}),E.jsx("h3",{className:"font-display",style:{fontSize:"1.3rem",fontWeight:700},children:r||s.title})]}),E.jsx("button",{className:"btn btn-ghost",style:{padding:7},onClick:u,title:"Close",children:E.jsx(bc,{size:18})})]}),E.jsx("p",{style:{color:"#cbd5e1",fontSize:"0.92rem",lineHeight:1.5},children:s.prompt}),E.jsx("pre",{className:"code-block",children:s.code}),E.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.options.map((x,S)=>{const w=d===S;let M="";return w&&p==="correct"?M="correct":w&&p==="wrong"&&(M="wrong"),E.jsxs("button",{type:"button",className:`option-btn font-mono ${M}`,onClick:()=>v(S),disabled:p==="correct",children:[E.jsxs("span",{style:{color:"#64748b",marginRight:10},children:[String.fromCharCode(65+S),"."]}),x]},S)})}),p==="wrong"&&E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",borderRadius:12,background:"rgba(244,63,94,0.14)",border:"1px solid rgba(244,63,94,0.4)",color:"#fda4af",fontSize:"0.85rem"},children:[E.jsx(gx,{size:18,style:{flexShrink:0}}),E.jsx("span",{children:"Not quite! Re-check the loop bounds or logic and try another option."})]}),p==="correct"&&E.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,padding:"12px 14px",borderRadius:12,background:"rgba(16,185,129,0.14)",border:"1px solid rgba(16,185,129,0.45)"},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,color:"#34d399",fontWeight:700},children:[E.jsx(px,{size:19}),E.jsx("span",{children:"Accepted! Toll Cleared."})]}),E.jsx("p",{style:{color:"#d1fae5",fontSize:"0.85rem",lineHeight:1.5},children:s.explanation}),E.jsxs("button",{type:"button",className:"btn btn-emerald",style:{alignSelf:"flex-end"},onClick:()=>l(s),children:[E.jsx(o0,{size:16}),"Continue"]})]})]})})}function h2({cityData:s,mode:e,roomCode:t,onExitMode:r}){const o=it.useRef(null),l=it.useRef(null),u=it.useRef(null),d=it.useRef("local-me"),f=it.useRef(new Set),[p,_]=it.useState("follow"),[v,x]=it.useState("night"),[S,w]=it.useState(null),[M,y]=it.useState(null),[m,D]=it.useState(!1),[L,A]=it.useState(!1),[N,k]=it.useState(s.tier.vehicleId),[U,H]=it.useState(!1),[P,C]=it.useState(s.maxSolvedAt),[O,Z]=it.useState({}),[$,ae]=it.useState(null),[de,oe]=it.useState(""),[le,V]=it.useState(!1),[he,ce]=it.useState("local-me"),[z,ie]=it.useState([{id:"local-me",handle:s.user.handle,rating:s.user.rating,vehicle:s.tier.vehicleId,color:"#38bdf8",checkpointIndex:0,finishedAt:null}]),[Oe,te]=it.useState("idle"),[me,Ce]=it.useState(null),[we,Re]=it.useState(0),[Pe,Qe]=it.useState([]),[Rt,ht]=it.useState(0),[Ut,W]=it.useState([]),Bt=B=>{oe(B),setTimeout(()=>oe(fe=>fe===B?"":fe),3200)};it.useEffect(()=>{if(Oe!=="active"||!me)return;const B=setInterval(()=>{Re(Date.now()-me)},100);return()=>clearInterval(B)},[Oe,me]),it.useEffect(()=>{const B=fe=>{var De;["INPUT","TEXTAREA"].includes((De=document.activeElement)==null?void 0:De.tagName)||fe.code==="KeyM"&&A(_e=>!_e)};return window.addEventListener("keydown",B),()=>window.removeEventListener("keydown",B)},[]),it.useEffect(()=>{if(!o.current)return;const B=new o2(o.current,{onCameraModeChange:fe=>_(fe),onSelectBuilding:fe=>w(fe),onDistrictChange:fe=>y(fe),onFocusedBarrierHit:fe=>{ft(fe)},onReachCheckpoint:fe=>{gt(fe)},onPlayerMove:fe=>{if(u.current&&u.current.readyState===1){const De=performance.now();(!u.current._lastSent||De-u.current._lastSent>60)&&(u.current._lastSent=De,u.current.send(JSON.stringify({type:"state",x:fe.x,y:fe.y,z:fe.z,yaw:fe.yaw,vehicle:fe.vehicle})))}}});return B.loadCity(s),B.setGameMode(e,{}),l.current=B,()=>{B.dispose(),l.current=null}},[s,e]),it.useEffect(()=>{var B;(B=l.current)==null||B.updateFocusedCleared(O)},[O]),it.useEffect(()=>{var B;(B=l.current)==null||B.updateTimeline(P)},[P]),it.useEffect(()=>{var B;(B=l.current)==null||B.setRaceCheckpoints(Pe,Rt)},[Pe,Rt]),it.useEffect(()=>{if(e!=="multiplayer"||!t)return;const fe=`${window.location.protocol==="https:"?"wss":"ws"}://${window.location.host}/ws`;let De;try{De=new WebSocket(fe),u.current=De}catch{return}return De.onopen=()=>{V(!0),De.send(JSON.stringify({type:"join",roomCode:t,handle:s.user.handle,rating:s.user.rating,vehicle:N}))},De.onmessage=_e=>{var Ve;let xe;try{xe=JSON.parse(_e.data)}catch{return}xe.type==="joined"?(d.current=xe.clientId,ce(xe.clientId),ie(xe.players||[]),Qe(xe.checkpoints||[]),te(xe.raceState||"idle"),(Ve=l.current)==null||Ve.syncRemotePlayers(xe.players||[],xe.clientId)):xe.type==="player_joined"?(ie(et=>{var ct;const Ue=[...et.filter(rt=>rt.id!==xe.player.id),xe.player];return(ct=l.current)==null||ct.syncRemotePlayers(Ue,d.current),Ue}),Bt(`${xe.player.handle} joined the room!`)):xe.type==="player_left"?ie(et=>{var ct;const Ue=et.filter(rt=>rt.id!==xe.id);return(ct=l.current)==null||ct.syncRemotePlayers(Ue,d.current),Ue}):xe.type==="player_state"?ie(et=>{var ct;const Ue=et.map(rt=>rt.id===xe.id?{...rt,x:xe.x,y:xe.y,z:xe.z,yaw:xe.yaw,vehicle:xe.vehicle}:rt);return(ct=l.current)==null||ct.syncRemotePlayers(Ue,d.current),Ue}):xe.type==="race_started"?(te("active"),Ce(xe.raceStartAt||Date.now()),Qe(xe.checkpoints||[]),ht(0),ie(xe.players||[]),Bt("Code Race Started! Head to Checkpoint 1!")):xe.type==="race_stopped"?(te("idle"),Qe([]),ht(0)):xe.type==="race_progress"?(ie(xe.players||[]),xe.finishedAt&&Bt(`${xe.handle} finished in ${(xe.finishedAt/1e3).toFixed(1)}s!`)):xe.type==="chat"&&W(et=>[...et.slice(-24),xe])},De.onclose=()=>{V(!1)},()=>{De.close(),u.current=null}},[e,t]);function ft(B){B&&ae(fe=>{if(fe)return fe;const De=Bm(B,f.current);return f.current.add(De.id),{type:"focused",districtId:B,task:De}})}function gt(B){ae(fe=>{if(fe)return fe;const De=Bm(B.districtId,f.current);return f.current.add(De.id),{type:"checkpoint",districtId:B.districtId,checkpointIndex:B.index,checkpointLabel:B.label,task:De}})}function Ze(){var B,fe;if($){if($.type==="focused"){const De=$.districtId,_e=(O[De]||0)+1;Z(Ve=>({...Ve,[De]:_e}));const xe=((B=_i.find(Ve=>Ve.id===De))==null?void 0:B.shortName)||De;_e>=2?Bt(`${xe} UNLOCKED! Exit barriers dropped.`):Bt(`${xe}: ${_e}/2 challenges solved!`)}else if($.type==="checkpoint"){const De=$.checkpointIndex,_e=De+1;ht(_e),((fe=u.current)==null?void 0:fe.readyState)===1?u.current.send(JSON.stringify({type:"checkpoint_cleared",checkpointIndex:De})):ie(xe=>xe.map(Ve=>Ve.id===he?{...Ve,checkpointIndex:_e,finishedAt:_e>=Pe.length&&me?Date.now()-me:Ve.finishedAt}:Ve)),_e>=Pe.length?Bt("FINISH LINE CROSSED! You completed the Code Race!"):Bt(`Checkpoint ${De+1} cleared! Proceed to CP ${_e+1}.`)}ae(null)}}function Lt(){var B;if(((B=u.current)==null?void 0:B.readyState)===1)u.current.send(JSON.stringify({type:"start_race"}));else{const fe=[{index:0,districtId:"dp",x:-124,z:-124,label:"DP Citadel"},{index:1,districtId:"graphs",x:0,z:-124,label:"Graph Nexus"},{index:2,districtId:"greedy",x:124,z:-124,label:"Greedy Spire"},{index:3,districtId:"binary_search",x:124,z:0,label:"Binary Gate"},{index:4,districtId:"implementation",x:124,z:124,label:"Logic Finish"}];te("active"),Ce(Date.now()),Qe(fe),ht(0),ie(De=>De.map(_e=>({..._e,checkpointIndex:0,finishedAt:null}))),Bt("Solo Practice Code Race Started!")}}function Ye(){var B;((B=u.current)==null?void 0:B.readyState)===1?u.current.send(JSON.stringify({type:"stop_race"})):(te("idle"),Qe([]),ht(0))}function I(B){var fe;k(B),(fe=l.current)==null||fe.setVehicle(B,s.tier.rankColor)}const b=it.useMemo(()=>_i.find(B=>B.id===M)||null,[M]),ne=si.findIndex(B=>B.vehicleId===s.tier.vehicleId),ve=U?si:si.slice(0,Math.max(1,ne+1)),ye=M&&O[M]||0,pe=e==="focused"&&b&&ye<2,He=$?_i.find(B=>B.id===$.districtId):null;return E.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",overflow:"hidden"},children:[E.jsx("div",{ref:o,style:{width:"100%",height:"100%"}}),E.jsxs("div",{className:"hud-root",children:[E.jsxs("div",{className:"hud-top",children:[E.jsxs("div",{className:"glass-panel hud-bar hud-interactive",children:[E.jsxs("button",{type:"button",className:"btn btn-ghost",style:{padding:"7px 11px"},onClick:r,children:[E.jsx(s0,{size:15}),"Modes"]}),E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[E.jsxs("span",{className:"font-mono",style:{fontWeight:700,color:s.tier.rankColor,fontSize:"0.92rem"},children:["@",s.user.handle]}),E.jsxs("span",{style:{fontSize:"0.72rem",padding:"2px 8px",borderRadius:999,background:"rgba(148,163,184,0.16)",color:"#cbd5e1"},children:[s.user.rating," · ",s.tier.cityLevel]}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.7rem",fontWeight:700,padding:"3px 9px",borderRadius:999,background:e==="focused"?"rgba(245,158,11,0.2)":e==="multiplayer"?"rgba(168,85,247,0.2)":"rgba(56,189,248,0.2)",color:e==="focused"?"#fcd34d":e==="multiplayer"?"#e9d5ff":"#7dd3fc"},children:e==="focused"?"FOCUSED MODE":e==="multiplayer"?`ROOM ${t}`:"CITY MODE"})]})]}),E.jsxs("div",{className:"glass-panel hud-bar hud-interactive",children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[E.jsx(ox,{size:15,color:"#38bdf8"}),E.jsx("select",{value:N,onChange:B=>I(B.target.value),style:{background:"rgba(6,10,22,0.85)",color:"#f8fafc",border:"1px solid rgba(148,163,184,0.28)",borderRadius:8,padding:"5px 8px",fontSize:"0.8rem",outline:"none"},children:ve.map(B=>E.jsxs("option",{value:B.vehicleId,children:[B.vehicleName," (",B.min,"+)"]},B.vehicleId))}),e==="city"&&E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:"5px 8px",fontSize:"0.72rem"},onClick:()=>H(B=>!B),title:"Preview higher-tier vehicles",children:U?"Rank Only":"Preview All"})]}),E.jsx("div",{style:{display:"flex",gap:4},children:[{id:"night",icon:E.jsx(Bx,{size:14}),title:"Cyber Night"},{id:"sunset",icon:E.jsx(ey,{size:14}),title:"Dusk"},{id:"day",icon:E.jsx(Qx,{size:14}),title:"Daylight"}].map(B=>E.jsx("button",{type:"button",className:"btn btn-ghost",style:{padding:"6px 8px",borderColor:v===B.id?"#38bdf8":void 0,color:v===B.id?"#38bdf8":void 0},onClick:()=>{var fe;x(B.id),(fe=l.current)==null||fe.setLightingPreset(B.id)},title:B.title,children:B.icon},B.id))}),E.jsxs("button",{type:"button",className:"btn btn-primary",style:{padding:"6px 12px",fontSize:"0.78rem"},onClick:()=>A(!0),children:[E.jsx(kx,{size:14}),"City Map [M]"]}),E.jsxs("button",{type:"button",className:"btn btn-ghost",style:{padding:"6px 10px",fontSize:"0.78rem"},onClick:()=>{var fe;const B=p==="follow"?"overview":"follow";_(B),(fe=l.current)==null||fe.setCameraMode(B)},children:[p==="follow"?E.jsx(Tx,{size:14}):E.jsx(rx,{size:14}),p==="follow"?"Follow":"Overview"," [C]"]})]})]}),e!=="focused"&&b&&E.jsxs("div",{className:"glass-panel",style:{position:"absolute",top:76,left:"50%",transform:"translateX(-50%)",padding:"7px 16px",borderRadius:999,borderColor:`${b.color}66`,display:"flex",alignItems:"center",gap:12,fontSize:"0.78rem",zIndex:18},children:[E.jsx("span",{className:"font-cyber",style:{color:b.glowColor,fontWeight:700},children:b.shortName}),E.jsxs("span",{className:"font-mono",style:{color:"#cbd5e1"},children:["Stage ",s.districtStats[b.id].stage," (",s.districtStats[b.id].stageName,") ·"," ",s.districtStats[b.id].solvedCount," solved ·"," ",s.districtStats[b.id].points," pts"]})]}),e==="focused"&&b&&E.jsx("div",{className:"glass-panel hud-interactive",style:{position:"absolute",top:76,left:"50%",transform:"translateX(-50%)",padding:"10px 18px",borderRadius:14,display:"flex",alignItems:"center",gap:14,borderColor:pe?"rgba(245,158,11,0.6)":"rgba(16,185,129,0.6)",zIndex:20},children:pe?E.jsxs(E.Fragment,{children:[E.jsx(a0,{size:18,color:"#fbbf24"}),E.jsxs("div",{style:{fontSize:"0.84rem"},children:[E.jsxs("strong",{children:[b.shortName," Locked"]})," — Solve"," ",E.jsxs("span",{className:"font-mono",style:{color:"#fbbf24",fontWeight:700},children:[ye,"/2"]})," ",b.name," tasks to drop exit barriers"]}),E.jsxs("button",{type:"button",className:"btn btn-amber",style:{padding:"6px 12px",fontSize:"0.8rem"},onClick:()=>ft(b.id),children:[E.jsx(hy,{size:14}),"Solve Problem"]})]}):E.jsxs(E.Fragment,{children:[E.jsx(o0,{size:18,color:"#34d399"}),E.jsxs("span",{style:{fontSize:"0.84rem",color:"#a7f3d0",fontWeight:600},children:[b.shortName," Cleared (2/2) — Exit barriers open!"]})]})}),de&&E.jsx("div",{className:"glass-panel",style:{position:"absolute",top:e==="focused"&&b?132:76,left:"50%",transform:"translateX(-50%)",padding:"9px 18px",borderRadius:999,borderColor:"rgba(56,189,248,0.55)",color:"#e0f2fe",fontSize:"0.84rem",fontWeight:600,zIndex:25},children:de}),E.jsxs("div",{className:"glass-panel hud-left-drawer hud-interactive",style:m?void 0:{width:"auto",padding:"8px 14px",borderRadius:999},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,cursor:"pointer"},onClick:()=>D(B=>!B),children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7},children:[E.jsx(Vh,{size:16,color:"#38bdf8"}),E.jsx("span",{className:"font-display",style:{fontWeight:700,fontSize:"0.86rem"},children:m?"Districts & Weakness Map":b?`Inside: ${b.shortName}`:"Districts & Info"})]}),m?E.jsx(hx,{size:16}):E.jsx(ux,{size:16})]}),m&&E.jsxs(E.Fragment,{children:[E.jsxs("button",{type:"button",className:"btn btn-ghost",style:{padding:"6px 10px",fontSize:"0.76rem",justifyContent:"flex-start"},onClick:()=>{var B;return(B=l.current)==null?void 0:B.teleportToCenter()},children:[E.jsx(l0,{size:13,color:"#38bdf8"}),"Central Civic Plaza"]}),_i.map(B=>{const fe=s.districtStats[B.id],De=M===B.id,_e=O[B.id]||0,xe=e==="focused"&&pe&&!De;return E.jsxs("div",{className:`district-row ${De?"active":""}`,style:{opacity:xe?.55:1},onClick:()=>{var Ve;if(xe){Bt("Solve 2 problems here before leaving this district!"),ft(M);return}(Ve=l.current)==null||Ve.teleportToDistrict(B.id)},children:[E.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[E.jsx("span",{style:{fontWeight:700,fontSize:"0.82rem",color:B.glowColor},children:B.shortName}),E.jsxs("span",{className:"font-mono",style:{fontSize:"0.68rem",padding:"1px 6px",borderRadius:6,background:`${fe.stageBadgeColor}22`,color:fe.stageBadgeColor},children:["S",fe.stage," · ",fe.points,"pt"]})]}),E.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.72rem",color:"#94a3b8"},children:[E.jsxs("span",{children:[fe.solvedCount," solved · H=",fe.landmarkHeight.toFixed(0),"m"]}),e==="focused"?E.jsx("span",{style:{color:_e>=2?"#34d399":"#fbbf24",fontWeight:600},children:_e>=2?"Unlocked":`${_e}/2`}):fe.fogged?E.jsx("span",{style:{color:"#f43f5e"},children:"Unexplored"}):null]})]},B.id)})]})]}),e==="multiplayer"&&E.jsx(u2,{roomCode:t,connected:le,players:z,myClientId:he,raceState:Oe,checkpoints:Pe,activeCheckpointIdx:Rt,raceElapsedMs:we,chatMessages:Ut,onStartRace:Lt,onStopRace:Ye,onSendChat:B=>{var fe;((fe=u.current)==null?void 0:fe.readyState)===1?u.current.send(JSON.stringify({type:"chat",text:B})):W(De=>[...De,{handle:s.user.handle,color:"#38bdf8",text:B}])},onTeleportToCheckpoint:B=>{var fe;(fe=l.current)==null||fe.teleportToDistrict(B.districtId)}}),S&&E.jsx(a2,{building:S,districtStats:s.districtStats,onClose:()=>w(null)}),E.jsxs("div",{className:"hud-bottom-center hud-interactive",children:[e==="city"&&s.totalSolved>0&&E.jsxs("div",{className:"glass-panel",style:{padding:"8px 16px",borderRadius:14,display:"flex",alignItems:"center",gap:12,minWidth:320},children:[E.jsx(vx,{size:15,color:"#38bdf8"}),E.jsx("span",{style:{fontSize:"0.76rem",color:"#cbd5e1",whiteSpace:"nowrap"},children:"Timeline:"}),E.jsx("input",{type:"range",min:s.minSolvedAt,max:s.maxSolvedAt,value:P,onChange:B=>C(Number(B.target.value)),style:{flex:1,accentColor:"#38bdf8",cursor:"pointer"}}),E.jsx("span",{className:"font-mono",style:{fontSize:"0.74rem",color:"#7dd3fc"},children:new Date(P*1e3).toLocaleDateString()})]}),E.jsxs("div",{className:"glass-panel",style:{padding:"6px 14px",borderRadius:999,fontSize:"0.74rem",color:"#94a3b8"},children:[E.jsx("strong",{children:"WASD / Arrows"})," Move · ",E.jsx("strong",{children:"Shift"})," Boost ·"," ",E.jsx("strong",{children:"Space / Q"})," Fly (Heli/Jet) · ",E.jsx("strong",{children:"Drag"})," Look ·"," ",E.jsx("strong",{children:"Click Building"})," Inspect · ",E.jsx("strong",{children:"M"})," Map · ",E.jsx("strong",{children:"C"})," Camera"]})]}),E.jsxs("div",{className:"glass-panel controls-pad hud-interactive",children:[E.jsx("div",{}),E.jsx("button",{type:"button",className:"pad-btn",onPointerDown:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyW",!0)},onPointerUp:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyW",!1)},onPointerLeave:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyW",!1)},children:"▲"}),E.jsx("button",{type:"button",className:"pad-btn",title:"Fly Up",onPointerDown:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("Space",!0)},onPointerUp:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("Space",!1)},onPointerLeave:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("Space",!1)},children:"↑"}),E.jsx("button",{type:"button",className:"pad-btn",onPointerDown:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyA",!0)},onPointerUp:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyA",!1)},onPointerLeave:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyA",!1)},children:"◀"}),E.jsx("button",{type:"button",className:"pad-btn",onPointerDown:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyS",!0)},onPointerUp:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyS",!1)},onPointerLeave:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyS",!1)},children:"▼"}),E.jsx("button",{type:"button",className:"pad-btn",onPointerDown:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyD",!0)},onPointerUp:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyD",!1)},onPointerLeave:()=>{var B;return(B=l.current)==null?void 0:B.setVirtualKey("KeyD",!1)},children:"▶"})]})]}),L&&E.jsx(c2,{cityData:s,currentDistrictId:M,mode:e,focusedCleared:O,onSelectCenter:()=>{var B;return(B=l.current)==null?void 0:B.teleportToCenter()},onSelectDistrict:B=>{var fe;if(e==="focused"&&pe&&B!==M){Bt("Solve 2 problems here before leaving this district!"),ft(M);return}(fe=l.current)==null||fe.teleportToDistrict(B)},onClose:()=>A(!1)}),$&&E.jsx(d2,{task:$.task,districtName:(He==null?void 0:He.name)||$.districtId,districtColor:(He==null?void 0:He.glowColor)||"#38bdf8",contextTitle:$.type==="checkpoint"?`Race Checkpoint ${$.checkpointIndex+1}: ${$.task.title}`:`District Toll: ${$.task.title}`,progressLabel:$.type==="focused"?`Solved ${O[$.districtId]||0}/2 to Unlock Exit`:`Checkpoint ${$.checkpointIndex+1}/${Pe.length}`,onSolved:Ze,onClose:()=>ae(null)})]})}function f2(){const[s,e]=it.useState(null),[t,r]=it.useState(null),[o,l]=it.useState("");async function u(f){const p=await Kv(f);e(p),r(null)}function d(f,p={}){f==="multiplayer"&&l(p.roomCode||"CV2026"),r(f)}return s?t?E.jsx(h2,{cityData:s,mode:t,roomCode:o,onExitMode:()=>r(null)}):E.jsx(gy,{cityData:s,onSelectMode:d,onChangeHandle:()=>{e(null),r(null)}}):E.jsx(py,{onLoginSuccess:u})}Vv.createRoot(document.getElementById("root")).render(E.jsx(Uv.StrictMode,{children:E.jsx(f2,{})}));
