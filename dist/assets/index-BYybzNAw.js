(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var sy={exports:{}},gh={},ay={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lc=Symbol.for("react.element"),I1=Symbol.for("react.portal"),U1=Symbol.for("react.fragment"),O1=Symbol.for("react.strict_mode"),F1=Symbol.for("react.profiler"),k1=Symbol.for("react.provider"),B1=Symbol.for("react.context"),z1=Symbol.for("react.forward_ref"),H1=Symbol.for("react.suspense"),G1=Symbol.for("react.memo"),V1=Symbol.for("react.lazy"),av=Symbol.iterator;function W1(n){return n===null||typeof n!="object"?null:(n=av&&n[av]||n["@@iterator"],typeof n=="function"?n:null)}var oy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ly=Object.assign,uy={};function Ol(n,e,t){this.props=n,this.context=e,this.refs=uy,this.updater=t||oy}Ol.prototype.isReactComponent={};Ol.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ol.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function cy(){}cy.prototype=Ol.prototype;function u_(n,e,t){this.props=n,this.context=e,this.refs=uy,this.updater=t||oy}var c_=u_.prototype=new cy;c_.constructor=u_;ly(c_,Ol.prototype);c_.isPureReactComponent=!0;var ov=Array.isArray,fy=Object.prototype.hasOwnProperty,f_={current:null},dy={key:!0,ref:!0,__self:!0,__source:!0};function hy(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)fy.call(e,i)&&!dy.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Lc,type:n,key:s,ref:a,props:r,_owner:f_.current}}function X1(n,e){return{$$typeof:Lc,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function d_(n){return typeof n=="object"&&n!==null&&n.$$typeof===Lc}function Y1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var lv=/\/+/g;function Bh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Y1(""+n.key):e.toString(36)}function qf(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Lc:case I1:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Bh(a,0):i,ov(r)?(t="",n!=null&&(t=n.replace(lv,"$&/")+"/"),qf(r,e,t,"",function(u){return u})):r!=null&&(d_(r)&&(r=X1(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(lv,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",ov(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Bh(s,o);a+=qf(s,e,t,l,r)}else if(l=W1(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Bh(s,o++),a+=qf(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Gc(n,e,t){if(n==null)return n;var i=[],r=0;return qf(n,i,"","",function(s){return e.call(t,s,r++)}),i}function $1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var fi={current:null},Kf={transition:null},j1={ReactCurrentDispatcher:fi,ReactCurrentBatchConfig:Kf,ReactCurrentOwner:f_};function py(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:Gc,forEach:function(n,e,t){Gc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Gc(n,function(){e++}),e},toArray:function(n){return Gc(n,function(e){return e})||[]},only:function(n){if(!d_(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ht.Component=Ol;ht.Fragment=U1;ht.Profiler=F1;ht.PureComponent=u_;ht.StrictMode=O1;ht.Suspense=H1;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=j1;ht.act=py;ht.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=ly({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=f_.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)fy.call(e,l)&&!dy.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Lc,type:n.type,key:r,ref:s,props:i,_owner:a}};ht.createContext=function(n){return n={$$typeof:B1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:k1,_context:n},n.Consumer=n};ht.createElement=hy;ht.createFactory=function(n){var e=hy.bind(null,n);return e.type=n,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(n){return{$$typeof:z1,render:n}};ht.isValidElement=d_;ht.lazy=function(n){return{$$typeof:V1,_payload:{_status:-1,_result:n},_init:$1}};ht.memo=function(n,e){return{$$typeof:G1,type:n,compare:e===void 0?null:e}};ht.startTransition=function(n){var e=Kf.transition;Kf.transition={};try{n()}finally{Kf.transition=e}};ht.unstable_act=py;ht.useCallback=function(n,e){return fi.current.useCallback(n,e)};ht.useContext=function(n){return fi.current.useContext(n)};ht.useDebugValue=function(){};ht.useDeferredValue=function(n){return fi.current.useDeferredValue(n)};ht.useEffect=function(n,e){return fi.current.useEffect(n,e)};ht.useId=function(){return fi.current.useId()};ht.useImperativeHandle=function(n,e,t){return fi.current.useImperativeHandle(n,e,t)};ht.useInsertionEffect=function(n,e){return fi.current.useInsertionEffect(n,e)};ht.useLayoutEffect=function(n,e){return fi.current.useLayoutEffect(n,e)};ht.useMemo=function(n,e){return fi.current.useMemo(n,e)};ht.useReducer=function(n,e,t){return fi.current.useReducer(n,e,t)};ht.useRef=function(n){return fi.current.useRef(n)};ht.useState=function(n){return fi.current.useState(n)};ht.useSyncExternalStore=function(n,e,t){return fi.current.useSyncExternalStore(n,e,t)};ht.useTransition=function(){return fi.current.useTransition()};ht.version="18.3.1";ay.exports=ht;var We=ay.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q1=We,K1=Symbol.for("react.element"),Z1=Symbol.for("react.fragment"),Q1=Object.prototype.hasOwnProperty,J1=q1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ew={key:!0,ref:!0,__self:!0,__source:!0};function my(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Q1.call(e,i)&&!ew.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:K1,type:n,key:s,ref:a,props:r,_owner:J1.current}}gh.Fragment=Z1;gh.jsx=my;gh.jsxs=my;sy.exports=gh;var D=sy.exports,gy={exports:{}},Qi={},_y={exports:{}},vy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,k){var C=z.length;z.push(k);e:for(;0<C;){var K=C-1>>>1,ce=z[K];if(0<r(ce,k))z[K]=k,z[C]=ce,C=K;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var k=z[0],C=z.pop();if(C!==k){z[0]=C;e:for(var K=0,ce=z.length,Oe=ce>>>1;K<Oe;){var q=2*(K+1)-1,le=z[q],he=q+1,Ee=z[he];if(0>r(le,C))he<ce&&0>r(Ee,le)?(z[K]=Ee,z[he]=C,K=he):(z[K]=le,z[q]=C,K=q);else if(he<ce&&0>r(Ee,C))z[K]=Ee,z[he]=C,K=he;else break e}}return k}function r(z,k){var C=z.sortIndex-k.sortIndex;return C!==0?C:z.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,d=null,f=3,h=!1,g=!1,v=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(z){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=z)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function y(z){if(v=!1,S(z),!g)if(t(l)!==null)g=!0,$(E);else{var k=t(u);k!==null&&F(y,k.startTime-z)}}function E(z,k){g=!1,v&&(v=!1,p(M),M=-1),h=!0;var C=f;try{for(S(k),d=t(l);d!==null&&(!(d.expirationTime>k)||z&&!L());){var K=d.callback;if(typeof K=="function"){d.callback=null,f=d.priorityLevel;var ce=K(d.expirationTime<=k);k=n.unstable_now(),typeof ce=="function"?d.callback=ce:d===t(l)&&i(l),S(k)}else i(l);d=t(l)}if(d!==null)var Oe=!0;else{var q=t(u);q!==null&&F(y,q.startTime-k),Oe=!1}return Oe}finally{d=null,f=C,h=!1}}var T=!1,x=null,M=-1,P=5,R=-1;function L(){return!(n.unstable_now()-R<P)}function U(){if(x!==null){var z=n.unstable_now();R=z;var k=!0;try{k=x(!0,z)}finally{k?X():(T=!1,x=null)}}else T=!1}var X;if(typeof m=="function")X=function(){m(U)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,G=N.port2;N.port1.onmessage=U,X=function(){G.postMessage(null)}}else X=function(){_(U,0)};function $(z){x=z,T||(T=!0,X())}function F(z,k){M=_(function(){z(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){g||h||(g=!0,$(E))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(f){case 1:case 2:case 3:var k=3;break;default:k=f}var C=f;f=k;try{return z()}finally{f=C}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,k){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var C=f;f=z;try{return k()}finally{f=C}},n.unstable_scheduleCallback=function(z,k,C){var K=n.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?K+C:K):C=K,z){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=C+ce,z={id:c++,callback:k,priorityLevel:z,startTime:C,expirationTime:ce,sortIndex:-1},C>K?(z.sortIndex=C,e(u,z),t(l)===null&&z===t(u)&&(v?(p(M),M=-1):v=!0,F(y,C-K))):(z.sortIndex=ce,e(l,z),g||h||(g=!0,$(E))),z},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(z){var k=f;return function(){var C=f;f=k;try{return z.apply(this,arguments)}finally{f=C}}}})(vy);_y.exports=vy;var tw=_y.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nw=We,qi=tw;function ge(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xy=new Set,ju={};function uo(n,e){vl(n,e),vl(n+"Capture",e)}function vl(n,e){for(ju[n]=e,n=0;n<e.length;n++)xy.add(e[n])}var Ss=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),im=Object.prototype.hasOwnProperty,iw=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,uv={},cv={};function rw(n){return im.call(cv,n)?!0:im.call(uv,n)?!1:iw.test(n)?cv[n]=!0:(uv[n]=!0,!1)}function sw(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function aw(n,e,t,i){if(e===null||typeof e>"u"||sw(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function di(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Fn[n]=new di(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Fn[e]=new di(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Fn[n]=new di(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Fn[n]=new di(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Fn[n]=new di(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Fn[n]=new di(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Fn[n]=new di(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Fn[n]=new di(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Fn[n]=new di(n,5,!1,n.toLowerCase(),null,!1,!1)});var h_=/[\-:]([a-z])/g;function p_(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(h_,p_);Fn[e]=new di(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(h_,p_);Fn[e]=new di(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(h_,p_);Fn[e]=new di(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Fn[n]=new di(n,1,!1,n.toLowerCase(),null,!1,!1)});Fn.xlinkHref=new di("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Fn[n]=new di(n,1,!1,n.toLowerCase(),null,!0,!0)});function m_(n,e,t,i){var r=Fn.hasOwnProperty(e)?Fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(aw(e,t,r,i)&&(t=null),i||r===null?rw(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var As=nw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vc=Symbol.for("react.element"),Bo=Symbol.for("react.portal"),zo=Symbol.for("react.fragment"),g_=Symbol.for("react.strict_mode"),rm=Symbol.for("react.profiler"),Sy=Symbol.for("react.provider"),yy=Symbol.for("react.context"),__=Symbol.for("react.forward_ref"),sm=Symbol.for("react.suspense"),am=Symbol.for("react.suspense_list"),v_=Symbol.for("react.memo"),Os=Symbol.for("react.lazy"),My=Symbol.for("react.offscreen"),fv=Symbol.iterator;function jl(n){return n===null||typeof n!="object"?null:(n=fv&&n[fv]||n["@@iterator"],typeof n=="function"?n:null)}var Qt=Object.assign,zh;function hu(n){if(zh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);zh=e&&e[1]||""}return`
`+zh+n}var Hh=!1;function Gh(n,e){if(!n||Hh)return"";Hh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{Hh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?hu(n):""}function ow(n){switch(n.tag){case 5:return hu(n.type);case 16:return hu("Lazy");case 13:return hu("Suspense");case 19:return hu("SuspenseList");case 0:case 2:case 15:return n=Gh(n.type,!1),n;case 11:return n=Gh(n.type.render,!1),n;case 1:return n=Gh(n.type,!0),n;default:return""}}function om(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case zo:return"Fragment";case Bo:return"Portal";case rm:return"Profiler";case g_:return"StrictMode";case sm:return"Suspense";case am:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case yy:return(n.displayName||"Context")+".Consumer";case Sy:return(n._context.displayName||"Context")+".Provider";case __:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case v_:return e=n.displayName||null,e!==null?e:om(n.type)||"Memo";case Os:e=n._payload,n=n._init;try{return om(n(e))}catch{}}return null}function lw(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return om(e);case 8:return e===g_?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function fa(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ey(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uw(n){var e=Ey(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Wc(n){n._valueTracker||(n._valueTracker=uw(n))}function Ty(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ey(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Td(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function lm(n,e){var t=e.checked;return Qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function dv(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=fa(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function wy(n,e){e=e.checked,e!=null&&m_(n,"checked",e,!1)}function um(n,e){wy(n,e);var t=fa(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?cm(n,e.type,t):e.hasOwnProperty("defaultValue")&&cm(n,e.type,fa(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function hv(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function cm(n,e,t){(e!=="number"||Td(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pu=Array.isArray;function tl(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+fa(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function fm(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function pv(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ge(92));if(pu(t)){if(1<t.length)throw Error(ge(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:fa(t)}}function Ay(n,e){var t=fa(e.value),i=fa(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function mv(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Ry(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dm(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Ry(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Xc,Cy=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Xc=Xc||document.createElement("div"),Xc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Xc.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function qu(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ru={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cw=["Webkit","ms","Moz","O"];Object.keys(Ru).forEach(function(n){cw.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ru[e]=Ru[n]})});function by(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ru.hasOwnProperty(n)&&Ru[n]?(""+e).trim():e+"px"}function Py(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=by(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var fw=Qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hm(n,e){if(e){if(fw[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function pm(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mm=null;function x_(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var gm=null,nl=null,il=null;function gv(n){if(n=Uc(n)){if(typeof gm!="function")throw Error(ge(280));var e=n.stateNode;e&&(e=yh(e),gm(n.stateNode,n.type,e))}}function Dy(n){nl?il?il.push(n):il=[n]:nl=n}function Ly(){if(nl){var n=nl,e=il;if(il=nl=null,gv(n),e)for(n=0;n<e.length;n++)gv(e[n])}}function Ny(n,e){return n(e)}function Iy(){}var Vh=!1;function Uy(n,e,t){if(Vh)return n(e,t);Vh=!0;try{return Ny(n,e,t)}finally{Vh=!1,(nl!==null||il!==null)&&(Iy(),Ly())}}function Ku(n,e){var t=n.stateNode;if(t===null)return null;var i=yh(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ge(231,e,typeof t));return t}var _m=!1;if(Ss)try{var ql={};Object.defineProperty(ql,"passive",{get:function(){_m=!0}}),window.addEventListener("test",ql,ql),window.removeEventListener("test",ql,ql)}catch{_m=!1}function dw(n,e,t,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Cu=!1,wd=null,Ad=!1,vm=null,hw={onError:function(n){Cu=!0,wd=n}};function pw(n,e,t,i,r,s,a,o,l){Cu=!1,wd=null,dw.apply(hw,arguments)}function mw(n,e,t,i,r,s,a,o,l){if(pw.apply(this,arguments),Cu){if(Cu){var u=wd;Cu=!1,wd=null}else throw Error(ge(198));Ad||(Ad=!0,vm=u)}}function co(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Oy(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function _v(n){if(co(n)!==n)throw Error(ge(188))}function gw(n){var e=n.alternate;if(!e){if(e=co(n),e===null)throw Error(ge(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return _v(r),n;if(s===i)return _v(r),e;s=s.sibling}throw Error(ge(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(ge(189))}}if(t.alternate!==i)throw Error(ge(190))}if(t.tag!==3)throw Error(ge(188));return t.stateNode.current===t?n:e}function Fy(n){return n=gw(n),n!==null?ky(n):null}function ky(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=ky(n);if(e!==null)return e;n=n.sibling}return null}var By=qi.unstable_scheduleCallback,vv=qi.unstable_cancelCallback,_w=qi.unstable_shouldYield,vw=qi.unstable_requestPaint,sn=qi.unstable_now,xw=qi.unstable_getCurrentPriorityLevel,S_=qi.unstable_ImmediatePriority,zy=qi.unstable_UserBlockingPriority,Rd=qi.unstable_NormalPriority,Sw=qi.unstable_LowPriority,Hy=qi.unstable_IdlePriority,_h=null,$r=null;function yw(n){if($r&&typeof $r.onCommitFiberRoot=="function")try{$r.onCommitFiberRoot(_h,n,void 0,(n.current.flags&128)===128)}catch{}}var Cr=Math.clz32?Math.clz32:Tw,Mw=Math.log,Ew=Math.LN2;function Tw(n){return n>>>=0,n===0?32:31-(Mw(n)/Ew|0)|0}var Yc=64,$c=4194304;function mu(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Cd(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=mu(o):(s&=a,s!==0&&(i=mu(s)))}else a=t&~r,a!==0?i=mu(a):s!==0&&(i=mu(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Cr(e),r=1<<t,i|=n[t],e&=~r;return i}function ww(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Aw(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Cr(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=ww(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function xm(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Gy(){var n=Yc;return Yc<<=1,!(Yc&4194240)&&(Yc=64),n}function Wh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Nc(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Cr(e),n[e]=t}function Rw(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Cr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function y_(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Cr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var bt=0;function Vy(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Wy,M_,Xy,Yy,$y,Sm=!1,jc=[],Zs=null,Qs=null,Js=null,Zu=new Map,Qu=new Map,Bs=[],Cw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xv(n,e){switch(n){case"focusin":case"focusout":Zs=null;break;case"dragenter":case"dragleave":Qs=null;break;case"mouseover":case"mouseout":Js=null;break;case"pointerover":case"pointerout":Zu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qu.delete(e.pointerId)}}function Kl(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Uc(e),e!==null&&M_(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function bw(n,e,t,i,r){switch(e){case"focusin":return Zs=Kl(Zs,n,e,t,i,r),!0;case"dragenter":return Qs=Kl(Qs,n,e,t,i,r),!0;case"mouseover":return Js=Kl(Js,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Zu.set(s,Kl(Zu.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Qu.set(s,Kl(Qu.get(s)||null,n,e,t,i,r)),!0}return!1}function jy(n){var e=Oa(n.target);if(e!==null){var t=co(e);if(t!==null){if(e=t.tag,e===13){if(e=Oy(t),e!==null){n.blockedOn=e,$y(n.priority,function(){Xy(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Zf(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ym(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);mm=i,t.target.dispatchEvent(i),mm=null}else return e=Uc(t),e!==null&&M_(e),n.blockedOn=t,!1;e.shift()}return!0}function Sv(n,e,t){Zf(n)&&t.delete(e)}function Pw(){Sm=!1,Zs!==null&&Zf(Zs)&&(Zs=null),Qs!==null&&Zf(Qs)&&(Qs=null),Js!==null&&Zf(Js)&&(Js=null),Zu.forEach(Sv),Qu.forEach(Sv)}function Zl(n,e){n.blockedOn===e&&(n.blockedOn=null,Sm||(Sm=!0,qi.unstable_scheduleCallback(qi.unstable_NormalPriority,Pw)))}function Ju(n){function e(r){return Zl(r,n)}if(0<jc.length){Zl(jc[0],n);for(var t=1;t<jc.length;t++){var i=jc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Zs!==null&&Zl(Zs,n),Qs!==null&&Zl(Qs,n),Js!==null&&Zl(Js,n),Zu.forEach(e),Qu.forEach(e),t=0;t<Bs.length;t++)i=Bs[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Bs.length&&(t=Bs[0],t.blockedOn===null);)jy(t),t.blockedOn===null&&Bs.shift()}var rl=As.ReactCurrentBatchConfig,bd=!0;function Dw(n,e,t,i){var r=bt,s=rl.transition;rl.transition=null;try{bt=1,E_(n,e,t,i)}finally{bt=r,rl.transition=s}}function Lw(n,e,t,i){var r=bt,s=rl.transition;rl.transition=null;try{bt=4,E_(n,e,t,i)}finally{bt=r,rl.transition=s}}function E_(n,e,t,i){if(bd){var r=ym(n,e,t,i);if(r===null)ep(n,e,i,Pd,t),xv(n,i);else if(bw(r,n,e,t,i))i.stopPropagation();else if(xv(n,i),e&4&&-1<Cw.indexOf(n)){for(;r!==null;){var s=Uc(r);if(s!==null&&Wy(s),s=ym(n,e,t,i),s===null&&ep(n,e,i,Pd,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else ep(n,e,i,null,t)}}var Pd=null;function ym(n,e,t,i){if(Pd=null,n=x_(i),n=Oa(n),n!==null)if(e=co(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Oy(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Pd=n,null}function qy(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xw()){case S_:return 1;case zy:return 4;case Rd:case Sw:return 16;case Hy:return 536870912;default:return 16}default:return 16}}var Gs=null,T_=null,Qf=null;function Ky(){if(Qf)return Qf;var n,e=T_,t=e.length,i,r="value"in Gs?Gs.value:Gs.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Qf=r.slice(n,1<i?1-i:void 0)}function Jf(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function qc(){return!0}function yv(){return!1}function Ji(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?qc:yv,this.isPropagationStopped=yv,this}return Qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=qc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=qc)},persist:function(){},isPersistent:qc}),e}var Fl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},w_=Ji(Fl),Ic=Qt({},Fl,{view:0,detail:0}),Nw=Ji(Ic),Xh,Yh,Ql,vh=Qt({},Ic,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:A_,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ql&&(Ql&&n.type==="mousemove"?(Xh=n.screenX-Ql.screenX,Yh=n.screenY-Ql.screenY):Yh=Xh=0,Ql=n),Xh)},movementY:function(n){return"movementY"in n?n.movementY:Yh}}),Mv=Ji(vh),Iw=Qt({},vh,{dataTransfer:0}),Uw=Ji(Iw),Ow=Qt({},Ic,{relatedTarget:0}),$h=Ji(Ow),Fw=Qt({},Fl,{animationName:0,elapsedTime:0,pseudoElement:0}),kw=Ji(Fw),Bw=Qt({},Fl,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),zw=Ji(Bw),Hw=Qt({},Fl,{data:0}),Ev=Ji(Hw),Gw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ww={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xw(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Ww[n])?!!e[n]:!1}function A_(){return Xw}var Yw=Qt({},Ic,{key:function(n){if(n.key){var e=Gw[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Jf(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Vw[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:A_,charCode:function(n){return n.type==="keypress"?Jf(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Jf(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),$w=Ji(Yw),jw=Qt({},vh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tv=Ji(jw),qw=Qt({},Ic,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:A_}),Kw=Ji(qw),Zw=Qt({},Fl,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qw=Ji(Zw),Jw=Qt({},vh,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),eA=Ji(Jw),tA=[9,13,27,32],R_=Ss&&"CompositionEvent"in window,bu=null;Ss&&"documentMode"in document&&(bu=document.documentMode);var nA=Ss&&"TextEvent"in window&&!bu,Zy=Ss&&(!R_||bu&&8<bu&&11>=bu),wv=" ",Av=!1;function Qy(n,e){switch(n){case"keyup":return tA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jy(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ho=!1;function iA(n,e){switch(n){case"compositionend":return Jy(e);case"keypress":return e.which!==32?null:(Av=!0,wv);case"textInput":return n=e.data,n===wv&&Av?null:n;default:return null}}function rA(n,e){if(Ho)return n==="compositionend"||!R_&&Qy(n,e)?(n=Ky(),Qf=T_=Gs=null,Ho=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zy&&e.locale!=="ko"?null:e.data;default:return null}}var sA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rv(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!sA[n.type]:e==="textarea"}function eM(n,e,t,i){Dy(i),e=Dd(e,"onChange"),0<e.length&&(t=new w_("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Pu=null,ec=null;function aA(n){fM(n,0)}function xh(n){var e=Wo(n);if(Ty(e))return n}function oA(n,e){if(n==="change")return e}var tM=!1;if(Ss){var jh;if(Ss){var qh="oninput"in document;if(!qh){var Cv=document.createElement("div");Cv.setAttribute("oninput","return;"),qh=typeof Cv.oninput=="function"}jh=qh}else jh=!1;tM=jh&&(!document.documentMode||9<document.documentMode)}function bv(){Pu&&(Pu.detachEvent("onpropertychange",nM),ec=Pu=null)}function nM(n){if(n.propertyName==="value"&&xh(ec)){var e=[];eM(e,ec,n,x_(n)),Uy(aA,e)}}function lA(n,e,t){n==="focusin"?(bv(),Pu=e,ec=t,Pu.attachEvent("onpropertychange",nM)):n==="focusout"&&bv()}function uA(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return xh(ec)}function cA(n,e){if(n==="click")return xh(e)}function fA(n,e){if(n==="input"||n==="change")return xh(e)}function dA(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Dr=typeof Object.is=="function"?Object.is:dA;function tc(n,e){if(Dr(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!im.call(e,r)||!Dr(n[r],e[r]))return!1}return!0}function Pv(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Dv(n,e){var t=Pv(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pv(t)}}function iM(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?iM(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function rM(){for(var n=window,e=Td();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Td(n.document)}return e}function C_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function hA(n){var e=rM(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&iM(t.ownerDocument.documentElement,t)){if(i!==null&&C_(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Dv(t,s);var a=Dv(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pA=Ss&&"documentMode"in document&&11>=document.documentMode,Go=null,Mm=null,Du=null,Em=!1;function Lv(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Em||Go==null||Go!==Td(i)||(i=Go,"selectionStart"in i&&C_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Du&&tc(Du,i)||(Du=i,i=Dd(Mm,"onSelect"),0<i.length&&(e=new w_("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Go)))}function Kc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Vo={animationend:Kc("Animation","AnimationEnd"),animationiteration:Kc("Animation","AnimationIteration"),animationstart:Kc("Animation","AnimationStart"),transitionend:Kc("Transition","TransitionEnd")},Kh={},sM={};Ss&&(sM=document.createElement("div").style,"AnimationEvent"in window||(delete Vo.animationend.animation,delete Vo.animationiteration.animation,delete Vo.animationstart.animation),"TransitionEvent"in window||delete Vo.transitionend.transition);function Sh(n){if(Kh[n])return Kh[n];if(!Vo[n])return n;var e=Vo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in sM)return Kh[n]=e[t];return n}var aM=Sh("animationend"),oM=Sh("animationiteration"),lM=Sh("animationstart"),uM=Sh("transitionend"),cM=new Map,Nv="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function xa(n,e){cM.set(n,e),uo(e,[n])}for(var Zh=0;Zh<Nv.length;Zh++){var Qh=Nv[Zh],mA=Qh.toLowerCase(),gA=Qh[0].toUpperCase()+Qh.slice(1);xa(mA,"on"+gA)}xa(aM,"onAnimationEnd");xa(oM,"onAnimationIteration");xa(lM,"onAnimationStart");xa("dblclick","onDoubleClick");xa("focusin","onFocus");xa("focusout","onBlur");xa(uM,"onTransitionEnd");vl("onMouseEnter",["mouseout","mouseover"]);vl("onMouseLeave",["mouseout","mouseover"]);vl("onPointerEnter",["pointerout","pointerover"]);vl("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_A=new Set("cancel close invalid load scroll toggle".split(" ").concat(gu));function Iv(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,mw(i,e,void 0,n),n.currentTarget=null}function fM(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Iv(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Iv(r,o,u),s=l}}}if(Ad)throw n=vm,Ad=!1,vm=null,n}function kt(n,e){var t=e[Cm];t===void 0&&(t=e[Cm]=new Set);var i=n+"__bubble";t.has(i)||(dM(e,n,2,!1),t.add(i))}function Jh(n,e,t){var i=0;e&&(i|=4),dM(t,n,i,e)}var Zc="_reactListening"+Math.random().toString(36).slice(2);function nc(n){if(!n[Zc]){n[Zc]=!0,xy.forEach(function(t){t!=="selectionchange"&&(_A.has(t)||Jh(t,!1,n),Jh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Zc]||(e[Zc]=!0,Jh("selectionchange",!1,e))}}function dM(n,e,t,i){switch(qy(e)){case 1:var r=Dw;break;case 4:r=Lw;break;default:r=E_}t=r.bind(null,e,t,n),r=void 0,!_m||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function ep(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Oa(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Uy(function(){var u=s,c=x_(t),d=[];e:{var f=cM.get(n);if(f!==void 0){var h=w_,g=n;switch(n){case"keypress":if(Jf(t)===0)break e;case"keydown":case"keyup":h=$w;break;case"focusin":g="focus",h=$h;break;case"focusout":g="blur",h=$h;break;case"beforeblur":case"afterblur":h=$h;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Mv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Uw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Kw;break;case aM:case oM:case lM:h=kw;break;case uM:h=Qw;break;case"scroll":h=Nw;break;case"wheel":h=eA;break;case"copy":case"cut":case"paste":h=zw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Tv}var v=(e&4)!==0,_=!v&&n==="scroll",p=v?f!==null?f+"Capture":null:f;v=[];for(var m=u,S;m!==null;){S=m;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,p!==null&&(y=Ku(m,p),y!=null&&v.push(ic(m,y,S)))),_)break;m=m.return}0<v.length&&(f=new h(f,g,null,t,c),d.push({event:f,listeners:v}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",h=n==="mouseout"||n==="pointerout",f&&t!==mm&&(g=t.relatedTarget||t.fromElement)&&(Oa(g)||g[ys]))break e;if((h||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,h?(g=t.relatedTarget||t.toElement,h=u,g=g?Oa(g):null,g!==null&&(_=co(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(h=null,g=u),h!==g)){if(v=Mv,y="onMouseLeave",p="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(v=Tv,y="onPointerLeave",p="onPointerEnter",m="pointer"),_=h==null?f:Wo(h),S=g==null?f:Wo(g),f=new v(y,m+"leave",h,t,c),f.target=_,f.relatedTarget=S,y=null,Oa(c)===u&&(v=new v(p,m+"enter",g,t,c),v.target=S,v.relatedTarget=_,y=v),_=y,h&&g)t:{for(v=h,p=g,m=0,S=v;S;S=go(S))m++;for(S=0,y=p;y;y=go(y))S++;for(;0<m-S;)v=go(v),m--;for(;0<S-m;)p=go(p),S--;for(;m--;){if(v===p||p!==null&&v===p.alternate)break t;v=go(v),p=go(p)}v=null}else v=null;h!==null&&Uv(d,f,h,v,!1),g!==null&&_!==null&&Uv(d,_,g,v,!0)}}e:{if(f=u?Wo(u):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var E=oA;else if(Rv(f))if(tM)E=fA;else{E=uA;var T=lA}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=cA);if(E&&(E=E(n,u))){eM(d,E,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&cm(f,"number",f.value)}switch(T=u?Wo(u):window,n){case"focusin":(Rv(T)||T.contentEditable==="true")&&(Go=T,Mm=u,Du=null);break;case"focusout":Du=Mm=Go=null;break;case"mousedown":Em=!0;break;case"contextmenu":case"mouseup":case"dragend":Em=!1,Lv(d,t,c);break;case"selectionchange":if(pA)break;case"keydown":case"keyup":Lv(d,t,c)}var x;if(R_)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ho?Qy(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(Zy&&t.locale!=="ko"&&(Ho||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ho&&(x=Ky()):(Gs=c,T_="value"in Gs?Gs.value:Gs.textContent,Ho=!0)),T=Dd(u,M),0<T.length&&(M=new Ev(M,n,null,t,c),d.push({event:M,listeners:T}),x?M.data=x:(x=Jy(t),x!==null&&(M.data=x)))),(x=nA?iA(n,t):rA(n,t))&&(u=Dd(u,"onBeforeInput"),0<u.length&&(c=new Ev("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=x))}fM(d,e)})}function ic(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Dd(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ku(n,t),s!=null&&i.unshift(ic(n,s,r)),s=Ku(n,e),s!=null&&i.push(ic(n,s,r))),n=n.return}return i}function go(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Uv(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=Ku(t,s),l!=null&&a.unshift(ic(t,l,o))):r||(l=Ku(t,s),l!=null&&a.push(ic(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var vA=/\r\n?/g,xA=/\u0000|\uFFFD/g;function Ov(n){return(typeof n=="string"?n:""+n).replace(vA,`
`).replace(xA,"")}function Qc(n,e,t){if(e=Ov(e),Ov(n)!==e&&t)throw Error(ge(425))}function Ld(){}var Tm=null,wm=null;function Am(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rm=typeof setTimeout=="function"?setTimeout:void 0,SA=typeof clearTimeout=="function"?clearTimeout:void 0,Fv=typeof Promise=="function"?Promise:void 0,yA=typeof queueMicrotask=="function"?queueMicrotask:typeof Fv<"u"?function(n){return Fv.resolve(null).then(n).catch(MA)}:Rm;function MA(n){setTimeout(function(){throw n})}function tp(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ju(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ju(e)}function ea(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function kv(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var kl=Math.random().toString(36).slice(2),Hr="__reactFiber$"+kl,rc="__reactProps$"+kl,ys="__reactContainer$"+kl,Cm="__reactEvents$"+kl,EA="__reactListeners$"+kl,TA="__reactHandles$"+kl;function Oa(n){var e=n[Hr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ys]||t[Hr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=kv(n);n!==null;){if(t=n[Hr])return t;n=kv(n)}return e}n=t,t=n.parentNode}return null}function Uc(n){return n=n[Hr]||n[ys],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Wo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ge(33))}function yh(n){return n[rc]||null}var bm=[],Xo=-1;function Sa(n){return{current:n}}function Bt(n){0>Xo||(n.current=bm[Xo],bm[Xo]=null,Xo--)}function Ft(n,e){Xo++,bm[Xo]=n.current,n.current=e}var da={},ei=Sa(da),xi=Sa(!1),Za=da;function xl(n,e){var t=n.type.contextTypes;if(!t)return da;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Si(n){return n=n.childContextTypes,n!=null}function Nd(){Bt(xi),Bt(ei)}function Bv(n,e,t){if(ei.current!==da)throw Error(ge(168));Ft(ei,e),Ft(xi,t)}function hM(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,lw(n)||"Unknown",r));return Qt({},t,i)}function Id(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||da,Za=ei.current,Ft(ei,n),Ft(xi,xi.current),!0}function zv(n,e,t){var i=n.stateNode;if(!i)throw Error(ge(169));t?(n=hM(n,e,Za),i.__reactInternalMemoizedMergedChildContext=n,Bt(xi),Bt(ei),Ft(ei,n)):Bt(xi),Ft(xi,t)}var as=null,Mh=!1,np=!1;function pM(n){as===null?as=[n]:as.push(n)}function wA(n){Mh=!0,pM(n)}function ya(){if(!np&&as!==null){np=!0;var n=0,e=bt;try{var t=as;for(bt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}as=null,Mh=!1}catch(r){throw as!==null&&(as=as.slice(n+1)),By(S_,ya),r}finally{bt=e,np=!1}}return null}var Yo=[],$o=0,Ud=null,Od=0,ir=[],rr=0,Qa=null,fs=1,ds="";function Da(n,e){Yo[$o++]=Od,Yo[$o++]=Ud,Ud=n,Od=e}function mM(n,e,t){ir[rr++]=fs,ir[rr++]=ds,ir[rr++]=Qa,Qa=n;var i=fs;n=ds;var r=32-Cr(i)-1;i&=~(1<<r),t+=1;var s=32-Cr(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,fs=1<<32-Cr(e)+r|t<<r|i,ds=s+n}else fs=1<<s|t<<r|i,ds=n}function b_(n){n.return!==null&&(Da(n,1),mM(n,1,0))}function P_(n){for(;n===Ud;)Ud=Yo[--$o],Yo[$o]=null,Od=Yo[--$o],Yo[$o]=null;for(;n===Qa;)Qa=ir[--rr],ir[rr]=null,ds=ir[--rr],ir[rr]=null,fs=ir[--rr],ir[rr]=null}var $i=null,Vi=null,Gt=!1,Tr=null;function gM(n,e){var t=ur(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Hv(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,$i=n,Vi=ea(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,$i=n,Vi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Qa!==null?{id:fs,overflow:ds}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ur(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,$i=n,Vi=null,!0):!1;default:return!1}}function Pm(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Dm(n){if(Gt){var e=Vi;if(e){var t=e;if(!Hv(n,e)){if(Pm(n))throw Error(ge(418));e=ea(t.nextSibling);var i=$i;e&&Hv(n,e)?gM(i,t):(n.flags=n.flags&-4097|2,Gt=!1,$i=n)}}else{if(Pm(n))throw Error(ge(418));n.flags=n.flags&-4097|2,Gt=!1,$i=n}}}function Gv(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$i=n}function Jc(n){if(n!==$i)return!1;if(!Gt)return Gv(n),Gt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Am(n.type,n.memoizedProps)),e&&(e=Vi)){if(Pm(n))throw _M(),Error(ge(418));for(;e;)gM(n,e),e=ea(e.nextSibling)}if(Gv(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ge(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Vi=ea(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Vi=null}}else Vi=$i?ea(n.stateNode.nextSibling):null;return!0}function _M(){for(var n=Vi;n;)n=ea(n.nextSibling)}function Sl(){Vi=$i=null,Gt=!1}function D_(n){Tr===null?Tr=[n]:Tr.push(n)}var AA=As.ReactCurrentBatchConfig;function Jl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ge(309));var i=t.stateNode}if(!i)throw Error(ge(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(ge(284));if(!t._owner)throw Error(ge(290,n))}return n}function ef(n,e){throw n=Object.prototype.toString.call(e),Error(ge(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Vv(n){var e=n._init;return e(n._payload)}function vM(n){function e(p,m){if(n){var S=p.deletions;S===null?(p.deletions=[m],p.flags|=16):S.push(m)}}function t(p,m){if(!n)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=ra(p,m),p.index=0,p.sibling=null,p}function s(p,m,S){return p.index=S,n?(S=p.alternate,S!==null?(S=S.index,S<m?(p.flags|=2,m):S):(p.flags|=2,m)):(p.flags|=1048576,m)}function a(p){return n&&p.alternate===null&&(p.flags|=2),p}function o(p,m,S,y){return m===null||m.tag!==6?(m=up(S,p.mode,y),m.return=p,m):(m=r(m,S),m.return=p,m)}function l(p,m,S,y){var E=S.type;return E===zo?c(p,m,S.props.children,y,S.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Os&&Vv(E)===m.type)?(y=r(m,S.props),y.ref=Jl(p,m,S),y.return=p,y):(y=ad(S.type,S.key,S.props,null,p.mode,y),y.ref=Jl(p,m,S),y.return=p,y)}function u(p,m,S,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=cp(S,p.mode,y),m.return=p,m):(m=r(m,S.children||[]),m.return=p,m)}function c(p,m,S,y,E){return m===null||m.tag!==7?(m=Ga(S,p.mode,y,E),m.return=p,m):(m=r(m,S),m.return=p,m)}function d(p,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=up(""+m,p.mode,S),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Vc:return S=ad(m.type,m.key,m.props,null,p.mode,S),S.ref=Jl(p,null,m),S.return=p,S;case Bo:return m=cp(m,p.mode,S),m.return=p,m;case Os:var y=m._init;return d(p,y(m._payload),S)}if(pu(m)||jl(m))return m=Ga(m,p.mode,S,null),m.return=p,m;ef(p,m)}return null}function f(p,m,S,y){var E=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return E!==null?null:o(p,m,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Vc:return S.key===E?l(p,m,S,y):null;case Bo:return S.key===E?u(p,m,S,y):null;case Os:return E=S._init,f(p,m,E(S._payload),y)}if(pu(S)||jl(S))return E!==null?null:c(p,m,S,y,null);ef(p,S)}return null}function h(p,m,S,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(S)||null,o(m,p,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Vc:return p=p.get(y.key===null?S:y.key)||null,l(m,p,y,E);case Bo:return p=p.get(y.key===null?S:y.key)||null,u(m,p,y,E);case Os:var T=y._init;return h(p,m,S,T(y._payload),E)}if(pu(y)||jl(y))return p=p.get(S)||null,c(m,p,y,E,null);ef(m,y)}return null}function g(p,m,S,y){for(var E=null,T=null,x=m,M=m=0,P=null;x!==null&&M<S.length;M++){x.index>M?(P=x,x=null):P=x.sibling;var R=f(p,x,S[M],y);if(R===null){x===null&&(x=P);break}n&&x&&R.alternate===null&&e(p,x),m=s(R,m,M),T===null?E=R:T.sibling=R,T=R,x=P}if(M===S.length)return t(p,x),Gt&&Da(p,M),E;if(x===null){for(;M<S.length;M++)x=d(p,S[M],y),x!==null&&(m=s(x,m,M),T===null?E=x:T.sibling=x,T=x);return Gt&&Da(p,M),E}for(x=i(p,x);M<S.length;M++)P=h(x,p,M,S[M],y),P!==null&&(n&&P.alternate!==null&&x.delete(P.key===null?M:P.key),m=s(P,m,M),T===null?E=P:T.sibling=P,T=P);return n&&x.forEach(function(L){return e(p,L)}),Gt&&Da(p,M),E}function v(p,m,S,y){var E=jl(S);if(typeof E!="function")throw Error(ge(150));if(S=E.call(S),S==null)throw Error(ge(151));for(var T=E=null,x=m,M=m=0,P=null,R=S.next();x!==null&&!R.done;M++,R=S.next()){x.index>M?(P=x,x=null):P=x.sibling;var L=f(p,x,R.value,y);if(L===null){x===null&&(x=P);break}n&&x&&L.alternate===null&&e(p,x),m=s(L,m,M),T===null?E=L:T.sibling=L,T=L,x=P}if(R.done)return t(p,x),Gt&&Da(p,M),E;if(x===null){for(;!R.done;M++,R=S.next())R=d(p,R.value,y),R!==null&&(m=s(R,m,M),T===null?E=R:T.sibling=R,T=R);return Gt&&Da(p,M),E}for(x=i(p,x);!R.done;M++,R=S.next())R=h(x,p,M,R.value,y),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?M:R.key),m=s(R,m,M),T===null?E=R:T.sibling=R,T=R);return n&&x.forEach(function(U){return e(p,U)}),Gt&&Da(p,M),E}function _(p,m,S,y){if(typeof S=="object"&&S!==null&&S.type===zo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Vc:e:{for(var E=S.key,T=m;T!==null;){if(T.key===E){if(E=S.type,E===zo){if(T.tag===7){t(p,T.sibling),m=r(T,S.props.children),m.return=p,p=m;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Os&&Vv(E)===T.type){t(p,T.sibling),m=r(T,S.props),m.ref=Jl(p,T,S),m.return=p,p=m;break e}t(p,T);break}else e(p,T);T=T.sibling}S.type===zo?(m=Ga(S.props.children,p.mode,y,S.key),m.return=p,p=m):(y=ad(S.type,S.key,S.props,null,p.mode,y),y.ref=Jl(p,m,S),y.return=p,p=y)}return a(p);case Bo:e:{for(T=S.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){t(p,m.sibling),m=r(m,S.children||[]),m.return=p,p=m;break e}else{t(p,m);break}else e(p,m);m=m.sibling}m=cp(S,p.mode,y),m.return=p,p=m}return a(p);case Os:return T=S._init,_(p,m,T(S._payload),y)}if(pu(S))return g(p,m,S,y);if(jl(S))return v(p,m,S,y);ef(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(t(p,m.sibling),m=r(m,S),m.return=p,p=m):(t(p,m),m=up(S,p.mode,y),m.return=p,p=m),a(p)):t(p,m)}return _}var yl=vM(!0),xM=vM(!1),Fd=Sa(null),kd=null,jo=null,L_=null;function N_(){L_=jo=kd=null}function I_(n){var e=Fd.current;Bt(Fd),n._currentValue=e}function Lm(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function sl(n,e){kd=n,L_=jo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(_i=!0),n.firstContext=null)}function pr(n){var e=n._currentValue;if(L_!==n)if(n={context:n,memoizedValue:e,next:null},jo===null){if(kd===null)throw Error(ge(308));jo=n,kd.dependencies={lanes:0,firstContext:n}}else jo=jo.next=n;return e}var Fa=null;function U_(n){Fa===null?Fa=[n]:Fa.push(n)}function SM(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,U_(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ms(n,i)}function Ms(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Fs=!1;function O_(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yM(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ms(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function ta(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ms(n,t)}return r=i.interleaved,r===null?(e.next=e,U_(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ms(n,t)}function ed(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,y_(n,t)}}function Wv(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Bd(n,e,t,i){var r=n.updateQueue;Fs=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=n.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,c=u=l=null,o=s;do{var f=o.lane,h=o.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,v=o;switch(f=e,h=t,v.tag){case 1:if(g=v.payload,typeof g=="function"){d=g.call(h,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=v.payload,f=typeof g=="function"?g.call(h,d,f):g,f==null)break e;d=Qt({},d,f);break e;case 2:Fs=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=h,l=d):c=c.next=h,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);eo|=a,n.lanes=a,n.memoizedState=d}}function Xv(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var Oc={},jr=Sa(Oc),sc=Sa(Oc),ac=Sa(Oc);function ka(n){if(n===Oc)throw Error(ge(174));return n}function F_(n,e){switch(Ft(ac,e),Ft(sc,n),Ft(jr,Oc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:dm(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=dm(e,n)}Bt(jr),Ft(jr,e)}function Ml(){Bt(jr),Bt(sc),Bt(ac)}function MM(n){ka(ac.current);var e=ka(jr.current),t=dm(e,n.type);e!==t&&(Ft(sc,n),Ft(jr,t))}function k_(n){sc.current===n&&(Bt(jr),Bt(sc))}var Yt=Sa(0);function zd(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ip=[];function B_(){for(var n=0;n<ip.length;n++)ip[n]._workInProgressVersionPrimary=null;ip.length=0}var td=As.ReactCurrentDispatcher,rp=As.ReactCurrentBatchConfig,Ja=0,Kt=null,xn=null,Cn=null,Hd=!1,Lu=!1,oc=0,RA=0;function Hn(){throw Error(ge(321))}function z_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Dr(n[t],e[t]))return!1;return!0}function H_(n,e,t,i,r,s){if(Ja=s,Kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,td.current=n===null||n.memoizedState===null?DA:LA,n=t(i,r),Lu){s=0;do{if(Lu=!1,oc=0,25<=s)throw Error(ge(301));s+=1,Cn=xn=null,e.updateQueue=null,td.current=NA,n=t(i,r)}while(Lu)}if(td.current=Gd,e=xn!==null&&xn.next!==null,Ja=0,Cn=xn=Kt=null,Hd=!1,e)throw Error(ge(300));return n}function G_(){var n=oc!==0;return oc=0,n}function Fr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?Kt.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function mr(){if(xn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var e=Cn===null?Kt.memoizedState:Cn.next;if(e!==null)Cn=e,xn=n;else{if(n===null)throw Error(ge(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},Cn===null?Kt.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function lc(n,e){return typeof e=="function"?e(n):e}function sp(n){var e=mr(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=xn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((Ja&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Kt.lanes|=c,eo|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Dr(i,e.memoizedState)||(_i=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Kt.lanes|=s,eo|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ap(n){var e=mr(),t=e.queue;if(t===null)throw Error(ge(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Dr(s,e.memoizedState)||(_i=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function EM(){}function TM(n,e){var t=Kt,i=mr(),r=e(),s=!Dr(i.memoizedState,r);if(s&&(i.memoizedState=r,_i=!0),i=i.queue,V_(RM.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Cn!==null&&Cn.memoizedState.tag&1){if(t.flags|=2048,uc(9,AM.bind(null,t,i,r,e),void 0,null),bn===null)throw Error(ge(349));Ja&30||wM(t,e,r)}return r}function wM(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function AM(n,e,t,i){e.value=t,e.getSnapshot=i,CM(e)&&bM(n)}function RM(n,e,t){return t(function(){CM(e)&&bM(n)})}function CM(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Dr(n,t)}catch{return!0}}function bM(n){var e=Ms(n,1);e!==null&&br(e,n,1,-1)}function Yv(n){var e=Fr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:lc,lastRenderedState:n},e.queue=n,n=n.dispatch=PA.bind(null,Kt,n),[e.memoizedState,n]}function uc(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Kt.updateQueue,e===null?(e={lastEffect:null,stores:null},Kt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function PM(){return mr().memoizedState}function nd(n,e,t,i){var r=Fr();Kt.flags|=n,r.memoizedState=uc(1|e,t,void 0,i===void 0?null:i)}function Eh(n,e,t,i){var r=mr();i=i===void 0?null:i;var s=void 0;if(xn!==null){var a=xn.memoizedState;if(s=a.destroy,i!==null&&z_(i,a.deps)){r.memoizedState=uc(e,t,s,i);return}}Kt.flags|=n,r.memoizedState=uc(1|e,t,s,i)}function $v(n,e){return nd(8390656,8,n,e)}function V_(n,e){return Eh(2048,8,n,e)}function DM(n,e){return Eh(4,2,n,e)}function LM(n,e){return Eh(4,4,n,e)}function NM(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function IM(n,e,t){return t=t!=null?t.concat([n]):null,Eh(4,4,NM.bind(null,e,n),t)}function W_(){}function UM(n,e){var t=mr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&z_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function OM(n,e){var t=mr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&z_(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function FM(n,e,t){return Ja&21?(Dr(t,e)||(t=Gy(),Kt.lanes|=t,eo|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,_i=!0),n.memoizedState=t)}function CA(n,e){var t=bt;bt=t!==0&&4>t?t:4,n(!0);var i=rp.transition;rp.transition={};try{n(!1),e()}finally{bt=t,rp.transition=i}}function kM(){return mr().memoizedState}function bA(n,e,t){var i=ia(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},BM(n))zM(e,t);else if(t=SM(n,e,t,i),t!==null){var r=ci();br(t,n,i,r),HM(t,e,i)}}function PA(n,e,t){var i=ia(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(BM(n))zM(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Dr(o,a)){var l=e.interleaved;l===null?(r.next=r,U_(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=SM(n,e,r,i),t!==null&&(r=ci(),br(t,n,i,r),HM(t,e,i))}}function BM(n){var e=n.alternate;return n===Kt||e!==null&&e===Kt}function zM(n,e){Lu=Hd=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function HM(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,y_(n,t)}}var Gd={readContext:pr,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},DA={readContext:pr,useCallback:function(n,e){return Fr().memoizedState=[n,e===void 0?null:e],n},useContext:pr,useEffect:$v,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,nd(4194308,4,NM.bind(null,e,n),t)},useLayoutEffect:function(n,e){return nd(4194308,4,n,e)},useInsertionEffect:function(n,e){return nd(4,2,n,e)},useMemo:function(n,e){var t=Fr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Fr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=bA.bind(null,Kt,n),[i.memoizedState,n]},useRef:function(n){var e=Fr();return n={current:n},e.memoizedState=n},useState:Yv,useDebugValue:W_,useDeferredValue:function(n){return Fr().memoizedState=n},useTransition:function(){var n=Yv(!1),e=n[0];return n=CA.bind(null,n[1]),Fr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Kt,r=Fr();if(Gt){if(t===void 0)throw Error(ge(407));t=t()}else{if(t=e(),bn===null)throw Error(ge(349));Ja&30||wM(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,$v(RM.bind(null,i,s,n),[n]),i.flags|=2048,uc(9,AM.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Fr(),e=bn.identifierPrefix;if(Gt){var t=ds,i=fs;t=(i&~(1<<32-Cr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=oc++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=RA++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},LA={readContext:pr,useCallback:UM,useContext:pr,useEffect:V_,useImperativeHandle:IM,useInsertionEffect:DM,useLayoutEffect:LM,useMemo:OM,useReducer:sp,useRef:PM,useState:function(){return sp(lc)},useDebugValue:W_,useDeferredValue:function(n){var e=mr();return FM(e,xn.memoizedState,n)},useTransition:function(){var n=sp(lc)[0],e=mr().memoizedState;return[n,e]},useMutableSource:EM,useSyncExternalStore:TM,useId:kM,unstable_isNewReconciler:!1},NA={readContext:pr,useCallback:UM,useContext:pr,useEffect:V_,useImperativeHandle:IM,useInsertionEffect:DM,useLayoutEffect:LM,useMemo:OM,useReducer:ap,useRef:PM,useState:function(){return ap(lc)},useDebugValue:W_,useDeferredValue:function(n){var e=mr();return xn===null?e.memoizedState=n:FM(e,xn.memoizedState,n)},useTransition:function(){var n=ap(lc)[0],e=mr().memoizedState;return[n,e]},useMutableSource:EM,useSyncExternalStore:TM,useId:kM,unstable_isNewReconciler:!1};function Mr(n,e){if(n&&n.defaultProps){e=Qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Nm(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Th={isMounted:function(n){return(n=n._reactInternals)?co(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ci(),r=ia(n),s=ms(i,r);s.payload=e,t!=null&&(s.callback=t),e=ta(n,s,r),e!==null&&(br(e,n,r,i),ed(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ci(),r=ia(n),s=ms(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=ta(n,s,r),e!==null&&(br(e,n,r,i),ed(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ci(),i=ia(n),r=ms(t,i);r.tag=2,e!=null&&(r.callback=e),e=ta(n,r,i),e!==null&&(br(e,n,i,t),ed(e,n,i))}};function jv(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!tc(t,i)||!tc(r,s):!0}function GM(n,e,t){var i=!1,r=da,s=e.contextType;return typeof s=="object"&&s!==null?s=pr(s):(r=Si(e)?Za:ei.current,i=e.contextTypes,s=(i=i!=null)?xl(n,r):da),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Th,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function qv(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Th.enqueueReplaceState(e,e.state,null)}function Im(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},O_(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pr(s):(s=Si(e)?Za:ei.current,r.context=xl(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nm(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Th.enqueueReplaceState(r,r.state,null),Bd(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function El(n,e){try{var t="",i=e;do t+=ow(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function op(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Um(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var IA=typeof WeakMap=="function"?WeakMap:Map;function VM(n,e,t){t=ms(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Wd||(Wd=!0,Xm=i),Um(n,e)},t}function WM(n,e,t){t=ms(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Um(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Um(n,e),typeof i!="function"&&(na===null?na=new Set([this]):na.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function Kv(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new IA;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=jA.bind(null,n,e,t),e.then(n,n))}function Zv(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Qv(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ms(-1,1),e.tag=2,ta(t,e,1))),t.lanes|=1),n)}var UA=As.ReactCurrentOwner,_i=!1;function ai(n,e,t,i){e.child=n===null?xM(e,null,t,i):yl(e,n.child,t,i)}function Jv(n,e,t,i,r){t=t.render;var s=e.ref;return sl(e,r),i=H_(n,e,t,i,s,r),t=G_(),n!==null&&!_i?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Es(n,e,r)):(Gt&&t&&b_(e),e.flags|=1,ai(n,e,i,r),e.child)}function ex(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Q_(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,XM(n,e,s,i,r)):(n=ad(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:tc,t(a,i)&&n.ref===e.ref)return Es(n,e,r)}return e.flags|=1,n=ra(s,i),n.ref=e.ref,n.return=e,e.child=n}function XM(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(tc(s,i)&&n.ref===e.ref)if(_i=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(_i=!0);else return e.lanes=n.lanes,Es(n,e,r)}return Om(n,e,t,i,r)}function YM(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(Ko,Oi),Oi|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ft(Ko,Oi),Oi|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ft(Ko,Oi),Oi|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ft(Ko,Oi),Oi|=i;return ai(n,e,r,t),e.child}function $M(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Om(n,e,t,i,r){var s=Si(t)?Za:ei.current;return s=xl(e,s),sl(e,r),t=H_(n,e,t,i,s,r),i=G_(),n!==null&&!_i?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Es(n,e,r)):(Gt&&i&&b_(e),e.flags|=1,ai(n,e,t,r),e.child)}function tx(n,e,t,i,r){if(Si(t)){var s=!0;Id(e)}else s=!1;if(sl(e,r),e.stateNode===null)id(n,e),GM(e,t,i),Im(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=t.contextType;typeof u=="object"&&u!==null?u=pr(u):(u=Si(t)?Za:ei.current,u=xl(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&qv(e,a,i,u),Fs=!1;var f=e.memoizedState;a.state=f,Bd(e,i,a,r),l=e.memoizedState,o!==i||f!==l||xi.current||Fs?(typeof c=="function"&&(Nm(e,t,c,i),l=e.memoizedState),(o=Fs||jv(e,t,o,i,f,l,u))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,yM(n,e),o=e.memoizedProps,u=e.type===e.elementType?o:Mr(e.type,o),a.props=u,d=e.pendingProps,f=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=pr(l):(l=Si(t)?Za:ei.current,l=xl(e,l));var h=t.getDerivedStateFromProps;(c=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||f!==l)&&qv(e,a,i,l),Fs=!1,f=e.memoizedState,a.state=f,Bd(e,i,a,r);var g=e.memoizedState;o!==d||f!==g||xi.current||Fs?(typeof h=="function"&&(Nm(e,t,h,i),g=e.memoizedState),(u=Fs||jv(e,t,u,i,f,g,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Fm(n,e,t,i,s,r)}function Fm(n,e,t,i,r,s){$M(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&zv(e,t,!1),Es(n,e,s);i=e.stateNode,UA.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=yl(e,n.child,null,s),e.child=yl(e,null,o,s)):ai(n,e,o,s),e.memoizedState=i.state,r&&zv(e,t,!0),e.child}function jM(n){var e=n.stateNode;e.pendingContext?Bv(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Bv(n,e.context,!1),F_(n,e.containerInfo)}function nx(n,e,t,i,r){return Sl(),D_(r),e.flags|=256,ai(n,e,t,i),e.child}var km={dehydrated:null,treeContext:null,retryLane:0};function Bm(n){return{baseLanes:n,cachePool:null,transitions:null}}function qM(n,e,t){var i=e.pendingProps,r=Yt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ft(Yt,r&1),n===null)return Dm(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Rh(a,i,0,null),n=Ga(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Bm(t),e.memoizedState=km,n):X_(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return OA(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ra(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=ra(o,s):(s=Ga(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?Bm(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=km,i}return s=n.child,n=s.sibling,i=ra(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function X_(n,e){return e=Rh({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function tf(n,e,t,i){return i!==null&&D_(i),yl(e,n.child,null,t),n=X_(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function OA(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=op(Error(ge(422))),tf(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Rh({mode:"visible",children:i.children},r,0,null),s=Ga(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&yl(e,n.child,null,a),e.child.memoizedState=Bm(a),e.memoizedState=km,s);if(!(e.mode&1))return tf(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ge(419)),i=op(s,i,void 0),tf(n,e,a,i)}if(o=(a&n.childLanes)!==0,_i||o){if(i=bn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ms(n,r),br(i,n,r,-1))}return Z_(),i=op(Error(ge(421))),tf(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=qA.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Vi=ea(r.nextSibling),$i=e,Gt=!0,Tr=null,n!==null&&(ir[rr++]=fs,ir[rr++]=ds,ir[rr++]=Qa,fs=n.id,ds=n.overflow,Qa=e),e=X_(e,i.children),e.flags|=4096,e)}function ix(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Lm(n.return,e,t)}function lp(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function KM(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ai(n,e,i.children,t),i=Yt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ix(n,t,e);else if(n.tag===19)ix(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ft(Yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&zd(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),lp(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&zd(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}lp(e,!0,t,null,s);break;case"together":lp(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function id(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Es(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),eo|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ge(153));if(e.child!==null){for(n=e.child,t=ra(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ra(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function FA(n,e,t){switch(e.tag){case 3:jM(e),Sl();break;case 5:MM(e);break;case 1:Si(e.type)&&Id(e);break;case 4:F_(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ft(Fd,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ft(Yt,Yt.current&1),e.flags|=128,null):t&e.child.childLanes?qM(n,e,t):(Ft(Yt,Yt.current&1),n=Es(n,e,t),n!==null?n.sibling:null);Ft(Yt,Yt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return KM(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ft(Yt,Yt.current),i)break;return null;case 22:case 23:return e.lanes=0,YM(n,e,t)}return Es(n,e,t)}var ZM,zm,QM,JM;ZM=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};zm=function(){};QM=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ka(jr.current);var s=null;switch(t){case"input":r=lm(n,r),i=lm(n,i),s=[];break;case"select":r=Qt({},r,{value:void 0}),i=Qt({},i,{value:void 0}),s=[];break;case"textarea":r=fm(n,r),i=fm(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ld)}hm(t,i);var a;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ju.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ju.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&kt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};JM=function(n,e,t,i){t!==i&&(e.flags|=4)};function eu(n,e){if(!Gt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function kA(n,e,t){var i=e.pendingProps;switch(P_(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gn(e),null;case 1:return Si(e.type)&&Nd(),Gn(e),null;case 3:return i=e.stateNode,Ml(),Bt(xi),Bt(ei),B_(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Jc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Tr!==null&&(jm(Tr),Tr=null))),zm(n,e),Gn(e),null;case 5:k_(e);var r=ka(ac.current);if(t=e.type,n!==null&&e.stateNode!=null)QM(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return Gn(e),null}if(n=ka(jr.current),Jc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Hr]=e,i[rc]=s,n=(e.mode&1)!==0,t){case"dialog":kt("cancel",i),kt("close",i);break;case"iframe":case"object":case"embed":kt("load",i);break;case"video":case"audio":for(r=0;r<gu.length;r++)kt(gu[r],i);break;case"source":kt("error",i);break;case"img":case"image":case"link":kt("error",i),kt("load",i);break;case"details":kt("toggle",i);break;case"input":dv(i,s),kt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},kt("invalid",i);break;case"textarea":pv(i,s),kt("invalid",i)}hm(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Qc(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Qc(i.textContent,o,n),r=["children",""+o]):ju.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&kt("scroll",i)}switch(t){case"input":Wc(i),hv(i,s,!0);break;case"textarea":Wc(i),mv(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ld)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ry(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Hr]=e,n[rc]=i,ZM(n,e,!1,!1),e.stateNode=n;e:{switch(a=pm(t,i),t){case"dialog":kt("cancel",n),kt("close",n),r=i;break;case"iframe":case"object":case"embed":kt("load",n),r=i;break;case"video":case"audio":for(r=0;r<gu.length;r++)kt(gu[r],n);r=i;break;case"source":kt("error",n),r=i;break;case"img":case"image":case"link":kt("error",n),kt("load",n),r=i;break;case"details":kt("toggle",n),r=i;break;case"input":dv(n,i),r=lm(n,i),kt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Qt({},i,{value:void 0}),kt("invalid",n);break;case"textarea":pv(n,i),r=fm(n,i),kt("invalid",n);break;default:r=i}hm(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Py(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Cy(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&qu(n,l):typeof l=="number"&&qu(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ju.hasOwnProperty(s)?l!=null&&s==="onScroll"&&kt("scroll",n):l!=null&&m_(n,s,l,a))}switch(t){case"input":Wc(n),hv(n,i,!1);break;case"textarea":Wc(n),mv(n);break;case"option":i.value!=null&&n.setAttribute("value",""+fa(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?tl(n,!!i.multiple,s,!1):i.defaultValue!=null&&tl(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ld)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Gn(e),null;case 6:if(n&&e.stateNode!=null)JM(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(t=ka(ac.current),ka(jr.current),Jc(e)){if(i=e.stateNode,t=e.memoizedProps,i[Hr]=e,(s=i.nodeValue!==t)&&(n=$i,n!==null))switch(n.tag){case 3:Qc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Qc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Hr]=e,e.stateNode=i}return Gn(e),null;case 13:if(Bt(Yt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Gt&&Vi!==null&&e.mode&1&&!(e.flags&128))_M(),Sl(),e.flags|=98560,s=!1;else if(s=Jc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[Hr]=e}else Sl(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Gn(e),s=!1}else Tr!==null&&(jm(Tr),Tr=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Yt.current&1?yn===0&&(yn=3):Z_())),e.updateQueue!==null&&(e.flags|=4),Gn(e),null);case 4:return Ml(),zm(n,e),n===null&&nc(e.stateNode.containerInfo),Gn(e),null;case 10:return I_(e.type._context),Gn(e),null;case 17:return Si(e.type)&&Nd(),Gn(e),null;case 19:if(Bt(Yt),s=e.memoizedState,s===null)return Gn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)eu(s,!1);else{if(yn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=zd(n),a!==null){for(e.flags|=128,eu(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ft(Yt,Yt.current&1|2),e.child}n=n.sibling}s.tail!==null&&sn()>Tl&&(e.flags|=128,i=!0,eu(s,!1),e.lanes=4194304)}else{if(!i)if(n=zd(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),eu(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Gt)return Gn(e),null}else 2*sn()-s.renderingStartTime>Tl&&t!==1073741824&&(e.flags|=128,i=!0,eu(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=sn(),e.sibling=null,t=Yt.current,Ft(Yt,i?t&1|2:t&1),e):(Gn(e),null);case 22:case 23:return K_(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Oi&1073741824&&(Gn(e),e.subtreeFlags&6&&(e.flags|=8192)):Gn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function BA(n,e){switch(P_(e),e.tag){case 1:return Si(e.type)&&Nd(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ml(),Bt(xi),Bt(ei),B_(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return k_(e),null;case 13:if(Bt(Yt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));Sl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Bt(Yt),null;case 4:return Ml(),null;case 10:return I_(e.type._context),null;case 22:case 23:return K_(),null;case 24:return null;default:return null}}var nf=!1,$n=!1,zA=typeof WeakSet=="function"?WeakSet:Set,Le=null;function qo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){tn(n,e,i)}else t.current=null}function Hm(n,e,t){try{t()}catch(i){tn(n,e,i)}}var rx=!1;function HA(n,e){if(Tm=bd,n=rM(),C_(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,u=0,c=0,d=n,f=null;t:for(;;){for(var h;d!==t||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(h=d.firstChild)!==null;)f=d,d=h;for(;;){if(d===n)break t;if(f===t&&++u===r&&(o=a),f===s&&++c===i&&(l=a),(h=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=h}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(wm={focusedElem:n,selectionRange:t},bd=!1,Le=e;Le!==null;)if(e=Le,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Le=n;else for(;Le!==null;){e=Le;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var v=g.memoizedProps,_=g.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?v:Mr(e.type,v),_);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(y){tn(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}return g=rx,rx=!1,g}function Nu(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hm(e,t,s)}r=r.next}while(r!==i)}}function wh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Gm(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function eE(n){var e=n.alternate;e!==null&&(n.alternate=null,eE(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Hr],delete e[rc],delete e[Cm],delete e[EA],delete e[TA])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function tE(n){return n.tag===5||n.tag===3||n.tag===4}function sx(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tE(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Vm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ld));else if(i!==4&&(n=n.child,n!==null))for(Vm(n,e,t),n=n.sibling;n!==null;)Vm(n,e,t),n=n.sibling}function Wm(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Wm(n,e,t),n=n.sibling;n!==null;)Wm(n,e,t),n=n.sibling}var Ln=null,Er=!1;function bs(n,e,t){for(t=t.child;t!==null;)nE(n,e,t),t=t.sibling}function nE(n,e,t){if($r&&typeof $r.onCommitFiberUnmount=="function")try{$r.onCommitFiberUnmount(_h,t)}catch{}switch(t.tag){case 5:$n||qo(t,e);case 6:var i=Ln,r=Er;Ln=null,bs(n,e,t),Ln=i,Er=r,Ln!==null&&(Er?(n=Ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Ln.removeChild(t.stateNode));break;case 18:Ln!==null&&(Er?(n=Ln,t=t.stateNode,n.nodeType===8?tp(n.parentNode,t):n.nodeType===1&&tp(n,t),Ju(n)):tp(Ln,t.stateNode));break;case 4:i=Ln,r=Er,Ln=t.stateNode.containerInfo,Er=!0,bs(n,e,t),Ln=i,Er=r;break;case 0:case 11:case 14:case 15:if(!$n&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Hm(t,e,a),r=r.next}while(r!==i)}bs(n,e,t);break;case 1:if(!$n&&(qo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){tn(t,e,o)}bs(n,e,t);break;case 21:bs(n,e,t);break;case 22:t.mode&1?($n=(i=$n)||t.memoizedState!==null,bs(n,e,t),$n=i):bs(n,e,t);break;default:bs(n,e,t)}}function ax(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new zA),e.forEach(function(i){var r=KA.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function _r(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Ln=o.stateNode,Er=!1;break e;case 3:Ln=o.stateNode.containerInfo,Er=!0;break e;case 4:Ln=o.stateNode.containerInfo,Er=!0;break e}o=o.return}if(Ln===null)throw Error(ge(160));nE(s,a,r),Ln=null,Er=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){tn(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)iE(e,n),e=e.sibling}function iE(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_r(e,n),Nr(n),i&4){try{Nu(3,n,n.return),wh(3,n)}catch(v){tn(n,n.return,v)}try{Nu(5,n,n.return)}catch(v){tn(n,n.return,v)}}break;case 1:_r(e,n),Nr(n),i&512&&t!==null&&qo(t,t.return);break;case 5:if(_r(e,n),Nr(n),i&512&&t!==null&&qo(t,t.return),n.flags&32){var r=n.stateNode;try{qu(r,"")}catch(v){tn(n,n.return,v)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&wy(r,s),pm(o,a);var u=pm(o,s);for(a=0;a<l.length;a+=2){var c=l[a],d=l[a+1];c==="style"?Py(r,d):c==="dangerouslySetInnerHTML"?Cy(r,d):c==="children"?qu(r,d):m_(r,c,d,u)}switch(o){case"input":um(r,s);break;case"textarea":Ay(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?tl(r,!!s.multiple,h,!1):f!==!!s.multiple&&(s.defaultValue!=null?tl(r,!!s.multiple,s.defaultValue,!0):tl(r,!!s.multiple,s.multiple?[]:"",!1))}r[rc]=s}catch(v){tn(n,n.return,v)}}break;case 6:if(_r(e,n),Nr(n),i&4){if(n.stateNode===null)throw Error(ge(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(v){tn(n,n.return,v)}}break;case 3:if(_r(e,n),Nr(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ju(e.containerInfo)}catch(v){tn(n,n.return,v)}break;case 4:_r(e,n),Nr(n);break;case 13:_r(e,n),Nr(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(j_=sn())),i&4&&ax(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?($n=(u=$n)||c,_r(e,n),$n=u):_r(e,n),Nr(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Le=n,c=n.child;c!==null;){for(d=Le=c;Le!==null;){switch(f=Le,h=f.child,f.tag){case 0:case 11:case 14:case 15:Nu(4,f,f.return);break;case 1:qo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(v){tn(i,t,v)}}break;case 5:qo(f,f.return);break;case 22:if(f.memoizedState!==null){lx(d);continue}}h!==null?(h.return=f,Le=h):lx(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=by("display",a))}catch(v){tn(n,n.return,v)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(v){tn(n,n.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:_r(e,n),Nr(n),i&4&&ax(n);break;case 21:break;default:_r(e,n),Nr(n)}}function Nr(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(tE(t)){var i=t;break e}t=t.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(qu(r,""),i.flags&=-33);var s=sx(n);Wm(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=sx(n);Vm(n,o,a);break;default:throw Error(ge(161))}}catch(l){tn(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function GA(n,e,t){Le=n,rE(n)}function rE(n,e,t){for(var i=(n.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||nf;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||$n;o=nf;var u=$n;if(nf=a,($n=l)&&!u)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?ux(r):l!==null?(l.return=a,Le=l):ux(r);for(;s!==null;)Le=s,rE(s),s=s.sibling;Le=r,nf=o,$n=u}ox(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):ox(n)}}function ox(n){for(;Le!==null;){var e=Le;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:$n||wh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!$n)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Mr(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Xv(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Xv(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Ju(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}$n||e.flags&512&&Gm(e)}catch(f){tn(e,e.return,f)}}if(e===n){Le=null;break}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}}function lx(n){for(;Le!==null;){var e=Le;if(e===n){Le=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Le=t;break}Le=e.return}}function ux(n){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{wh(4,e)}catch(l){tn(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){tn(e,r,l)}}var s=e.return;try{Gm(e)}catch(l){tn(e,s,l)}break;case 5:var a=e.return;try{Gm(e)}catch(l){tn(e,a,l)}}}catch(l){tn(e,e.return,l)}if(e===n){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var VA=Math.ceil,Vd=As.ReactCurrentDispatcher,Y_=As.ReactCurrentOwner,dr=As.ReactCurrentBatchConfig,yt=0,bn=null,pn=null,Un=0,Oi=0,Ko=Sa(0),yn=0,cc=null,eo=0,Ah=0,$_=0,Iu=null,pi=null,j_=0,Tl=1/0,rs=null,Wd=!1,Xm=null,na=null,rf=!1,Vs=null,Xd=0,Uu=0,Ym=null,rd=-1,sd=0;function ci(){return yt&6?sn():rd!==-1?rd:rd=sn()}function ia(n){return n.mode&1?yt&2&&Un!==0?Un&-Un:AA.transition!==null?(sd===0&&(sd=Gy()),sd):(n=bt,n!==0||(n=window.event,n=n===void 0?16:qy(n.type)),n):1}function br(n,e,t,i){if(50<Uu)throw Uu=0,Ym=null,Error(ge(185));Nc(n,t,i),(!(yt&2)||n!==bn)&&(n===bn&&(!(yt&2)&&(Ah|=t),yn===4&&zs(n,Un)),yi(n,i),t===1&&yt===0&&!(e.mode&1)&&(Tl=sn()+500,Mh&&ya()))}function yi(n,e){var t=n.callbackNode;Aw(n,e);var i=Cd(n,n===bn?Un:0);if(i===0)t!==null&&vv(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&vv(t),e===1)n.tag===0?wA(cx.bind(null,n)):pM(cx.bind(null,n)),yA(function(){!(yt&6)&&ya()}),t=null;else{switch(Vy(i)){case 1:t=S_;break;case 4:t=zy;break;case 16:t=Rd;break;case 536870912:t=Hy;break;default:t=Rd}t=dE(t,sE.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function sE(n,e){if(rd=-1,sd=0,yt&6)throw Error(ge(327));var t=n.callbackNode;if(al()&&n.callbackNode!==t)return null;var i=Cd(n,n===bn?Un:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Yd(n,i);else{e=i;var r=yt;yt|=2;var s=oE();(bn!==n||Un!==e)&&(rs=null,Tl=sn()+500,Ha(n,e));do try{YA();break}catch(o){aE(n,o)}while(!0);N_(),Vd.current=s,yt=r,pn!==null?e=0:(bn=null,Un=0,e=yn)}if(e!==0){if(e===2&&(r=xm(n),r!==0&&(i=r,e=$m(n,r))),e===1)throw t=cc,Ha(n,0),zs(n,i),yi(n,sn()),t;if(e===6)zs(n,i);else{if(r=n.current.alternate,!(i&30)&&!WA(r)&&(e=Yd(n,i),e===2&&(s=xm(n),s!==0&&(i=s,e=$m(n,s))),e===1))throw t=cc,Ha(n,0),zs(n,i),yi(n,sn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:La(n,pi,rs);break;case 3:if(zs(n,i),(i&130023424)===i&&(e=j_+500-sn(),10<e)){if(Cd(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){ci(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Rm(La.bind(null,n,pi,rs),e);break}La(n,pi,rs);break;case 4:if(zs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Cr(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=sn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VA(i/1960))-i,10<i){n.timeoutHandle=Rm(La.bind(null,n,pi,rs),i);break}La(n,pi,rs);break;case 5:La(n,pi,rs);break;default:throw Error(ge(329))}}}return yi(n,sn()),n.callbackNode===t?sE.bind(null,n):null}function $m(n,e){var t=Iu;return n.current.memoizedState.isDehydrated&&(Ha(n,e).flags|=256),n=Yd(n,e),n!==2&&(e=pi,pi=t,e!==null&&jm(e)),n}function jm(n){pi===null?pi=n:pi.push.apply(pi,n)}function WA(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Dr(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zs(n,e){for(e&=~$_,e&=~Ah,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Cr(e),i=1<<t;n[t]=-1,e&=~i}}function cx(n){if(yt&6)throw Error(ge(327));al();var e=Cd(n,0);if(!(e&1))return yi(n,sn()),null;var t=Yd(n,e);if(n.tag!==0&&t===2){var i=xm(n);i!==0&&(e=i,t=$m(n,i))}if(t===1)throw t=cc,Ha(n,0),zs(n,e),yi(n,sn()),t;if(t===6)throw Error(ge(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,La(n,pi,rs),yi(n,sn()),null}function q_(n,e){var t=yt;yt|=1;try{return n(e)}finally{yt=t,yt===0&&(Tl=sn()+500,Mh&&ya())}}function to(n){Vs!==null&&Vs.tag===0&&!(yt&6)&&al();var e=yt;yt|=1;var t=dr.transition,i=bt;try{if(dr.transition=null,bt=1,n)return n()}finally{bt=i,dr.transition=t,yt=e,!(yt&6)&&ya()}}function K_(){Oi=Ko.current,Bt(Ko)}function Ha(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,SA(t)),pn!==null)for(t=pn.return;t!==null;){var i=t;switch(P_(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Nd();break;case 3:Ml(),Bt(xi),Bt(ei),B_();break;case 5:k_(i);break;case 4:Ml();break;case 13:Bt(Yt);break;case 19:Bt(Yt);break;case 10:I_(i.type._context);break;case 22:case 23:K_()}t=t.return}if(bn=n,pn=n=ra(n.current,null),Un=Oi=e,yn=0,cc=null,$_=Ah=eo=0,pi=Iu=null,Fa!==null){for(e=0;e<Fa.length;e++)if(t=Fa[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}Fa=null}return n}function aE(n,e){do{var t=pn;try{if(N_(),td.current=Gd,Hd){for(var i=Kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Hd=!1}if(Ja=0,Cn=xn=Kt=null,Lu=!1,oc=0,Y_.current=null,t===null||t.return===null){yn=1,cc=e,pn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=Un,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=Zv(a);if(h!==null){h.flags&=-257,Qv(h,a,o,s,e),h.mode&1&&Kv(s,u,e),e=h,l=u;var g=e.updateQueue;if(g===null){var v=new Set;v.add(l),e.updateQueue=v}else g.add(l);break e}else{if(!(e&1)){Kv(s,u,e),Z_();break e}l=Error(ge(426))}}else if(Gt&&o.mode&1){var _=Zv(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Qv(_,a,o,s,e),D_(El(l,o));break e}}s=l=El(l,o),yn!==4&&(yn=2),Iu===null?Iu=[s]:Iu.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=VM(s,l,e);Wv(s,p);break e;case 1:o=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(na===null||!na.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=WM(s,o,e);Wv(s,y);break e}}s=s.return}while(s!==null)}uE(t)}catch(E){e=E,pn===t&&t!==null&&(pn=t=t.return);continue}break}while(!0)}function oE(){var n=Vd.current;return Vd.current=Gd,n===null?Gd:n}function Z_(){(yn===0||yn===3||yn===2)&&(yn=4),bn===null||!(eo&268435455)&&!(Ah&268435455)||zs(bn,Un)}function Yd(n,e){var t=yt;yt|=2;var i=oE();(bn!==n||Un!==e)&&(rs=null,Ha(n,e));do try{XA();break}catch(r){aE(n,r)}while(!0);if(N_(),yt=t,Vd.current=i,pn!==null)throw Error(ge(261));return bn=null,Un=0,yn}function XA(){for(;pn!==null;)lE(pn)}function YA(){for(;pn!==null&&!_w();)lE(pn)}function lE(n){var e=fE(n.alternate,n,Oi);n.memoizedProps=n.pendingProps,e===null?uE(n):pn=e,Y_.current=null}function uE(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=BA(t,e),t!==null){t.flags&=32767,pn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,pn=null;return}}else if(t=kA(t,e,Oi),t!==null){pn=t;return}if(e=e.sibling,e!==null){pn=e;return}pn=e=n}while(e!==null);yn===0&&(yn=5)}function La(n,e,t){var i=bt,r=dr.transition;try{dr.transition=null,bt=1,$A(n,e,t,i)}finally{dr.transition=r,bt=i}return null}function $A(n,e,t,i){do al();while(Vs!==null);if(yt&6)throw Error(ge(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ge(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Rw(n,s),n===bn&&(pn=bn=null,Un=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||rf||(rf=!0,dE(Rd,function(){return al(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=dr.transition,dr.transition=null;var a=bt;bt=1;var o=yt;yt|=4,Y_.current=null,HA(n,t),iE(t,n),hA(wm),bd=!!Tm,wm=Tm=null,n.current=t,GA(t),vw(),yt=o,bt=a,dr.transition=s}else n.current=t;if(rf&&(rf=!1,Vs=n,Xd=r),s=n.pendingLanes,s===0&&(na=null),yw(t.stateNode),yi(n,sn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Wd)throw Wd=!1,n=Xm,Xm=null,n;return Xd&1&&n.tag!==0&&al(),s=n.pendingLanes,s&1?n===Ym?Uu++:(Uu=0,Ym=n):Uu=0,ya(),null}function al(){if(Vs!==null){var n=Vy(Xd),e=dr.transition,t=bt;try{if(dr.transition=null,bt=16>n?16:n,Vs===null)var i=!1;else{if(n=Vs,Vs=null,Xd=0,yt&6)throw Error(ge(331));var r=yt;for(yt|=4,Le=n.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Le=u;Le!==null;){var c=Le;switch(c.tag){case 0:case 11:case 15:Nu(8,c,s)}var d=c.child;if(d!==null)d.return=c,Le=d;else for(;Le!==null;){c=Le;var f=c.sibling,h=c.return;if(eE(c),c===u){Le=null;break}if(f!==null){f.return=h,Le=f;break}Le=h}}}var g=s.alternate;if(g!==null){var v=g.child;if(v!==null){g.child=null;do{var _=v.sibling;v.sibling=null,v=_}while(v!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Nu(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Le=p;break e}Le=s.return}}var m=n.current;for(Le=m;Le!==null;){a=Le;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Le=S;else e:for(a=m;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:wh(9,o)}}catch(E){tn(o,o.return,E)}if(o===a){Le=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Le=y;break e}Le=o.return}}if(yt=r,ya(),$r&&typeof $r.onPostCommitFiberRoot=="function")try{$r.onPostCommitFiberRoot(_h,n)}catch{}i=!0}return i}finally{bt=t,dr.transition=e}}return!1}function fx(n,e,t){e=El(t,e),e=VM(n,e,1),n=ta(n,e,1),e=ci(),n!==null&&(Nc(n,1,e),yi(n,e))}function tn(n,e,t){if(n.tag===3)fx(n,n,t);else for(;e!==null;){if(e.tag===3){fx(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(na===null||!na.has(i))){n=El(t,n),n=WM(e,n,1),e=ta(e,n,1),n=ci(),e!==null&&(Nc(e,1,n),yi(e,n));break}}e=e.return}}function jA(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ci(),n.pingedLanes|=n.suspendedLanes&t,bn===n&&(Un&t)===t&&(yn===4||yn===3&&(Un&130023424)===Un&&500>sn()-j_?Ha(n,0):$_|=t),yi(n,e)}function cE(n,e){e===0&&(n.mode&1?(e=$c,$c<<=1,!($c&130023424)&&($c=4194304)):e=1);var t=ci();n=Ms(n,e),n!==null&&(Nc(n,e,t),yi(n,t))}function qA(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),cE(n,t)}function KA(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),cE(n,t)}var fE;fE=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||xi.current)_i=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return _i=!1,FA(n,e,t);_i=!!(n.flags&131072)}else _i=!1,Gt&&e.flags&1048576&&mM(e,Od,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;id(n,e),n=e.pendingProps;var r=xl(e,ei.current);sl(e,t),r=H_(null,e,i,n,r,t);var s=G_();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Si(i)?(s=!0,Id(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,O_(e),r.updater=Th,e.stateNode=r,r._reactInternals=e,Im(e,i,n,t),e=Fm(null,e,i,!0,s,t)):(e.tag=0,Gt&&s&&b_(e),ai(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(id(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QA(i),n=Mr(i,n),r){case 0:e=Om(null,e,i,n,t);break e;case 1:e=tx(null,e,i,n,t);break e;case 11:e=Jv(null,e,i,n,t);break e;case 14:e=ex(null,e,i,Mr(i.type,n),t);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mr(i,r),Om(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mr(i,r),tx(n,e,i,r,t);case 3:e:{if(jM(e),n===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,yM(n,e),Bd(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=El(Error(ge(423)),e),e=nx(n,e,i,t,r);break e}else if(i!==r){r=El(Error(ge(424)),e),e=nx(n,e,i,t,r);break e}else for(Vi=ea(e.stateNode.containerInfo.firstChild),$i=e,Gt=!0,Tr=null,t=xM(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Sl(),i===r){e=Es(n,e,t);break e}ai(n,e,i,t)}e=e.child}return e;case 5:return MM(e),n===null&&Dm(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Am(i,r)?a=null:s!==null&&Am(i,s)&&(e.flags|=32),$M(n,e),ai(n,e,a,t),e.child;case 6:return n===null&&Dm(e),null;case 13:return qM(n,e,t);case 4:return F_(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=yl(e,null,i,t):ai(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mr(i,r),Jv(n,e,i,r,t);case 7:return ai(n,e,e.pendingProps,t),e.child;case 8:return ai(n,e,e.pendingProps.children,t),e.child;case 12:return ai(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Ft(Fd,i._currentValue),i._currentValue=a,s!==null)if(Dr(s.value,a)){if(s.children===r.children&&!xi.current){e=Es(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ms(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Lm(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ge(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),Lm(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}ai(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,sl(e,t),r=pr(r),i=i(r),e.flags|=1,ai(n,e,i,t),e.child;case 14:return i=e.type,r=Mr(i,e.pendingProps),r=Mr(i.type,r),ex(n,e,i,r,t);case 15:return XM(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mr(i,r),id(n,e),e.tag=1,Si(i)?(n=!0,Id(e)):n=!1,sl(e,t),GM(e,i,r),Im(e,i,r,t),Fm(null,e,i,!0,n,t);case 19:return KM(n,e,t);case 22:return YM(n,e,t)}throw Error(ge(156,e.tag))};function dE(n,e){return By(n,e)}function ZA(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ur(n,e,t,i){return new ZA(n,e,t,i)}function Q_(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QA(n){if(typeof n=="function")return Q_(n)?1:0;if(n!=null){if(n=n.$$typeof,n===__)return 11;if(n===v_)return 14}return 2}function ra(n,e){var t=n.alternate;return t===null?(t=ur(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ad(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Q_(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case zo:return Ga(t.children,r,s,e);case g_:a=8,r|=8;break;case rm:return n=ur(12,t,e,r|2),n.elementType=rm,n.lanes=s,n;case sm:return n=ur(13,t,e,r),n.elementType=sm,n.lanes=s,n;case am:return n=ur(19,t,e,r),n.elementType=am,n.lanes=s,n;case My:return Rh(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Sy:a=10;break e;case yy:a=9;break e;case __:a=11;break e;case v_:a=14;break e;case Os:a=16,i=null;break e}throw Error(ge(130,n==null?n:typeof n,""))}return e=ur(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ga(n,e,t,i){return n=ur(7,n,i,e),n.lanes=t,n}function Rh(n,e,t,i){return n=ur(22,n,i,e),n.elementType=My,n.lanes=t,n.stateNode={isHidden:!1},n}function up(n,e,t){return n=ur(6,n,null,e),n.lanes=t,n}function cp(n,e,t){return e=ur(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function JA(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wh(0),this.expirationTimes=Wh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function J_(n,e,t,i,r,s,a,o,l){return n=new JA(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ur(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},O_(s),n}function eR(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Bo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function hE(n){if(!n)return da;n=n._reactInternals;e:{if(co(n)!==n||n.tag!==1)throw Error(ge(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Si(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(n.tag===1){var t=n.type;if(Si(t))return hM(n,t,e)}return e}function pE(n,e,t,i,r,s,a,o,l){return n=J_(t,i,!0,n,r,s,a,o,l),n.context=hE(null),t=n.current,i=ci(),r=ia(t),s=ms(i,r),s.callback=e??null,ta(t,s,r),n.current.lanes=r,Nc(n,r,i),yi(n,i),n}function Ch(n,e,t,i){var r=e.current,s=ci(),a=ia(r);return t=hE(t),e.context===null?e.context=t:e.pendingContext=t,e=ms(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=ta(r,e,a),n!==null&&(br(n,r,a,s),ed(n,r,a)),a}function $d(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function dx(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function e0(n,e){dx(n,e),(n=n.alternate)&&dx(n,e)}function tR(){return null}var mE=typeof reportError=="function"?reportError:function(n){console.error(n)};function t0(n){this._internalRoot=n}bh.prototype.render=t0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ge(409));Ch(n,e,null,null)};bh.prototype.unmount=t0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;to(function(){Ch(null,n,null,null)}),e[ys]=null}};function bh(n){this._internalRoot=n}bh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Yy();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Bs.length&&e!==0&&e<Bs[t].priority;t++);Bs.splice(t,0,n),t===0&&jy(n)}};function n0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ph(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function hx(){}function nR(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=$d(a);s.call(u)}}var a=pE(e,i,n,0,null,!1,!1,"",hx);return n._reactRootContainer=a,n[ys]=a.current,nc(n.nodeType===8?n.parentNode:n),to(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=$d(l);o.call(u)}}var l=J_(n,0,!1,null,null,!1,!1,"",hx);return n._reactRootContainer=l,n[ys]=l.current,nc(n.nodeType===8?n.parentNode:n),to(function(){Ch(e,l,t,i)}),l}function Dh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=$d(a);o.call(l)}}Ch(e,a,n,r)}else a=nR(t,e,n,r,i);return $d(a)}Wy=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=mu(e.pendingLanes);t!==0&&(y_(e,t|1),yi(e,sn()),!(yt&6)&&(Tl=sn()+500,ya()))}break;case 13:to(function(){var i=Ms(n,1);if(i!==null){var r=ci();br(i,n,1,r)}}),e0(n,1)}};M_=function(n){if(n.tag===13){var e=Ms(n,134217728);if(e!==null){var t=ci();br(e,n,134217728,t)}e0(n,134217728)}};Xy=function(n){if(n.tag===13){var e=ia(n),t=Ms(n,e);if(t!==null){var i=ci();br(t,n,e,i)}e0(n,e)}};Yy=function(){return bt};$y=function(n,e){var t=bt;try{return bt=n,e()}finally{bt=t}};gm=function(n,e,t){switch(e){case"input":if(um(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=yh(i);if(!r)throw Error(ge(90));Ty(i),um(i,r)}}}break;case"textarea":Ay(n,t);break;case"select":e=t.value,e!=null&&tl(n,!!t.multiple,e,!1)}};Ny=q_;Iy=to;var iR={usingClientEntryPoint:!1,Events:[Uc,Wo,yh,Dy,Ly,q_]},tu={findFiberByHostInstance:Oa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},rR={bundleType:tu.bundleType,version:tu.version,rendererPackageName:tu.rendererPackageName,rendererConfig:tu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:As.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Fy(n),n===null?null:n.stateNode},findFiberByHostInstance:tu.findFiberByHostInstance||tR,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sf.isDisabled&&sf.supportsFiber)try{_h=sf.inject(rR),$r=sf}catch{}}Qi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=iR;Qi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n0(e))throw Error(ge(200));return eR(n,e,null,t)};Qi.createRoot=function(n,e){if(!n0(n))throw Error(ge(299));var t=!1,i="",r=mE;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=J_(n,1,!1,null,null,t,!1,i,r),n[ys]=e.current,nc(n.nodeType===8?n.parentNode:n),new t0(e)};Qi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ge(188)):(n=Object.keys(n).join(","),Error(ge(268,n)));return n=Fy(e),n=n===null?null:n.stateNode,n};Qi.flushSync=function(n){return to(n)};Qi.hydrate=function(n,e,t){if(!Ph(e))throw Error(ge(200));return Dh(null,n,e,!0,t)};Qi.hydrateRoot=function(n,e,t){if(!n0(n))throw Error(ge(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=mE;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=pE(e,null,n,1,t??null,r,!1,s,a),n[ys]=e.current,nc(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new bh(e)};Qi.render=function(n,e,t){if(!Ph(e))throw Error(ge(200));return Dh(null,n,e,!1,t)};Qi.unmountComponentAtNode=function(n){if(!Ph(n))throw Error(ge(40));return n._reactRootContainer?(to(function(){Dh(null,null,n,!1,function(){n._reactRootContainer=null,n[ys]=null})}),!0):!1};Qi.unstable_batchedUpdates=q_;Qi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Ph(t))throw Error(ge(200));if(n==null||n._reactInternals===void 0)throw Error(ge(38));return Dh(n,e,t,!1,i)};Qi.version="18.3.1-next-f1338f8080-20240426";function gE(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gE)}catch(n){console.error(n)}}gE(),gy.exports=Qi;var sR=gy.exports,_E,px=sR;_E=px.createRoot,px.hydrateRoot;function ss(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function vE(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ji={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},fc={duration:.5,overwrite:!1,delay:0},i0,On,Vt,cr=1e8,Pt=1/cr,qm=Math.PI*2,aR=qm/4,oR=0,xE=Math.sqrt,lR=Math.cos,uR=Math.sin,Pn=function(e){return typeof e=="string"},nn=function(e){return typeof e=="function"},Ts=function(e){return typeof e=="number"},r0=function(e){return typeof e>"u"},Kr=function(e){return typeof e=="object"},Mi=function(e){return e!==!1},s0=function(){return typeof window<"u"},af=function(e){return nn(e)||Pn(e)},SE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Zn=Array.isArray,cR=/random\([^)]+\)/g,fR=/,\s*/g,mx=/(?:-?\.?\d|\.)+/gi,yE=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Zo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,fp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ME=/[+-]=-?[.\d]+/,dR=/[^,'"\[\]\s]+/gi,hR=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,kr,Km,a0,Ki={},jd={},EE,TE=function(e){return(jd=wl(e,Ki))&&bi},o0=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},dc=function(e,t){return!t&&console.warn(e)},wE=function(e,t){return e&&(Ki[e]=t)&&jd&&(jd[e]=t)||Ki},hc=function(){return 0},pR={suppressEvents:!0,isStart:!0,kill:!1},od={suppressEvents:!0,kill:!1},mR={suppressEvents:!0},l0={},sa=[],Zm={},AE,ki={},dp={},gx=30,ld=[],u0="",c0=function(e){var t=e[0],i,r;if(Kr(t)||nn(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=ld.length;r--&&!ld[r].targetTest(t););i=ld[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new jE(e[r],i)))||e.splice(r,1);return e},Va=function(e){return e._gsap||c0(fr(e))[0]._gsap},RE=function(e,t,i){return(i=e[t])&&nn(i)?e[t]():r0(i)&&e.getAttribute&&e.getAttribute(t)||i},Ei=function(e,t){return(e=e.split(",")).forEach(t)||e},rn=function(e){return Math.round(e*1e5)/1e5||0},Xt=function(e){return Math.round(e*1e7)/1e7||0},ol=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},gR=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},qd=function(){var e=sa.length,t=sa.slice(0),i,r;for(Zm={},sa.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},f0=function(e){return!!(e._initted||e._startAt||e.add)},CE=function(e,t,i,r){sa.length&&!On&&qd(),e.render(t,i,!!(On&&t<0&&f0(e))),sa.length&&!On&&qd()},bE=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(dR).length<2?t:Pn(e)?e.trim():e},PE=function(e){return e},Zi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},_R=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},wl=function(e,t){for(var i in t)e[i]=t[i];return e},_x=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Kr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Kd=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Ou=function(e){var t=e.parent||$t,i=e.keyframes?_R(Zn(e.keyframes)):Zi;if(Mi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},vR=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},DE=function(e,t,i,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Lh=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ha=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Wa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},xR=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Qm=function(e,t,i,r){return e._startAt&&(On?e._startAt.revert(od):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},SR=function n(e){return!e||e._ts&&n(e.parent)},vx=function(e){return e._repeat?Al(e._tTime,e=e.duration()+e._rDelay)*e:0},Al=function(e,t){var i=Math.floor(e=Xt(e/t));return e&&i===e?i-1:i},Zd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Nh=function(e){return e._end=Xt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Pt)||0))},Ih=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Xt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Nh(e),i._dirty||Wa(i,e)),e},LE=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Zd(e.rawTime(),t),(!t._dur||Fc(0,t.totalDuration(),i)-t._tTime>Pt)&&t.render(i,!0)),Wa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Pt}},Gr=function(e,t,i,r){return t.parent&&ha(t),t._start=Xt((Ts(i)?i:!i&&Qd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==$t?nr(e,i,t):e._time)+t._delay),t._end=Xt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),DE(e,t,"_first","_last",e._sort?"_start":0),Qd(t)||(e._recent=t),r||LE(e,t),e._ts<0&&Ih(e,e._tTime),e},NE=function(e,t){return(Ki.ScrollTrigger||o0("scrollTrigger",t))&&Ki.ScrollTrigger.create(t,e)},IE=function(e,t,i,r,s){if(h0(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!On&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&AE!==Hi.frame)return sa.push(e),e._lazy=[s,r],1},yR=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Qd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},MR=function(e,t,i,r){var s=e.ratio,a=t<0||!t&&(!e._start&&yR(e)&&!(!e._initted&&Qd(e))||(e._ts<0||e._dp._ts<0)&&!Qd(e))?0:1,o=e._rDelay,l=0,u,c,d;if(o&&e._repeat&&(l=Fc(0,e._tDur,t),c=Al(l,o),e._yoyo&&c&1&&(a=1-a),c!==Al(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||On||r||e._zTime===Pt||!t&&e._zTime){if(!e._initted&&IE(e,t,r,i,l))return;for(d=e._zTime,e._zTime=t||(i?Pt:0),i||(i=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,u=e._pt;u;)u.r(a,u.d),u=u._next;t<0&&Qm(e,t,i,!0),e._onUpdate&&!i&&Wi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Wi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&ha(e,1),!i&&!On&&(Wi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},ER=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Rl=function(e,t,i,r){var s=e._repeat,a=Xt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Xt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&Ih(e,e._tTime=e._tDur*o),e.parent&&Nh(e),i||Wa(e.parent,e),e},xx=function(e){return e instanceof mi?Wa(e):Rl(e,e._dur)},TR={_start:0,endTime:hc,totalDuration:hc},nr=function n(e,t,i){var r=e.labels,s=e._recent||TR,a=e.duration()>=cr?s.endTime(!1):e._dur,o,l,u;return Pn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(o<0?s:i).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),u&&i&&(l=l/100*(Zn(i)?i[0]:i).totalDuration()),o>1?n(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},Fu=function(e,t,i){var r=Ts(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Mi(l.vars.inherit)&&l.parent;a.immediateRender=Mi(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new dn(t[0],a,t[s+1])},Ma=function(e,t){return e||e===0?t(e):t},Fc=function(e,t,i){return i<e?e:i>t?t:i},jn=function(e,t){return!Pn(e)||!(t=hR.exec(e))?"":t[1]},wR=function(e,t,i){return Ma(i,function(r){return Fc(e,t,r)})},Jm=[].slice,UE=function(e,t){return e&&Kr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Kr(e[0]))&&!e.nodeType&&e!==kr},AR=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Pn(r)&&!t||UE(r,1)?(s=i).push.apply(s,fr(r)):i.push(r)})||i},fr=function(e,t,i){return Vt&&!t&&Vt.selector?Vt.selector(e):Pn(e)&&!i&&(Km||!Cl())?Jm.call((t||a0).querySelectorAll(e),0):Zn(e)?AR(e,i):UE(e)?Jm.call(e,0):e?[e]:[]},eg=function(e){return e=fr(e)[0]||dc("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return fr(t,i.querySelectorAll?i:i===e?dc("Invalid scope")||a0.createElement("div"):e)}},OE=function(e){return e.sort(function(){return .5-Math.random()})},FE=function(e){if(nn(e))return e;var t=Kr(e)?e:{each:e},i=Xa(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,u=t.axis,c=r,d=r;return Pn(r)?c=d={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(c=r[0],d=r[1]),function(f,h,g){var v=(g||t).length,_=a[v],p,m,S,y,E,T,x,M,P;if(!_){if(P=t.grid==="auto"?0:(t.grid||[1,cr])[1],!P){for(x=-cr;x<(x=g[P++].getBoundingClientRect().left)&&P<v;);P<v&&P--}for(_=a[v]=[],p=l?Math.min(P,v)*c-.5:r%P,m=P===cr?0:l?v*d/P-.5:r/P|0,x=0,M=cr,T=0;T<v;T++)S=T%P-p,y=m-(T/P|0),_[T]=E=u?Math.abs(u==="y"?y:S):xE(S*S+y*y),E>x&&(x=E),E<M&&(M=E);r==="random"&&OE(_),_.max=x-M,_.min=M,_.v=v=(parseFloat(t.amount)||parseFloat(t.each)*(P>v?v-1:u?u==="y"?v/P:P:Math.max(P,v/P))||0)*(r==="edges"?-1:1),_.b=v<0?s-v:s,_.u=jn(t.amount||t.each)||0,i=i&&v<0?BR(i):i}return v=(_[f]-_.min)/_.max||0,Xt(_.b+(i?i(v):v)*_.v)+_.u}},tg=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Xt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Ts(i)?0:jn(i))}},kE=function(e,t){var i=Zn(e),r,s;return!i&&Kr(e)&&(r=i=e.radius||cr,e.values?(e=fr(e.values),(s=!Ts(e[0]))&&(r*=r)):e=tg(e.increment)),Ma(t,i?nn(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),u=cr,c=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<u&&(u=f,c=d);return c=!r||u<=r?e[c]:a,s||c===a||Ts(a)?c:c+jn(a)}:tg(e))},BE=function(e,t,i,r){return Ma(Zn(e)?!t:i===!0?!!(i=0):!r,function(){return Zn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},RR=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,a){return a(s)},r)}},CR=function(e,t){return function(i){return e(parseFloat(i))+(t||jn(i))}},bR=function(e,t,i){return HE(e,t,0,1,i)},zE=function(e,t,i){return Ma(i,function(r){return e[~~t(r)]})},PR=function n(e,t,i){var r=t-e;return Zn(e)?zE(e,n(0,e.length),t):Ma(i,function(s){return(r+(s-e)%r)%r+e})},DR=function n(e,t,i){var r=t-e,s=r*2;return Zn(e)?zE(e,n(0,e.length-1),t):Ma(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},pc=function(e){return e.replace(cR,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(fR);return BE(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},HE=function(e,t,i,r,s){var a=t-e,o=r-i;return Ma(s,function(l){return i+((l-e)/a*o||0)})},LR=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=Pn(e),o={},l,u,c,d,f;if(i===!0&&(r=1)&&(i=null),a)e={p:e},t={p:t};else if(Zn(e)&&!Zn(t)){for(c=[],d=e.length,f=d-2,u=1;u<d;u++)c.push(n(e[u-1],e[u]));d--,s=function(g){g*=d;var v=Math.min(f,~~g);return c[v](g-v)},i=t}else r||(e=wl(Zn(e)?[]:{},e));if(!c){for(l in t)d0.call(o,e,l,"get",t[l]);s=function(g){return g0(g,o)||(a?e.p:e)}}}return Ma(i,s)},Sx=function(e,t,i){var r=e.labels,s=cr,a,o,l;for(a in r)o=r[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Wi=function(e,t,i){var r=e.vars,s=r[t],a=Vt,o=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&sa.length&&qd(),o&&(Vt=o),c=l?s.apply(u,l):s.call(u),Vt=a,c},_u=function(e){return ha(e),e.scrollTrigger&&e.scrollTrigger.kill(!!On),e.progress()<1&&Wi(e,"onInterrupt"),e},Qo,GE=[],VE=function(e){if(e)if(e=!e.name&&e.default||e,s0()||e.headless){var t=e.name,i=nn(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:hc,render:g0,add:d0,kill:qR,modifier:jR,rawVars:0},a={targetTest:0,get:0,getSetter:m0,aliases:{},register:0};if(Cl(),e!==r){if(ki[t])return;Zi(r,Zi(Kd(e,s),a)),wl(r.prototype,wl(s,Kd(e,a))),ki[r.prop=t]=r,e.targetTest&&(ld.push(r),l0[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}wE(t,r),e.register&&e.register(bi,r,Ti)}else GE.push(e)},It=255,vu={aqua:[0,It,It],lime:[0,It,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,It],navy:[0,0,128],white:[It,It,It],olive:[128,128,0],yellow:[It,It,0],orange:[It,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[It,0,0],pink:[It,192,203],cyan:[0,It,It],transparent:[It,It,It,0]},hp=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*It+.5|0},WE=function(e,t,i){var r=e?Ts(e)?[e>>16,e>>8&It,e&It]:0:vu.black,s,a,o,l,u,c,d,f,h,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vu[e])r=vu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&It,r&It,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&It,e&It]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(mx),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,a=c<=.5?c*(u+1):c+u-c*u,s=c*2-a,r.length>3&&(r[3]*=1),r[0]=hp(l+1/3,s,a),r[1]=hp(l,s,a),r[2]=hp(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(yE),i&&r.length<4&&(r[3]=1),r}else r=e.match(mx)||vu.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/It,a=r[1]/It,o=r[2]/It,d=Math.max(s,a,o),f=Math.min(s,a,o),c=(d+f)/2,d===f?l=u=0:(h=d-f,u=c>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},XE=function(e){var t=[],i=[],r=-1;return e.split(aa).forEach(function(s){var a=s.match(Zo)||[];t.push.apply(t,a),i.push(r+=a.length+1)}),t.c=i,t},yx=function(e,t,i){var r="",s=(e+r).match(aa),a=t?"hsla(":"rgba(",o=0,l,u,c,d;if(!s)return e;if(s=s.map(function(f){return(f=WE(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=XE(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(aa,"1").split(Zo),d=u.length-1;o<d;o++)r+=u[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(aa),d=u.length-1;o<d;o++)r+=u[o]+s[o];return r+u[d]},aa=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vu)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),NR=/hsl[a]?\(/,YE=function(e){var t=e.join(" "),i;if(aa.lastIndex=0,aa.test(t))return i=NR.test(t),e[1]=yx(e[1],i),e[0]=yx(e[0],i,XE(e[1])),!0},mc,Hi=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,u,c,d,f,h,g=function v(_){var p=n()-r,m=_===!0,S,y,E,T;if((p>e||p<0)&&(i+=p-t),r+=p,E=r-i,S=E-a,(S>0||m)&&(T=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=S+(S>=s?0:s-S),y=1),m||(l=u(v)),y)for(h=0;h<o.length;h++)o[h](E,f,T,_)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){EE&&(!Km&&s0()&&(kr=Km=window,a0=kr.document||{},Ki.gsap=bi,(kr.gsapVersions||(kr.gsapVersions=[])).push(bi.version),TE(jd||kr.GreenSockGlobals||!kr.gsap&&kr||{}),GE.forEach(VE)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),u=c||function(_){return setTimeout(_,a-d.time*1e3+1|0)},mc=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),mc=0,u=hc},lagSmoothing:function(_,p){e=_||1/0,t=Math.min(p||33,e)},fps:function(_){s=1e3/(_||240),a=d.time*1e3+s},add:function(_,p,m){var S=p?function(y,E,T,x){_(y,E,T,x),d.remove(S)}:_;return d.remove(_),o[m?"unshift":"push"](S),Cl(),S},remove:function(_,p){~(p=o.indexOf(_))&&o.splice(p,1)&&h>=p&&h--},_listeners:o},d}(),Cl=function(){return!mc&&Hi.wake()},xt={},IR=/^[\d.\-M][\d.\-,\s]/,UR=/["']/g,OR=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,u;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),t[r]=isNaN(u)?u.replace(UR,"").trim():+u,r=l.substr(o+1).trim();return t},FR=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},kR=function(e){var t=(e+"").split("("),i=xt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[OR(t[1])]:FR(e).split(",").map(bE)):xt._CE&&IR.test(e)?xt._CE("",e):i},BR=function(e){return function(t){return 1-e(1-t)}},Xa=function(e,t){return e&&(nn(e)?e:xt[e]||kR(e))||t},fo=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},a;return Ei(e,function(o){xt[o]=Ki[o]=s,xt[a=o.toLowerCase()]=i;for(var l in s)xt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xt[o+"."+l]=s[l]}),s},$E=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},pp=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/qm*(Math.asin(1/r)||0),o=function(c){return c===1?1:r*Math.pow(2,-10*c)*uR((c-a)*s)+1},l=e==="out"?o:e==="in"?function(u){return 1-o(1-u)}:$E(o);return s=qm/s,l.config=function(u,c){return n(e,u,c)},l},mp=function n(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:$E(i);return r.config=function(s){return n(e,s)},r};Ei("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;fo(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});xt.Linear.easeNone=xt.none=xt.Linear.easeIn;fo("Elastic",pp("in"),pp("out"),pp());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(o){return o<t?n*o*o:o<i?n*Math.pow(o-1.5/e,2)+.75:o<r?n*(o-=2.25/e)*o+.9375:n*Math.pow(o-2.625/e,2)+.984375};fo("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);fo("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});fo("Circ",function(n){return-(xE(1-n*n)-1)});fo("Sine",function(n){return n===1?1:-lR(n*aR)+1});fo("Back",mp("in"),mp("out"),mp());xt.SteppedEase=xt.steps=Ki.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,a=1-Pt;return function(o){return((r*Fc(0,a,o)|0)+s)*i}}};fc.ease=xt["quad.out"];Ei("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return u0+=n+","+n+"Params,"});var jE=function(e,t){this.id=oR++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:RE,this.set=t?t.getSetter:m0},gc=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Rl(this,+t.duration,1,1),this.data=t.data,Vt&&(this._ctx=Vt,Vt.data.push(this)),mc||Hi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Rl(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Cl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Ih(this,i),!s._dp||s.parent||LE(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Gr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Pt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),CE(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+vx(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+vx(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?Al(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Pt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Zd(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Pt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Fc(-Math.abs(this._delay),o,s),r!==!1),Nh(this),xR(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Cl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Pt,a;if(s)for(this._tTime-=Pt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+Pt){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Xt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Gr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Mi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Zd(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=mR);var r=On;return On=i,f0(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),On=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,xx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,xx(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(nr(this,i),Mi(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Mi(r)),this._dur||(this._zTime=-Pt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Pt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-Pt)},e.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=nn(i)?i:PE,l=function(){var c=r.then;r.then=null,s&&s(),nn(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),a(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){_u(this)},n}();Zi(gc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pt,_prom:0,_ps:!1,_rts:1});var mi=function(n){vE(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Mi(i.sortChildren),$t&&Gr(i.parent||$t,ss(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&NE(ss(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return Fu(0,arguments,this),this},t.from=function(r,s,a){return Fu(1,arguments,this),this},t.fromTo=function(r,s,a,o){return Fu(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Ou(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new dn(r,s,nr(this,a),1),this},t.call=function(r,s,a){return Gr(this,dn.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,u,c){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new dn(r,a,nr(this,l)),this},t.staggerFrom=function(r,s,a,o,l,u,c){return a.runBackwards=1,Ou(a).immediateRender=Mi(a.immediateRender),this.staggerTo(r,s,a,o,l,u,c)},t.staggerFromTo=function(r,s,a,o,l,u,c,d){return o.startAt=a,Ou(o).immediateRender=Mi(o.immediateRender),this.staggerTo(r,s,o,l,u,c,d)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Xt(r),d=this._zTime<0!=r<0&&(this._initted||!u),f,h,g,v,_,p,m,S,y,E,T,x;if(this!==$t&&c>l&&r>=0&&(c=l),c!==this._tTime||a||d){if(o!==this._time&&u&&(c+=this._time-o,r+=this._time-o),f=c,y=this._start,S=this._ts,p=!S,d&&(u||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,_=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,a);if(f=Xt(c%_),c===l?(v=this._repeat,f=u):(E=Xt(c/_),v=~~E,v&&v===E&&(f=u,v--),f>u&&(f=u)),E=Al(this._tTime,_),!o&&this._tTime&&E!==v&&this._tTime-E*_-this._dur<=0&&(E=v),T&&v&1&&(f=u-f,x=1),v!==E&&!this._lock){var M=T&&E&1,P=M===(T&&v&1);if(v<E&&(M=!M),o=M?0:c%u?u:c,this._lock=1,this.render(o||(x?0:Xt(v*_)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&Wi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=v),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,P&&(this._lock=2,o=M?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=ER(this,Xt(o),Xt(f)),m&&(c-=f-(f=m._start))),this._tTime=c,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&c&&u&&!s&&!E&&(Wi(this,"onStart"),this._tTime!==c))return this;if(f>=o&&r>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&m!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!p){m=0,g&&(c+=this._zTime=-Pt);break}}h=g}else{h=this._last;for(var R=r<0?r:f;h;){if(g=h._prev,(h._act||R<=h._end)&&h._ts&&m!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(R-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(R-h._start)*h._ts,s,a||On&&f0(h)),f!==this._time||!this._ts&&!p){m=0,g&&(c+=this._zTime=R?-Pt:Pt);break}}h=g}}if(m&&!s&&(this.pause(),m.render(f>=o?0:-Pt)._zTime=f>=o?1:-1,this._ts))return this._start=y,Nh(this),this.render(r,s,a);this._onUpdate&&!s&&Wi(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&ha(this,1),!s&&!(r<0&&!o)&&(c||o||!l)&&(Wi(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(Ts(s)||(s=nr(this,s,r)),!(r instanceof gc)){if(Zn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Pn(r))return this.addLabel(r,s);if(nn(r))r=dn.delayedCall(0,r);else return this}return this!==r?Gr(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-cr);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof dn?s&&l.push(u):(a&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,a)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return Pn(r)?this.removeLabel(r):nn(r)?this.killTweensOf(r):(r.parent===this&&Lh(this,r),r===this._recent&&(this._recent=this._last),Wa(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xt(Hi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=nr(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=dn.delayedCall(0,s||hc,a);return o.data="isPause",this._hasPause=1,Gr(this,o,nr(this,r))},t.removePause=function(r){var s=this._first;for(r=nr(this,r);s;)s._start===r&&s.data==="isPause"&&ha(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Ws!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=fr(r),l=this._first,u=Ts(s),c;l;)l instanceof dn?gR(l._targets,o)&&(u?(!Ws||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(c=l.getTweensOf(o,s)).length&&a.push.apply(a,c),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=nr(a,r),l=s,u=l.startAt,c=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=dn.to(a,Zi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||Pt,onStart:function(){if(a.pause(),!h){var _=s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());g._dur!==_&&Rl(g,_,0,1).render(g._time,!0,!0),h=1}c&&c.apply(g,d||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,Zi({startAt:{time:nr(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Sx(this,nr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Sx(this,nr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Pt)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(r=Xt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(u in l)l[u]>=a&&(l[u]+=r);return Wa(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Wa(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=cr,u,c,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(d=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Gr(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(s-=c,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Xt(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=u;Rl(a,a===$t&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if($t._ts&&(CE($t,Zd(r,$t)),AE=Hi.frame),Hi.frame>=gx){gx+=ji.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&ji.autoSleep&&Hi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Hi.sleep()}}},e}(gc);Zi(mi.prototype,{_lock:0,_hasPause:0,_forcing:0});var zR=function(e,t,i,r,s,a,o){var l=new Ti(this._pt,e,t,0,1,JE,null,s),u=0,c=0,d,f,h,g,v,_,p,m;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=pc(r)),a&&(m=[i,r],a(m,e,t),i=m[0],r=m[1]),f=i.match(fp)||[];d=fp.exec(r);)g=d[0],v=r.substring(u,d.index),h?h=(h+1)%5:v.substr(-5)==="rgba("&&(h=1),g!==f[c++]&&(_=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:v||c===1?v:",",s:_,c:g.charAt(1)==="="?ol(_,g)-_:parseFloat(g)-_,m:h&&h<4?Math.round:0},u=fp.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=o,(ME.test(r)||p)&&(l.e=0),this._pt=l,l},d0=function(e,t,i,r,s,a,o,l,u,c){nn(r)&&(r=r(s||0,e,a));var d=e[t],f=i!=="get"?i:nn(d)?u?e[t.indexOf("set")||!nn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():d,h=nn(d)?u?XR:ZE:p0,g;if(Pn(r)&&(~r.indexOf("random(")&&(r=pc(r)),r.charAt(1)==="="&&(g=ol(f,r)+(jn(f)||0),(g||g===0)&&(r=g))),!c||f!==r||ng)return!isNaN(f*r)&&r!==""?(g=new Ti(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?$R:QE,0,h),u&&(g.fp=u),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&o0(t,r),zR.call(this,e,t,f,r,h,l||ji.stringFilter,u))},HR=function(e,t,i,r,s){if(nn(e)&&(e=ku(e,s,t,i,r)),!Kr(e)||e.style&&e.nodeType||Zn(e)||SE(e))return Pn(e)?ku(e,s,t,i,r):e;var a={},o;for(o in e)a[o]=ku(e[o],s,t,i,r);return a},qE=function(e,t,i,r,s,a){var o,l,u,c;if(ki[e]&&(o=new ki[e]).init(s,o.rawVars?t[e]:HR(t[e],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new Ti(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==Qo))for(u=i._ptLookup[i._targets.indexOf(s)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Ws,ng,h0=function n(e,t,i){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,g=e._dur,v=e._startAt,_=e._targets,p=e.parent,m=p&&p.data==="nested"?p.vars.targets:_,S=e._overwrite==="auto"&&!i0,y=e.timeline,E=r.easeReverse||d,T,x,M,P,R,L,U,X,N,G,$,F,z;if(y&&(!f||!s)&&(s="none"),e._ease=Xa(s,fc.ease),e._rEase=E&&(Xa(E)||e._ease),e._from=!y&&!!r.runBackwards,e._from&&(e.ratio=1),!y||f&&!r.stagger){if(X=_[0]?Va(_[0]).harness:0,F=X&&r[X.prop],T=Kd(r,l0),v&&(v._zTime<0&&v.progress(1),t<0&&c&&o&&!h?v.render(-1,!0):v.revert(c&&g?od:pR),v._lazy=0),a){if(ha(e._startAt=dn.set(_,Zi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!v&&Mi(l),startAt:null,delay:0,onUpdate:u&&function(){return Wi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(On||!o&&!h)&&e._startAt.revert(od),o&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&g&&!v){if(t&&(o=!1),M=Zi({overwrite:!1,data:"isFromStart",lazy:o&&!v&&Mi(l),immediateRender:o,stagger:0,parent:p},T),F&&(M[X.prop]=F),ha(e._startAt=dn.set(_,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(On?e._startAt.revert(od):e._startAt.render(-1,!0)),e._zTime=t,!o)n(e._startAt,Pt,Pt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Mi(l)||l&&!g,x=0;x<_.length;x++){if(R=_[x],U=R._gsap||c0(_)[x]._gsap,e._ptLookup[x]=G={},Zm[U.id]&&sa.length&&qd(),$=m===_?x:m.indexOf(R),X&&(N=new X).init(R,F||T,e,$,m)!==!1&&(e._pt=P=new Ti(e._pt,R,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(k){G[k]=P}),N.priority&&(L=1)),!X||F)for(M in T)ki[M]&&(N=qE(M,T,e,$,R,m))?N.priority&&(L=1):G[M]=P=d0.call(e,R,M,"get",T[M],$,m,0,r.stringFilter);e._op&&e._op[x]&&e.kill(R,e._op[x]),S&&e._pt&&(Ws=e,$t.killTweensOf(R,G,e.globalTime(t)),z=!e.parent,Ws=0),e._pt&&l&&(Zm[U.id]=1)}L&&eT(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!z,f&&t<=0&&y.render(cr,!0,!0)},GR=function(e,t,i,r,s,a,o,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,d,f,h;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(c=f[h][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return ng=1,e.vars[t]="+=0",h0(e,o),ng=0,l?dc(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(h=u.length;h--;)d=u[h],c=d._pt||d,c.s=(r||r===0)&&!s?r:c.s+(r||0)+a*c.c,c.c=i-c.s,d.e&&(d.e=rn(i)+jn(d.e)),d.b&&(d.b=c.s+jn(d.b))},VR=function(e,t){var i=e[0]?Va(e[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return t;s=wl({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},WR=function(e,t,i,r){var s=t.ease||r||"power1.inOut",a,o;if(Zn(t))o=i[e]||(i[e]=[]),t.forEach(function(l,u){return o.push({t:u/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},ku=function(e,t,i,r,s){return nn(e)?e.call(t,i,r,s):Pn(e)&&~e.indexOf("random(")?pc(e):e},Jd=u0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",KE={};Ei(Jd+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return KE[n]=1});Jd=Jd.split(",");var dn=function(n){vE(e,n);function e(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:Ou(r))||this;var l=o.vars,u=l.duration,c=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,v=l.defaults,_=l.scrollTrigger,p=r.parent||$t,m=(Zn(i)||SE(i)?Ts(i[0]):"length"in r)?[i]:fr(i),S,y,E,T,x,M,P,R;if(o._targets=m.length?c0(m):dc("GSAP target "+i+" not found. https://gsap.com",!ji.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,g||f||af(u)||af(c)){r=o.vars;var L=r.easeReverse||r.yoyoEase;if(S=o.timeline=new mi({data:"nested",defaults:v||{},targets:p&&p.data==="nested"?p.vars.targets:m}),S.kill(),S.parent=S._dp=ss(o),S._start=0,f||af(u)||af(c)){if(T=m.length,P=f&&FE(f),Kr(f))for(x in f)~Jd.indexOf(x)&&(R||(R={}),R[x]=f[x]);for(y=0;y<T;y++)E=Kd(r,KE),E.stagger=0,L&&(E.easeReverse=L),R&&wl(E,R),M=m[y],E.duration=+ku(u,ss(o),y,M,m),E.delay=(+ku(c,ss(o),y,M,m)||0)-o._delay,!f&&T===1&&E.delay&&(o._delay=c=E.delay,o._start+=c,E.delay=0),S.to(M,E,P?P(y,M,m):0),S._ease=xt.none;S.duration()?u=c=0:o.timeline=0}else if(g){Ou(Zi(S.vars.defaults,{ease:"none"})),S._ease=Xa(g.ease||r.ease||"none");var U=0,X,N,G;if(Zn(g))g.forEach(function($){return S.to(m,$,">")}),S.duration();else{E={};for(x in g)x==="ease"||x==="easeEach"||WR(x,g[x],E,g.easeEach);for(x in E)for(X=E[x].sort(function($,F){return $.t-F.t}),U=0,y=0;y<X.length;y++)N=X[y],G={ease:N.e,duration:(N.t-(y?X[y-1].t:0))/100*u},G[x]=N.v,S.to(m,G,U),U+=G.duration;S.duration()<u&&S.to({},{duration:u-S.duration()})}}u||o.duration(u=S.duration())}else o.timeline=0;return h===!0&&!i0&&(Ws=ss(o),$t.killTweensOf(m),Ws=0),Gr(p,ss(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(d||!u&&!g&&o._start===Xt(p._time)&&Mi(d)&&SR(ss(o))&&p.data!=="nested")&&(o._tTime=-Pt,o.render(Math.max(0,-c)||0)),_&&NE(ss(o),_),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,u=this._dur,c=r<0,d=r>l-Pt&&!c?l:r<Pt?0:r,f,h,g,v,_,p,m,S;if(!u)MR(this,r,s,a);else if(d!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=d,S=this.timeline,this._repeat){if(v=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(v*100+r,s,a);if(f=Xt(d%v),d===l?(g=this._repeat,f=u):(_=Xt(d/v),g=~~_,g&&g===_?(f=u,g--):f>u&&(f=u)),p=this._yoyo&&g&1,p&&(f=u-f),_=Al(this._tTime,v),f===o&&!a&&this._initted&&g===_)return this._tTime=d,this;g!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==v&&this._initted&&(this._lock=a=1,this.render(Xt(v*g),!0).invalidate()._lock=0)}if(!this._initted){if(IE(this,c?r:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==_))return this;if(u!==this._dur)return this.render(r,s,a)}if(this._rEase){var y=f<o;if(y!==this._inv){var E=y?o:u-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(y?-1:1)/E:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(f/u);if(this._from&&(this.ratio=m=1-m),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!_&&(Wi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(m,h.d),h=h._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&Qm(this,r,s,a),Wi(this,"onUpdate")),this._repeat&&g!==_&&this.vars.onRepeat&&!s&&this.parent&&Wi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(c&&!this._onUpdate&&Qm(this,r,!0,!0),(r||!u)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ha(this,1),!s&&!(c&&!o)&&(d||o||p)&&(Wi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){mc||Hi.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||h0(this,u),c=this._ease(u/this._dur),GR(this,r,s,a,o,c,u,l)?this.resetTo(r,s,a,o,1):(Ih(this,0),this.parent||DE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_u(this):this.scrollTrigger&&this.scrollTrigger.kill(!!On),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ws&&Ws.vars.overwrite!==!0)._first||_u(this),this.parent&&a!==this.timeline.totalDuration()&&Rl(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?fr(r):o,u=this._ptLookup,c=this._pt,d,f,h,g,v,_,p;if((!s||s==="all")&&vR(o,l))return s==="all"&&(this._pt=0),_u(this);for(d=this._op=this._op||[],s!=="all"&&(Pn(s)&&(v={},Ei(s,function(m){return v[m]=1}),s=v),s=VR(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){f=u[p],s==="all"?(d[p]=s,g=f,h={}):(h=d[p]=d[p]||{},g=s);for(v in g)_=f&&f[v],_&&((!("kill"in _.d)||_.d.kill(v)===!0)&&Lh(this,_,"_pt"),delete f[v]),h!=="all"&&(h[v]=1)}return this._initted&&!this._pt&&c&&_u(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Fu(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return Fu(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return $t.killTweensOf(r,s,a)},e}(gc);Zi(dn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ei("staggerTo,staggerFrom,staggerFromTo",function(n){dn[n]=function(){var e=new mi,t=Jm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var p0=function(e,t,i){return e[t]=i},ZE=function(e,t,i){return e[t](i)},XR=function(e,t,i,r){return e[t](r.fp,i)},YR=function(e,t,i){return e.setAttribute(t,i)},m0=function(e,t){return nn(e[t])?ZE:r0(e[t])&&e.setAttribute?YR:p0},QE=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},$R=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},JE=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},g0=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},jR=function(e,t,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,i),s=a},qR=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Lh(this,t,"_pt"):t.dep||(i=1),t=r;return!i},KR=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},eT=function(e){for(var t=e._pt,i,r,s,a;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=i}e._pt=s},Ti=function(){function n(t,i,r,s,a,o,l,u,c){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||QE,this.d=l||this,this.set=u||p0,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=KR,this.m=i,this.mt=s,this.tween=r},n}();Ei(u0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return l0[n]=1});Ki.TweenMax=Ki.TweenLite=dn;Ki.TimelineLite=Ki.TimelineMax=mi;$t=new mi({sortChildren:!1,defaults:fc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ji.stringFilter=YE;var Ya=[],ud={},ZR=[],Mx=0,QR=0,gp=function(e){return(ud[e]||ZR).map(function(t){return t()})},_c=function(){var e=Date.now(),t=[];e-Mx>2&&(gp("matchMediaInit"),Ya.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,u;for(o in r)a=kr.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,u=1);u&&(i.revert(),l&&t.push(i))}),gp("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Mx=e,gp("matchMedia"))},tT=function(){function n(t,i){this.selector=i&&eg(i),this.data=[],this._r=[],this.isReverted=!1,this.id=QR++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){nn(i)&&(s=r,r=i,i=nn);var a=this,o=function(){var u=Vt,c=a.selector,d;return u&&u!==a&&u.data.push(a),s&&(a.selector=eg(s)),Vt=a,d=r.apply(a,arguments),nn(d)&&a._r.push(d),Vt=u,a.selector=c,a.isReverted=!1,d};return a.last=o,i===nn?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var r=Vt;Vt=null,i(this),Vt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof dn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var o=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,d){return d.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof mi?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof dn)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Ya.length;a--;)Ya[a].id===this.id&&Ya.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(_c):o.removeEventListener("change",_c)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),JR=function(){function n(t){this.contexts=[],this.scope=t,Vt&&Vt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Kr(i)||(i={matches:i});var a=new tT(0,s||this.scope),o=a.conditions={},l,u,c;Vt&&!a.selector&&(a.selector=Vt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(u in i)u==="all"?c=1:(l=kr.matchMedia(i[u]),l&&(Ya.indexOf(a)<0&&Ya.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(_c):l.addEventListener("change",_c),(a._mqs||(a._mqs=[])).push(l)));return c&&r(a,function(d){return a.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),eh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return VE(r)})},timeline:function(e){return new mi(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,i,r){Pn(e)&&(e=fr(e)[0]);var s=Va(e||{}).get,a=i?PE:bE;return i==="native"&&(i=""),e&&(t?a((ki[t]&&ki[t].get||s)(e,t,i,r)):function(o,l,u){return a((ki[o]&&ki[o].get||s)(e,o,l,u))})},quickSetter:function(e,t,i){if(e=fr(e),e.length>1){var r=e.map(function(c){return bi.quickSetter(c,t,i)}),s=r.length;return function(c){for(var d=s;d--;)r[d](c)}}e=e[0]||{};var a=ki[t],o=Va(e),l=o.harness&&(o.harness.aliases||{})[t]||t,u=a?function(c){var d=new a;Qo._pt=0,d.init(e,i?c+i:c,Qo,0,[e]),d.render(1,d),Qo._pt&&g0(1,Qo)}:o.set(e,l);return a?u:function(c){return u(e,l,i?c+i:c,o,1)}},quickTo:function(e,t,i){var r,s=bi.to(e,Zi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,u,c){return s.resetTo(t,l,u,c)};return a.tween=s,a},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Xa(e.ease,fc.ease)),_x(fc,e||{})},config:function(e){return _x(ji,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!ki[o]&&!Ki[o]&&dc(t+" effect requires "+o+" plugin.")}),dp[t]=function(o,l,u){return i(fr(o),Zi(l||{},s),u)},a&&(mi.prototype[t]=function(o,l,u){return this.add(dp[t](o,Kr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){xt[e]=Xa(t)},parseEase:function(e,t){return arguments.length?Xa(e,t):xt},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new mi(e),r,s;for(i.smoothChildTiming=Mi(e.smoothChildTiming),$t.remove(i),i._dp=0,i._time=i._tTime=$t._time,r=$t._first;r;)s=r._next,(t||!(!r._dur&&r instanceof dn&&r.vars.onComplete===r._targets[0]))&&Gr(i,r,r._start-r._delay),r=s;return Gr($t,i,0),i},context:function(e,t){return e?new tT(e,t):Vt},matchMedia:function(e){return new JR(e)},matchMediaRefresh:function(){return Ya.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||_c()},addEventListener:function(e,t){var i=ud[e]||(ud[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=ud[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:PR,wrapYoyo:DR,distribute:FE,random:BE,snap:kE,normalize:bR,getUnit:jn,clamp:wR,splitColor:WE,toArray:fr,selector:eg,mapRange:HE,pipe:RR,unitize:CR,interpolate:LR,shuffle:OE},install:TE,effects:dp,ticker:Hi,updateRoot:mi.updateRoot,plugins:ki,globalTimeline:$t,core:{PropTween:Ti,globals:wE,Tween:dn,Timeline:mi,Animation:gc,getCache:Va,_removeLinkedListItem:Lh,reverting:function(){return On},context:function(e){return e&&Vt&&(Vt.data.push(e),e._ctx=Vt),Vt},suppressOverwrites:function(e){return i0=e}}};Ei("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return eh[n]=dn[n]});Hi.add(mi.updateRoot);Qo=eh.to({},{duration:0});var eC=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},tC=function(e,t){var i=e._targets,r,s,a;for(r in t)for(s=i.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=eC(a,r)),a&&a.modifier&&a.modifier(t[r],e,i[s],r))},_p=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,u;if(Pn(s)&&(l={},Ei(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}tC(o,s)}}}},bi=eh.registerPlugin({name:"attr",init:function(e,t,i,r,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)On?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},_p("roundProps",tg),_p("modifiers"),_p("snap",kE))||eh;dn.version=mi.version=bi.version="3.15.1";EE=1;s0()&&Cl();xt.Power0;xt.Power1;xt.Power2;xt.Power3;xt.Power4;xt.Linear;xt.Quad;xt.Cubic;xt.Quart;xt.Quint;xt.Strong;xt.Elastic;xt.Back;xt.SteppedEase;xt.Bounce;xt.Sine;xt.Expo;xt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ex,Xs,ll,_0,Ba,Tx,v0,nC=function(){return typeof window<"u"},ws={},Na=180/Math.PI,ul=Math.PI/180,_o=Math.atan2,wx=1e8,x0=/([A-Z])/g,iC=/(left|right|width|margin|padding|x)/i,rC=/[\s,\(]\S/,Vr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ig=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},sC=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},aC=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},oC=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},lC=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},nT=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},iT=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},uC=function(e,t,i){return e.style[t]=i},cC=function(e,t,i){return e.style.setProperty(t,i)},fC=function(e,t,i){return e._gsap[t]=i},dC=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},hC=function(e,t,i,r,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},pC=function(e,t,i,r,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},jt="transform",wi=jt+"Origin",mC=function n(e,t){var i=this,r=this.target,s=r.style,a=r._gsap;if(e in ws&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Vr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=os(r,o)}):this.tfm[e]=a.x?a[e]:os(r,e),e===wi&&(this.tfm.zOrigin=a.zOrigin);else return Vr.transform.split(",").forEach(function(o){return n.call(i,o,t)});if(this.props.indexOf(jt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(wi,t,"")),e=jt}(s||t)&&this.props.push(e,t,s[e])},rT=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},gC=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(x0,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=v0(),(!s||!s.isStart)&&!i[jt]&&(rT(i),r.zOrigin&&i[wi]&&(i[wi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},sT=function(e,t){var i={target:e,props:[],revert:gC,save:mC};return e._gsap||bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},aT,rg=function(e,t){var i=Xs.createElementNS?Xs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Xs.createElement(e);return i&&i.style?i:Xs.createElement(e)},Xi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(x0,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,bl(t)||t,1)||""},Ax="O,Moz,ms,Ms,Webkit".split(","),bl=function(e,t,i){var r=t||Ba,s=r.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ax[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Ax[a]:"")+e},sg=function(){nC()&&window.document&&(Ex=window,Xs=Ex.document,ll=Xs.documentElement,Ba=rg("div")||{style:{}},rg("div"),jt=bl(jt),wi=jt+"Origin",Ba.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",aT=!!bl("perspective"),v0=bi.core.reverting,_0=1)},Rx=function(e){var t=e.ownerSVGElement,i=rg("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ll.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ll.removeChild(i),s},Cx=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},oT=function(e){var t,i;try{t=e.getBBox()}catch{t=Rx(e),i=1}return t&&(t.width||t.height)||i||(t=Rx(e)),t&&!t.width&&!t.x&&!t.y?{x:+Cx(e,["x","cx","x1"])||0,y:+Cx(e,["y","cy","y1"])||0,width:0,height:0}:t},lT=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&oT(e))},pa=function(e,t){if(t){var i=e.style,r;t in ws&&t!==wi&&(t=jt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(x0,"-$1").toLowerCase())):i.removeAttribute(t)}},Ys=function(e,t,i,r,s,a){var o=new Ti(e._pt,t,i,0,1,a?iT:nT);return e._pt=o,o.b=r,o.e=s,e._props.push(i),o},bx={deg:1,rad:1,turn:1},_C={grid:1,flex:1},ma=function n(e,t,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=Ba.style,l=iC.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",g,v,_,p;if(r===a||!s||bx[r]||bx[a])return s;if(a!=="px"&&!f&&(s=n(e,t,i,"px")),p=e.getCTM&&lT(e),(h||a==="%")&&(ws[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[c],rn(h?s/g*d:s/100*g);if(o[l?"width":"height"]=d+(f?a:r),v=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,p&&(v=(e.ownerSVGElement||{}).parentNode),(!v||v===Xs||!v.appendChild)&&(v=Xs.body),_=v._gsap,_&&h&&_.width&&l&&_.time===Hi.time&&!_.uncache)return rn(s/_.width*d);if(h&&(t==="height"||t==="width")){var m=e.style[t];e.style[t]=d+r,g=e[c],m?e.style[t]=m:pa(e,t)}else(h||a==="%")&&!_C[Xi(v,"display")]&&(o.position=Xi(e,"position")),v===e&&(o.position="static"),v.appendChild(Ba),g=Ba[c],v.removeChild(Ba),o.position="absolute";return l&&h&&(_=Va(v),_.time=Hi.time,_.width=v[c]),rn(f?g*s/d:g&&s?d/g*s:0)},os=function(e,t,i,r){var s;return _0||sg(),t in Vr&&t!=="transform"&&(t=Vr[t],~t.indexOf(",")&&(t=t.split(",")[0])),ws[t]&&t!=="transform"?(s=xc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:nh(Xi(e,wi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=th[t]&&th[t](e,t,i)||Xi(e,t)||RE(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ma(e,t,s,i)+i:s},vC=function(e,t,i,r){if(!i||i==="none"){var s=bl(t,e,1),a=s&&Xi(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=Xi(e,"borderTopColor"))}var o=new Ti(this._pt,e.style,t,0,1,JE),l=0,u=0,c,d,f,h,g,v,_,p,m,S,y,E;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Xi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(v=e.style[t],e.style[t]=r,r=Xi(e,t)||r,v?e.style[t]=v:pa(e,t)),c=[i,r],YE(c),i=c[0],r=c[1],f=i.match(Zo)||[],E=r.match(Zo)||[],E.length){for(;d=Zo.exec(r);)_=d[0],m=r.substring(l,d.index),g?g=(g+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(g=1),_!==(v=f[u++]||"")&&(h=parseFloat(v)||0,y=v.substr((h+"").length),_.charAt(1)==="="&&(_=ol(h,_)+y),p=parseFloat(_),S=_.substr((p+"").length),l=Zo.lastIndex-S.length,S||(S=S||ji.units[t]||y,l===r.length&&(r+=S,o.e+=S)),y!==S&&(h=ma(e,t,v,S)||0),o._pt={_next:o._pt,p:m||u===1?m:",",s:h,c:p-h,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?iT:nT;return ME.test(r)&&(o.e=0),this._pt=o,o},Px={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},xC=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Px[i]||i,t[1]=Px[r]||r,t.join(" ")},SC=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,a=i._gsap,o,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)o=s[u],ws[o]&&(l=1,o=o==="transformOrigin"?wi:jt),pa(i,o);l&&(pa(i,jt),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",xc(i,1),a.uncache=1,rT(r)))}},th={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Ti(e._pt,t,i,0,0,SC);return a.u=r,a.pr=-10,a.tween=s,e._props.push(i),1}}},vc=[1,0,0,1,0,0],uT={},cT=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Dx=function(e){var t=Xi(e,jt);return cT(t)?vc:t.substr(7).match(yE).map(rn)},S0=function(e,t){var i=e._gsap||Va(e),r=e.style,s=Dx(e),a,o,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?vc:s):(s===vc&&!e.offsetParent&&e!==ll&&!i.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,o=e.nextElementSibling,ll.appendChild(e)),s=Dx(e),l?r.display=l:pa(e,"display"),u&&(o?a.insertBefore(e,o):a?a.appendChild(e):ll.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ag=function(e,t,i,r,s,a){var o=e._gsap,l=s||S0(e,!0),u=o.xOrigin||0,c=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],g=l[1],v=l[2],_=l[3],p=l[4],m=l[5],S=t.split(" "),y=parseFloat(S[0])||0,E=parseFloat(S[1])||0,T,x,M,P;i?l!==vc&&(x=h*_-g*v)&&(M=y*(_/x)+E*(-v/x)+(v*m-_*p)/x,P=y*(-g/x)+E*(h/x)-(h*m-g*p)/x,y=M,E=P):(T=oT(e),y=T.x+(~S[0].indexOf("%")?y/100*T.width:y),E=T.y+(~(S[1]||S[0]).indexOf("%")?E/100*T.height:E)),r||r!==!1&&o.smooth?(p=y-u,m=E-c,o.xOffset=d+(p*h+m*v)-p,o.yOffset=f+(p*g+m*_)-m):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=E,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!i,e.style[wi]="0px 0px",a&&(Ys(a,o,"xOrigin",u,y),Ys(a,o,"yOrigin",c,E),Ys(a,o,"xOffset",d,o.xOffset),Ys(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+E)},xc=function(e,t){var i=e._gsap||new jE(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),u=Xi(e,wi)||"0",c,d,f,h,g,v,_,p,m,S,y,E,T,x,M,P,R,L,U,X,N,G,$,F,z,k,C,K,ce,Oe,q,le;return c=d=f=v=_=p=m=S=y=0,h=g=1,i.svg=!!(e.getCTM&&lT(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[jt]!=="none"?l[jt]:"")),r.scale=r.rotate=r.translate="none"),x=S0(e,i.svg),i.svg&&(i.uncache?(z=e.getBBox(),u=i.xOrigin-z.x+"px "+(i.yOrigin-z.y)+"px",F=""):F=!t&&e.getAttribute("data-svg-origin"),ag(e,F||u,!!F||i.originIsAbsolute,i.smooth!==!1,x)),E=i.xOrigin||0,T=i.yOrigin||0,x!==vc&&(L=x[0],U=x[1],X=x[2],N=x[3],c=G=x[4],d=$=x[5],x.length===6?(h=Math.sqrt(L*L+U*U),g=Math.sqrt(N*N+X*X),v=L||U?_o(U,L)*Na:0,m=X||N?_o(X,N)*Na+v:0,m&&(g*=Math.abs(Math.cos(m*ul))),i.svg&&(c-=E-(E*L+T*X),d-=T-(E*U+T*N))):(le=x[6],Oe=x[7],C=x[8],K=x[9],ce=x[10],q=x[11],c=x[12],d=x[13],f=x[14],M=_o(le,ce),_=M*Na,M&&(P=Math.cos(-M),R=Math.sin(-M),F=G*P+C*R,z=$*P+K*R,k=le*P+ce*R,C=G*-R+C*P,K=$*-R+K*P,ce=le*-R+ce*P,q=Oe*-R+q*P,G=F,$=z,le=k),M=_o(-X,ce),p=M*Na,M&&(P=Math.cos(-M),R=Math.sin(-M),F=L*P-C*R,z=U*P-K*R,k=X*P-ce*R,q=N*R+q*P,L=F,U=z,X=k),M=_o(U,L),v=M*Na,M&&(P=Math.cos(M),R=Math.sin(M),F=L*P+U*R,z=G*P+$*R,U=U*P-L*R,$=$*P-G*R,L=F,G=z),_&&Math.abs(_)+Math.abs(v)>359.9&&(_=v=0,p=180-p),h=rn(Math.sqrt(L*L+U*U+X*X)),g=rn(Math.sqrt($*$+le*le)),M=_o(G,$),m=Math.abs(M)>2e-4?M*Na:0,y=q?1/(q<0?-q:q):0),i.svg&&(F=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!cT(Xi(e,jt)),F&&e.setAttribute("transform",F))),Math.abs(m)>90&&Math.abs(m)<270&&(s?(h*=-1,m+=v<=0?180:-180,v+=v<=0?180:-180):(g*=-1,m+=m<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=rn(h),i.scaleY=rn(g),i.rotation=rn(v)+o,i.rotationX=rn(_)+o,i.rotationY=rn(p)+o,i.skewX=m+o,i.skewY=S+o,i.transformPerspective=y+a,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[wi]=nh(u)),i.xOffset=i.yOffset=0,i.force3D=ji.force3D,i.renderTransform=i.svg?MC:aT?fT:yC,i.uncache=0,i},nh=function(e){return(e=e.split(" "))[0]+" "+e[1]},vp=function(e,t,i){var r=jn(t);return rn(parseFloat(t)+parseFloat(ma(e,"x",i+"px",r)))+r},yC=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,fT(e,t)},wa="0deg",nu="0px",Aa=") ",fT=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,u=i.rotation,c=i.rotationY,d=i.rotationX,f=i.skewX,h=i.skewY,g=i.scaleX,v=i.scaleY,_=i.transformPerspective,p=i.force3D,m=i.target,S=i.zOrigin,y="",E=p==="auto"&&e&&e!==1||p===!0;if(S&&(d!==wa||c!==wa)){var T=parseFloat(c)*ul,x=Math.sin(T),M=Math.cos(T),P;T=parseFloat(d)*ul,P=Math.cos(T),a=vp(m,a,x*P*-S),o=vp(m,o,-Math.sin(T)*-S),l=vp(m,l,M*P*-S+S)}_!==nu&&(y+="perspective("+_+Aa),(r||s)&&(y+="translate("+r+"%, "+s+"%) "),(E||a!==nu||o!==nu||l!==nu)&&(y+=l!==nu||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Aa),u!==wa&&(y+="rotate("+u+Aa),c!==wa&&(y+="rotateY("+c+Aa),d!==wa&&(y+="rotateX("+d+Aa),(f!==wa||h!==wa)&&(y+="skew("+f+", "+h+Aa),(g!==1||v!==1)&&(y+="scale("+g+", "+v+Aa),m.style[jt]=y||"translate(0, 0)"},MC=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,u=i.skewX,c=i.skewY,d=i.scaleX,f=i.scaleY,h=i.target,g=i.xOrigin,v=i.yOrigin,_=i.xOffset,p=i.yOffset,m=i.forceCSS,S=parseFloat(a),y=parseFloat(o),E,T,x,M,P;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=ul,u*=ul,E=Math.cos(l)*d,T=Math.sin(l)*d,x=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=ul,P=Math.tan(u-c),P=Math.sqrt(1+P*P),x*=P,M*=P,c&&(P=Math.tan(c),P=Math.sqrt(1+P*P),E*=P,T*=P)),E=rn(E),T=rn(T),x=rn(x),M=rn(M)):(E=d,M=f,T=x=0),(S&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(S=ma(h,"x",a,"px"),y=ma(h,"y",o,"px")),(g||v||_||p)&&(S=rn(S+g-(g*E+v*x)+_),y=rn(y+v-(g*T+v*M)+p)),(r||s)&&(P=h.getBBox(),S=rn(S+r/100*P.width),y=rn(y+s/100*P.height)),P="matrix("+E+","+T+","+x+","+M+","+S+","+y+")",h.setAttribute("transform",P),m&&(h.style[jt]=P)},EC=function(e,t,i,r,s){var a=360,o=Pn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Na:1),u=l-r,c=r+u+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),d==="cw"&&u<0?u=(u+a*wx)%a-~~(u/a)*a:d==="ccw"&&u>0&&(u=(u-a*wx)%a-~~(u/a)*a)),e._pt=f=new Ti(e._pt,t,i,r,u,sC),f.e=c,f.u="deg",e._props.push(i),f},Lx=function(e,t){for(var i in t)e[i]=t[i];return e},TC=function(e,t,i){var r=Lx({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,u,c,d,f,h,g;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),a[jt]=t,o=xc(i,1),pa(i,jt),i.setAttribute("transform",u)):(u=getComputedStyle(i)[jt],a[jt]=t,o=xc(i,1),a[jt]=u);for(l in ws)u=r[l],c=o[l],u!==c&&s.indexOf(l)<0&&(h=jn(u),g=jn(c),d=h!==g?ma(i,l,u,g):parseFloat(u),f=parseFloat(c),e._pt=new Ti(e._pt,o,l,d,f-d,ig),e._pt.u=g||0,e._props.push(l));Lx(o,r)};Ei("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",a=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(o){return e<2?n+o:"border"+o+n});th[e>1?"border"+n:n]=function(o,l,u,c,d){var f,h;if(arguments.length<4)return f=a.map(function(g){return os(o,g,u)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(c+"").split(" "),h={},a.forEach(function(g,v){return h[g]=f[v]=f[v]||f[(v-1)/2|0]}),o.init(l,h,d)}});var dT={name:"css",register:sg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var a=this._props,o=e.style,l=i.vars.startAt,u,c,d,f,h,g,v,_,p,m,S,y,E,T,x,M,P;_0||sg(),this.styles=this.styles||sT(e),M=this.styles.props,this.tween=i;for(v in t)if(v!=="autoRound"&&(c=t[v],!(ki[v]&&qE(v,t,i,r,e,s)))){if(h=typeof c,g=th[v],h==="function"&&(c=c.call(i,r,e,s),h=typeof c),h==="string"&&~c.indexOf("random(")&&(c=pc(c)),g)g(this,e,v,c,i)&&(x=1);else if(v.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(v)+"").trim(),c+="",aa.lastIndex=0,aa.test(u)||(_=jn(u),p=jn(c),p?_!==p&&(u=ma(e,v,u,p)+p):_&&(c+=_)),this.add(o,"setProperty",u,c,r,s,0,0,v),a.push(v),M.push(v,0,o[v]);else if(h!=="undefined"){if(l&&v in l?(u=typeof l[v]=="function"?l[v].call(i,r,e,s):l[v],Pn(u)&&~u.indexOf("random(")&&(u=pc(u)),jn(u+"")||u==="auto"||(u+=ji.units[v]||jn(os(e,v))||""),(u+"").charAt(1)==="="&&(u=os(e,v))):u=os(e,v),f=parseFloat(u),m=h==="string"&&c.charAt(1)==="="&&c.substr(0,2),m&&(c=c.substr(2)),d=parseFloat(c),v in Vr&&(v==="autoAlpha"&&(f===1&&os(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),Ys(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),v!=="scale"&&v!=="transform"&&(v=Vr[v],~v.indexOf(",")&&(v=v.split(",")[0]))),S=v in ws,S){if(this.styles.save(v),P=c,h==="string"&&c.substring(0,6)==="var(--"){if(c=Xi(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=c,c=Xi(e,"perspective"),R?e.style.perspective=R:pa(e,"perspective")}d=parseFloat(c)}if(y||(E=e._gsap,E.renderTransform&&!t.parseTransform||xc(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,y=this._pt=new Ti(this._pt,o,jt,0,1,E.renderTransform,E,0,-1),y.dep=1),v==="scale")this._pt=new Ti(this._pt,E,"scaleY",E.scaleY,(m?ol(E.scaleY,m+d):d)-E.scaleY||0,ig),this._pt.u=0,a.push("scaleY",v),v+="X";else if(v==="transformOrigin"){M.push(wi,0,o[wi]),c=xC(c),E.svg?ag(e,c,0,T,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==E.zOrigin&&Ys(this,E,"zOrigin",E.zOrigin,p),Ys(this,o,v,nh(u),nh(c)));continue}else if(v==="svgOrigin"){ag(e,c,1,T,0,this);continue}else if(v in uT){EC(this,E,v,f,m?ol(f,m+c):c);continue}else if(v==="smoothOrigin"){Ys(this,E,"smooth",E.smooth,c);continue}else if(v==="force3D"){E[v]=c;continue}else if(v==="transform"){TC(this,c,e);continue}}else v in o||(v=bl(v)||v);if(S||(d||d===0)&&(f||f===0)&&!rC.test(c)&&v in o)_=(u+"").substr((f+"").length),d||(d=0),p=jn(c)||(v in ji.units?ji.units[v]:_),_!==p&&(f=ma(e,v,u,p)),this._pt=new Ti(this._pt,S?E:o,v,f,(m?ol(f,m+d):d)-f,!S&&(p==="px"||v==="zIndex")&&t.autoRound!==!1?lC:ig),this._pt.u=p||0,S&&P!==c?(this._pt.b=u,this._pt.e=P,this._pt.r=oC):_!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=aC);else if(v in o)vC.call(this,e,v,u,m?m+c:c);else if(v in e)this.add(e,v,u||e[v],m?m+c:c,r,s);else if(v!=="parseTransform"){o0(v,c);continue}S||(v in o?M.push(v,0,o[v]):typeof e[v]=="function"?M.push(v,2,e[v]()):M.push(v,1,u||e[v])),a.push(v)}}x&&eT(this)},render:function(e,t){if(t.tween._time||!v0())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:os,aliases:Vr,getSetter:function(e,t,i){var r=Vr[t];return r&&r.indexOf(",")<0&&(t=r),t in ws&&t!==wi&&(e._gsap.x||os(e,"x"))?i&&Tx===i?t==="scale"?dC:fC:(Tx=i||{})&&(t==="scale"?hC:pC):e.style&&!r0(e.style[t])?uC:~t.indexOf("-")?cC:m0(e,t)},core:{_removeProperty:pa,_getMatrix:S0}};bi.utils.checkPrefix=bl;bi.core.getStyleSaver=sT;(function(n,e,t,i){var r=Ei(n+","+e+","+t,function(s){ws[s]=1});Ei(e,function(s){ji.units[s]="deg",uT[s]=1}),Vr[r[13]]=n+","+e,Ei(i,function(s){var a=s.split(":");Vr[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ei("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){ji.units[n]="px"});bi.registerPlugin(dT);var Ye=bi.registerPlugin(dT)||bi;Ye.core.Tween;function wC(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function AC(n,e,t){return e&&wC(n.prototype,e),n}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nn,cd,gi,$s,js,cl,hT,Ia,fl,pT,hs,yr,mT,gT=function(){return Nn||typeof window<"u"&&(Nn=window.gsap)&&Nn.registerPlugin&&Nn},_T=1,Jo=[],lt=[],qr=[],Bu=Date.now,og=function(e,t){return t},RC=function(){var e=fl.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,lt),r.push.apply(r,qr),lt=i,qr=r,og=function(a,o){return t[a](o)}},oa=function(e,t){return~qr.indexOf(e)&&qr[qr.indexOf(e)+1][t]},zu=function(e){return!!~pT.indexOf(e)},ii=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},ni=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},of="scrollLeft",lf="scrollTop",lg=function(){return hs&&hs.isPressed||lt.cache++},ih=function(e,t){var i=function r(s){if(s||s===0){_T&&gi.history.scrollRestoration!=="manual"&&(gi.history.scrollRestoration="manual");var a=hs&&hs.isPressed;s=r.v=Math.round(s)||(hs&&hs.iOS?1:0),e(s),r.cacheID=lt.cache,a&&og("ss",s)}else(t||lt.cache!==r.cacheID||og("ref"))&&(r.cacheID=lt.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},ui={s:of,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ih(function(n){return arguments.length?gi.scrollTo(n,Sn.sc()):gi.pageXOffset||$s[of]||js[of]||cl[of]||0})},Sn={s:lf,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ui,sc:ih(function(n){return arguments.length?gi.scrollTo(ui.sc(),n):gi.pageYOffset||$s[lf]||js[lf]||cl[lf]||0})},hi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Nn.utils.toArray)(e)[0]||(typeof e=="string"&&Nn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},CC=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},ga=function(e,t){var i=t.s,r=t.sc;zu(e)&&(e=$s.scrollingElement||js);var s=lt.indexOf(e),a=r===Sn.sc?1:2;!~s&&(s=lt.push(e)-1),lt[s+a]||ii(e,"scroll",lg);var o=lt[s+a],l=o||(lt[s+a]=ih(oa(e,i),!0)||(zu(e)?r:ih(function(u){return arguments.length?e[i]=u:e[i]})));return l.target=e,o||(l.smooth=Nn.getProperty(e,"scrollBehavior")==="smooth"),l},ug=function(e,t,i){var r=e,s=e,a=Bu(),o=a,l=t||50,u=Math.max(500,l*3),c=function(g,v){var _=Bu();v||_-a>l?(s=r,r=g,o=a,a=_):i?r+=g:r=s+(g-s)/(_-o)*(a-o)},d=function(){s=r=i?0:r,o=a=0},f=function(g){var v=o,_=s,p=Bu();return(g||g===0)&&g!==r&&c(g),a===o||p-o>u?0:(r+(i?_:-_))/((i?p:a)-v)*1e3};return{update:c,reset:d,getVelocity:f}},iu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Nx=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},vT=function(){fl=Nn.core.globals().ScrollTrigger,fl&&fl.core&&RC()},xT=function(e){return Nn=e||gT(),!cd&&Nn&&typeof document<"u"&&document.body&&(gi=window,$s=document,js=$s.documentElement,cl=$s.body,pT=[gi,$s,js,cl],Nn.utils.clamp,mT=Nn.core.context||function(){},Ia="onpointerenter"in cl?"pointer":"mouse",hT=an.isTouch=gi.matchMedia&&gi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,yr=an.eventTypes=("ontouchstart"in js?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in js?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return _T=0},500),cd=1),fl||vT(),cd};ui.op=Sn;lt.cache=0;var an=function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){cd||xT(Nn)||console.warn("Please gsap.registerPlugin(Observer)"),fl||vT();var r=i.tolerance,s=i.dragMinimum,a=i.type,o=i.target,l=i.lineHeight,u=i.debounce,c=i.preventDefault,d=i.onStop,f=i.onStopDelay,h=i.ignore,g=i.wheelSpeed,v=i.event,_=i.onDragStart,p=i.onDragEnd,m=i.onDrag,S=i.onPress,y=i.onRelease,E=i.onRight,T=i.onLeft,x=i.onUp,M=i.onDown,P=i.onChangeX,R=i.onChangeY,L=i.onChange,U=i.onToggleX,X=i.onToggleY,N=i.onHover,G=i.onHoverEnd,$=i.onMove,F=i.ignoreCheck,z=i.isNormalizer,k=i.onGestureStart,C=i.onGestureEnd,K=i.onWheel,ce=i.onEnable,Oe=i.onDisable,q=i.onClick,le=i.scrollSpeed,he=i.capture,Ee=i.allowClicks,pe=i.lockAxis,De=i.onLockAxis;this.target=o=hi(o)||js,this.vars=i,h&&(h=Nn.utils.toArray(h)),r=r||1e-9,s=s||0,g=g||1,le=le||1,a=a||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(gi.getComputedStyle(cl).lineHeight)||22);var vt,we,je,Ie,He,ut,ct,Z=this,ze=0,qe=0,Pe=i.passive||!c&&i.passive!==!1,Ve=ga(o,ui),it=ga(o,Sn),Mt=Ve(),B=it(),nt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&yr[0]==="pointerdown",ft=zu(o),Xe=o.ownerDocument||$s,ae=[0,0,0],$e=[0,0,0],be=0,Be=function(){return be=Bu()},b=function(xe,se){return(Z.event=xe)&&h&&CC(xe.target,h)||se&&nt&&xe.pointerType!=="touch"||F&&F(xe,se)},w=function(){Z._vx.reset(),Z._vy.reset(),we.pause(),d&&d(Z)},H=function(){var xe=Z.deltaX=Nx(ae),se=Z.deltaY=Nx($e),ne=Math.abs(xe)>=r,ye=Math.abs(se)>=r;L&&(ne||ye)&&L(Z,xe,se,ae,$e),ne&&(E&&Z.deltaX>0&&E(Z),T&&Z.deltaX<0&&T(Z),P&&P(Z),U&&Z.deltaX<0!=ze<0&&U(Z),ze=Z.deltaX,ae[0]=ae[1]=ae[2]=0),ye&&(M&&Z.deltaY>0&&M(Z),x&&Z.deltaY<0&&x(Z),R&&R(Z),X&&Z.deltaY<0!=qe<0&&X(Z),qe=Z.deltaY,$e[0]=$e[1]=$e[2]=0),(Ie||je)&&($&&$(Z),je&&(_&&je===1&&_(Z),m&&m(Z),je=0),Ie=!1),ut&&!(ut=!1)&&De&&De(Z),He&&(K(Z),He=!1),vt=0},oe=function(xe,se,ne){ae[ne]+=xe,$e[ne]+=se,Z._vx.update(xe),Z._vy.update(se),u?vt||(vt=requestAnimationFrame(H)):H()},re=function(xe,se){pe&&!ct&&(Z.axis=ct=Math.abs(xe)>Math.abs(se)?"x":"y",ut=!0),ct!=="y"&&(ae[2]+=xe,Z._vx.update(xe,!0)),ct!=="x"&&($e[2]+=se,Z._vy.update(se,!0)),u?vt||(vt=requestAnimationFrame(H)):H()},me=function(xe){if(!b(xe,1)){xe=iu(xe,c);var se=xe.clientX,ne=xe.clientY,ye=se-Z.x,ie=ne-Z.y,Re=Z.isDragging;Z.x=se,Z.y=ne,(Re||(ye||ie)&&(Math.abs(Z.startX-se)>=s||Math.abs(Z.startY-ne)>=s))&&(je||(je=Re?2:1),Re||(Z.isDragging=!0),re(ye,ie))}},Se=Z.onPress=function(ue){b(ue,1)||ue&&ue.button||(Z.axis=ct=null,we.pause(),Z.isPressed=!0,ue=iu(ue),ze=qe=0,Z.startX=Z.x=ue.clientX,Z.startY=Z.y=ue.clientY,Z._vx.reset(),Z._vy.reset(),ii(z?o:Xe,yr[1],me,Pe,!0),Z.deltaX=Z.deltaY=0,S&&S(Z))},Y=Z.onRelease=function(ue){if(!b(ue,1)){ni(z?o:Xe,yr[1],me,!0);var xe=!isNaN(Z.y-Z.startY),se=Z.isDragging,ne=se&&(Math.abs(Z.x-Z.startX)>3||Math.abs(Z.y-Z.startY)>3),ye=iu(ue);!ne&&xe&&(Z._vx.reset(),Z._vy.reset(),c&&Ee&&Nn.delayedCall(.08,function(){if(Bu()-be>300&&!ue.defaultPrevented){if(ue.target.click)ue.target.click();else if(Xe.createEvent){var ie=Xe.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,gi,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),ue.target.dispatchEvent(ie)}}})),Z.isDragging=Z.isGesturing=Z.isPressed=!1,d&&se&&!z&&we.restart(!0),je&&H(),p&&se&&p(Z),y&&y(Z,ne)}},te=function(xe){return xe.touches&&xe.touches.length>1&&(Z.isGesturing=!0)&&k(xe,Z.isDragging)},de=function(){return(Z.isGesturing=!1)||C(Z)},I=function(xe){if(!b(xe)){var se=Ve(),ne=it();oe((se-Mt)*le,(ne-B)*le,1),Mt=se,B=ne,d&&we.restart(!0)}},ee=function(xe){if(!b(xe)){xe=iu(xe,c),K&&(He=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?gi.innerHeight:1)*g;oe(xe.deltaX*se,xe.deltaY*se,0),d&&!z&&we.restart(!0)}},J=function(xe){if(!b(xe)){var se=xe.clientX,ne=xe.clientY,ye=se-Z.x,ie=ne-Z.y;Z.x=se,Z.y=ne,Ie=!0,d&&we.restart(!0),(ye||ie)&&re(ye,ie)}},_e=function(xe){Z.event=xe,N(Z)},fe=function(xe){Z.event=xe,G(Z)},ve=function(xe){return b(xe)||iu(xe,c)&&q(Z)};we=Z._dc=Nn.delayedCall(f||.25,w).pause(),Z.deltaX=Z.deltaY=0,Z._vx=ug(0,50,!0),Z._vy=ug(0,50,!0),Z.scrollX=Ve,Z.scrollY=it,Z.isDragging=Z.isGesturing=Z.isPressed=!1,mT(this),Z.enable=function(ue){return Z.isEnabled||(ii(ft?Xe:o,"scroll",lg),a.indexOf("scroll")>=0&&ii(ft?Xe:o,"scroll",I,Pe,he),a.indexOf("wheel")>=0&&ii(o,"wheel",ee,Pe,he),(a.indexOf("touch")>=0&&hT||a.indexOf("pointer")>=0)&&(ii(o,yr[0],Se,Pe,he),ii(Xe,yr[2],Y),ii(Xe,yr[3],Y),Ee&&ii(o,"click",Be,!0,!0),q&&ii(o,"click",ve),k&&ii(Xe,"gesturestart",te),C&&ii(Xe,"gestureend",de),N&&ii(o,Ia+"enter",_e),G&&ii(o,Ia+"leave",fe),$&&ii(o,Ia+"move",J)),Z.isEnabled=!0,Z.isDragging=Z.isGesturing=Z.isPressed=Ie=je=!1,Z._vx.reset(),Z._vy.reset(),Mt=Ve(),B=it(),ue&&ue.type&&Se(ue),ce&&ce(Z)),Z},Z.disable=function(){Z.isEnabled&&(Jo.filter(function(ue){return ue!==Z&&zu(ue.target)}).length||ni(ft?Xe:o,"scroll",lg),Z.isPressed&&(Z._vx.reset(),Z._vy.reset(),ni(z?o:Xe,yr[1],me,!0)),ni(ft?Xe:o,"scroll",I,he),ni(o,"wheel",ee,he),ni(o,yr[0],Se,he),ni(Xe,yr[2],Y),ni(Xe,yr[3],Y),ni(o,"click",Be,!0),ni(o,"click",ve),ni(Xe,"gesturestart",te),ni(Xe,"gestureend",de),ni(o,Ia+"enter",_e),ni(o,Ia+"leave",fe),ni(o,Ia+"move",J),Z.isEnabled=Z.isPressed=Z.isDragging=!1,Oe&&Oe(Z))},Z.kill=Z.revert=function(){Z.disable();var ue=Jo.indexOf(Z);ue>=0&&Jo.splice(ue,1),hs===Z&&(hs=0)},Jo.push(Z),z&&zu(o)&&(hs=Z),Z.enable(v)},AC(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();an.version="3.15.1";an.create=function(n){return new an(n)};an.register=xT;an.getAll=function(){return Jo.slice()};an.getById=function(n){return Jo.filter(function(e){return e.vars.id===n})[0]};gT()&&Nn.registerPlugin(an);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ne,Oo,ot,Ct,zi,Rt,y0,rh,Sc,Hu,xu,uf,Xn,Uh,cg,oi,Ix,Ux,Fo,ST,xp,yT,si,fg,MT,ET,Us,dg,M0,dl,E0,la,hg,Sp,cf=1,Yn=Date.now,yp=Yn(),hr=0,Su=0,Ox=function(e,t,i){var r=Fi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Fx=function(e,t){return t&&(!Fi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},bC=function n(){return Su&&requestAnimationFrame(n)},kx=function(){return Uh=1},Bx=function(){return Uh=0},Br=function(e){return e},yu=function(e){return Math.round(e*1e5)/1e5||0},TT=function(){return typeof window<"u"},wT=function(){return Ne||TT()&&(Ne=window.gsap)&&Ne.registerPlugin&&Ne},no=function(e){return!!~y0.indexOf(e)},AT=function(e){return(e==="Height"?E0:ot["inner"+e])||zi["client"+e]||Rt["client"+e]},RT=function(e){return oa(e,"getBoundingClientRect")||(no(e)?function(){return md.width=ot.innerWidth,md.height=E0,md}:function(){return ls(e)})},PC=function(e,t,i){var r=i.d,s=i.d2,a=i.a;return(a=oa(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?AT(s):e["client"+s])||0}},DC=function(e,t){return!t||~qr.indexOf(e)?RT(e):function(){return md}},Wr=function(e,t){var i=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(i="scroll"+r)&&(a=oa(e,i))?a()-RT(e)()[s]:no(e)?(zi[i]||Rt[i])-AT(r):e[i]-e["offset"+r])},ff=function(e,t){for(var i=0;i<Fo.length;i+=3)(!t||~t.indexOf(Fo[i+1]))&&e(Fo[i],Fo[i+1],Fo[i+2])},Fi=function(e){return typeof e=="string"},qn=function(e){return typeof e=="function"},Mu=function(e){return typeof e=="number"},Ua=function(e){return typeof e=="object"},ru=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},vo=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},xo=Math.abs,CT="left",bT="top",T0="right",w0="bottom",$a="width",ja="height",Gu="Right",Vu="Left",Wu="Top",Xu="Bottom",fn="padding",sr="margin",Pl="Width",A0="Height",vn="px",ar=function(e){return ot.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},LC=function(e){var t=ar(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},zx=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},ls=function(e,t){var i=t&&ar(e)[cg]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ne.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},sh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},PT=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},NC=function(e){return function(t){return Ne.utils.snap(PT(e),t)}},R0=function(e){var t=Ne.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<i.length;o++)if(i[o]>=r)return i[o];return i[o-1]}else for(o=i.length,r+=a;o--;)if(i[o]<=r)return i[o];return i[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},IC=function(e){return function(t,i){return R0(PT(e))(t,i.direction)}},df=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},Rn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},An=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},hf=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},Hx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},pf={toggleActions:"play",anticipatePin:0},ah={top:0,left:0,center:.5,bottom:1,right:1},fd=function(e,t){if(Fi(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in ah?ah[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},mf=function(e,t,i,r,s,a,o,l){var u=s.startColor,c=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,g=Ct.createElement("div"),v=no(i)||oa(i,"pinType")==="fixed",_=e.indexOf("scroller")!==-1,p=v?Rt:i.tagName==="IFRAME"?i.contentDocument.body:i,m=e.indexOf("start")!==-1,S=m?u:c,y="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((_||l)&&v?"fixed;":"absolute;"),(_||l||!v)&&(y+=(r===Sn?T0:w0)+":"+(a+parseFloat(f))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=m,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=y,g.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+r.op.d2],dd(g,0,r,m),g},dd=function(e,t,i,r){var s={display:"block"},a=i[r?"os2":"p2"],o=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+a+Pl]=1,s["border"+o+Pl]=0,s[i.p]=t+"px",Ne.set(e,s)},at=[],pg={},yc,Gx=function(){return Yn()-hr>34&&(yc||(yc=requestAnimationFrame(gs)))},So=function(){(!si||!si.isPressed||si.startX>Rt.clientWidth)&&(lt.cache++,si?yc||(yc=requestAnimationFrame(gs)):gs(),hr||ro("scrollStart"),hr=Yn())},Mp=function(){ET=ot.innerWidth,MT=ot.innerHeight},Eu=function(e){lt.cache++,(e===!0||!Xn&&!yT&&!Ct.fullscreenElement&&!Ct.webkitFullscreenElement&&(!fg||ET!==ot.innerWidth||Math.abs(ot.innerHeight-MT)>ot.innerHeight*.25))&&rh.restart(!0)},io={},UC=[],DT=function n(){return An(st,"scrollEnd",n)||za(!0)},ro=function(e){return io[e]&&io[e].map(function(t){return t()})||UC},Ui=[],LT=function(e){for(var t=0;t<Ui.length;t+=5)(!e||Ui[t+4]&&Ui[t+4].query===e)&&(Ui[t].style.cssText=Ui[t+1],Ui[t].getBBox&&Ui[t].setAttribute("transform",Ui[t+2]||""),Ui[t+3].uncache=1)},NT=function(){lt.cache++,lt.forEach(function(e){return qn(e)&&(e.rec=e())})},C0=function(e,t){var i;for(oi=0;oi<at.length;oi++)i=at[oi],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));la=!0,t&&LT(t),t||ro("revert")},IT=function(e,t){lt.cache++,(t||!li)&&lt.forEach(function(i){return qn(i)&&i.cacheID++&&(i.rec=0)}),Fi(e)&&(M0=e,ot.history.scrollRestoration!==e&&(ot.history.scrollRestoration=e))},li,qa=0,Vx,OC=function(){if(Vx!==qa){var e=Vx=qa;requestAnimationFrame(function(){return e===qa&&za(!0)})}},UT=function(){Rt.appendChild(dl),E0=!si&&dl.offsetHeight||ot.innerHeight,Rt.removeChild(dl)},Wx=function(e){return Sc(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},za=function(e,t){if(zi=Ct.documentElement,Rt=Ct.body,y0=[ot,Ct,zi,Rt],hr&&!e&&!la){Rn(st,"scrollEnd",DT);return}UT(),li=st.isRefreshing=!0,la||NT();var i=ro("refreshInit");ST&&st.sort(),t||C0(),lt.forEach(function(r){qn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),at.slice(0).forEach(function(r){return r.refresh()}),la=!1,at.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),hg=1,Wx(!0),at.forEach(function(r){var s=Wr(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),Wx(!1),hg=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),lt.forEach(function(r){qn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),IT(M0,1),rh.pause(),qa++,li=2,gs(2),at.forEach(function(r){return qn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),li=st.isRefreshing=!1,ro("refresh")},mg=0,hd=1,Yu,gs=function(e){if(e===2||!li&&!la){st.isUpdating=!0,Yu&&Yu.update(0);var t=at.length,i=Yn(),r=i-yp>=50,s=t&&at[0].scroll();if(hd=mg>s?-1:1,li||(mg=s),r&&(hr&&!Uh&&i-hr>200&&(hr=0,ro("scrollEnd")),xu=yp,yp=i),hd<0){for(oi=t;oi-- >0;)at[oi]&&at[oi].update(0,r);hd=1}else for(oi=0;oi<t;oi++)at[oi]&&at[oi].update(0,r);st.isUpdating=!1}yc=0},gg=[CT,bT,w0,T0,sr+Xu,sr+Gu,sr+Wu,sr+Vu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],pd=gg.concat([$a,ja,"boxSizing","max"+Pl,"max"+A0,"position",sr,fn,fn+Wu,fn+Gu,fn+Xu,fn+Vu]),FC=function(e,t,i){hl(i);var r=e._gsap;if(r.spacerIsNative)hl(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Ep=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=gg.length,a=t.style,o=e.style,l;s--;)l=gg[s],a[l]=i[l];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[w0]=o[T0]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[$a]=sh(e,ui)+vn,a[ja]=sh(e,Sn)+vn,a[fn]=o[sr]=o[bT]=o[CT]="0",hl(r),o[$a]=o["max"+Pl]=i[$a],o[ja]=o["max"+A0]=i[ja],o[fn]=i[fn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},kC=/([A-Z])/g,hl=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,a;for((e.t._gsap||Ne.core.getCache(e.t)).uncache=1;r<i;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(kC,"-$1").toLowerCase())}},gf=function(e){for(var t=pd.length,i=e.style,r=[],s=0;s<t;s++)r.push(pd[s],i[pd[s]]);return r.t=e,r},BC=function(e,t,i){for(var r=[],s=e.length,a=i?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},md={left:0,top:0},Xx=function(e,t,i,r,s,a,o,l,u,c,d,f,h,g){qn(e)&&(e=e(l)),Fi(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?fd("0"+e.substr(3),i):0));var v=h?h.time():0,_,p,m;if(h&&h.seek(0),isNaN(e)||(e=+e),Mu(e))h&&(e=Ne.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&dd(o,i,r,!0);else{qn(t)&&(t=t(l));var S=(e||"0").split(" "),y,E,T,x;m=hi(t,l)||Rt,y=ls(m)||{},(!y||!y.left&&!y.top)&&ar(m).display==="none"&&(x=m.style.display,m.style.display="block",y=ls(m),x?m.style.display=x:m.style.removeProperty("display")),E=fd(S[0],y[r.d]),T=fd(S[1]||"0",i),e=y[r.p]-u[r.p]-c+E+s-T,o&&dd(o,T,r,i-T<20||o._isStart&&T>20),i-=i-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var M=e+i,P=a._isStart;_="scroll"+r.d2,dd(a,M,r,P&&M>20||!P&&(d?Math.max(Rt[_],zi[_]):a.parentNode[_])<=M+1),d&&(u=ls(o),d&&(a.style[r.op.p]=u[r.op.p]-r.op.m-a._offset+vn))}return h&&m&&(_=ls(m),h.seek(f),p=ls(m),h._caScrollDist=_[r.p]-p[r.p],e=e/h._caScrollDist*f),h&&h.seek(v),h?e:Math.round(e)},zC=/(webkit|moz|length|cssText|inset)/i,Yx=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===Rt){e._stOrig=s.cssText,o=ar(e);for(a in o)!+a&&!zC.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=i,s.left=r}else s.cssText=e._stOrig;Ne.core.getCache(e).uncache=1,t.appendChild(e)}},OT=function(e,t,i){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,i&&i()),s=r,r=Math.round(a),r}},_f=function(e,t,i){var r={};r[t.p]="+="+i,Ne.set(e,r)},$x=function(e,t){var i=ga(e,t),r="_scroll"+t.p2,s=function a(o,l,u,c,d){var f=a.tween,h=l.onComplete,g={};u=u||i();var v=OT(i,u,function(){f.kill(),a.tween=0});return d=c&&d||0,c=c||o-u,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=g,g[r]=function(){return v(u+c*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){lt.cache++,a.tween&&gs()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Ne.to(e,l),f};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Rn(e,"wheel",i.wheelHandler),st.isTouch&&Rn(e,"touchmove",i.wheelHandler),s},st=function(){function n(t,i){Oo||n.register(Ne)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),dg(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Su){this.update=this.refresh=this.kill=Br;return}i=zx(Fi(i)||Mu(i)||i.nodeType?{trigger:i}:i,pf);var s=i,a=s.onUpdate,o=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,g=s.pinSpacing,v=s.invalidateOnRefresh,_=s.anticipatePin,p=s.onScrubComplete,m=s.onSnapComplete,S=s.once,y=s.snap,E=s.pinReparent,T=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,R=i.horizontal||i.containerAnimation&&i.horizontal!==!1?ui:Sn,L=!d&&d!==0,U=hi(i.scroller||ot),X=Ne.core.getCache(U),N=no(U),G=("pinType"in i?i.pinType:oa(U,"pinType")||N&&"fixed")==="fixed",$=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],F=L&&i.toggleActions.split(" "),z="markers"in i?i.markers:pf.markers,k=N?0:parseFloat(ar(U)["border"+R.p2+Pl])||0,C=this,K=i.onRefreshInit&&function(){return i.onRefreshInit(C)},ce=PC(U,N,R),Oe=DC(U,N),q=0,le=0,he=0,Ee=ga(U,R),pe,De,vt,we,je,Ie,He,ut,ct,Z,ze,qe,Pe,Ve,it,Mt,B,nt,ft,Xe,ae,$e,be,Be,b,w,H,oe,re,me,Se,Y,te,de,I,ee,J,_e,fe;if(C._startClamp=C._endClamp=!1,C._dir=R,_*=45,C.scroller=U,C.scroll=x?x.time.bind(x):Ee,we=Ee(),la&&Ee.rec==null&&(Ee.rec=we),C.vars=i,r=r||i.animation,"refreshPriority"in i&&(ST=1,i.refreshPriority===-9999&&(Yu=C)),X.tweenScroll=X.tweenScroll||{top:$x(U,Sn),left:$x(U,ui)},C.tweenTo=pe=X.tweenScroll[R.p],C.scrubDuration=function(ne){te=Mu(ne)&&ne,te?Y?Y.duration(ne):Y=Ne.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return p&&p(C)}}):(Y&&Y.progress(1).kill(),Y=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(d),me=0,l||(l=r.vars.id)),y&&((!Ua(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Rt.style&&Ne.set(N?[Rt,zi]:U,{scrollBehavior:"auto"}),lt.forEach(function(ne){return qn(ne)&&ne.target===(N?Ct.scrollingElement||zi:U)&&(ne.smooth=!1)}),vt=qn(y.snapTo)?y.snapTo:y.snapTo==="labels"?NC(r):y.snapTo==="labelsDirectional"?IC(r):y.directional!==!1?function(ne,ye){return R0(y.snapTo)(ne,Yn()-le<500?0:ye.direction)}:Ne.utils.snap(y.snapTo),de=y.duration||{min:.1,max:2},de=Ua(de)?Hu(de.min,de.max):Hu(de,de),I=Ne.delayedCall(y.delay||te/2||.1,function(){var ne=Ee(),ye=Yn()-le<500,ie=pe.tween;if((ye||Math.abs(C.getVelocity())<10)&&!ie&&!Uh&&q!==ne){var Re=(ne-Ie)/Ve,dt=r&&!L?r.totalProgress():Re,et=ye?0:(dt-Se)/(Yn()-xu)*1e3||0,zt=Ne.utils.clamp(-Re,1-Re,xo(et/2)*et/.185),on=Re+(y.inertia===!1?0:zt),Ht,Dt,wt=y,mn=wt.onStart,Lt=wt.onInterrupt,kn=wt.onComplete;if(Ht=vt(on,C),Mu(Ht)||(Ht=on),Dt=Math.max(0,Math.round(Ie+Ht*Ve)),ne<=He&&ne>=Ie&&Dt!==ne){if(ie&&!ie._initted&&ie.data<=xo(Dt-ne))return;y.inertia===!1&&(zt=Ht-Re),pe(Dt,{duration:de(xo(Math.max(xo(on-dt),xo(Ht-dt))*.185/et/.05||0)),ease:y.ease||"power3",data:xo(Dt-ne),onInterrupt:function(){return I.restart(!0)&&Lt&&vo(C,Lt)},onComplete:function(){C.update(),q=Ee(),r&&!L&&(Y?Y.resetTo("totalProgress",Ht,r._tTime/r._tDur):r.progress(Ht)),me=Se=r&&!L?r.totalProgress():C.progress,m&&m(C),kn&&vo(C,kn)}},ne,zt*Ve,Dt-ne-zt*Ve),mn&&vo(C,mn,pe.tween)}}else C.isActive&&q!==ne&&I.restart(!0)}).pause()),l&&(pg[l]=C),f=C.trigger=hi(f||h!==!0&&h),fe=f&&f._gsap&&f._gsap.stRevert,fe&&(fe=fe(C)),h=h===!0?f:hi(h),Fi(o)&&(o={targets:f,className:o}),h&&(g===!1||g===sr||(g=!g&&h.parentNode&&h.parentNode.style&&ar(h.parentNode).display==="flex"?!1:fn),C.pin=h,De=Ne.core.getCache(h),De.spacer?it=De.pinState:(T&&(T=hi(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),De.spacerIsNative=!!T,T&&(De.spacerState=gf(T))),De.spacer=nt=T||Ct.createElement("div"),nt.classList.add("pin-spacer"),l&&nt.classList.add("pin-spacer-"+l),De.pinState=it=gf(h)),i.force3D!==!1&&Ne.set(h,{force3D:!0}),C.spacer=nt=De.spacer,re=ar(h),Be=re[g+R.os2],Xe=Ne.getProperty(h),ae=Ne.quickSetter(h,R.a,vn),Ep(h,nt,re),B=gf(h)),z){qe=Ua(z)?zx(z,Hx):Hx,Z=mf("scroller-start",l,U,R,qe,0),ze=mf("scroller-end",l,U,R,qe,0,Z),ft=Z["offset"+R.op.d2];var ve=hi(oa(U,"content")||U);ut=this.markerStart=mf("start",l,ve,R,qe,ft,0,x),ct=this.markerEnd=mf("end",l,ve,R,qe,ft,0,x),x&&(_e=Ne.quickSetter([ut,ct],R.a,vn)),!G&&!(qr.length&&oa(U,"fixedMarkers")===!0)&&(LC(N?Rt:U),Ne.set([Z,ze],{force3D:!0}),w=Ne.quickSetter(Z,R.a,vn),oe=Ne.quickSetter(ze,R.a,vn))}if(x){var ue=x.vars.onUpdate,xe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){C.update(0,0,1),ue&&ue.apply(x,xe||[])})}if(C.previous=function(){return at[at.indexOf(C)-1]},C.next=function(){return at[at.indexOf(C)+1]},C.revert=function(ne,ye){if(!ye)return C.kill(!0);var ie=ne!==!1||!C.enabled,Re=Xn;ie!==C.isReverted&&(ie&&(ee=Math.max(Ee(),C.scroll.rec||0),he=C.progress,J=r&&r.progress()),ut&&[ut,ct,Z,ze].forEach(function(dt){return dt.style.display=ie?"none":"block"}),ie&&(Xn=C,C.update(ie)),h&&(!E||!C.isActive)&&(ie?FC(h,nt,it):Ep(h,nt,ar(h),b)),ie||C.update(ie),Xn=Re,C.isReverted=ie)},C.refresh=function(ne,ye,ie,Re){if(!((Xn||!C.enabled)&&!ye)){if(h&&ne&&hr){Rn(n,"scrollEnd",DT);return}!li&&K&&K(C),Xn=C,pe.tween&&!ie&&(pe.tween.kill(),pe.tween=0),Y&&Y.pause(),v&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var dt=ce(),et=Oe(),zt=x?x.duration():Wr(U,R),on=Ve<=.01||!Ve,Ht=0,Dt=Re||0,wt=Ua(ie)?ie.end:i.end,mn=i.endTrigger||f,Lt=Ua(ie)?ie.start:i.start||(i.start===0||!f?0:h?"0 0":"0 100%"),kn=C.pinnedContainer=i.pinnedContainer&&hi(i.pinnedContainer,C),Di=f&&Math.max(0,at.indexOf(C))||0,Jt=Di,ln,gn,Li,mo,_n,en,er,$l,zc,Rs,A,O,Q;for(z&&Ua(ie)&&(O=Ne.getProperty(Z,R.p),Q=Ne.getProperty(ze,R.p));Jt-- >0;)en=at[Jt],en.end||en.refresh(0,1)||(Xn=C),er=en.pin,er&&(er===f||er===h||er===kn)&&!en.isReverted&&(Rs||(Rs=[]),Rs.unshift(en),en.revert(!0,!0)),en!==at[Jt]&&(Di--,Jt--);for(qn(Lt)&&(Lt=Lt(C)),Lt=Ox(Lt,"start",C),Ie=Xx(Lt,f,dt,R,Ee(),ut,Z,C,et,k,G,zt,x,C._startClamp&&"_startClamp")||(h?-.001:0),qn(wt)&&(wt=wt(C)),Fi(wt)&&!wt.indexOf("+=")&&(~wt.indexOf(" ")?wt=(Fi(Lt)?Lt.split(" ")[0]:"")+wt:(Ht=fd(wt.substr(2),dt),wt=Fi(Lt)?Lt:(x?Ne.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ie):Ie)+Ht,mn=f)),wt=Ox(wt,"end",C),He=Math.max(Ie,Xx(wt||(mn?"100% 0":zt),mn,dt,R,Ee()+Ht,ct,ze,C,et,k,G,zt,x,C._endClamp&&"_endClamp"))||-.001,Ht=0,Jt=Di;Jt--;)en=at[Jt]||{},er=en.pin,er&&en.start-en._pinPush<=Ie&&!x&&en.end>0&&(ln=en.end-(C._startClamp?Math.max(0,en.start):en.start),(er===f&&en.start-en._pinPush<Ie||er===kn)&&isNaN(Lt)&&(Ht+=ln*(1-en.progress)),er===h&&(Dt+=ln));if(Ie+=Ht,He+=Ht,C._startClamp&&(C._startClamp+=Ht),C._endClamp&&!li&&(C._endClamp=He||-.001,He=Math.min(He,Wr(U,R))),Ve=He-Ie||(Ie-=.01)&&.001,on&&(he=Ne.utils.clamp(0,1,Ne.utils.normalize(Ie,He,ee))),C._pinPush=Dt,ut&&Ht&&(ln={},ln[R.a]="+="+Ht,kn&&(ln[R.p]="-="+Ee()),Ne.set([ut,ct],ln)),h&&!(hg&&C.end>=Wr(U,R)))ln=ar(h),mo=R===Sn,Li=Ee(),$e=parseFloat(Xe(R.a))+Dt,!zt&&He>1&&(A=(N?Ct.scrollingElement||zi:U).style,A={style:A,value:A["overflow"+R.a.toUpperCase()]},N&&ar(Rt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+R.a.toUpperCase()]="scroll")),Ep(h,nt,ln),B=gf(h),gn=ls(h,!0),$l=G&&ga(U,mo?ui:Sn)(),g?(b=[g+R.os2,Ve+Dt+vn],b.t=nt,Jt=g===fn?sh(h,R)+Ve+Dt:0,Jt&&(b.push(R.d,Jt+vn),nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=Jt+vn)),hl(b),kn&&at.forEach(function(V){V.pin===kn&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),G&&Ee(ee)):(Jt=sh(h,R),Jt&&nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=Jt+vn)),G&&(_n={top:gn.top+(mo?Li-Ie:$l)+vn,left:gn.left+(mo?$l:Li-Ie)+vn,boxSizing:"border-box",position:"fixed"},_n[$a]=_n["max"+Pl]=Math.ceil(gn.width)+vn,_n[ja]=_n["max"+A0]=Math.ceil(gn.height)+vn,_n[sr]=_n[sr+Wu]=_n[sr+Gu]=_n[sr+Xu]=_n[sr+Vu]="0",_n[fn]=ln[fn],_n[fn+Wu]=ln[fn+Wu],_n[fn+Gu]=ln[fn+Gu],_n[fn+Xu]=ln[fn+Xu],_n[fn+Vu]=ln[fn+Vu],Mt=BC(it,_n,E),li&&Ee(0)),r?(zc=r._initted,xp(1),r.render(r.duration(),!0,!0),be=Xe(R.a)-$e+Ve+Dt,H=Math.abs(Ve-be)>1,G&&H&&Mt.splice(Mt.length-2,2),r.render(0,!0,!0),zc||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),xp(0)):be=Ve,A&&(A.value?A.style["overflow"+R.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+R.a));else if(f&&Ee()&&!x)for(gn=f.parentNode;gn&&gn!==Rt;)gn._pinOffset&&(Ie-=gn._pinOffset,He-=gn._pinOffset),gn=gn.parentNode;Rs&&Rs.forEach(function(V){return V.revert(!1,!0)}),C.start=Ie,C.end=He,we=je=li?ee:Ee(),!x&&!li&&!la&&(we<ee&&Ee(ee),C.scroll.rec=0),C.revert(!1,!0),le=Yn(),I&&(q=-1,I.restart(!0)),Xn=0,r&&L&&(r._initted||J)&&r.progress()!==J&&r.progress(J||0,!0).render(r.time(),!0,!0),(on||he!==C.progress||x||v||r&&!r._initted)&&(r&&!L&&(r._initted||he||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ie<-.001&&!he?Ne.utils.normalize(Ie,He,0):he,!0),C.progress=on||(we-Ie)/Ve===he?0:he),h&&g&&(nt._pinOffset=Math.round(C.progress*be)),Y&&Y.invalidate(),isNaN(O)||(O-=Ne.getProperty(Z,R.p),Q-=Ne.getProperty(ze,R.p),_f(Z,R,O),_f(ut,R,O-(Re||0)),_f(ze,R,Q),_f(ct,R,Q-(Re||0))),on&&!li&&C.update(),c&&!li&&!Pe&&(Pe=!0,c(C),Pe=!1)}},C.getVelocity=function(){return(Ee()-je)/(Yn()-xu)*1e3||0},C.endAnimation=function(){ru(C.callbackAnimation),r&&(Y?Y.progress(1):r.paused()?L||ru(r,C.direction<0,1):ru(r,r.reversed()))},C.labelToScroll=function(ne){return r&&r.labels&&(Ie||C.refresh()||Ie)+r.labels[ne]/r.duration()*Ve||0},C.getTrailing=function(ne){var ye=at.indexOf(C),ie=C.direction>0?at.slice(0,ye).reverse():at.slice(ye+1);return(Fi(ne)?ie.filter(function(Re){return Re.vars.preventOverlaps===ne}):ie).filter(function(Re){return C.direction>0?Re.end<=Ie:Re.start>=He})},C.update=function(ne,ye,ie){if(!(x&&!ie&&!ne)){var Re=li===!0?ee:C.scroll(),dt=ne?0:(Re-Ie)/Ve,et=dt<0?0:dt>1?1:dt||0,zt=C.progress,on,Ht,Dt,wt,mn,Lt,kn,Di;if(ye&&(je=we,we=x?Ee():Re,y&&(Se=me,me=r&&!L?r.totalProgress():et)),_&&h&&!Xn&&!cf&&hr&&(!et&&Ie<Re+(Re-je)/(Yn()-xu)*_?et=1e-4:et===1&&He>Re+(Re-je)/(Yn()-xu)*_&&(et=.9999)),et!==zt&&C.enabled){if(on=C.isActive=!!et&&et<1,Ht=!!zt&&zt<1,Lt=on!==Ht,mn=Lt||!!et!=!!zt,C.direction=et>zt?1:-1,C.progress=et,mn&&!Xn&&(Dt=et&&!zt?0:et===1?1:zt===1?2:3,L&&(wt=!Lt&&F[Dt+1]!=="none"&&F[Dt+1]||F[Dt],Di=r&&(wt==="complete"||wt==="reset"||wt in r))),P&&(Lt||Di)&&(Di||d||!r)&&(qn(P)?P(C):C.getTrailing(P).forEach(function(Li){return Li.endAnimation()})),L||(Y&&!Xn&&!cf?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",et,r._tTime/r._tDur):(Y.vars.totalProgress=et,Y.invalidate().restart())):r&&r.totalProgress(et,!!(Xn&&(le||ne)))),h){if(ne&&g&&(nt.style[g+R.os2]=Be),!G)ae(yu($e+be*et));else if(mn){if(kn=!ne&&et>zt&&He+1>Re&&Re+1>=Wr(U,R),E)if(!ne&&(on||kn)){var Jt=ls(h,!0),ln=Re-Ie;Yx(h,Rt,Jt.top+(R===Sn?ln:0)+vn,Jt.left+(R===Sn?0:ln)+vn)}else Yx(h,nt);hl(on||kn?Mt:B),H&&et<1&&on||ae($e+(et===1&&!kn?be:0))}}y&&!pe.tween&&!Xn&&!cf&&I.restart(!0),o&&(Lt||S&&et&&(et<1||!Sp))&&Sc(o.targets).forEach(function(Li){return Li.classList[on||S?"add":"remove"](o.className)}),a&&!L&&!ne&&a(C),mn&&!Xn?(L&&(Di&&(wt==="complete"?r.pause().totalProgress(1):wt==="reset"?r.restart(!0).pause():wt==="restart"?r.restart(!0):r[wt]()),a&&a(C)),(Lt||!Sp)&&(u&&Lt&&vo(C,u),$[Dt]&&vo(C,$[Dt]),S&&(et===1?C.kill(!1,1):$[Dt]=0),Lt||(Dt=et===1?1:3,$[Dt]&&vo(C,$[Dt]))),M&&!on&&Math.abs(C.getVelocity())>(Mu(M)?M:2500)&&(ru(C.callbackAnimation),Y?Y.progress(1):ru(r,wt==="reverse"?1:!et,1))):L&&a&&!Xn&&a(C)}if(oe){var gn=x?Re/x.duration()*(x._caScrollDist||0):Re;w(gn+(Z._isFlipped?1:0)),oe(gn)}_e&&_e(-Re/x.duration()*(x._caScrollDist||0))}},C.enable=function(ne,ye){C.enabled||(C.enabled=!0,Rn(U,"resize",Eu),N||Rn(U,"scroll",So),K&&Rn(n,"refreshInit",K),ne!==!1&&(C.progress=he=0,we=je=q=Ee()),ye!==!1&&C.refresh())},C.getTween=function(ne){return ne&&pe?pe.tween:Y},C.setPositions=function(ne,ye,ie,Re){if(x){var dt=x.scrollTrigger,et=x.duration(),zt=dt.end-dt.start;ne=dt.start+zt*ne/et,ye=dt.start+zt*ye/et}C.refresh(!1,!1,{start:Fx(ne,ie&&!!C._startClamp),end:Fx(ye,ie&&!!C._endClamp)},Re),C.update()},C.adjustPinSpacing=function(ne){if(b&&ne){var ye=b.indexOf(R.d)+1;b[ye]=parseFloat(b[ye])+ne+vn,b[1]=parseFloat(b[1])+ne+vn,hl(b)}},C.disable=function(ne,ye){if(ne!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,ye||Y&&Y.pause(),ee=0,De&&(De.uncache=1),K&&An(n,"refreshInit",K),I&&(I.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!N)){for(var ie=at.length;ie--;)if(at[ie].scroller===U&&at[ie]!==C)return;An(U,"resize",Eu),N||An(U,"scroll",So)}},C.kill=function(ne,ye){C.disable(ne,ye),Y&&!ye&&Y.kill(),l&&delete pg[l];var ie=at.indexOf(C);ie>=0&&at.splice(ie,1),ie===oi&&hd>0&&oi--,ie=0,at.forEach(function(Re){return Re.scroller===C.scroller&&(ie=1)}),ie||li||la||(C.scroll.rec=0),r&&(r.scrollTrigger=null,ne&&r.revert({kill:!1}),ye||r.kill()),ut&&[ut,ct,Z,ze].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),Yu===C&&(Yu=0),h&&(De&&(De.uncache=1),ie=0,at.forEach(function(Re){return Re.pin===h&&ie++}),ie||(De.spacer=0)),i.onKill&&i.onKill(C)},at.push(C),C.enable(!1,!1),fe&&fe(C),r&&r.add&&!Ve){var se=C.update;C.update=function(){C.update=se,lt.cache++,Ie||He||C.refresh()},Ne.delayedCall(.01,C.update),Ve=.01,Ie=He=0}else C.refresh();h&&OC()},n.register=function(i){return Oo||(Ne=i||wT(),TT()&&window.document&&n.enable(),Oo=Su),Oo},n.defaults=function(i){if(i)for(var r in i)pf[r]=i[r];return pf},n.disable=function(i,r){Su=0,at.forEach(function(a){return a[r?"kill":"disable"](i)}),An(ot,"wheel",So),An(Ct,"scroll",So),clearInterval(uf),An(Ct,"touchcancel",Br),An(Rt,"touchstart",Br),df(An,Ct,"pointerdown,touchstart,mousedown",kx),df(An,Ct,"pointerup,touchend,mouseup",Bx),rh.kill(),ff(An);for(var s=0;s<lt.length;s+=3)hf(An,lt[s],lt[s+1]),hf(An,lt[s],lt[s+2])},n.enable=function(){if(ot=window,Ct=document,zi=Ct.documentElement,Rt=Ct.body,Ne){if(Sc=Ne.utils.toArray,Hu=Ne.utils.clamp,dg=Ne.core.context||Br,xp=Ne.core.suppressOverwrites||Br,M0=ot.history.scrollRestoration||"auto",mg=ot.pageYOffset||0,Ne.core.globals("ScrollTrigger",n),Rt){Su=1,dl=document.createElement("div"),dl.style.height="100vh",dl.style.position="absolute",UT(),bC(),an.register(Ne),n.isTouch=an.isTouch,Us=an.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),fg=an.isTouch===1,Rn(ot,"wheel",So),y0=[ot,Ct,zi,Rt],Ne.matchMedia?(n.matchMedia=function(c){var d=Ne.matchMedia(),f;for(f in c)d.add(f,c[f]);return d},Ne.addEventListener("matchMediaInit",function(){NT(),C0()}),Ne.addEventListener("matchMediaRevert",function(){return LT()}),Ne.addEventListener("matchMedia",function(){za(0,1),ro("matchMedia")}),Ne.matchMedia().add("(orientation: portrait)",function(){return Mp(),Mp})):console.warn("Requires GSAP 3.11.0 or later"),Mp(),Rn(Ct,"scroll",So);var i=Rt.hasAttribute("style"),r=Rt.style,s=r.borderTopStyle,a=Ne.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=ls(Rt),Sn.m=Math.round(o.top+Sn.sc())||0,ui.m=Math.round(o.left+ui.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(Rt.setAttribute("style",""),Rt.removeAttribute("style")),uf=setInterval(Gx,250),Ne.delayedCall(.5,function(){return cf=0}),Rn(Ct,"touchcancel",Br),Rn(Rt,"touchstart",Br),df(Rn,Ct,"pointerdown,touchstart,mousedown",kx),df(Rn,Ct,"pointerup,touchend,mouseup",Bx),cg=Ne.utils.checkPrefix("transform"),pd.push(cg),Oo=Yn(),rh=Ne.delayedCall(.2,za).pause(),Fo=[Ct,"visibilitychange",function(){var c=ot.innerWidth,d=ot.innerHeight;Ct.hidden?(Ix=c,Ux=d):(Ix!==c||Ux!==d)&&Eu()},Ct,"DOMContentLoaded",za,ot,"load",za,ot,"resize",Eu],ff(Rn),at.forEach(function(c){return c.enable(0,1)}),l=0;l<lt.length;l+=3)hf(An,lt[l],lt[l+1]),hf(An,lt[l],lt[l+2])}else if(Ct){var u=function c(){n.enable(),Ct.removeEventListener("DOMContentLoaded",c)};Ct.addEventListener("DOMContentLoaded",u)}}},n.config=function(i){"limitCallbacks"in i&&(Sp=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(uf)||(uf=r)&&setInterval(Gx,r),"ignoreMobileResize"in i&&(fg=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(ff(An)||ff(Rn,i.autoRefreshEvents||"none"),yT=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=hi(i),a=lt.indexOf(s),o=no(s);~a&&lt.splice(a,o?6:2),r&&(o?qr.unshift(ot,r,Rt,r,zi,r):qr.unshift(s,r))},n.clearMatchMedia=function(i){at.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var a=(Fi(i)?hi(i):i).getBoundingClientRect(),o=a[s?$a:ja]*r||0;return s?a.right-o>0&&a.left+o<ot.innerWidth:a.bottom-o>0&&a.top+o<ot.innerHeight},n.positionInViewport=function(i,r,s){Fi(i)&&(i=hi(i));var a=i.getBoundingClientRect(),o=a[s?$a:ja],l=r==null?o/2:r in ah?ah[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/ot.innerWidth:(a.top+l)/ot.innerHeight},n.killAll=function(i){if(at.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=io.killAll||[];io={},r.forEach(function(s){return s()})}},n}();st.version="3.15.1";st.saveStyles=function(n){return n?Sc(n).forEach(function(e){if(e&&e.style){var t=Ui.indexOf(e);t>=0&&Ui.splice(t,5),Ui.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ne.core.getCache(e),dg())}}):Ui};st.revert=function(n,e){return C0(!n,e)};st.create=function(n,e){return new st(n,e)};st.refresh=function(n){return n?Eu(!0):(Oo||st.register())&&za(!0)};st.update=function(n){return++lt.cache&&gs(n===!0?2:0)};st.clearScrollMemory=IT;st.maxScroll=function(n,e){return Wr(n,e?ui:Sn)};st.getScrollFunc=function(n,e){return ga(hi(n),e?ui:Sn)};st.getById=function(n){return pg[n]};st.getAll=function(){return at.filter(function(n){return n.vars.id!=="ScrollSmoother"})};st.isScrolling=function(){return!!hr};st.snapDirectional=R0;st.addEventListener=function(n,e){var t=io[n]||(io[n]=[]);~t.indexOf(e)||t.push(e)};st.removeEventListener=function(n,e){var t=io[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};st.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,a=function(u,c){var d=[],f=[],h=Ne.delayedCall(r,function(){c(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),s<=d.length&&h.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&qn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return qn(s)&&(s=s(),Rn(st,"refresh",function(){return s=e.batchMax()})),Sc(n).forEach(function(l){var u={};for(o in i)u[o]=i[o];u.trigger=l,t.push(st.create(u))}),t};var jx=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},Tp=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(an.isTouch?" pinch-zoom":""):"none",e===zi&&n(Rt,t)},vf={auto:1,scroll:1},HC=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Ne.core.getCache(s),o=Yn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Rt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(vf[(l=ar(s)).overflowY]||vf[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==i&&!no(s)&&(vf[(l=ar(s)).overflowY]||vf[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},FT=function(e,t,i,r){return an.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&HC,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&Rn(Ct,an.eventTypes[0],Kx,!1,!0)},onDisable:function(){return An(Ct,an.eventTypes[0],Kx,!0)}})},GC=/(input|label|select|textarea)/i,qx,Kx=function(e){var t=GC.test(e.target.tagName);(t||qx)&&(e._gsapAllow=!0,qx=t)},VC=function(e){Ua(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,u=hi(e.target)||zi,c=Ne.core.globals().ScrollSmoother,d=c&&c.get(),f=Us&&(e.content&&hi(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=ga(u,Sn),g=ga(u,ui),v=1,_=(an.isTouch&&ot.visualViewport?ot.visualViewport.scale*ot.visualViewport.width:ot.outerWidth)/ot.innerWidth,p=0,m=qn(r)?function(){return r(o)}:function(){return r||2.8},S,y,E=FT(u,e.type,!0,s),T=function(){return y=!1},x=Br,M=Br,P=function(){l=Wr(u,Sn),M=Hu(Us?1:0,l),i&&(x=Hu(0,Wr(u,ui))),S=qa},R=function(){f._gsap.y=yu(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(y){requestAnimationFrame(T);var z=yu(o.deltaY/2),k=M(h.v-z);if(f&&k!==h.v+h.offset){h.offset=k-h.v;var C=yu((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",h.cacheID=lt.cache,gs()}return!0}h.offset&&R(),y=!0},U,X,N,G,$=function(){P(),U.isActive()&&U.vars.scrollY>l&&(h()>l?U.progress(1)&&h(l):U.resetTo("scrollY",l))};return f&&Ne.set(f,{y:"+=0"}),e.ignoreCheck=function(F){return Us&&F.type==="touchmove"&&L()||v>1.05&&F.type!=="touchstart"||o.isGesturing||F.touches&&F.touches.length>1},e.onPress=function(){y=!1;var F=v;v=yu((ot.visualViewport&&ot.visualViewport.scale||1)/_),U.pause(),F!==v&&Tp(u,v>1.01?!0:i?!1:"x"),X=g(),N=h(),P(),S=qa},e.onRelease=e.onGestureStart=function(F,z){if(h.offset&&R(),!z)G.restart(!0);else{lt.cache++;var k=m(),C,K;i&&(C=g(),K=C+k*.05*-F.velocityX/.227,k*=jx(g,C,K,Wr(u,ui)),U.vars.scrollX=x(K)),C=h(),K=C+k*.05*-F.velocityY/.227,k*=jx(h,C,K,Wr(u,Sn)),U.vars.scrollY=M(K),U.invalidate().duration(k).play(.01),(Us&&U.vars.scrollY>=l||C>=l-1)&&Ne.to({},{onUpdate:$,duration:k})}a&&a(F)},e.onWheel=function(){U._ts&&U.pause(),Yn()-p>1e3&&(S=0,p=Yn())},e.onChange=function(F,z,k,C,K){if(qa!==S&&P(),z&&i&&g(x(C[2]===z?X+(F.startX-F.x):g()+z-C[1])),k){h.offset&&R();var ce=K[2]===k,Oe=ce?N+F.startY-F.y:h()+k-K[1],q=M(Oe);ce&&Oe!==q&&(N+=q-Oe),h(q)}(k||z)&&gs()},e.onEnable=function(){Tp(u,i?!1:"x"),st.addEventListener("refresh",$),Rn(ot,"resize",$),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){Tp(u,!0),An(ot,"resize",$),st.removeEventListener("refresh",$),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new an(e),o.iOS=Us,Us&&!h()&&h(1),Us&&Ne.ticker.add(Br),G=o._dc,U=Ne.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:OT(h,h(),function(){return U.pause()})},onUpdate:gs,onComplete:G.vars.onComplete}),o};st.sort=function(n){if(qn(n))return at.sort(n);var e=ot.pageYOffset||0;return st.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ot.innerHeight}),at.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};st.observe=function(n){return new an(n)};st.normalizeScroll=function(n){if(typeof n>"u")return si;if(n===!0&&si)return si.enable();if(n===!1){si&&si.kill(),si=n;return}var e=n instanceof an?n:VC(n);return si&&si.target===e.target&&si.kill(),no(e.target)&&(si=e),e};st.core={_getVelocityProp:ug,_inputObserver:FT,_scrollers:lt,_proxies:qr,bridge:{ss:function(){hr||ro("scrollStart"),hr=Yn()},ref:function(){return Xn}}};wT()&&Ne.registerPlugin(st);/*!
 * ScrollToPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Kn,kT,_s,Xr,ua,BT,pl,xf,zT=function(){return typeof window<"u"},HT=function(){return Kn||zT()&&(Kn=window.gsap)&&Kn.registerPlugin&&Kn},GT=function(e){return typeof e=="string"},Zx=function(e){return typeof e=="function"},Mc=function(e,t){var i=t==="x"?"Width":"Height",r="scroll"+i,s="client"+i;return e===_s||e===Xr||e===ua?Math.max(Xr[r],ua[r])-(_s["inner"+i]||Xr[s]||ua[s]):e[r]-e["offset"+i]},Ec=function(e,t){var i="scroll"+(t==="x"?"Left":"Top");return e===_s&&(e.pageXOffset!=null?i="page"+t.toUpperCase()+"Offset":e=Xr[i]!=null?Xr:ua),function(){return e[i]}},WC=function(e,t,i,r){if(Zx(e)&&(e=e(t,i,r)),typeof e!="object")return GT(e)&&e!=="max"&&e.charAt(1)!=="="?{x:e,y:e}:{y:e};if(e.nodeType)return{y:e,x:e};var s={},a;for(a in e)s[a]=a!=="onAutoKill"&&Zx(e[a])?e[a](t,i,r):e[a];return s},VT=function(e,t){if(e=BT(e)[0],!e||!e.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var i=e.getBoundingClientRect(),r=!t||t===_s||t===ua,s=r?{top:Xr.clientTop-(_s.pageYOffset||Xr.scrollTop||ua.scrollTop||0),left:Xr.clientLeft-(_s.pageXOffset||Xr.scrollLeft||ua.scrollLeft||0)}:t.getBoundingClientRect(),a={x:i.left-s.left,y:i.top-s.top};return!r&&t&&(a.x+=Ec(t,"x")(),a.y+=Ec(t,"y")()),a},Qx=function(e,t,i,r,s){return!isNaN(e)&&typeof e!="object"?parseFloat(e)-s:GT(e)&&e.charAt(1)==="="?parseFloat(e.substr(2))*(e.charAt(0)==="-"?-1:1)+r-s:e==="max"?Mc(t,i)-s:Math.min(Mc(t,i),VT(e,t)[i]-s)},_g=function(){Kn=HT(),zT()&&Kn&&typeof document<"u"&&document.body&&(_s=window,ua=document.body,Xr=document.documentElement,BT=Kn.utils.toArray,Kn.config({autoKillThreshold:7}),pl=Kn.config(),kT=1)},Bl={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(e){Kn=e,_g()},init:function(e,t,i,r,s){kT||_g();var a=this,o=Kn.getProperty(e,"scrollSnapType");a.isWin=e===_s,a.target=e,a.tween=i,t=WC(t,r,e,s),a.vars=t,a.autoKill=!!("autoKill"in t?t:pl).autoKill,a.getX=Ec(e,"x"),a.getY=Ec(e,"y"),a.x=a.xPrev=a.getX(),a.y=a.yPrev=a.getY(),xf||(xf=Kn.core.globals().ScrollTrigger),Kn.getProperty(e,"scrollBehavior")==="smooth"&&Kn.set(e,{scrollBehavior:"auto"}),o&&o!=="none"&&(a.snap=1,a.snapInline=e.style.scrollSnapType,e.style.scrollSnapType="none"),t.x!=null?(a.add(a,"x",a.x,Qx(t.x,e,"x",a.x,t.offsetX||0),r,s),a._props.push("scrollTo_x")):a.skipX=1,t.y!=null?(a.add(a,"y",a.y,Qx(t.y,e,"y",a.y,t.offsetY||0),r,s),a._props.push("scrollTo_y")):a.skipY=1},render:function(e,t){for(var i=t._pt,r=t.target,s=t.tween,a=t.autoKill,o=t.xPrev,l=t.yPrev,u=t.isWin,c=t.snap,d=t.snapInline,f,h,g,v,_;i;)i.r(e,i.d),i=i._next;f=u||!t.skipX?t.getX():o,h=u||!t.skipY?t.getY():l,g=h-l,v=f-o,_=pl.autoKillThreshold,t.x<0&&(t.x=0),t.y<0&&(t.y=0),a&&(!t.skipX&&(v>_||v<-_)&&f<Mc(r,"x")&&(t.skipX=1),!t.skipY&&(g>_||g<-_)&&h<Mc(r,"y")&&(t.skipY=1),t.skipX&&t.skipY&&(s.kill(),t.vars.onAutoKill&&t.vars.onAutoKill.apply(s,t.vars.onAutoKillParams||[]))),u?_s.scrollTo(t.skipX?f:t.x,t.skipY?h:t.y):(t.skipY||(r.scrollTop=t.y),t.skipX||(r.scrollLeft=t.x)),c&&(e===1||e===0)&&(h=r.scrollTop,f=r.scrollLeft,d?r.style.scrollSnapType=d:r.style.removeProperty("scroll-snap-type"),r.scrollTop=h+1,r.scrollLeft=f+1,r.scrollTop=h,r.scrollLeft=f),t.xPrev=t.x,t.yPrev=t.y,xf&&xf.update()},kill:function(e){var t=e==="scrollTo",i=this._props.indexOf(e);return(t||e==="scrollTo_x")&&(this.skipX=1),(t||e==="scrollTo_y")&&(this.skipY=1),i>-1&&this._props.splice(i,1),!this._props.length}};Bl.max=Mc;Bl.getOffset=VT;Bl.buildGetter=Ec;Bl.config=function(n){pl||_g()||(pl=Kn.config());for(var e in n)pl[e]=n[e]};HT()&&Kn.registerPlugin(Bl);Ye.registerPlugin(st,Bl);const Lr=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,WT=()=>window.matchMedia("(pointer: coarse)").matches,b0=n=>Ye.to(window,{duration:Lr()?0:1.3,scrollTo:{y:`#${n}`,autoKill:!0},ease:"power3.inOut"});function zl(n){We.useEffect(()=>{if(Lr())return;const e=Ye.context(()=>{Ye.utils.toArray(".mask__in").forEach(t=>{const i=[...t.parentElement.parentElement.children].indexOf(t.parentElement);Ye.from(t,{yPercent:115,duration:1.1,delay:Math.min(i,8)*.06,ease:"expo.out",scrollTrigger:{trigger:t.parentElement,start:"top 92%",once:!0}})}),Ye.utils.toArray("[data-fade]").forEach(t=>Ye.from(t,{y:40,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 90%",once:!0}})),Ye.utils.toArray("[data-line]").forEach(t=>Ye.from(t,{scaleX:0,transformOrigin:"left center",duration:1.4,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 95%",once:!0}}))},n);return()=>e.revert()},[n])}function XC(){const n=We.useRef(),e=We.useRef();return We.useEffect(()=>{if(WT())return;const t=document.documentElement;t.classList.add("has-cursor");const i=Ye.quickTo(n.current,"x",{duration:.1}),r=Ye.quickTo(n.current,"y",{duration:.1}),s=Ye.quickTo(e.current,"x",{duration:.5,ease:"power3"}),a=Ye.quickTo(e.current,"y",{duration:.5,ease:"power3"});let o=null,l={x:0,y:0};const u=d=>{var v,_,p,m,S;i(d.clientX),r(d.clientY),s(d.clientX),a(d.clientY),e.current.style.opacity=1,n.current.style.opacity=1;const f=(_=(v=d.target).closest)==null?void 0:_.call(v,"a,button,[data-cursor]"),h=((p=f==null?void 0:f.dataset)==null?void 0:p.cursor)||"";e.current.classList.toggle("is-hover",!!f&&!h),e.current.classList.toggle("is-label",!!h),e.current.dataset.label=h;const g=(S=(m=d.target).closest)==null?void 0:S.call(m,"[data-magnetic]");if(g!==o&&(o&&Ye.to(o,{x:0,y:0,duration:.8,ease:"elastic.out(1,0.4)"}),o=g,g)){const y=g.getBoundingClientRect();l={x:y.left+y.width/2,y:y.top+y.height/2}}g&&Ye.to(g,{x:(d.clientX-l.x)*.3,y:(d.clientY-l.y)*.3,duration:.4,ease:"power3.out"})},c=()=>{e.current.style.opacity=0,n.current.style.opacity=0};return window.addEventListener("mousemove",u,{passive:!0}),document.addEventListener("mouseleave",c),()=>{window.removeEventListener("mousemove",u),document.removeEventListener("mouseleave",c),t.classList.remove("has-cursor")}},[]),D.jsxs(D.Fragment,{children:[D.jsx("div",{ref:e,className:"cursor cursor-ring","aria-hidden":"true"}),D.jsx("div",{ref:n,className:"cursor cursor-dot","aria-hidden":"true"})]})}function YC({onReveal:n,onDone:e}){const t=We.useRef(),i=We.useRef(),r=We.useRef();return We.useEffect(()=>{let s=!1;const a=Lr(),o=Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(d=>setTimeout(d,3e3))]),l={v:0},u=()=>{s||(n(),Ye.timeline({onComplete:e}).to(".pre__fade",{opacity:0,duration:.3},0).to(t.current,{clipPath:"inset(0 0 100% 0)",duration:a?.2:1.1,ease:"expo.inOut"},.2))},c=Ye.context(()=>{Ye.from(".pre__in",{yPercent:110,stagger:.08,duration:.9,ease:"expo.out"}),Ye.to(l,{v:100,duration:a?.3:2.4,ease:"power2.inOut",onUpdate:()=>{!i.current||!r.current||(i.current.textContent=String(Math.round(l.v)).padStart(3,"0"),r.current.style.transform=`scaleX(${l.v/100})`)},onComplete:()=>o.then(u)})},t);return()=>{s=!0,c.revert()}},[]),D.jsxs("div",{className:"pre",ref:t,role:"status","aria-label":"Loading",children:[D.jsxs("div",{className:"pre__top pre__fade mono",children:[D.jsx("span",{className:"mask",children:D.jsx("span",{className:"pre__in",children:"[A] ARJUN ADURKAR"})}),D.jsx("span",{className:"mask",children:D.jsx("span",{className:"pre__in",children:"LOADING EXPERIENCE"})})]}),D.jsxs("div",{className:"pre__count pre__fade",children:[D.jsx("span",{ref:i,children:"000"}),D.jsx("small",{children:"%"})]}),D.jsx("div",{className:"pre__bar",children:D.jsx("i",{ref:r})})]})}const us="./",oh={portrait:`${us}images/portrait.png`,heroBg:`${us}images/hero-bg.jpg`,about:`${us}images/about.jpg`,resume:`${us}resume.pdf`},yo={role:"Frontend Developer",secondaryRole:"React.js Developer & Aspiring Full-Stack Engineer",education:"B.Tech Computer Science & Engineering",status:"Open to Work",tagline:"Building scalable web applications, immersive digital experiences and modern user interfaces through clean code, innovative technology and thoughtful engineering."},cs={email:"arjunadurkar@gmail.com",phone:"+91 7745052030",linkedin:"https://www.linkedin.com/in/arjunadurkar/",github:"https://github.com/arjunadurkar19",instagram:"https://www.instagram.com/arjunadurkar04/"},$C=[{id:"about",label:"About"},{id:"skills",label:"Skills"},{id:"work",label:"Projects"},{id:"showreel",label:"Showreel"},{id:"experience",label:"Experience"},{id:"contact",label:"Contact"}],jC=n=>!n||/YOUR|example\.com|PLACEHOLDER/i.test(n),qC=[{name:"React.js",group:"Frontend Development",note:"Hooks, Components & State Management",cls:"c3 r2"},{name:"JavaScript",group:"Programming Language",note:"ES6+, DOM & Asynchronous Programming",cls:"c2"},{name:"HTML5",group:"Web Development",note:"Semantic HTML",cls:"c1"},{name:"CSS3",group:"Frontend Styling",note:"Responsive Design & Animations",cls:"c2"},{name:"Bootstrap",group:"CSS Framework",note:"Responsive UI Components",cls:"c1"},{name:"Tailwind CSS",group:"CSS Framework",note:"Utility-First Styling",cls:"c2"},{name:"React Router",group:"Application Routing",note:"Client-Side Navigation",cls:"c2"},{name:"React Hooks",group:"State & Lifecycle",note:"useState, useEffect & useContext",cls:"c2"},{name:"Axios",group:"HTTP Client",note:"API Communication",cls:"c1"},{name:"REST API",group:"API Integration",note:"GET, POST, PUT & DELETE",cls:"c2"},{name:"PHP",group:"Backend Development",note:"Server-Side Logic & REST APIs",cls:"c2"},{name:"MySQL",group:"Relational Database",note:"Database Management & SQL",cls:"c2"},{name:"SQLite",group:"Database",note:"Application Data Management",cls:"c1"},{name:"Node.js",group:"Backend Development",note:"Currently Learning",learning:!0,cls:"c2"},{name:"CRUD Operations",group:"Full-Stack Development",note:"Create, Read, Update & Delete",cls:"c2"},{name:"Git & GitHub",group:"Version Control",note:"Repositories & Source Code Management",cls:"c2"},{name:"Vite",group:"Build Tool",note:"Modern Frontend Development",cls:"c1"},{name:"LocalStorage",group:"Browser Storage",note:"Client-Side Data Persistence",cls:"c2"},{name:"Responsive Design",group:"Frontend Engineering",note:"Desktop, Tablet & Mobile Interfaces",cls:"c2"},{name:"Web Deployment",group:"Hosting & Deployment",note:"Render, Hostinger & Alwaysdata",cls:"c3"}],P0=[{num:"01",short:"OFFMODE",name:"OFFMODE — Objects of Desire",category:"Full-Stack E-commerce & Retail POS",description:"A modern full-stack fashion e-commerce platform combining premium user interfaces, a 150-product catalogue, shopping cart functionality, demo payment workflows, barcode billing, inventory management and administrative controls within a unified digital retail experience.",stack:["React.js","JavaScript","Node.js","SQLite","Axios","REST API","Vite"],image:`${us}images/project-1.jpg`,github:"https://github.com/arjunadurkar19/OFFMODE",live:"https://offmode.onrender.com",details:["Developed a full-stack fashion e-commerce application featuring a 150-product catalogue.","Designed a modern responsive shopping interface optimized for desktop, tablet and mobile devices.","Developed reusable React components for navigation, product cards and shopping interfaces.","Implemented dynamic product browsing and shopping cart functionality.","Developed demo payment workflows and order management interfaces.","Implemented product invoices and barcode-based billing functionality.","Developed retail point-of-sale features for product billing.","Created an administrative dashboard for managing products and inventory.","Used Node.js for backend application development.","Integrated SQLite for application data storage and management.","Integrated REST APIs using Axios for frontend and backend communication.","Organized the application using a modular project architecture.","Managed source code using Git and GitHub version control.","Deployed the application on Render using GitHub integration.","Payment functionality is intended for demonstration purposes only."]},{num:"02",short:"BVR INSURANCE",name:"BVR Insurance Broking",category:"Corporate Website · Real-World Client Project",description:"A professional corporate website developed for an insurance broking business, combining responsive frontend development, interactive service presentations, customer enquiry functionality, search engine optimization and modern digital branding to strengthen the company’s online presence.",stack:["HTML5","CSS3","JavaScript","Bootstrap","AOS","SEO"],image:`${us}images/project-2.jpg`,github:"https://github.com/arjunadurkar19/BVR",live:"https://bvrinsurancebroking.com/",details:["Developed a real-world corporate website for an insurance broking client.","Designed a professional responsive interface for desktop, tablet and mobile devices.","Developed interactive hero sliders and service presentation sections.","Created company information and business experience sections.","Implemented animated business statistics and dynamic counters.","Integrated WhatsApp communication for direct customer enquiries.","Developed customer enquiry and contact interfaces.","Implemented customer review sections and insurance partner showcases.","Integrated business location and contact information.","Used Bootstrap to develop responsive and reusable interface components.","Implemented scroll-based animations using AOS.","Developed an SEO-friendly website structure with structured data.","Managed project source code using Git and GitHub.","Deployed the website on Hostinger using a custom business domain.","Delivered a professional website focused on usability and business requirements."]},{num:"03",short:"RØCKSTAR.",name:"RØCKSTAR — Immersive Cinema Experience",category:"Interactive Movie Discovery Web Application",description:"An immersive React-based movie discovery platform featuring dynamic entertainment content, interactive user interfaces, cinematic animations, movie search, genre filtering, personalized watchlists and real-time movie information through TMDB REST API integration.",stack:["React.js","JavaScript","CSS3","Vite","TMDB API","REST API","LocalStorage"],image:`${us}images/project-3.jpg`,github:"https://github.com/arjunadurkar19/rockstar-cinema",live:"https://rockstar-cinema.onrender.com",details:["Developed an interactive movie discovery application using React.js.","Designed seven immersive vertical scroll sections with a cinematic interface.","Integrated the TMDB REST API for dynamic entertainment content.","Implemented dynamic movie and television show listings.","Integrated movie posters, ratings, descriptions and trailer information.","Developed movie search functionality for discovering entertainment content.","Implemented genre-based movie filtering interfaces.","Developed mood-based movie discovery functionality.","Created a Cinema Time Machine experience for exploring movies across different periods.","Implemented persistent movie watchlists using browser LocalStorage.","Developed reusable React components for movie cards and dynamic content.","Implemented interactive CSS animations and cinematic page transitions.","Created responsive layouts for desktop and mobile devices.","Managed source code using Git and GitHub version control.","Deployed the application on Render."]},{num:"04",short:"APPLE STORE",name:"Apple Store — Full-Stack E-commerce",category:"Full-Stack E-commerce & Inventory Management",description:"An Apple-inspired full-stack e-commerce application featuring dynamic product catalogues, customer authentication interfaces, shopping cart management, checkout workflows, inventory management and administrative controls using React.js, PHP, MySQL and REST API architecture.",stack:["React.js","JavaScript","PHP","MySQL","Axios","Bootstrap","REST API","React Router","Vite"],image:`${us}images/project-4.jpg`,github:"https://github.com/arjunadurkar19/apple-store-fullstack",live:"https://arjunapplestore.alwaysdata.net/",details:["Developed a full-stack e-commerce application inspired by modern Apple product experiences.","Designed a premium responsive frontend using React.js and CSS.","Developed reusable React components for product cards, navigation and shopping interfaces.","Implemented dynamic product catalogues for smartphones, laptops, tablets, watches and accessories.","Developed product search and category-based filtering functionality.","Created individual product detail pages with dynamic product information.","Implemented client-side navigation using React Router.","Developed PHP REST APIs for communication between frontend and backend layers.","Integrated Axios for API requests and dynamic data management.","Implemented CRUD operations for application data management.","Developed customer registration and login interfaces.","Created shopping cart and customer account management interfaces.","Developed checkout, demo payment and invoice workflows.","Designed an administrative dashboard for product and category management.","Developed inventory, customer and order management interfaces.","Used MySQL for relational database management.","Managed project source code using Git and GitHub.","Deployed the React frontend, PHP backend and MySQL database on Alwaysdata using SSH and SCP.","The hosted product catalogue is available for demonstration.","Hosted checkout currently has a demo API restriction. Online order placement and invoice workflows remain pending verification.","No real financial transactions are processed by this demonstration application."]},{num:"05",short:"SMART TRAVEL",name:"SMART TRAVEL — Intelligence Meets Exploration",category:"AI & ML Travel Platform · Final Year Group Project",description:"An intelligent travel recommendation system designed to simplify personalized travel planning through destination discovery, recommendation algorithms, user preferences, interactive itinerary planning, destination comparison, weather information and personalized trip management within a modern full-stack web application.",stack:["React.js","JavaScript","Tailwind CSS","Vite","REST API","Python","Machine Learning","Recommendation System"],image:`${us}images/project-5.jpg`,github:"https://github.com/arjunadurkar19/travel-recommendation-system",live:"",details:["Developed as a final-year Computer Science and Engineering group project.","Focused on personalized travel recommendations and intelligent destination discovery.","Designed a modern responsive frontend using React.js, JavaScript and Tailwind CSS.","Developed an interactive landing page focused on travel exploration.","Explored artificial intelligence and machine learning approaches for travel recommendation.","Designed user preference collection interfaces for gathering travel interests and requirements.","Created destination recommendation interfaces based on personalized travel preferences.","Developed destination discovery interfaces for exploring travel locations.","Designed detailed destination pages to present relevant travel information.","Developed destination comparison interfaces for evaluating multiple travel options.","Created interactive trip planning interfaces for organizing travel itineraries.","Designed saved-trip management interfaces for accessing preferred travel plans.","Developed user registration and login interfaces.","Implemented protected route architecture for authenticated application sections.","Designed a personalized user dashboard for managing travel information.","Created a dedicated administrative dashboard interface.","Included a weather information component to support destination exploration.","Used reusable React components to maintain a modular frontend architecture.","Used context-based state management for application-level functionality.","Designed responsive layouts using Tailwind CSS.","Organized the project into separate frontend and backend architectures.","Explored Python-based backend and recommendation system integration.","Collaborated within an academic development team.","Maintained source code and project updates using Git and GitHub.","Preserved the original project contribution history and upstream repository relationship.","Successfully launched the frontend landing page in the local development environment.","Complete backend integration, recommendation accuracy and end-to-end functionality remain pending verification.","Currently presented as an academic project showcase through interface screenshots and GitHub source code.","Public live deployment is not currently available."]}],KC=[{type:"Education",title:"B.Tech Computer Science & Engineering",org:"Sanjay Ghodawat University",period:"2022 — 2026",text:"Academic foundation in computer science, programming, software engineering, database management, problem-solving and modern web technologies. Developed practical academic projects involving responsive web applications, full-stack development, database integration and intelligent recommendation systems."},{type:"Internship",title:"Full-Stack Web Development Intern",org:"Plato Minds",period:"",text:"Gained practical experience in full-stack web development through the development of an online jersey e-commerce application using HTML5, CSS3, JavaScript, Bootstrap and PHP. Worked on responsive frontend interfaces, product management, database integration, shopping functionality and practical web development workflows."},{type:"Internship",title:"React.js & Node.js Development Intern",org:"Softtech",period:"6 Months",text:"Focused on modern frontend and full-stack web development using React.js and Node.js. Gained hands-on experience with React Hooks, reusable components, component-based architecture, state management, Bootstrap, Axios, REST API integration, CRUD operations and backend development fundamentals."},{type:"Project Experience",title:"Corporate Website Development",org:"BVR Insurance Broking",period:"Client Project",text:"Developed and deployed a professional corporate website for an insurance broking business. Worked on responsive frontend development, business service presentation, customer enquiry interfaces, WhatsApp integration, SEO-friendly website structure and production deployment using Hostinger."},{type:"Academic Project",title:"Travel Recommendation System",org:"Sanjay Ghodawat University",period:"Final Year Project",text:"Collaborated on an intelligent travel recommendation system exploring personalized destination discovery, user preferences, recommendation algorithms and interactive trip planning. Worked with modern frontend technologies, responsive application interfaces and modular project architecture."},{type:"Leadership",title:"Social Media Executive Head",org:"Sanjay Ghodawat University",period:"Academic Experience",text:"Developed practical leadership, communication, teamwork, coordination and organizational skills through academic and extracurricular responsibilities. Contributed to college event organization, team management and collaborative project activities."}];function ZC({ready:n}){const[e,t]=We.useState(!1),i=We.useRef(),r=We.useRef(),s=We.useRef(!0);We.useEffect(()=>{var l;if(document.documentElement.classList.toggle("menu-open",e),s.current){s.current=!1;return}const o=i.current;e?(Ye.set(o,{visibility:"visible"}),Ye.fromTo(o,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:.9,ease:"expo.inOut"}),Ye.fromTo(".menu__in",{yPercent:110},{yPercent:0,stagger:.07,duration:.9,ease:"expo.out",delay:.35}),setTimeout(()=>{var u;return(u=o.querySelector("a"))==null?void 0:u.focus()},500)):(Ye.to(o,{clipPath:"inset(0 0 100% 0)",duration:.7,ease:"expo.inOut",onComplete:()=>Ye.set(o,{visibility:"hidden"})}),(l=r.current)==null||l.focus({preventScroll:!0}))},[e]),We.useEffect(()=>{const o=l=>l.key==="Escape"&&t(!1);return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[]);const a=(o,l)=>{o.preventDefault(),t(!1),setTimeout(()=>b0(l),450)};return D.jsxs(D.Fragment,{children:[D.jsxs("header",{className:`nav ${n?"is-in":""}`,children:[D.jsx("a",{href:"#top",className:"nav__brand mono",onClick:o=>a(o,"top"),children:"[A] ARJUN ADURKAR — HELLO WORLD :)"}),D.jsxs("button",{ref:r,className:`burger ${e?"is-open":""}`,onClick:()=>t(o=>!o),"aria-expanded":e,"aria-controls":"menu","aria-label":e?"Close menu":"Open menu","data-magnetic":!0,children:[D.jsx("span",{}),D.jsx("span",{})]})]}),D.jsxs("nav",{id:"menu",className:"menu",ref:i,"aria-hidden":!e,"aria-label":"Main",children:[D.jsx("ul",{children:$C.map((o,l)=>D.jsx("li",{children:D.jsxs("a",{href:`#${o.id}`,onClick:u=>a(u,o.id),tabIndex:e?0:-1,children:[D.jsxs("small",{className:"mono",children:["0",l+1]}),D.jsx("span",{className:"mask",children:D.jsx("span",{className:"menu__in display",children:o.label})})]})},o.id))}),D.jsxs("div",{className:"menu__foot mono",children:[D.jsx("a",{href:`mailto:${cs.email}`,tabIndex:e?0:-1,children:cs.email}),D.jsx("span",{children:"KOLHAPUR, INDIA"})]})]})]})}function QC({ready:n}){const e=We.useRef(),[t,i]=We.useState("");We.useEffect(()=>{const s=()=>i(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}));s();const a=setInterval(s,3e4);return()=>clearInterval(a)},[]),We.useEffect(()=>{if(Lr())return;const s=Ye.context(()=>{if(Ye.to(".hero__bg",{scale:1.2,yPercent:8,ease:"none",scrollTrigger:{trigger:e.current,start:"top top",end:"bottom top",scrub:!0}}),Ye.to(".hero__ui",{opacity:0,ease:"none",scrollTrigger:{trigger:e.current,start:"20% top",end:"70% top",scrub:!0}}),WT())return;const a=[[".hero__bg",-14],[".hero__trails",28],[".hero__name",-24],[".hero__glow",40],[".hero__portrait-in",36]].map(([l,u])=>({d:u,x:Ye.quickTo(l,"x",{duration:.9,ease:"power3"}),y:Ye.quickTo(l,"y",{duration:.9,ease:"power3"})})),o=l=>{const u=l.clientX/window.innerWidth-.5,c=l.clientY/window.innerHeight-.5;a.forEach(d=>{d.x(u*d.d),d.y(c*d.d*.6)})};e.current.addEventListener("mousemove",o)},e);return()=>s.revert()},[]),We.useEffect(()=>{if(!n||Lr())return;const s=Ye.context(()=>{Ye.timeline({defaults:{ease:"expo.out"}}).from(".hero__bg",{opacity:0,duration:2.2,ease:"power2.out"},0).from(".hero__trails",{opacity:0,duration:2.5,ease:"power2.out"},.2).from(".hero__word-in",{yPercent:115,duration:1.4,stagger:.15},.15).from(".hero__portrait-in",{yPercent:14,opacity:0,scale:1.06,duration:1.6},.35).from(".hero__fade",{opacity:0,y:24,duration:1,stagger:.07,ease:"power3.out"},.9)},e);return()=>s.revert()},[n]);const r=s=>{s.preventDefault(),b0("work")};return D.jsxs("section",{id:"top",className:"hero",ref:e,children:[D.jsx("div",{className:"hero__bg",style:{backgroundImage:`url(${oh.heroBg})`}}),D.jsxs("div",{className:"hero__trails","aria-hidden":"true",children:[D.jsx("i",{}),D.jsx("i",{}),D.jsx("i",{}),D.jsx("i",{}),D.jsx("i",{})]}),D.jsx("div",{className:"hero__vignette","aria-hidden":"true"}),D.jsxs("h1",{className:"hero__name","aria-label":"Arjun Adurkar",children:[D.jsx("span",{className:"hero__word","aria-hidden":"true",children:D.jsx("span",{className:"hero__word-in",children:"ARJUN"})}),D.jsx("span",{className:"hero__word","aria-hidden":"true",children:D.jsx("span",{className:"hero__word-in",children:"ADURKAR"})})]}),D.jsx("div",{className:"hero__glow","aria-hidden":"true"}),D.jsx("div",{className:"hero__portrait",children:D.jsx("img",{className:"hero__portrait-in",src:oh.portrait,alt:"Portrait of Arjun Adurkar"})}),D.jsxs("div",{className:"hero__ui",children:[D.jsxs("p",{className:"hero__mid hero__mid--l hero__fade",children:[D.jsx("span",{className:"mono",children:"(01) Role"}),"CREATIVE FRONTEND",D.jsx("br",{}),"DEVELOPER / DESIGNER"]}),D.jsxs("p",{className:"hero__mid hero__mid--r hero__fade",children:[D.jsx("span",{className:"mono",children:"(02) Location"}),"BASED IN",D.jsx("br",{}),"KOLHAPUR, INDIA"]}),D.jsxs("div",{className:"hero__works hero__fade mono",children:[D.jsx("span",{className:"hero__works-title",children:"SELECTED WORKS"}),D.jsx("ol",{children:P0.slice(0,3).map(s=>D.jsx("li",{children:D.jsxs("a",{href:"#work",onClick:r,children:[s.num," — ",s.short]})},s.num))})]}),D.jsxs("div",{className:"hero__cta hero__fade",children:[D.jsxs("p",{className:"mono",children:["I BUILD DIGITAL EXPERIENCES",D.jsx("br",{}),"THAT COMBINE CODE,",D.jsx("br",{}),"DESIGN AND MOTION."]}),D.jsxs("a",{href:"#work",className:"btn btn--solid",onClick:r,"data-magnetic":!0,children:["EXPLORE MY WORK ",D.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]}),D.jsxs("div",{className:"hero__bar mono hero__fade",children:[D.jsxs("span",{className:"avail",children:[D.jsx("i",{"aria-hidden":"true"})," AVAILABLE FOR WORK"]}),D.jsxs("span",{className:"hero__bar-mid",children:["KOLHAPUR · ",t," IST · 16.70°N 74.24°E"]}),D.jsxs("span",{children:["B.TECH COMPUTER SCIENCE ",D.jsx("b",{"aria-hidden":"true",children:"↓"})]})]})]})}function Hl({text:n}){return n.split("|").map((e,t)=>D.jsxs(We.Fragment,{children:[t>0&&D.jsx("br",{}),e.split(" ").map((i,r)=>D.jsxs(We.Fragment,{children:[D.jsx("span",{className:"mask",children:D.jsx("span",{className:"mask__in",children:i})})," "]},r))]},t))}function JC({items:n,reverse:e=!1,className:t=""}){const i=[...n,...n],r=s=>D.jsx("div",{className:"marquee__row","aria-hidden":s>0?"true":void 0,children:i.map((a,o)=>D.jsxs("span",{children:[a,D.jsx("b",{children:"—"})]},o))});return D.jsx("div",{className:`marquee ${e?"is-rev":""} ${t}`,children:D.jsxs("div",{className:"marquee__track",children:[r(0),r(1)]})})}function eb(){const n=We.useRef();return zl(n),We.useEffect(()=>{if(Lr())return;const e=Ye.context(()=>{Ye.fromTo(".about__img img",{scale:1.35},{scale:1,ease:"none",scrollTrigger:{trigger:".about__img",start:"top bottom",end:"bottom top",scrub:!0}}),Ye.fromTo(".about__img",{clipPath:"inset(18% 12% 18% 12%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:".about__img",start:"top 92%",end:"top 35%",scrub:!0}})},n);return()=>e.revert()},[]),D.jsxs("section",{id:"about",className:"about",ref:n,children:[D.jsxs("div",{className:"sec",children:[D.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[D.jsx("span",{children:"(02) About"}),D.jsx("span",{children:yo.secondaryRole})]}),D.jsx("i",{className:"sec__line","data-line":!0}),D.jsx("h2",{className:"display h-xl glitch",children:D.jsx(Hl,{text:"MORE THAN|JUST CODE."})}),D.jsxs("div",{className:"about__grid",children:[D.jsxs("figure",{className:"about__img distort","data-cursor":"",children:[D.jsx("img",{src:oh.about,alt:"Arjun Adurkar at work",loading:"lazy"}),D.jsx("figcaption",{className:"mono",children:"FIG. 01 — KOLHAPUR, INDIA"})]}),D.jsxs("div",{className:"about__text",children:[D.jsx("p",{className:"about__lead","data-fade":!0,children:yo.tagline}),D.jsx("p",{"data-fade":!0,children:"I’m a creative frontend developer who loves turning ideas into interactive digital experiences. I build with React and GSAP, and I bring a visual designer’s eye and a video editor’s sense of timing to every interface — because great websites should feel like films you can touch."}),D.jsx("p",{"data-fade":!0,children:"Outside of code I design visuals and edit video, which keeps my work focused on rhythm, motion and detail."}),D.jsxs("dl",{className:"about__facts mono","data-fade":!0,children:[D.jsxs("div",{children:[D.jsx("dt",{children:"Role"}),D.jsx("dd",{children:yo.role})]}),D.jsxs("div",{children:[D.jsx("dt",{children:"Also"}),D.jsx("dd",{children:yo.secondaryRole})]}),D.jsxs("div",{children:[D.jsx("dt",{children:"Education"}),D.jsx("dd",{children:yo.education})]}),D.jsxs("div",{children:[D.jsx("dt",{children:"Status"}),D.jsx("dd",{className:"orange",children:yo.status})]})]})]})]})]}),D.jsx(JC,{items:["DEVELOPER","DESIGNER","CREATOR","DEVELOPER"]})]})}const tb=({text:n})=>[...n].map((e,t)=>D.jsx("span",{className:"ch",style:{"--i":t},"aria-hidden":"true",children:e===" "?" ":e},t));function nb(){const n=We.useRef();zl(n),We.useEffect(()=>{if(Lr())return;const t=Ye.context(()=>{Ye.set(".tile",{opacity:0,y:50}),st.batch(".tile",{start:"top 92%",once:!0,onEnter:i=>Ye.to(i,{opacity:1,y:0,duration:.9,stagger:.07,ease:"power3.out"})})},n);return()=>t.revert()},[]);const e=t=>{const i=t.currentTarget.getBoundingClientRect();t.currentTarget.style.setProperty("--mx",`${t.clientX-i.left}px`),t.currentTarget.style.setProperty("--my",`${t.clientY-i.top}px`)};return D.jsxs("section",{id:"skills",className:"sec skills",ref:n,children:[D.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[D.jsx("span",{children:"(03) Technical Skills"}),D.jsx("span",{children:"Tools I work with"})]}),D.jsx("i",{className:"sec__line","data-line":!0}),D.jsx("h2",{className:"display h-lg glitch",children:D.jsx(Hl,{text:"THE TOOLKIT."})}),D.jsx("ul",{className:"bento",children:qC.map((t,i)=>D.jsxs("li",{className:`tile ${t.cls} ${t.learning?"is-learning":""}`,onMouseMove:e,tabIndex:0,"aria-label":`${t.name} — ${t.group}${t.learning?", currently learning":""}`,children:[D.jsx("span",{className:"tile__idx mono",children:String(i+1).padStart(2,"0")}),D.jsx("span",{className:"tile__group mono",children:t.group}),D.jsx("strong",{className:"tile__name",children:D.jsx(tb,{text:t.name})}),t.note&&D.jsxs("span",{className:"tile__note mono",children:[t.learning?"● ":"",t.note]})]},t.name))})]})}function Jx({href:n,label:e}){if(jC(n))return D.jsxs("span",{className:"btn btn--sm is-placeholder","aria-disabled":"true",title:"Placeholder — set the real URL in src/data.js",children:[e," ",D.jsx("small",{children:"(ADD LINK)"})]});const t=/^https?:/.test(n);return D.jsxs("a",{className:"btn btn--sm",href:n,...t?{target:"_blank",rel:"noreferrer"}:{},"data-magnetic":!0,children:[e," ",D.jsx("span",{"aria-hidden":"true",children:"↗"})]})}function ib(){const n=We.useRef(),e=We.useRef(),t=We.useRef(null),[i,r]=We.useState(null);zl(n),We.useEffect(()=>{const a=Ye.matchMedia();return a.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)",()=>{const o=()=>e.current.scrollWidth-window.innerWidth,l=Ye.to(e.current,{x:()=>-o(),ease:"none",scrollTrigger:{trigger:".projects",start:"top top",end:()=>"+="+o(),pin:!0,scrub:1,anticipatePin:1,invalidateOnRefresh:!0}});return t.current={st:l.scrollTrigger,dist:o},Ye.utils.toArray(".proj").forEach(u=>{const c={trigger:u,containerAnimation:l,start:"left 92%",toggleActions:"play none none none"};Ye.from(u.querySelector(".proj__img"),{clipPath:"inset(0 100% 0 0)",duration:1.3,ease:"expo.out",scrollTrigger:c}),Ye.from(u.querySelector(".proj__img img"),{scale:1.5,duration:1.6,ease:"expo.out",scrollTrigger:c})}),Ye.fromTo(".projects__bar i",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:".projects",start:"top top",end:()=>"+="+o(),scrub:!0}}),()=>t.current=null},n),()=>a.revert()},[]);const s=a=>{const o=t.current,l=a.target.closest(".proj");if(!o||!l)return;const u=Math.min(1,Math.max(0,l.offsetLeft/o.dist()));window.scrollTo({top:o.st.start+u*(o.st.end-o.st.start)})};return D.jsx("div",{id:"work",ref:n,children:D.jsxs("section",{className:"projects","aria-label":"Featured projects",children:[D.jsxs("div",{className:"projects__head",children:[D.jsxs("div",{children:[D.jsx("span",{className:"mono",children:"(04) Featured Projects"}),D.jsx("h2",{className:"display h-lg glitch",children:D.jsx(Hl,{text:"SELECTED WORK"})})]}),D.jsx("span",{className:"mono projects__hint",children:"SCROLL → / SWIPE →"})]}),D.jsx("div",{className:"projects__track",ref:e,onFocus:s,children:P0.map(a=>{const o=i===a.num;return D.jsxs("article",{className:"proj",children:[D.jsxs("div",{className:"proj__img distort","data-cursor":"",children:[D.jsx("img",{src:a.image,alt:`${a.name} thumbnail`,loading:"lazy"}),D.jsx("span",{className:"proj__num display",children:a.num}),D.jsxs("div",{className:`proj__more ${o?"is-open":""}`,id:`more-${a.num}`,"aria-hidden":!o,children:[D.jsx("span",{className:"mono",children:"PROJECT DETAILS"}),a.details.map((l,u)=>D.jsx("p",{children:l},u)),D.jsx("ul",{className:"mono",children:a.stack.map(l=>D.jsx("li",{children:l},l))})]})]}),D.jsxs("div",{className:"proj__meta",children:[D.jsx("span",{className:"mono proj__cat",children:a.category}),D.jsx("h3",{className:"display",children:a.name}),D.jsx("p",{className:"proj__desc",children:a.description}),D.jsx("ul",{className:"proj__stack mono",children:a.stack.map(l=>D.jsx("li",{children:l},l))}),D.jsxs("div",{className:"proj__actions",children:[D.jsx(Jx,{href:a.github,label:"GITHUB"}),D.jsx(Jx,{href:a.live,label:"LIVE DEMO"}),D.jsx("button",{className:"btn btn--sm",onClick:()=>r(o?null:a.num),"aria-expanded":o,"aria-controls":`more-${a.num}`,children:o?"CLOSE −":"DETAILS +"})]})]})]},a.num)})}),D.jsx("div",{className:"projects__bar","aria-hidden":"true",children:D.jsx("i",{})})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const D0="187",rb=0,eS=1,sb=2,gd=1,ab=2,Tu=3,so=0,Ai=1,wr=2,Ka=0,$u=1,vg=2,tS=3,nS=4,ob=5,ko=100,lb=101,ub=102,cb=103,fb=104,db=200,hb=201,pb=202,mb=203,XT=204,YT=205,gb=206,_b=207,vb=208,xb=209,Sb=210,yb=211,Mb=212,Eb=213,Tb=214,xg=0,Sg=1,yg=2,Tc=3,Mg=4,Eg=5,Tg=6,wg=7,$T=0,wb=1,Ab=2,vs=0,L0=1,N0=2,I0=3,Oh=4,U0=5,O0=6,F0=7,jT=300,Dl=301,wc=302,wp=303,Ap=304,Ag=1e3,ps=1001,Rg=1002,In=1003,Rb=1004,Sf=1005,vi=1006,Rp=1007,qs=1008,Gi=1009,qT=1010,KT=1011,Ac=1012,k0=1013,Zr=1014,Ar=1015,Ri=1016,B0=1017,z0=1018,Ll=1020,ZT=35902,QT=35899,JT=1021,e1=1022,Yr=1023,_a=1026,Ks=1027,H0=1028,G0=1029,ao=1030,V0=1031,W0=1033,_d=33776,vd=33777,xd=33778,Sd=33779,Cg=35840,bg=35841,Pg=35842,Dg=35843,Lg=36196,Ng=37492,Ig=37496,Ug=37488,Og=37489,lh=37490,Fg=37491,kg=37808,Bg=37809,zg=37810,Hg=37811,Gg=37812,Vg=37813,Wg=37814,Xg=37815,Yg=37816,$g=37817,jg=37818,qg=37819,Kg=37820,Zg=37821,Qg=36492,Jg=36494,e_=36495,t_=36283,n_=36284,uh=36285,i_=36286,Cb=3200,r_=0,bb=1,Hs="",Bi="srgb",ch="srgb-linear",fh="linear",At="srgb",Cp=7680,Pb=519,Db=512,Lb=513,Nb=514,t1=515,Ib=516,Ub=517,n1=518,i1=519,Ob=35044,iS="300 es",Rr=2e3,Rc=2001;function Fb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Cc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kb(){const n=Cc("canvas");return n.style.display="block",n}const rS={};function sS(...n){const e="THREE."+n.shift();console.log(e,...n)}function r1(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=r1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Tt(...n){n=r1(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ml(...n){const e=n.join(" ");e in rS||(rS[e]=!0,Ke(...n))}function Bb(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const zb={[xg]:xg,[yg]:Tg,[Mg]:Mg,[Tc]:Eg,[Sg]:Sg,[Tg]:yg,[wg]:wg,[Eg]:Tc};class ho{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=Math.PI/180,s_=180/Math.PI;function kc(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function _t(n,e,t){return Math.max(e,Math.min(t,n))}function Hb(n,e){return(n%e+e)%e}function bp(n,e,t){return(1-t)*n+t*e}function Gb(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function X0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vb(n,e){if(e.constructor===Float32Array)return n;const t=X0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Wb(n,e){if(e.constructor===Float32Array)return n;const t=X0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const tv=class tv{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tv.prototype.isVector2=!0;let Qe=tv;class Gl{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],f=s[a+0],h=s[a+1],g=s[a+2],v=s[a+3];if(d!==v||l!==f||u!==h||c!==g){let _=l*f+u*h+c*g+d*v;_<0&&(f=-f,h=-h,g=-g,v=-v,_=-_);let p=1-o;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);p=Math.sin(p*m)/S,o=Math.sin(o*m)/S,l=l*p+f*o,u=u*p+h*o,c=c*p+g*o,d=d*p+v*o}else{l=l*p+f*o,u=u*p+h*o,c=c*p+g*o,d=d*p+v*o;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[a],f=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+c*d+l*h-u*f,e[t+1]=l*g+c*f+u*d-o*h,e[t+2]=u*g+c*h+o*f-l*d,e[t+3]=c*g-o*d-l*f-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),d=o(s/2),f=l(i/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=f*c*d+u*h*g,this._y=u*h*d-f*c*g,this._z=u*c*g+f*h*d,this._w=u*c*d-f*h*g;break;case"YXZ":this._x=f*c*d+u*h*g,this._y=u*h*d-f*c*g,this._z=u*c*g-f*h*d,this._w=u*c*d+f*h*g;break;case"ZXY":this._x=f*c*d-u*h*g,this._y=u*h*d+f*c*g,this._z=u*c*g+f*h*d,this._w=u*c*d-f*h*g;break;case"ZYX":this._x=f*c*d-u*h*g,this._y=u*h*d+f*c*g,this._z=u*c*g-f*h*d,this._w=u*c*d+f*h*g;break;case"YZX":this._x=f*c*d+u*h*g,this._y=u*h*d+f*c*g,this._z=u*c*g-f*h*d,this._w=u*c*d-f*h*g;break;case"XZY":this._x=f*c*d-u*h*g,this._y=u*h*d-f*c*g,this._z=u*c*g+f*h*d,this._w=u*c*d+f*h*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(a-r)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(c-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+u)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(s-u)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nv=class nv{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(aS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(aS.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*u+a*d-o*c,this.y=i+l*c+o*u-s*d,this.z=r+l*d+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pp.copy(this).projectOnVector(e),this.sub(Pp)}reflect(e){return this.sub(Pp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nv.prototype.isVector3=!0;let W=nv;const Pp=new W,aS=new Gl,iv=class iv{constructor(e,t,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u)}set(e,t,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],f=i[2],h=i[5],g=i[8],v=r[0],_=r[3],p=r[6],m=r[1],S=r[4],y=r[7],E=r[2],T=r[5],x=r[8];return s[0]=a*v+o*m+l*E,s[3]=a*_+o*S+l*T,s[6]=a*p+o*y+l*x,s[1]=u*v+c*m+d*E,s[4]=u*_+c*S+d*T,s[7]=u*p+c*y+d*x,s[2]=f*v+h*m+g*E,s[5]=f*_+h*S+g*T,s[8]=f*p+h*y+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=c*a-o*u,f=o*l-c*s,h=u*s-a*l,g=t*d+i*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(r*u-c*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(c*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=h*v,e[7]=(i*l-u*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return ml("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dp.makeScale(e,t)),this}rotate(e){return ml("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dp.makeRotation(-e)),this}translate(e,t){return ml("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};iv.prototype.isMatrix3=!0;let Je=iv;const Dp=new Je,oS=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lS=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xb(){const n={enabled:!0,workingColorSpace:ch,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===At&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=gl(r.r),r.g=gl(r.g),r.b=gl(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hs?fh:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ch]:{primaries:e,whitePoint:i,transfer:fh,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:e,whitePoint:i,transfer:At,toXYZ:oS,fromXYZ:lS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),n}const gt=Xb();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Mo;class Yb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mo===void 0&&(Mo=Cc("canvas")),Mo.width=e.width,Mo.height=e.height;const r=Mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=xs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $b=0;class Y0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=kc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Lp(r[a].image)):s.push(Lp(r[a]))}else s=Lp(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Lp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let jb=0;const Np=new W;class Qn extends ho{constructor(e=Qn.DEFAULT_IMAGE,t=Qn.DEFAULT_MAPPING,i=ps,r=ps,s=vi,a=qs,o=Yr,l=Gi,u=Qn.DEFAULT_ANISOTROPY,c=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=kc(),this.name="",this.source=new Y0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Np).x}get height(){return this.source.getSize(Np).y}get depth(){return this.source.getSize(Np).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jT)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ag:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Rg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ag:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Rg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=jT;Qn.DEFAULT_ANISOTROPY=1;const rv=class rv{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],f=l[1],h=l[5],g=l[9],v=l[2],_=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+_)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,y=(h+1)/2,E=(p+1)/2,T=(c+f)/4,x=(d+v)/4,M=(g+_)/4;return S>y&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=T/i,s=x/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(d-v)*(d-v)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(d-v)/m,this.z=(f-c)/m,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_t(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rv.prototype.isVector4=!0;let qt=rv;class qb extends ho{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Y0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends qb{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class s1 extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kb extends Qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const mh=class mh{constructor(e,t,i,r,s,a,o,l,u,c,d,f,h,g,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,u,c,d,f,h,g,v,_)}set(e,t,i,r,s,a,o,l,u,c,d,f,h,g,v,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mh().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Eo.setFromMatrixColumn(e,0).length(),s=1/Eo.setFromMatrixColumn(e,1).length(),a=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*c,h=a*d,g=o*c,v=o*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=h+g*u,t[5]=f-v*u,t[9]=-o*l,t[2]=v-f*u,t[6]=g+h*u,t[10]=a*l}else if(e.order==="YXZ"){const f=l*c,h=l*d,g=u*c,v=u*d;t[0]=f+v*o,t[4]=g*o-h,t[8]=a*u,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=h*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*c,h=l*d,g=u*c,v=u*d;t[0]=f-v*o,t[4]=-a*d,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*c,t[9]=v-f*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*c,h=a*d,g=o*c,v=o*d;t[0]=l*c,t[4]=g*u-h,t[8]=f*u+v,t[1]=l*d,t[5]=v*u+f,t[9]=h*u-g,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*u,g=o*l,v=o*u;t[0]=l*c,t[4]=v-f*d,t[8]=g*d+h,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=h*d+g,t[10]=f-v*d}else if(e.order==="XZY"){const f=a*l,h=a*u,g=o*l,v=o*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=f*d+v,t[5]=a*c,t[9]=h*d-g,t[2]=g*d-h,t[6]=o*c,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zb,e,Qb)}lookAt(e,t,i){const r=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Ps.crossVectors(i,Ni),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Ps.crossVectors(i,Ni)),Ps.normalize(),yf.crossVectors(Ni,Ps),r[0]=Ps.x,r[4]=yf.x,r[8]=Ni.x,r[1]=Ps.y,r[5]=yf.y,r[9]=Ni.y,r[2]=Ps.z,r[6]=yf.z,r[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],f=i[9],h=i[13],g=i[2],v=i[6],_=i[10],p=i[14],m=i[3],S=i[7],y=i[11],E=i[15],T=r[0],x=r[4],M=r[8],P=r[12],R=r[1],L=r[5],U=r[9],X=r[13],N=r[2],G=r[6],$=r[10],F=r[14],z=r[3],k=r[7],C=r[11],K=r[15];return s[0]=a*T+o*R+l*N+u*z,s[4]=a*x+o*L+l*G+u*k,s[8]=a*M+o*U+l*$+u*C,s[12]=a*P+o*X+l*F+u*K,s[1]=c*T+d*R+f*N+h*z,s[5]=c*x+d*L+f*G+h*k,s[9]=c*M+d*U+f*$+h*C,s[13]=c*P+d*X+f*F+h*K,s[2]=g*T+v*R+_*N+p*z,s[6]=g*x+v*L+_*G+p*k,s[10]=g*M+v*U+_*$+p*C,s[14]=g*P+v*X+_*F+p*K,s[3]=m*T+S*R+y*N+E*z,s[7]=m*x+S*L+y*G+E*k,s[11]=m*M+S*U+y*$+E*C,s[15]=m*P+S*X+y*F+E*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],d=e[6],f=e[10],h=e[14],g=e[3],v=e[7],_=e[11],p=e[15],m=l*h-u*f,S=o*h-u*d,y=o*f-l*d,E=a*h-u*c,T=a*f-l*c,x=a*d-o*c;return t*(v*m-_*S+p*y)-i*(g*m-_*E+p*T)+r*(g*S-v*E+p*x)-s*(g*y-v*T+_*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=e[9],f=e[10],h=e[11],g=e[12],v=e[13],_=e[14],p=e[15],m=t*o-i*a,S=t*l-r*a,y=t*u-s*a,E=i*l-r*o,T=i*u-s*o,x=r*u-s*l,M=c*v-d*g,P=c*_-f*g,R=c*p-h*g,L=d*_-f*v,U=d*p-h*v,X=f*p-h*_,N=m*X-S*U+y*L+E*R-T*P+x*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/N;return e[0]=(o*X-l*U+u*L)*G,e[1]=(r*U-i*X-s*L)*G,e[2]=(v*x-_*T+p*E)*G,e[3]=(f*T-d*x-h*E)*G,e[4]=(l*R-a*X-u*P)*G,e[5]=(t*X-r*R+s*P)*G,e[6]=(_*y-g*x-p*S)*G,e[7]=(c*x-f*y+h*S)*G,e[8]=(a*U-o*R+u*M)*G,e[9]=(i*R-t*U-s*M)*G,e[10]=(g*T-v*y+p*m)*G,e[11]=(d*y-c*T-h*m)*G,e[12]=(o*P-a*L-l*M)*G,e[13]=(t*L-i*P+r*M)*G,e[14]=(v*S-g*E-_*m)*G,e[15]=(c*E-d*S+f*m)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,d=o+o,f=s*u,h=s*c,g=s*d,v=a*c,_=a*d,p=o*d,m=l*u,S=l*c,y=l*d,E=i.x,T=i.y,x=i.z;return r[0]=(1-(v+p))*E,r[1]=(h+y)*E,r[2]=(g-S)*E,r[3]=0,r[4]=(h-y)*T,r[5]=(1-(f+p))*T,r[6]=(_+m)*T,r[7]=0,r[8]=(g+S)*x,r[9]=(_-m)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Eo.set(r[0],r[1],r[2]).length();const o=Eo.set(r[4],r[5],r[6]).length(),l=Eo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),vr.copy(this);const u=1/a,c=1/o,d=1/l;return vr.elements[0]*=u,vr.elements[1]*=u,vr.elements[2]*=u,vr.elements[4]*=c,vr.elements[5]*=c,vr.elements[6]*=c,vr.elements[8]*=d,vr.elements[9]*=d,vr.elements[10]*=d,t.setFromRotationMatrix(vr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Rr,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Rr)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Rc)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Rr,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Rr)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===Rc)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};mh.prototype.isMatrix4=!0;let Ut=mh;const Eo=new W,vr=new Ut,Zb=new W(0,0,0),Qb=new W(1,1,1),Ps=new W,yf=new W,Ni=new W,uS=new Ut,cS=new Gl;class va{constructor(e=0,t=0,i=0,r=va.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cS.setFromEuler(this),this.setFromQuaternion(cS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}va.DEFAULT_ORDER="XYZ";class a1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jb=0;const fS=new W,To=new Gl,Jr=new Ut,Mf=new W,su=new W,eP=new W,tP=new Gl,dS=new W(1,0,0),hS=new W(0,1,0),pS=new W(0,0,1),mS={type:"added"},nP={type:"removed"},wo={type:"childadded",child:null},Ip={type:"childremoved",child:null};class Jn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=kc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();const e=new W,t=new va,i=new Gl,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Je}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(dS,e)}rotateY(e){return this.rotateOnAxis(hS,e)}rotateZ(e){return this.rotateOnAxis(pS,e)}translateOnAxis(e,t){return fS.copy(e).applyQuaternion(this.quaternion),this.position.add(fS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dS,e)}translateY(e){return this.translateOnAxis(hS,e)}translateZ(e){return this.translateOnAxis(pS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mf.copy(e):Mf.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),su.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jr.lookAt(su,Mf,this.up):Jr.lookAt(Mf,su,this.up),this.quaternion.setFromRotationMatrix(Jr),r&&(Jr.extractRotation(r.matrixWorld),To.setFromRotationMatrix(Jr),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mS),wo.child=e,this.dispatchEvent(wo),wo.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nP),Ip.child=e,this.dispatchEvent(Ip),Ip.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mS),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,e,eP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(su,tP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jn.DEFAULT_UP=new W(0,1,0);Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class el extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iP={type:"move"};class Up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new el,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new el,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new el,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const _=t.getJointPose(v,i),p=this._getHandJoint(u,v);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=c.position.distanceTo(d.position),h=.02,g=.005;u.inputState.pinching&&f>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iP)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new el;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const o1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ef={h:0,s:0,l:0};function Op(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Hb(e,1),t=_t(t,0,1),i=_t(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Op(a,s,e+1/3),this.g=Op(a,s,e),this.b=Op(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Bi){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bi){const i=o1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=gl(e.r),this.g=gl(e.g),this.b=gl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return gt.workingToColorSpace(Wn.copy(this),e),Math.round(_t(Wn.r*255,0,255))*65536+Math.round(_t(Wn.g*255,0,255))*256+Math.round(_t(Wn.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,r=Wn.g,s=Wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Bi){gt.workingToColorSpace(Wn.copy(this),e);const t=Wn.r,i=Wn.g,r=Wn.b;return e!==Bi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Ef);const i=bp(Ds.h,Ef.h,t),r=bp(Ds.s,Ef.s,t),s=bp(Ds.l,Ef.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new Ze;Ze.NAMES=o1;class $0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new $0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class l1 extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xr=new W,es=new W,Fp=new W,ts=new W,Ao=new W,Ro=new W,gS=new W,kp=new W,Bp=new W,zp=new W,Hp=new qt,Gp=new qt,Vp=new qt;class lr{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),xr.subVectors(e,t),r.cross(xr);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){xr.subVectors(r,t),es.subVectors(i,t),Fp.subVectors(e,t);const a=xr.dot(xr),o=xr.dot(es),l=xr.dot(Fp),u=es.dot(es),c=es.dot(Fp),d=a*u-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(u*l-o*c)*f,g=(a*c-o*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Hp.setScalar(0),Gp.setScalar(0),Vp.setScalar(0),Hp.fromBufferAttribute(e,t),Gp.fromBufferAttribute(e,i),Vp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Hp,s.x),a.addScaledVector(Gp,s.y),a.addScaledVector(Vp,s.z),a}static isFrontFacing(e,t,i,r){return xr.subVectors(i,t),es.subVectors(e,t),xr.cross(es).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xr.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xr.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return lr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return lr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return lr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return lr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return lr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ao.subVectors(r,i),Ro.subVectors(s,i),kp.subVectors(e,i);const l=Ao.dot(kp),u=Ro.dot(kp);if(l<=0&&u<=0)return t.copy(i);Bp.subVectors(e,r);const c=Ao.dot(Bp),d=Ro.dot(Bp);if(c>=0&&d<=c)return t.copy(r);const f=l*d-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Ao,a);zp.subVectors(e,s);const h=Ao.dot(zp),g=Ro.dot(zp);if(g>=0&&h<=g)return t.copy(s);const v=h*u-l*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(Ro,o);const _=c*g-h*d;if(_<=0&&d-c>=0&&h-g>=0)return gS.subVectors(s,r),o=(d-c)/(d-c+(h-g)),t.copy(r).addScaledVector(gS,o);const p=1/(_+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Ao,a).addScaledVector(Ro,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class po{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sr):Sr.fromBufferAttribute(s,a),Sr.applyMatrix4(e.matrixWorld),this.expandByPoint(Sr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tf.copy(i.boundingBox)),Tf.applyMatrix4(e.matrixWorld),this.union(Tf)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sr),Sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(au),wf.subVectors(this.max,au),Co.subVectors(e.a,au),bo.subVectors(e.b,au),Po.subVectors(e.c,au),Ls.subVectors(bo,Co),Ns.subVectors(Po,bo),Ra.subVectors(Co,Po);let t=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-Ra.z,Ra.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,Ra.z,0,-Ra.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-Ra.y,Ra.x,0];return!Wp(t,Co,bo,Po,wf)||(t=[1,0,0,0,1,0,0,0,1],!Wp(t,Co,bo,Po,wf))?!1:(Af.crossVectors(Ls,Ns),t=[Af.x,Af.y,Af.z],Wp(t,Co,bo,Po,wf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ns=[new W,new W,new W,new W,new W,new W,new W,new W],Sr=new W,Tf=new po,Co=new W,bo=new W,Po=new W,Ls=new W,Ns=new W,Ra=new W,au=new W,wf=new W,Af=new W,Ca=new W;function Wp(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ca.fromArray(n,s);const o=r.x*Math.abs(Ca.x)+r.y*Math.abs(Ca.y)+r.z*Math.abs(Ca.z),l=e.dot(Ca),u=t.dot(Ca),c=i.dot(Ca);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const cn=new W,Rf=new Qe;let rP=0;class ca extends ho{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rP++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ob,this.updateRanges=[],this.gpuType=Ar,this.version=0,this._normalizationScale=e!==void 0?X0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rf.fromBufferAttribute(this,t),Rf.applyMatrix3(e),this.setXY(t,Rf.x,Rf.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vb(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wb(e,this.array)}}class u1 extends ca{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class c1 extends ca{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends ca{constructor(e,t,i){super(new Float32Array(e),t,i)}}const sP=new po,ou=new W,Xp=new W;class Vl{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):sP.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ou.subVectors(e,this.center);const t=ou.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ou,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ou.copy(e.center).add(Xp)),this.expandByPoint(ou.copy(e.center).sub(Xp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aP=0;const tr=new Ut,Yp=new Jn,Do=new W,Ii=new po,lu=new po,wn=new W;class Pi extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aP++}),this.uuid=kc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fb(e)?c1:u1)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tr.makeRotationFromQuaternion(e),this.applyMatrix4(tr),this}rotateX(e){return tr.makeRotationX(e),this.applyMatrix4(tr),this}rotateY(e){return tr.makeRotationY(e),this.applyMatrix4(tr),this}rotateZ(e){return tr.makeRotationZ(e),this.applyMatrix4(tr),this}translate(e,t,i){return tr.makeTranslation(e,t,i),this.applyMatrix4(tr),this}scale(e,t,i){return tr.makeScale(e,t,i),this.applyMatrix4(tr),this}lookAt(e){return Yp.lookAt(e),Yp.updateMatrix(),this.applyMatrix4(Yp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];lu.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(Ii.min,lu.min),Ii.expandByPoint(wn),wn.addVectors(Ii.max,lu.max),Ii.expandByPoint(wn)):(Ii.expandByPoint(lu.min),Ii.expandByPoint(lu.max))}Ii.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)wn.fromBufferAttribute(o,u),l&&(Do.fromBufferAttribute(e,u),wn.add(Do)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ca(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new W,l[P]=new W;const c=new W,d=new W,f=new W,h=new Qe,g=new Qe,v=new Qe,_=new W,p=new W;function m(P,R,L){u[P]=u[R]=u[L]=1,c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),h.fromBufferAttribute(s,P),g.fromBufferAttribute(s,R),v.fromBufferAttribute(s,L),d.sub(c),f.sub(c),g.sub(h),v.sub(h);const U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(_.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(U),o[P].add(_),o[R].add(_),o[L].add(_),l[P].add(p),l[R].add(p),l[L].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){const L=S[P],U=L.start,X=L.count;for(let N=U,G=U+X;N<G;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new W,E=new W,T=new W,x=new W;function M(P){T.fromBufferAttribute(r,P),x.copy(T);const R=o[P];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(x,R);const U=E.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,U)}for(let P=0,R=i.count;P<R;++P)u[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ca(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new W,s=new W,a=new W,o=new W,l=new W,u=new W,c=new W,d=new W;if(e)for(let f=0,h=e.count;f<h;f+=3){const g=e.getX(f+0),v=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,s),d.subVectors(r,s),c.cross(d),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,d=o.normalized,f=new u.constructor(l.length*c);let h=0,g=0;for(let v=0,_=l.length;v<_;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*c;for(let p=0;p<c;p++)f[g++]=u[h++]}return new ca(f,c,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pi,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,d=u.length;c<d;c++){const f=u[c],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,f=u.length;d<f;d++){const h=u[d];c.push(h.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let f=0,h=d.length;f<h;f++)c.push(d[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $p=new W,oP=new W,lP=new Je;class ks{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$p.subVectors(i,t).cross(oP.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta($p),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||lP.getNormalMatrix(e),r=this.coplanarPoint($p).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uP=0;class Wl extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uP++}),this.uuid=kc(),this.name="",this.type="Material",this.blending=$u,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=XT,this.blendDst=YT,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Tc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cp,this.stencilZFail=Cp,this.stencilZPass=Cp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ks().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const is=new W,jp=new W,Cf=new W,bf=new W;class f1{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jp.copy(e).add(t).multiplyScalar(.5),Cf.copy(t).sub(e).normalize(),bf.copy(this.origin).sub(jp);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Cf),o=bf.dot(this.direction),l=-bf.dot(Cf),u=bf.lengthSq(),c=Math.abs(1-a*a);let d,f,h,g;if(c>0)if(d=a*l-o,f=a*o-l,g=s*c,d>=0)if(f>=-g)if(f<=g){const v=1/c;d*=v,f*=v,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+u}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;else f<=-g?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+u):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+u);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(jp).addScaledVector(Cf,f),h}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);const i=is.dot(this.direction),r=is.dot(is)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,g=t.x-a.x,v=t.y-a.y,_=t.z-a.z,p=i.x-a.x,m=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let x,M,P,R,L,U,X,N,G,$,F,z;if(y>=E&&y>=T?(P=l,U=d,G=g,z=p,l>=0?(x=u,M=c,R=f,L=h,X=v,N=_,$=m,F=S):(x=c,M=u,R=h,L=f,X=_,N=v,$=S,F=m)):E>=T?(P=u,U=f,G=v,z=m,u>=0?(x=c,M=l,R=h,L=d,X=_,N=g,$=S,F=p):(x=l,M=c,R=d,L=h,X=g,N=_,$=p,F=S)):(P=c,U=h,G=_,z=S,c>=0?(x=l,M=u,R=d,L=f,X=g,N=v,$=p,F=m):(x=u,M=l,R=f,L=d,X=v,N=g,$=m,F=p)),P===0)return null;const k=x/P,C=M/P,K=1/P,ce=R-k*U,Oe=L-C*U,q=X-k*G,le=N-C*G,he=$-k*z,Ee=F-C*z,pe=he*le-Ee*q,De=ce*Ee-Oe*he,vt=q*Oe-le*ce;if(r){if(pe<0||De<0||vt<0)return null}else if((pe<0||De<0||vt<0)&&(pe>0||De>0||vt>0))return null;const we=pe+De+vt;if(we===0)return null;const je=K*(pe*U+De*G+vt*z);return(we>0?je<0:je>0)?null:this.at(je/we,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oo extends Wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=$T,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _S=new Ut,ba=new f1,Pf=new Vl,vS=new W,Df=new W,Lf=new W,Nf=new W,qp=new W,If=new W,xS=new W,Uf=new W;class hn extends Jn{constructor(e=new Pi,t=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){If.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],d=s[l];c!==0&&(qp.fromBufferAttribute(d,e),a?If.addScaledVector(qp,c):If.addScaledVector(qp.sub(t),c))}t.add(If)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pf.copy(i.boundingSphere),Pf.applyMatrix4(s),ba.copy(e.ray).recast(e.near),!(Pf.containsPoint(ba.origin)===!1&&(ba.intersectSphere(Pf,vS)===null||ba.origin.distanceToSquared(vS)>(e.far-e.near)**2))&&(_S.copy(s).invert(),ba.copy(e.ray).applyMatrix4(_S),!(i.boundingBox!==null&&ba.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ba)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const _=f[g],p=a[_.materialIndex],m=Math.max(_.start,h.start),S=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,E=S;y<E;y+=3){const T=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);r=Of(this,p,e,i,u,c,d,T,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let _=g,p=v;_<p;_+=3){const m=o.getX(_),S=o.getX(_+1),y=o.getX(_+2);r=Of(this,a,e,i,u,c,d,m,S,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const _=f[g],p=a[_.materialIndex],m=Math.max(_.start,h.start),S=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,E=S;y<E;y+=3){const T=y,x=y+1,M=y+2;r=Of(this,p,e,i,u,c,d,T,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let _=g,p=v;_<p;_+=3){const m=_,S=_+1,y=_+2;r=Of(this,a,e,i,u,c,d,m,S,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function cP(n,e,t,i,r,s,a,o){let l;if(e.side===Ai?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===so,o),l===null)return null;Uf.copy(o),Uf.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Uf);return u<t.near||u>t.far?null:{distance:u,point:Uf.clone(),object:n}}function Of(n,e,t,i,r,s,a,o,l,u){n.getVertexPosition(o,Df),n.getVertexPosition(l,Lf),n.getVertexPosition(u,Nf);const c=cP(n,e,t,i,Df,Lf,Nf,xS);if(c){const d=new W;lr.getBarycoord(xS,Df,Lf,Nf,d),r&&(c.uv=lr.getInterpolatedAttribute(r,o,l,u,d,new Qe)),s&&(c.uv1=lr.getInterpolatedAttribute(s,o,l,u,d,new Qe)),a&&(c.normal=lr.getInterpolatedAttribute(a,o,l,u,d,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new W,materialIndex:0};lr.getNormal(Df,Lf,Nf,f.normal),c.face=f,c.barycoord=d}return c}class d1 extends Qn{constructor(e=null,t=1,i=1,r,s,a,o,l,u=In,c=In,d,f){super(null,a,o,l,u,c,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class SS extends ca{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new Ut,yS=new Ut,Ff=[],MS=new po,fP=new Ut,uu=new hn,cu=new Vl;class dP extends hn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new SS(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fP)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new po),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),MS.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(MS)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),cu.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(cu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(uu.geometry=this.geometry,uu.material=this.material,uu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(i),e.ray.intersectsSphere(cu)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Lo),yS.multiplyMatrices(i,Lo),uu.matrixWorld=yS,uu.raycast(e,Ff);for(let a=0,o=Ff.length;a<o;a++){const l=Ff[a];l.instanceId=s,l.object=this,t.push(l)}Ff.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new SS(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new d1(new Float32Array(r*this.count),r,this.count,H0,Ar));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pa=new Vl,hP=new Qe(.5,.5),kf=new W;class bc{constructor(e=new ks,t=new ks,i=new ks,r=new ks,s=new ks,a=new ks){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rr,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],d=s[5],f=s[6],h=s[7],g=s[8],v=s[9],_=s[10],p=s[11],m=s[12],S=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-a,h-c,p-g,E-m).normalize(),r[1].setComponents(u+a,h+c,p+g,E+m).normalize(),r[2].setComponents(u+o,h+d,p+v,E+S).normalize(),r[3].setComponents(u-o,h-d,p-v,E-S).normalize(),i)r[4].setComponents(l,f,_,y).normalize(),r[5].setComponents(u-l,h-f,p-_,E-y).normalize();else if(r[4].setComponents(u-l,h-f,p-_,E-y).normalize(),t===Rr)r[5].setComponents(u+l,h+f,p+_,E+y).normalize();else if(t===Rc)r[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pa)}intersectsSprite(e){Pa.center.set(0,0,0);const t=hP.distanceTo(e.center);return Pa.radius=.7071067811865476+t,Pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pa)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(kf.x=r.normal.x>0?e.max.x:e.min.x,kf.y=r.normal.y>0?e.max.y:e.min.y,kf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kf)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ES=new Ut;class j0{constructor(){this.coordinateSystem=Rr,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ES.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new bc),i[r].setFromProjectionMatrix(ES,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new j0().copy(this)}}class a_ extends Wl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dh=new W,hh=new W,TS=new Ut,fu=new f1,Bf=new Vl,Kp=new W,wS=new W;class h1 extends Jn{constructor(e=new Pi,t=new a_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)dh.fromBufferAttribute(t,r-1),hh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=dh.distanceTo(hh);e.setAttribute("lineDistance",new Zt(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bf.copy(i.boundingSphere),Bf.applyMatrix4(r),Bf.radius+=s,e.ray.intersectsSphere(Bf)===!1)return;TS.copy(r).invert(),fu.copy(e.ray).applyMatrix4(TS);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=h,_=g-1;v<_;v+=u){const p=c.getX(v),m=c.getX(v+1),S=zf(this,e,fu,l,p,m,v);S&&t.push(S)}if(this.isLineLoop){const v=c.getX(g-1),_=c.getX(h),p=zf(this,e,fu,l,v,_,g-1);p&&t.push(p)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=h,_=g-1;v<_;v+=u){const p=zf(this,e,fu,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=zf(this,e,fu,l,g-1,h,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zf(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(dh.fromBufferAttribute(o,r),hh.fromBufferAttribute(o,s),t.distanceSqToSegment(dh,hh,Kp,wS)>i)return;Kp.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(Kp);if(!(u<e.near||u>e.far))return{distance:u,point:wS.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const AS=new W,RS=new W;class pP extends h1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)AS.fromBufferAttribute(t,r),RS.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+AS.distanceTo(RS);e.setAttribute("lineDistance",new Zt(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p1 extends Qn{constructor(e=[],t=Dl,i,r,s,a,o,l,u,c){super(e,t,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nl extends Qn{constructor(e,t,i=Zr,r,s,a,o=In,l=In,u,c=_a,d=1){if(c!==_a&&c!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Y0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class m1 extends Nl{constructor(e,t=Zr,i=Dl,r,s,a=In,o=In,l,u=_a){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class g1 extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pr extends Pi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],d=[];let f=0,h=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2));function g(v,_,p,m,S,y,E,T,x,M,P){const R=y/x,L=E/M,U=y/2,X=E/2,N=T/2,G=x+1,$=M+1;let F=0,z=0;const k=new W;for(let C=0;C<$;C++){const K=C*L-X;for(let ce=0;ce<G;ce++){const Oe=ce*R-U;k[v]=Oe*m,k[_]=K*S,k[p]=N,u.push(k.x,k.y,k.z),k[v]=0,k[_]=0,k[p]=T>0?1:-1,c.push(k.x,k.y,k.z),d.push(ce/x),d.push(1-C/M),F+=1}}for(let C=0;C<M;C++)for(let K=0;K<x;K++){const ce=f+K+G*C,Oe=f+K+G*(C+1),q=f+(K+1)+G*(C+1),le=f+(K+1)+G*C;l.push(ce,Oe,le),l.push(Oe,q,le),z+=6}o.addGroup(h,z,P),h+=z,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Hf=new W,Gf=new W,Zp=new W,Vf=new lr;class mP extends Pi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(yd*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],c=["a","b","c"],d=new Array(3),f=new Map,h=[];for(let g=0;g<l;g+=3){a?(u[0]=a.getX(g),u[1]=a.getX(g+1),u[2]=a.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);const{a:v,b:_,c:p}=Vf;if(v.fromBufferAttribute(o,u[0]),_.fromBufferAttribute(o,u[1]),p.fromBufferAttribute(o,u[2]),Vf.getNormal(Zp),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let m=0;m<3;m++){const S=(m+1)%3,y=d[m],E=d[S],T=Vf[c[m]],x=Vf[c[S]],M=`${y}_${E}`,P=`${E}_${y}`,R=f.get(P);R?(Zp.dot(R.normal)<=s&&(h.push(T.x,T.y,T.z),h.push(x.x,x.y,x.z)),f.set(P,null)):f.has(M)||f.set(M,{index0:u[m],index1:u[S],normal:Zp.clone()})}}for(const g of f.values())if(g){const{index0:v,index1:_}=g;Hf.fromBufferAttribute(o,v),Gf.fromBufferAttribute(o,_),h.push(Hf.x,Hf.y,Hf.z),h.push(Gf.x,Gf.y,Gf.z)}this.setAttribute("position",new Zt(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class lo extends Pi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,d=e/o,f=t/l,h=[],g=[],v=[],_=[];for(let p=0;p<c;p++){const m=p*f-a;for(let S=0;S<u;S++){const y=S*d-s;g.push(y,-m,0),v.push(0,0,1),_.push(S/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){const S=m+u*p,y=m+u*(p+1),E=m+1+u*(p+1),T=m+1+u*p;h.push(S,y,T),h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.widthSegments,e.heightSegments)}}class q0 extends Pi{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const c=[],d=new W,f=new W,h=[],g=[],v=[],_=[];for(let p=0;p<=i;p++){const m=[],S=p/i,y=a+S*o,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E);let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const P=M/t,R=r+P*s;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),_.push(P+x,1-S),m.push(u++)}c.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){const S=c[p][m+1],y=c[p][m],E=c[p+1][m],T=c[p+1][m+1];(p!==0||a>0)&&h.push(S,y,T),(p!==i-1||l<Math.PI)&&h.push(y,E,T)}this.setIndex(h),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new q0(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class K0 extends Pi{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],f=new W,h=new W,g=new W;for(let v=0;v<=i;v++){const _=a+v/i*o;for(let p=0;p<=r;p++){const m=p/r*s;h.x=(e+t*Math.cos(_))*Math.cos(m),h.y=(e+t*Math.cos(_))*Math.sin(m),h.z=t*Math.sin(_),u.push(h.x,h.y,h.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(h,f).normalize(),c.push(g.x,g.y,g.z),d.push(p/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let _=1;_<=r;_++){const p=(r+1)*v+_-1,m=(r+1)*(v-1)+_-1,S=(r+1)*(v-1)+_,y=(r+1)*v+_;l.push(p,m,y),l.push(m,S,y)}this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new K0(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Z0 extends Pi{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);const o=[],l=[],u=[],c=[],d=new W,f=new W,h=new W,g=new W,v=new W,_=new W,p=new W;for(let S=0;S<=i;++S){const y=S/i*s*Math.PI*2;m(y,s,a,e,h),m(y+.01,s,a,e,g),_.subVectors(g,h),p.addVectors(g,h),v.crossVectors(_,p),p.crossVectors(v,_),v.normalize(),p.normalize();for(let E=0;E<=r;++E){const T=E/r*Math.PI*2,x=-t*Math.cos(T),M=t*Math.sin(T);d.x=h.x+(x*p.x+M*v.x),d.y=h.y+(x*p.y+M*v.y),d.z=h.z+(x*p.z+M*v.z),l.push(d.x,d.y,d.z),f.subVectors(d,h).normalize(),u.push(f.x,f.y,f.z),c.push(S/i),c.push(E/r)}}for(let S=1;S<=i;S++)for(let y=1;y<=r;y++){const E=(r+1)*(S-1)+(y-1),T=(r+1)*S+(y-1),x=(r+1)*S+y,M=(r+1)*(S-1)+y;o.push(E,T,M),o.push(T,x,M)}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(c,2));function m(S,y,E,T,x){const M=Math.cos(S),P=Math.sin(S),R=E/y*S,L=Math.cos(R);x.x=T*(2+L)*.5*M,x.y=T*(2+L)*P*.5,x.z=T*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Z0(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Il(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(CS(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(CS(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ri(n){const e={};for(let t=0;t<n.length;t++){const i=Il(n[t]);for(const r in i)e[r]=i[r]}return e}function CS(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gP(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _1(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Pc={clone:Il,merge:ri};var _P=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vP=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_P,this.fragmentShader=vP,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Il(e.uniforms),this.uniformsGroups=gP(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class v1 extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ph extends Wl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=r_,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xP extends ph{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ml('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ml('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class SP extends Wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yP extends Wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(bS(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!bS(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function bS(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class MP{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){const d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=u.length;d<f;d+=2){const h=u[d],g=u[d+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const EP=new MP;class Q0{constructor(e){this.manager=e!==void 0?e:EP,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Q0.DEFAULT_MATERIAL_NAME="__DEFAULT";const No=new WeakMap;class TP extends Q0{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Qp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=No.get(a);d===void 0&&(d=[],No.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Cc("img");function l(){c(),t&&t(this);const d=No.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}No.delete(this),s.manager.itemEnd(e)}function u(d){c(),r&&r(d),Qp.remove(`image:${e}`);const f=No.get(this)||[];for(let h=0;h<f.length;h++){const g=f[h];g.onError&&g.onError(d)}No.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qp.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class wP extends Q0{constructor(e){super(e)}load(e,t,i,r){const s=new Qn,a=new TP(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class x1 extends Jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Jp=new Ut,PS=new W,DS=new W;class AP{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;PS.setFromMatrixPosition(e.matrixWorld),t.position.copy(PS),DS.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(DS),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Jp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Jp,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Rc||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Jp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wf=new W,Xf=new Gl,Ir=new W;class S1 extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wf,Xf,Ir),Ir.x===1&&Ir.y===1&&Ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,Xf,Ir.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wf,Xf,Ir),Ir.x===1&&Ir.y===1&&Ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,Xf,Ir.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Is=new W,LS=new Qe,NS=new Qe;class or extends S1{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=s_*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return s_*2*Math.atan(Math.tan(yd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,LS,NS),t.subVectors(NS,LS)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class RP extends AP{constructor(){super(new or(90,1,.5,500)),this.isPointLightShadow=!0}}class IS extends x1{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new RP}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class y1 extends S1{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class CP extends x1{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Io=-90,Uo=1;class o_ extends Jn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new or(Io,Uo,e,t);r.layers=this.layers,this.add(r);const s=new or(Io,Uo,e,t);s.layers=this.layers,this.add(s);const a=new or(Io,Uo,e,t);a.layers=this.layers,this.add(a);const o=new or(Io,Uo,e,t);o.layers=this.layers,this.add(o);const l=new or(Io,Uo,e,t);l.layers=this.layers,this.add(l);const u=new or(Io,Uo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===Rr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bP extends or{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class PP{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=DP.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function DP(){this._document.hidden===!1&&this.reset()}class LP{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ke("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function US(n,e,t,i){const r=NP(i);switch(t){case JT:return n*e;case H0:return n*e/r.components*r.byteLength;case G0:return n*e/r.components*r.byteLength;case ao:return n*e*2/r.components*r.byteLength;case V0:return n*e*2/r.components*r.byteLength;case e1:return n*e*3/r.components*r.byteLength;case Yr:return n*e*4/r.components*r.byteLength;case W0:return n*e*4/r.components*r.byteLength;case _d:case vd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xd:case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bg:case Dg:return Math.max(n,16)*Math.max(e,8)/4;case Cg:case Pg:return Math.max(n,8)*Math.max(e,8)/2;case Lg:case Ng:case Ug:case Og:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ig:case lh:case Fg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bg:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zg:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hg:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gg:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vg:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wg:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xg:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yg:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $g:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jg:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qg:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kg:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zg:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qg:case Jg:case e_:return Math.ceil(n/4)*Math.ceil(e/4)*16;case t_:case n_:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uh:case i_:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function NP(n){switch(n){case Gi:case qT:return{byteLength:1,components:1};case Ac:case KT:case Ri:return{byteLength:2,components:1};case B0:case z0:return{byteLength:2,components:4};case Zr:case k0:case Ar:return{byteLength:4,components:1};case ZT:case QT:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:D0}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=D0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function M1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function IP(n){const e=new WeakMap;function t(o,l){const u=o.array,c=o.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),o.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,c);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){const g=d[f],v=d[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){const v=d[h];n.bufferSubData(u,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var UP=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OP=`#ifdef USE_ALPHAHASH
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
#endif`,FP=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kP=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BP=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zP=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HP=`#ifdef USE_AOMAP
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
#endif`,GP=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VP=`#ifdef USE_BATCHING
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
#endif`,WP=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XP=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YP=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$P=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jP=`#ifdef USE_IRIDESCENCE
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
#endif`,qP=`#ifdef USE_BUMPMAP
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
#endif`,KP=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QP=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JP=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rD=`#define PI 3.141592653589793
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
} // validated`,sD=`vec3 transformedNormal = objectNormal;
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
#endif`,aD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cD="gl_FragColor = linearToOutputTexel( gl_FragColor );",fD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dD=`#ifdef USE_ENVMAP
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
#endif`,hD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pD=`#ifdef USE_ENVMAP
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
#endif`,mD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gD=`#ifdef USE_ENVMAP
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
#endif`,_D=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yD=`#ifdef USE_GRADIENTMAP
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
}`,MD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ED=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wD=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,AD=`#ifdef USE_ENVMAP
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
#endif`,RD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bD=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DD=`PhysicalMaterial material;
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
#endif`,LD=`uniform sampler2D dfgLUT;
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
}`,ND=`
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
#endif`,ID=`#if defined( RE_IndirectDiffuse )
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
#endif`,UD=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,FD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WD=`#if defined( USE_POINTS_UV )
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
#endif`,XD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$D=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jD=`#if defined( USE_MORPHCOLORS )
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
#endif`,qD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KD=`#ifdef USE_MORPHTARGETS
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
#endif`,ZD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i2=`#ifdef USE_NORMALMAP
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
#endif`,r2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x2=`float getShadowMask() {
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
}`,S2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,M2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,T2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#ifdef USE_TRANSMISSION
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U2=`uniform sampler2D t2D;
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
}`,O2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform float backgroundBlurriness;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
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
}`,H2=`#if DEPTH_PACKING == 3200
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
}`,G2=`#define DISTANCE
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
}`,V2=`#define DISTANCE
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
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y2=`uniform float scale;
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
}`,$2=`uniform vec3 diffuse;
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
}`,j2=`#include <common>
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
}`,q2=`uniform vec3 diffuse;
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
}`,K2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,Q2=`#define MATCAP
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
}`,J2=`#define MATCAP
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
}`,eL=`#define NORMAL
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
}`,tL=`#define NORMAL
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
}`,nL=`#define PHONG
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
}`,iL=`#define PHONG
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
}`,rL=`#define STANDARD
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
}`,sL=`#define STANDARD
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
}`,aL=`#define TOON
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
}`,oL=`#define TOON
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
}`,lL=`uniform float size;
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
}`,uL=`uniform vec3 diffuse;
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
}`,cL=`#include <common>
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
}`,fL=`uniform vec3 color;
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
}`,dL=`uniform float rotation;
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
}`,hL=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:UP,alphahash_pars_fragment:OP,alphamap_fragment:FP,alphamap_pars_fragment:kP,alphatest_fragment:BP,alphatest_pars_fragment:zP,aomap_fragment:HP,aomap_pars_fragment:GP,batching_pars_vertex:VP,batching_vertex:WP,begin_vertex:XP,beginnormal_vertex:YP,bsdfs:$P,iridescence_fragment:jP,bumpmap_pars_fragment:qP,clipping_planes_fragment:KP,clipping_planes_pars_fragment:ZP,clipping_planes_pars_vertex:QP,clipping_planes_vertex:JP,color_fragment:eD,color_pars_fragment:tD,color_pars_vertex:nD,color_vertex:iD,common:rD,defaultnormal_vertex:sD,displacementmap_pars_vertex:aD,displacementmap_vertex:oD,emissivemap_fragment:lD,emissivemap_pars_fragment:uD,colorspace_fragment:cD,colorspace_pars_fragment:fD,envmap_fragment:dD,envmap_common_pars_fragment:hD,envmap_pars_fragment:pD,envmap_pars_vertex:mD,envmap_physical_pars_fragment:AD,envmap_vertex:gD,fog_vertex:_D,fog_pars_vertex:vD,fog_fragment:xD,fog_pars_fragment:SD,gradientmap_pars_fragment:yD,lightmap_pars_fragment:MD,lights_lambert_fragment:ED,lights_lambert_pars_fragment:TD,lights_pars_begin:wD,lights_toon_fragment:RD,lights_toon_pars_fragment:CD,lights_phong_fragment:bD,lights_phong_pars_fragment:PD,lights_physical_fragment:DD,lights_physical_pars_fragment:LD,lights_fragment_begin:ND,lights_fragment_maps:ID,lights_fragment_end:UD,lightprobes_pars_fragment:OD,logdepthbuf_fragment:FD,logdepthbuf_pars_fragment:kD,logdepthbuf_pars_vertex:BD,logdepthbuf_vertex:zD,map_fragment:HD,map_pars_fragment:GD,map_particle_fragment:VD,map_particle_pars_fragment:WD,metalnessmap_fragment:XD,metalnessmap_pars_fragment:YD,morphinstance_vertex:$D,morphcolor_vertex:jD,morphnormal_vertex:qD,morphtarget_pars_vertex:KD,morphtarget_vertex:ZD,normal_fragment_begin:QD,normal_fragment_maps:JD,normal_pars_fragment:e2,normal_pars_vertex:t2,normal_vertex:n2,normalmap_pars_fragment:i2,clearcoat_normal_fragment_begin:r2,clearcoat_normal_fragment_maps:s2,clearcoat_pars_fragment:a2,iridescence_pars_fragment:o2,opaque_fragment:l2,packing:u2,premultiplied_alpha_fragment:c2,project_vertex:f2,dithering_fragment:d2,dithering_pars_fragment:h2,roughnessmap_fragment:p2,roughnessmap_pars_fragment:m2,shadowmap_pars_fragment:g2,shadowmap_pars_vertex:_2,shadowmap_vertex:v2,shadowmask_pars_fragment:x2,skinbase_vertex:S2,skinning_pars_vertex:y2,skinning_vertex:M2,skinnormal_vertex:E2,specularmap_fragment:T2,specularmap_pars_fragment:w2,tonemapping_fragment:A2,tonemapping_pars_fragment:R2,transmission_fragment:C2,transmission_pars_fragment:b2,uv_pars_fragment:P2,uv_pars_vertex:D2,uv_vertex:L2,worldpos_vertex:N2,background_vert:I2,background_frag:U2,backgroundCube_vert:O2,backgroundCube_frag:F2,cube_vert:k2,cube_frag:B2,depth_vert:z2,depth_frag:H2,distance_vert:G2,distance_frag:V2,equirect_vert:W2,equirect_frag:X2,linedashed_vert:Y2,linedashed_frag:$2,meshbasic_vert:j2,meshbasic_frag:q2,meshlambert_vert:K2,meshlambert_frag:Z2,meshmatcap_vert:Q2,meshmatcap_frag:J2,meshnormal_vert:eL,meshnormal_frag:tL,meshphong_vert:nL,meshphong_frag:iL,meshphysical_vert:rL,meshphysical_frag:sL,meshtoon_vert:aL,meshtoon_frag:oL,points_vert:lL,points_frag:uL,shadow_vert:cL,shadow_frag:fL,sprite_vert:dL,sprite_frag:hL},Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},zr={basic:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ri([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ri([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ri([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ri([Ae.points,Ae.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ri([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ri([Ae.common,Ae.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ri([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ri([Ae.sprite,Ae.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:ri([Ae.common,Ae.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:ri([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};zr.physical={uniforms:ri([zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Yf={r:0,b:0,g:0},pL=new Ut,E1=new Je;E1.set(-1,0,0,0,1,0,0,0,1);function mL(n,e,t,i,r,s){const a=new Ze(0);let o=r===!0?0:1,l,u,c=null,d=0,f=null;function h(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const y=m.backgroundBlurriness>0;S=e.get(S,y)}return S}function g(m){let S=!1;const y=h(m);y===null?_(a,o):y&&y.isColor&&(_(y,1),S=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(m,S){const y=h(S);y&&y.isCubeTexture?(u===void 0&&(u=new hn(new Pr(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Il(zr.backgroundCube.uniforms),vertexShader:zr.backgroundCube.vertexShader,fragmentShader:zr.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pL.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(E1),u.material.toneMapped=gt.getTransfer(y.colorSpace)!==At,(c!==y||d!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new hn(new lo(2,2),new Yi({name:"BackgroundMaterial",uniforms:Il(zr.background.uniforms),vertexShader:zr.background.vertexShader,fragmentShader:zr.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==At,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,S){m.getRGB(Yf,_1(n)),t.buffers.color.setClear(Yf.r,Yf.g,Yf.b,S,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,S=1){a.set(m),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(a,o)},render:g,addToRenderList:v,dispose:p}}function gL(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(L,U,X,N,G){let $=!1;const F=d(L,N,X,U);s!==F&&(s=F,u(s.object)),$=h(L,N,X,G),$&&g(L,N,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(L,U,X,N),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function d(L,U,X,N){const G=N.wireframe===!0;let $=i[U.id];$===void 0&&($={},i[U.id]=$);const F=L.isInstancedMesh===!0?L.id:0;let z=$[F];z===void 0&&(z={},$[F]=z);let k=z[X.id];k===void 0&&(k={},z[X.id]=k);let C=k[G];return C===void 0&&(C=f(l()),k[G]=C),C}function f(L){const U=[],X=[],N=[];for(let G=0;G<t;G++)U[G]=0,X[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:N,object:L,attributes:{},index:null}}function h(L,U,X,N){const G=s.attributes,$=U.attributes;let F=0;const z=X.getAttributes();for(const k in z)if(z[k].location>=0){const K=G[k];let ce=$[k];if(ce===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function g(L,U,X,N){const G={},$=U.attributes;let F=0;const z=X.getAttributes();for(const k in z)if(z[k].location>=0){let K=$[k];K===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));const ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),G[k]=ce,F++}s.attributes=G,s.attributesNum=F,s.index=N}function v(){const L=s.newAttributes;for(let U=0,X=L.length;U<X;U++)L[U]=0}function _(L){p(L,0)}function p(L,U){const X=s.newAttributes,N=s.enabledAttributes,G=s.attributeDivisors;X[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),G[L]!==U&&(n.vertexAttribDivisor(L,U),G[L]=U)}function m(){const L=s.newAttributes,U=s.enabledAttributes;for(let X=0,N=U.length;X<N;X++)U[X]!==L[X]&&(n.disableVertexAttribArray(X),U[X]=0)}function S(L,U,X,N,G,$,F){F===!0?n.vertexAttribIPointer(L,U,X,G,$):n.vertexAttribPointer(L,U,X,N,G,$)}function y(L,U,X,N){v();const G=N.attributes,$=X.getAttributes(),F=U.defaultAttributeValues;for(const z in $){const k=$[z];if(k.location>=0){let C=G[z];if(C===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(C=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(C=L.instanceColor)),C!==void 0){const K=C.normalized,ce=C.itemSize,Oe=e.get(C);if(Oe===void 0)continue;const q=Oe.buffer,le=Oe.type,he=Oe.bytesPerElement,Ee=le===n.INT||le===n.UNSIGNED_INT||C.gpuType===k0;if(C.isInterleavedBufferAttribute){const pe=C.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,vt=C.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let we=0;we<k.locationSize;we++)p(k.location+we,pe.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let we=0;we<k.locationSize;we++)_(k.location+we);n.bindBuffer(n.ARRAY_BUFFER,q);for(let we=0;we<k.locationSize;we++)S(k.location+we,ce/k.locationSize,le,K,De*he,(vt+ce/k.locationSize*we)*he,Ee)}else{if(C.isInstancedBufferAttribute){for(let pe=0;pe<k.locationSize;pe++)p(k.location+pe,C.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let pe=0;pe<k.locationSize;pe++)_(k.location+pe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let pe=0;pe<k.locationSize;pe++)S(k.location+pe,ce/k.locationSize,le,K,ce*he,ce/k.locationSize*pe*he,Ee)}}else if(F!==void 0){const K=F[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(k.location,K);break;case 3:n.vertexAttrib3fv(k.location,K);break;case 4:n.vertexAttrib4fv(k.location,K);break;default:n.vertexAttrib1fv(k.location,K)}}}}m()}function E(){P();for(const L in i){const U=i[L];for(const X in U){const N=U[X];for(const G in N){const $=N[G];for(const F in $)c($[F].object),delete $[F];delete N[G]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const X in U){const N=U[X];for(const G in N){const $=N[G];for(const F in $)c($[F].object),delete $[F];delete N[G]}}delete i[L.id]}function x(L){for(const U in i){const X=i[U];for(const N in X){const G=X[N];if(G[L.id]===void 0)continue;const $=G[L.id];for(const F in $)c($[F].object),delete $[F];delete G[L.id]}}}function M(L){for(const U in i){const X=i[U],N=L.isInstancedMesh===!0?L.id:0,G=X[N];if(G!==void 0){for(const $ in G){const F=G[$];for(const z in F)c(F[z].object),delete F[z];delete G[$]}delete X[N],Object.keys(X).length===0&&delete i[U]}}}function P(){R(),a=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:_,disableUnusedAttributes:m}}function _L(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let h=0;h<c;h++)f+=u[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function vL(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Yr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gi&&x!==Ar&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ke("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:T}}function xL(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ks,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,h){const g=d.clippingPlanes,v=d.clipIntersection,_=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!_)s?c(null):u();else{const m=s?0:i,S=m*4;let y=p.clippingState||null;l.value=y,y=c(g,f,S,h);for(let E=0;E!==S;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,f,h,g){const v=d!==null?d.length:0;let _=null;if(v!==0){if(_=l.value,g!==!0||_===null){const p=h+v*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,y=h;S!==v;++S,y+=4)a.copy(d[S]).applyMatrix4(m,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,_}}class J0 extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new p1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pr(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Il(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:Ka});s.uniforms.tEquirect.value=t;const a=new hn(r,s),o=t.minFilter;return t.minFilter===qs&&(t.minFilter=vi),new o_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const OS=256,SL=3,yL=20,T1=256,w1=16,ML=3,EL=new W,TL=new Ze;class Dc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new o_(1,10,null),this._boxMesh=new hn(new Pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=EL}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(TL));const _=new o_(i,r,c);return _.position.copy(o),_.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=g,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=BS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(OS,Gb(e))}_fromTexture(e,t){e.mapping===Dl||e.mapping===wc?this._setSize(e.image.length===0?OS:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=FS(e,!1,!1),i=Math.log2(e)-SL;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=FS(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Dl||e.mapping===wc?(this._cubemapMaterial===null&&(this._cubemapMaterial=BS()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kS()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wL(),this._integrationMaterial=AL());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/w1);for(let a=0;a<=i;a++){const o=Dc.lodToRoughness(a,i);if(a>i-ML)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(T1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RL());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function FS(n,e,t){return new J0(n,{minFilter:qs,generateMipmaps:e,type:Ri,colorSpace:ch,depthBuffer:t})}function Bc(n,e,t){return new Yi({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Ai,blending:Ka,depthTest:!1,depthWrite:!1})}function wL(){return Bc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T1}u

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
	`)}function AL(){return Bc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w1}},`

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
	`)}function RL(){return Bc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yL}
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
	`)}function kS(){return Bc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function BS(){return Bc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function CL(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===wp||h===Ap)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const v=new J0(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",u),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,g=h===wp||h===Ap,v=h===Dl||h===wc;if(g||v){let _=t.get(f);const p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Dc(n)),_=g?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return g&&m&&m.height>0||v&&m&&l(m)?(i===null&&(i=new Dc(n)),_=g?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function o(f,h){return h===wp?f.mapping=Dl:h===Ap&&(f.mapping=wc),f}function l(f){let h=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&h++;return h===g}function u(f){const h=f.target;h.removeEventListener("dispose",u);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(f){const h=f.target;h.removeEventListener("dispose",c);const g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function bL(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ml("WebGLRenderer: "+i+" extension not supported."),r}}}function PL(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const v=s.get(g);v&&(e.remove(v),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function c(g){const v=g.attributes;for(const _ in v)e.update(v[_],n.ARRAY_BUFFER)}function d(g){const v=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const m=v!==null?v.array.length:_.array.length/3-1,S=_.count>=65535?c1:u1,y=new S(Math.ceil(m/3)*6,1),E=y.array;if(v!==null){const x=v.array;p=v.version;for(let M=0,P=0;M<m;M+=3){const R=x[M+0],L=x[M+1],U=x[M+2];E[P++]=R,E[P++]=L,E[P++]=L,E[P++]=U,E[P++]=U,E[P++]=R}}else{p=_.version;for(let x=0,M=0;x<m;x+=3){const P=x+0,R=x+1,L=x+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=L,E[M++]=L,E[M++]=P}}y.version=p;const T=s.get(g);T&&e.remove(T),s.set(g,y)}function f(g){const v=s.get(g);if(v){const _=g.index;_!==null&&v.version<_.version&&d(g)}else d(g);return s.get(g)}function h(){for(const g in r){const v=r[g].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:f,dispose:h}}function DL(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),t.update(f,i,1)}function u(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*a,h),t.update(f,i,h))}function c(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let v=0;for(let _=0;_<h;_++)v+=f[_];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function LL(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Tt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function NL(n,e,t){const i=new WeakMap,r=new qt;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var h=R;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let E=o.attributes.position.count*y,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*T*4*d),M=new s1(x,E,T,d);M.type=Ar,M.needsUpdate=!0;const P=y*4;for(let L=0;L<d;L++){const U=p[L],X=m[L],N=S[L],G=E*T*4*L;for(let $=0;$<U.count;$++){const F=$*P;g===!0&&(r.fromBufferAttribute(U,$),x[G+F+0]=r.x,x[G+F+1]=r.y,x[G+F+2]=r.z,x[G+F+3]=0),v===!0&&(r.fromBufferAttribute(X,$),x[G+F+4]=r.x,x[G+F+5]=r.y,x[G+F+6]=r.z,x[G+F+7]=0),_===!0&&(r.fromBufferAttribute(N,$),x[G+F+8]=r.x,x[G+F+9]=r.y,x[G+F+10]=r.z,x[G+F+11]=N.itemSize===4?r.w:1)}}f={count:d,texture:M,size:new Qe(E,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function IL(n,e,t,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,d=u.geometry,f=e.get(u,d);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const UL={[L0]:"LINEAR_TONE_MAPPING",[N0]:"REINHARD_TONE_MAPPING",[I0]:"CINEON_TONE_MAPPING",[Oh]:"ACES_FILMIC_TONE_MAPPING",[O0]:"AGX_TONE_MAPPING",[F0]:"NEUTRAL_TONE_MAPPING",[U0]:"CUSTOM_TONE_MAPPING"};function OL(n,e,t,i,r,s){const a=new Ci(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new Pi;c.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const d=new v1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new hn(c,d),h=new y1(-1,1,1,-1,0,1);let g=null,v=null,_=!1,p,m=null,S=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<S.length;x++){const M=S[x];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;const T=a.width,x=a.height;S.length>0&&o===null&&(o=new Ci(T,x,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(T,x,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&u===null&&(u=new Nl(T,x),s===!0&&(u.format=Ks,u.type=Ll)),a.dispose(),a.depthTexture=M?u:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){const R=S[P];R.setSize&&R.setSize(T,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,T){if(_||E.toneMapping===vs&&S.length===0)return!1;if(m=T,T!==null){const x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=vs,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=p,_=!0;let x=a,M=o;for(let P=0;P<S.length;P++){const R=S[P];R.enabled!==!1&&(R.render(E,M,x,T),R.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,d.defines={},gt.getTransfer(g)===At&&(d.defines.SRGB_TRANSFER="");const P=UL[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(m),E.render(f,h),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const A1=new Qn,R1=new Nl(1,1),C1=new m1(1),b1=new s1,P1=new Kb,D1=new p1,zS=[],HS=[],GS=new Float32Array(16),VS=new Float32Array(9),WS=new Float32Array(4);function Xl(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=zS[r];if(s===void 0&&(s=new Float32Array(r),zS[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=HS[e];t===void 0&&(t=new Int32Array(e),HS[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function BL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function zL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function HL(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;WS.set(i),n.uniformMatrix2fv(this.addr,!1,WS),En(t,i)}}function GL(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;VS.set(i),n.uniformMatrix3fv(this.addr,!1,VS),En(t,i)}}function VL(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Mn(t,i))return;GS.set(i),n.uniformMatrix4fv(this.addr,!1,GS),En(t,i)}}function WL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function XL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function YL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function $L(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function jL(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function KL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function ZL(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function kh(n){return n.version===0&&(n.compareFunction=i1,n.needsUpdate=!0),n}function QL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=kh(R1):s=A1,t.setTexture2D(e||s,r)}function JL(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||P1,r)}function e3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=kh(C1):s=D1,t.setTextureCube(e||s,r)}function t3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||b1,r)}function n3(n){switch(n){case 5126:return FL;case 35664:return kL;case 35665:return BL;case 35666:return zL;case 35674:return HL;case 35675:return GL;case 35676:return VL;case 5124:case 35670:return WL;case 35667:case 35671:return XL;case 35668:case 35672:return YL;case 35669:case 35673:return $L;case 5125:return jL;case 36294:return qL;case 36295:return KL;case 36296:return ZL;case 35678:case 36198:case 36298:case 36306:case 35682:return QL;case 35679:case 36299:case 36307:return JL;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function i3(n,e){n.uniform1fv(this.addr,e)}function r3(n,e){const t=Xl(e,this.size,2);n.uniform2fv(this.addr,t)}function s3(n,e){const t=Xl(e,this.size,3);n.uniform3fv(this.addr,t)}function a3(n,e){const t=Xl(e,this.size,4);n.uniform4fv(this.addr,t)}function o3(n,e){const t=Xl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function l3(n,e){const t=Xl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u3(n,e){const t=Xl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c3(n,e){n.uniform1iv(this.addr,e)}function f3(n,e){n.uniform2iv(this.addr,e)}function d3(n,e){n.uniform3iv(this.addr,e)}function h3(n,e){n.uniform4iv(this.addr,e)}function p3(n,e){n.uniform1uiv(this.addr,e)}function m3(n,e){n.uniform2uiv(this.addr,e)}function g3(n,e){n.uniform3uiv(this.addr,e)}function _3(n,e){n.uniform4uiv(this.addr,e)}function v3(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=kh(R1):a=A1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function x3(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||P1,s[a])}function S3(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kh(C1):a=D1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function y3(n,e,t){const i=this.cache,r=e.length,s=Fh(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||b1,s[a])}function M3(n){switch(n){case 5126:return i3;case 35664:return r3;case 35665:return s3;case 35666:return a3;case 35674:return o3;case 35675:return l3;case 35676:return u3;case 5124:case 35670:return c3;case 35667:case 35671:return f3;case 35668:case 35672:return d3;case 35669:case 35673:return h3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return _3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return x3;case 35680:case 36300:case 36308:case 36293:return S3;case 36289:case 36303:case 36311:case 36292:return y3}}class E3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}}class T3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M3(t.type)}}class w3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const em=/(\w+)(\])?(\[|\.)?/g;function XS(n,e){n.seq.push(e),n.map[e.id]=e}function A3(n,e,t){const i=n.name,r=i.length;for(em.lastIndex=0;;){const s=em.exec(i),a=em.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){XS(t,u===void 0?new E3(o,n,e):new T3(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new w3(o),XS(t,d)),t=d}}}class Md{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);A3(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function YS(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const R3=37297;let C3=0;function b3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const $S=new Je;function P3(n){gt._getMatrix($S,gt.workingColorSpace,n);const e=`mat3( ${$S.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case fh:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jS(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+b3(n.getShaderSource(e),o)}else return s}function D3(n,e){const t=P3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const L3={[L0]:"Linear",[N0]:"Reinhard",[I0]:"Cineon",[Oh]:"ACESFilmic",[O0]:"AgX",[F0]:"Neutral",[U0]:"Custom"};function N3(n,e){const t=L3[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $f=new W;function I3(){gt.getLuminanceCoefficients($f);const n=$f.x.toFixed(4),e=$f.y.toFixed(4),t=$f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wu).join(`
`)}function O3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wu(n){return n!==""}function qS(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function KS(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k3=/^[ \t]*#include +<([\w\d./]+)>/gm;function l_(n){return n.replace(k3,B3)}function B3(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return l_(t)}const z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ZS(n){return n.replace(z3,H3)}function H3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function QS(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const G3={[gd]:"SHADOWMAP_TYPE_PCF",[Tu]:"SHADOWMAP_TYPE_VSM"};function V3(n){return G3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const W3={[wc]:"ENVMAP_MODE_REFRACTION"};function X3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y3={[$T]:"ENVMAP_BLENDING_MULTIPLY",[wb]:"ENVMAP_BLENDING_MIX",[Ab]:"ENVMAP_BLENDING_ADD"};function $3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y3[n.combine]||"ENVMAP_BLENDING_NONE"}function j3(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=V3(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=X3(t),d=$3(t),f=U3(t),h=O3(s),g=r.createProgram();let v,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(wu).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(wu).join(`
`),_.length>0&&(_+=`
`)):(v=[QS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wu).join(`
`),_=[QS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?rt.tonemapping_pars_fragment:"",t.toneMapping!==vs?N3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,D3("linearToOutputTexel",t.outputColorSpace),I3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wu).join(`
`)),a=l_(a),a=qS(a,t),a=KS(a,t),o=l_(o),o=qS(o,t),o=KS(o,t),a=ZS(a),o=ZS(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",t.glslVersion===iS?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=p+v+a,S=p+_+o,y=YS(r,r.VERTEX_SHADER,m),E=YS(r,r.FRAGMENT_SHADER,S);r.attachShader(g,y),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(E)||"",N=L.trim(),G=U.trim(),$=X.trim();let F=!0,z=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,E);else{const k=jS(r,y,"vertex"),C=jS(r,E,"fragment");Tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+k+`
`+C)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(G===""||$==="")&&(z=!1);z&&(R.diagnostics={runnable:F,programLog:N,vertexShader:{log:G,prefix:v},fragmentShader:{log:$,prefix:_}})}r.deleteShader(y),r.deleteShader(E),x=new Md(r,g),M=F3(r,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,R3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}let q3=0;class K3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Z3(e),t.set(e,i)),i}}class Z3{constructor(e){this.id=q3++,this.code=e,this.usedTimes=0}}function Q3(n){return n===ao||n===lh||n===uh}function J3(n,e,t,i,r,s){const a=new a1,o=new K3,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,P,R,L,U){const X=R.fog,N=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||G,$),z=f[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const C=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=C!==void 0?C.length:0;let ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let Oe,q,le,he;if(z){const ie=zr[z];Oe=ie.vertexShader,q=ie.fragmentShader}else{Oe=x.vertexShader,q=x.fragmentShader;const ie=o.getVertexShaderStage(x),Re=o.getFragmentShaderStage(x);o.update(x,ie,Re),le=ie.id,he=Re.id}const Ee=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,we=!!x.map,je=!!x.matcap,Ie=!!F,He=Ie&&F.isPMREMTexture===!0,ut=!!x.aoMap,ct=!!x.lightMap,Z=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,qe=!!x.displacementMap,Pe=!!x.emissiveMap,Ve=!!x.metalnessMap,it=!!x.roughnessMap,Mt=x.anisotropy>0,B=x.clearcoat>0,nt=x.diffuseRoughness>0,ft=x.dispersion>0,Xe=x.retroreflectivity>0,ae=x.iridescence>0,$e=x.sheen>0,be=x.transmission>0,Be=Mt&&!!x.anisotropyMap,b=B&&!!x.clearcoatMap,w=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,oe=nt&&!!x.diffuseRoughnessMap,re=ae&&!!x.iridescenceMap,me=ae&&!!x.iridescenceThicknessMap,Se=$e&&!!x.sheenColorMap,Y=$e&&!!x.sheenRoughnessMap,te=!!x.specularMap,de=!!x.specularColorMap,I=!!x.specularIntensityMap,ee=be&&!!x.transmissionMap,J=be&&!!x.thicknessMap,_e=!!x.gradientMap,fe=!!x.alphaMap,ve=x.alphaTest>0,ue=!!x.alphaHash,xe=!!x.extensions;let se=vs;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=n.toneMapping);const ne=He?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ye={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:q,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:we,matcap:je,envMap:Ie,envMapMode:Ie&&F.mapping,envMapPMREM:He,envMapMaxLod:He?ne.length-1:null,envMapSize:He?ne[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Z,normalMap:ze,displacementMap:qe,emissiveMap:Pe,normalMapObjectSpace:ze&&x.normalMapType===bb,normalMapTangentSpace:ze&&x.normalMapType===r_,packedNormalMap:ze&&x.normalMapType===r_&&Q3(x.normalMap.format),metalnessMap:Ve,roughnessMap:it,anisotropy:Mt,anisotropyMap:Be,clearcoat:B,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:Xe,iridescence:ae,iridescenceMap:re,iridescenceThicknessMap:me,sheen:$e,sheenColorMap:Se,sheenRoughnessMap:Y,specularMap:te,specularColorMap:de,specularIntensityMap:I,transmission:be,transmissionMap:ee,thicknessMap:J,gradientMap:_e,opaque:x.transparent===!1&&x.blending===$u&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:ue,combine:x.combine,mapUv:we&&h(x.map.channel),aoMapUv:ut&&h(x.aoMap.channel),lightMapUv:ct&&h(x.lightMap.channel),bumpMapUv:Z&&h(x.bumpMap.channel),normalMapUv:ze&&h(x.normalMap.channel),displacementMapUv:qe&&h(x.displacementMap.channel),emissiveMapUv:Pe&&h(x.emissiveMap.channel),metalnessMapUv:Ve&&h(x.metalnessMap.channel),roughnessMapUv:it&&h(x.roughnessMap.channel),anisotropyMapUv:Be&&h(x.anisotropyMap.channel),clearcoatMapUv:b&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(x.sheenRoughnessMap.channel),specularMapUv:te&&h(x.specularMap.channel),specularColorMapUv:de&&h(x.specularColorMap.channel),specularIntensityMapUv:I&&h(x.specularIntensityMap.channel),transmissionMapUv:ee&&h(x.transmissionMap.channel),thicknessMapUv:J&&h(x.thicknessMap.channel),alphaMapUv:fe&&h(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ze||Mt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(we||fe),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:we&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wr,flipSided:x.side===Ai,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(_(M,x),p(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function _(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function m(x){const M=f[x.type];let P;if(M){const R=zr[M];P=Pc.clone(R.uniforms)}else P=x.uniforms;return P}function S(x,M){let P=c.get(M);return P!==void 0?++P.usedTimes:(P=new j3(n,M,x,r),u.push(P),c.set(M,P)),P}function y(x){if(--x.usedTimes===0){const M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:T}}function eN(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function tN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function JS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ey(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,g,v,_,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:_,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=g,m.materialVariant=a(f),m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=_,m.group=p),e++,m}function l(f,h,g,v,_,p,m){m.reversedDepth===!0&&(_=-_);const S=o(f,h,g,v,_,p);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):t.push(S)}function u(f,h,g,v,_,p){const m=o(f,h,g,v,_,p);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,h){t.length>1&&t.sort(f||tN),i.length>1&&i.sort(h||JS),r.length>1&&r.sort(h||JS)}function d(){for(let f=e,h=n.length;f<h;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function nN(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ey,n.set(i,[a])):r>=s.length?(a=new ey,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function iN(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ze};break;case"SpotLight":t={position:new W,direction:new W,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function rN(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let sN=0;function aN(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oN(n){const e=new iN,t=rN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const r=new W,s=new Ut,a=new Ut;function o(u){let c=0,d=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let h=0,g=0,v=0,_=0,p=0,m=0,S=0,y=0,E=0,T=0,x=0,M=0,P=0,R=0;u.sort(aN);for(let U=0,X=u.length;U<X;U++){const N=u[U],G=N.color,$=N.intensity,F=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ao?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=G.r*$,d+=G.g*$,f+=G.b*$;else if(N.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(N.sh.coefficients[k],$);R++}else if(N.isSunLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const C=N.shadow,K=t.get(N);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=z;const ce=C.getViewportCount();for(let Oe=0;Oe<ce;Oe++)i.sunShadowMatrix[v+Oe]=C.getMatrix(Oe),i.sunShadowCascade[v+Oe]=C._cascadeData[Oe];v+=ce,g++}i.sun[h]=k,h++}else if(N.isDirectionalLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const C=N.shadow,K=t.get(N);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,i.directionalShadow[_]=K,i.directionalShadowMap[_]=z,i.directionalShadowMatrix[_]=N.shadow.matrix,E++}i.directional[_]=k,_++}else if(N.isSpotLight){const k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(G).multiplyScalar($),k.distance=F,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[m]=k;const C=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,C.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[m]=C.matrix,N.castShadow){const K=t.get(N);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,i.spotShadow[m]=K,i.spotShadowMap[m]=z,x++}m++}else if(N.isRectAreaLight){const k=e.get(N);k.color.copy(G).multiplyScalar($),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=k,S++}else if(N.isPointLight){const k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){const C=N.shadow,K=t.get(N);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,K.shadowCameraNear=C.camera.near,K.shadowCameraFar=C.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=k,p++}else if(N.isHemisphereLight){const k=e.get(N);k.skyColor.copy(N.color).multiplyScalar($),k.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[y]=k,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=f;const L=i.hash;(L.sunLength!==h||L.directionalLength!==_||L.pointLength!==p||L.spotLength!==m||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==R)&&(i.sun.length=h,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,L.sunLength=h,L.directionalLength=_,L.pointLength=p,L.spotLength=m,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=R,i.version=sN++)}function l(u,c){let d=0,f=0,h=0,g=0,v=0,_=0;const p=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const y=u[m];if(y.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(y.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function ty(n){const e=new oN(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function lN(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ty(n),e.set(r,[o])):s>=a.length?(o=new ty(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const uN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cN=`uniform sampler2D shadow_pass;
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
}`,fN=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],dN=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ny=new Ut,du=new W,tm=new W;function hN(n,e,t){let i=new bc;const r=new Qe,s=new Qe,a=new qt,o=new SP,l=new yP,u={},c=t.maxTextureSize,d={[so]:Ai,[Ai]:so,[wr]:wr},f=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:uN,fragmentShader:cN}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Pi;g.setAttribute("position",new ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new hn(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let p=this.type;this.render=function(T,x,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===ab&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gd);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ka),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const X=p!==this.type;X&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=T.length;N<G;N++){const $=T[N],F=$.shadow;if(F===void 0){Ke("WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const z=F.getFrameExtents();r.multiply(z),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,F.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||X===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Tu){if($.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ci(r.x,r.y,{format:ao,type:Ri,minFilter:vi,magFilter:vi,generateMipmaps:!1}),F.map.texture.name=$.name+".shadowMap",F.map.depthTexture=new Nl(r.x,r.y,Ar),F.map.depthTexture.name=$.name+".shadowMapDepth",F.map.depthTexture.format=_a,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In}else $.isPointLight?(F.map=new J0(r.x),F.map.depthTexture=new m1(r.x,Zr)):(F.map=new Ci(r.x,r.y),F.map.depthTexture=new Nl(r.x,r.y,Zr)),F.map.depthTexture.name=$.name+".shadowMap",F.map.depthTexture.format=_a,this.type===gd?(F.map.depthTexture.compareFunction=k?n1:t1,F.map.depthTexture.minFilter=vi,F.map.depthTexture.magFilter=vi):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=In,F.map.depthTexture.magFilter=In);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const C=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();$.isPointLight!==!0&&F.updateMatrices($,M);const K=F.camera.layers.mask&4294967294?F.camera.layers:M.layers;for(let ce=0;ce<C;ce++){const Oe=F.getCamera(ce);if($.isPointLight){const q=F.camera,le=F.matrix,he=$.distance||q.far;he!==q.far&&(q.far=he,q.updateProjectionMatrix()),du.setFromMatrixPosition($.matrixWorld),q.position.copy(du),tm.copy(q.position),tm.add(fN[ce]),q.up.copy(dN[ce]),q.lookAt(tm),q.updateMatrixWorld(),le.makeTranslation(-du.x,-du.y,-du.z),ny.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ny,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(F.map),n.clear());const q=F.getViewport(ce);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(a)}i=F.getFrustum(ce),y(x,M,Oe,$,K,this.type)}F.isPointLightShadow!==!0&&this.type===Tu&&m(F,M),F.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(P,R,L)};function m(T,x){const M=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ci(r.x,r.y,{format:ao,type:Ri}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,M,h,v,null)}function S(T,x,M,P){let R=null;const L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=R.uuid,X=x.uuid;let N=u[U];N===void 0&&(N={},u[U]=N);let G=N[X];G===void 0&&(G=R.clone(),N[X]=G,x.addEventListener("dispose",E)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Tu?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=M}return R}function y(T,x,M,P,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Tu)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const N=e.update(T),G=T.material;if(Array.isArray(G)){const $=N.groups;for(let F=0,z=$.length;F<z;F++){const k=$[F],C=G[k.materialIndex];if(C&&C.visible){const K=S(T,C,P,L);T.onBeforeShadow(n,T,x,M,N,K,k),n.renderBufferDirect(M,null,N,K,T,k),T.onAfterShadow(n,T,x,M,N,K,k)}}}else if(G.visible){const $=S(T,G,P,L);T.onBeforeShadow(n,T,x,M,N,$,null),n.renderBufferDirect(M,null,N,$,T,null),T.onAfterShadow(n,T,x,M,N,$,null)}}const X=T.children;for(let N=0,G=X.length;N<G;N++)y(X[N],x,M,P,R,L)}function E(T){T.target.removeEventListener("dispose",E);for(const M in u){const P=u[M],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function pN(n,e){function t(){let I=!1;const ee=new qt;let J=null;const _e=new qt(0,0,0,0);return{setMask:function(fe){J!==fe&&!I&&(n.colorMask(fe,fe,fe,fe),J=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ve,ue,xe,se){se===!0&&(fe*=xe,ve*=xe,ue*=xe),ee.set(fe,ve,ue,xe),_e.equals(ee)===!1&&(n.clearColor(fe,ve,ue,xe),_e.copy(ee))},reset:function(){I=!1,J=null,_e.set(-1,0,0,0)}}}function i(){let I=!1,ee=!1,J=null,_e=null,fe=null;return{setReversed:function(ve){if(ee!==ve){const ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;const xe=fe;fe=null,this.setClear(xe)}},getReversed:function(){return ee},setTest:function(ve){ve?pe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ve){J!==ve&&!I&&(n.depthMask(ve),J=ve)},setFunc:function(ve){if(ee&&(ve=zb[ve]),_e!==ve){switch(ve){case xg:n.depthFunc(n.NEVER);break;case Sg:n.depthFunc(n.ALWAYS);break;case yg:n.depthFunc(n.LESS);break;case Tc:n.depthFunc(n.LEQUAL);break;case Mg:n.depthFunc(n.EQUAL);break;case Eg:n.depthFunc(n.GEQUAL);break;case Tg:n.depthFunc(n.GREATER);break;case wg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=ve}},setLocked:function(ve){I=ve},setClear:function(ve){fe!==ve&&(fe=ve,ee&&(ve=1-ve),n.clearDepth(ve))},reset:function(){I=!1,J=null,_e=null,fe=null,ee=!1}}}function r(){let I=!1,ee=null,J=null,_e=null,fe=null,ve=null,ue=null,xe=null,se=null;return{setTest:function(ne){I||(ne?pe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!I&&(n.stencilMask(ne),ee=ne)},setFunc:function(ne,ye,ie){(J!==ne||_e!==ye||fe!==ie)&&(n.stencilFunc(ne,ye,ie),J=ne,_e=ye,fe=ie)},setOp:function(ne,ye,ie){(ve!==ne||ue!==ye||xe!==ie)&&(n.stencilOp(ne,ye,ie),ve=ne,ue=ye,xe=ie)},setLocked:function(ne){I=ne},setClear:function(ne){se!==ne&&(n.clearStencil(ne),se=ne)},reset:function(){I=!1,ee=null,J=null,_e=null,fe=null,ve=null,ue=null,xe=null,se=null}}}const s=new t,a=new i,o=new r;let l={};const u=new WeakMap;let c={},d={},f={},h=new WeakMap,g=[],v=null,_=!1,p=null,m=null,S=null,y=null,E=null,T=null,x=null,M=new Ze(0,0,0),P=0,R=!1,L=null,U=null,X=null,N=null,G=null;const $=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=z>=2);let C=null,K={};const ce=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),q=new qt().fromArray(ce),le=new qt().fromArray(Oe);function he(I,ee,J,_e){const fe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(I,ve),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ee+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ve}const Ee={};Ee[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(Tc),Z(!1),ze(eS),pe(n.CULL_FACE),ut(Ka);function pe(I){c[I]!==!0&&(n.enable(I),c[I]=!0)}function De(I){c[I]!==!1&&(n.disable(I),c[I]=!1)}function vt(I,ee){return f[I]!==ee?(n.bindFramebuffer(I,ee),f[I]=ee,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ee),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function we(I,ee){let J=g,_e=!1;if(I){J=h.get(ee),J===void 0&&(J=[],h.set(ee,J));const fe=I.textures;if(J.length!==fe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ue=fe.length;ve<ue;ve++)J[ve]=n.COLOR_ATTACHMENT0+ve;J.length=fe.length,_e=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_e=!0);_e&&n.drawBuffers(J)}function je(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const Ie={[ko]:n.FUNC_ADD,[lb]:n.FUNC_SUBTRACT,[ub]:n.FUNC_REVERSE_SUBTRACT};Ie[cb]=n.MIN,Ie[fb]=n.MAX;const He={[db]:n.ZERO,[hb]:n.ONE,[pb]:n.SRC_COLOR,[XT]:n.SRC_ALPHA,[Sb]:n.SRC_ALPHA_SATURATE,[vb]:n.DST_COLOR,[gb]:n.DST_ALPHA,[mb]:n.ONE_MINUS_SRC_COLOR,[YT]:n.ONE_MINUS_SRC_ALPHA,[xb]:n.ONE_MINUS_DST_COLOR,[_b]:n.ONE_MINUS_DST_ALPHA,[yb]:n.CONSTANT_COLOR,[Mb]:n.ONE_MINUS_CONSTANT_COLOR,[Eb]:n.CONSTANT_ALPHA,[Tb]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(I,ee,J,_e,fe,ve,ue,xe,se,ne){if(I===Ka){_===!0&&(De(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),I!==ob){if(I!==p||ne!==R){if((m!==ko||E!==ko)&&(n.blendEquation(n.FUNC_ADD),m=ko,E=ko),ne)switch(I){case $u:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vg:n.blendFunc(n.ONE,n.ONE);break;case tS:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nS:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Tt("WebGLState: Invalid blending: ",I);break}else switch(I){case $u:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vg:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tS:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nS:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",I);break}S=null,y=null,T=null,x=null,M.set(0,0,0),P=0,p=I,R=ne}return}fe=fe||ee,ve=ve||J,ue=ue||_e,(ee!==m||fe!==E)&&(n.blendEquationSeparate(Ie[ee],Ie[fe]),m=ee,E=fe),(J!==S||_e!==y||ve!==T||ue!==x)&&(n.blendFuncSeparate(He[J],He[_e],He[ve],He[ue]),S=J,y=_e,T=ve,x=ue),(xe.equals(M)===!1||se!==P)&&(n.blendColor(xe.r,xe.g,xe.b,se),M.copy(xe),P=se),p=I,R=!1}function ct(I,ee){I.side===wr?De(n.CULL_FACE):pe(n.CULL_FACE);let J=I.side===Ai;ee&&(J=!J),Z(J),I.blending===$u&&I.transparent===!1?ut(Ka):ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Pe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function ze(I){I!==rb?(pe(n.CULL_FACE),I!==U&&(I===eS?n.cullFace(n.BACK):I===sb?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),U=I}function qe(I){I!==X&&(F&&n.lineWidth(I),X=I)}function Pe(I,ee,J){I?(pe(n.POLYGON_OFFSET_FILL),(N!==ee||G!==J)&&(N=ee,G=J,a.getReversed()&&(ee=-ee,J=-J),n.polygonOffset(ee,J))):De(n.POLYGON_OFFSET_FILL)}function Ve(I){I?pe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function it(I){I===void 0&&(I=n.TEXTURE0+$-1),C!==I&&(n.activeTexture(I),C=I)}function Mt(I,ee,J){J===void 0&&(C===null?J=n.TEXTURE0+$-1:J=C);let _e=K[J];_e===void 0&&(_e={type:void 0,texture:void 0},K[J]=_e),(_e.type!==I||_e.texture!==ee)&&(C!==J&&(n.activeTexture(J),C=J),n.bindTexture(I,ee||Ee[I]),_e.type=I,_e.texture=ee)}function B(){const I=K[C];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function ae(){try{n.texSubImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function Be(){try{n.texStorage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function b(){try{n.texStorage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function w(){try{n.texImage2D(...arguments)}catch(I){Tt("WebGLState:",I)}}function H(){try{n.texImage3D(...arguments)}catch(I){Tt("WebGLState:",I)}}function oe(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function re(I,ee){d[I]!==ee&&(n.pixelStorei(I,ee),d[I]=ee)}function me(I){q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function Se(I){le.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function Y(I,ee){let J=u.get(ee);J===void 0&&(J=new WeakMap,u.set(ee,J));let _e=J.get(I);_e===void 0&&(_e=n.getUniformBlockIndex(ee,I.name),n.uniformBlockBinding(ee,_e,_e),J.set(I,_e))}function te(I,ee,J){const fe=u.get(ee).get(I);l[fe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,J),l[fe]=J)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},C=null,K={},f={},l={},h=new WeakMap,g=[],v=null,_=!1,p=null,m=null,S=null,y=null,E=null,T=null,x=null,M=new Ze(0,0,0),P=0,R=!1,L=null,U=null,X=null,N=null,G=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:De,bindFramebuffer:vt,drawBuffers:we,useProgram:je,setBlending:ut,setMaterial:ct,setFlipSided:Z,setCullFace:ze,setLineWidth:qe,setPolygonOffset:Pe,setScissorTest:Ve,activeTexture:it,bindTexture:Mt,unbindTexture:B,compressedTexImage2D:nt,compressedTexImage3D:ft,texImage2D:w,texImage3D:H,pixelStorei:re,getParameter:oe,updateUBOMapping:Y,uniformBlockBinding:te,texStorage2D:Be,texStorage3D:b,texSubImage2D:Xe,texSubImage3D:ae,compressedTexSubImage2D:$e,compressedTexSubImage3D:be,scissor:me,viewport:Se,reset:de}}function mN(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qe,c=new WeakMap,d=new Set;let f;const h=new WeakMap,g=new Set,v=new FinalizationRegistry(b=>g.delete(b));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,w){return _?new OffscreenCanvas(b,w):Cc("canvas")}function m(b,w,H){let oe=1;const re=Be(b);if((re.width>H||re.height>H)&&(oe=H/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const me=Math.floor(oe*re.width),Se=Math.floor(oe*re.height);f===void 0&&(f=p(me,Se));const Y=w?p(me,Se):f;return Y.width=me,Y.height=Se,Y.getContext("2d").drawImage(b,0,0,me,Se),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+Se+")."),Y}else return"data"in b&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),b;return b}function S(b){return b.generateMipmaps}function y(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,w,H,oe,re,me=!1){if(b!==null){if(n[b]!==void 0)return n[b];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Se;oe&&(Se=e.get("EXT_texture_norm16"),Se||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&Se&&(Y=Se.R16_EXT),H===n.SHORT&&Se&&(Y=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),w===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&Se&&(Y=Se.RG16_EXT),H===n.SHORT&&Se&&(Y=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),w===n.RGB&&(H===n.UNSIGNED_SHORT&&Se&&(Y=Se.RGB16_EXT),H===n.SHORT&&Se&&(Y=Se.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),w===n.RGBA){const te=me?fh:gt.getTransfer(re);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=te===At?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Se&&(Y=Se.RGBA16_EXT),H===n.SHORT&&Se&&(Y=Se.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(b,w){let H;return b?w===null||w===Zr||w===Ll?H=n.DEPTH24_STENCIL8:w===Ar?H=n.DEPTH32F_STENCIL8:w===Ac&&(H=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zr||w===Ll?H=n.DEPTH_COMPONENT24:w===Ar?H=n.DEPTH_COMPONENT32F:w===Ac&&(H=n.DEPTH_COMPONENT16),H}function M(b,w){return S(b)===!0||b.isFramebufferTexture&&b.minFilter!==In&&b.minFilter!==vi?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function P(b){const w=new WeakRef(b);i.get(b).__ref=w,g.add(w),v.register(b,w,w)}function R(b){const w=i.get(b).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function L(b){X(b.target)}function U(b){N(b.target)}function X(b){b.removeEventListener("dispose",L),R(b),$(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&d.delete(b)}function N(b){b.removeEventListener("dispose",U),R(b),z(b)}function G(){for(const b of g){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):X(w))}g.clear(),d.clear()}function $(b){const w=i.get(b);if(w.__webglInit===void 0)return;const H=b.source,oe=h.get(H);if(oe){const re=oe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(b),Object.keys(oe).length===0&&h.delete(H)}i.remove(b)}function F(b){const w=i.get(b);n.deleteTexture(w.__webglTexture);const H=b.source,oe=h.get(H);delete oe[w.__cacheKey],a.memory.textures--}function z(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const H=b.depthTexture;if(H&&H.renderTarget===b&&X(H),b.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let me=0;me<w.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[re][me]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const oe=b.textures;for(let re=0,me=oe.length;re<me;re++){const Se=i.get(oe[re]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(oe[re])}i.remove(b)}let k=0;function C(){k=0}function K(){return k}function ce(b){k=b}function Oe(){const b=k;return b>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,b}function q(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function le(b,w){const H=i.get(b);if(b.isVideoTexture&&$e(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&H.__version!==b.version){const oe=b.image;if(oe===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,b,w);return}}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function he(b,w){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){ct(H,b,w);return}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function Ee(b,w){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){ct(H,b,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function pe(b,w){const H=i.get(b);if(b.version>0&&H.__version!==b.version){Z(H,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const De={[Ag]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[Rg]:n.MIRRORED_REPEAT},vt={[In]:n.NEAREST,[Rb]:n.NEAREST_MIPMAP_NEAREST,[Sf]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[Rp]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},we={[Db]:n.NEVER,[i1]:n.ALWAYS,[Lb]:n.LESS,[t1]:n.LEQUAL,[Nb]:n.EQUAL,[n1]:n.GEQUAL,[Ib]:n.GREATER,[Ub]:n.NOTEQUAL};function je(b,w){if(w.type===Ar&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===vi||w.magFilter===Rp||w.magFilter===Sf||w.magFilter===qs||w.minFilter===vi||w.minFilter===Rp||w.minFilter===Sf||w.minFilter===qs)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,De[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,De[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,De[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,vt[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,vt[w.minFilter]),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===In||w.minFilter!==Sf&&w.minFilter!==qs||w.type===Ar&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(b,w){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",L),P(w));const oe=w.source;let re=h.get(oe);re===void 0&&(re={},h.set(oe,re));const me=q(w);if(me!==b.__cacheKey){re[me]===void 0&&(re[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),re[me].usedTimes++;const Se=re[b.__cacheKey];Se!==void 0&&(re[b.__cacheKey].usedTimes--,Se.usedTimes===0&&F(w)),b.__cacheKey=me,b.__webglTexture=re[me].texture}return H}function He(b,w,H){return Math.floor(Math.floor(b/H)/w)}function ut(b,w,H,oe){const me=b.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,H,oe,w.data);else{me.sort((I,ee)=>I.start-ee.start);let Se=0;for(let I=1;I<me.length;I++){const ee=me[Se],J=me[I],_e=ee.start+ee.count,fe=He(J.start,w.width,4),ve=He(ee.start,w.width,4);J.start<=_e+1&&fe===ve&&He(J.start+J.count-1,w.width,4)===fe?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++Se,me[Se]=J)}me.length=Se+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let I=0,ee=me.length;I<ee;I++){const J=me[I],_e=Math.floor(J.start/4),fe=Math.ceil(J.count/4),ve=_e%w.width,ue=Math.floor(_e/w.width),xe=fe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,xe,se,H,oe,w.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function ct(b,w,H){let oe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=n.TEXTURE_3D);const re=Ie(b,w),me=w.source;t.bindTexture(oe,b.__webglTexture,n.TEXTURE0+H);const Se=i.get(me);if(me.version!==Se.__version||re===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=gt.getPrimaries(gt.workingColorSpace),ne=w.colorSpace===Hs?null:gt.getPrimaries(w.colorSpace),ye=w.colorSpace===Hs||se===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=m(w.image,!1,r.maxTextureSize);te=be(w,te);const de=s.convert(w.format,w.colorSpace),I=s.convert(w.type);let ee=T(w.internalFormat,de,I,w.normalized,w.colorSpace,w.isVideoTexture);je(oe,w);let J;const _e=w.mipmaps,fe=w.isVideoTexture!==!0,ve=Se.__version===void 0||re===!0,ue=me.dataReady,xe=M(w,te);if(w.isDepthTexture)ee=x(w.format===Ks,w.type),ve&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,de,I,null));else if(w.isDataTexture)if(_e.length>0){fe&&ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,I,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,de,I,J.data);w.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,te.width,te.height),ue&&ut(w,te,de,I)):t.texImage2D(n.TEXTURE_2D,0,ee,te.width,te.height,0,de,I,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ee,_e[0].width,_e[0].height,te.depth);for(let se=0,ne=_e.length;se<ne;se++)if(J=_e[se],w.format!==Yr)if(de!==null)if(fe){if(ue)if(w.layerUpdates.size>0){const ye=US(J.width,J.height,w.format,w.type);for(const ie of w.layerUpdates){const Re=J.data.subarray(ie*ye/J.data.BYTES_PER_ELEMENT,(ie+1)*ye/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ie,J.width,J.height,1,de,Re)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,de,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,J.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,te.depth,de,I,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,te.depth,0,de,I,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(n.TEXTURE_2D,xe,ee,_e[0].width,_e[0].height);for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],w.format!==Yr?de!==null?fe?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,J.data):t.compressedTexImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,J.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,de,I,J.data):t.texImage2D(n.TEXTURE_2D,se,ee,J.width,J.height,0,de,I,J.data)}else if(w.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,ee,te.width,te.height,te.depth),ue)if(w.layerUpdates.size>0){const se=US(te.width,te.height,w.format,w.type);for(const ne of w.layerUpdates){const ye=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,de,I,ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,I,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,de,I,te.data);else if(w.isData3DTexture)fe?(ve&&t.texStorage3D(n.TEXTURE_3D,xe,ee,te.width,te.height,te.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,I,te.data)):t.texImage3D(n.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,de,I,te.data);else if(w.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(n.TEXTURE_2D,xe,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let ye=0;ye<xe;ye++)t.texImage2D(n.TEXTURE_2D,ye,ee,se,ne,0,de,I,null),se>>=1,ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(w),se.onpaint=ne=>{const ye=ne.changedElements;for(const ie of d)ye.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{const ye=n.RGBA,ie=n.RGBA,Re=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,ie,Re,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(fe&&ve){const se=Be(_e[0]);t.texStorage2D(n.TEXTURE_2D,xe,ee,se.width,se.height)}for(let se=0,ne=_e.length;se<ne;se++)J=_e[se],fe?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de,I,J):t.texImage2D(n.TEXTURE_2D,se,ee,de,I,J);w.generateMipmaps=!1}else if(fe){if(ve){const se=Be(te);t.texStorage2D(n.TEXTURE_2D,xe,ee,se.width,se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,I,te)}else t.texImage2D(n.TEXTURE_2D,0,ee,de,I,te);S(w)&&w.mipmapsAutoUpdate===!0&&y(oe),Se.__version=me.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Z(b,w,H){if(w.image.length!==6)return;const oe=Ie(b,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+H);const me=i.get(re);if(re.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);const Se=gt.getPrimaries(gt.workingColorSpace),Y=w.colorSpace===Hs?null:gt.getPrimaries(w.colorSpace),te=w.colorSpace===Hs||Se===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const de=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!de&&!I?ee[ie]=m(w.image[ie],!0,r.maxCubemapSize):ee[ie]=I?w.image[ie].image:w.image[ie],ee[ie]=be(w,ee[ie]);const J=ee[0],_e=s.convert(w.format,w.colorSpace),fe=s.convert(w.type);let ve=T(w.internalFormat,_e,fe,w.normalized,w.colorSpace);const ue=w.isVideoTexture!==!0,xe=me.__version===void 0||oe===!0,se=re.dataReady;let ne=M(w,J);je(n.TEXTURE_CUBE_MAP,w);let ye;if(w.isDepthTexture){if(ve=x(w.format===Ks,w.type),xe)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,J.width,J.height,0,_e,fe,null)}else if(de){ue&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,ve,J.width,J.height);for(let ie=0;ie<6;ie++){ye=ee[ie].mipmaps;for(let Re=0;Re<ye.length;Re++){const dt=ye[Re];w.format!==Yr?_e!==null?ue?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,dt.width,dt.height,_e,dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,dt.width,dt.height,0,dt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,0,0,dt.width,dt.height,_e,fe,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re,ve,dt.width,dt.height,0,_e,fe,dt.data)}}}else{if(ye=w.mipmaps,ue&&xe){ye.length>0&&ne++;const ie=Be(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(I){ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,_e,fe,ee[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,_e,fe,ee[ie].data);for(let Re=0;Re<ye.length;Re++){const et=ye[Re].image[ie].image;ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,et.width,et.height,_e,fe,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,et.width,et.height,0,_e,fe,et.data)}}else{ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_e,fe,ee[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,_e,fe,ee[ie]);for(let Re=0;Re<ye.length;Re++){const dt=ye[Re];ue?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,0,0,_e,fe,dt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Re+1,ve,_e,fe,dt.image[ie])}}}S(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),me.__version=re.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ze(b,w,H,oe,re,me){const Se=s.convert(H.format,H.colorSpace),Y=s.convert(H.type),te=T(H.internalFormat,Se,Y,H.normalized,H.colorSpace),de=i.get(w),I=i.get(H);if(I.__renderTarget=w,!de.__hasExternalTextures){const ee=Math.max(1,w.width>>me),J=Math.max(1,w.height>>me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,me,te,ee,J,w.depth,0,Se,Y,null):t.texImage2D(re,me,te,ee,J,0,Se,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,I.__webglTexture,0,Xe(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,I.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(b,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer){const oe=w.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,me=x(w.stencilBuffer,re),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(w),me,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(w),me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,b)}else{const oe=w.textures;for(let re=0;re<oe.length;re++){const me=oe[re],Se=s.convert(me.format,me.colorSpace),Y=s.convert(me.type),te=T(me.internalFormat,Se,Y,me.normalized,me.colorSpace);ae(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(w),te,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(b,w,H){const oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=i.get(w.depthTexture);re.__renderTarget=w;const me=oe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||me.width!==w.width||me.height!==w.height)&&(me.width=w.width,me.height=w.height,w.depthTexture.needsUpdate=!0),oe?pe(w.depthTexture,0):le(w.depthTexture,0);const Se=re.__webglTexture,Y=Xe(w),te=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=w.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===_a)ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,Se,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,Se,0);else if(w.depthTexture.format===Ks)ae(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,Se,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(b){const w=i.get(b),H=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const oe=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=oe}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Pe(w.__webglFramebuffer[oe],b,oe);else b.texture.mipmaps.length>0?Pe(w.__webglFramebuffer[0],b,0):Pe(w.__webglFramebuffer,b,0);else if(H){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=n.createRenderbuffer(),qe(w.__webglDepthbuffer[oe],b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),qe(w.__webglDepthbuffer,b,!1);else{const re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(b,w,H){const oe=i.get(b);w!==void 0&&ze(oe.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ve(b)}function Mt(b){const w=b.texture,H=i.get(b),oe=i.get(w);b.addEventListener("dispose",U),P(b);const re=b.textures,me=b.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=w.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let te=0;te<w.mipmaps.length;te++)H.__webglFramebuffer[Y][te]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Se)for(let Y=0,te=re.length;Y<te;Y++){const de=i.get(re[Y]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&ae(b)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<re.length;Y++){const te=re[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);const de=s.convert(te.format,te.colorSpace),I=s.convert(te.type),ee=T(te.internalFormat,de,I,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),J=Xe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ee,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(H.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),je(n.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ze(H.__webglFramebuffer[Y][te],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,te);else ze(H.__webglFramebuffer[Y],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let Y=0,te=re.length;Y<te;Y++){const de=re[Y],I=i.get(de);let ee=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),je(ee,de),ze(H.__webglFramebuffer,b,de,n.COLOR_ATTACHMENT0+Y,ee,0),S(de)&&y(ee)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,oe.__webglTexture),je(Y,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ze(H.__webglFramebuffer[te],b,w,n.COLOR_ATTACHMENT0,Y,te);else ze(H.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,Y,0);S(w)?y(Y):w.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ve(b)}function B(b){const w=b.textures;for(let H=0,oe=w.length;H<oe;H++){const re=w[H];if(S(re)&&re.mipmapsAutoUpdate===!0){const me=E(b),Se=i.get(re).__webglTexture;t.bindTexture(me,Se),y(me),t.unbindTexture()}}}const nt=[];function ft(b){if(b.samples>0){if(ae(b)===!1){const w=b.textures,H=b.width,oe=b.height;let re=n.COLOR_BUFFER_BIT;const me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(b),Y=w.length>1;if(Y)for(let de=0;de<w.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let de=0;de<w.length;de++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[de]);const I=i.get(w[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,H,oe,0,0,H,oe,re,n.NEAREST),l===!0&&(nt.length=0,nt.push(n.COLOR_ATTACHMENT0+de),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&nt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let de=0;de<w.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,Se.__webglColorRenderbuffer[de]);const I=i.get(w[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Xe(b){return Math.min(r.maxSamples,b.samples)}function ae(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $e(b){const w=a.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function be(b,w){const H=b.colorSpace,oe=b.format,re=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||H!==ch&&H!==Hs&&(gt.getTransfer(H)===At?(oe!==Yr||re!==Gi)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",H)),w}function Be(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Oe,this.resetTextureUnits=C,this.getTextureUnits=K,this.setTextureUnits=ce,this.setTexture2D=le,this.setTexture2DArray=he,this.setTexture3D=Ee,this.setTextureCube=pe,this.rebindTextures=it,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=ae,this.dispose=G}function gN(n,e){function t(i,r=Hs){let s;const a=gt.getTransfer(r);if(i===Gi)return n.UNSIGNED_BYTE;if(i===B0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===z0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ZT)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===QT)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qT)return n.BYTE;if(i===KT)return n.SHORT;if(i===Ac)return n.UNSIGNED_SHORT;if(i===k0)return n.INT;if(i===Zr)return n.UNSIGNED_INT;if(i===Ar)return n.FLOAT;if(i===Ri)return n.HALF_FLOAT;if(i===JT)return n.ALPHA;if(i===e1)return n.RGB;if(i===Yr)return n.RGBA;if(i===_a)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===H0)return n.RED;if(i===G0)return n.RED_INTEGER;if(i===ao)return n.RG;if(i===V0)return n.RG_INTEGER;if(i===W0)return n.RGBA_INTEGER;if(i===_d||i===vd||i===xd||i===Sd)if(a===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_d)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_d)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vd)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sd)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cg||i===bg||i===Pg||i===Dg)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cg)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bg)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pg)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dg)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lg||i===Ng||i===Ig||i===Ug||i===Og||i===lh||i===Fg)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lg||i===Ng)return a===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ig)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ug)return s.COMPRESSED_R11_EAC;if(i===Og)return s.COMPRESSED_SIGNED_R11_EAC;if(i===lh)return s.COMPRESSED_RG11_EAC;if(i===Fg)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kg||i===Bg||i===zg||i===Hg||i===Gg||i===Vg||i===Wg||i===Xg||i===Yg||i===$g||i===jg||i===qg||i===Kg||i===Zg)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$g)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zg)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qg||i===Jg||i===e_)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qg)return a===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jg)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===e_)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===t_||i===n_||i===uh||i===i_)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===t_)return s.COMPRESSED_RED_RGTC1_EXT;if(i===n_)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===i_)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ll?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const _N=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vN=`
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

}`;class xN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new g1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yi({vertexShader:_N,fragmentShader:vN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hn(new lo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SN extends ho{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,f=null,h=null,g=null;const v=typeof XRWebGLBinding<"u",_=new xN,p={},m=t.getContextAttributes();let S=null,y=null;const E=[],T=[],x=new Qe;let M=null,P=null;const R=new or;R.viewport=new qt;const L=new or;L.viewport=new qt;const U=[R,L],X=new bP;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=E[q];return le===void 0&&(le=new Up,E[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=E[q];return le===void 0&&(le=new Up,E[q]=le),le.getGripSpace()},this.getHand=function(q){let le=E[q];return le===void 0&&(le=new Up,E[q]=le),le.getHandSpace()};function $(q){const le=T.indexOf(q.inputSource);if(le===-1)return;const he=E[le];he!==void 0&&(he.update(q.inputSource,q.frame,u||a),he.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let q=0;q<E.length;q++){const le=T[q];le!==null&&(T[q]=null,E[q].disconnect(le))}N=null,G=null,_.reset();for(const q in p)delete p[q];if(e.setRenderTarget(S),h=null,f=null,d=null,r=null,y=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){const q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ee=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?Ks:_a,Ee=m.stencil?Ll:Zr);const De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ci(f.textureWidth,f.textureHeight,{format:Yr,type:Gi,depthTexture:new Nl(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ci(h.framebufferWidth,h.framebufferHeight,{format:Yr,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(q){for(let le=0;le<q.removed.length;le++){const he=q.removed[le],Ee=T.indexOf(he);Ee>=0&&(T[Ee]=null,E[Ee].disconnect(he))}for(let le=0;le<q.added.length;le++){const he=q.added[le];let Ee=T.indexOf(he);if(Ee===-1){for(let De=0;De<E.length;De++)if(De>=T.length){T.push(he),Ee=De;break}else if(T[De]===null){T[De]=he,Ee=De;break}if(Ee===-1)break}const pe=E[Ee];pe&&pe.connect(he)}}function k(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,he=q.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(he=_.depthFar)),X.near=L.near=R.near=le,X.far=L.far=R.far=he,(N!==X.near||G!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,G=X.far),X.layers.mask=q.layers.mask|6,R.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;const Ee=q.parent,pe=X.cameras;k(X,Ee);for(let De=0;De<pe.length;De++)k(pe[De],Ee);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),C(q,X,Ee)};function C(q,le,he){he===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(he.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=s_*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)},this.getCameraTexture=function(q){return p[q]};let K=null;function ce(q,le){if(c=le.getViewerPose(u||a),g=le,c!==null){const he=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Ee=!1;he.length!==X.cameras.length&&(X.cameras.length=0,Ee=!0);for(let we=0;we<he.length;we++){const je=he[we];let Ie=null;if(h!==null)Ie=h.getViewport(je);else{const ut=d.getViewSubImage(f,je);Ie=ut.viewport,we===0&&(e.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(y))}let He=U[we];He===void 0&&(He=new or,He.layers.enable(we),He.viewport=new qt,U[we]=He),He.matrix.fromArray(je.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(je.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),we===0&&(X.matrix.copy(He.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ee===!0&&X.cameras.push(He)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const we=d.getDepthInformation(he[0]);we&&we.isValid&&we.texture&&_.init(we,r.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let we=0;we<he.length;we++){const je=he[we].camera;if(je){let Ie=p[je];Ie||(Ie=new g1,p[je]=Ie);const He=d.getCameraImage(je);Ie.sourceTexture=He}}}}for(let he=0;he<E.length;he++){const Ee=T[he],pe=E[he];Ee!==null&&pe!==void 0&&pe.update(Ee,le,u||a)}K&&K(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}const Oe=new M1;Oe.setAnimationLoop(ce),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}}const yN=new Ut,L1=new Je;L1.set(-1,0,0,0,1,0,0,0,1);function MN(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,_1(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,m,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),d(_,p)):p.isMeshPhongMaterial?(s(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&h(_,p,y)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),v(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,m,S):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Ai&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Ai&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const m=e.get(p),S=m.envMap,y=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(yN.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(L1),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,m,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*m,_.scale.value=S*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function h(_,p,m){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ai&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function v(_,p){const m=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function EN(n,e,t,i){let r={},s={};function a(m,S){const y=S.program;i.uniformBlockBinding(m,y,r[m.id])}function o(m,S){let y=r[m.id];y===void 0&&(g(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",_));const E=S.program;i.updateUBOMapping(m,E);const T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){const S=n.createBuffer(),y=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(m){const S=r[m.id],y=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=y.length;T<x;T++){const M=y[T];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)c(M[P],T,P,E);else c(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,S,y,E){if(f(m,S,y,E)===!0){const T=m.__offset,x=m.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){const R=x[P],L=v(R,!0);d(R,m.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function d(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function f(m,S,y,E){const T=m.value,x=S+"_"+y;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);const M=E[x];let P=!1;for(let R=0;R<T.length;R++)h(T[R],M,R)===!0&&(P=!0);return P}return h(T,E,x)}function h(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{const E=S[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const S=m.uniforms;let y=0;const E=16;for(let x=0,M=S.length;x<M;x++){const P=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,L=P.length;R<L;R++){const U=P[R],X=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(S[x])||Array.isArray(U.value);let G=y;for(let F=0,z=X.length;F<z;F++){const k=X[F],C=v(k,N),K=y%E,ce=K%C.boundary,Oe=K+ce;y+=ce,Oe!==0&&E-Oe<C.storage&&(y+=E-Oe),F===0&&(G=y),y+=C.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const T=y%E;return T>0&&(y+=E-T),m.__size=y,m.__cache={},this}function v(m,S){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){const S=m.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:p}}const TN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ur=null;function wN(){return Ur===null&&(Ur=new d1(TN,16,16,ao,Ri),Ur.name="DFG_LUT",Ur.minFilter=vi,Ur.magFilter=vi,Ur.wrapS=ps,Ur.wrapT=ps,Ur.generateMipmaps=!1,Ur.needsUpdate=!0),Ur}class AN{constructor(e={}){const{canvas:t=kb(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Gi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const v=h,_=new Set([W0,V0,G0]),p=new Set([Gi,Zr,Ac,Ll,B0,z0]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const x=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,U=null,X=null,N=null,G=null;this._outputColorSpace=Bi;let $=0,F=0,z=null,k=-1,C=null;const K=new qt,ce=new qt;let Oe=null;const q=new Ze(0);let le=0,he=t.width,Ee=t.height,pe=1,De=null,vt=null;const we=new qt(0,0,he,Ee),je=new qt(0,0,he,Ee);let Ie=!1;const He=new bc,ut=new j0;let ct=!1,Z=!1;const ze=new Ut,qe=new W,Pe=new qt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Mt(){return z===null?pe:1}let B=i;function nt(A,O){return t.getContext(A,O)}let ft,Xe,ae,$e,be,Be,b,w,H,oe,re,me,Se,Y,te,de,I,ee,J,_e,fe,ve,ue;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${D0}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ie,!1),B===null){const O="webgl2";if(B=nt(O,A),B===null)throw nt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Tt("WebGLRenderer: "+A.message),A}function xe(){ft=new bL(B),ft.init(),fe=new gN(B,ft),Xe=new vL(B,ft,e,fe),ae=new pN(B,ft),Xe.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),X=B.createFramebuffer(),N=B.createFramebuffer(),G=B.createFramebuffer(),$e=new LL(B),be=new eN,Be=new mN(B,ft,ae,be,Xe,fe,$e),b=new CL(R),w=new IP(B),ve=new gL(B,w),H=new PL(B,w,$e,ve),oe=new IL(B,H,w,ve,$e),ee=new NL(B,Xe,Be),te=new xL(be),re=new J3(R,b,ft,Xe,ve,te),me=new MN(R,be),Se=new nN,Y=new lN(ft),I=new mL(R,b,ae,oe,g,l),de=new hN(R,oe,Xe),ue=new EN(B,$e,Xe,ae),J=new _L(B,ft,$e),_e=new DL(B,ft,$e),$e.programs=re.programs,R.capabilities=Xe,R.extensions=ft,R.properties=be,R.renderLists=Se,R.shadowMap=de,R.state=ae,R.info=$e}v!==Gi&&(P=new OL(v,t.width,t.height,o,r,s));const se=new SN(R,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(he,Ee,!1))},this.getSize=function(A){return A.set(he,Ee)},this.setSize=function(A,O,Q=!0){if(se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,Ee=O,t.width=Math.floor(A*pe),t.height=Math.floor(O*pe),Q===!0&&(t.style.width=A+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(he*pe,Ee*pe).floor()},this.setDrawingBufferSize=function(A,O,Q){he=A,Ee=O,pe=Q,t.width=Math.floor(A*Q),t.height=Math.floor(O*Q),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===Gi){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,O,Q,V){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,O,Q,V),ae.viewport(K.copy(we).multiplyScalar(Mt()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,O,Q,V){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,O,Q,V),ae.scissor(ce.copy(je).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){ae.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Q=!0){let V=0;if(A){let j=!1;if(z!==null){const Te=z.texture.format;j=_.has(Te)}if(j){const Te=z.texture.type,Ue=p.has(Te),Me=I.getClearColor(),Ce=I.getClearAlpha(),Ge=Me.r,tt=Me.g,pt=Me.b;Ue?(m[0]=Ge,m[1]=tt,m[2]=pt,m[3]=Ce,B.clearBufferuiv(B.COLOR,0,m)):(S[0]=Ge,S[1]=tt,S[2]=pt,S[3]=Ce,B.clearBufferiv(B.COLOR,0,S))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),I.dispose(),Se.dispose(),Y.dispose(),Be.dispose(),be.dispose(),b.dispose(),oe.dispose(),H.dispose(),ve.dispose(),ue.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Dt),se.removeEventListener("sessionend",wt),mn.stop()};function ne(A){A.preventDefault(),sS("WebGLRenderer: Context Lost."),L=!0}function ye(){sS("WebGLRenderer: Context Restored."),L=!1;const A=$e.autoReset,O=de.enabled,Q=de.autoUpdate,V=de.needsUpdate,j=de.type;xe(),$e.autoReset=A,de.enabled=O,de.autoUpdate=Q,de.needsUpdate=V,de.type=j}function ie(A){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){const O=A.target;O.removeEventListener("dispose",Re),dt(O)}function dt(A){et(A),be.remove(A)}function et(A){const O=be.get(A).programs;O!==void 0&&(O.forEach(function(Q){re.releaseProgram(Q)}),A.isShaderMaterial&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Q,V,j,Te){O===null&&(O=Ve);const Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,Me=er(A,O,Q,V,j);ae.setMaterial(V,Ue);let Ce=Q.index,Ge=1;if(V.wireframe===!0){if(Ce=H.getWireframeAttribute(Q),Ce===void 0)return;Ge=2}const tt=Q.drawRange,pt=Q.attributes.position;let Fe=tt.start*Ge,mt=(tt.start+tt.count)*Ge;Te!==null&&(Fe=Math.max(Fe,Te.start*Ge),mt=Math.min(mt,(Te.start+Te.count)*Ge)),Ce!==null?(Fe=Math.max(Fe,0),mt=Math.min(mt,Ce.count)):pt!=null&&(Fe=Math.max(Fe,0),mt=Math.min(mt,pt.count));const un=mt-Fe;if(un<0||un===1/0)return;ve.setup(j,V,Me,Q,Ce);let Ot,Nt=J;if(Ce!==null&&(Ot=w.get(Ce),Nt=_e,Nt.setIndex(Ot)),j.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*Mt()),Nt.setMode(B.LINES)):Nt.setMode(B.TRIANGLES);else if(j.isLine){let Bn=V.linewidth;Bn===void 0&&(Bn=1),ae.setLineWidth(Bn*Mt()),j.isLineSegments?Nt.setMode(B.LINES):j.isLineLoop?Nt.setMode(B.LINE_LOOP):Nt.setMode(B.LINE_STRIP)}else j.isPoints?Nt.setMode(B.POINTS):j.isSprite&&Nt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Nt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Bn=j._multiDrawStarts,ke=j._multiDrawCounts,ti=j._multiDrawCount,Et=Ce?w.get(Ce).bytesPerElement:1,Ea=be.get(V).currentProgram.getUniforms();for(let zn=0;zn<ti;zn++)Ea.setValue(B,"_gl_DrawID",zn),Nt.render(Bn[zn]/Et,ke[zn])}else if(j.isInstancedMesh)Nt.renderInstances(Fe,un,j.count);else if(Q.isInstancedBufferGeometry){const Bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ke=Math.min(Q.instanceCount,Bn);Nt.renderInstances(Fe,un,ke)}else Nt.render(Fe,un)};function zt(A,O,Q,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),ct===!0&&te.setState(A,Q,!1),A.transparent===!0&&A.side===wr&&A.forceSinglePass===!1?(A.side=Ai,A.needsUpdate=!0,Li(A,O,V),A.side=so,A.needsUpdate=!0,Li(A,O,V),A.side=wr):Li(A,O,V)}this.compile=function(A,O,Q=null){Q===null&&(Q=A),U!==null&&U.renderStart(A,O,Q),T=Y.get(Q),T.init(O),M.push(T),Q.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),A!==Q&&A.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Z=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Z),ct===!0&&te.setGlobalState(this.clippingPlanes,O),U!==null&&de.render(T.state.shadowsArray,Q,O);const V=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Te=j.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){const Me=Te[Ue];zt(Me,Q,O,j),V.add(Me)}else zt(Te,Q,O,j),V.add(Te)}),T=M.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,O,Q=null){const V=this.compile(A,O,Q);return new Promise(j=>{function Te(){if(V.forEach(function(Ue){const Ce=be.get(Ue).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Ue)}),V.size===0){j(A);return}setTimeout(Te,10)}ft.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let on=null;function Ht(A){on&&on(A)}function Dt(){mn.stop()}function wt(){mn.start()}const mn=new M1;mn.setAnimationLoop(Ht),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(A){on=A,se.setAnimationLoop(A),A===null?mn.stop():mn.start()},se.addEventListener("sessionstart",Dt),se.addEventListener("sessionend",wt),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,O);const Q=se.enabled===!0&&se.isPresenting===!0,V=P!==null&&(z===null||Q)&&P.begin(R,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,z),T=Y.get(A,M.length),T.init(O),T.state.textureUnits=Be.getTextureUnits(),M.push(T),ze.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ut.setFromArrayCamera(O):He.setFromProjectionMatrix(ze,Rr,O.reversedDepth),Z=this.localClippingEnabled,ct=te.init(this.clippingPlanes,Z),E=Se.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ue=R.xr.getDepthSensingMesh();Ue!==null&&Lt(Ue,O,-1/0,R.sortObjects)}Lt(A,O,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(De,vt),it=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,it&&I.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&te.beginShadows();const j=T.state.shadowsArray;if(de.render(j,A,O),ct===!0&&te.endShadows(),(V&&P.hasRenderPass())===!1){const Ue=E.opaque,Me=E.transmissive;if(T.setupLights(),O.isArrayCamera){const Ce=O.cameras;if(Me.length>0)for(let Ge=0,tt=Ce.length;Ge<tt;Ge++){const pt=Ce[Ge];Di(Ue,Me,A,pt)}it&&I.render(A);for(let Ge=0,tt=Ce.length;Ge<tt;Ge++){const pt=Ce[Ge];kn(E,A,pt,pt.viewport)}}else Me.length>0&&Di(Ue,Me,A,O),it&&I.render(A),kn(E,A,O)}z!==null&&F===0&&(Be.updateMultisampleRenderTarget(z),Be.updateRenderTargetMipmap(z)),V&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),ve.resetDefaultState(),k=-1,C=null,M.pop(),M.length>0?(T=M[M.length-1],Be.setTextureUnits(T.state.textureUnits),ct===!0&&te.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Lt(A,O,Q,V){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Ue=O.isArrayCamera?ut:He;if(!A.frustumCulled||A.intersectsFrustum(Ue)){V&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);const Me=oe.update(A),Ce=A.material;Ce.visible&&E.push(A,Me,Ce,Q,Pe.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=O.isArrayCamera?ut:He;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Me=oe.update(A),Ce=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Pe.copy(Me.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(Ce)){const Ge=Me.groups;for(let tt=0,pt=Ge.length;tt<pt;tt++){const Fe=Ge[tt],mt=Ce[Fe.materialIndex];mt&&mt.visible&&E.push(A,Me,mt,Q,Pe.z,Fe,O)}}else Ce.visible&&E.push(A,Me,Ce,Q,Pe.z,null,O)}}}const Te=A.children;for(let Ue=0,Me=Te.length;Ue<Me;Ue++)Lt(Te[Ue],O,Q,V)}function kn(A,O,Q,V){const{opaque:j,transmissive:Te,transparent:Ue}=A;T.setupLightsView(Q),ct===!0&&te.setGlobalState(R.clippingPlanes,Q),V&&ae.viewport(K.copy(V)),j.length>0&&Jt(j,O,Q),Te.length>0&&Jt(Te,O,Q),Ue.length>0&&Jt(Ue,O,Q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Di(A,O,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const Fe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Ci(1,1,{generateMipmaps:!0,type:Fe?Ri:Gi,minFilter:qs,samples:Math.max(4,Xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Te=T.state.transmissionRenderTarget[V.id],Ue=V.viewport||K;Te.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);const Me=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(q),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),it&&I.render(Q);const tt=R.toneMapping;R.toneMapping=vs;const pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ct===!0&&te.setGlobalState(R.clippingPlanes,V),Jt(A,Q,V),Be.updateMultisampleRenderTarget(Te),Be.updateRenderTargetMipmap(Te),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let mt=0,un=O.length;mt<un;mt++){const Ot=O[mt],{object:Nt,geometry:Bn,material:ke,group:ti}=Ot;if(ke.side===wr&&Nt.layers.test(V.layers)){const Et=ke.side;ke.side=Ai,ke.needsUpdate=!0,ln(Nt,Q,V,Bn,ke,ti),ke.side=Et,ke.needsUpdate=!0,Fe=!0}}Fe===!0&&(Be.updateMultisampleRenderTarget(Te),Be.updateRenderTargetMipmap(Te))}R.setRenderTarget(Me,Ce,Ge),R.setClearColor(q,le),pt!==void 0&&(V.viewport=pt),R.toneMapping=tt}function Jt(A,O,Q){const V=O.isScene===!0?O.overrideMaterial:null;for(let j=0,Te=A.length;j<Te;j++){const Ue=A[j],{object:Me,geometry:Ce,group:Ge}=Ue;let tt=Ue.material;tt.allowOverride===!0&&V!==null&&(tt=V),Me.layers.test(Q.layers)&&ln(Me,O,Q,Ce,tt,Ge)}}function ln(A,O,Q,V,j,Te){U!==null&&j.isNodeMaterial&&U.setObject(A,j),A.onBeforeRender(R,O,Q,V,j,Te),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(R,O,Q,V,A,Te),j.transparent===!0&&j.side===wr&&j.forceSinglePass===!1?(j.side=Ai,j.needsUpdate=!0,R.renderBufferDirect(Q,O,V,j,A,Te),j.side=so,j.needsUpdate=!0,R.renderBufferDirect(Q,O,V,j,A,Te),j.side=wr):R.renderBufferDirect(Q,O,V,j,A,Te),A.onAfterRender(R,O,Q,V,j,Te)}function gn(A){let O=0;for(const Q of A)Q.texture!==null&&O++;return O}function Li(A,O,Q){O.isScene!==!0&&(O=Ve);const V=be.get(A),j=T.state.lights,Te=T.state.shadowsArray,Ue=j.state.version,Me=re.getParameters(A,j.state,Te,O,Q,T.state.lightProbeGridArray),Ce=re.getProgramCacheKey(Me);let Ge=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=b.get(A.envMap||V.environment,tt),V.envMapRotation=V.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Re),Ge=new Map,V.programs=Ge,V.programVariants=new Map);let pt=Ge.get(Ce);if(pt!==void 0){if(V.currentProgram===pt&&V.lightsStateVersion===Ue)return en(A,Me),pt}else Me.uniforms=re.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Q,Me),A.onBeforeCompile(Me,R),pt=re.acquireProgram(Me,Ce),Ge.set(Ce,pt),V.uniforms=Me.uniforms;const Fe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=te.uniform),en(A,Me),V.needsLights=zc(A),V.lightsStateVersion=Ue,V.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.sunLights.value=j.state.sun,Fe.sunLightShadows.value=j.state.sunShadow,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.sunShadowMatrix.value=j.state.sunShadowMatrix,Fe.sunShadowCascade.value=j.state.sunShadowCascade,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),V.numLightProbeGrids=gn(T.state.lightProbeGridArray),V.currentProgram=pt,V.uniformsList=null,pt}function mo(A,O,Q,V,j){const Te=be.get(A),Ue=Te.currentProgram.id+","+V+","+j;let Me=Te.programVariants.get(Ue);return Me===void 0?(Me=Li(A,O,Q),Te.programVariants.set(Ue,Me)):(Te.currentProgram=Me,Te.uniformsList=null,Te.outputColorSpace=V,Te.toneMapping=j),Me}function _n(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Md.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function en(A,O){const Q=be.get(A);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function er(A,O,Q,V,j){O.isScene!==!0&&(O=Ve),Be.resetTextureUnits();const Te=O.fog,Ue=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Me=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:gt.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ge=b.get(V.envMap||Ue,Ce),tt=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,un=!!Q.morphAttributes.color;let Ot=vs;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ot=R.toneMapping);const Nt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bn=Nt!==void 0?Nt.length:0,ke=be.get(V),ti=T.state.lights;if(ct===!0&&(Z===!0||A!==C)){const Wt=A===C&&V.id===k;te.setState(V,A,Wt)}let Et=!1,Ea=!1;V.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==ti.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==Ge||V.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==pt||ke.morphTargets!==Fe||ke.morphNormals!==mt||ke.morphColors!==un||ke.morphTargetsCount!==Bn||ke.numLightProbeGrids!==gn(T.state.lightProbeGridArray)?Et=!0:(ke.outputColorSpace!==Me||ke.toneMapping!==Ot)&&(Ea=!0):(Et=!0,ke.__version=V.version);let zn=ke.currentProgram;(Et===!0||Ea===!0)&&(zn=Ea===!0?mo(V,O,j,Me,Ot):Li(V,O,j),U&&V.isNodeMaterial&&U.onUpdateProgram(V,zn,ke));let Hc=!1,Cs=!1,Ta=!1;const St=zn.getUniforms(),Dn=ke.uniforms;if(ae.useProgram(zn.program)&&(Hc=!0,Cs=!0,Ta=!0),V.id!==k&&(k=V.id,Cs=!0),Hc||C!==A){ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",A.projectionMatrix),St.setValue(B,"viewMatrix",A.matrixWorldInverse);const Tn=St.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,qe.setFromMatrixPosition(A.matrixWorld)),Xe.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Cs=!0,Ta=!0)}if(ke.needsLights&&(ti.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",ti.state.sunShadowMap,Be),ti.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",ti.state.directionalShadowMap,Be),ti.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",ti.state.spotShadowMap,Be),ti.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",ti.state.pointShadowMap,Be)),j.isSkinnedMesh){St.setOptional(B,j,"bindMatrix"),St.setOptional(B,j,"bindMatrixInverse");const Wt=j.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),St.setValue(B,"boneTexture",Wt.boneTexture,Be))}j.isBatchedMesh&&(St.setOptional(B,j,"batchingTexture"),St.setValue(B,"batchingTexture",j._matricesTexture,Be),St.setOptional(B,j,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",j._indirectTexture,Be),St.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",j._colorsTexture,Be));const gr=Q.morphAttributes;if((gr.position!==void 0||gr.normal!==void 0||gr.color!==void 0)&&ee.update(j,Q,zn),(Cs||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,St.setValue(B,"receiveShadow",j.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=wN()),Cs){if(St.setValue(B,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&$l(Dn,Ta),Te&&V.fog===!0&&me.refreshFogUniforms(Dn,Te),me.refreshMaterialUniforms(Dn,V,pe,Ee,T.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Wt=y;let Tn=0;for(const Qr of T.state.lightProbeGridArray)Qr.texture!==null&&(Wt.textures[Tn]=Qr.texture,Wt.min[Tn]=Qr.boundingBox.min,Wt.max[Tn]=Qr.boundingBox.max,Wt.resolution[Tn]=Qr.resolution,Tn++);for(const Qr in Wt)Wt[Qr].length=Tn;Dn.probesSH.value=Wt.textures,Dn.probesMin.value=Wt.min,Dn.probesMax.value=Wt.max,Dn.probesResolution.value=Wt.resolution}Md.upload(B,_n(ke),Dn,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Md.upload(B,_n(ke),Dn,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(B,"center",j.center),St.setValue(B,"modelViewMatrix",j.modelViewMatrix),St.setValue(B,"normalMatrix",j.normalMatrix),St.setValue(B,"modelMatrix",j.matrixWorld),V.uniformsGroups!==void 0){const Wt=V.uniformsGroups;for(let Tn=0,Qr=Wt.length;Tn<Qr;Tn++){const sv=Wt[Tn];ue.update(sv,zn),ue.bind(sv,zn)}}return zn}function $l(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function zc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,O,Q){const V=be.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=O,be.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const Q=be.get(A);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Q=0){z=A,$=O,F=Q;let V=null,j=!1,Te=!1;if(A){const Me=be.get(A);if(Me.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(B.FRAMEBUFFER,Me.__webglFramebuffer),K.copy(A.viewport),ce.copy(A.scissor),Oe=A.scissorTest,ae.viewport(K),ae.scissor(ce),ae.setScissorTest(Oe),k=-1;return}else if(Me.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Me.__hasExternalTextures)Be.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Me.__boundDepthTexture!==tt){if(tt!==null&&be.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const Ge=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?V=Ge[O][Q]:V=Ge[O],j=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?V=be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[Q]:V=Ge,K.copy(A.viewport),ce.copy(A.scissor),Oe=A.scissorTest}else K.copy(we).multiplyScalar(pe).floor(),ce.copy(je).multiplyScalar(pe).floor(),Oe=Ie;if(Q!==0&&(V=X),ae.bindFramebuffer(B.FRAMEBUFFER,V)&&ae.drawBuffers(A,V),ae.viewport(K),ae.scissor(ce),ae.setScissorTest(Oe),j){const Me=be.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,Q)}else if(Te){const Me=O;for(let Ce=0;Ce<A.textures.length;Ce++){const Ge=be.get(A.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,Q,Me)}}else if(A!==null&&Q!==0){const Me=be.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,Q)}k=-1};function Rs(A){const O=be.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Xe.textureFormatReadable(A.format),O.__typeReadable=Xe.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Q,V,j,Te,Ue,Me=0){if(!(A&&A.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ae.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const Ge=A.textures[Me],tt=Ge.format,pt=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);const Fe=Rs(Ge);if(Fe.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-V&&Q>=0&&Q<=A.height-j&&B.readPixels(O,Q,V,j,fe.convert(tt),fe.convert(pt),Te)}finally{const Ge=z!==null?be.get(z).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,O,Q,V,j,Te,Ue,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(O>=0&&O<=A.width-V&&Q>=0&&Q<=A.height-j){ae.bindFramebuffer(B.FRAMEBUFFER,Ce);const Ge=A.textures[Me],tt=Ge.format,pt=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);const Fe=Rs(Ge);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(O,Q,V,j,fe.convert(tt),fe.convert(pt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const un=z!==null?be.get(z).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,un);const Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bb(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(mt),B.deleteSync(Ot),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Q=0){const V=Math.pow(2,-Q),j=Math.floor(A.image.width*V),Te=Math.floor(A.image.height*V),Ue=O!==null?O.x:0,Me=O!==null?O.y:0;Be.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ue,Me,j,Te),ae.unbindTexture()},this.copyTextureToTexture=function(A,O,Q=null,V=null,j=0,Te=0){let Ue,Me,Ce,Ge,tt,pt,Fe,mt,un;const Ot=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ce=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,tt=Q.min.y,pt=Q.isBox3?Q.min.z:0;else{const St=Math.pow(2,-j);Ue=Math.floor(Ot.width*St),Me=Math.floor(Ot.height*St),A.isDataArrayTexture?Ce=Ot.depth:A.isData3DTexture?Ce=Math.floor(Ot.depth*St):Ce=1,Ge=0,tt=0,pt=0}V!==null?(Fe=V.x,mt=V.y,un=V.z):(Fe=0,mt=0,un=0);const Nt=fe.convert(O.format),Bn=fe.convert(O.type);let ke;O.isData3DTexture?(Be.setTexture3D(O,0),ke=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Be.setTexture2DArray(O,0),ke=B.TEXTURE_2D_ARRAY):(Be.setTexture2D(O,0),ke=B.TEXTURE_2D),ae.activeTexture(B.TEXTURE0),ae.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ae.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ae.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const ti=ae.getParameter(B.UNPACK_ROW_LENGTH),Et=ae.getParameter(B.UNPACK_IMAGE_HEIGHT),Ea=ae.getParameter(B.UNPACK_SKIP_PIXELS),zn=ae.getParameter(B.UNPACK_SKIP_ROWS),Hc=ae.getParameter(B.UNPACK_SKIP_IMAGES);ae.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),ae.pixelStorei(B.UNPACK_SKIP_ROWS,tt),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,pt);const Cs=A.isDataArrayTexture||A.isData3DTexture,Ta=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const St=be.get(A),Dn=be.get(O),gr=be.get(St.__renderTarget),Wt=be.get(Dn.__renderTarget);ae.bindFramebuffer(B.READ_FRAMEBUFFER,gr.__webglFramebuffer),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Tn=0;Tn<Ce;Tn++)Cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(A).__webglTexture,j,pt+Tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(O).__webglTexture,Te,un+Tn)),B.blitFramebuffer(Ge,tt,Ge+Ue,tt+Me,Fe,mt,Fe+Ue,mt+Me,B.DEPTH_BUFFER_BIT,B.NEAREST);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||be.has(A)){const St=be.get(A),Dn=be.get(O);ae.bindFramebuffer(B.READ_FRAMEBUFFER,N),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let gr=0;gr<Ce;gr++)Cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,j,pt+gr):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,j),Ta?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,Te,un+gr):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,Te),j!==0?B.blitFramebuffer(Ge,tt,Ge+Ue,tt+Me,Fe,mt,Fe+Ue,mt+Me,B.COLOR_BUFFER_BIT,B.NEAREST):Ta?B.copyTexSubImage3D(ke,Te,Fe,mt,un+gr,Ge,tt,Ue,Me):B.copyTexSubImage2D(ke,Te,Fe,mt,Ge,tt,Ue,Me);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ta?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(ke,Te,Fe,mt,un,Ue,Me,Ce,Nt,Bn,Ot.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Te,Fe,mt,un,Ue,Me,Ce,Nt,Ot.data):B.texSubImage3D(ke,Te,Fe,mt,un,Ue,Me,Ce,Nt,Bn,Ot):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,Fe,mt,Ue,Me,Nt,Bn,Ot.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,Fe,mt,Ot.width,Ot.height,Nt,Ot.data):B.texSubImage2D(B.TEXTURE_2D,Te,Fe,mt,Ue,Me,Nt,Bn,Ot);ae.pixelStorei(B.UNPACK_ROW_LENGTH,ti),ae.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et),ae.pixelStorei(B.UNPACK_SKIP_PIXELS,Ea),ae.pixelStorei(B.UNPACK_SKIP_ROWS,zn),ae.pixelStorei(B.UNPACK_SKIP_IMAGES,Hc),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),ae.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),ae.unbindTexture()},this.resetState=function(){$=0,F=0,z=null,ae.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const Ed={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yl{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const RN=new y1(-1,1,1,-1,0,1);class CN extends Pi{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const bN=new CN;class ev{constructor(e){this._mesh=new hn(bN,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,RN)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class N1 extends Yl{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pc.clone(e.uniforms),this.material=new Yi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ev(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iy extends Yl{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class PN extends Yl{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class DN{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Qe);this._width=i.width,this._height=i.height,t=new Ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new N1(Ed),this.copyPass.material.blending=Ka,this.timer=new PP}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}iy!==void 0&&(a instanceof iy?i=!0:a instanceof PN&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class LN extends Yl{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const NN={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ul extends Yl{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ci(s,a,{type:Ri,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Ci(s,a,{type:Ri,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Ci(s,a,{type:Ri,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=NN;this.highPassUniforms=Pc.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yi({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Qe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pc.clone(Ed.uniforms),this.blendMaterial=new Yi({uniforms:this.copyUniforms,vertexShader:Ed.vertexShader,fragmentShader:Ed.fragmentShader,premultipliedAlpha:!0,blending:vg,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new oo,this._fsQuad=new ev(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Qe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ul.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ul.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new Yi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Yi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ul.BlurDirectionX=new Qe(1,0);Ul.BlurDirectionY=new Qe(0,1);const jf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class IN extends Yl{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pc.clone(jf.uniforms),this.material=new v1({name:jf.name,uniforms:this.uniforms,vertexShader:jf.vertexShader,fragmentShader:jf.fragmentShader}),this._fsQuad=new ev(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===L0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===N0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===I0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===O0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===F0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===U0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ry=[{color:"#ff451a",mode:"ARCHITECTURE"},{color:"#9255ff",mode:"MONOLITH"},{color:"#ff1744",mode:"CINEMA"},{color:"#68baff",mode:"CHROME"},{color:"#00ffb3",mode:"ORBITAL"}],Or=P0.filter(n=>["01","02","03","04","05"].includes(n.num)).map((n,e)=>({...n,...ry[e%ry.length]})),Au=2,nm=Or.length*Au,_l=Math.PI*2,UN={uniforms:{tDiffuse:{value:null},strength:{value:0},time:{value:0}},vertexShader:`
    varying vec2 vUv;

    void main() {
      vUv = uv;

      gl_Position =
        projectionMatrix *
        modelViewMatrix *
        vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float strength;
    uniform float time;

    varying vec2 vUv;

    void main() {

      vec2 center = vUv - 0.5;

      float dist = length(center);

      vec2 uv =
        vUv + center * strength * dist * 0.08;

      vec2 shift =
        center * strength * 0.025;

      vec4 base = texture2D(tDiffuse, uv);

      float r = texture2D(
        tDiffuse, uv + shift
      ).r;

      float g = base.g;

      float b = texture2D(
        tDiffuse, uv - shift
      ).b;

      vec3 color = vec3(r, g, b);

      vec3 blur = vec3(0.0);

      for(int i = 0; i < 5; i++) {

        float f = float(i) / 5.0;

        blur += texture2D(
          tDiffuse,
          uv - center * f * strength * 0.06
        ).rgb;
      }

      blur /= 5.0;

      color = mix(
        color,
        blur,
        strength * 0.35
      );

      float vignette =
        1.0 - smoothstep(
          0.3, 0.85, dist
        ) * 0.5;

      gl_FragColor = vec4(
        color * vignette,
        1.0
      );
    }
  `};function ON(n){const e=new Dc(n),t=new l1;t.background=new Ze("#111111"),[[0,8,0,"#ffffff"],[-8,0,0,"#ff451a"],[8,0,0,"#4477ff"],[0,0,-8,"#ffffff"]].forEach(([s,a,o,l])=>{const u=new hn(new lo(8,8),new oo({color:l,side:wr}));u.position.set(s,a,o),u.lookAt(0,0,0),t.add(u)});const r=e.fromScene(t,.04);return t.traverse(s=>{var a,o;(a=s.geometry)==null||a.dispose(),(o=s.material)==null||o.dispose()}),e.dispose(),r}function FN(n,e,t){const i=new el,r=new ph({color:"#b8c0cc",metalness:1,roughness:.12}),s=new xP({color:e,metalness:.35,roughness:.08,transparent:!0,opacity:.35,clearcoat:1,side:wr}),a=new oo({color:new Ze(e).multiplyScalar(2)});if(n==="ARCHITECTURE")for(let o=0;o<12;o++){const l=new hn(new Pr(1.2,4+Math.random()*3,1.2),o%2===0?s:r),u=o/12*_l;l.position.set(Math.cos(u)*7,Math.sin(u)*4,-2-Math.random()*5),l.rotation.set(u,u*.5,u),i.add(l)}if(n==="MONOLITH")for(let o=0;o<10;o++){const l=new hn(new Pr(.7,10,2),o%3===0?a:r);l.position.set((o%2?1:-1)*(5+o*.35),0,-o*1.8),l.rotation.z=o%2?.25:-.25,i.add(l)}if(n==="CINEMA")for(let o=0;o<18;o++){const l=new hn(new Pr(.035,.035,24),a),u=o/18*_l;l.position.set(Math.cos(u)*7,Math.sin(u)*5,-8),l.rotation.y=Math.sin(u)*.25,l.rotation.x=Math.cos(u)*.25,i.add(l)}if(n==="CHROME")for(let o=0;o<5;o++){const l=new hn(new Z0(1.4,.45,t?48:100,12,2,3),r),u=o/5*_l;l.position.set(Math.cos(u)*7,Math.sin(u)*4,-3),l.rotation.set(u,u*2,0),i.add(l)}if(n==="ORBITAL"){const o=new hn(new q0(3.5,t?18:32,t?18:32),new oo({color:e,wireframe:!0,transparent:!0,opacity:.18}));o.position.set(5,0,-4),i.add(o);for(let l=0;l<6;l++){const u=new hn(new K0(4+l*.3,.025,6,80),a);u.position.copy(o.position),u.rotation.set(l*.55,l*.8,l*.3),i.add(u)}}return i.userData.materials=[r,s,a],i}function kN(){const n=We.useRef(null),e=We.useRef(null),t=We.useRef(null),i=We.useRef(null),r=We.useRef(null),s=We.useRef(!0),a=We.useRef(!0),o=We.useRef(!1),[l,u]=We.useState(0),[c,d]=We.useState(!0),[f,h]=We.useState(!1),g=Or[l];zl(n),We.useEffect(()=>{const m=t.current;if(!m||!Or.length)return;if(Lr()){h(!0),d(!1),s.current=!1;return}const S=window.innerWidth<768,y=new l1;y.background=new Ze("#030303"),y.fog=new $0("#030303",.018);const E=new or(55,Math.max(m.clientWidth,1)/Math.max(m.clientHeight,1),.1,250);E.position.set(0,0,16);let T;try{T=new AN({antialias:!S,powerPreference:"high-performance"})}catch{h(!0);return}T.setPixelRatio(Math.min(window.devicePixelRatio||1,S?1:1.5)),T.setSize(Math.max(m.clientWidth,1),Math.max(m.clientHeight,1)),T.toneMapping=Oh,T.toneMappingExposure=1.1,m.appendChild(T.domElement);const x=new CP("#ffffff",1.5);y.add(x);const M=new IS("#ff451a",65,50);M.position.set(0,5,10),y.add(M);const P=new IS("#ffffff",45,60);P.position.set(-8,4,-5),y.add(P);const R=ON(T);y.environment=R.texture;const L=new DN(T);L.addPass(new LN(y,E));const U=new Ul(new Qe(m.clientWidth,m.clientHeight),S?.45:.85,.55,.75);S||L.addPass(U);const X=new N1(UN);L.addPass(X),L.addPass(new IN);const N=new wP,G=[],$=[],F=[];let z=!1;Or.forEach(ze=>{const qe=new el,Pe=11.5,Ve=Pe*.5625,it=N.load(ze.image,b=>{if(z)return;const w=b.image.width/b.image.height,H=Pe/Ve;w>H?(b.repeat.x=H/w,b.offset.x=(1-b.repeat.x)/2):(b.repeat.y=w/H,b.offset.y=(1-b.repeat.y)/2)});it.colorSpace=Bi,G.push(it);const Mt=new hn(new lo(Pe,Ve),new oo({map:it,toneMapped:!1}));qe.add(Mt);const B=new hn(new Pr(Pe+.3,Ve+.3,.18),new ph({color:"#222222",metalness:.9,roughness:.15}));B.position.z=-.12,qe.add(B);const nt=new lo(Pe+.1,Ve+.1),ft=new mP(nt);nt.dispose();const Xe=new pP(ft,new a_({color:new Ze(ze.color).multiplyScalar(2)}));Xe.position.z=.04,qe.add(Xe);const ae=[],$e=S?4:8,be=S?3:5;for(let b=0;b<be;b++)for(let w=0;w<$e;w++){const H=new hn(new Pr(Pe/$e*.94,Ve/be*.94,.12),new ph({color:ze.color,metalness:.85,roughness:.18}));H.userData.origin=new W((w+.5)*Pe/$e-Pe/2,(b+.5)*Ve/be-Ve/2,0),H.visible=!1,qe.add(H),ae.push(H)}qe.visible=!1,y.add(qe),F.push({group:qe,screen:Mt,back:B,edge:Xe,fragments:ae});const Be=FN(ze.mode,ze.color,S);Be.visible=!1,y.add(Be),$.push(Be)});const k=S?12:24,C=[],K=new a_({color:"#ff451a",transparent:!0,opacity:.3});for(let ze=0;ze<k;ze++){const qe=[];for(let Ve=0;Ve<=8;Ve++){const it=Ve/8*_l;qe.push(new W(Math.cos(it)*11,Math.sin(it)*8,0))}const Pe=new h1(new Pi().setFromPoints(qe),K);y.add(Pe),C.push(Pe)}const ce=S?100:350,Oe=new Pr(.025,.025,1.8),q=new oo({color:"#ff451a"}),le=new dP(Oe,q,ce);le.frustumCulled=!1;const he=new Jn,Ee=Array.from({length:ce},()=>({x:(Math.random()-.5)*35,y:(Math.random()-.5)*22,z:Math.random()*120,speed:.7+Math.random()*1.8}));y.add(le);const pe=()=>{const ze=Math.max(m.clientWidth,1),qe=Math.max(m.clientHeight,1);E.aspect=ze/qe,E.updateProjectionMatrix(),T.setSize(ze,qe),L.setSize(ze,qe)};let De;typeof ResizeObserver<"u"?(De=new ResizeObserver(pe),De.observe(m)):window.addEventListener("resize",pe);let vt;typeof IntersectionObserver<"u"&&(vt=new IntersectionObserver(([ze])=>{a.current=ze.isIntersecting}),vt.observe(m));let we=0,je=-1,Ie;const He=new LP,ut=new Ze,ct=()=>{const ze=we%nm,qe=Math.min(Or.length-1,Math.floor(ze/Au)),Pe=ze%Au/Au,Ve=Math.max(0,1-Pe/.12),it=Math.max(0,(Pe-.85)/.15),Mt=Math.max(Ve,it);qe!==je&&(je=qe,u(qe),F.forEach(({group:ae},$e)=>{ae.visible=$e===qe}),$.forEach((ae,$e)=>{ae.visible=$e===qe}));const B=Or[qe];ut.set(B.color),M.color.copy(ut),K.color.copy(ut),q.color.copy(ut);const nt=F[qe],ft=Math.max(1,1.35/E.aspect);E.position.set(Math.sin(Pe*_l)*1.1,Math.cos(Pe*Math.PI)*.6,(17-Pe*3.5+Mt*3)*ft),E.lookAt(0,0,0),E.rotateZ(Math.sin(Pe*_l)*.045+Mt*.08),nt.group.rotation.y=Math.sin(Pe*Math.PI)*.16,nt.group.rotation.x=Math.cos(Pe*Math.PI)*.08,nt.group.scale.setScalar(.9+Pe*.15),nt.screen.visible=it<.65,nt.back.visible=it<.65,nt.edge.visible=it<.65,nt.fragments.forEach((ae,$e)=>{ae.visible=it>=.65;const be=ae.userData.origin,Be=Math.max(0,(it-.65)/.35);ae.position.set(be.x*(1+Be*2),be.y*(1+Be*2),Be*(3+$e%5)),ae.rotation.set(Be*$e*.25,Be*$e*.15,Be*$e*.08)});const Xe=$[qe];Xe.rotation.z=we*.18,Xe.rotation.y=Math.sin(we*.6)*.3,Xe.children.forEach((ae,$e)=>{ae.rotation.z+=.002*($e%3+1)}),C.forEach((ae,$e)=>{const be=(we*35+$e*7)%(k*7);ae.position.z=be-k*7+12,ae.rotation.z=$e*.08+we*.25,ae.scale.setScalar(1+Mt*.2)}),Ee.forEach((ae,$e)=>{he.position.set(ae.x,ae.y,(ae.z+we*45*ae.speed)%120-100),he.scale.set(1,1,1+Mt*7),he.updateMatrix(),le.setMatrixAt($e,he.matrix)}),le.instanceMatrix.needsUpdate=!0,X.uniforms.strength.value=Mt*.85,X.uniforms.time.value=we,U.strength=.65+Mt*.6,r.current&&(r.current.style.transform=`scaleX(${ze/nm})`),L.render()},Z=()=>{Ie=requestAnimationFrame(Z);const ze=Math.min(He.getDelta(),.05);o.current&&(we=0,je=-1,o.current=!1,ct()),!(!s.current||!a.current||document.hidden)&&(we+=ze,ct())};return ct(),Z(),()=>{z=!0,cancelAnimationFrame(Ie),vt==null||vt.disconnect(),De==null||De.disconnect(),window.removeEventListener("resize",pe),G.forEach(Pe=>{Pe.dispose()});const ze=new Set,qe=new Set;y.traverse(Pe=>{var Ve;Pe.geometry&&ze.add(Pe.geometry),Array.isArray(Pe.material)?Pe.material.forEach(it=>qe.add(it)):Pe.material&&qe.add(Pe.material),(Ve=Pe.userData.materials)==null||Ve.forEach(it=>qe.add(it))}),ze.forEach(Pe=>Pe.dispose()),qe.forEach(Pe=>Pe.dispose()),R.dispose(),L.passes.forEach(Pe=>{var Ve;return(Ve=Pe.dispose)==null?void 0:Ve.call(Pe)}),S&&U.dispose(),L.dispose(),T.dispose(),T.domElement.remove()}},[]),We.useEffect(()=>{if(!f||!c)return;const m=setInterval(()=>{document.hidden||u(S=>(S+1)%Or.length)},Au*1e3);return()=>clearInterval(m)},[f,c]),We.useEffect(()=>{if(!i.current||Lr())return;const m=Ye.context(()=>{Ye.fromTo(".hx-title",{y:70,scale:1.12,opacity:0,skewY:5},{y:0,scale:1,opacity:1,skewY:0,duration:.3,ease:"expo.out"}),Ye.fromTo(".hx-category, .hx-stack span",{x:-20,opacity:0},{x:0,opacity:1,duration:.25,stagger:.02})},i);return()=>m.revert()},[l]);const v=()=>{s.current=!s.current,d(s.current)},_=()=>{o.current=!0,s.current=!0,d(!0),u(0)},p=async()=>{var m,S;try{document.fullscreenElement?await document.exitFullscreen():await((S=(m=e.current)==null?void 0:m.requestFullscreen)==null?void 0:S.call(m))}catch{}};return g?D.jsxs("section",{id:"showreel",className:"sec reel",ref:n,children:[D.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[D.jsx("span",{children:"(05) Selected Projects"}),D.jsx("span",{children:"Real-Time Developer Showcase"})]}),D.jsx("i",{className:"sec__line","data-line":!0}),D.jsx("h2",{className:"display h-xl glitch",children:D.jsx(Hl,{text:"BEYOND|THE CODE."})}),D.jsxs("div",{className:"hx-frame",ref:e,style:{"--hx-color":g.color},children:[D.jsx("div",{className:"hx-canvas",ref:t,"aria-hidden":"true"}),f&&D.jsx("img",{className:"hx-fallback",src:g.image,alt:g.name}),D.jsx("div",{className:"hx-vignette"}),D.jsx("div",{className:"hx-gradient"}),D.jsxs("div",{className:"hx-header",children:[D.jsxs("div",{children:[D.jsx("i",{}),"ARJUN ADURKAR",D.jsx("small",{children:"SOFTWARE DEVELOPER / 2026"})]}),D.jsx("span",{className:"hx-engine",children:f?"PROJECT SHOWCASE":"HYPERSPACE ENGINE"}),D.jsx("span",{children:"V.04"})]}),D.jsx("div",{className:"hx-watermark","aria-hidden":"true",children:g.num}),D.jsxs("div",{className:"hx-copy",ref:i,children:[D.jsxs("div",{className:"hx-label",children:[D.jsxs("span",{children:["PROJECT / ",g.num]}),D.jsx("span",{children:g.mode})]}),D.jsx("div",{className:"hx-mask",children:D.jsx("h3",{className:"hx-title",children:g.short})}),D.jsx("p",{className:"hx-category",children:g.category}),D.jsx("div",{className:"hx-stack",children:g.stack.slice(0,4).map(m=>D.jsx("span",{children:m},m))})]}),D.jsx("div",{className:"hx-index",children:Or.map((m,S)=>D.jsx("span",{className:l===S?"active":"",children:m.num},m.num))}),D.jsxs("div",{className:"hx-controls",children:[D.jsx("div",{className:"hx-progress",children:D.jsx("div",{ref:r,style:f?{transform:`scaleX(${(l+1)/Or.length})`}:void 0})}),D.jsxs("div",{className:"hx-control-row",children:[D.jsx("button",{type:"button",onClick:v,"aria-label":c?"Pause":"Play",children:c?"Ⅱ":"▶"}),D.jsx("button",{type:"button",onClick:_,"aria-label":"Restart",children:"↻"}),D.jsxs("span",{className:"hx-counter",children:[g.num," / ",Or.length]}),D.jsxs("span",{className:"hx-loop",children:[nm," SEC / ∞ LOOP"]}),D.jsx("button",{type:"button",onClick:p,"aria-label":"Fullscreen",children:"⛶"})]})]})]}),D.jsxs("div",{className:"hx-footer mono",children:[D.jsx("span",{children:"ENGINEERED BY ARJUN ADURKAR"}),D.jsx("span",{children:"REACT / THREE.JS / GLSL / GSAP"})]})]}):null}function BN(){const n=We.useRef();return zl(n),We.useEffect(()=>{if(Lr()){n.current.querySelectorAll(".tl__item").forEach(t=>t.classList.add("is-on"));return}const e=Ye.context(()=>{Ye.fromTo(".tl__fill",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".tl",start:"top 65%",end:"bottom 65%",scrub:!0}}),Ye.utils.toArray(".tl__item").forEach((t,i)=>{Ye.from(t.querySelector(".tl__body"),{opacity:0,x:i%2?60:-60,duration:1.1,ease:"expo.out",scrollTrigger:{trigger:t,start:"top 80%",toggleActions:"play none none none",onEnter:()=>t.classList.add("is-on"),onLeaveBack:()=>t.classList.remove("is-on")}})})},n);return()=>e.revert()},[]),D.jsxs("section",{id:"experience",className:"sec exp",ref:n,children:[D.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[D.jsx("span",{children:"(06) Education & Experience"}),D.jsx("span",{children:"Timeline"})]}),D.jsx("i",{className:"sec__line","data-line":!0}),D.jsx("h2",{className:"display h-lg glitch",children:D.jsx(Hl,{text:"THE JOURNEY."})}),D.jsxs("ol",{className:"tl",children:[D.jsx("div",{className:"tl__rail","aria-hidden":"true",children:D.jsx("i",{className:"tl__fill"})}),KC.map((e,t)=>D.jsxs("li",{className:"tl__item",children:[D.jsx("span",{className:"tl__dot","aria-hidden":"true"}),D.jsxs("div",{className:"tl__body",children:[D.jsxs("span",{className:"mono tl__type",children:["0",t+1," / ",e.type]}),D.jsx("h3",{className:"display",children:e.title}),D.jsx("p",{className:"tl__org",children:e.org}),D.jsx("p",{className:"tl__text",children:e.text}),D.jsx("span",{className:"mono tl__period",children:e.period})]})]},e.title))]})]})}const zN=[{label:"Email",value:cs.email,href:`mailto:${cs.email}`},{label:"LinkedIn",value:"linkedin.com/in/…",href:cs.linkedin},{label:"GitHub",value:"github.com/…",href:cs.github},{label:"Instagram",value:"instagram.com/…",href:cs.instagram}];function HN(){const n=We.useRef(),[e,t]=We.useState(!1);zl(n),We.useEffect(()=>{if(Lr())return;const s=Ye.context(()=>{Ye.from(".foot__big .ch",{yPercent:105,stagger:.05,duration:1.2,ease:"expo.out",scrollTrigger:{trigger:".foot__big",start:"top 92%",once:!0}})},n);return()=>s.revert()},[]);const i=async()=>{try{await navigator.clipboard.writeText(cs.email)}catch{const s=document.createElement("textarea");s.value=cs.email,document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}t(!0),setTimeout(()=>t(!1),2e3)},r=s=>[...s].map((a,o)=>D.jsx("span",{className:"ch-wrap",children:D.jsx("span",{className:"ch",children:a})},o));return D.jsxs("section",{id:"contact",className:"contact",ref:n,children:[D.jsxs("div",{className:"sec",children:[D.jsxs("div",{className:"sec__label mono","data-fade":!0,children:[D.jsx("span",{children:"(07) Contact"}),D.jsxs("span",{className:"avail",children:[D.jsx("i",{"aria-hidden":"true"})," AVAILABLE FOR WORK"]})]}),D.jsx("i",{className:"sec__line","data-line":!0}),D.jsx("h2",{className:"display h-xl glitch",children:D.jsx(Hl,{text:"LET’S MAKE|SOMETHING MOVE."})}),D.jsxs("div",{className:"contact__grid",children:[D.jsx("ul",{className:"contact__links","data-fade":!0,children:zN.map(s=>D.jsx("li",{children:D.jsxs("a",{href:s.href,...s.href.startsWith("http")?{target:"_blank",rel:"noreferrer"}:{},children:[D.jsx("span",{className:"mono",children:s.label}),D.jsx("em",{children:s.value}),D.jsx("b",{"aria-hidden":"true",children:"↗"})]})},s.label))}),D.jsxs("div",{className:"contact__actions","data-fade":!0,children:[D.jsx("a",{className:"btn btn--solid",href:oh.resume,download:"Arjun-Adurkar-Resume.pdf","data-magnetic":!0,children:"DOWNLOAD RESUME ↓"}),D.jsx("button",{className:"btn",onClick:i,"data-magnetic":!0,children:e?"COPIED ✓":"COPY EMAIL ⧉"}),D.jsx("span",{className:"mono sr-live",role:"status","aria-live":"polite",children:e?"Email copied to clipboard":""})]})]})]}),D.jsxs("footer",{className:"foot",children:[D.jsxs("div",{className:"foot__big display","aria-hidden":"true",children:[D.jsx("span",{children:r("ARJUN")}),D.jsx("span",{children:r("ADURKAR")})]}),D.jsxs("div",{className:"foot__row mono",children:[D.jsxs("span",{children:["© ",new Date().getFullYear()," ARJUN ADURKAR"]}),D.jsx("span",{children:"KOLHAPUR, INDIA"}),D.jsx("a",{href:"#top",onClick:s=>{s.preventDefault(),b0("top")},children:"BACK TO TOP ↑"})]})]})]})}function GN(){const[n,e]=We.useState(!1),[t,i]=We.useState(!1);return We.useEffect(()=>{document.documentElement.classList.toggle("is-loading",!t),t&&(window.scrollTo(0,0),st.refresh())},[t]),We.useEffect(()=>{const r=()=>st.refresh();return window.addEventListener("load",r),()=>window.removeEventListener("load",r)},[]),D.jsxs(D.Fragment,{children:[D.jsx("a",{className:"skip mono",href:"#about",children:"Skip to content"}),D.jsx(XC,{}),D.jsx("div",{className:"grain","aria-hidden":"true"}),!t&&D.jsx(YC,{onReveal:()=>e(!0),onDone:()=>i(!0)}),D.jsx(ZC,{ready:n}),D.jsxs("main",{children:[D.jsx(QC,{ready:n}),D.jsx(eb,{}),D.jsx(nb,{}),D.jsx(ib,{}),D.jsx(kN,{}),D.jsx(BN,{}),D.jsx(HN,{})]})]})}_E(document.getElementById("root")).render(D.jsx(GN,{}));
